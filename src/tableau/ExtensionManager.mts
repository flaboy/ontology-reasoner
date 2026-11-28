import {InequalityExtensionTable} from './InequalityExtensionTable.mjs';
import type {ExistsDescriptionGraph} from '../model/DescriptionGraph.mjs';
import type { MergingManager } from './MergingManager.mjs';
import type { NominalIntroductionManager } from './NominalIntroductionManager.mjs';
import { ExtensionTable } from './ExtensionTable.mjs';
import type { GroundTuple, BinaryTuple, TernaryTuple, QuaternaryTuple, ExtensionTableOwner, ExtensionEntry } from './ExtensionTable.mjs';
import { DependencySet, PERMANENT } from './DependencySet.mjs';
import { Node } from './Node.mjs';
import { AtomicConcept, AtomicNegationConcept, LiteralDataRange, AtomicNegationDataRange,
  InternalDatatype, DatatypeRestriction, ConstantEnumeration, AtomicRole, InverseRole,
  NegatedAtomicRole, AnnotatedEquality, THING, NOTHING, RDFS_LITERAL, EQUALITY, INEQUALITY,
  internAtomicNegationDataRange, internNegatedAtomicRole } from '../model/DLPredicate.mjs';
import type { Predicate, Role, LiteralConcept, AtLeastConcept, AtLeastDataRange, DataRange } from '../model/DLPredicate.mjs';

export interface ExtensionManagerOwner extends ExtensionTableOwner {
  mergingManager: Pick<MergingManager, 'mergeNodes'>;
  nominalIntroduction: Pick<NominalIntroductionManager, 'canForgetAnnotation' | 'addAnnotatedEquality'> | null;
}
type ConceptPredicate = LiteralConcept | AtLeastConcept | AtLeastDataRange | ExistsDescriptionGraph;
type ExtensionTuple = readonly [] | GroundTuple;
type AssertionArguments = [...Node[], DependencySet | null | undefined] | [...Node[], DependencySet | null | undefined, boolean];
function populated(tuple: ExtensionTuple): tuple is GroundTuple { return tuple.length > 0; }
function nodeAt(nodes: readonly Node[], index: number): Node {
  const node = nodes[index];
  if (node === undefined) throw new TypeError(`Missing assertion node at position ${index}`);
  return node;
}
function tupleNode(tuple: GroundTuple, index: 1 | 2 | 3): Node {
  const node = tuple[index];
  if (node === undefined) throw new TypeError(`Missing tuple node at position ${index}`);
  return node;
}
function storedDependency(table: ExtensionTable, tuple: GroundTuple): DependencySet {
  const dependency = table.getDependencySet(tuple);
  if (dependency === null) throw new Error('Stored assertion is missing its dependency set');
  return dependency;
}
export const NOT_RDFS_LITERAL = internAtomicNegationDataRange(RDFS_LITERAL);

export class ExtensionManager {
  readonly tableau: ExtensionManagerOwner;
  readonly tables = new Map<number, ExtensionTable>();
  readonly binaryTable: ExtensionTable<BinaryTuple>;
  readonly ternaryTable: InequalityExtensionTable;
  readonly quaternaryTable: ExtensionTable<QuaternaryTuple>;
  clashDependencySet: DependencySet | null = null;
  private _addActive = false;
  constructor(tableau: ExtensionManagerOwner) {
    this.tableau = tableau;
    this.binaryTable = new ExtensionTable<BinaryTuple>(tableau, 2);
    this.ternaryTable = new InequalityExtensionTable(tableau);
    this.quaternaryTable = new ExtensionTable<QuaternaryTuple>(tableau, 4);
    this.tables.set(2, this.binaryTable);
    this.tables.set(3, this.ternaryTable);
    this.tables.set(4, this.quaternaryTable);
  }

  _getTable(arity: number): ExtensionTable {
    let t = this.tables.get(arity);
    if (!t) { t = new ExtensionTable(this.tableau, arity); this.tables.set(arity, t); }
    return t;
  }

  getExtensionTable(arity: 2): ExtensionTable<BinaryTuple>;
  getExtensionTable(arity: 3): ExtensionTable<TernaryTuple>;
  getExtensionTable(arity: 4): ExtensionTable<QuaternaryTuple>;
  getExtensionTable(arity: number): ExtensionTable;
  getExtensionTable(arity: number): ExtensionTable { return this._getTable(arity); }
  getBinaryExtensionTable():ExtensionTable<BinaryTuple>{return this.binaryTable;}
  getTernaryExtensionTable():ExtensionTable<TernaryTuple>{return this.ternaryTable;}
  getAllTables() { return [...this.tables.values()]; }

  addObjectInequalityGroup(nodes:readonly Node[],dependency:DependencySet):void {this.ternaryTable.groups.add(nodes,dependency);}
  transferObjectInequalities(from:Node,into:Node,dependency:DependencySet):DependencySet|null {return this.ternaryTable.groups.transfer(from,into,dependency);}

  // ---- clash state ----------------------------------------------------------

  clearClash() { this.clashDependencySet = null; }
  setClash(dependencySet: DependencySet | null | undefined)  { this.clashDependencySet = dependencySet || PERMANENT; }
  containsClash() { return this.clashDependencySet !== null; }
  getClashDependencySet() { return this.clashDependencySet; }

  // ---- membership -----------------------------------------------------------

  containsConceptAssertion(concept: ConceptPredicate, node: Node) {
    if (node.isAbstract() && concept === THING) return true;
    return this.binaryTable.containsTuple([concept, node]);
  }

  containsDataRangeAssertion(range: DataRange, node: Node) {
    if (!node.isAbstract() && range === RDFS_LITERAL) return true;
    return this.binaryTable.containsTuple([range, node]);
  }

  containsRoleAssertion(role: Role, from: Node, to: Node) {
    if (role instanceof AtomicRole) {
      return this.ternaryTable.containsTuple([role, from, to]);
    }
    // InverseRole: R⁻(a,b) ≡ R(b,a)
    return this.ternaryTable.containsTuple([role.inverseRole, to, from]);
  }

  containsAssertion(predicate: Predicate, ...nodes: Node[]) {
    if (predicate === THING) return true;
    if (predicate === EQUALITY) return nodes[0] === nodes[1];
    if (predicate instanceof AnnotatedEquality) {
      return this.tableau.nominalIntroduction !== null
        && this.tableau.nominalIntroduction.canForgetAnnotation(predicate, nodeAt(nodes, 0), nodeAt(nodes, 1), nodeAt(nodes, 2))
        && nodes[0] === nodes[1];
    }
    const arity = nodes.length + 1;
    return this._getTable(arity).containsTuple([predicate, ...nodes]);
  }

  containsTuple(tuple: ExtensionTuple) {
    if (!populated(tuple)) return this.containsClash();
    if (tuple[0] === THING) return true;
    if (tuple[0] === EQUALITY) return tuple[1] === tuple[2];
    if (tuple[0] instanceof AnnotatedEquality) {
      return this.tableau.nominalIntroduction !== null
        && this.tableau.nominalIntroduction.canForgetAnnotation(tuple[0], tupleNode(tuple, 1), tupleNode(tuple, 2), tupleNode(tuple, 3))
        && tuple[1] === tuple[2];
    }
    return this._getTable(tuple.length).containsTuple(tuple);
  }

  getAssertionDependencySet(predicate: Predicate, ...nodes: Node[]) {
    if (predicate === THING) return PERMANENT;
    if (predicate === EQUALITY) return nodes[0] === nodes[1] ? PERMANENT : null;
    const arity = nodes.length + 1;
    return this._getTable(arity).getDependencySet([predicate, ...nodes]);
  }

  getConceptAssertionDependencySet(concept: ConceptPredicate, node: Node) {
    if (concept === THING) return PERMANENT;
    return this.binaryTable.getDependencySet([concept, node]);
  }

  getDataRangeAssertionDependencySet(range: DataRange, node: Node) {
    if (range === RDFS_LITERAL) return PERMANENT;
    return this.binaryTable.getDependencySet([range, node]);
  }

  getRoleAssertionDependencySet(role: Role, from: Node, to: Node) {
    if (role instanceof AtomicRole) return this.ternaryTable.getDependencySet([role, from, to]);
    return this.ternaryTable.getDependencySet([role.inverseRole, to, from]);
  }

  getTupleDependencySet(tuple: ExtensionTuple) {
    if (!populated(tuple)) return this.clashDependencySet;
    return this._getTable(tuple.length).getDependencySet(tuple);
  }

  // ---- addition -------------------------------------------------------------

  addConceptAssertion(concept: ConceptPredicate, node: Node, dependencySet: DependencySet | null | undefined, isCore = true) {
    return this._addTuple([concept, node], dependencySet, isCore);
  }

  addDataRangeAssertion(range: DataRange, node: Node, dependencySet: DependencySet | null | undefined, isCore = true) {
    return this._addTuple([range, node], dependencySet, isCore);
  }

  addRoleAssertion(role: Role, from: Node, to: Node, dependencySet: DependencySet | null | undefined, isCore = true) {
    if (role instanceof AtomicRole) return this._addTuple([role, from, to], dependencySet, isCore);
    return this._addTuple([role.inverseRole, to, from], dependencySet, isCore);
  }

  /**
   * addAssertion(predicate, ...nodes, dependencySet [, isCore]).
   * The dependency set is the last argument unless a boolean follows it.
   */
  addAssertion(predicate: Predicate, ...rest: AssertionArguments): boolean {
    let isCore = true;
    const last = rest[rest.length - 1];
    if (typeof last === 'boolean') { isCore = last; rest.pop(); }
    const dependencySet = rest.pop();
    if (dependencySet != null && !(dependencySet instanceof DependencySet)) throw new TypeError('Invalid assertion dependency set');
    const nodes: Node[] = [];
    for (const node of rest) {
      if (!(node instanceof Node)) throw new TypeError('Invalid assertion node');
      nodes.push(node);
    }
    return this._addTuple([predicate, ...nodes], dependencySet, isCore);
  }

  /**
   * Central tuple addition with dispatch. Returns true if the tuple was newly
   * added (or a new clash/merge was triggered), false if it was already present.
   */
  addTuple(tuple: ExtensionTuple, dependencySet: DependencySet | null | undefined, isCore = true): boolean {
    return this._addTuple(tuple, dependencySet, isCore);
  }

  _addTuple(tuple: ExtensionTuple, dependencySet: DependencySet | null | undefined, isCore = true): boolean {
    const ds = dependencySet || PERMANENT;
    if (!populated(tuple)) {
      const wasNoClash = this.clashDependencySet === null;
      this.setClash(ds);
      return wasNoClash;
    }
    let predicate = tuple[0];
    // R⁻(a,b) is stored as R(b,a): the tables only ever hold atomic roles.
    if (predicate instanceof InverseRole) {
      predicate = predicate.inverseRole;
      tuple = [predicate, tupleNode(tuple, 2), tupleNode(tuple, 1)];
    }
    if (predicate === EQUALITY) {
      return this.tableau.mergingManager.mergeNodes(tupleNode(tuple, 1), tupleNode(tuple, 2), ds);
    }
    if (predicate instanceof AnnotatedEquality) {
      if (this.tableau.nominalIntroduction === null) throw new TypeError('Nominal introduction is unavailable');
      return this.tableau.nominalIntroduction
        .addAnnotatedEquality(predicate, tupleNode(tuple, 1), tupleNode(tuple, 2), tupleNode(tuple, 3), ds);
    }
    if (this._addActive) {
      // Reentrant simple additions (e.g. Inequality generated during clash
      // detection) go straight to the table, mirroring HermiT's comment.
      return this._getTable(tuple.length).addTuple(tuple, ds, isCore);
    }
    this._addActive = true;
    try {
      const table = this._getTable(tuple.length);
      // ExtensionTable.addTuple already runs postAdd (node counters, strategy
      // notification, clash detection) for genuinely new tuples.
      return table.addTuple(tuple, ds, isCore);
    } finally {
      this._addActive = false;
    }
  }

  // ---- clash detection (ClashManager.tupleAdded) ----------------------------

  /**
   * ClashManager.tupleAdded. Invoked from Tableau.tupleAdded, which the
   * ExtensionTable calls for every genuinely new tuple.
   * @param {ExtensionTable} table the table the tuple was added to
   */
  detectClash(table: ExtensionTable, tuple: GroundTuple, dependencySet: DependencySet, _isCore = true) {
    return this._detectClash(tuple, dependencySet, table);
  }

  /** The negation of a unary predicate, or null when it has none. */
  negationOf(predicate: Predicate): Predicate | null { return this._negationOf(predicate); }

  _detectClash(tuple: GroundTuple, dependencySet: DependencySet, table: ExtensionTable): void {
    const predicate = tuple[0];
    const node0 = tupleNode(tuple, 1);

    // Rule 1: NOTHING, ¬rdfs:Literal, or Inequality(n,n).
    if (predicate === NOTHING || predicate === NOT_RDFS_LITERAL
      || (predicate === INEQUALITY && tuple[1] === tuple[2])) {
      this.setClash(dependencySet);
      return;
    }

    // Rule 2: concept/data-range and its negation on the same node.
    const isDataRangePred = predicate instanceof LiteralDataRange
      || predicate instanceof InternalDatatype
      || predicate instanceof DatatypeRestriction
      || predicate instanceof ConstantEnumeration;
    const isNegatedInternalDatatype = predicate instanceof AtomicNegationDataRange
      && predicate.dataRange instanceof InternalDatatype;

    if (isDataRangePred || isNegatedInternalDatatype
      || (predicate instanceof AtomicConcept && node0.numberOfNegatedAtomicConcepts > 0)
      || (predicate instanceof AtomicNegationConcept && node0.numberOfPositiveAtomicConcepts > 0)) {
      const negation = this._negationOf(predicate);
      if (negation) {
        const negTuple: BinaryTuple = [negation, node0];
        if (table.containsTuple(negTuple)) {
          const otherDs = storedDependency(table, negTuple);
          this.setClash(dependencySet.union(otherDs));
          return;
        }
      }
    }

    // Rule 3 & 4: role and negated role on the same edge; concrete inequalities.
    if ((predicate instanceof AtomicRole && node0.numberOfNegatedRoleAssertions > 0)
      || predicate instanceof NegatedAtomicRole) {
      let searchPredicate;
      if (predicate instanceof AtomicRole) {
        searchPredicate = internNegatedAtomicRole(predicate);
      } else {
        searchPredicate = predicate.atomicRole;
      }
      const target = tupleNode(tuple, 2);
      const negTuple: TernaryTuple = [searchPredicate, node0, target];
      if (this.ternaryTable.containsTuple(negTuple)) {
        const otherDs = storedDependency(this.ternaryTable, negTuple);
        this.setClash(dependencySet.union(otherDs));
        return;
      }
      // Rule 4: if the target node is concrete, generate inequalities between
      // all distinct concrete successors of (node0, searchPredicate).
      if (!target.isAbstract()) {
        this._generateConcreteInequalities(searchPredicate, node0, target, dependencySet);
      }
    }
  }

  _generateConcreteInequalities(searchPredicate: AtomicRole | NegatedAtomicRole, node0: Node, concreteNode: Node, dependencySet: DependencySet): void {
    const entries = this.ternaryTable.retrieve(searchPredicate, [node0, null]);
    for (const e of entries) {
      const other = e.tuple[2];
      if (!other || other.isAbstract() || other === concreteNode) continue;
      const ineqTuple: TernaryTuple = [INEQUALITY, concreteNode, other];
      if (this.ternaryTable.containsTupleRaw(ineqTuple)) continue;
      const unionDs = dependencySet.union(e.dependencySet);
      // Reentrant add directly to the ternary table (mirrors HermiT). The table
      // itself notifies the Tableau, which runs clash detection.
      this.ternaryTable.addTuple(ineqTuple, unionDs, true);
    }
  }

  /** The negation predicate of a unary concept/data-range predicate, or null. */
  _negationOf(predicate: Predicate): Predicate | null {
    // `getNegation()` already special-cases owl:Thing/owl:Nothing, so delegate
    // rather than calling the interners directly.
    if (predicate instanceof AtomicConcept
      || predicate instanceof AtomicNegationConcept
      || predicate instanceof LiteralDataRange
      || predicate instanceof AtomicNegationDataRange
      || predicate instanceof InternalDatatype
      || predicate instanceof DatatypeRestriction
      || predicate instanceof ConstantEnumeration) {
      return predicate.getNegation();
    }
    return null;
  }

  // ---- propagation / backtracking ------------------------------------------

  /**
   * Rotate the delta windows of every table. Returns true iff at least one
   * table had a non-empty delta-new window (i.e. new facts were produced).
   */
  propagateDeltaNew() {
    let changed = false;
    for (const table of this.tables.values()) {
      if (table.propagateDeltaNew()) changed = true;
    }
    return changed;
  }

  hasDeltaNew() {
    for (const table of this.tables.values()) if (table.hasDeltaNew()) return true;
    return false;
  }

  branchingPointPushed() {
    for (const table of this.tables.values()) table.branchingPointPushed();
  }

  backtrack() {
    const removed: ExtensionEntry[] = [];
    for (const table of this.tables.values()) removed.push(...table.backtrack());
    return removed;
  }

  clear() {
    for (const table of this.tables.values()) table.clear();
    this.clashDependencySet = null;
  }
}

