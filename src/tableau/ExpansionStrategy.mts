import {ExistsDescriptionGraph} from '../model/DescriptionGraph.mjs';
import type {DescriptionGraphManager} from './DescriptionGraphManager.mjs';
import type {DLClause} from '../model/DLClause.mjs';
import type {Variable} from '../model/Term.mjs';
import type {DataRange} from '../model/DLPredicate.mjs';
import { BranchingPoint } from './BranchingPoint.mjs';
import type { BranchingPointTableau } from './BranchingPoint.mjs';
import { AtomicConcept, AtomicRole, AtLeastDataRange, INEQUALITY } from '../model/DLPredicate.mjs';
import type { AtLeastConcept, LiteralConcept } from '../model/DLPredicate.mjs';
import type { Node, ExistentialRestriction } from './Node.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { DLOntology } from '../model/DLOntology.mjs';
import type { ExtensionManager } from './ExtensionManager.mjs';
import type { ExtensionEntry, TernaryTuple } from './ExtensionTable.mjs';
import type { ExistentialExpansionManager, ExistentialExpansionTableau } from './ExistentialExpansionManager.mjs';
import type { BlockingStrategy, BlockingTableau } from './BlockingStrategy.mjs';

export interface ExpansionTableau extends Omit<BranchingPointTableau, 'extensionManager'>, BlockingTableau, ExistentialExpansionTableau {
  readonly descriptionGraphManager?:Pick<DescriptionGraphManager,'isSatisfied'|'expand'>;
  readonly existentialExpansionManager: ExistentialExpansionManager;
  pushBranchingPoint(point: BranchingPoint): void;
  createNewNINode(dependencySet: DependencySet): Node;
  getCurrentBranchingPointLevel(): number;
  checkInterrupt(): void;
  isInternalIRI(iri: string): boolean;
}
export interface ReusedIndividual {
  readonly node: Node;
  readonly branchingPointLevel: number;
}

export const SAT = Object.freeze({
  NOT_SATISFIED: 0,
  PERMANENTLY_SATISFIED: 1,
  CURRENTLY_SATISFIED: 2
});

export type Satisfaction = typeof SAT[keyof typeof SAT];
export abstract class AbstractExpansionStrategy {
  readonly blockingStrategy: BlockingStrategy;
  readonly expandNodeAtATime: boolean;
  readonly processedExistentials: ExistentialRestriction[];
  readonly auxiliaryNodes1: Node[];
  readonly auxiliaryNodes2: Node[];
  tableau: ExpansionTableau | null;
  extensionManager: ExtensionManager | null;
  existentialExpansionManager: ExistentialExpansionManager | null;
  abstract isDeterministic(): boolean;
  protected get activeTableau(): ExpansionTableau {
    if (this.tableau === null) throw new Error('Expansion strategy must be initialized');
    return this.tableau;
  }
  protected get extensions(): ExtensionManager {
    if (this.extensionManager === null) throw new Error('Expansion strategy must be initialized');
    return this.extensionManager;
  }
  protected get expansionManager(): ExistentialExpansionManager {
    if (this.existentialExpansionManager === null) throw new Error('Expansion strategy must be initialized');
    return this.existentialExpansionManager;
  }
  protected restrictionDependency(restriction: ExistentialRestriction, node: Node): DependencySet {
    const dependency = this.extensions.getConceptAssertionDependencySet(restriction, node);
    if (dependency === null) throw new TypeError('Existential restriction requires its source assertion');
    return dependency;
  }
  /**
   * @param {BlockingStrategy} blockingStrategy
   * @param {boolean} expandNodeAtATime stop the sweep after the first expansion
   */
  constructor(blockingStrategy: BlockingStrategy, expandNodeAtATime: boolean) {
    this.blockingStrategy = blockingStrategy;
    this.expandNodeAtATime = expandNodeAtATime;
    this.processedExistentials = [];
    this.auxiliaryNodes1 = [];
    this.auxiliaryNodes2 = [];
    this.tableau = null;
    this.extensionManager = null;
    this.existentialExpansionManager = null;
  }

  initialize(tableau: ExpansionTableau): void {
    this.tableau = tableau;
    this.extensionManager = tableau.extensionManager;
    this.existentialExpansionManager = tableau.existentialExpansionManager;
    this.blockingStrategy.initialize(tableau);
  }

  clear() {
    this.blockingStrategy.clear();
    this.processedExistentials.length = 0;
  }

  /**
   * Forwarded from `Tableau.setAdditionalDLOntology` / `clearAdditionalDLOntology`
   * so the blocking strategy can disable the signature cache while a query
   * (additional) ontology is in effect (HermiT's `updateBlockingSignatureCacheUsage`).
   */
  additionalDLOntologySet(additionalDLOntology: DLOntology) {
    if (typeof this.blockingStrategy.additionalDLOntologySet === 'function') {
      this.blockingStrategy.additionalDLOntologySet(additionalDLOntology);
    }
  }

  additionalDLOntologyCleared() {
    if (typeof this.blockingStrategy.additionalDLOntologyCleared === 'function') {
      this.blockingStrategy.additionalDLOntologyCleared();
    }
  }

  /**
   * One expansion sweep. Returns true if the extension changed (i.e. the
   * saturation loop must run again).
   */
  expandExistentials(finalChance: boolean): boolean {
    this.blockingStrategy.computeBlocking(finalChance);
    let extensionsChanged = false;
    let node = this.activeTableau.firstTableauNode;
    while (node !== null && (!extensionsChanged || !this.expandNodeAtATime)) {
      if (node.isActive() && !node.isBlocked() && node.hasUnprocessedExistentials()) {
        // The node's unprocessed set may change during operation: copy it.
        this.processedExistentials.length = 0;
        for (const ec of node.unprocessedExistentials) this.processedExistentials.push(ec);
        // HermiT iterates the copy backwards.
        for (let index = this.processedExistentials.length - 1; index >= 0; index--) {
          const atLeast = this.processedExistentials[index];
          if (atLeast === undefined) throw new Error('Missing copied existential restriction');
          if(atLeast instanceof ExistsDescriptionGraph){const graphs=this.activeTableau.descriptionGraphManager;if(graphs===undefined)throw new TypeError('Description graph manager is required');if(!graphs.isSatisfied(atLeast,node)){graphs.expand(atLeast,node);extensionsChanged=true;}else this.activeTableau.tableauMonitor?.existentialSatisfied?.(atLeast,node);this.expansionManager.markExistentialProcessed(atLeast,node);this.activeTableau.checkInterrupt();continue;}
          switch (this.isSatisfied(atLeast, node)) {
            case SAT.NOT_SATISFIED:
              this.expandExistential(atLeast, node);
              extensionsChanged = true;
              break;
            case SAT.PERMANENTLY_SATISFIED:
              this.expansionManager.markExistentialProcessed(atLeast, node);
              this.activeTableau.tableauMonitor?.existentialSatisfied?.(atLeast,node);
              break;
            case SAT.CURRENTLY_SATISFIED:
              this.activeTableau.tableauMonitor?.existentialSatisfied?.(atLeast,node);
              // Leave unprocessed: NN/NI merges may break the satisfier.
              break;
          }
          this.activeTableau.checkInterrupt();
        }
      }
      node = node.nextTableauNode;
      this.activeTableau.checkInterrupt();
    }
    return extensionsChanged;
  }

  // ---- satisfaction test ------------------------------------------------------

  /**
   * Is ≥n R.C already satisfied on forNode?
   * @returns {number} one of SAT.*
   */
  isSatisfied(atLeast: AtLeastConcept | AtLeastDataRange, forNode: Node): Satisfaction {
    const cardinality = atLeast.number;
    if (cardinality <= 0) return SAT.PERMANENTLY_SATISFIED;
    const onRole = atLeast.onRole;
    const em = this.extensions;
    const ternary = em.ternaryTable;

    // Retrieve candidate successors: R(forNode,?) or R⁻(?,forNode)≡RInv(forNode,?) swapped.
    let entries: ExtensionEntry<TernaryTuple>[], toNodeIndex: 1 | 2;
    if (onRole instanceof AtomicRole) {
      entries = ternary.retrieve(onRole, [forNode, null]);
      toNodeIndex = 2;
    } else {
      entries = ternary.retrieve(onRole.inverseRole, [null, forNode]);
      toNodeIndex = 1;
    }

    const target = atLeast instanceof AtLeastDataRange ? atLeast.toDataRange : atLeast.toConcept;

    const hasTarget = (toNode: Node): boolean => {
      if (atLeast instanceof AtLeastDataRange) return em.containsDataRangeAssertion(atLeast.toDataRange, toNode);
      // A blocked successor only counts if it is forNode's direct child
      // (its label is still fully present on the branch to the blocker).
      return (!toNode.isBlocked() || forNode.isParentOf(toNode))
        && em.containsConceptAssertion(atLeast.toConcept, toNode);
    };

    if (cardinality === 1) {
      for (const e of entries) {
        const toNode = e.tuple[toNodeIndex];
        if (hasTarget(toNode)) {
          if (this.isPermanentSatisfier(forNode, toNode)
            && this.blockingStrategy.isPermanentAssertion(target, toNode)) {
            return SAT.PERMANENTLY_SATISFIED;
          }
          return SAT.CURRENTLY_SATISFIED;
        }
      }
      return SAT.NOT_SATISFIED;
    }

    // cardinality > 1: collect satisfiers, then look for n pairwise-unequal ones.
    this.auxiliaryNodes1.length = 0;
    let allSatisfiersArePermanent = true;
    for (const e of entries) {
      const toNode = e.tuple[toNodeIndex];
      if (hasTarget(toNode)) {
        if (!this.isPermanentSatisfier(forNode, toNode)
          || !this.blockingStrategy.isPermanentAssertion(target, toNode)) {
          allSatisfiersArePermanent = false;
        }
        this.auxiliaryNodes1.push(toNode);
      }
    }
    if (this.auxiliaryNodes1.length >= cardinality) {
      this.auxiliaryNodes2.length = 0;
      if (this.containsSubsetOfNUnequalNodes(this.auxiliaryNodes1, 0, this.auxiliaryNodes2, cardinality)) {
        return allSatisfiersArePermanent ? SAT.PERMANENTLY_SATISFIED : SAT.CURRENTLY_SATISFIED;
      }
    }
    return SAT.NOT_SATISFIED;
  }

  /**
   * A satisfier is permanent when no future merge/prune can remove it: the
   * node itself, its parent, its child, or any root node.
   */
  isPermanentSatisfier(forNode: Node, toNode: Node): boolean {
    return forNode === toNode
      || forNode.parent === toNode
      || toNode.parent === forNode
      || toNode.isRootNode();
  }

  /** Recursive selection of `cardinality` pairwise-Inequality nodes. */
  containsSubsetOfNUnequalNodes(nodes: readonly Node[], startAt: number, selectedNodes: Node[], cardinality: number): boolean {
    if (selectedNodes.length === cardinality) return true;
    outer:
    for (let index = startAt; index < nodes.length; index++) {
      const node = nodes[index];
      if (node === undefined) throw new Error('Missing inequality candidate');
      for (const selectedNode of selectedNodes) {
        if (!this.extensions.containsAssertion(INEQUALITY, node, selectedNode)
          && !this.extensions.containsAssertion(INEQUALITY, selectedNode, node)) {
          continue outer;
        }
      }
      selectedNodes.push(node);
      if (this.containsSubsetOfNUnequalNodes(nodes, index + 1, selectedNodes, cardinality)) return true;
      selectedNodes.pop();
    }
    return false;
  }

  // ---- notifications forwarded to the blocking strategy ----------------------

  coreVariables(clause: DLClause, variables: readonly Variable[], values: readonly (Node | null)[]): boolean[] { return this.blockingStrategy.coreVariables(clause, variables, values); }
  assertionAddedDataRange(range: DataRange, node: Node, core = true): void { this.blockingStrategy.assertionAddedDataRange(range, node, core); }
  assertionRemovedDataRange(range: DataRange, node: Node, core = true): void { this.blockingStrategy.assertionRemovedDataRange(range, node, core); }
  assertionAddedConcept(concept: LiteralConcept | ExistentialRestriction, node: Node, isCore = true): void { this.blockingStrategy.assertionAddedConcept(concept, node, isCore); }
  assertionRemovedConcept(concept: LiteralConcept | ExistentialRestriction, node: Node, isCore = true): void { this.blockingStrategy.assertionRemovedConcept(concept, node, isCore); }
  assertionAddedRole(role: AtomicRole, from: Node, to: Node, isCore = true): void { this.blockingStrategy.assertionAddedRole(role, from, to, isCore); }
  assertionRemovedRole(role: AtomicRole, from: Node, to: Node, isCore = true): void { this.blockingStrategy.assertionRemovedRole(role, from, to, isCore); }
  assertionCoreSet(predicate: import('../model/DLPredicate.mjs').Predicate, node: Node, target?: Node): void { this.blockingStrategy.assertionCoreSet(predicate, node, target); }
  nodesMerged(mergeFrom: Node, mergeInto: Node): void { this.blockingStrategy.nodesMerged(mergeFrom, mergeInto); }
  nodesUnmerged(mergeFrom: Node, mergeInto: Node): void { this.blockingStrategy.nodesUnmerged(mergeFrom, mergeInto); }
  nodeStatusChanged(node: Node): void { this.blockingStrategy.nodeStatusChanged(node); }
  nodeInitialized(node: Node): void { this.blockingStrategy.nodeInitialized(node); }
  nodeDestroyed(node: Node): void { this.blockingStrategy.nodeDestroyed(node); }
  branchingPointPushed() { /* base: nothing */ }
  backtrack() { /* base: nothing */ }
  modelFound() { this.blockingStrategy.modelFound(); }
  isExact() { return this.blockingStrategy.isExact(); }

  /** Abstract: perform the actual expansion of one restriction. */
  abstract expandExistential(atLeast: AtLeastConcept | AtLeastDataRange, forNode: Node): void;
}

// ===========================================================================
// IndividualReuseStrategy — HermiT's default strategy.
// ===========================================================================

class IndividualReuseBranchingPoint extends BranchingPoint {
  readonly owner: ExpansionTableau;
  readonly strategy: IndividualReuseStrategy;
  readonly existential: AtLeastConcept;
  readonly node: Node;
  readonly wasParentReuse: boolean;
  constructor(tableau: ExpansionTableau, strategy: IndividualReuseStrategy, existential: AtLeastConcept, node: Node, wasParentReuse: boolean) {
    super(tableau);
    this.owner = tableau;
    this.strategy = strategy;
    this.existential = existential;
    this.node = node;
    this.wasParentReuse = wasParentReuse;
  }

  override startNextChoice(tableau: BranchingPointTableau, clashDependencySet: DependencySet): void {
    if (!this.wasParentReuse) {
      const concept = this.existential.toConcept;
      if (!(concept instanceof AtomicConcept)) throw new Error('Model reuse requires an atomic concept');
      this.strategy.dontReuseConceptsThisRun.add(concept);
    }
    const dependencySet = tableau.dependencySetFactory.removeBranchingPoint(clashDependencySet, this.level);
    const existentialNode = this.owner.createNewTreeNode(dependencySet, this.node);
    this.owner.extensionManager.addConceptAssertion(this.existential.toConcept, existentialNode, dependencySet);
    this.owner.extensionManager.addRoleAssertion(this.existential.onRole, this.node, existentialNode, dependencySet);
  }
}

export class IndividualReuseStrategy extends AbstractExpansionStrategy {
  readonly isDeterministicFlag: boolean;
  readonly reusedNodes: Map<AtomicConcept, ReusedIndividual>;
  readonly doReuseConceptsAlways: Set<AtomicConcept>;
  readonly dontReuseConceptsThisRun: Set<AtomicConcept>;
  readonly dontReuseConceptsEver: Set<AtomicConcept>;
  readonly reuseBacktrackingTable: AtomicConcept[];
  readonly indicesByBranchingPoint: (number | undefined)[];
  /**
   * @param {BlockingStrategy} blockingStrategy
   * @param {boolean} isDeterministic true when the ontology is Horn (no
   *        disjunctions can arise) — reuse then needs no branching points.
   */
  constructor(blockingStrategy: BlockingStrategy, isDeterministic: boolean) {
    super(blockingStrategy, true);
    this.isDeterministicFlag = isDeterministic;
    /** AtomicConcept → {node, branchingPointLevel} */
    this.reusedNodes = new Map<AtomicConcept, ReusedIndividual>();
    this.doReuseConceptsAlways = new Set<AtomicConcept>();
    this.dontReuseConceptsThisRun = new Set<AtomicConcept>();
    this.dontReuseConceptsEver = new Set<AtomicConcept>();
    // Backtracking: concepts registered per branching-point level.
    this.reuseBacktrackingTable = [];
    this.indicesByBranchingPoint = [0];
  }

  override initialize(tableau: ExpansionTableau): void {
    super.initialize(tableau);
    this.doReuseConceptsAlways.clear();
    this.dontReuseConceptsEver.clear();
  }

  override clear() {
    super.clear();
    this.reusedNodes.clear();
    this.reuseBacktrackingTable.length = 0;
    this.dontReuseConceptsThisRun.clear();
    for (const c of this.dontReuseConceptsEver) this.dontReuseConceptsThisRun.add(c);
  }

  override branchingPointPushed() {
    const point = this.activeTableau.getCurrentBranchingPoint();
    if (point === undefined) throw new Error('Reuse checkpoint requires a current branching point');
    const level = point.level;
    this.indicesByBranchingPoint[level] = this.reuseBacktrackingTable.length;
  }

  override backtrack() {
    const point = this.activeTableau.getCurrentBranchingPoint();
    if (point === undefined) throw new Error('Reuse checkpoint requires a current branching point');
    const level = point.level;
    const requiredSize = this.indicesByBranchingPoint[level] || 0;
    for (let i = this.reuseBacktrackingTable.length - 1; i >= requiredSize; i--) {
      const concept = this.reuseBacktrackingTable[i];
      if (concept === undefined) throw new Error('Missing reuse rollback concept');
      this.reusedNodes.delete(concept);
    }
    this.reuseBacktrackingTable.length = requiredSize;
  }

  override modelFound() {
    super.modelFound();
    for (const c of this.dontReuseConceptsThisRun) this.dontReuseConceptsEver.add(c);
  }

  override isDeterministic() { return this.isDeterministicFlag; }

  // ---- the expansion itself ----------------------------------------------------

  override expandExistential(atLeast: AtLeastConcept | AtLeastDataRange, forNode: Node): void {
    // Mark processed BEFORE branching takes place (HermiT's discipline): the
    // branching point's alternative re-asserts via a fresh tree node, and the
    // restriction must not be re-expanded on the alternative branch.
    this.expansionManager.markExistentialProcessed(atLeast, forNode);
    if (this.expansionManager.tryFunctionalExpansion(atLeast, forNode)) return;
    if (atLeast instanceof AtLeastDataRange) {
      this.expansionManager.doNormalExpansionDataRange(atLeast, forNode);
      return;
    }
    if (this.tryParentReuse(atLeast, forNode)) return;
    if (this.expandWithModelReuse(atLeast, forNode)) return;
    this.expansionManager.doNormalExpansionConcept(atLeast, forNode);
  }

  /** ≥1 R.C where the parent already has C: point the edge at the parent. */
  tryParentReuse(atLeastConcept: AtLeastConcept, node: Node): boolean {
    if (atLeastConcept.number !== 1) return false;
    const parent = node.parent;
    if (parent === null) return false;
    if (!this.extensions.containsConceptAssertion(atLeastConcept.toConcept, parent)) return false;
    let dependencySet = this.restrictionDependency(atLeastConcept, node);
    if (!this.isDeterministicFlag) {
      const bp = new IndividualReuseBranchingPoint(this.activeTableau, this, atLeastConcept, node, true);
      this.activeTableau.pushBranchingPoint(bp);
      dependencySet = this.activeTableau.dependencySetFactory.addBranchingPoint(dependencySet, bp.level);
    }
    this.extensions.addRoleAssertion(atLeastConcept.onRole, node, parent, dependencySet);
    return true;
  }

  /**
   * ≥1 R.C with C an external atomic concept: all such existentials share ONE
   * node per concept (created as a root "NI" node so keys don't apply).
   */
  expandWithModelReuse(atLeastConcept: AtLeastConcept, node: Node): boolean {
    const toConcept = atLeastConcept.toConcept;
    if (!(toConcept instanceof AtomicConcept)) return false;
    if (this.activeTableau.isInternalIRI(toConcept.iri)) return false;
    if (atLeastConcept.number !== 1) return false;
    if (!this.doReuseConceptsAlways.has(toConcept) && this.dontReuseConceptsThisRun.has(toConcept)) return false;

    let dependencySet = this.restrictionDependency(atLeastConcept, node);
    let existentialNode: Node;
    const reuseInfo = this.reusedNodes.get(toConcept);
    if (reuseInfo === undefined) {
      // First expansion for this concept: create the shared node.
      if (!this.isDeterministicFlag) {
        const bp = new IndividualReuseBranchingPoint(this.activeTableau, this, atLeastConcept, node, false);
        this.activeTableau.pushBranchingPoint(bp);
        dependencySet = this.activeTableau.dependencySetFactory.addBranchingPoint(dependencySet, bp.level);
      }
      existentialNode = this.activeTableau.createNewNINode(dependencySet);
      this.reusedNodes.set(toConcept, {
        node: existentialNode,
        branchingPointLevel: this.activeTableau.getCurrentBranchingPointLevel()
      });
      this.extensions.addConceptAssertion(toConcept, existentialNode, dependencySet);
      this.reuseBacktrackingTable.push(toConcept);
    } else {
      dependencySet = reuseInfo.node.addCanonicalNodeDependencySet(dependencySet);
      existentialNode = reuseInfo.node.getCanonicalNode();
      if (!this.isDeterministicFlag) {
        dependencySet = this.activeTableau.dependencySetFactory.addBranchingPoint(dependencySet, reuseInfo.branchingPointLevel);
      }
    }
    this.extensions.addRoleAssertion(atLeastConcept.onRole, node, existentialNode, dependencySet);
    return true;
  }
}

/**
 * HermiT's simplest strategy: expand every existential on the oldest node that
 * still has one, creating fresh successors. Always deterministic (it never
 * pushes a branching point), so it is used when the ontology is not Horn or
 * when individual reuse would be unsound.
 */
export class CreationOrderStrategy extends AbstractExpansionStrategy {
  constructor(blockingStrategy: BlockingStrategy) {
    super(blockingStrategy, true);
  }
  override isDeterministic() { return true; }
  override expandExistential(atLeast: AtLeastConcept | AtLeastDataRange, forNode: Node): void {
    this.expansionManager.expand(atLeast, forNode);
    this.expansionManager.markExistentialProcessed(atLeast, forNode);
  }
}
