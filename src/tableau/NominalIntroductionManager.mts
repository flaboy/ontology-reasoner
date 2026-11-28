import { BranchingPoint } from './BranchingPoint.mjs';
import type { BranchingPointTableau } from './BranchingPoint.mjs';
import { PERMANENT } from './DependencySet.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { DependencySetFactory } from './DependencySetFactory.mjs';
import type { MergingManager } from './MergingManager.mjs';
import type { Node } from './Node.mjs';
import type { AnnotatedEquality } from '../model/DLPredicate.mjs';

export interface NominalIntroductionTableau extends BranchingPointTableau {
  readonly mergingManager: MergingManager;
  getCurrentBranchingPoint(): {readonly level: number} | undefined;
  pushBranchingPoint(point: BranchingPoint): void;
  createNewNINode(dependencySet: DependencySet): Node;
  checkInterrupt(): void;
}
export interface QueuedAnnotatedEquality {
  readonly annotatedEquality: AnnotatedEquality;
  readonly node0: Node;
  readonly node1: Node;
  readonly node2: Node;
  readonly dependencySet: DependencySet;
}
export interface NominalCheckpoint {
  readonly firstUnprocessed: number;
  readonly numberOfEqualities: number;
  readonly rootTrailMark: number;
}

/** Root mappings use a reversible suffix, so each branch stores only an offset. */
class NIRootIndex extends Map<string, Node> {
  private readonly trail: {readonly key: string; readonly previous: Node | undefined}[] = [];

  override set(key: string, value: Node): this {
    const previous = super.get(key);
    if (previous !== value) {
      this.trail.push({key, previous});
      super.set(key, value);
    }
    return this;
  }

  override delete(key: string): boolean {
    const previous = super.get(key);
    if (previous === undefined) return false;
    this.trail.push({key, previous});
    return super.delete(key);
  }

  override clear(): void {
    for (const key of super.keys()) this.delete(key);
  }

  mark(): number { return this.trail.length; }

  rollback(mark: number): void {
    while (this.trail.length > mark) {
      const entry = this.trail.pop();
      if (entry === undefined) throw new Error('Missing nominal root trail entry');
      if (entry.previous === undefined) super.delete(entry.key);
      else super.set(entry.key, entry.previous);
    }
  }

  reset(): void {
    super.clear();
    this.trail.length = 0;
  }
}

export class NominalIntroductionManager {
  readonly tableau: NominalIntroductionTableau;
  readonly dependencySetFactory: DependencySetFactory;
  readonly mergingManager: MergingManager;
  readonly annotatedEqualities: QueuedAnnotatedEquality[];
  firstUnprocessedAnnotatedEquality: number;
  readonly newRootNodes: Map<string, Node>;
  private readonly rootIndex: NIRootIndex;
  indicesByBranchingPoint: (NominalCheckpoint | undefined)[];
  /**
   * @param {Tableau} tableau
   */
  constructor(tableau: NominalIntroductionTableau) {
    this.tableau = tableau;
    this.dependencySetFactory = tableau.dependencySetFactory;
    this.mergingManager = tableau.mergingManager;

    /** queued annotated equalities: {ae, node0, node1, node2, dependencySet} */
    this.annotatedEqualities = [];
    this.firstUnprocessedAnnotatedEquality = 0;

    /** (rootNode, ae, number) → NI root node */
    this.rootIndex = new NIRootIndex();
    this.newRootNodes = this.rootIndex;

    this.indicesByBranchingPoint = [];
  }

  clear() {
    this.annotatedEqualities.length = 0;
    this.firstUnprocessedAnnotatedEquality = 0;
    this.rootIndex.reset();
    this.indicesByBranchingPoint = [];
  }

  private currentLevel(): number {
    const point = this.tableau.getCurrentBranchingPoint();
    if (point === undefined) throw new TypeError('Nominal checkpoint requires a current branching point');
    return point.level;
  }

  branchingPointPushed(): void {
    this.indicesByBranchingPoint[this.currentLevel()] = {
      firstUnprocessed: this.firstUnprocessedAnnotatedEquality,
      numberOfEqualities: this.annotatedEqualities.length,
      rootTrailMark: this.rootIndex.mark()
    };
  }

  backtrack(): void {
    const snapshot = this.indicesByBranchingPoint[this.currentLevel()];
    // Non-backtrackable dummy levels have no pushed checkpoint.
    if (snapshot === undefined) return;
    this.firstUnprocessedAnnotatedEquality = snapshot.firstUnprocessed;
    this.annotatedEqualities.length = snapshot.numberOfEqualities;
    this.rootIndex.rollback(snapshot.rootTrailMark);
  }

  /**
   * The annotation can be forgotten when the merge it demands is independent
   * of the ≤n context: either side is already a root, or the annotating node
   * is the parent of both sides (then the successors are plain tree nodes).
   */
  canForgetAnnotation(_annotatedEquality: AnnotatedEquality, node0: Node, node1: Node, node2: Node): boolean {
    return node0.isRootNode() || node1.isRootNode() || !node2.isRootNode()
      || (node2.isParentOf(node0) && node2.isParentOf(node1));
  }

  /**
   * Entry point from ExtensionManager when an AnnotatedEquality tuple is added.
   */
  addAnnotatedEquality(annotatedEquality: AnnotatedEquality, node0: Node, node1: Node, node2: Node, dependencySet: DependencySet): boolean {
    if (!node0.isActive() || !node1.isActive() || !node2.isActive()) return false;
    if (this.canForgetAnnotation(annotatedEquality, node0, node1, node2)) {
      return this.mergingManager.mergeNodes(node0, node1, dependencySet);
    }
    if (annotatedEquality.cardinality === 1) {
      return this.applyNIRule(annotatedEquality, node0, node1, node2, dependencySet);
    }
    // Non-deterministic: queue for later processing (permanent dependency set;
    // the branching happens when the rule is applied).
    this.annotatedEqualities.push({
      annotatedEquality, node0, node1, node2,
      dependencySet: dependencySet || PERMANENT
    });
    return true;
  }

  /**
   * Drain the queue of annotated equalities. Called from the main loop after
   * saturation and before/after existential expansion.
   * @returns {boolean} true if anything changed
   */
  processAnnotatedEqualities() {
    let result = false;
    while (this.firstUnprocessedAnnotatedEquality < this.annotatedEqualities.length) {
      const entry = this.annotatedEqualities[this.firstUnprocessedAnnotatedEquality++];
      if (entry === undefined) throw new Error('Missing queued annotated equality');
      if (this.applyNIRule(entry.annotatedEquality, entry.node0, entry.node1, entry.node2, entry.dependencySet)) {
        result = true;
      }
      this.tableau.checkInterrupt();
    }
    return result;
  }

  applyNIRule(annotatedEquality: AnnotatedEquality, node0: Node, node1: Node, node2: Node, dependencySet: DependencySet): boolean {
    if (node0.pruned || node1.pruned || node2.pruned) return false;
    let ds = dependencySet;
    ds = node0.addCanonicalNodeDependencySet(ds);
    ds = node1.addCanonicalNodeDependencySet(ds);
    ds = node2.addCanonicalNodeDependencySet(ds);
    node0 = node0.getCanonicalNode();
    node1 = node1.getCanonicalNode();
    node2 = node2.getCanonicalNode();
    if (this.canForgetAnnotation(annotatedEquality, node0, node1, node2)) {
      return this.mergingManager.mergeNodes(node0, node1, ds);
    }
    // Pick the NI target: a non-root node not parented by node2.
    let niTargetNode: Node, otherNode: Node;
    if (!node0.isRootNode() && !node2.isParentOf(node0)) {
      niTargetNode = node0; otherNode = node1;
    } else {
      niTargetNode = node1; otherNode = node0;
    }
    if (annotatedEquality.cardinality > 1) {
      const bp = new NominalIntroductionBranchingPoint(
        this.tableau, this, node2, niTargetNode, otherNode, annotatedEquality);
      this.tableau.pushBranchingPoint(bp);
      ds = this.dependencySetFactory.addBranchingPoint(ds, bp.level);
    }
    let newRootNode = this.getNIRootFor(ds, node2, annotatedEquality, 1);
    if (!newRootNode.isActive()) {
      ds = newRootNode.addCanonicalNodeDependencySet(ds);
      newRootNode = newRootNode.getCanonicalNode();
    }
    this.mergingManager.mergeNodes(niTargetNode, newRootNode, ds);
    if (!otherNode.pruned) {
      ds = otherNode.addCanonicalNodeDependencySet(ds);
      this.mergingManager.mergeNodes(otherNode.getCanonicalNode(), newRootNode, ds);
    }
    return true;
  }

  /**
   * The shared NI root node for (rootNode, annotatedEquality, number): created
   * on first use so different branches of the NI rule reuse the same nominal
   * individual.
   */
  getNIRootFor(dependencySet: DependencySet, rootNode: Node, annotatedEquality: AnnotatedEquality, number: number): Node {
    const key = `${rootNode.nodeID}|${annotatedEquality.toString()}|${number}`;
    let node = this.newRootNodes.get(key);
    if (node === undefined) {
      node = this.tableau.createNewNINode(dependencySet);
      this.newRootNodes.set(key, node);
    }
    return node;
  }
  /** Inspect a stored NI mapping without creating a root as a side effect. */
  getExistingNIRoot(rootNode:Node,annotatedEquality:AnnotatedEquality,number:number):Node|null{
    return this.newRootNodes.get(`${rootNode.nodeID}|${annotatedEquality.toString()}|${number}`)??null;
  }
}

export class NominalIntroductionBranchingPoint extends BranchingPoint {
  readonly niManager: NominalIntroductionManager;
  readonly rootNode: Node;
  readonly niTargetNode: Node;
  readonly otherNode: Node;
  readonly annotatedEquality: AnnotatedEquality;
  currentRootNode: number;
  constructor(tableau: NominalIntroductionTableau, niManager: NominalIntroductionManager, rootNode: Node, niTargetNode: Node, otherNode: Node, annotatedEquality: AnnotatedEquality) {
    super(tableau);
    this.niManager = niManager;
    this.rootNode = rootNode;
    this.niTargetNode = niTargetNode;
    this.otherNode = otherNode;
    this.annotatedEquality = annotatedEquality;
    // The first merge (choice 1) was performed by applyNIRule itself.
    this.currentRootNode = 1;
  }

  override startNextChoice(tableau: BranchingPointTableau, clashDependencySet: DependencySet): void {
    this.currentRootNode++;
    if (this.currentRootNode > this.annotatedEquality.cardinality) throw new RangeError('Nominal introduction choices exhausted');
    let dependencySet = clashDependencySet;
    if (this.currentRootNode === this.annotatedEquality.cardinality) {
      dependencySet = tableau.dependencySetFactory.removeBranchingPoint(dependencySet, this.level);
    }
    let newRootNode = this.niManager.getNIRootFor(dependencySet, this.rootNode, this.annotatedEquality, this.currentRootNode);
    if (!newRootNode.isActive()) {
      dependencySet = newRootNode.addCanonicalNodeDependencySet(dependencySet);
      newRootNode = newRootNode.getCanonicalNode();
    }
    this.niManager.mergingManager.mergeNodes(this.niTargetNode, newRootNode, dependencySet);
    if (!this.otherNode.pruned) {
      dependencySet = this.otherNode.addCanonicalNodeDependencySet(dependencySet);
      this.niManager.mergingManager.mergeNodes(this.otherNode.getCanonicalNode(), newRootNode, dependencySet);
    }
  }
}

