// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {Hierarchy, HierarchyNode} from './Hierarchy.mjs';
import {createAnonymousIndividual} from '../model/Term.mjs';
import type {Individual} from '../model/Term.mjs';
import {createAtom} from '../model/Atom.mjs';
import type {Atom} from '../model/Atom.mjs';
import {AtomicConcept} from '../model/DLPredicate.mjs';
import type {Predicate} from '../model/DLPredicate.mjs';
import type {DependencySet} from '../tableau/DependencySet.mjs';

export interface ClassificationNode {
  getCanonicalNode(): ClassificationNode;
  getCanonicalNodeDependencySet(): DependencySet;
  isActive(): boolean;
  isBlocked(): boolean;
}
export interface ClassificationBinaryEntry { readonly tuple: readonly [Predicate, ClassificationNode] }
export interface ClassificationBinaryTable {
  retrieve(predicate: null, bindings: readonly [ClassificationNode]): Iterable<ClassificationBinaryEntry>;
}
export interface ClassificationExtensionManager { getExtensionTable(arity: 2): ClassificationBinaryTable }
export interface ClassificationSatisfiabilityOptions {
  readonly loadPermanentABox: boolean;
  readonly perTestPositiveFactsNoDependency: readonly Atom[];
  readonly nodesForIndividuals?: Map<Individual, ClassificationNode | null>;
  readonly reasoningTaskDescription: string;
}
export interface DeterministicClassificationTableau {
  isDeterministic(): boolean;
  isSatisfiable(options: ClassificationSatisfiabilityOptions): boolean;
  getExtensionManager(): ClassificationExtensionManager;
}
export interface ClassificationProgressMonitor { elementClassified(element: AtomicConcept): void }

export class GraphNode<T> {
  readonly element: T;
  readonly successors: ReadonlySet<T>;
  dfsIndex = -1;
  sccHead: GraphNode<T> | null = null;
  topologicalOrderIndex = -1;
  constructor(element: T, successors: ReadonlySet<T>) { this.element = element; this.successors = successors; }
  notVisited(): boolean { return this.dfsIndex === -1; }
  isAssignedToSCC(): boolean { return this.topologicalOrderIndex !== -1; }
}
interface DFSIndex { value: number }
interface DFSFrame<T> { graphNode: GraphNode<T>; successors: T[]; i: number }
function headOf<T>(node: GraphNode<T>): GraphNode<T> {
  if (node.sccHead === null) throw new TypeError('Visited classification node has no SCC head');
  return node.sccHead;
}

export class DeterministicClassification {
  readonly tableau: DeterministicClassificationTableau;
  readonly progressMonitor: ClassificationProgressMonitor | null | undefined;
  readonly topElement: AtomicConcept;
  readonly bottomElement: AtomicConcept;
  readonly elements: ReadonlySet<AtomicConcept>;
  constructor(tableau: DeterministicClassificationTableau, progressMonitor: ClassificationProgressMonitor | null | undefined, topElement: AtomicConcept, bottomElement: AtomicConcept, elements: ReadonlySet<AtomicConcept>) {
    this.tableau = tableau; this.progressMonitor = progressMonitor;
    this.topElement = topElement; this.bottomElement = bottomElement; this.elements = elements;
  }
  classify(): Hierarchy<AtomicConcept> {
    if (!this.tableau.isDeterministic()) throw new Error('Internal error: DeterministicClassification can be used only with a deterministic tableau.');
    const fresh = createAnonymousIndividual('fresh-individual');
    if (!this.tableau.isSatisfiable({loadPermanentABox: true, perTestPositiveFactsNoDependency: [createAtom(this.topElement, fresh)], reasoningTaskDescription: `isConceptSatisfiable(${this.topElement})`})) {
      return Hierarchy.emptyHierarchy(this.elements, this.topElement, this.bottomElement);
    }
    const binaryTable = this.tableau.getExtensionManager().getExtensionTable(2), allSubsumers = new Map<AtomicConcept, GraphNode<AtomicConcept>>();
    for (const element of this.elements) {
      const nodesForIndividuals = new Map<Individual, ClassificationNode | null>([[fresh, null]]);
      let subsumers: Set<AtomicConcept>;
      if (!this.tableau.isSatisfiable({loadPermanentABox: true, perTestPositiveFactsNoDependency: [createAtom(element, fresh)], nodesForIndividuals, reasoningTaskDescription: `isConceptSatisfiable(${element})`})) subsumers = new Set(this.elements);
      else {
        subsumers = new Set([this.topElement]);
        const root = nodesForIndividuals.get(fresh);
        if (root === null || root === undefined) throw new TypeError('Satisfiable classification test did not return its root node');
        const canonical = root.getCanonicalNode();
        for (const entry of binaryTable.retrieve(null, [canonical])) {
          const predicate = entry.tuple[0];
          if (predicate instanceof AtomicConcept && this.elements.has(predicate)) subsumers.add(predicate);
        }
      }
      allSubsumers.set(element, new GraphNode(element, subsumers));
      this.progressMonitor?.elementClassified(element);
    }
    return DeterministicClassification.buildHierarchy(this.topElement, this.bottomElement, allSubsumers);
  }

  /** Iterative SCC condensation followed by transitive-edge pruning. */
  static buildHierarchy<T>(topElement: T, bottomElement: T, graphNodes: ReadonlyMap<T, GraphNode<T>>): Hierarchy<T> {
    const hierarchy = new Hierarchy(new HierarchyNode(topElement), new HierarchyNode(bottomElement));
    const topologicalOrder: HierarchyNode<T>[] = [], dfsIndex = {value: 0};
    const bottomGraphNode = graphNodes.get(bottomElement);
    if (bottomGraphNode) DeterministicClassification._visit([], dfsIndex, graphNodes, bottomGraphNode, hierarchy, topologicalOrder);
    for (const node of graphNodes.values()) if (node.notVisited()) DeterministicClassification._visit([], dfsIndex, graphNodes, node, hierarchy, topologicalOrder);

    const reachableFrom = new Map<HierarchyNode<T>, Set<HierarchyNode<T>>>(), allSuccessors: GraphNode<T>[] = [];
    for (const node of topologicalOrder) {
      const reachable = new Set([node]); reachableFrom.set(node, reachable); allSuccessors.length = 0;
      for (const element of node.equivalentElements) {
        const graphNode = graphNodes.get(element); if (!graphNode) continue;
        for (const successor of graphNode.successors) { const next = graphNodes.get(successor); if (next) allSuccessors.push(next); }
      }
      allSuccessors.sort((left, right) => left.topologicalOrderIndex - right.topologicalOrderIndex);
      for (let index = allSuccessors.length - 1; index >= 0; index--) {
        const successor = hierarchy.nodesByElements.get(allSuccessors[index]!.element);
        if (!successor || reachable.has(successor)) continue;
        const successorReachable = reachableFrom.get(successor);
        if (successorReachable === undefined) throw new TypeError('Classification successor violates topological order');
        node.parentNodes.add(successor); successor.childNodes.add(node); reachable.add(successor);
        for (const ancestor of successorReachable) reachable.add(ancestor);
      }
    }
    return hierarchy;
  }

  static _visit<T>(stack: GraphNode<T>[], dfsIndex: DFSIndex, graphNodes: ReadonlyMap<T, GraphNode<T>>, root: GraphNode<T>, hierarchy: Hierarchy<T>, topologicalOrder: HierarchyNode<T>[]): void {
    const frames: DFSFrame<T>[] = [];
    const pushFrame = (node: GraphNode<T>): void => {
      node.dfsIndex = dfsIndex.value++; node.sccHead = node; stack.push(node);
      frames.push({graphNode: node, successors: [...node.successors], i: 0});
    };
    pushFrame(root);
    while (frames.length > 0) {
      const frame = frames[frames.length - 1]!, node = frame.graphNode;
      if (frame.i < frame.successors.length) {
        const successor = graphNodes.get(frame.successors[frame.i++]!);
        if (!successor) continue;
        if (successor.notVisited()) pushFrame(successor);
        else if (!successor.isAssignedToSCC() && headOf(successor).dfsIndex < headOf(node).dfsIndex) node.sccHead = headOf(successor);
        continue;
      }
      frames.pop();
      if (frames.length > 0) {
        const parent = frames[frames.length - 1]!.graphNode;
        if (!node.isAssignedToSCC() && headOf(node).dfsIndex < headOf(parent).dfsIndex) parent.sccHead = headOf(node);
      }
      if (node.sccHead === node) {
        const nextIndex = topologicalOrder.length, equivalents = new Set<T>();
        let popped: GraphNode<T>;
        do {
          const candidate = stack.pop(); if (candidate === undefined) throw new TypeError('Classification SCC stack was exhausted before its head');
          popped = candidate; popped.topologicalOrderIndex = nextIndex; equivalents.add(popped.element);
        } while (popped !== node);
        const target = equivalents.has(hierarchy.getTopNode().representative) ? hierarchy.getTopNode()
          : equivalents.has(hierarchy.getBottomNode().representative) ? hierarchy.getBottomNode() : new HierarchyNode(node.element);
        for (const element of equivalents) { target.equivalentElements.add(element); hierarchy.nodesByElements.set(element, target); }
        topologicalOrder.push(target);
      }
    }
  }
}
