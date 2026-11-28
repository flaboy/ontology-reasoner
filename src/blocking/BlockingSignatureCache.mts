// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import type {Node} from '../tableau/Node.mjs';
import type {BlockingSignature, BlockingSignatureChecker} from './BlockingSignature.mjs';

export class BlockingSignatureCache {
  readonly _directBlockingChecker: BlockingSignatureChecker;
  _buckets: (BlockingSignature | null)[] = new Array<BlockingSignature | null>(1024).fill(null);
  _threshold = Math.floor(this._buckets.length * 0.75);
  _numberOfElements = 0;
  constructor(checker: BlockingSignatureChecker) { this._directBlockingChecker = checker; }
  isEmpty(): boolean { return this._numberOfElements === 0; }
  addNode(node: Node): boolean {
    const hash = this._directBlockingChecker.blockingHashCode(node), index = getIndexFor(hash, this._buckets.length);
    let entry = bucketAt(this._buckets, index);
    while (entry !== null) {
      if (hash === entry.signatureHashCode() && entry.blocksNode(node, this._directBlockingChecker)) return false;
      entry = entry.getNextEntry();
    }
    entry = this._directBlockingChecker.getBlockingSignatureFor(node);
    entry.setNextEntry(bucketAt(this._buckets, index)); this._buckets[index] = entry; this._numberOfElements++;
    if (this._numberOfElements >= this._threshold) this._resize(this._buckets.length * 2);
    return true;
  }
  _resize(newCapacity: number): void {
    const buckets = new Array<BlockingSignature | null>(newCapacity).fill(null);
    for (const head of this._buckets) {
      let entry = head;
      while (entry !== null) {
        const next = entry.getNextEntry(), index = getIndexFor(entry.signatureHashCode(), newCapacity);
        entry.setNextEntry(bucketAt(buckets, index)); buckets[index] = entry; entry = next;
      }
    }
    this._buckets = buckets; this._threshold = Math.floor(newCapacity * 0.75);
  }
  containsSignature(node: Node): boolean {
    if (!this._directBlockingChecker.canBeBlocked(node)) return false;
    const hash = this._directBlockingChecker.blockingHashCode(node), index = getIndexFor(hash, this._buckets.length);
    let entry = bucketAt(this._buckets, index);
    while (entry !== null) {
      if (hash === entry.signatureHashCode() && entry.blocksNode(node, this._directBlockingChecker)) return true;
      entry = entry.getNextEntry();
    }
    return false;
  }
}
function bucketAt(buckets: readonly (BlockingSignature | null)[], index: number): BlockingSignature | null {
  const entry = buckets[index];
  if (entry === undefined) throw new RangeError('Blocking signature bucket index is out of range');
  return entry;
}
function getIndexFor(hashCode: number, tableLength: number): number {
  let hash = hashCode | 0;
  hash += ~(hash << 9); hash |= 0; hash ^= hash >>> 14;
  hash += hash << 4; hash |= 0; hash ^= hash >>> 10;
  return hash & (tableLength - 1);
}
