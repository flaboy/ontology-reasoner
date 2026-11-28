import type {Tableau} from '../tableau/Tableau.mjs';
import type {Node,ExistentialRestriction} from '../tableau/Node.mjs';
import type {BranchingPoint} from '../tableau/BranchingPoint.mjs';
import type {GroundDisjunction} from '../tableau/GroundDisjunction.mjs';
import type {GroundTuple} from '../tableau/ExtensionTable.mjs';

// ---------------------------------------------------------------------------
// monitor/TableauMonitorAdapter.js — no-op base for tableau observers.
//
// Mirrors org.semanticweb.HermiT.monitor.TableauMonitorAdapter, restricted to
// the subset of hooks this port's `Tableau` actually fires. HermiT's interface
// has ~52 methods; several belong to features that are not ported (the DL-clause evaluator's per-match hooks, the
// interactive debugger). `Tableau` guards every call with
// `typeof monitor.<hook> === 'function'`, so a monitor only needs the hooks it
// uses — this adapter supplies all of them as no-ops so subclasses can override
// selectively.
//
// IMPORTANT: in this port `reasoningTaskDescription` is a plain STRING (e.g.
// `isInstanceOf(a, B)`), not HermiT's `ReasoningTaskDescription` object. There
// is no `getMessagePattern()` / `flipSatisfiabilityResult()`; monitors that want
// to group by task should key on the string itself.
// ---------------------------------------------------------------------------

export type TableauMonitor = Partial<TableauMonitorAdapter>;

class TableauMonitorAdapter {
  tableau: Tableau | null;
  constructor() {
    /** @type {import('../tableau/Tableau').Tableau|null} */
    this.tableau = null;
  }

  setTableau(tableau: Tableau) { this.tableau = tableau; }

  // ---- whole-run lifecycle --------------------------------------------------
  isSatisfiableStarted(_reasoningTaskDescription: string | null) {}
  isSatisfiableFinished(_reasoningTaskDescription: string | null, _result: boolean) {}
  tableauCleared() {}

  // ---- saturation loop ------------------------------------------------------
  saturateStarted() {}
  saturateFinished(_modelFound: boolean) {}
  iterationStarted() {}
  iterationFinished() {}
  blockingValidationStarted() {}
  blockingValidationFinished(_invalidBlocks: number) {}

  // ---- extension table ------------------------------------------------------
  tupleAdded(_tuple: GroundTuple) {}
  tupleRemoved(_tuple: GroundTuple) {}

  // ---- nodes ----------------------------------------------------------------
  nodeCreated(_node: Node) {}

  // ---- branching / backjumping ---------------------------------------------
  pushBranchingPointStarted(_branchingPoint: BranchingPoint) {}
  pushBranchingPointFinished(_branchingPoint: BranchingPoint) {}
  startNextBranchingPointStarted(_branchingPoint: BranchingPoint) {}
  startNextBranchingPointFinished(_branchingPoint: BranchingPoint) {}
  backtrackToStarted(_branchingPoint: BranchingPoint) {}
  backtrackToFinished(_branchingPoint: BranchingPoint) {}

  // ---- ground disjunctions --------------------------------------------------
  groundDisjunctionDerived(_groundDisjunction: GroundDisjunction) {}
  processGroundDisjunctionStarted(_groundDisjunction: GroundDisjunction) {}
  groundDisjunctionSatisfied(_groundDisjunction: GroundDisjunction) {}
  processGroundDisjunctionFinished(_groundDisjunction: GroundDisjunction) {}
  disjunctProcessingStarted(_groundDisjunction: GroundDisjunction, _disjunct: number) {}
  disjunctProcessingFinished(_groundDisjunction: GroundDisjunction, _disjunct: number) {}
  descriptionGraphCheckingStarted(_graphIndex1:number,_tupleIndex1:number,_position1:number,_graphIndex2:number,_tupleIndex2:number,_position2:number):void {}
  descriptionGraphCheckingFinished(_graphIndex1:number,_tupleIndex1:number,_position1:number,_graphIndex2:number,_tupleIndex2:number,_position2:number):void {}
  mergeFactStarted(_mergeFrom:Node,_mergeInto:Node,_sourceTuple:GroundTuple,_targetTuple:GroundTuple):void {}
  mergeFactFinished(_mergeFrom:Node,_mergeInto:Node,_sourceTuple:GroundTuple,_targetTuple:GroundTuple):void {}
  existentialExpansionStarted(_existential:ExistentialRestriction,_node:Node):void {}
  existentialExpansionFinished(_existential:ExistentialRestriction,_node:Node):void {}
  existentialSatisfied(_existential:ExistentialRestriction,_node:Node):void {}

}

export {TableauMonitorAdapter};
export default {TableauMonitorAdapter};
