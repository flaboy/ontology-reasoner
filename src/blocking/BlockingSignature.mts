// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import type {Node} from '../tableau/Node.mjs';
import type {AtomicConcept, AtomicRole} from '../model/DLPredicate.mjs';
import type {LabelSet} from './SetFactory.mjs';

// The current direct checkers share one factory for concept and role labels.
export type BlockingLabelElement = AtomicConcept | AtomicRole;
export type BlockingLabel = LabelSet<BlockingLabelElement>;
export interface BlockingLabelOwner { makePermanent(label: BlockingLabel): void }
export interface SingleLabelChecker { getAtomicConceptsLabel(node: Node): BlockingLabel }
export interface PairWiseLabelChecker extends SingleLabelChecker {
  getFromParentLabel(node: Node): BlockingLabel;
  getToParentLabel(node: Node): BlockingLabel;
}
export interface BlockingSignatureChecker extends SingleLabelChecker {
  canBeBlocked(node: Node): boolean;
  blockingHashCode(node: Node): number;
  getBlockingSignatureFor(node: Node): BlockingSignature;
}
function isPairwise(checker: SingleLabelChecker): checker is PairWiseLabelChecker {
  return 'getFromParentLabel' in checker && typeof checker.getFromParentLabel === 'function'
    && 'getToParentLabel' in checker && typeof checker.getToParentLabel === 'function';
}
export class BlockingSignature {
  _nextEntry: BlockingSignature | null = null;
  getNextEntry(): BlockingSignature | null { return this._nextEntry; }
  setNextEntry(next: BlockingSignature | null): void { this._nextEntry = next; }
  blocksNode(_node: Node, _checker: SingleLabelChecker): boolean { throw new Error('blocksNode must be implemented by subclass'); }
  signatureHashCode(): number { throw new Error('signatureHashCode must be implemented by subclass'); }
}
export class SingleBlockingSignature extends BlockingSignature {
  readonly atomicConceptsLabel: BlockingLabel;
  constructor(owner: BlockingLabelOwner, label: BlockingLabel) { super(); this.atomicConceptsLabel = label; owner.makePermanent(label); }
  override blocksNode(node: Node, checker: SingleLabelChecker): boolean { return checker.getAtomicConceptsLabel(node) === this.atomicConceptsLabel; }
  override signatureHashCode(): number { return SingleBlockingSignature.labelHash(this.atomicConceptsLabel); }
  static labelHash(label: BlockingLabel): number { return stringHashCode(label.key); }
}
export class PairWiseBlockingSignature extends BlockingSignature {
  readonly atomicConceptsLabel: BlockingLabel;
  readonly parentConceptsLabel: BlockingLabel;
  readonly fromParentLabel: BlockingLabel;
  readonly toParentLabel: BlockingLabel;
  constructor(owner: BlockingLabelOwner, concepts: BlockingLabel, parentConcepts: BlockingLabel, fromParent: BlockingLabel, toParent: BlockingLabel) {
    super(); this.atomicConceptsLabel = concepts; this.parentConceptsLabel = parentConcepts;
    this.fromParentLabel = fromParent; this.toParentLabel = toParent;
    owner.makePermanent(concepts); owner.makePermanent(parentConcepts); owner.makePermanent(fromParent); owner.makePermanent(toParent);
  }
  override blocksNode(node: Node, checker: SingleLabelChecker): boolean {
    if (node.parent === null) return false;
    if (!isPairwise(checker)) throw new TypeError('Pairwise blocking requires both directed edge labels');
    return checker.getAtomicConceptsLabel(node) === this.atomicConceptsLabel
      && checker.getAtomicConceptsLabel(node.parent) === this.parentConceptsLabel
      && checker.getFromParentLabel(node) === this.fromParentLabel
      && checker.getToParentLabel(node) === this.toParentLabel;
  }
  override signatureHashCode(): number { return PairWiseBlockingSignature.labelHash(this.atomicConceptsLabel, this.parentConceptsLabel, this.fromParentLabel, this.toParentLabel); }
  static labelHash(concepts: BlockingLabel, parentConcepts: BlockingLabel, fromParent: BlockingLabel, toParent: BlockingLabel): number {
    return stringHashCode(concepts.key + '|' + parentConcepts.key + '|' + fromParent.key + '|' + toParent.key);
  }
}
export function stringHashCode(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index++) hash = ((hash << 5) - hash + value.charCodeAt(index)) | 0;
  return hash;
}
