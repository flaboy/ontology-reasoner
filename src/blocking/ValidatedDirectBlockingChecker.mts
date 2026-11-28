// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076,
// ValidatedSingleDirectBlockingChecker / ValidatedPairwiseDirectBlockingChecker; LGPL-3.0-or-later.
import {DirectBlockingChecker} from './DirectBlockingChecker.mjs';
import {Node, NODE_TYPE} from '../tableau/Node.mjs';
import type {ExistentialRestriction} from '../tableau/Node.mjs';
import {AtomicConcept, AtomicRole} from '../model/DLPredicate.mjs';
import type {LiteralConcept} from '../model/DLPredicate.mjs';
import {SetFactory} from './SetFactory.mjs';
import type {LabelSet} from './SetFactory.mjs';
import {BlockingSignature, SingleBlockingSignature} from './BlockingSignature.mjs';
import type {SingleLabelChecker} from './BlockingSignature.mjs';
import type {ValidatedBlockingObject} from './ValidatedBlockingObject.mjs';

export class ValidatedSingleDirectBlockingChecker extends DirectBlockingChecker {
  readonly atomicConceptsSetFactory = new SetFactory<AtomicConcept>();
  readonly atomicRolesSetFactory = new SetFactory<AtomicRole>();
  readonly hasInverses: boolean;
  readonly #objects = new Map<Node, ValidatedNodeState>();
  constructor(hasInverses: boolean) { super(); this.hasInverses = hasInverses; }
  override clear(): void {
    for (const [node, object] of this.#objects) { object.destroy(); if (node.blockingObject === object) node.blockingObject = null; }
    this.#objects.clear(); super.clear();
    this.atomicConceptsSetFactory.clearNonpermanent(); this.atomicRolesSetFactory.clearNonpermanent();
  }
  nodeInitialized(node: Node): void {
    const previous = this.#objects.get(node);
    if (node.blockingObject !== null && node.blockingObject !== previous) throw new TypeError('Node blocking state belongs to a different checker');
    const object = previous ?? new ValidatedNodeState(this, node);
    object.initialize(); this.#objects.set(node, object); node.blockingObject = object;
  }
  nodeDestroyed(node: Node): void {
    const object = this.getBlockingObject(node); object.destroy(); this.#objects.delete(node); node.blockingObject = null;
  }
  getBlockingObject(node: Node): ValidatedNodeState {
    const object = this.#objects.get(node);
    if (object === undefined || node.blockingObject !== object) throw new TypeError('Validated node state is not initialized for this checker');
    return object;
  }
  override getAtomicConceptsLabel(node: Node): LabelSet<AtomicConcept> { return this.getBlockingObject(node).getAtomicConceptsLabel(); }
  fetchConceptLabel(node: Node, onlyCore: boolean): LabelSet<AtomicConcept> {
    const values: AtomicConcept[] = [];
    for (const entry of this.requireTableau().extensionManager.binaryTable.retrieve(null, [node])) {
      const predicate = entry.tuple[0]; if (predicate instanceof AtomicConcept && (!onlyCore || entry.isCore)) values.push(predicate);
    }
    return this.atomicConceptsSetFactory.getSet(values);
  }
  fetchRoleLabel(from: Node, to: Node): LabelSet<AtomicRole> {
    const values: AtomicRole[] = [];
    for (const entry of this.requireTableau().extensionManager.ternaryTable.retrieve(null, [from, to])) {
      const predicate = entry.tuple[0]; if (predicate instanceof AtomicRole) values.push(predicate);
    }
    return this.atomicRolesSetFactory.getSet(values);
  }
  override isBlockedBy(blocker: Node, blocked: Node): boolean {
    return !blocker.isBlocked() && blocker.nodeType === NODE_TYPE.TREE_NODE && blocked.nodeType === NODE_TYPE.TREE_NODE
      && this.getAtomicConceptsLabel(blocker) === this.getAtomicConceptsLabel(blocked);
  }
  override canBeBlocker(node: Node): boolean {
    return node.nodeType === NODE_TYPE.TREE_NODE && (!this.hasInverses
      || node.parent?.nodeType === NODE_TYPE.TREE_NODE || node.parent?.nodeType === NODE_TYPE.GRAPH_NODE);
  }
  override canBeBlocked(node: Node): boolean { return this.canBeBlocker(node); }
  hasBlockingInfoChanged(node: Node): boolean { return this.getBlockingObject(node).changedForBlocking; }
  clearBlockingInfoChanged(node: Node): void { this.getBlockingObject(node).changedForBlocking = false; }
  hasChangedSinceValidation(node: Node): boolean { return this.getBlockingObject(node).changedForValidation; }
  setHasChangedSinceValidation(node: Node, changed: boolean): void { this.getBlockingObject(node).changedForValidation = changed; }
  assertionAddedConcept(concept: LiteralConcept | ExistentialRestriction, node: Node, isCore: boolean): Node | null {
    this.getBlockingObject(node).addConcept(concept, isCore); return concept instanceof AtomicConcept && isCore ? node : null;
  }
  assertionRemovedConcept(concept: LiteralConcept | ExistentialRestriction, node: Node, isCore: boolean): Node | null {
    this.getBlockingObject(node).removeConcept(concept, isCore); return concept instanceof AtomicConcept && isCore ? node : null;
  }
  override blockingHashCode(node: Node): number { return SingleBlockingSignature.labelHash(this.getAtomicConceptsLabel(node)); }
  override getBlockingSignatureFor(node: Node): ValidatedBlockingSignature { return new ValidatedBlockingSignature(this, node); }
}

export class ValidatedPairwiseDirectBlockingChecker extends ValidatedSingleDirectBlockingChecker {
  override isBlockedBy(blocker: Node, blocked: Node): boolean {
    return blocker.parent !== null && blocked.parent !== null && super.isBlockedBy(blocker, blocked)
      && this.getAtomicConceptsLabel(blocker.parent) === this.getAtomicConceptsLabel(blocked.parent);
  }
  override blockingHashCode(node: Node): number {
    if (node.parent === null) throw new TypeError('Validated pairwise hash requires a parent');
    return (super.blockingHashCode(node) + super.blockingHashCode(node.parent)) | 0;
  }
}

export class ValidatedNodeState implements ValidatedBlockingObject {
  readonly #checker: ValidatedSingleDirectBlockingChecker;
  readonly #node: Node;
  changedForBlocking = true;
  changedForValidation = true;
  #core: LabelSet<AtomicConcept> | null = null;
  #full: LabelSet<AtomicConcept> | null = null;
  #from: LabelSet<AtomicRole> | null = null;
  #to: LabelSet<AtomicRole> | null = null;
  #checked = false;
  #violates = false;
  constructor(checker: ValidatedSingleDirectBlockingChecker, node: Node) { this.#checker = checker; this.#node = node; }
  initialize(): void { this.destroy(); this.changedForBlocking = true; this.changedForValidation = true; this.#checked = false; this.#violates = false; }
  destroy(): void {
    this.#releaseConcepts();
    if (this.#from !== null) this.#checker.atomicRolesSetFactory.removeReference(this.#from);
    if (this.#to !== null) this.#checker.atomicRolesSetFactory.removeReference(this.#to);
    this.#from = null; this.#to = null; this.changedForBlocking = true; this.changedForValidation = true;
  }
  #releaseConcepts(): void {
    if (this.#core !== null) this.#checker.atomicConceptsSetFactory.removeReference(this.#core);
    if (this.#full !== null) this.#checker.atomicConceptsSetFactory.removeReference(this.#full);
    this.#core = null; this.#full = null;
  }
  getAtomicConceptsLabel(): LabelSet<AtomicConcept> {
    if (this.#core === null) { this.#core = this.#checker.fetchConceptLabel(this.#node, true); this.#checker.atomicConceptsSetFactory.addReference(this.#core); }
    return this.#core;
  }
  getFullAtomicConceptsLabel(): LabelSet<AtomicConcept> {
    if (this.#full === null) { this.#full = this.#checker.fetchConceptLabel(this.#node, false); this.#checker.atomicConceptsSetFactory.addReference(this.#full); }
    return this.#full;
  }
  getFullFromParentLabel(): LabelSet<AtomicRole> {
    if (this.#node.parent === null) throw new TypeError('Parent edge label requires a parent');
    if (this.changedForValidation || this.#from === null) {
      if (this.#from !== null) this.#checker.atomicRolesSetFactory.removeReference(this.#from);
      this.#from = this.#checker.fetchRoleLabel(this.#node.parent, this.#node); this.#checker.atomicRolesSetFactory.addReference(this.#from);
    }
    return this.#from;
  }
  getFullToParentLabel(): LabelSet<AtomicRole> {
    if (this.#node.parent === null) throw new TypeError('Parent edge label requires a parent');
    if (this.changedForValidation || this.#to === null) {
      if (this.#to !== null) this.#checker.atomicRolesSetFactory.removeReference(this.#to);
      this.#to = this.#checker.fetchRoleLabel(this.#node, this.#node.parent); this.#checker.atomicRolesSetFactory.addReference(this.#to);
    }
    return this.#to;
  }
  addConcept(concept: LiteralConcept | ExistentialRestriction, isCore: boolean): void { this.#conceptChanged(concept, isCore); }
  removeConcept(concept: LiteralConcept | ExistentialRestriction, isCore: boolean): void { this.#conceptChanged(concept, isCore); }
  #conceptChanged(concept: LiteralConcept | ExistentialRestriction, isCore: boolean): void {
    this.changedForValidation = true;
    if (concept instanceof AtomicConcept) {
      if (this.#full !== null) this.#checker.atomicConceptsSetFactory.removeReference(this.#full); this.#full = null;
      if (isCore) { if (this.#core !== null) this.#checker.atomicConceptsSetFactory.removeReference(this.#core); this.#core = null; this.changedForBlocking = true; }
    }
  }
  setBlockViolatesParentConstraints(violates: boolean): void { this.#violates = violates; }
  setHasAlreadyBeenChecked(checked: boolean): void { this.#checked = checked; }
  hasAlreadyBeenChecked(): boolean { return this.#checked; }
  blockViolatesParentConstraints(): boolean { return this.#violates; }
}

export class ValidatedBlockingSignature extends BlockingSignature {
  readonly core: LabelSet<AtomicConcept>;
  readonly full: LabelSet<AtomicConcept>;
  readonly parentFull: LabelSet<AtomicConcept>;
  readonly parentCore: LabelSet<AtomicConcept> | null;
  readonly fromParent: LabelSet<AtomicRole>;
  readonly toParent: LabelSet<AtomicRole>;
  readonly hash: number;
  constructor(checker: ValidatedSingleDirectBlockingChecker, node: Node) {
    super(); if (node.parent === null) throw new TypeError('Validated blocking signature requires a parent');
    const object = checker.getBlockingObject(node);
    this.core = object.getAtomicConceptsLabel(); this.full = object.getFullAtomicConceptsLabel();
    this.parentFull = checker.getBlockingObject(node.parent).getFullAtomicConceptsLabel();
    this.parentCore = checker instanceof ValidatedPairwiseDirectBlockingChecker ? checker.getAtomicConceptsLabel(node.parent) : null;
    this.fromParent = object.getFullFromParentLabel(); this.toParent = object.getFullToParentLabel();
    this.hash = checker.blockingHashCode(node);
    checker.atomicConceptsSetFactory.makePermanent(this.core); checker.atomicConceptsSetFactory.makePermanent(this.full); checker.atomicConceptsSetFactory.makePermanent(this.parentFull);
    if (this.parentCore !== null) checker.atomicConceptsSetFactory.makePermanent(this.parentCore);
    checker.atomicRolesSetFactory.makePermanent(this.fromParent); checker.atomicRolesSetFactory.makePermanent(this.toParent);
  }
  override blocksNode(node: Node, checker: SingleLabelChecker): boolean { return checker.getAtomicConceptsLabel(node) === this.core
    && (this.parentCore === null || node.parent !== null && checker.getAtomicConceptsLabel(node.parent) === this.parentCore); }
  override signatureHashCode(): number { return this.hash; }
  equals(other: ValidatedBlockingSignature): boolean { return this.core === other.core && this.parentCore === other.parentCore && this.full === other.full && this.parentFull === other.parentFull && this.fromParent === other.fromParent && this.toParent === other.toParent; }
}
