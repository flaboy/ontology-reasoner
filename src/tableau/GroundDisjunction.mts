import {getStandardPrefixes} from '../Prefixes.mjs';
import type {Prefixes} from '../Prefixes.mjs';
import { AnnotatedEquality,Equality,InverseRole as RoleInverse,AtomicNegationConcept,AtLeastConcept } from '../model/DLPredicate.mjs';
import type { Predicate, InverseRole } from '../model/DLPredicate.mjs';
import type { Node } from './Node.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { DependencySetFactory } from './DependencySetFactory.mjs';
import type { ExtensionManager } from './ExtensionManager.mjs';

// Role inverses are normalized to atomic roles with swapped arguments before grounding.
export type DisjunctPredicate = Exclude<Predicate, InverseRole>;
export interface DisjunctShape {
  readonly dlPredicate: DisjunctPredicate;
  readonly arity: number;
}
export interface GroundDisjunctionTableau {
  readonly extensionManager: Pick<ExtensionManager, 'containsAssertion' | 'addAssertion' | 'addConceptAssertion'>;
  readonly dependencySetFactory: DependencySetFactory;
  addCanonicalNodeDependencySet(node: Node, dependencySet: DependencySet): DependencySet;
}

export class GroundDisjunctionHeader {
  readonly disjuncts: readonly DisjunctShape[];
  readonly disjunctStart: number[];
  readonly numberOfArguments: number;
  readonly numberOfDisjuncts: number;
  readonly sortedDisjunctIndexes: number[];
  readonly #backtrackings:number[];
  readonly #partitionEnds:number[];
  /**
   * @param {{dlPredicate:DLPredicate, arity:number}[]} disjuncts
   */
  constructor(disjuncts: readonly DisjunctShape[]) {
    for(const shape of disjuncts)if(shape.arity!==shape.dlPredicate.getArity())throw new TypeError('Disjunction predicate arity does not match its layout');
    this.disjuncts = disjuncts.map(shape=>({...shape}));
    // disjunctStart[i] = offset into the flat argument array for disjunct i.
    this.disjunctStart = [];
    let off = 0;
    for (const d of disjuncts) { this.disjunctStart.push(off); off += d.arity; }
    this.numberOfArguments = off;
    this.numberOfDisjuncts = disjuncts.length;
    const atomic:number[]=[],negative:number[]=[],positive:number[]=[];
    for(const [index,shape]of disjuncts.entries()){
      const predicate=shape.dlPredicate;
      (predicate instanceof AtLeastConcept?(predicate.toConcept instanceof AtomicNegationConcept?negative:positive):atomic).push(index);
    }
    this.sortedDisjunctIndexes=[...atomic,...negative,...positive];
    this.#backtrackings=disjuncts.map(()=>0);this.#partitionEnds=[];
    let partitionEnd=0;
    for(const partition of [atomic,negative,positive]){partitionEnd+=partition.length;for(const index of partition)this.#partitionEnds[index]=partitionEnd;}
  }

  getSortedDisjunctIndexes() { return [...this.sortedDisjunctIndexes]; }
  increaseNumberOfBacktrackings(disjunctIndex:number):void {
    const count=this.#backtrackings[disjunctIndex],end=this.#partitionEnds[disjunctIndex];
    if(count===undefined||end===undefined)throw new RangeError('Invalid learning disjunct index');
    this.#backtrackings[disjunctIndex]=count+1;let position=this.sortedDisjunctIndexes.indexOf(disjunctIndex);
    while(position+1<end){
      const next=this.sortedDisjunctIndexes[position+1];if(next===undefined)throw new Error('Missing learning disjunct');
      const nextCount=this.#backtrackings[next];if(nextCount===undefined)throw new Error('Missing disjunct backtracking count');
      if(count+1<=nextCount)break;
      this.sortedDisjunctIndexes[position]=next;this.sortedDisjunctIndexes[++position]=disjunctIndex;
    }
  }
}

interface HeaderCacheNode {readonly children:Map<DisjunctPredicate,HeaderCacheNode>;header:GroundDisjunctionHeader|null}
export class GroundDisjunctionHeaderCache {
  readonly #root:HeaderCacheNode={children:new Map(),header:null};
  getHeader(disjuncts:readonly DisjunctShape[]):GroundDisjunctionHeader {
    let node=this.#root;
    for(const shape of disjuncts){
      if(shape.arity!==shape.dlPredicate.getArity())throw new TypeError('Disjunction predicate arity does not match its layout');
      let next=node.children.get(shape.dlPredicate);
      if(next===undefined){next={children:new Map(),header:null};node.children.set(shape.dlPredicate,next);}node=next;
    }
    return node.header??(node.header=new GroundDisjunctionHeader(disjuncts));
  }
}
const _headers=new GroundDisjunctionHeaderCache();
export function getHeader(disjuncts: readonly DisjunctShape[],headers:GroundDisjunctionHeaderCache=_headers) {
  return headers.getHeader(disjuncts);
}

export class GroundDisjunction {
  readonly header: GroundDisjunctionHeader;
  readonly arguments: readonly Node[];
  dependencySet: DependencySet | null;
  readonly isCoreFlags: readonly boolean[];
  previous: GroundDisjunction | null;
  next: GroundDisjunction | null;
  /**
   * @param {GroundDisjunctionHeader} header
   * @param {Node[]} arguments  flat argument nodes (header.numberOfArguments long)
   * @param {DependencySet} dependencySet
   * @param {boolean[]} [isCore] per-disjunct core flags (defaults to all true)
   */
  constructor(header: GroundDisjunctionHeader, args: readonly Node[], dependencySet: DependencySet, isCore?: readonly boolean[]) {
    this.header = header;
    this.arguments = args;
    this.dependencySet = dependencySet;
    this.isCoreFlags = isCore || header.disjuncts.map(() => true);
    // Doubly-linked list pointers (managed by the Tableau).
    this.previous = null;
    this.next = null;
  }

  getNumberOfDisjuncts() { return this.header.numberOfDisjuncts; }
  getDLPredicate(i: number): DisjunctPredicate {
    const disjunct = this.header.disjuncts[i];
    if (disjunct === undefined) throw new RangeError(`Invalid disjunct index ${i}`);
    return disjunct.dlPredicate;
  }
  getArgument(i: number, argIndex: number): Node {
    const start = this.header.disjunctStart[i];
    const disjunct = this.header.disjuncts[i];
    if (start === undefined || disjunct === undefined || !Number.isInteger(argIndex) || argIndex < 0 || argIndex >= disjunct.arity) {
      throw new RangeError(`Invalid disjunct argument ${i}:${argIndex}`);
    }
    const node = this.arguments[start + argIndex];
    if (node === undefined) throw new TypeError(`Missing disjunct argument ${i}:${argIndex}`);
    return node;
  }
  getDependencySet(): DependencySet {
    if (this.dependencySet === null) throw new Error('Ground disjunction has been destroyed');
    return this.dependencySet;
  }
  getHeader() { return this.header; }
  isCore(i: number) { return !!this.isCoreFlags[i]; }

  /**
   * Called by Tableau.backtrackTo when the disjunction is rolled back. HermiT
   * releases the permanent dependency set here; our dependency sets are
   * interned and immutable, so this only drops the reference. The list links
   * are deliberately left intact: backtrackTo walks `next` *after* destroying.
   */
  destroy(tableau?: { readonly dependencySetFactory?: Pick<DependencySetFactory, 'removeUsage'> } | null): void {
    if (tableau?.dependencySetFactory && this.dependencySet !== null) {
      tableau.dependencySetFactory.removeUsage(this.dependencySet);
    }
    this.dependencySet = null;
  }

  isPruned() {
    for (const n of this.arguments) if (n.pruned) return true;
    return false;
  }

  /** True if some disjunct already holds in the current model. */
  isSatisfied(tableau: GroundDisjunctionTableau) {
    const em = tableau.extensionManager;
    for (let i = 0; i < this.getNumberOfDisjuncts(); i++) {
      const pred = this.getDLPredicate(i);
      const arity = pred.getArity();
      if (arity === 1) {
        if (em.containsAssertion(pred, this.getArgument(i, 0).getCanonicalNode())) return true;
      } else if (arity === 2) {
        if (em.containsAssertion(pred, this.getArgument(i, 0).getCanonicalNode(), this.getArgument(i, 1).getCanonicalNode())) return true;
      } else if (arity === 3 && pred instanceof AnnotatedEquality) {
        if (em.containsAssertion(pred,
          this.getArgument(i, 0).getCanonicalNode(),
          this.getArgument(i, 1).getCanonicalNode(),
          this.getArgument(i, 2).getCanonicalNode())) return true;
      } else {
        throw new Error(`Unsupported disjunct arity ${arity} for ${pred}`);
      }
    }
    return false;
  }

  /** Assert disjunct `i` into the tableau under `dependencySet`. */
  addDisjunctToTableau(tableau: GroundDisjunctionTableau, i: number, dependencySet: DependencySet) {
    const pred = this.getDLPredicate(i);
    const arity = pred.getArity();
    const core = this.isCore(i);
    let ds = dependencySet;
    if (arity === 1) {
      const n0 = this.getArgument(i, 0);
      ds = tableau.addCanonicalNodeDependencySet(n0, ds);
      return tableau.extensionManager.addAssertion(pred, n0.getCanonicalNode(), ds, core);
    }
    if (arity === 2) {
      const n0 = this.getArgument(i, 0), n1 = this.getArgument(i, 1);
      ds = tableau.addCanonicalNodeDependencySet(n0, ds);
      ds = tableau.addCanonicalNodeDependencySet(n1, ds);
      return tableau.extensionManager.addAssertion(pred, n0.getCanonicalNode(), n1.getCanonicalNode(), ds, core);
    }
    if (arity === 3 && pred instanceof AnnotatedEquality) {
      const n0 = this.getArgument(i, 0), n1 = this.getArgument(i, 1), n2 = this.getArgument(i, 2);
      ds = tableau.addCanonicalNodeDependencySet(n0, ds);
      ds = tableau.addCanonicalNodeDependencySet(n1, ds);
      ds = tableau.addCanonicalNodeDependencySet(n2, ds);
      return tableau.extensionManager.addAssertion(pred, n0.getCanonicalNode(), n1.getCanonicalNode(), n2.getCanonicalNode(), ds, core);
    }
    throw new Error(`Unsupported disjunct arity ${arity} for ${pred}`);
  }

  toString(prefixes:Prefixes=getStandardPrefixes()) {
    const parts = [];
    for (let i = 0; i < this.getNumberOfDisjuncts(); i++) {
      const pred = this.getDLPredicate(i);
      if(pred instanceof Equality){parts.push(`${this.getArgument(i,0).nodeID} == ${this.getArgument(i,1).nodeID}`);continue;}
      if(pred instanceof AnnotatedEquality){
        const role=pred.onRole instanceof RoleInverse?`inv(${prefixes.abbreviateIRI(pred.onRole.inverseRole.iri)})`:prefixes.abbreviateIRI(pred.onRole.iri);
        const concept=pred.toConcept instanceof AtomicNegationConcept?`not(${prefixes.abbreviateIRI(pred.toConcept.atomicConcept.iri)})`:prefixes.abbreviateIRI(pred.toConcept.iri);
        parts.push(`[${this.getArgument(i,0).nodeID} == ${this.getArgument(i,1).nodeID}]@atMost(${pred.cardinality} ${role} ${concept})(${this.getArgument(i,2).nodeID})`);continue;
      }
      const args = [];
      for (let a = 0; a < pred.getArity(); a++) args.push(this.getArgument(i, a).nodeID);
      const text='iri' in pred?prefixes.abbreviateIRI(pred.iri):pred instanceof AtomicNegationConcept?`not(${prefixes.abbreviateIRI(pred.atomicConcept.iri)})`:pred.toString();
      parts.push(`${text}(${args.join(',')})`);
    }
    return parts.join(' v ');
  }
}

