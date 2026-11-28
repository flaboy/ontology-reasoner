import type {AtomicConcept, AtomicRole, LiteralConcept} from '../model/DLPredicate.mjs';
import type {ExistentialRestriction} from '../tableau/Node.mjs';
import type {LabelSet} from './SetFactory.mjs';
/** Typed per-node state consumed by the validated blocker and rule validator. */
export interface ValidatedBlockingObject {
  initialize(): void;
  destroy(): void;
  getAtomicConceptsLabel(): LabelSet<AtomicConcept>;
  getFullAtomicConceptsLabel(): LabelSet<AtomicConcept>;
  getFullFromParentLabel(): LabelSet<AtomicRole>;
  getFullToParentLabel(): LabelSet<AtomicRole>;
  addConcept(concept: LiteralConcept | ExistentialRestriction, isCore: boolean): void;
  removeConcept(concept: LiteralConcept | ExistentialRestriction, isCore: boolean): void;
  setBlockViolatesParentConstraints(violates: boolean): void;
  setHasAlreadyBeenChecked(checked: boolean): void;
  hasAlreadyBeenChecked(): boolean;
  blockViolatesParentConstraints(): boolean;
}
