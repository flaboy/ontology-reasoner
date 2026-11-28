import {DescriptionGraph} from '../model/DescriptionGraph.mjs';
import type { Node } from './Node.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { ExtensionManager } from './ExtensionManager.mjs';

export interface MergingTableau {
  readonly extensionManager: ExtensionManager;
  readonly descriptionGraphManager?:{mergeGraphs(from:Node,into:Node,dependencySet:DependencySet):void};
  pruneNode(node: Node): void;
  mergeNode(node: Node, target: Node, dependencySet: DependencySet): void;
}

export class MergingManager {
  readonly tableau: MergingTableau;
  readonly extensionManager: ExtensionManager;
  /**
   * @param {Tableau} tableau
   */
  constructor(tableau: MergingTableau) {
    this.tableau = tableau;
    this.extensionManager = tableau.extensionManager;
  }

  clear() { /* no state */ }

  /**
   * Merge two nodes (direction chosen automatically).
   * @returns {boolean} true if a merge happened
   */
  mergeNodes(node0: Node, node1: Node, dependencySet: DependencySet): boolean {
    if (!node0.isActive() || !node1.isActive() || node0 === node1) return false;

    let mergeFrom: Node, mergeInto: Node;
    const p0 = node0.getMergePrecedence();
    const p1 = node1.getMergePrecedence();
    if (p0 < p1) {
      mergeFrom = node1; mergeInto = node0;
    } else if (p0 > p1) {
      mergeFrom = node0; mergeInto = node1;
    } else {
      // Same precedence: use cluster anchors to pick a legal direction.
      const anchor0 = node0.getClusterAnchor();
      const anchor1 = node1.getClusterAnchor();
      const canMerge0Into1 = node0.parent === node1.parent
        || isDescendantOfAtMostThreeLevels(node0, anchor1);
      const canMerge1Into0 = node0.parent === node1.parent
        || isDescendantOfAtMostThreeLevels(node1, anchor0);
      if (canMerge0Into1 && canMerge1Into0) {
        if (node0.numberOfPositiveAtomicConcepts > node1.numberOfPositiveAtomicConcepts) {
          mergeFrom = node1; mergeInto = node0;
        } else {
          mergeFrom = node0; mergeInto = node1;
        }
      } else if (canMerge0Into1) {
        mergeFrom = node0; mergeInto = node1;
      } else if (canMerge1Into0) {
        mergeFrom = node1; mergeInto = node0;
      } else {
        throw new Error('Internal error: unsupported merge type.');
      }
    }

    const compactClash=this.extensionManager.transferObjectInequalities(mergeFrom,mergeInto,dependencySet);
    if(compactClash!==null){this.extensionManager.setClash(compactClash);return true;}

    // Prune every active node whose parent chain leads through mergeFrom.
    // (Successors of mergeFrom all come after it in the node list.)
    let node: Node | null = mergeFrom;
    while (node !== null) {
      if (node.isActive() && node.parent !== null
        && (!node.parent.isActive() || node.parent === mergeFrom)) {
        this.tableau.pruneNode(node);
      }
      node = node.nextTableauNode;
    }

    const em = this.extensionManager;

    // Copy unary assertions [pred, mergeFrom] → [pred, mergeInto].
    for (const e of em.binaryTable.retrieve(null, [mergeFrom])) {
      if(e.tuple[0] instanceof DescriptionGraph)continue;
      const ds = e.dependencySet.union(dependencySet);
      em.addTuple([e.tuple[0], mergeInto], ds, e.isCore);
    }

    // Copy ternary assertions with mergeFrom in position 1.
    for (const e of em.ternaryTable.retrieveStored(null, [mergeFrom, null])) {
      if(e.tuple[0] instanceof DescriptionGraph)continue;
      const ds = e.dependencySet.union(dependencySet);
      const arg2 = e.tuple[2] === mergeFrom ? mergeInto : e.tuple[2];
      em.addTuple([e.tuple[0], mergeInto, arg2], ds, e.isCore);
    }

    // Copy ternary assertions with mergeFrom in position 2.
    for (const e of em.ternaryTable.retrieveStored(null, [null, mergeFrom])) {
      if(e.tuple[0] instanceof DescriptionGraph)continue;
      const ds = e.dependencySet.union(dependencySet);
      const arg1 = e.tuple[1] === mergeFrom ? mergeInto : e.tuple[1];
      em.addTuple([e.tuple[0], arg1, mergeInto], ds, e.isCore);
    }

    // Copy quaternary assertions (AnnotatedEquality is never stored, but be
    // defensive for any future 3-argument stored predicates).
    for (const e of em.quaternaryTable.retrieve(null, [mergeFrom, null, null])) {
      if(e.tuple[0] instanceof DescriptionGraph)continue;
      const ds = e.dependencySet.union(dependencySet);
      const t = e.tuple;
      em.addTuple([t[0], mergeInto, t[2] === mergeFrom ? mergeInto : t[2], t[3] === mergeFrom ? mergeInto : t[3]], ds, e.isCore);
    }
    for (const e of em.quaternaryTable.retrieve(null, [null, mergeFrom, null])) {
      if(e.tuple[0] instanceof DescriptionGraph)continue;
      const ds = e.dependencySet.union(dependencySet);
      const t = e.tuple;
      em.addTuple([t[0], t[1] === mergeFrom ? mergeInto : t[1], mergeInto, t[3] === mergeFrom ? mergeInto : t[3]], ds, e.isCore);
    }
    for (const e of em.quaternaryTable.retrieve(null, [null, null, mergeFrom])) {
      if(e.tuple[0] instanceof DescriptionGraph)continue;
      const ds = e.dependencySet.union(dependencySet);
      const t = e.tuple;
      em.addTuple([t[0], t[1] === mergeFrom ? mergeInto : t[1], t[2] === mergeFrom ? mergeInto : t[2], mergeInto], ds, e.isCore);
    }

    this.tableau.descriptionGraphManager?.mergeGraphs(mergeFrom,mergeInto,dependencySet);

    // Finally redirect the node itself.
    this.tableau.mergeNode(mergeFrom, mergeInto, dependencySet);
    return true;
  }
}

/** True if `descendant` is at most three parent hops below `ancestor`. */
export function isDescendantOfAtMostThreeLevels(descendant: Node | null, ancestor: Node | null): boolean {
  if (descendant !== null) {
    const p1 = descendant.parent;
    if (p1 === ancestor) return true;
    if (p1 !== null) {
      const p2 = p1.parent;
      if (p2 === ancestor) return true;
      if (p2 !== null) {
        const p3 = p2.parent;
        if (p3 === ancestor) return true;
      }
    }
  }
  return false;
}

