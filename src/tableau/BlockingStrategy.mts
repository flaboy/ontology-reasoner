// Native blocking/checker implementation. Core/validated strategies remain
// an explicit fallback; full blocking equivalence is a separate acceptance gate.
import { NODE_TYPE, Node } from './Node.mjs';
import type { ExistentialRestriction } from './Node.mjs';
import { AtomicConcept, AtomicRole } from '../model/DLPredicate.mjs';
import type { LiteralConcept, DataRange } from '../model/DLPredicate.mjs';
import { DIRECT_BLOCKING_TYPE, BLOCKING_STRATEGY_TYPE, BLOCKING_SIGNATURE_CACHE_TYPE } from '../ConfigurationOptions.mjs';
import type { DirectBlockingType, BlockingStrategyType, BlockingSignatureCacheType } from '../ConfigurationOptions.mjs';
import { SetFactory } from '../blocking/SetFactory.mjs';
import { BlockingSignatureCache } from '../blocking/BlockingSignatureCache.mjs';
import { SingleBlockingSignature, PairWiseBlockingSignature } from '../blocking/BlockingSignature.mjs';
import type { BlockingLabel, BlockingLabelElement, BlockingSignature, BlockingSignatureChecker } from '../blocking/BlockingSignature.mjs';
import type { ExtensionManager } from './ExtensionManager.mjs';
import type { HyperresolutionManager } from './HyperresolutionManager.mjs';
import type { DLOntology } from '../model/DLOntology.mjs';

export interface BlockingTableau {
  readonly extensionManager: ExtensionManager;
  readonly firstTableauNode: Node | null;
  getAdditionalHyperresolutionManager(): HyperresolutionManager | null;
}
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

export abstract class DirectBlockingChecker implements BlockingSignatureChecker {
  readonly _setFactory: SetFactory<BlockingLabelElement>;
  tableau: BlockingTableau | null = null;
  _labelCache = new Map<Node, BlockingLabel>();
  protected requireTableau(): BlockingTableau {
    if (this.tableau === null) throw new Error('Blocking checker must be initialized');
    return this.tableau;
  }
  abstract isBlockedBy(blocker: Node, blocked: Node): boolean;
  abstract canBeBlocker(node: Node): boolean;
  abstract canBeBlocked(node: Node): boolean;
  constructor() {
    // Labels are SetFactory-interned so equal labels are identical objects —
    // the BlockingSignatureCache compares them with `===`, exactly as HermiT
    // compares its SetFactory-interned sets with `==`.
    this._setFactory = new SetFactory<BlockingLabelElement>();
  }
  initialize(tableau: BlockingTableau): void { this.tableau = tableau; this.clear(); }
  clear() { this._labelCache = new Map<Node, BlockingLabel>(); this._setFactory.clearNonpermanent(); }
  /** Fetch (and cache) the INTERNED atomic-concept label of a node. */
  getAtomicConceptsLabel(node: Node) {
    let label = this._labelCache.get(node);
    if (label === undefined) {
      label = this.fetchAtomicConceptsLabel(node);
      this._labelCache.set(node, label);
    }
    return label;
  }
  fetchAtomicConceptsLabel(node: Node): BlockingLabel {
    const entries = this.requireTableau().extensionManager.binaryTable.retrieve(null, [node]);
    const concepts: AtomicConcept[] = [];
    for (const e of entries) {
      if (e.tuple[0] instanceof AtomicConcept) concepts.push(e.tuple[0]);
    }
    return this._setFactory.getSet(concepts);
  }
  labelsEqual(l1: BlockingLabel, l2: BlockingLabel): boolean { return l1 === l2; } // interned ⇒ identity comparison

  /**
   * Bucket hash for the BlockingSignatureCache (HermiT `blockingHashCode`).
   * Labels are interned, so the canonical key's string hash is stable for
   * equal labels. Overridden by the pairwise checker to fold in the extra
   * labels.
   */
  blockingHashCode(node: Node): number {
    return SingleBlockingSignature.labelHash(this.getAtomicConceptsLabel(node));
  }

  /** @returns {BlockingSignature} a signature capturing this node's shape. */
  abstract getBlockingSignatureFor(node: Node): BlockingSignature;
}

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
      && node.parent.nodeType === NODE_TYPE.TREE_NODE;
  }
  override canBeBlocked(node: Node): boolean { return this.canBeBlocker(node); }

  // Edge labels are interned too, so a pairwise signature can hold them.
  getFromParentLabel(node: Node): BlockingLabel { return this.fetchEdgeLabel(parentOf(node), node); }
  getToParentLabel(node: Node): BlockingLabel { return this.fetchEdgeLabel(node, parentOf(node)); }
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

// ---- blocking strategies -----------------------------------------------------

/**
 * Shared machinery for the two exact blocking strategies.
 *
 * Both strategies recompute the blocking status of every active node from
 * scratch once per expansion sweep, so none of HermiT's incremental
 * notification hooks need to do anything: the labels are re-read from the
 * extension tables at the start of the next `computeBlocking()`. They differ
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
   * node that survives into the final model is permanent for both exact
   * strategies. (Only the approximate core-blocking strategies return false
   * here, because they may retract a block during validation.)
   */
  isPermanentAssertion(_conceptOrRange: LiteralConcept | DataRange, _node: Node) { return true; }

  /** Both ported strategies are exact: blocking never loses a model. */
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
  assertionAddedConcept(_concept: LiteralConcept | ExistentialRestriction, _node: Node) {}
  assertionRemovedConcept(_concept: LiteralConcept | ExistentialRestriction, _node: Node) {}
  assertionAddedRole(_role: AtomicRole, _from: Node, _to: Node) {}
  assertionRemovedRole(_role: AtomicRole, _from: Node, _to: Node) {}
  nodesMerged(_mergeFrom: Node, _mergeInto: Node) {}
  nodesUnmerged(_mergeFrom: Node, _mergeInto: Node) {}
  nodeStatusChanged(_node: Node) {}
  nodeInitialized(_node: Node) {}
  nodeDestroyed(_node: Node) {}
}

/**
 * Anywhere blocking (HermiT's `AnywhereBlocking`, the default).
 *
 * A blocker may be ANY earlier unblocked tree node, not merely an ancestor.
 * This prunes strictly more than ancestor blocking while remaining exact.
 */
export class AnywhereBlocking extends BlockingStrategy {
  readonly blockers: Node[];
  constructor(directBlockingChecker: DirectBlockingChecker, blockingSignatureCache: BlockingSignatureCache | null = null) {
    super(directBlockingChecker, blockingSignatureCache);
    /** candidate blockers in creation order */
    this.blockers = [];
  }

  override clear() {
    super.clear();
    this.blockers.length = 0;
  }

  /**
   * Full recomputation of the blocking status of every node (HermiT does this
   * incrementally from the first changed node; a full sweep per expansion
   * round is simpler and equally correct).
   */
  override computeBlocking(_finalChance: boolean): void {
    this.checker.clear();
    this.blockers.length = 0;
    const checkSignatureCache = this._useBlockingSignatureCache
      && this.blockingSignatureCache !== null && !this.blockingSignatureCache.isEmpty();
    let node = this.requireTableau().firstTableauNode;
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
        }
      }
      node = node.nextTableauNode;
    }
  }

  /** First earlier unblocked node whose label covers `node`'s. */
  getBlocker(node: Node): Node | null {
    for (const candidate of this.blockers) {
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
    this.checker.clear();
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

// ---- selection ---------------------------------------------------------------

/**
 * Whether the requested strategy is one of HermiT's approximate "core"
 * blocking strategies, which need the unported `AnywhereValidatedBlocking` /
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
 * Core strategies currently fall back to ANYWHERE with a warning. Signature
 * caching is implemented and is disabled for ontologies containing nominals.
 * Full core/validated strategy fidelity remains unfinished.
 *
 * `hasNominals` is only consulted for the cache decision, exactly as in
 * HermiT: caching is unsound with nominals, so HermiT skips it there.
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
  const warn = typeof config.warningMonitor === 'function' ? config.warningMonitor : null;

  // Core blocking is not ported. Degrade to ANYWHERE (exact, so results are
  // unchanged) and say so rather than pretending the request was honoured.
  let effectiveStrategyType = blockingStrategyType;
  if (isCoreBlockingStrategy(blockingStrategyType)) {
    if (warn) {
      warn(`Blocking strategy ${blockingStrategyType} is not implemented in this port; `
        + 'falling back to ANYWHERE blocking. Results are unaffected (both are exact), '
        + 'but models may be larger than HermiT would build.');
    }
    effectiveStrategyType = BLOCKING_STRATEGY_TYPE.ANYWHERE;
  }

  // ---- direct blocking checker (HermiT Reasoner.java:1968-1992) -------------
  // HermiT substitutes the *Validated* checkers under a core strategy; those
  // are not ported, and the core strategies degrade above, so the plain
  // checkers are always the right choice here.
  let checker: DirectBlockingChecker;
  switch (directBlockingType) {
    case DIRECT_BLOCKING_TYPE.OPTIMAL:
      checker = hasInverseRoles
        ? new PairWiseDirectBlockingChecker()
        : new SingleDirectBlockingChecker();
      break;
    case DIRECT_BLOCKING_TYPE.SINGLE:
      // Forcing SINGLE on an ontology with inverse roles is unsound in
      // general; HermiT lets the user do it anyway, and so do we.
      checker = new SingleDirectBlockingChecker();
      break;
    case DIRECT_BLOCKING_TYPE.PAIR_WISE:
      checker = new PairWiseDirectBlockingChecker();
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
  // The cache IS ported. HermiT's guard is `!hasNominals && !coreStrategy`:
  // caching is unsound with nominals, and the (unported) core strategies
  // validate against live nodes. A core request degrades to ANYWHERE above, so
  // here only the nominals half of the guard survives.
  const useSignatureCache = cacheType === BLOCKING_SIGNATURE_CACHE_TYPE.CACHED && !hasNominals;
  const signatureCache = useSignatureCache ? new BlockingSignatureCache(checker) : null;

  // ---- blocking strategy (HermiT Reasoner.java:2008-2025) -------------------
  switch (effectiveStrategyType) {
    case BLOCKING_STRATEGY_TYPE.ANYWHERE:
    case BLOCKING_STRATEGY_TYPE.OPTIMAL:
      // HermiT's OPTIMAL is SIMPLE_CORE with nominals and ANYWHERE otherwise.
      // SIMPLE_CORE is not ported, so OPTIMAL always resolves to ANYWHERE —
      // which is also what HermiT does for the no-nominals case.
      return new AnywhereBlocking(checker, signatureCache);
    case BLOCKING_STRATEGY_TYPE.ANCESTOR:
      return new AncestorBlocking(checker, signatureCache);
    default:
      throw new Error(`Unknown blocking strategy type: ${effectiveStrategyType}`);
  }
}
