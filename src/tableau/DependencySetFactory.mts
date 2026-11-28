import type {UnionDependencySet} from './UnionDependencySet.mjs';
import {PERMANENT, getDependencySet, dependencySetFrom} from './DependencySet.mjs';
import type {DependencySet} from './DependencySet.mjs';

/** Interned dependency sets; usage hooks preserve the tableau factory contract. */
export class DependencySetFactory {
  numberOfSets = 0;
  emptySet(): DependencySet { return PERMANENT; }
  getPermanent(dependencySet: DependencySet | UnionDependencySet | null | undefined): DependencySet {
    return dependencySet == null ? PERMANENT : getDependencySet(dependencySet.levels);
  }
  create(levels: Iterable<number>): DependencySet { return dependencySetFrom(levels); }
  addBranchingPoint(dependencySet: DependencySet | null | undefined, branchingPoint: number): DependencySet {
    return (dependencySet ?? PERMANENT).addBranchingPoint(branchingPoint);
  }
  removeBranchingPoint(dependencySet: DependencySet | null | undefined, branchingPoint: number): DependencySet {
    return (dependencySet ?? PERMANENT).removeBranchingPoint(branchingPoint);
  }
  unionWith(set1: DependencySet | null | undefined, set2: DependencySet | null | undefined): DependencySet {
    return (set1 ?? PERMANENT).union(set2 ?? PERMANENT);
  }
  addUsage(_dependencySet?: DependencySet): void {}
  removeUsage(_dependencySet?: DependencySet): void {}
  removeUnusedSets(): void {}
  clear(): void { this.numberOfSets = 0; }
}
