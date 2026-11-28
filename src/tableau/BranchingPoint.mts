import { AtomicConcept, AnnotatedEquality, EQUALITY, INEQUALITY } from '../model/DLPredicate.mjs';
import type { Node } from './Node.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { GroundDisjunction, GroundDisjunctionTableau } from './GroundDisjunction.mjs';
import type {TableauMonitor} from '../monitor/TableauMonitorAdapter.mjs';

export interface BranchingPointTableau extends GroundDisjunctionTableau {
  readonly useDisjunctionLearning?:boolean;
  readonly tableauMonitor?:TableauMonitor|null;
  currentBranchingPoint: number;
  lastTableauNode: Node | null;
  lastMergedOrPrunedNode: Node | null;
  firstGroundDisjunction: GroundDisjunction | null;
  firstUnprocessedGroundDisjunction: GroundDisjunction | null;
}

export class BranchingPoint {
  readonly level: number;
  readonly lastTableauNode: Node | null;
  readonly lastMergedOrPrunedNode: Node | null;
  readonly firstGroundDisjunction: GroundDisjunction | null;
  readonly firstUnprocessedGroundDisjunction: GroundDisjunction | null;
  /**
   * @param {Tableau} tableau
   */
  constructor(tableau: BranchingPointTableau) {
    this.level = tableau.currentBranchingPoint + 1;
    this.lastTableauNode = tableau.lastTableauNode;
    this.lastMergedOrPrunedNode = tableau.lastMergedOrPrunedNode;
    this.firstGroundDisjunction = tableau.firstGroundDisjunction;
    this.firstUnprocessedGroundDisjunction = tableau.firstUnprocessedGroundDisjunction;
  }

  getLevel() { return this.level; }

  /**
   * Called after backtracking to this point with the clash dependency set.
   * Base implementation does nothing (e.g. nominal-introduction points do the
   * work themselves).
   */
  startNextChoice(_tableau: BranchingPointTableau, _clashDependencySet: DependencySet): void { /* no-op */ }
}

export class DisjunctionBranchingPoint extends BranchingPoint {
  readonly groundDisjunction: GroundDisjunction;
  readonly sortedDisjunctIndexes: readonly number[];
  currentIndex: number;
  /**
   * @param {Tableau} tableau
   * @param {GroundDisjunction} groundDisjunction
   * @param {number[]} sortedDisjunctIndexes evaluation order of the disjuncts
   */
  constructor(tableau: BranchingPointTableau, groundDisjunction: GroundDisjunction, sortedDisjunctIndexes: readonly number[]) {
    super(tableau);
    this.groundDisjunction = groundDisjunction;
    this.sortedDisjunctIndexes = sortedDisjunctIndexes;
    // Disjunct 0 was already asserted by the Tableau main loop before this
    // branching point was pushed.
    this.currentIndex = 0;
  }

  override startNextChoice(tableau: BranchingPointTableau, clashDependencySet: DependencySet): void {
    const failed=this.sortedDisjunctIndexes[this.currentIndex];if(failed===undefined)throw new RangeError('Missing failed disjunction choice');
    if(tableau.useDisjunctionLearning)this.groundDisjunction.getHeader().increaseNumberOfBacktrackings(failed);
    this.currentIndex++;
    const currentDisjunctIndex = this.sortedDisjunctIndexes[this.currentIndex];
    if (currentDisjunctIndex === undefined) throw new RangeError('Disjunction choices exhausted');
    tableau.tableauMonitor?.disjunctProcessingStarted?.(this.groundDisjunction,currentDisjunctIndex);
    let dependencySet = clashDependencySet;
    // Last choice: a clash here must backjump past this branching point.
    if (this.currentIndex + 1 === this.groundDisjunction.getNumberOfDisjuncts()) {
      dependencySet = tableau.dependencySetFactory.removeBranchingPoint(dependencySet, this.level);
    }
    // Negate every previously tried disjunct.
    for (let previousIndex = 0; previousIndex < this.currentIndex; previousIndex++) {
      const previousDisjunctIndex = this.sortedDisjunctIndexes[previousIndex];
      if (previousDisjunctIndex === undefined) throw new RangeError('Missing previous disjunction choice');
      const dlPredicate = this.groundDisjunction.getDLPredicate(previousDisjunctIndex);
      if (dlPredicate === EQUALITY || dlPredicate instanceof AnnotatedEquality) {
        tableau.extensionManager.addAssertion(
          INEQUALITY,
          this.groundDisjunction.getArgument(previousDisjunctIndex, 0),
          this.groundDisjunction.getArgument(previousDisjunctIndex, 1),
          dependencySet, false);
      } else if (dlPredicate instanceof AtomicConcept) {
        tableau.extensionManager.addConceptAssertion(
          dlPredicate.getNegation(),
          this.groundDisjunction.getArgument(previousDisjunctIndex, 0),
          dependencySet, false);
      }
    }
    this.groundDisjunction.addDisjunctToTableau(tableau, currentDisjunctIndex, dependencySet);
    tableau.tableauMonitor?.disjunctProcessingFinished?.(this.groundDisjunction,currentDisjunctIndex);
  }
}

