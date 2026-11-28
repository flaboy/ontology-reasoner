// Typed direct-checker contract shared by exact and validated blocking.
import {Node} from '../tableau/Node.mjs';
import {AtomicConcept} from '../model/DLPredicate.mjs';
import {SetFactory} from './SetFactory.mjs';
import {SingleBlockingSignature} from './BlockingSignature.mjs';
import type {BlockingLabel,BlockingLabelElement,BlockingSignature,BlockingSignatureChecker} from './BlockingSignature.mjs';
import type {ExtensionManager} from '../tableau/ExtensionManager.mjs';
import type {HyperresolutionManager} from '../tableau/HyperresolutionManager.mjs';

import type {DLOntology} from '../model/DLOntology.mjs';
import type {TableauMonitor} from '../monitor/TableauMonitorAdapter.mjs';

export interface BlockingTableau {
  readonly permanentDLOntology?: DLOntology;
  readonly additionalDLOntology?: DLOntology | null;
  readonly tableauMonitor?: TableauMonitor | null;
  readonly extensionManager: ExtensionManager;
  readonly firstTableauNode: Node | null;
  getAdditionalHyperresolutionManager(): HyperresolutionManager | null;
}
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
