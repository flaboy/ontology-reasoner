import {dateTimeValue, dateTimeConjunction, enumerateDateTimes} from '../datatypes/DateTimeValueSpace.mjs';
import {floatingConjunction,enumerateFloating} from '../datatypes/FloatingValueSpace.mjs';
import {sequenceConjunction,enumerateSequence} from '../datatypes/SequenceValueSpace.mjs';
import {numericConjunction,enumerateNumeric} from '../datatypes/ExactNumeric.mjs';
import { LiteralDataRange, AtomicNegationDataRange, DatatypeRestriction, InternalDatatype, ConstantEnumeration, INEQUALITY, internAtomicNegationDataRange } from '../model/DLPredicate.mjs';
import type { Predicate, DataRange, PositiveDataRange } from '../model/DLPredicate.mjs';
import type { Constant } from '../model/Term.mjs';
import type { Node } from './Node.mjs';
import { PERMANENT } from './DependencySet.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { ExtensionManager } from './ExtensionManager.mjs';
import { GROUP, groupOf, checkConstraintsSatisfiable, constantsEqual, constantSatisfies, constantDefinitelySatisfies, enumerateFiniteSpace } from '../datatypes/DatatypeReasoning.mjs';
import type { DataConstraint } from '../datatypes/DatatypeReasoning.mjs';

export interface DatatypeTableau { readonly extensionManager: ExtensionManager }
export interface NodeDataConstraint extends DataConstraint { readonly dependencySet: DependencySet }

/** Is this predicate a (positive) data-range membership test? */
export function isDataRangePredicate(p: Predicate): p is PositiveDataRange {
  return p instanceof LiteralDataRange
    || p instanceof DatatypeRestriction
    || p instanceof InternalDatatype
    || p instanceof ConstantEnumeration;
}

/** A datatype restriction we cannot interpret (opaque base datatype). */
export function isUnknownRestriction(dr: DataRange): dr is DatatypeRestriction {
  return dr instanceof DatatypeRestriction && groupOf(dr.datatypeIRI) === GROUP.OTHER;
}

export class DatatypeManager {
  readonly tableau: DatatypeTableau;
  readonly extensionManager: ExtensionManager;
  unknownDatatypeRestrictions: ReadonlySet<DatatypeRestriction>;
  /**
   * @param {Tableau} tableau
   */
  constructor(tableau: DatatypeTableau) {
    this.tableau = tableau;
    this.extensionManager = tableau.extensionManager;
    this.unknownDatatypeRestrictions = new Set<DatatypeRestriction>();
  }

  /** Register the restrictions the DLOntology declares as unknown. */
  setUnknownDatatypeRestrictions(set: ReadonlySet<DatatypeRestriction> | null | undefined): void {
    this.unknownDatatypeRestrictions = set || new Set<DatatypeRestriction>();
  }

  clear() { /* no persistent state */ }

  // ---- unknown datatype restriction semantics --------------------------------

  /**
   * For every concrete node carrying an unknown restriction DR (or ¬DR), force
   * inequality with all nodes carrying the opposite. Mirrors
   * DatatypeManager.applyUnknownDatatypeRestrictionSemantics.
   *
   * NOTE: this runs *after* `ExtensionManager.propagateDeltaNew()` has rotated
   * the delta windows, so the freshly derived facts live in the DELTA-OLD
   * window — exactly as HermiT's `m_assertionsDeltaOldRetrieval`
   * (`ExtensionTable.View.DELTA_OLD`). Reading the delta-new window here would
   * always yield an empty snapshot and silently disable the whole rule.
   */
  applyUnknownDatatypeRestrictionSemantics() {
    const binary = this.extensionManager.binaryTable;
    let changed = false;
    for (const e of binary.getDeltaOldEntries()) {
      const pred = e.tuple[0];
      const node1 = e.tuple[1];
      if (pred instanceof DatatypeRestriction && this.unknownDatatypeRestrictions.has(pred)) {
        if (this._generateInequalitiesFor(pred, node1, e.dependencySet,
          internAtomicNegationDataRange(pred))) changed = true;
      } else if (pred instanceof AtomicNegationDataRange
        && pred.dataRange instanceof DatatypeRestriction
        && this.unknownDatatypeRestrictions.has(pred.dataRange)) {
        if (this._generateInequalitiesFor(pred, node1, e.dependencySet, pred.dataRange)) changed = true;
      }
    }
    return changed;
  }

  /**
   * Assert `Inequality(node1, node2)` for every node2 carrying the opposite
   * data range. Mirrors DatatypeManager.generateInequalitiesFor.
   *
   * `node1 === node2` is deliberately NOT skipped: when a concrete node carries
   * both DR and ¬DR, HermiT asserts `Inequality(n, n)`, which ClashManager
   * reports as a clash. Skipping it would make `DR ⊓ ¬DR` satisfiable and
   * flatten the data-property hierarchy (isSubDataPropertyOf would always
   * answer "yes").
   */
  _generateInequalitiesFor(_dataRange1: DataRange, node1: Node, ds1: DependencySet, dataRange2: DataRange): boolean {
    const binary = this.extensionManager.binaryTable;
    let changed = false;
    for (const e of binary.retrieve(dataRange2, [null])) {
      const node2 = e.tuple[1];
      const unionDs = ds1.union(e.dependencySet);
      // isCore = false, matching HermiT's addAssertion(..., m_unionDependencySet, false).
      if (this.extensionManager.addAssertion(INEQUALITY, node1, node2, unionDs, false)) changed = true;
    }
    return changed;
  }

  // ---- constraint checking ---------------------------------------------------

  /**
   * Check every concrete node's data-range conjunction; then check distinctness
   * across inequality-connected components. Returns true if a clash was set.
   */
  checkDatatypeConstraints(options:{readonly deltaOnly?:boolean}={}) {
    const em = this.extensionManager;
    if (em.containsClash()) return true;
    if(options.deltaOnly&&!this.hasRelevantDelta())return false;

    // Gather all concrete nodes that currently appear in the binary table.
    const concreteNodes = new Set<Node>();
    for (const e of em.binaryTable.getAllEntries()) {
      const node = e.tuple[1];
      if (node && node.isConcrete() && node.isActive()) concreteNodes.add(node);
    }

    // 1. Per-node conjunction satisfiability.
    const constraintsByNode = new Map<Node, NodeDataConstraint[]>();
    for (const node of concreteNodes) {
      const constraints = this._collectConstraints(node);
      constraintsByNode.set(node, constraints);
      if (constraints.length === 0) continue;
      const result = checkConstraintsSatisfiable(constraints);
      if (!result.satisfiable) {
        em.setClash(this._unionDependencySet(constraints, node));
        return true;
      }
    }

    // 2. Distinctness across inequality-connected components (finite spaces).
    if (this._checkInequalityComponents(concreteNodes, constraintsByNode)) return true;

    return em.containsClash();
  }

  /** A saturation step can strengthen a data conjunction only through these facts. */
  private hasRelevantDelta():boolean {
    const {binaryTable:binary,ternaryTable:ternary}=this.extensionManager;
    for(const entries of [binary.getDeltaOldEntries(),binary.getDeltaNewSnapshot()])for(const entry of entries){
      const predicate=entry.tuple[0];
      if(isDataRangePredicate(predicate)||predicate instanceof AtomicNegationDataRange)return true;
    }
    // Hyperresolution/unknown-range semantics can append inequalities during
    // this step, so include DELTA_NEW as well as the rotated DELTA_OLD window.
    for(const entries of [ternary.getStoredDeltaOldEntries(),ternary.getStoredDeltaNewSnapshot()])for(const entry of entries){
      if(entry.tuple[0]===INEQUALITY&&entry.tuple[1].isConcrete()&&entry.tuple[2].isConcrete())return true;
    }
    return false;
  }

  /** All {predicate, positive, dependencySet} data-range constraints on a node. */
  _collectConstraints(node: Node): NodeDataConstraint[] {
    const out: NodeDataConstraint[] = [];
    for (const e of this.extensionManager.binaryTable.retrieve(null, [node])) {
      const pred = e.tuple[0];
      if (isDataRangePredicate(pred)) {
        out.push({ predicate: pred, positive: true, dependencySet: e.dependencySet });
      } else if (pred instanceof AtomicNegationDataRange) {
        out.push({ predicate: pred.dataRange, positive: false, dependencySet: e.dependencySet });
      }
    }
    return out;
  }

  _unionDependencySet(constraints: readonly NodeDataConstraint[], _node: Node): DependencySet {
    let ds = constraints[0]?.dependencySet ?? PERMANENT;
    for (const constraint of constraints.slice(1)) ds = ds.union(constraint.dependencySet);
    return ds;
  }

  /**
   * Build the graph of concrete nodes linked by Inequality, find connected
   * components, and for each component whose members all have a finite value
   * space, verify an assignment satisfies the actual inequality edges.
   * Returns true if a clash was detected.
   */
  _checkInequalityComponents(concreteNodes: ReadonlySet<Node>, constraintsByNode: ReadonlyMap<Node, readonly NodeDataConstraint[]>): boolean {
    const em = this.extensionManager;
    // adjacency via Inequality
    const adj = new Map<Node, Set<Node>>();
    const neighbors = (node: Node): Set<Node> => {
      const result = adj.get(node);
      if (result === undefined) throw new Error('Missing datatype graph vertex');
      return result;
    };
    for (const node of concreteNodes) adj.set(node, new Set<Node>());
    for (const e of em.ternaryTable.retrieveStored(INEQUALITY, [null, null])) {
      const a = e.tuple[1], b = e.tuple[2];
      if (concreteNodes.has(a) && concreteNodes.has(b) && a !== b) {
        neighbors(a).add(b);
        neighbors(b).add(a);
      }
    }

    const visited = new Set<Node>();
    for (const start of concreteNodes) {
      if (visited.has(start)) continue;
      // BFS the component.
      const component: Node[] = [];
      const queue = [start];
      visited.add(start);
      while (queue.length > 0) {
        const n = queue.shift();
        if (n === undefined) throw new Error('Missing queued datatype vertex');
        component.push(n);
        for (const m of neighbors(n)) {
          if (!visited.has(m)) { visited.add(m); queue.push(m); }
        }
      }
      if (component.length < 2) continue;

      // Only finite vertices can exhaust a known finite palette. Unknown or
      // infinite vertices must not suppress a clash in the induced finite graph.
      const finiteNodes:Node[]=[],spaces:Constant[][]=[];
      for(const node of component){
        const space=this._finiteSpace(constraintsByNode.get(node)??[]);
        if(space!==null){finiteNodes.push(node);spaces.push(space);}
      }
      if(finiteNodes.length===0)continue;
      const finiteSet=new Set(finiteNodes);
      const finiteGraph=new Map(finiteNodes.map(node=>[node,new Set([...neighbors(node)].filter(other=>finiteSet.has(other)))]));

      // Respect actual inequality edges; optimize fully connected components by matching.
      if (!this._hasConsistentAssignment(finiteNodes, spaces, finiteGraph)) {
        // Clash: union of all constraint dependency sets + the inequalities.
        let ds = PERMANENT;
        for (const node of component) {
          for (const c of (constraintsByNode.get(node) || [])) ds = ds.union(c.dependencySet);
        }
        for (const node of component) {
          for (const other of neighbors(node)) {
            const ineqDs = em.getAssertionDependencySet(INEQUALITY, node, other);
            if (ineqDs) ds = ds.union(ineqDs);
          }
        }
        em.setClash(ds);
        return true;
      }
    }
    return false;
  }

  /**
   * The finite set of literal values a node may take, or null if infinite /
   * unknown. Derived from positive ConstantEnumerations (intersection) or a
   * bounded integer range.
   */
  _finiteSpace(constraints: readonly DataConstraint[]): Constant[] | null {
    const positives = constraints.filter(c => c.positive).map(c => c.predicate);
    const enums = positives.filter(p => p instanceof ConstantEnumeration);
    const firstEnumeration = enums[0];
    if (firstEnumeration !== undefined) {
      let candidates = firstEnumeration.constants.slice();
      for (const e of enums.slice(1)) {
        candidates = candidates.filter(c1 => e.constants.some(c2 => constantsEqual(c1, c2)));
      }
      // Filter by the remaining positive/negative constraints.
      const negatives = constraints.filter(c => !c.positive).map(c => c.predicate);
      const others = positives.filter(p => !(p instanceof ConstantEnumeration));
      // The negative test must use the DEFINITE form: an undecidable predicate
      // (an opaque `InternalDatatype`, an unrecognised facet) must not drop a
      // candidate, because a space that is too small makes `_hasConsistentAssignment`
      // fail and report a clash the constraints do not imply.
      return candidates.filter(c =>
        others.every(p => constantSatisfies(c, p))
        && negatives.every(p => !constantDefinitelySatisfies(c, p)));
    }
    const negatives=constraints.filter(c=>!c.positive).map(c=>c.predicate);
    const temporal=dateTimeConjunction(positives,negatives);
    const numeric=numericConjunction(positives,negatives);
    const sequence=sequenceConjunction(positives,negatives);
    const floating=floatingConjunction(positives,negatives);
    const space=temporal!==null?enumerateDateTimes(temporal):floating!==null?enumerateFloating(floating):sequence!==null?enumerateSequence(sequence):numeric===null?enumerateFiniteSpace(positives):enumerateNumeric(numeric);
    return space===null?null:space.filter(value=>positives.every(p=>constantSatisfies(value,p))&&negatives.every(p=>!constantDefinitelySatisfies(value,p)));
  }

  /** Assign finite values subject only to actual inequality edges. */
  _hasConsistentAssignment(component: readonly Node[], spaces: readonly (readonly Constant[])[], graph: ReadonlyMap<Node, ReadonlySet<Node>>): boolean {
    if (component.length !== spaces.length) throw new TypeError('Finite spaces must align with graph vertices');
    const values: Constant[] = [], identity = new Map<Constant, number>();
    const rows = spaces.map(space => [...new Set(space.map(value => {
      let column = identity.get(value);
      if (column === undefined) {
        column = values.findIndex(existing => sameFiniteValue(existing, value));
        if (column < 0) { column = values.length; values.push(value); }
        identity.set(value, column);
      }
      return column;
    }))]);
    const positions = new Map(component.map((node, index) => [node, index]));
    const adjacency = component.map(node => {
      const neighbors = graph.get(node);
      if (neighbors === undefined) throw new Error('Missing finite-space graph vertex');
      return [...neighbors].map(neighbor => {
        const index = positions.get(neighbor);
        if (index === undefined) throw new Error('Finite-space edge leaves its component');
        return index;
      });
    });
    if (rows.some(row => row.length === 0)) return false;
    // Only a clique requires a system of globally distinct representatives.
    if (adjacency.every(neighbors => neighbors.length === component.length - 1)) return hasMatching(rows);
    return hasGraphAssignment(rows, adjacency);
  }
}

// Only established value equality may reduce graph candidates. Exact numerics,
// text and decoded binary values are compared by their actual value spaces;
// Unvalidated temporal families and opaque aliases retain separate candidates.
function sameFiniteValue(left: Constant, right: Constant): boolean {
  if (left === right || (left.datatypeIRI === right.datatypeIRI && left.lexicalValue === right.lexicalValue)) return true;
  const group = groupOf(left.datatypeIRI);
  if (group === GROUP.DATETIME) {
    const a = dateTimeValue(left), b = dateTimeValue(right);
    if (a !== null && b !== null) return constantsEqual(left, right);
  }
  return (group === GROUP.NUMERIC || group === GROUP.BOOLEAN || group === GROUP.BINARY || group === GROUP.STRING)
    && group === groupOf(right.datatypeIRI) && constantsEqual(left, right);
}

function hasMatching(rows: readonly (readonly number[])[]): boolean {
  const match = new Map<number, number>();
  const assign = (index: number, seen: Set<number>): boolean => {
    const row = rows[index];
    if (row === undefined) throw new Error('Missing matching candidate row');
    // Use a free candidate before searching an alternating path through holders.
    for(const value of row)if(!seen.has(value)&&!match.has(value)){match.set(value,index);return true;}
    for (const value of row) {
      if (seen.has(value)) continue;
      seen.add(value);
      const holder = match.get(value);
      if (holder === undefined || assign(holder, seen)) { match.set(value, index); return true; }
    }
    return false;
  };
  for (let index = 0; index < rows.length; index++) if (!assign(index, new Set<number>())) return false;
  return true;
}
function hasGraphAssignment(rows: readonly (readonly number[])[], adjacency: readonly (readonly number[])[]): boolean {
  const assignment: (number | null)[] = new Array<number | null>(rows.length).fill(null);
  const search = (): boolean => {
    let chosen = -1, choices: number[] | null = null, degree = -1;
    for (let index = 0; index < rows.length; index++) {
      if (assignment[index] !== null) continue;
      const row = rows[index], neighbors = adjacency[index];
      if (row === undefined || neighbors === undefined) throw new Error('Missing finite graph assignment row');
      const possible = row.filter(value => !neighbors.some(neighbor => assignment[neighbor] === value));
      if (possible.length === 0) return false;
      if (choices === null || possible.length < choices.length || (possible.length === choices.length && neighbors.length > degree)) {
        chosen = index; choices = possible; degree = neighbors.length;
      }
    }
    if (chosen < 0) return true;
    if (choices === null) throw new Error('Missing finite graph choices');
    for (const value of choices) { assignment[chosen] = value; if (search()) return true; }
    assignment[chosen] = null;
    return false;
  };
  return search();
}
