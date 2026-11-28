import type {ExistsDescriptionGraph} from '../model/DescriptionGraph.mjs';
// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.

// ---------------------------------------------------------------------------
// tableau/Node.mts — a node of the model being built.
//
// Mirrors org.semanticweb.HermiT.tableau.{Node,NodeType}. A node is an
// individual in the candidate model: a named individual, an anonymous tree
// node created by existential expansion, or a concrete (data) node holding a
// literal value. Nodes form a tree via `parent`; merges redirect a node to its
// canonical representative via `mergedInto`.
// ---------------------------------------------------------------------------

import {PERMANENT} from './DependencySet.mjs';
import type {DependencySet} from './DependencySet.mjs';
import type {ValidatedBlockingObject} from '../blocking/ValidatedBlockingObject.mjs';
import type {LiteralConcept, AtomicRole, AtLeastConcept, AtLeastDataRange} from '../model/DLPredicate.mjs';
export type ExistentialRestriction = AtLeastConcept | AtLeastDataRange | ExistsDescriptionGraph;
export interface NodeBufferPool { putExistentialConceptsBuffer(buffer: ExistentialRestriction[]): void }
export interface SignatureCacheBlocker { readonly nodeID: 'signature-cache' }
export interface OutgoingEdge { readonly role: AtomicRole; readonly to: Node; readonly dependencySet: DependencySet }
export interface IncomingEdge { readonly role: AtomicRole; readonly from: Node; readonly dependencySet: DependencySet }

// Mirrors org.semanticweb.HermiT.tableau.NodeType. Each type carries three
// flags HermiT relies on:
//   mergePrecedence — lower is preferred as merge target (0 = named individual, most
//                     "canonical"; 2 = tree/concrete node, least).
//   isNITarget      — may be the target of the nominal-introduction (NI) rule.
//   isAbstract      — an object-domain node (vs. a concrete data node).
export const NODE_TYPE = Object.freeze({
  NAMED_NODE: 'NamedNode',                 // a named individual from the ABox
  NI_NODE: 'NINode',                       // nominal-introduction root node
  ROOT_CONSTANT_NODE: 'RootConstantNode',  // a data constant used as a root
  GRAPH_NODE:'GraphNode',
  TREE_NODE: 'TreeNode',                   // anonymous successor from ∃-expansion
  CONCRETE_NODE: 'ConcreteNode'            // data node holding a literal value
});

export const MERGE_PRECEDENCE = Object.freeze({
  [NODE_TYPE.NAMED_NODE]: 0,
  [NODE_TYPE.NI_NODE]: 1,
  [NODE_TYPE.ROOT_CONSTANT_NODE]: 1,
  [NODE_TYPE.GRAPH_NODE]:2,
  [NODE_TYPE.TREE_NODE]: 2,
  [NODE_TYPE.CONCRETE_NODE]: 2
});

export const IS_NI_TARGET = Object.freeze({
  [NODE_TYPE.NAMED_NODE]: false,
  [NODE_TYPE.NI_NODE]: false,
  [NODE_TYPE.ROOT_CONSTANT_NODE]: false,
  [NODE_TYPE.GRAPH_NODE]:true,
  [NODE_TYPE.TREE_NODE]: true,
  [NODE_TYPE.CONCRETE_NODE]: false
});

export const IS_ABSTRACT = Object.freeze({
  [NODE_TYPE.NAMED_NODE]: true,
  [NODE_TYPE.NI_NODE]: true,
  [NODE_TYPE.ROOT_CONSTANT_NODE]: false,
  [NODE_TYPE.GRAPH_NODE]:true,
  [NODE_TYPE.TREE_NODE]: true,
  [NODE_TYPE.CONCRETE_NODE]: false
});

export type NodeType = typeof NODE_TYPE[keyof typeof NODE_TYPE];
let _nodeCounter = 0;

export class Node {
  static readonly SIGNATURE_CACHE_BLOCKER: SignatureCacheBlocker = Object.freeze({nodeID: 'signature-cache'});
  nodeID: number;
  nodeType: NodeType | null;
  parent: Node | null;
  treeDepth: number;
  mergedInto: Node | null;
  mergedIntoDependencySet: DependencySet | null;
  pruned: boolean;
  blocker: Node | SignatureCacheBlocker | null;
  directlyBlocked: boolean;
  concepts: Set<LiteralConcept>;
  numberOfPositiveAtomicConcepts: number;
  numberOfNegatedAtomicConcepts: number;
  numberOfNegatedRoleAssertions: number;
  unprocessedExistentials: Set<ExistentialRestriction>;
  children: Node[];
  outgoingEdges: OutgoingEdge[];
  incomingEdges: IncomingEdge[];
  previousTableauNode: Node | null;
  nextTableauNode: Node | null;
  previousMergedOrPrunedNode: Node | null;
  blockingObject: ValidatedBlockingObject | null;

  private liveType(): NodeType {
    if (this.nodeType === null) throw new TypeError('Model node is not initialized');
    return this.nodeType;
  }

  constructor(nodeID: number, nodeType: NodeType | null, parent: Node | null = null) {
    this.nodeID = nodeID;
    this.nodeType = nodeType;
    this.parent = parent;
    this.treeDepth = parent ? parent.treeDepth + 1 : 0;

    // Merge / pruning state.
    this.mergedInto = null;   // canonical node this was merged into (or null)
    this.mergedIntoDependencySet = null; // why this node was merged
    this.pruned = false;      // removed from the model (subtree of a merged node)

    // Blocking state (see blocking/).
    this.blocker = null;          // the node blocking this one (or null)
    this.directlyBlocked = false; // blocked by an ancestor vs. by a descendant-of-ancestor

    // Label bookkeeping used by blocking, merging & clash detection. These
    // counters mirror Node.m_numberOf* and let ClashManager detect a clash the
    // instant an offending tuple is added, without scanning the whole label.
    this.concepts = new Set();       // set of unary DLPredicates asserted on this node
    this.numberOfPositiveAtomicConcepts = 0;
    this.numberOfNegatedAtomicConcepts = 0;
    this.numberOfNegatedRoleAssertions = 0;

    // NOTE: HermiT's Node also carries `m_dataConstraints` for concrete nodes.
    // This port deliberately does NOT: datatype reasoning is handled entirely by
    // ExtensionTable tuples (`>=n T(x)` / `T(x, "lit"^^dt)`), so a per-node
    // constraint list would be a second, unsynchronised source of truth.

    // Existential bookkeeping.
    // unprocessedExistentials: ≥n R.C restrictions asserted on this node that
    // have NOT yet been expanded (drives expandExistentials). HermiT keeps a
    // list+set pair; a Set suffices (iteration order = insertion order).
    this.unprocessedExistentials = new Set();

    // Tree structure: children in creation order.
    this.children = [];

    // Edges: role assertions involving this node, kept for fast merge copying.
    this.outgoingEdges = [];  // [{role, to, dependencySet}]
    this.incomingEdges = [];  // [{role, from, dependencySet}]

    // Intrusive list links maintained by the Tableau (mirrors Node.m_*Node).
    this.previousTableauNode = null;
    this.nextTableauNode = null;
    this.previousMergedOrPrunedNode = null;

    // Opaque slot for the blocking strategy's per-node data.
    this.blockingObject = null;
  }

  // ---- lifecycle (HermiT: Node.initialize / Node.destroy) -------------------

  initialize(nodeID: number, parent: Node | null, nodeType: NodeType, treeDepth: number): this {
    this.nodeID = nodeID;
    this.parent = parent;
    this.nodeType = nodeType;
    this.treeDepth = treeDepth;
    this.mergedInto = null;
    this.mergedIntoDependencySet = null;
    this.pruned = false;
    this.blocker = null;
    this.directlyBlocked = false;
    this.concepts.clear();
    this.numberOfPositiveAtomicConcepts = 0;
    this.numberOfNegatedAtomicConcepts = 0;
    this.numberOfNegatedRoleAssertions = 0;
    this.unprocessedExistentials.clear();
    this.children.length = 0;
    this.outgoingEdges.length = 0;
    this.incomingEdges.length = 0;
    this.previousTableauNode = null;
    this.nextTableauNode = null;
    this.previousMergedOrPrunedNode = null;
    this.blockingObject = null;
    return this;
  }

  destroy(_tableau?: NodeBufferPool | null): void {
    this.nodeID = -1;
    this.parent = null;
    this.nodeType = null;
    this.mergedInto = null;
    this.mergedIntoDependencySet = null;
    this.pruned = false;
    this.blocker = null;
    this.directlyBlocked = false;
    this.concepts.clear();
    this.numberOfPositiveAtomicConcepts = 0;
    this.numberOfNegatedAtomicConcepts = 0;
    this.numberOfNegatedRoleAssertions = 0;
    this.unprocessedExistentials.clear();
    this.children.length = 0;
    this.outgoingEdges.length = 0;
    this.incomingEdges.length = 0;
    this.previousTableauNode = null;
    this.nextTableauNode = null;
    this.previousMergedOrPrunedNode = null;
    this.blockingObject = null;
    // This implementation stores restrictions in an owned Set; there is no buffer to return.
  }

  // ---- existential bookkeeping ---------------------------------------------

  addToUnprocessedExistentials(existentialConcept: ExistentialRestriction): void {
    this.unprocessedExistentials.add(existentialConcept);
  }

  removeFromUnprocessedExistentials(existentialConcept: ExistentialRestriction): void {
    this.unprocessedExistentials.delete(existentialConcept);
  }

  hasUnprocessedExistentials(): boolean {
    return this.unprocessedExistentials.size > 0;
  }

  addCanonicalNodeDependencySet(dependencySet: DependencySet): DependencySet {
    let node: Node = this;
    let ds = dependencySet;
    const seen = new Set<Node>();
    while (node.mergedInto !== null && !seen.has(node)) {
      seen.add(node);
      if (node.mergedIntoDependencySet === null) throw new TypeError('Merged node has no dependency set');
      ds = ds.union(node.mergedIntoDependencySet);
      node = node.mergedInto;
    }
    return ds;
  }

  getCanonicalNodeDependencySet(): DependencySet {
    return this.addCanonicalNodeDependencySet(PERMANENT);
  }

  isAbstract(): boolean {
    return IS_ABSTRACT[this.liveType()];
  }

  isConcrete(): boolean { return !IS_ABSTRACT[this.liveType()]; }

  isNITarget(): boolean { return IS_NI_TARGET[this.liveType()]; }

  isActive(): boolean { return this.nodeType !== null && !this.pruned && this.mergedInto === null; }
  isPruned():boolean{return this.pruned;}
  isMerged(): boolean { return this.mergedInto !== null; }

  getMergePrecedence(): number { return MERGE_PRECEDENCE[this.liveType()]; }

  isRootNode(): boolean { return this.parent === null; }

  isParentOf(potentialChild: Node): boolean { return potentialChild.parent === this; }

  isAncestorOf(potentialDescendant: Node): boolean {
    let n: Node | null = potentialDescendant;
    const seen = new Set<Node>();
    while (n !== null && !seen.has(n)) {
      seen.add(n);
      n = n.parent;
      if (n === this) return true;
    }
    return false;
  }

  getTreeDepth(): number { return this.treeDepth; }

  getClusterAnchor(): Node | null {
    return this.nodeType === NODE_TYPE.TREE_NODE ? this : this.parent;
  }

  getCanonicalNode(): Node {
    let n: Node = this;
    const seen = new Set<Node>();
    while (n.mergedInto !== null && !seen.has(n)) {
      seen.add(n);
      n = n.mergedInto;
    }
    return n;
  }

  isBlocked(): boolean { return this.blocker !== null; }
  isDirectlyBlocked(): boolean { return this.directlyBlocked; }
  isIndirectlyBlocked(): boolean { return this.blocker !== null && !this.directlyBlocked; }
  getBlocker(): Node | SignatureCacheBlocker | null { return this.blocker; }
  setBlocked(blocker: Node | SignatureCacheBlocker | null, directlyBlocked: boolean): void {
    this.blocker = blocker;
    this.directlyBlocked = !!directlyBlocked;
  }

  isEffectivelyBlocked(): boolean {
    if (this.blocker !== null) return true;
    let p = this.parent;
    const seen = new Set<Node>();
    while (p !== null && !seen.has(p)) {
      seen.add(p);
      if (p.blocker !== null) return true;
      p = p.parent;
    }
    return false;
  }

  *ancestors(): Generator<Node, void, void> {
    let p = this.parent;
    const seen = new Set<Node>();
    while (p !== null && !seen.has(p)) {
      seen.add(p);
      yield p;
      p = p.parent;
    }
  }

  toString(): string {
    return `${this.nodeType}#${this.nodeID}${this.mergedInto ? `→#${this.mergedInto.nodeID}` : ''}${this.pruned ? '(pruned)' : ''}`;
  }
}

export function nextNodeID(): number { return _nodeCounter++; }
export function resetNodeIDs(): void { _nodeCounter = 0; }

