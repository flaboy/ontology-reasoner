// HermiT hierarchy nodes retain interned element identity and explicit DAG edges.
// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
export interface ReadonlyHierarchySet<T> extends Iterable<T> {
  readonly size: number;
  has(value: T): boolean;
}
export interface HierarchySet<T> extends ReadonlyHierarchySet<T> {
  add(value: T): this;
  delete(value: T): boolean;
  clear(): void;
}

export function transitiveClosure<T>(inputNodes: Iterable<T>, getSuccessors: (node: T) => Iterable<T>): Set<T> {
  const result = new Set<T>(), toVisit = [...inputNodes];
  for (let cursor = 0; cursor < toVisit.length; cursor++) {
    const current = toVisit[cursor]!;
    if (!result.has(current)) {
      result.add(current);
      for (const next of getSuccessors(current)) toVisit.push(next);
    }
  }
  return result;
}
export function getAncestorNodes<T>(inputNodes: Iterable<HierarchyNode<T>>): Set<HierarchyNode<T>> {
  return transitiveClosure(inputNodes, node => node.getParentNodes());
}
export function getDescendantNodes<T>(inputNodes: Iterable<HierarchyNode<T>>): Set<HierarchyNode<T>> {
  return transitiveClosure(inputNodes, node => node.getChildNodes());
}

export class HierarchyNode<T> {
  representative: T;
  equivalentElements: HierarchySet<T>;
  parentNodes: HierarchySet<HierarchyNode<T>>;
  childNodes: HierarchySet<HierarchyNode<T>>;

  constructor(representative: T, equivalentElements?: HierarchySet<T>, parentNodes?: HierarchySet<HierarchyNode<T>>, childNodes?: HierarchySet<HierarchyNode<T>>) {
    this.representative = representative;
    this.equivalentElements = equivalentElements ?? new Set([representative]);
    this.parentNodes = parentNodes ?? new Set();
    this.childNodes = childNodes ?? new Set();
  }
  getRepresentative(): T { return this.representative; }
  getEquivalentElements(): ReadonlyHierarchySet<T> { return this.equivalentElements; }
  getParentNodes(): ReadonlyHierarchySet<HierarchyNode<T>> { return this.parentNodes; }
  getChildNodes(): ReadonlyHierarchySet<HierarchyNode<T>> { return this.childNodes; }
  isEquivalentElement(element: T): boolean { return this.equivalentElements.has(element); }
  isAncestorElement(ancestor: T): boolean {
    for (const node of this.getAncestorNodes()) if (node.isEquivalentElement(ancestor)) return true;
    return false;
  }
  isDescendantElement(descendant: T): boolean {
    for (const node of this.getDescendantNodes()) if (node.isEquivalentElement(descendant)) return true;
    return false;
  }
  getAncestorNodes(): Set<HierarchyNode<T>> { return getAncestorNodes([this]); }
  getDescendantNodes(): Set<HierarchyNode<T>> { return getDescendantNodes([this]); }
  toString(): string { return `{${[...this.equivalentElements].join(', ')}}`; }
}
