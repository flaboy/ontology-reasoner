import { AtomicConcept, AtomicRole, InverseRole, NodeIDsAscendingOrEqual, NODE_ID_LESS_EQUAL_THAN, THING, INTERNAL_NAMED, RDFS_LITERAL } from '../model/DLPredicate.mjs';
import type { Predicate } from '../model/DLPredicate.mjs';
import { Variable } from '../model/Term.mjs';
import type { ModelTerm } from '../model/Term.mjs';
import { createAtom,atomInterningKey } from '../model/Atom.mjs';
import type { Atom } from '../model/Atom.mjs';
import { createDLClause } from '../model/DLClause.mjs';
import type { DLClause } from '../model/DLClause.mjs';
import { GroundDisjunction, getHeader,GroundDisjunctionHeaderCache } from './GroundDisjunction.mjs';
import type { DisjunctShape, GroundDisjunctionTableau } from './GroundDisjunction.mjs';
import { PERMANENT } from './DependencySet.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { ExtensionManager } from './ExtensionManager.mjs';
import type { ExtensionTable, GroundTuple } from './ExtensionTable.mjs';
import { Node } from './Node.mjs';

export interface HyperresolutionTableau extends GroundDisjunctionTableau {
  readonly extensionManager: ExtensionManager;
  readonly termsToNodes?: ReadonlyMap<ModelTerm, Node> | null;
  coreVariables?(clause: DLClause, variables: readonly Variable[], values: readonly (Node | null)[]): boolean[];
  addGroundDisjunction(disjunction: GroundDisjunction): void;
}
export type ValuesBuffer = (Node | null)[];
function _argument(atom: Atom, index: number): ModelTerm {
  const term = atom.getArgument(index);
  if (term === undefined) throw new RangeError(`Missing atom argument ${index}`);
  return term;
}
function _bodyAtom(clause: DLClause, index: number): Atom {
  const atom = clause.getBodyAtom(index);
  if (atom === undefined) throw new RangeError(`Missing body atom ${index}`);
  return atom;
}
function _headAtom(clause: DLClause, index: number): Atom {
  const atom = clause.getHeadAtom(index);
  if (atom === undefined) throw new RangeError(`Missing head atom ${index}`);
  return atom;
}
function _hasBoundVariable(bound: ReadonlySet<Variable>, variable: Variable | null): boolean {
  return variable !== null && bound.has(variable);
}
function _tupleNode(tuple: GroundTuple, index: number): Node {
  const node = tuple[index + 1];
  if (!(node instanceof Node)) throw new TypeError(`Missing delta tuple node ${index}`);
  return node;
}

/** Keep frequent one-, two- and three-node tuples in fixed-size array literals.
 * Generic graph tuples retain their arbitrary arity and original argument order. */
function groundTuple(predicate: Predicate, nodes: readonly Node[]): GroundTuple {
  const [first, second, third] = nodes;
  if (nodes.length === 0) return [predicate];
  if (nodes.length === 1 && first !== undefined) return [predicate, first];
  if (nodes.length === 2 && first !== undefined && second !== undefined) return [predicate, first, second];
  if (nodes.length === 3 && first !== undefined && second !== undefined && third !== undefined) return [predicate, first, second, third];
  return [predicate, ...nodes];
}

/**
 * Ordering pseudo-predicates have no extension: they are evaluated directly on
 * node IDs rather than looked up in a table, and therefore can never be the
 * delta atom of a clause.
 */
export function isPredicateWithExtension(dlPredicate: Predicate) {
  return dlPredicate !== NODE_ID_LESS_EQUAL_THAN
    && !(dlPredicate instanceof NodeIDsAscendingOrEqual);
}

// ===========================================================================
// BodyAtomsSwapper — produce the clause variants indexed by delta predicate.
// ===========================================================================

/**
 * Mirrors HyperresolutionManager.BodyAtomsSwapper. getSwappedDLClause(i)
 * returns an equivalent clause whose body starts with atom i and whose
 * remaining atoms are ordered so that the most selective (most variables
 * already bound) come first — this keeps the matcher's intermediate result sets
 * small.
 */
export class BodyAtomsSwapper {
  readonly dlClause: DLClause;
  readonly nodeIDComparisonAtoms: Atom[];
  readonly usedAtoms: boolean[];
  readonly reorderedAtoms: Atom[];
  readonly boundVariables: Set<Variable>;
  constructor(dlClause: DLClause) {
    this.dlClause = dlClause;
    this.nodeIDComparisonAtoms = [];
    this.usedAtoms = new Array<boolean>(dlClause.getBodyLength()).fill(false);
    this.reorderedAtoms = [];
    this.boundVariables = new Set<Variable>();
  }

  getSwappedDLClause(bodyIndex: number) {
    const clause = this.dlClause;
    this.nodeIDComparisonAtoms.length = 0;
    for (let i = this.usedAtoms.length - 1; i >= 0; --i) {
      this.usedAtoms[i] = false;
      const atom = _bodyAtom(clause, i);
      if (atom.dlPredicate === NODE_ID_LESS_EQUAL_THAN) this.nodeIDComparisonAtoms.push(atom);
    }
    this.reorderedAtoms.length = 0;
    this.boundVariables.clear();

    const first = _bodyAtom(clause, bodyIndex);
    _collectVariables(first, this.boundVariables);
    this.reorderedAtoms.push(first);
    this.usedAtoms[bodyIndex] = true;

    while (this.reorderedAtoms.length !== this.usedAtoms.length) {
      let bestAtom: Atom | null = null, bestIndex = -1, bestGoodness = -Infinity;
      for (let i = this.usedAtoms.length - 1; i >= 0; --i) {
        if (this.usedAtoms[i]) continue;
        const atom = _bodyAtom(clause, i);
        const goodness = this._getAtomGoodness(atom);
        if (goodness > bestGoodness) {
          bestAtom = atom; bestGoodness = goodness; bestIndex = i;
        }
      }
      if (bestAtom === null) throw new Error('No remaining body atom to schedule');
      this.reorderedAtoms.push(bestAtom);
      this.usedAtoms[bestIndex] = true;
      _collectVariables(bestAtom, this.boundVariables);
      const cmpIdx = this.nodeIDComparisonAtoms.indexOf(bestAtom);
      if (cmpIdx >= 0) this.nodeIDComparisonAtoms.splice(cmpIdx, 1);
    }
    return createDLClause(clause.headAtoms, this.reorderedAtoms.slice());
  }

  /**
   * HermiT's goodness heuristic:
   *   NodeIDsAscendingOrEqual — all variables bound: 5000, else −5000
   *   NodeIDLessEqualThan     — both bound: 1000, else −2000
   *   regular atom            — 100·bound − 10·unbound, +5 if the single
   *                             unbound variable is constrained by a node-ID
   *                             comparison already in scope
   */
  _getAtomGoodness(atom: Atom): number {
    const pred = atom.dlPredicate;
    if (pred instanceof NodeIDsAscendingOrEqual) {
      let unbound = 0;
      for (let i = atom.getArity() - 1; i >= 0; --i) {
        const v = atom.getArgumentVariable(i);
        if (v && !_hasBoundVariable(this.boundVariables, v)) unbound++;
      }
      return unbound > 0 ? -5000 : 5000;
    }
    if (pred === NODE_ID_LESS_EQUAL_THAN) {
      return (_hasBoundVariable(this.boundVariables, atom.getArgumentVariable(0))
        && _hasBoundVariable(this.boundVariables, atom.getArgumentVariable(1))) ? 1000 : -2000;
    }
    let bound = 0, unbound = 0;
    for (let i = atom.getArity() - 1; i >= 0; --i) {
      const v = atom.getArgumentVariable(i);
      if (v) { if (_hasBoundVariable(this.boundVariables, v)) bound++; else unbound++; }
    }
    let goodness = bound * 100 - unbound * 10;
    if (atom.getArity() === 2 && unbound === 1 && this.nodeIDComparisonAtoms.length > 0) {
      let unboundVariable = atom.getArgumentVariable(0);
      if (_hasBoundVariable(this.boundVariables, unboundVariable)) unboundVariable = atom.getArgumentVariable(1);
      for (let i = this.nodeIDComparisonAtoms.length - 1; i >= 0; --i) {
        const cmp = this.nodeIDComparisonAtoms[i];
        if (cmp === undefined) throw new Error('Missing comparison atom');
        const a0 = cmp.getArgumentVariable(0), a1 = cmp.getArgumentVariable(1);
        if ((_hasBoundVariable(this.boundVariables, a0) || unboundVariable === a0)
          && (_hasBoundVariable(this.boundVariables, a1) || unboundVariable === a1)) {
          goodness += 5;
          break;
        }
      }
    }
    return goodness;
  }
}

function _collectVariables(atom: Atom, into: Set<Variable>) {
  for (let i = 0; i < atom.getArity(); i++) {
    const v = atom.getArgumentVariable(i);
    if (v) into.add(v);
  }
}

// ===========================================================================
// DLClauseEvaluator — match one swapped clause body and derive its heads.
// ===========================================================================

export class DLClauseEvaluator {
  readonly #groundHeaders:GroundDisjunctionHeaderCache;
  readonly tableau: HyperresolutionTableau;
  readonly extensionManager: ExtensionManager;
  readonly bodyAtoms: readonly Atom[];
  readonly headClauses: readonly DLClause[];
  readonly bodyDLClause: DLClause;
  readonly deltaAtom: Atom | null;
  readonly variables: Variable[];
  readonly variableIndex: Map<Variable, number>;
  numberOfRealAtoms: number;
  readonly _tables: Map<number, ExtensionTable>;
  /**
   * @param {object} tableau
   * @param {DLClause} swappedDLClause  body[0] is the delta atom
   * @param {DLClause[]} headDLClauses  all clauses sharing this body
   */
  constructor(tableau: HyperresolutionTableau, swappedDLClause: DLClause, headDLClauses: readonly DLClause[],groundHeaders:GroundDisjunctionHeaderCache=new GroundDisjunctionHeaderCache()) {
    this.#groundHeaders=groundHeaders;
    this.tableau = tableau;
    this.extensionManager = tableau.extensionManager;
    this.bodyAtoms = swappedDLClause.bodyAtoms;
    this.bodyDLClause = swappedDLClause;
    this.headClauses = headDLClauses;
    this.deltaAtom = this.bodyAtoms[0] ?? null;

    // Variable → buffer index. Order is irrelevant to correctness; HermiT uses
    // it only to size the shared values buffer.
    this.variables = [];
    this.variableIndex = new Map<Variable, number>();
    const addVar = (v: Variable | null) => {
      if (v && !this.variableIndex.has(v)) {
        this.variableIndex.set(v, this.variables.length);
        this.variables.push(v);
      }
    };
    for (const atom of this.bodyAtoms) _forEachVariable(atom, addVar);
    for (const clause of headDLClauses) {
      for (let i = 0; i < clause.getHeadLength(); i++) _forEachVariable(_headAtom(clause, i), addVar);
    }

    // Number of body atoms that actually contribute a dependency set.
    this.numberOfRealAtoms = 0;
    for (const atom of this.bodyAtoms) {
      if (isPredicateWithExtension(atom.dlPredicate)) this.numberOfRealAtoms++;
    }

    // Cache: arity → extension table (avoids a Map lookup per match step).
    this._tables = new Map<number, ExtensionTable>();
  }

  _tableFor(arity: number): ExtensionTable {
    let t = this._tables.get(arity);
    if (!t) { t = this.extensionManager.getExtensionTable(arity); this._tables.set(arity, t); }
    return t;
  }

  /**
   * Fire this clause with `deltaTuple` (already in the extension table) bound
   * to the delta atom.
   */
  evaluate(deltaTuple: GroundTuple, deltaDependencySet: DependencySet): void {
    const atom = this.deltaAtom;
    if (atom === null) throw new Error('Cannot evaluate a clause without a delta atom');
    const arity = atom.getArity();
    const values: ValuesBuffer = new Array<Node | null>(this.variables.length).fill(null);

    for (let i = 0; i < arity; i++) {
      const term = _argument(atom, i);
      const node = _tupleNode(deltaTuple, i);
      if (term instanceof Variable) {
        const idx = this._variableSlot(term);
        if (values[idx] !== null) { if (values[idx] !== node) return; }
        else values[idx] = node;
      } else {
        const ground = this._groundNode(term);
        if (ground === null || ground !== node.getCanonicalNode()) return;
      }
    }
    this._match(1, values, [deltaDependencySet]);
  }

  /** Recursively match bodyAtoms[atomIndex..] against the extension tables. */
  _match(atomIndex: number, values: ValuesBuffer, depSets: DependencySet[]): void {
    if (this.extensionManager.containsClash()) return;
    if (atomIndex === this.bodyAtoms.length) {
      this._deriveHeads(values, depSets);
      return;
    }

    const atom = this.bodyAtoms[atomIndex];
    if (atom === undefined) throw new RangeError(`Missing match atom ${atomIndex}`);
    const pred = atom.dlPredicate;

    // ---- ordering pseudo-atom: nodeID(a) <= nodeID(b) --------------------
    if (pred === NODE_ID_LESS_EQUAL_THAN) {
      const a = this._boundValue(_argument(atom, 0), values);
      const b = this._boundValue(_argument(atom, 1), values);
      if (a && b && a.nodeID <= b.nodeID) this._match(atomIndex + 1, values, depSets);
      return;
    }

    // ---- ordering pseudo-atom: strictly ascending XOR all equal ----------
    if (pred instanceof NodeIDsAscendingOrEqual) {
      const arity = atom.getArity();
      let last = this._boundValue(_argument(atom, 0), values);
      if (!last) return;
      let strictlyAscending = true, allEqual = true;
      for (let i = 1; i < arity; i++) {
        const n = this._boundValue(_argument(atom, i), values);
        if (!n) return;
        if (last.nodeID >= n.nodeID) strictlyAscending = false;
        if (n.nodeID !== last.nodeID) allEqual = false;
        last = n;
      }
      if ((!strictlyAscending && allEqual) || (strictlyAscending && !allEqual)) {
        this._match(atomIndex + 1, values, depSets);
      }
      return;
    }

    // ---- regular atom: retrieve all matching ground tuples ---------------
    const arity = atom.getArity();
    const pattern: (Node | null | undefined)[] = new Array<Node | null>(arity).fill(null);
    const unboundPositions: number[] = [];
    for (let i = 0; i < arity; i++) {
      const term = _argument(atom, i);
      if (term instanceof Variable) {
        const idx = this._variableSlot(term);
        if (values[idx] !== null) pattern[i] = values[idx];
        else unboundPositions.push(i);
      } else {
        const g = this._groundNode(term);
        if (g === null) return; // unknown ground term ⇒ body can never match
        pattern[i] = g;
      }
    }

    const table = this._tableFor(arity + 1);
    const entries = table.retrieve(pred, pattern);
    for (const entry of entries) {
      if (this.extensionManager.containsClash()) return;
      // The tuple may have been deactivated by a merge triggered while deriving
      // a previous head. HermiT's retrieval skips these; the merged node's
      // assertions were copied to its canonical node and will re-trigger the
      // clause through the delta-new window.
      if (!table.isTupleActive(entry.tuple)) continue;

      const boundHere: number[] = [];
      let ok = true;
      for (const pos of unboundPositions) {
        const variable = _argument(atom, pos);
        if (!(variable instanceof Variable)) throw new Error('Unbound position is not a variable');
        const idx = this._variableSlot(variable);
        const node = _tupleNode(entry.tuple, pos);
        if (values[idx] !== null) {
          if (values[idx] !== node) { ok = false; break; }
        } else {
          values[idx] = node;
          boundHere.push(idx);
        }
      }
      if (ok) {
        depSets.push(entry.dependencySet);
        this._match(atomIndex + 1, values, depSets);
        depSets.pop();
      }
      for (const idx of boundHere) values[idx] = null;
    }
  }

  /** Derive every head of every clause sharing this body. */
  _deriveHeads(values: ValuesBuffer, depSets: readonly DependencySet[]): void {
    let dependencySet = PERMANENT;
    for (const ds of depSets) dependencySet = dependencySet.union(ds);

    const core = this.tableau.coreVariables?.(this.bodyDLClause, this.variables, values) ?? values.map(() => true);
    const isCore = (atom: Atom): boolean => {
      if (atom.getArity() !== 1) return true;
      const variable = atom.getArgumentVariable(0), index = variable === null ? undefined : this.variableIndex.get(variable);
      return index === undefined ? true : core[index] === true;
    };
    for (const clause of this.headClauses) {
      const headLength = clause.getHeadLength();

      // Empty head: the body is unsatisfiable.
      if (headLength === 0) {
        this.extensionManager.setClash(dependencySet);
        return;
      }

      // Single head atom: a deterministic (Horn) consequence.
      if (headLength === 1) {
        const atom = _headAtom(clause, 0);
        const nodes = this._resolveArguments(atom, values);
        if (nodes) this.extensionManager.addTuple(groundTuple(atom.dlPredicate, nodes), dependencySet, isCore(atom));
        if (this.extensionManager.containsClash()) return;
        continue;
      }

      // Disjunctive head: hand a GroundDisjunction to the Tableau, which will
      // branch on it. Skip if some disjunct already holds.
      const disjuncts: DisjunctShape[] = [];
      const args: Node[] = [], coreFlags: boolean[] = [];
      let complete = true;
      for (let i = 0; i < headLength; i++) {
        const atom = _headAtom(clause, i);
        const nodes = this._resolveArguments(atom, values);
        if (!nodes) { complete = false; break; }
        const predicate = atom.dlPredicate;
        if (predicate instanceof InverseRole) throw new Error('Inverse role must be normalized before grounding disjunctions');
        coreFlags.push(isCore(atom));
        disjuncts.push({ dlPredicate: predicate, arity: atom.getArity() });
        for (const n of nodes) args.push(n);
      }
      if (!complete) continue;
      const groundDisjunction = new GroundDisjunction(getHeader(disjuncts,this.#groundHeaders), args.slice(), dependencySet, coreFlags.slice());
      if (!groundDisjunction.isSatisfied(this.tableau)) {
        this.tableau.addGroundDisjunction(groundDisjunction);
      }
      if (this.extensionManager.containsClash()) return;
    }
  }

  /** Resolve an atom's arguments to canonical nodes, or null if impossible. */
  _resolveArguments(atom: Atom, values: readonly (Node | null)[]): Node[] | null {
    const arity = atom.getArity();
    const nodes: Node[] = [];
    for (let i = 0; i < arity; i++) {
      const term = _argument(atom, i);
      if (term instanceof Variable) {
        const n = values[this._variableSlot(term)];
        if (!n) return null;
        nodes[i] = n.getCanonicalNode();
      } else {
        const g = this._groundNode(term);
        if (g === null) return null;
        nodes[i] = g;
      }
    }
    return nodes;
  }

  _variableSlot(variable: Variable): number {
    const slot = this.variableIndex.get(variable);
    if (slot === undefined) throw new Error(`Unregistered clause variable ${variable}`);
    return slot;
  }
  _boundValue(term: ModelTerm, values: readonly (Node | null)[]): Node | null {
    return term instanceof Variable ? values[this._variableSlot(term)] ?? null : null;
  }

  /** The canonical node a ground term (Individual/Constant) denotes, or null. */
  _groundNode(term: ModelTerm): Node | null {
    const map = this.tableau.termsToNodes;
    if (!map) return null;
    const node = map.get(term);
    return node ? node.getCanonicalNode() : null;
  }
}

function _forEachVariable(atom: Atom, fn: (variable: Variable | null) => void) {
  for (let i = 0; i < atom.getArity(); i++) fn(atom.getArgumentVariable(i));
}

/**
 * Rewrite R⁻(X,Y) as R(Y,X). The extension tables only ever store atomic
 * roles (see ExtensionManager._addTuple), so a clause body containing an
 * InverseRole could never match. HermiT's clausifier performs the same swap in
 * `getRoleAtom`; doing it here makes the engine robust for hand-built clauses.
 */
export function normalizeAtom(atom: Atom): Atom {
  if (atom.dlPredicate instanceof InverseRole) {
    return createAtom(atom.dlPredicate.inverseRole, _argument(atom, 1), _argument(atom, 0));
  }
  return atom;
}

function _normalizeClause(clause: DLClause): DLClause {
  let changed = false;
  const head = clause.headAtoms.map(a => { const n = normalizeAtom(a); if (n !== a) changed = true; return n; });
  const body = clause.bodyAtoms.map(a => { const n = normalizeAtom(a); if (n !== a) changed = true; return n; });
  return changed ? createDLClause(head, body) : clause;
}

// ===========================================================================
// HyperresolutionManager
// ===========================================================================

interface OrderedRoleConsumer {readonly evaluator:DLClauseEvaluator;readonly order:number}
interface RoleConsumerIndex {
  readonly first:Map<AtomicConcept,OrderedRoleConsumer[]>;
  readonly second:Map<AtomicConcept,OrderedRoleConsumer[]>;
  readonly unguarded:OrderedRoleConsumer[];
}
export class HyperresolutionManager {
  readonly tableau: HyperresolutionTableau;
  readonly extensionManager: ExtensionManager;
  readonly tupleConsumersByDeltaPredicate: Map<Predicate, DLClauseEvaluator[]>;
  readonly deltaArities: number[];
  readonly needsThingExtension: boolean;
  readonly needsNamedExtension: boolean;
  readonly needsRDFSLiteralExtension: boolean;
  readonly #roleConsumers=new Map<AtomicRole,RoleConsumerIndex>();
  readonly #groundHeaders=new GroundDisjunctionHeaderCache();
  /**
   * @param {object} tableau
   * @param {Set<DLClause>|DLClause[]} dlClauses
   */
  constructor(tableau: HyperresolutionTableau, dlClauses: Iterable<DLClause>) {
    this.tableau = tableau;
    this.extensionManager = tableau.extensionManager;

    /** DLPredicate → DLClauseEvaluator[] (HermiT's linked CompiledDLClauseInfo chain) */
    this.tupleConsumersByDeltaPredicate = new Map<Predicate, DLClauseEvaluator[]>();
    /** arities that have at least one delta predicate (sorted ascending) */
    this.deltaArities = [];

    // ---- group clauses by body (HermiT's DLClauseBodyKey) -----------------
    const clausesByBody = new Map<string, DLClause[]>();
    for (const rawClause of dlClauses) {
      const clause = _normalizeClause(rawClause);
      const key = _bodyKey(clause);
      let list = clausesByBody.get(key);
      if (!list) { list = []; clausesByBody.set(key, list); }
      list.push(clause);
    }

    // ---- compile one evaluator per (body, delta atom position) ------------
    const arities = new Set<number>();
    for (const clauses of clausesByBody.values()) {
      const bodyClause = clauses[0];
      if (bodyClause === undefined) throw new Error('Empty clause body group');
      const swapper = new BodyAtomsSwapper(bodyClause);
      for (let i = 0; i < bodyClause.getBodyLength(); i++) {
        const deltaPredicate = _bodyAtom(bodyClause, i).dlPredicate;
        if (!isPredicateWithExtension(deltaPredicate)) continue;
        const swapped = swapper.getSwappedDLClause(i);
        const evaluator = new DLClauseEvaluator(tableau, swapped, clauses,this.#groundHeaders);
        let chain = this.tupleConsumersByDeltaPredicate.get(deltaPredicate);
        if (!chain) { chain = []; this.tupleConsumersByDeltaPredicate.set(deltaPredicate, chain); }
        chain.push(evaluator);
        this.indexRoleConsumer(evaluator,chain.length-1);
        arities.add(deltaPredicate.getArity() + 1);
      }
    }
    this.deltaArities = [...arities].sort((a, b) => a - b);

    // ---- extension flags (HermiT: updateFlagsDependentOnAdditionalOntology)
    this.needsThingExtension = this.tupleConsumersByDeltaPredicate.has(THING);
    this.needsNamedExtension = this.tupleConsumersByDeltaPredicate.has(INTERNAL_NAMED);
    this.needsRDFSLiteralExtension = this.tupleConsumersByDeltaPredicate.has(RDFS_LITERAL);
  }

  /**
   * Fire every clause whose delta predicate matches a tuple in the DELTA_OLD
   * window of the corresponding extension table. Stops early on a clash.
   *
   * A necessary endpoint concept guard prunes impossible atomic-role matches.
   * Unguarded/ground rules retain the ordinary path. Concept-delta variants
   * still fire when a previously absent guard arrives in a later window.
   */
  applyDLClauses() {
    for (const arity of this.deltaArities) {
      const table = this.extensionManager.getExtensionTable(arity);
      const entries = table.iterateDeltaOldEntries(this.tupleConsumersByDeltaPredicate);
      for (const entry of entries) {
        if (this.extensionManager.containsClash()) return;
        if (!table.isTupleActive(entry.tuple)) continue;
        const consumers = this.tupleConsumersByDeltaPredicate.get(entry.tuple[0]);
        if (!consumers) continue;
        for (const evaluator of this.roleTupleConsumers(entry.tuple,consumers)) {
          if (this.extensionManager.containsClash()) return;
          evaluator.evaluate(entry.tuple, entry.dependencySet);
        }
      }
    }
  }

  private indexRoleConsumer(evaluator:DLClauseEvaluator,order:number):void {
    const delta=evaluator.deltaAtom;if(delta===null||!(delta.dlPredicate instanceof AtomicRole))return;
    let index=this.#roleConsumers.get(delta.dlPredicate);
    if(index===undefined){index={first:new Map(),second:new Map(),unguarded:[]};this.#roleConsumers.set(delta.dlPredicate,index);}
    const consumer={evaluator,order},first=delta.getArgumentVariable(0),second=delta.getArgumentVariable(1);
    if(first!==null&&second!==null)for(const atom of evaluator.bodyAtoms.slice(1)){
      if(!(atom.dlPredicate instanceof AtomicConcept))continue;
      const variable=atom.getArgumentVariable(0),guards=variable===first?index.first:variable===second?index.second:null;
      if(guards===null)continue;
      const entries=guards.get(atom.dlPredicate);if(entries===undefined)guards.set(atom.dlPredicate,[consumer]);else entries.push(consumer);
      // One necessary guard is sufficient; the evaluator checks all premises.
      // Each consumer is indexed once to avoid duplicate derivation callbacks.
      return;
    }
    index.unguarded.push(consumer);
  }

  private roleTupleConsumers(tuple:GroundTuple,ordinary:readonly DLClauseEvaluator[]):readonly DLClauseEvaluator[]{
    const predicate=tuple[0];if(!(predicate instanceof AtomicRole))return ordinary;
    const index=this.#roleConsumers.get(predicate);if(index===undefined)return ordinary;
    const selected=[...index.unguarded];
    for(const [position,guards]of [[0,index.first],[1,index.second]] as const){
      if(guards.size===0)continue;
      for(const entry of this.extensionManager.binaryTable.retrieve(null,[_tupleNode(tuple,position)])){
        const concept=entry.tuple[0];if(concept instanceof AtomicConcept){const consumers=guards.get(concept);if(consumers!==undefined)selected.push(...consumers);}
      }
    }
    selected.sort((left,right)=>left.order-right.order);return selected.map(consumer=>consumer.evaluator);
  }

  /** True if any clause is triggered by `predicate` appearing in a tuple. */
  hasConsumersFor(predicate: Predicate) {
    return this.tupleConsumersByDeltaPredicate.has(predicate);
  }

  /** Number of compiled clause variants (diagnostics / tests). */
  get numberOfEvaluators() {
    let n = 0;
    for (const chain of this.tupleConsumersByDeltaPredicate.values()) n += chain.length;
    return n;
  }

  clear() {
    // Match bindings are call-local. Compiled headers retain learned priorities
    // across queries on this manager, but are not shared with another manager.
  }
}

/** Structural key for a clause body (HermiT's DLClauseBodyKey). */
function _bodyKey(clause: DLClause) {
  let k = '';
  for (let i = 0; i < clause.getBodyLength(); i++) {
    if (i) k += '^';
    k += atomInterningKey(_bodyAtom(clause, i));
  }
  return k;
}

