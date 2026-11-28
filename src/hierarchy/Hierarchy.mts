// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {HierarchyNode} from './HierarchyNode.mjs';
import type {HierarchySet, ReadonlyHierarchySet} from './HierarchyNode.mjs';
export {HierarchyNode} from './HierarchyNode.mjs';

export type Comparator<T> = (left: T, right: T) => number;
export type HierarchyRedirectBuffer<T> = [HierarchyNode<T>, HierarchyNode<T> | null];
export interface HierarchyNodeVisitor<T> {
  redirect(buffer: HierarchyRedirectBuffer<T>): boolean;
  visit(level: number, node: HierarchyNode<T>, parentNode: HierarchyNode<T> | null, firstVisit: boolean): void;
}
export interface HierarchyTransformer<T, U> {
  transform(element: T): U;
  determineRepresentative(oldRepresentative: T, newEquivalentElements: ReadonlyHierarchySet<U>): U;
}
function makeSet<T>(comparator: Comparator<T> | null | undefined): HierarchySet<T> {
  return comparator ? new SortedSet(comparator) : new Set();
}

export class Hierarchy<T> {
  topNode: HierarchyNode<T>;
  bottomNode: HierarchyNode<T>;
  readonly nodesByElements = new Map<T, HierarchyNode<T>>();
  constructor(topNode: HierarchyNode<T>, bottomNode: HierarchyNode<T>) {
    this.topNode = topNode; this.bottomNode = bottomNode;
    for (const element of topNode.equivalentElements) this.nodesByElements.set(element, topNode);
    for (const element of bottomNode.equivalentElements) this.nodesByElements.set(element, bottomNode);
  }
  getTopNode(): HierarchyNode<T> { return this.topNode; }
  getBottomNode(): HierarchyNode<T> { return this.bottomNode; }
  isEmpty(): boolean {
    return this.nodesByElements.size === 2 && this.topNode.equivalentElements.size === 1 && this.bottomNode.equivalentElements.size === 1;
  }
  getNodeForElement(element: T): HierarchyNode<T> | undefined { return this.nodesByElements.get(element); }
  getAllNodesSet(): Set<HierarchyNode<T>> { return new Set(this.nodesByElements.values()); }
  getAllElements(): Set<T> { return new Set(this.nodesByElements.keys()); }
  getDepth(): number {
    let depth = 0;
    this.traverseDepthFirst({redirect: () => true, visit: (level, node) => { if (node === this.bottomNode && level > depth) depth = level; }});
    return depth;
  }
  transform<U>(transformer: HierarchyTransformer<T, U>, comparator?: Comparator<U> | null): Hierarchy<U> {
    const newNodeComparator: Comparator<HierarchyNode<U>> | null = comparator ? (left, right) => comparator(left.representative, right.representative) : null;
    const oldToNew = new Map<HierarchyNode<T>, HierarchyNode<U>>();
    for (const oldNode of this.nodesByElements.values()) {
      if (oldToNew.has(oldNode)) continue;
      const equivalents = makeSet(comparator);
      for (const element of oldNode.equivalentElements) equivalents.add(transformer.transform(element));
      oldToNew.set(oldNode, new HierarchyNode(transformer.determineRepresentative(oldNode.representative, equivalents), equivalents, makeSet(newNodeComparator), makeSet(newNodeComparator)));
    }
    const transformedNode = (node: HierarchyNode<T>): HierarchyNode<U> => {
      const transformed = oldToNew.get(node);
      if (transformed === undefined) throw new TypeError('Hierarchy edge references an unregistered node');
      return transformed;
    };
    for (const oldParent of this.nodesByElements.values()) {
      const parent = transformedNode(oldParent);
      for (const oldChild of oldParent.childNodes) {
        const child = transformedNode(oldChild); parent.childNodes.add(child); child.parentNodes.add(parent);
      }
    }
    const result = new Hierarchy(transformedNode(this.topNode), transformedNode(this.bottomNode));
    for (const node of oldToNew.values()) for (const element of node.equivalentElements) result.nodesByElements.set(element, node);
    return result;
  }
  traverseDepthFirst(visitor: HierarchyNodeVisitor<T>): void {
    const buffer: HierarchyRedirectBuffer<T> = [this.topNode, null], visited = new Set<HierarchyNode<T>>();
    const walk = (level: number, initialNode: HierarchyNode<T>, initialParent: HierarchyNode<T> | null): void => {
      buffer[0] = initialNode; buffer[1] = initialParent;
      if (!visitor.redirect(buffer)) return;
      const [node, parent] = buffer, first = !visited.has(node);
      if (first) visited.add(node);
      visitor.visit(level, node, parent, first);
      if (first) for (const child of [...node.childNodes]) walk(level + 1, child, node);
    };
    walk(0, this.topNode, null);
  }
  toString(): string {
    const lines: string[] = [];
    this.traverseDepthFirst({redirect: () => true, visit: (level, node, parent, first) => {
      if (node === this.bottomNode) return;
      const equivalent = node.getEquivalentElements(), printParent = parent !== null, printEquivalent = first && equivalent.size > 1;
      if (!printParent && !printEquivalent) return;
      let line = ' '.repeat(4 * level) + String(node.getRepresentative());
      if (printEquivalent) line += `[${[...equivalent].filter(element => element !== node.getRepresentative()).map(String).join(' ')}]`;
      if (printParent) line += ` -> ${String(parent.getRepresentative())}`;
      lines.push(line);
    }});
    return lines.join('\n') + (lines.length > 0 ? '\n' : '');
  }
  static emptyHierarchy<T>(elements: Iterable<T>, topElement: T, bottomElement: T): Hierarchy<T> {
    const node = new HierarchyNode(topElement); node.equivalentElements.add(topElement); node.equivalentElements.add(bottomElement);
    for (const element of elements) node.equivalentElements.add(element);
    return new Hierarchy(node, node);
  }
  static trivialHierarchy<T>(topElement: T, bottomElement: T): Hierarchy<T> {
    const top = new HierarchyNode(topElement), bottom = new HierarchyNode(bottomElement);
    top.childNodes.add(bottom); bottom.parentNodes.add(top);
    return new Hierarchy(top, bottom);
  }
}

/** TreeSet-style equality follows the comparator; this is not a native Set subclass. */
export class SortedSet<T> implements HierarchySet<T> {
  readonly comparator: Comparator<T>;
  readonly _items: T[] = [];
  constructor(comparator: Comparator<T>) { this.comparator = comparator; }
  get size(): number { return this._items.length; }
  has(value: T): boolean { return this._indexOf(value) !== -1; }
  _indexOf(value: T): number {
    for (let index = 0; index < this._items.length; index++) if (this.comparator(this._items[index]!, value) === 0) return index;
    return -1;
  }
  add(value: T): this {
    if (this.has(value)) return this;
    let index = 0; while (index < this._items.length && this.comparator(this._items[index]!, value) < 0) index++;
    this._items.splice(index, 0, value); return this;
  }
  delete(value: T): boolean {
    const index = this._indexOf(value); if (index === -1) return false;
    this._items.splice(index, 1); return true;
  }
  clear(): void { this._items.length = 0; }
  [Symbol.iterator](): ArrayIterator<T> { return this._items[Symbol.iterator](); }
  forEach(callback: (value: T, index: number, values: T[]) => void, thisArg?: unknown): void { this._items.forEach(callback, thisArg); }
  toSet(): Set<T> { return new Set(this._items); }
}
