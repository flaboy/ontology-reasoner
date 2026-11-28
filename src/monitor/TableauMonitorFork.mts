import {TableauMonitorAdapter} from './TableauMonitorAdapter.mjs';
import type {TableauMonitor} from './TableauMonitorAdapter.mjs';
import type {Tableau} from '../tableau/Tableau.mjs';
import type {Node} from '../tableau/Node.mjs';
import type {BranchingPoint} from '../tableau/BranchingPoint.mjs';
import type {GroundDisjunction} from '../tableau/GroundDisjunction.mjs';
import type {GroundTuple} from '../tableau/ExtensionTable.mjs';
export const HOOK_NAMES = Object.freeze(['isSatisfiableStarted','isSatisfiableFinished','tableauCleared','saturateStarted','saturateFinished','iterationStarted','iterationFinished','tupleAdded','tupleRemoved','nodeCreated','pushBranchingPointStarted','pushBranchingPointFinished','startNextBranchingPointStarted','startNextBranchingPointFinished','backtrackToStarted','backtrackToFinished','groundDisjunctionDerived','processGroundDisjunctionStarted','groundDisjunctionSatisfied','processGroundDisjunctionFinished','disjunctProcessingStarted','disjunctProcessingFinished'] as const);
export class TableauMonitorFork extends TableauMonitorAdapter {
  readonly first: TableauMonitor | null;
  readonly second: TableauMonitor | null;
  constructor(first: TableauMonitor | null, second: TableauMonitor | null) {super();this.first=first;this.second=second;}
  override setTableau(tableau: Tableau): void {super.setTableau(tableau);this.first?.setTableau?.(tableau);this.second?.setTableau?.(tableau);}
  override isSatisfiableStarted(reasoningTaskDescription: string | null): void {this.first?.isSatisfiableStarted?.(reasoningTaskDescription);this.second?.isSatisfiableStarted?.(reasoningTaskDescription);}
  override isSatisfiableFinished(reasoningTaskDescription: string | null, result: boolean): void {this.first?.isSatisfiableFinished?.(reasoningTaskDescription, result);this.second?.isSatisfiableFinished?.(reasoningTaskDescription, result);}
  override tableauCleared(): void {this.first?.tableauCleared?.();this.second?.tableauCleared?.();}
  override saturateStarted(): void {this.first?.saturateStarted?.();this.second?.saturateStarted?.();}
  override saturateFinished(modelFound: boolean): void {this.first?.saturateFinished?.(modelFound);this.second?.saturateFinished?.(modelFound);}
  override iterationStarted(): void {this.first?.iterationStarted?.();this.second?.iterationStarted?.();}
  override iterationFinished(): void {this.first?.iterationFinished?.();this.second?.iterationFinished?.();}
  override tupleAdded(tuple: GroundTuple): void {this.first?.tupleAdded?.(tuple);this.second?.tupleAdded?.(tuple);}
  override tupleRemoved(tuple: GroundTuple): void {this.first?.tupleRemoved?.(tuple);this.second?.tupleRemoved?.(tuple);}
  override nodeCreated(node: Node): void {this.first?.nodeCreated?.(node);this.second?.nodeCreated?.(node);}
  override pushBranchingPointStarted(branchingPoint: BranchingPoint): void {this.first?.pushBranchingPointStarted?.(branchingPoint);this.second?.pushBranchingPointStarted?.(branchingPoint);}
  override pushBranchingPointFinished(branchingPoint: BranchingPoint): void {this.first?.pushBranchingPointFinished?.(branchingPoint);this.second?.pushBranchingPointFinished?.(branchingPoint);}
  override startNextBranchingPointStarted(branchingPoint: BranchingPoint): void {this.first?.startNextBranchingPointStarted?.(branchingPoint);this.second?.startNextBranchingPointStarted?.(branchingPoint);}
  override startNextBranchingPointFinished(branchingPoint: BranchingPoint): void {this.first?.startNextBranchingPointFinished?.(branchingPoint);this.second?.startNextBranchingPointFinished?.(branchingPoint);}
  override backtrackToStarted(branchingPoint: BranchingPoint): void {this.first?.backtrackToStarted?.(branchingPoint);this.second?.backtrackToStarted?.(branchingPoint);}
  override backtrackToFinished(branchingPoint: BranchingPoint): void {this.first?.backtrackToFinished?.(branchingPoint);this.second?.backtrackToFinished?.(branchingPoint);}
  override groundDisjunctionDerived(groundDisjunction: GroundDisjunction): void {this.first?.groundDisjunctionDerived?.(groundDisjunction);this.second?.groundDisjunctionDerived?.(groundDisjunction);}
  override processGroundDisjunctionStarted(groundDisjunction: GroundDisjunction): void {this.first?.processGroundDisjunctionStarted?.(groundDisjunction);this.second?.processGroundDisjunctionStarted?.(groundDisjunction);}
  override groundDisjunctionSatisfied(groundDisjunction: GroundDisjunction): void {this.first?.groundDisjunctionSatisfied?.(groundDisjunction);this.second?.groundDisjunctionSatisfied?.(groundDisjunction);}
  override processGroundDisjunctionFinished(groundDisjunction: GroundDisjunction): void {this.first?.processGroundDisjunctionFinished?.(groundDisjunction);this.second?.processGroundDisjunctionFinished?.(groundDisjunction);}
  override disjunctProcessingStarted(groundDisjunction: GroundDisjunction, disjunct: number): void {this.first?.disjunctProcessingStarted?.(groundDisjunction, disjunct);this.second?.disjunctProcessingStarted?.(groundDisjunction, disjunct);}
  override disjunctProcessingFinished(groundDisjunction: GroundDisjunction, disjunct: number): void {this.first?.disjunctProcessingFinished?.(groundDisjunction, disjunct);this.second?.disjunctProcessingFinished?.(groundDisjunction, disjunct);}
}
export default {TableauMonitorFork,HOOK_NAMES};
