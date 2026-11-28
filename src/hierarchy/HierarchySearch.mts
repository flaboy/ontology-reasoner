// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {HierarchyNode} from './HierarchyNode.mjs';
import type {ReadonlyHierarchySet, HierarchySet} from './HierarchyNode.mjs';

export interface Relation<T> { doesSubsume(parent: T, child: T): boolean }
export interface SearchPredicate<T> {
  getSuccessorElements(element: T): Iterable<T>;
  getPredecessorElements(element: T): Iterable<T>;
  trueOf(element: T): boolean;
}
export class SearchCache<T> {
  readonly searchPredicate: SearchPredicate<T>;
  readonly possibilities: ReadonlyHierarchySet<T> | null;
  readonly positives = new Set<T>();
  readonly negatives = new Set<T>();
  constructor(searchPredicate: SearchPredicate<T>, possibilities?: ReadonlyHierarchySet<T> | null) {
    this.searchPredicate = searchPredicate; this.possibilities = possibilities ?? null;
  }
  trueOf(element: T): boolean {
    if (this.positives.has(element)) return true;
    if (this.negatives.has(element)) return false;
    if (this.possibilities !== null && !this.possibilities.has(element)) return false;
    for (const predecessor of this.searchPredicate.getPredecessorElements(element)) {
      if (!this.trueOf(predecessor)) { this.negatives.add(element); return false; }
    }
    if (this.searchPredicate.trueOf(element)) { this.positives.add(element); return true; }
    this.negatives.add(element); return false;
  }
}
export function search<T>(predicate: SearchPredicate<T>, startSearch: Iterable<T>, possibilities?: ReadonlyHierarchySet<T> | null): Set<T> {
  const cache = new SearchCache(predicate, possibilities), result = new Set<T>();
  // Snapshot once: an Iterable may be a single-use generator rather than a Collection.
  const toProcess = [...startSearch], visited = new Set(toProcess);
  for (let cursor = 0; cursor < toProcess.length; cursor++) {
    const current = toProcess[cursor]!; let foundSubordinate = false;
    for (const subordinate of predicate.getSuccessorElements(current)) if (cache.trueOf(subordinate)) {
      foundSubordinate = true;
      if (!visited.has(subordinate)) { visited.add(subordinate); toProcess.push(subordinate); }
    }
    if (!foundSubordinate) result.add(current);
  }
  return result;
}
export function findParents<T>(relation: Relation<T>, element: T, topNode: HierarchyNode<T>): Set<HierarchyNode<T>> {
  return search({getSuccessorElements: node => node.childNodes, getPredecessorElements: node => node.parentNodes, trueOf: node => relation.doesSubsume(node.getRepresentative(), element)}, [topNode], null);
}
export function findChildren<T>(relation: Relation<T>, element: T, bottomNode: HierarchyNode<T>, parentNodes: HierarchySet<HierarchyNode<T>>): HierarchySet<HierarchyNode<T>> {
  const parents = [...parentNodes], first = parents[0];
  if (first === undefined) throw new TypeError('Hierarchy search requires at least one parent');
  if (parents.length === 1 && relation.doesSubsume(element, first.getRepresentative())) return parentNodes;
  let marked = first.getDescendantNodes();
  for (let index = 1; index < parents.length; index++) {
    const freshlyMarked = new Set<HierarchyNode<T>>(), visited = new Set<HierarchyNode<T>>(), toProcess = [parents[index]!];
    for (let cursor = 0; cursor < toProcess.length; cursor++) for (const child of toProcess[cursor]!.childNodes) {
      if (marked.has(child)) freshlyMarked.add(child);
      else if (!visited.has(child)) { visited.add(child); toProcess.push(child); }
    }
    // The first traversal exhausts its queue; the second starts at marked intersections.
    const descendants = [...freshlyMarked];
    for (let cursor = 0; cursor < descendants.length; cursor++) for (const child of descendants[cursor]!.childNodes) {
      if (!freshlyMarked.has(child)) { freshlyMarked.add(child); descendants.push(child); }
    }
    marked = freshlyMarked;
  }
  const aboveBottom = new Set<HierarchyNode<T>>();
  for (const node of marked) if (node.childNodes.has(bottomNode) && relation.doesSubsume(element, node.getRepresentative())) aboveBottom.add(node);
  if (aboveBottom.size === 0) return new Set([bottomNode]);
  return search({getSuccessorElements: node => node.parentNodes, getPredecessorElements: node => node.childNodes, trueOf: node => relation.doesSubsume(element, node.getRepresentative())}, aboveBottom, marked);
}
export function findPosition<T>(relation: Relation<T>, element: T, topNode: HierarchyNode<T>, bottomNode: HierarchyNode<T>): HierarchyNode<T> {
  const parents = findParents(relation, element, topNode), children = findChildren(relation, element, bottomNode, parents);
  if (parents.size === children.size && [...parents].every(node => children.has(node))) {
    const first = parents.values().next();
    if (first.done) throw new TypeError('Hierarchy search returned an empty equivalence position');
    return first.value;
  }
  return new HierarchyNode(element, new Set([element]), parents, children);
}
