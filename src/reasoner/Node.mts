// OWLAPI query results: one Node is one equivalence class; a NodeSet groups Nodes.
import * as E from '../owl/OWLExpressions.mjs';

/** Canonical identity at the result-container boundary, including external OWL entities. */
export function entityKey(value: unknown): string {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'string') return `s:${value}`;
  return E.isObjectInverseOf(value) ? E.structuralKey(value) : E.atomKey(value);
}

function isIterable<T>(value: T | Iterable<T>): value is Iterable<T> {
  return value !== null && typeof value !== 'string'
    && (typeof value === 'object' || typeof value === 'function')
    && Symbol.iterator in value && typeof value[Symbol.iterator] === 'function';
}

export class Node<T> implements Iterable<T> {
  readonly _entities = new Map<string, T>();

  constructor(entities?: T | Iterable<T> | null) {
    if (entities === null || entities === undefined) return;
    if (isIterable(entities)) for (const entity of entities) this.add(entity);
    else this.add(entities);
  }

  add(entity: T): this {
    if (entity !== null && entity !== undefined) this._entities.set(entityKey(entity), entity);
    return this;
  }

  getEntities(): Set<T> { return new Set(this._entities.values()); }
  getEntitiesMinus(entity: T): Set<T> {
    const result = new Set<T>(), skip = entityKey(entity);
    for (const [key, value] of this._entities) if (key !== skip) result.add(value);
    return result;
  }
  getRepresentativeElement(): T | null {
    for (const value of this._entities.values()) return value;
    return null;
  }
  getSize(): number { return this._entities.size; }
  isEmpty(): boolean { return this._entities.size === 0; }
  isSingleton(): boolean { return this._entities.size === 1; }
  contains(entity: T): boolean { return this._entities.has(entityKey(entity)); }
  [Symbol.iterator](): MapIterator<T> { return this._entities.values(); }
  toString(): string { return `{${[...this._entities.values()].map(String).join(', ')}}`; }
}

export class NodeSet<T> implements Iterable<Node<T>> {
  readonly _nodes = new Map<string, Node<T>>();

  constructor(nodes?: Node<T> | Iterable<Node<T>> | T | Iterable<T> | null) {
    if (nodes === null || nodes === undefined) return;
    // A Node is itself iterable; handle it before the iterable/entity branches.
    if (nodes instanceof Node) { this.addNode(nodes); return; }
    if (isIterable<T | Node<T>>(nodes)) {
      for (const item of nodes) this.addNode(item instanceof Node ? item : new Node(item));
    } else this.addNode(new Node(nodes));
  }

  addNode(node: Node<T>): this {
    if (node === null || node === undefined || node.isEmpty()) return this;
    const key = [...node._entities.keys()].sort().join('|');
    this._nodes.set(key, node);
    return this;
  }
  getNodes(): Set<Node<T>> { return new Set(this._nodes.values()); }
  getFlattened(): Set<T> {
    const result = new Set<T>();
    for (const node of this._nodes.values()) for (const entity of node) result.add(entity);
    return result;
  }
  isEmpty(): boolean { return this._nodes.size === 0; }
  isSingleton(): boolean { return this._nodes.size === 1; }
  containsEntity(entity: T): boolean { return this.getNodeForEntity(entity) !== null; }
  getNodeForEntity(entity: T): Node<T> | null {
    const key = entityKey(entity);
    for (const node of this._nodes.values()) if (node._entities.has(key)) return node;
    return null;
  }
  getEntitiesMinus(entity: T): Set<T> {
    const result = new Set<T>(), skip = entityKey(entity);
    for (const node of this._nodes.values()) for (const [key, value] of node._entities) if (key !== skip) result.add(value);
    return result;
  }
  [Symbol.iterator](): MapIterator<Node<T>> { return this._nodes.values(); }
  toString(): string { return [...this._nodes.values()].map(node => node.toString()).join('\n'); }
}

// Runtime identity aliases are preserved; TypeScript consumers specialize the entity type.
export const OWLClassNode = Node;
export const OWLClassNodeSet = NodeSet;
export const OWLObjectPropertyNode = Node;
export const OWLObjectPropertyNodeSet = NodeSet;
export const OWLDataPropertyNode = Node;
export const OWLDataPropertyNodeSet = NodeSet;
export const OWLNamedIndividualNode = Node;
export const OWLNamedIndividualNodeSet = NodeSet;
