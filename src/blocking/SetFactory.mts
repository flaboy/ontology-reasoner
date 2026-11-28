// HermiT SetFactory uses hash buckets and set membership equality. A hash is
// never sufficient to decide whether two blocking labels are equal.
const objectIdentities = new WeakMap<object, number>();
let nextObjectIdentity = 1;
function elementHash<T>(element: T): string {
  if ((typeof element === 'object' && element !== null) || typeof element === 'function') {
    let identity = objectIdentities.get(element);
    if (identity === undefined) { identity = nextObjectIdentity++; objectIdentities.set(element, identity); }
    return `object:${identity}`;
  }
  return `${typeof element}:${String(element)}`;
}
function setHash<T>(elements: readonly T[]): string {
  const parts = elements.map(elementHash).sort();
  return parts.map(part => `${part.length}:${part}`).join('|');
}
export class LabelSet<T> {
  readonly elements: readonly T[];
  /** Hash bucket key; actual set membership determines equality. */
  readonly key: string;
  referenceCount = 0;
  permanent = false;
  constructor(elements: readonly T[]) {
    const unique = [...new Set(elements)];
    this.key = setHash(unique);
    this.elements = Object.freeze(unique.sort((a, b) => {
      const left = elementHash(a), right = elementHash(b);
      return left < right ? -1 : left > right ? 1 : 0;
    }));
  }
  contains(element: T): boolean { return this.elements.includes(element); }
  size(): number { return this.elements.length; }
  isEmpty(): boolean { return this.elements.length === 0; }
}
export class SetFactory<T> {
  readonly _entries = new Map<string, LabelSet<T>[]>();
  private numberOfEntries = 0;
  getSet(elements: readonly T[]): LabelSet<T> {
    const unique = [...new Set(elements)], key = setHash(unique);
    let bucket = this._entries.get(key);
    if (bucket === undefined) { bucket = []; this._entries.set(key, bucket); }
    for (const entry of bucket) {
      if (entry.size() === unique.length && unique.every(element => entry.contains(element))) return entry;
    }
    const entry = new LabelSet(unique);
    bucket.push(entry);this.numberOfEntries++;
    return entry;
  }
  addReference(set: LabelSet<T>): void { set.referenceCount++; }
  removeReference(set: LabelSet<T>): void {
    set.referenceCount--;
    if (set.referenceCount === 0 && !set.permanent) {
      const bucket = this._entries.get(set.key);
      if (bucket === undefined) return;
      const index = bucket.indexOf(set);
      if (index < 0) return;
      bucket.splice(index, 1);this.numberOfEntries--;
      if (bucket.length === 0) this._entries.delete(set.key);
    }
  }
  makePermanent(set: LabelSet<T>): void { set.permanent = true; }
  clearNonpermanent(): void {
    for (const [key, bucket] of this._entries) {
      const permanent = bucket.filter(entry => entry.permanent);
      this.numberOfEntries -= bucket.length - permanent.length;
      if (permanent.length === 0) this._entries.delete(key);
      else this._entries.set(key, permanent);
    }
  }
  sizeInMemory(): number { return this.numberOfEntries; }
}
