import {BlockingValidator} from '../blocking/BlockingValidator.mjs';
import {ValidatedSingleDirectBlockingChecker, ValidatedPairwiseDirectBlockingChecker} from '../blocking/ValidatedDirectBlockingChecker.mjs';
import type {DLClause} from '../model/DLClause.mjs';
import type {Variable} from '../model/Term.mjs';
// Native exact and validated blocking; full SROIQ/graph equivalence remains an acceptance gate.
import { NODE_TYPE, Node } from './Node.mjs';
import type { ExistentialRestriction } from './Node.mjs';
import { AtomicRole, AtomicConcept, AtomicNegationConcept, AtLeastConcept, AtLeastDataRange } from '../model/DLPredicate.mjs';
import type { LiteralConcept, DataRange, Predicate } from '../model/DLPredicate.mjs';
import { DIRECT_BLOCKING_TYPE, BLOCKING_STRATEGY_TYPE, BLOCKING_SIGNATURE_CACHE_TYPE } from '../ConfigurationOptions.mjs';
import type { DirectBlockingType, BlockingStrategyType, BlockingSignatureCacheType } from '../ConfigurationOptions.mjs';
import {DirectBlockingChecker} from '../blocking/DirectBlockingChecker.mjs';
import type {BlockingTableau} from '../blocking/DirectBlockingChecker.mjs';
import { BlockingSignatureCache } from '../blocking/BlockingSignatureCache.mjs';
import { SingleBlockingSignature, PairWiseBlockingSignature } from '../blocking/BlockingSignature.mjs';
import type { BlockingLabel, BlockingSignature } from '../blocking/BlockingSignature.mjs';
import type { DLOntology } from '../model/DLOntology.mjs';

export {DirectBlockingChecker} from '../blocking/DirectBlockingChecker.mjs';
export type {BlockingTableau} from '../blocking/DirectBlockingChecker.mjs';

export interface BlockingConfiguration {
  readonly directBlockingType?: DirectBlockingType;
  readonly blockingStrategyType?: BlockingStrategyType;
  readonly blockingSignatureCacheType?: BlockingSignatureCacheType;
  readonly warningMonitor?: ((message: string) => void) | null;
}
function parentOf(node: Node): Node {
  if (node.parent === null) throw new TypeError('Pairwise label access requires a parent node');
  return node.parent;
}

// ---- direct blocking checkers ----------------------------------------------

export class SingleDirectBlockingChecker extends DirectBlockingChecker {
  override isBlockedBy(blocker: Node, blocked: Node): boolean {
    return !blocker.isBlocked()
      && blocker.nodeType === NODE_TYPE.TREE_NODE
      && blocked.nodeType === NODE_TYPE.TREE_NODE
      && this.labelsEqual(this.getAtomicConceptsLabel(blocker), this.getAtomicConceptsLabel(blocked));
  }
  override canBeBlocker(node: Node): boolean { return node.nodeType === NODE_TYPE.TREE_NODE; }
  override canBeBlocked(node: Node): boolean { return node.nodeType === NODE_TYPE.TREE_NODE; }
  override getBlockingSignatureFor(node: Node): BlockingSignature {
    return new SingleBlockingSignature(this._setFactory, this.getAtomicConceptsLabel(node));
  }
}

export class PairWiseDirectBlockingChecker extends DirectBlockingChecker {
  readonly #fromParentLabels = new Map<Node, CachedEdgeLabel>();
  readonly #toParentLabels = new Map<Node, CachedEdgeLabel>();
  override clear(): void {
    for (const cache of [this.#fromParentLabels, this.#toParentLabels]) {
      for (const entry of cache.values()) this._setFactory.removeReference(entry.label);
      cache.clear();
    }
    super.clear();
  }
  override forgetNode(node: Node): void {
    for (const cache of [this.#fromParentLabels, this.#toParentLabels]) {
      const entry = cache.get(node); if (entry !== undefined) this._setFactory.removeReference(entry.label);
      cache.delete(node);
    }
    super.forgetNode(node);
  }
  override isBlockedBy(blocker: Node, blocked: Node): boolean {
    if (blocker.isBlocked() || blocker.parent === null || blocked.parent === null) return false;
    if (blocker.nodeType !== NODE_TYPE.TREE_NODE || blocked.nodeType !== NODE_TYPE.TREE_NODE) return false;
    if (!this.labelsEqual(this.getAtomicConceptsLabel(blocker), this.getAtomicConceptsLabel(blocked))) return false;
    if (!this.labelsEqual(this.getAtomicConceptsLabel(parentOf(blocker)), this.getAtomicConceptsLabel(parentOf(blocked)))) return false;
    if (!this.roleLabelsEqual(this.getFromParentLabel(blocker), this.getFromParentLabel(blocked))) return false;
    if (!this.roleLabelsEqual(this.getToParentLabel(blocker), this.getToParentLabel(blocked))) return false;
    return true;
  }
  override canBeBlocker(node: Node): boolean {
    return node.nodeType === NODE_TYPE.TREE_NODE && node.parent !== null
      && (node.parent.nodeType === NODE_TYPE.TREE_NODE || node.parent.nodeType === NODE_TYPE.GRAPH_NODE);
  }
  override canBeBlocked(node: Node): boolean { return this.canBeBlocker(node); }

  // Edge labels are interned too, so a pairwise signature can hold them.
  getFromParentLabel(node: Node): BlockingLabel {
    return this.getEdgeLabel(node, this.#fromParentLabels, false);
  }
  getToParentLabel(node: Node): BlockingLabel {
    return this.getEdgeLabel(node, this.#toParentLabels, true);
  }
  private getEdgeLabel(node: Node, cache: Map<Node, CachedEdgeLabel>, reversed: boolean): BlockingLabel {
    const parent = parentOf(node), active = node.isActive(), parentActive = parent.isActive();
    const revision = this.requireTableau().extensionManager.ternaryTable.getNodeTupleRevision(node), cached = cache.get(node);
    if (cached !== undefined && cached.revision === revision && cached.parent === parent
        && cached.active === active && cached.parentActive === parentActive) return cached.label;
    if (cached !== undefined) this._setFactory.removeReference(cached.label);
    const label = reversed ? this.fetchEdgeLabel(node, parent) : this.fetchEdgeLabel(parent, node);
    this._setFactory.addReference(label); cache.set(node, {label, revision, parent, active, parentActive});
    return label;
  }
  fetchEdgeLabel(nodeFrom: Node, nodeTo: Node): BlockingLabel {
    const entries = this.requireTableau().extensionManager.ternaryTable.retrieve(null, [nodeFrom, nodeTo]);
    const roles: AtomicRole[] = [];
    for (const e of entries) {
      if (e.tuple[0] instanceof AtomicRole) roles.push(e.tuple[0]);
    }
    return this._setFactory.getSet(roles);
  }
  roleLabelsEqual(l1: BlockingLabel, l2: BlockingLabel): boolean { return this.labelsEqual(l1, l2); }

  override blockingHashCode(node: Node): number {
    return PairWiseBlockingSignature.labelHash(
      this.getAtomicConceptsLabel(node),
      this.getAtomicConceptsLabel(parentOf(node)),
      this.getFromParentLabel(node),
      this.getToParentLabel(node)
    );
  }
  override getBlockingSignatureFor(node: Node): BlockingSignature {
    return new PairWiseBlockingSignature(
      this._setFactory,
      this.getAtomicConceptsLabel(node),
      this.getAtomicConceptsLabel(parentOf(node)),
      this.getFromParentLabel(node),
      this.getToParentLabel(node)
    );
  }
}

interface CachedEdgeLabel {readonly label: BlockingLabel; readonly revision: number; readonly parent: Node; readonly active: boolean; readonly parentActive: boolean}
interface ExactBlockingSnapshot {
  readonly binaryRevision: number; readonly ternaryRevision: number;
  readonly nodeID: number; readonly nodeType: Node['nodeType']; readonly active: boolean;
  readonly parent: Node | null; readonly parentBinaryRevision: number; readonly parentType: Node['nodeType']; readonly parentActive: boolean;
  readonly blocker: Node['blocker']; readonly directlyBlocked: boolean;
}

// ---- blocking strategies -----------------------------------------------------

/**
 * Shared checker, event and core-derivation contract for blocking strategies.
 *
 * Both strategies recompute the blocking status of every active node from
 * scratch once per expansion sweep. Exact labels are retained until their
 * node's tuple membership or activity changes. They differ
 * only in *which* nodes are eligible to act as a blocker.
 */
export abstract class BlockingStrategy {
  readonly checker: DirectBlockingChecker;
  readonly blockingSignatureCache: BlockingSignatureCache | null;
  tableau: BlockingTableau | null;
  _useBlockingSignatureCache: boolean;
  protected requireTableau(): BlockingTableau {
    if (this.tableau === null) throw new Error('Blocking strategy must be initialized');
    return this.tableau;
  }
  abstract computeBlocking(finalChance: boolean): void;
  /**
   * @param {DirectBlockingChecker} directBlockingChecker
   * @param {BlockingSignatureCache|null} blockingSignatureCache
   */
  constructor(directBlockingChecker: DirectBlockingChecker, blockingSignatureCache: BlockingSignatureCache | null = null) {
    this.checker = directBlockingChecker;
    this.blockingSignatureCache = blockingSignatureCache;
    this.tableau = null;
    // HermiT: m_useBlockingSignatureCache = (tableau.getAdditionalHyperresolutionManager()==null).
    this._useBlockingSignatureCache = false;
  }

  initialize(tableau: BlockingTableau): void {
    this.tableau = tableau;
    this.checker.initialize(tableau);
    this.updateBlockingSignatureCacheUsage();
  }

  additionalDLOntologySet(_additionalDLOntology: DLOntology) { this.updateBlockingSignatureCacheUsage(); }
  additionalDLOntologyCleared() { this.updateBlockingSignatureCacheUsage(); }

  updateBlockingSignatureCacheUsage() {
    this._useBlockingSignatureCache = this.tableau !== null
      && this.tableau.getAdditionalHyperresolutionManager() === null;
  }

  clear() { this.checker.clear(); }

  /**
   * A blocked node's descendants are never expanded, so every assertion on a
   * node that survives into the final model is permanent. Validated blocking
   * follows the source's same permanent-assertion contract.
   */
  isPermanentAssertion(_conceptOrRange: LiteralConcept | DataRange, _node: Node) { return true; }

  /** Exact strategies need no final validation; core strategies override this. */
  isExact() { return true; }

  /**
   * Feed the finished model's blocker signatures into the cache (HermiT
   * `AnywhereBlocking.modelFound` / `AncestorBlocking.modelFound`). Without a
   * cache this is a no-op.
   */
  modelFound() {
    if (this._useBlockingSignatureCache && this.blockingSignatureCache !== null) {
      let node = this.requireTableau().firstTableauNode;
      while (node !== null) {
        if (node.isActive() && !node.isBlocked() && this.checker.canBeBlocker(node)) {
          this.blockingSignatureCache.addNode(node);
        }
        node = node.nextTableauNode;
      }
    }
  }

  // Notification hooks (labels are recomputed per sweep; nothing to maintain).
  assertionAddedConcept(_concept: LiteralConcept | ExistentialRestriction, _node: Node, _isCore = true) {}
  assertionRemovedConcept(_concept: LiteralConcept | ExistentialRestriction, _node: Node, _isCore = true) {}
  assertionAddedRole(_role: AtomicRole, _from: Node, _to: Node, _isCore = true) {}
  assertionRemovedRole(_role: AtomicRole, _from: Node, _to: Node, _isCore = true) {}
  assertionAddedDataRange(_range: DataRange, _node: Node, _isCore = true): void {}
  assertionRemovedDataRange(_range: DataRange, _node: Node, _isCore = true): void {}
  coreVariables(_clause: DLClause, _variables: readonly Variable[], values: readonly (Node | null)[]): boolean[] { return values.map(() => true); }
  assertionCoreSet(_predicate: Predicate, _node: Node, _target?: Node): void {}
  nodesMerged(_mergeFrom: Node, _mergeInto: Node) {}
  nodesUnmerged(_mergeFrom: Node, _mergeInto: Node) {}
  nodeStatusChanged(_node: Node) {}
  nodeInitialized(node: Node) { this.checker.forgetNode(node); }
  nodeDestroyed(node: Node) { this.checker.forgetNode(node); }
}

/**
 * Anywhere blocking (HermiT's `AnywhereBlocking`, the default).
 *
 * A blocker may be ANY earlier unblocked tree node, not merely an ancestor.
 * This prunes strictly more than ancestor blocking while remaining exact.
 */
export class AnywhereBlocking extends BlockingStrategy {
  readonly blockers: Node[];
  readonly #blockersByHash = new Map<number, Node[]>();
  #blockerHashes = new WeakMap<Node, number>();
  #snapshots = new WeakMap<Node, ExactBlockingSnapshot>();
  #firstNode: Node | null = null;
  #signatureCount = -1;
  #signatureUsage = false;
  #forceFull = true;
  constructor(directBlockingChecker: DirectBlockingChecker, blockingSignatureCache: BlockingSignatureCache | null = null) {
    super(directBlockingChecker, blockingSignatureCache);
    /** candidate blockers in creation order */
    this.blockers = [];
  }

  override clear() {
    super.clear();
    this.blockers.length = 0;
    this.#blockersByHash.clear();
    this.#blockerHashes = new WeakMap(); this.#snapshots = new WeakMap(); this.#firstNode = null; this.#forceFull = true;
  }

  override initialize(tableau: BlockingTableau): void { super.initialize(tableau); this.clear(); }
  override nodeDestroyed(node: Node): void { super.nodeDestroyed(node); this.#forceFull = true; }

  private unchanged(node: Node): boolean {
    const state = this.#snapshots.get(node); if (state === undefined) return false;
    const extension = this.requireTableau().extensionManager, parent = node.parent;
    return state.nodeID === node.nodeID && state.nodeType === node.nodeType && state.active === node.isActive()
      && state.binaryRevision === extension.binaryTable.getNodeTupleRevision(node)
      && state.ternaryRevision === extension.ternaryTable.getNodeTupleRevision(node)
      && state.parent === parent && state.parentType === (parent?.nodeType ?? null) && state.parentActive === (parent?.isActive() ?? false)
      && state.parentBinaryRevision === (parent === null ? 0 : extension.binaryTable.getNodeTupleRevision(parent))
      && state.blocker === node.blocker && state.directlyBlocked === node.directlyBlocked;
  }
  private remember(node: Node): void {
    const extension = this.requireTableau().extensionManager, parent = node.parent;
    this.#snapshots.set(node, {nodeID: node.nodeID, nodeType: node.nodeType, active: node.isActive(),
      binaryRevision: extension.binaryTable.getNodeTupleRevision(node), ternaryRevision: extension.ternaryTable.getNodeTupleRevision(node),
      parent, parentType: parent?.nodeType ?? null, parentActive: parent?.isActive() ?? false,
      parentBinaryRevision: parent === null ? 0 : extension.binaryTable.getNodeTupleRevision(parent),
      blocker: node.blocker, directlyBlocked: node.directlyBlocked});
  }
  private removeSuffix(firstChangedID: number): void {
    while (this.blockers.length > 0 && this.blockers.at(-1)!.nodeID >= firstChangedID) {
      const node = this.blockers.pop()!, hash = this.#blockerHashes.get(node);
      if (hash === undefined) throw new TypeError('Exact blocker has no recorded hash');
      const bucket = this.#blockersByHash.get(hash);
      if (bucket === undefined || bucket.at(-1) !== node) throw new TypeError('Exact blocker bucket violates creation order');
      bucket.pop(); if (bucket.length === 0) this.#blockersByHash.delete(hash); this.#blockerHashes.delete(node);
    }
  }

  /**
   * Retain the unchanged creation-order prefix and recompute from the first
   * changed node, as HermiT does. Revisions also cover stores without event hooks.
   */
  override computeBlocking(_finalChance: boolean): void {
    const first = this.requireTableau().firstTableauNode, signatureCount = this.blockingSignatureCache?._numberOfElements ?? 0;
    const full = this.#forceFull || first !== this.#firstNode || signatureCount !== this.#signatureCount || this._useBlockingSignatureCache !== this.#signatureUsage;
    let node = first;
    if (full) { this.blockers.length = 0; this.#blockersByHash.clear(); this.#blockerHashes = new WeakMap(); }
    else {
      while (node !== null && this.unchanged(node)) node = node.nextTableauNode;
      if (node === null) return;
      this.removeSuffix(node.nodeID);
    }
    this.#forceFull = true;
    const checkSignatureCache = this._useBlockingSignatureCache
      && this.blockingSignatureCache !== null && !this.blockingSignatureCache.isEmpty();
    while (node !== null) {
      if (node.isActive()) {
        const parent = node.parent;
        if (parent === null) {
          node.setBlocked(null, false);
        } else if (parent.isBlocked()) {
          // Indirectly blocked: an ancestor is blocked.
          node.setBlocked(parent, false);
        } else if (this.checker.canBeBlocked(node)) {
          // A remembered signature can block this node even when no live
          // blocker exists yet (HermiT's BlockingSignatureCache path).
          if (checkSignatureCache && this.blockingSignatureCache !== null && this.blockingSignatureCache.containsSignature(node)) {
            node.setBlocked(Node.SIGNATURE_CACHE_BLOCKER, true);
          } else {
            const blocker = this.getBlocker(node);
            node.setBlocked(blocker, blocker !== null);
          }
        } else {
          node.setBlocked(null, false);
        }
        if (!node.isBlocked() && this.checker.canBeBlocker(node)) {
          this.blockers.push(node);
          const hash = this.checker.blockingHashCode(node);
          let bucket = this.#blockersByHash.get(hash);
          if (bucket === undefined) { bucket = []; this.#blockersByHash.set(hash, bucket); }
          bucket.push(node); this.#blockerHashes.set(node, hash);
        }
      }
      this.remember(node);
      node = node.nextTableauNode;
    }
    this.#firstNode = first; this.#signatureCount = signatureCount; this.#signatureUsage = this._useBlockingSignatureCache; this.#forceFull = false;
  }

  /** First earlier unblocked node whose label covers `node`'s. */
  getBlocker(node: Node): Node | null {
    if (!this.checker.canBeBlocked(node)) return null;
    const bucket = this.#blockersByHash.get(this.checker.blockingHashCode(node));
    if (bucket === undefined) return null;
    for (const candidate of bucket) {
      if (candidate.nodeID >= node.nodeID) break; // creation order
      if (this.checker.isBlockedBy(candidate, node)) return candidate;
    }
    return null;
  }
}

/**
 * Ancestor blocking (HermiT's `AncestorBlocking`).
 *
 * Only the node's own ancestors are candidates, so the search walks a single
 * parent chain rather than scanning every earlier node. Models come out larger
 * but the per-node cost is lower, which can win on some ontologies.
 *
 * Like HermiT's version this strategy cannot serve a lazy expansion strategy,
 * because deciding a node's status may require its not-yet-created ancestors.
 * This port only has eager strategies, so that is not a live restriction.
 */
export class AncestorBlocking extends BlockingStrategy {
  override computeBlocking(_finalChance: boolean): void {
    let node = this.requireTableau().firstTableauNode;
    while (node !== null) {
      if (node.isActive()) {
        const parent = node.parent;
        if (parent === null) {
          node.setBlocked(null, false);
        } else if (parent.isBlocked()) {
          // Indirectly blocked: an ancestor is blocked.
          node.setBlocked(parent, false);
        } else {
          this.checkParentBlocking(node);
        }
      }
      node = node.nextTableauNode;
    }
  }

  /** Nearest ancestor whose label covers `node`'s, or leave it unblocked. */
  checkParentBlocking(node: Node): void {
    if (this._useBlockingSignatureCache
        && this.blockingSignatureCache !== null
        && this.blockingSignatureCache.containsSignature(node)) {
      node.setBlocked(Node.SIGNATURE_CACHE_BLOCKER, true);
      return;
    }
    let blocker = node.parent;
    while (blocker !== null) {
      if (this.checker.isBlockedBy(blocker, node)) {
        node.setBlocked(blocker, true);
        return;
      }
      blocker = blocker.parent;
    }
    node.setBlocked(null, false);
  }

  /**
   * Unsupported by design — mirrors HermiT's `UnsupportedOperationException`.
   * Ancestor blocking needs the whole parent chain to exist before it can
   * decide, which a lazy (one-node-at-a-time) expansion strategy cannot offer.
   */
  computeIsBlocked(_node: Node): never {
    throw new Error(
      'Unsupported operation: ancestor blocking cannot be used with a lazy expansion strategy.');
  }
}

/** Incremental core preblocking followed by rule-level model validation. */
export class AnywhereValidatedBlocking extends BlockingStrategy {
  readonly validated: ValidatedSingleDirectBlockingChecker;
  readonly useSimpleCore: boolean;
  #permanent: BlockingValidator | null = null;
  #additional: BlockingValidator | null = null;
  #firstChanged: Node | null = null;
  #lastValidated: Node | null = null;
  readonly #buckets = new Map<number, Set<Node>>();
  readonly #hashes = new Map<Node, number>();
  constructor(checker: ValidatedSingleDirectBlockingChecker, useSimpleCore: boolean) { super(checker); this.validated = checker; this.useSimpleCore = useSimpleCore; }
  override initialize(tableau: BlockingTableau): void {
    super.initialize(tableau);
    if (tableau.permanentDLOntology === undefined) throw new TypeError('Validated blocking requires the permanent ontology');
    this.#permanent = new BlockingValidator(tableau, tableau.permanentDLOntology.dlClauses); this.updateAdditional();
  }
  private updateAdditional(): void {
    const tableau = this.requireTableau();
    this.#additional = tableau.additionalDLOntology == null ? null : new BlockingValidator(tableau, [...(tableau.permanentDLOntology?.dlClauses ?? []), ...tableau.additionalDLOntology.dlClauses]);
  }
  override additionalDLOntologySet(_ontology: DLOntology): void { this.updateAdditional(); this.invalidateAll(); }
  override additionalDLOntologyCleared(): void { this.updateAdditional(); this.invalidateAll(); }
  private invalidateAll(): void {
    for (let node = this.requireTableau().firstTableauNode; node !== null; node = node.nextTableauNode) this.nodeStatusChanged(node);
  }
  override clear(): void { this.#buckets.clear(); this.#hashes.clear(); this.#firstChanged = null; this.#lastValidated = null; this.validated.clear(); this.#permanent?.clear(); this.#additional?.clear(); }
  override isExact(): boolean { return false; }
  override modelFound(): void { /* Live blockers are validated; signature caching is intentionally disabled. */ }
  private add(node: Node): void {
    if (this.#hashes.has(node)) return;
    const hash = this.validated.blockingHashCode(node); let bucket = this.#buckets.get(hash);
    if (bucket === undefined) {bucket = new Set(); this.#buckets.set(hash, bucket);}
    bucket.add(node); this.#hashes.set(node, hash);
  }
  private remove(node: Node): void {
    const hash = this.#hashes.get(node); if (hash === undefined) return;
    const bucket = this.#buckets.get(hash); bucket?.delete(node); if (bucket?.size === 0) this.#buckets.delete(hash); this.#hashes.delete(node);
  }
  private candidates(node: Node): Node[] { return [...(this.#buckets.get(this.validated.blockingHashCode(node)) ?? [])].filter(candidate => this.validated.isBlockedBy(candidate, node)); }
  private updateChange(node: Node | null): void { if (node !== null && (this.#firstChanged === null || node.nodeID < this.#firstChanged.nodeID)) this.#firstChanged = node; }
  private validationChanged(node: Node | null): void {
    if (node === null) return;
    if (this.#lastValidated !== null && node.nodeID < this.#lastValidated.nodeID) this.#lastValidated = node;
    this.validated.setHasChangedSinceValidation(node, true);
  }
  override nodeInitialized(node: Node): void { this.validated.nodeInitialized(node); this.updateChange(node); }
  override nodeDestroyed(node: Node): void {
    this.remove(node); this.validated.nodeDestroyed(node);
    if (this.#firstChanged !== null && this.#firstChanged.nodeID >= node.nodeID) this.#firstChanged = null;
    if (this.#lastValidated !== null && node.nodeID <= this.#lastValidated.nodeID) this.#lastValidated = node.previousTableauNode;
  }
  override nodeStatusChanged(node: Node): void { this.updateChange(node); this.validationChanged(node); this.validationChanged(node.parent); }
  override nodesMerged(from: Node, _into: Node): void { this.validationChanged(from.parent); }
  override nodesUnmerged(from: Node, _into: Node): void { this.validationChanged(from.parent); }
  override assertionAddedConcept(concept: LiteralConcept | ExistentialRestriction, node: Node, core = true): void { this.updateChange(this.validated.assertionAddedConcept(concept, node, core)); this.validationChanged(node); this.validationChanged(node.parent); }
  override assertionRemovedConcept(concept: LiteralConcept | ExistentialRestriction, node: Node, core = true): void { this.updateChange(this.validated.assertionRemovedConcept(concept, node, core)); this.validationChanged(node); this.validationChanged(node.parent); }
  override assertionAddedDataRange(_range: DataRange, node: Node, _core = true): void { this.validationChanged(node); this.validationChanged(node.parent); }
  override assertionRemovedDataRange(_range: DataRange, node: Node, _core = true): void { this.validationChanged(node); this.validationChanged(node.parent); }
  override assertionAddedRole(_role: AtomicRole, from: Node, to: Node, core = true): void { if (core) {this.updateChange(from); this.updateChange(to);} this.validationChanged(from); this.validationChanged(to); }
  override assertionRemovedRole(role: AtomicRole, from: Node, to: Node, core = true): void { this.assertionAddedRole(role, from, to, core); }
  override assertionCoreSet(predicate: Predicate, node: Node, target?: Node): void {
    if (predicate instanceof AtomicRole && target !== undefined) this.assertionAddedRole(predicate, node, target, true);
    else if (predicate instanceof AtomicConcept || predicate instanceof AtomicNegationConcept || predicate instanceof AtLeastConcept || predicate instanceof AtLeastDataRange) this.assertionAddedConcept(predicate, node, true);
    else { this.validationChanged(node); this.validationChanged(node.parent); }
  }
  override coreVariables(clause: DLClause, _variables: readonly Variable[], values: readonly (Node | null)[]): boolean[] {
    if (this.useSimpleCore) return values.map(() => false);
    if (clause.headAtoms.length > 1) return values.map(() => true);
    const flags = values.map(() => false);
    if (clause.headAtoms.length === 1 && clause.isAtomicConceptInclusion() && values.length > 1) {
      let shallowest: Node | null = null;
      for (const node of values) if (node?.nodeType === NODE_TYPE.TREE_NODE && (shallowest === null || node.treeDepth < shallowest.treeDepth)) shallowest = node;
      if (shallowest !== null) for (let i = 0; i < values.length; i++) {const node = values[i]; if (node !== null && node !== undefined && !node.isRootNode() && node !== shallowest && node.treeDepth > shallowest.treeDepth) flags[i] = true;}
    }
    return flags;
  }
  override computeBlocking(finalChance: boolean): void { if (finalChance) this.validateBlocks(); else this.computePreBlocking(); }
  computePreBlocking(): void {
    const first = this.#firstChanged; if (first === null) return;
    for (let node: Node | null = first; node !== null; node = node.nextTableauNode) this.remove(node);
    for (let node: Node | null = first; node !== null; node = node.nextTableauNode) {
      if (node.isActive() && (this.validated.canBeBlocked(node) || this.validated.canBeBlocker(node))) {
        const old = node.blocker;
        if (this.validated.hasBlockingInfoChanged(node) || !node.isDirectlyBlocked() || old instanceof Node && old.nodeID >= first.nodeID) {
          if (node.parent === null) node.setBlocked(null, false);
          else if (node.parent.isBlocked()) node.setBlocked(node.parent, false);
          else {
            const candidate = this.candidates(node).find(blocker => this.#lastValidated === null || this.validated.hasChangedSinceValidation(node) || this.validated.hasChangedSinceValidation(blocker) || old === blocker) ?? null;
            node.setBlocked(candidate, candidate !== null);
          }
        }
        if (!node.isBlocked() && this.validated.canBeBlocker(node)) this.add(node);
      }
      this.validated.clearBlockingInfoChanged(node);
    }
    this.#firstChanged = null;
  }
  private validators(): BlockingValidator[] { if (this.#permanent === null) throw new TypeError('Validated blocking is not initialized'); return [this.#additional ?? this.#permanent]; }
  validateBlocks(): void {
    const tableau = this.requireTableau(), validators = this.validators(), first = this.#lastValidated ?? tableau.firstTableauNode;
    tableau.tableauMonitor?.blockingValidationStarted?.();
    for (let node = first; node !== null; node = node.nextTableauNode) this.remove(node);
    let firstInvalid: Node | null = null, invalidCount = 0;
    for (let node = first; node !== null; node = node.nextTableauNode) if (node.isActive()) {
      if (node.isBlocked()) {
        const parent = node.parent, current = node.blocker;
        if (parent === null || !(current instanceof Node)) throw new TypeError('Validated blocked node requires parent and concrete blocker');
        if (node.isDirectlyBlocked() && (this.validated.hasChangedSinceValidation(node) || this.validated.hasChangedSinceValidation(parent) || this.validated.hasChangedSinceValidation(current)) || !parent.isBlocked()) {
          let valid: Node | null = null;
          if (node.isDirectlyBlocked() && validators.every(validator => validator.isBlockValid(node))) valid = current;
          if (valid === null) for (const candidate of this.candidates(node)) if (candidate !== current) {
            node.setBlocked(candidate, true); for (const validator of validators) validator.blockerChanged(node);
            if (validators.every(validator => validator.isBlockValid(node))) { valid = candidate; break; }
          }
          if (valid === null && node.unprocessedExistentials.size > 0) { invalidCount++; firstInvalid ??= node; }
          node.setBlocked(valid, valid !== null);
        }
      }
      this.#lastValidated = node; if (!node.isBlocked() && this.validated.canBeBlocker(node)) this.add(node);
    }
    for (let node = first; node !== null; node = node.nextTableauNode) if (node.isActive()) {
      this.validated.setHasChangedSinceValidation(node, false); const object = this.validated.getBlockingObject(node); object.setBlockViolatesParentConstraints(false); object.setHasAlreadyBeenChecked(false);
    }
    this.#firstChanged = firstInvalid; tableau.tableauMonitor?.blockingValidationFinished?.(invalidCount);
  }
}

// ---- selection ---------------------------------------------------------------

/**
 * Whether the requested strategy is one of HermiT's approximate "core"
 * blocking strategies, which use `AnywhereValidatedBlocking` /
 * `BlockingValidator` stack.
 */
export function isCoreBlockingStrategy(blockingStrategyType: BlockingStrategyType) {
  return blockingStrategyType === BLOCKING_STRATEGY_TYPE.SIMPLE_CORE
    || blockingStrategyType === BLOCKING_STRATEGY_TYPE.COMPLEX_CORE;
}

/**
 * Build the blocking strategy named by a configuration.
 *
 * Port of the three switches in HermiT's `Reasoner.createTableau`
 * (`Reasoner.java:1968-2025`), which pick a direct blocking checker, then a
 * signature cache, then the strategy that combines them.
 *
 * Core strategies use live validated checkers and disable signature caching.
 * OPTIMAL selects SIMPLE_CORE for nominals and ANYWHERE otherwise.
 *
 * Nominals select validated OPTIMAL blocking and disable model-signature caching.
 *
 * @param {object} [configuration] a `Configuration`, or a plain overrides bag
 * @param {boolean} hasInverseRoles  whether either DLOntology has inverse roles
 * @param {boolean} [hasNominals]    whether either DLOntology has nominals
 * @returns {BlockingStrategy}
 */
export function createBlockingStrategy(configuration: BlockingConfiguration | null | undefined, hasInverseRoles: boolean, hasNominals = false): BlockingStrategy {
  const config = configuration || {};
  const directBlockingType = config.directBlockingType || DIRECT_BLOCKING_TYPE.OPTIMAL;
  const blockingStrategyType = config.blockingStrategyType || BLOCKING_STRATEGY_TYPE.OPTIMAL;
  const cacheType = config.blockingSignatureCacheType === undefined
    ? BLOCKING_SIGNATURE_CACHE_TYPE.NOT_CACHED
    : config.blockingSignatureCacheType;
  const effectiveStrategyType = blockingStrategyType === BLOCKING_STRATEGY_TYPE.OPTIMAL ? (hasNominals ? BLOCKING_STRATEGY_TYPE.SIMPLE_CORE : BLOCKING_STRATEGY_TYPE.ANYWHERE) : blockingStrategyType;
  const core = isCoreBlockingStrategy(effectiveStrategyType);
  // ---- direct blocking checker (HermiT Reasoner.java:1968-1992) -------------
  // Core strategies substitute the corresponding validated checker.
  let checker: DirectBlockingChecker;
  switch (directBlockingType) {
    case DIRECT_BLOCKING_TYPE.OPTIMAL:
      checker = hasInverseRoles
        ? (core ? new ValidatedPairwiseDirectBlockingChecker(hasInverseRoles) : new PairWiseDirectBlockingChecker())
        : (core ? new ValidatedSingleDirectBlockingChecker(hasInverseRoles) : new SingleDirectBlockingChecker());
      break;
    case DIRECT_BLOCKING_TYPE.SINGLE:
      // Forcing SINGLE on an ontology with inverse roles is unsound in
      // general; HermiT lets the user do it anyway, and so do we.
      checker = core ? new ValidatedSingleDirectBlockingChecker(hasInverseRoles) : new SingleDirectBlockingChecker();
      break;
    case DIRECT_BLOCKING_TYPE.PAIR_WISE:
      checker = core ? new ValidatedPairwiseDirectBlockingChecker(hasInverseRoles) : new PairWiseDirectBlockingChecker();
      break;
    default:
      throw new Error(`Unknown direct blocking type: ${directBlockingType}`);
  }

  // ---- blocking signature cache (HermiT Reasoner.java:1994-2006) ------------
  // Validated on its own so an unknown value throws even when the cache would
  // be skipped anyway — matching HermiT, which only skips the switch when the
  // ontology has nominals or a core strategy was requested.
  switch (cacheType) {
    case BLOCKING_SIGNATURE_CACHE_TYPE.CACHED:
    case BLOCKING_SIGNATURE_CACHE_TYPE.NOT_CACHED:
      break;
    default:
      throw new Error(`Unknown blocking signature cache type: ${cacheType}`);
  }
  // Core strategies validate live nodes; nominals exclude signature reuse.
  const useSignatureCache = cacheType === BLOCKING_SIGNATURE_CACHE_TYPE.CACHED && !hasNominals && !core;
  const signatureCache = useSignatureCache ? new BlockingSignatureCache(checker) : null;

  // ---- blocking strategy (HermiT Reasoner.java:2008-2025) -------------------
  if (core) {
    if (!(checker instanceof ValidatedSingleDirectBlockingChecker)) throw new TypeError('Core strategy requires validated checker');
    return new AnywhereValidatedBlocking(checker, effectiveStrategyType === BLOCKING_STRATEGY_TYPE.SIMPLE_CORE);
  }
  switch (effectiveStrategyType) {
    case BLOCKING_STRATEGY_TYPE.ANYWHERE:
      // OPTIMAL has already been resolved using the nominal flag.
      return new AnywhereBlocking(checker, signatureCache);
    case BLOCKING_STRATEGY_TYPE.ANCESTOR:
      return new AncestorBlocking(checker, signatureCache);
    default:
      throw new Error(`Unknown blocking strategy type: ${effectiveStrategyType}`);
  }
}
