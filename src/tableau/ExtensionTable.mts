import {predicateInterningKey} from '../model/Atom.mjs';
// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {PERMANENT} from './DependencySet.mjs';
import type {DependencySet} from './DependencySet.mjs';
import {THING,RDFS_LITERAL} from '../model/DLPredicate.mjs';
import type {Predicate} from '../model/DLPredicate.mjs';
import type {Node} from './Node.mjs';
import {TupleIndex} from './TupleIndex.mjs';

export const EXTENSION_VIEW=Object.freeze({EXTENSION_THIS:'EXTENSION_THIS',EXTENSION_OLD:'EXTENSION_OLD',DELTA_OLD:'DELTA_OLD',TOTAL:'TOTAL'} as const);
export type ExtensionView=typeof EXTENSION_VIEW[keyof typeof EXTENSION_VIEW];
export type GroundTuple = readonly [Predicate, ...Node[]];
export type BinaryTuple = readonly [Predicate, Node];
export type TernaryTuple = readonly [Predicate, Node, Node];
export type QuaternaryTuple = readonly [Predicate, Node, Node, Node];
export type ArgumentPattern = readonly (Node | null | undefined)[];
export type WindowSnapshot = readonly [number,number,number];
export interface ExtensionEntry<T extends GroundTuple = GroundTuple> {
  readonly tuple: T;
  readonly dependencySet: DependencySet;
  isCore: boolean;
  readonly key: string;
  readonly index: number;
}
export interface ExtensionTableOwner {
  needsThingExtension: boolean;
  needsRDFSLiteralExtension: boolean;
  getCurrentBranchingPoint(): {readonly level: number} | undefined;
  assertionCoreSet?(tuple: GroundTuple): void;
  tupleAdded?<T extends GroundTuple>(table: ExtensionTable<T>, tuple: T, dependencySet: DependencySet, isCore: boolean): void;
  tupleRemoved?<T extends GroundTuple>(table: ExtensionTable<T>, tuple: T, entry: ExtensionEntry<T>): void;
}
export function predicateKey(predicate: Predicate): string { return predicate.kind==='AtomicRole'||predicate.kind==='DescriptionGraph'||predicate.kind==='ExistsDescriptionGraph'?predicateInterningKey(predicate):`${predicate.kind}\u0001${predicate.toString()}`; }
export function tupleKey(tuple: GroundTuple): string {
  const [predicate,...nodes] = tuple;
  let key = predicateKey(predicate);
  for (const node of nodes) key += '\u0002' + (node ? node.nodeID : 'null');
  return key;
}

/** Append-only tuple store with absolute-level checkpoints and rotating delta windows. */
export class ExtensionTable<T extends GroundTuple = GroundTuple> {
  static readonly View=EXTENSION_VIEW;
  readonly tableau: ExtensionTableOwner | null;
  readonly arity: T['length'];
  readonly entries = new Map<string,ExtensionEntry<T>>();
  readonly order: ExtensionEntry<T>[] = [];
  readonly byPredicate = new Map<string,ExtensionEntry<T>[]>();
  readonly #byArgument:Map<Node,ExtensionEntry<T>[]>[];
  readonly #predicateOrder=new Map<string,number>();
  readonly #predicateRanks:number[]=[];
  #tupleRevision = 0;
  #emptyRevision = 0;
  #nodeTupleRevisions = new WeakMap<Node, number>();
  afterExtensionOld = 0;
  afterExtensionThis = 0;
  afterDeltaNew = 0;
  readonly indicesByBranchingPoint: (WindowSnapshot | undefined)[] = [];
  readonly #tupleIndex:TupleIndex<Predicate|Node,string>;
  constructor(tableau: ExtensionTableOwner | null, arity: T['length']) { this.tableau = tableau; this.arity = arity;this.#tupleIndex=new TupleIndex(Array.from({length:arity},(_value,index)=>index),value=>'kind' in value?'predicate:'+predicateKey(value):'node:'+value.nodeID);this.#byArgument=Array.from({length:arity-1},()=>new Map()); }
  addTuple(tuple: T, dependencySet?: DependencySet | null, isCore = true): boolean {
    if (tuple.length !== this.arity) throw new TypeError('Extension tuple does not match its table arity');
    if (!this.isTupleActive(tuple)) return false;
    const owner = this.tableau;
    if (owner) {
      if (tuple[0] === THING && !owner.needsThingExtension) return false;
      if (tuple[0] === RDFS_LITERAL && !owner.needsRDFSLiteralExtension) return false;
    }
    const key = tupleKey(tuple), existing = this.entries.get(key);
    if (existing) {
      // Keep the original derivation: branch snapshots do not trail dependency mutations.
      if (isCore && !existing.isCore) { existing.isCore = true; owner?.assertionCoreSet?.(tuple); }
      return false;
    }
    const entry: ExtensionEntry<T> = {tuple,dependencySet:dependencySet ?? PERMANENT,isCore,key,index:this.order.length};
    this.entries.set(key,entry);this.order.push(entry);
    this.#tupleIndex.addTuple(tuple,entry.index);
    const predicate = predicateKey(tuple[0]);
    let list = this.byPredicate.get(predicate);
    if (!list) { list = []; this.byPredicate.set(predicate,list);this.#predicateOrder.set(predicate,this.#predicateOrder.size); }
    list.push(entry);this.#predicateRanks.push(this.#predicateOrder.get(predicate)!);this.afterDeltaNew = this.order.length;
    const [, ...nodes]=tuple;
    for(const [index,node]of nodes.entries()){
      const buckets=this.#byArgument[index]!;let bucket=buckets.get(node);
      if(bucket===undefined){bucket=[];buckets.set(node,bucket);}bucket.push(entry);
    }
    this.recordTupleMutation(nodes);
    owner?.tupleAdded?.(this,tuple,entry.dependencySet,isCore);
    return true;
  }
  containsTuple(tuple: T): boolean {
    const entry = this.entries.get(tupleKey(tuple));
    return entry !== undefined && this.isTupleActive(entry.tuple);
  }
  containsTupleRaw(tuple: T): boolean { return this.entries.has(tupleKey(tuple)); }
  /** Membership revision, independent of dependency/core changes and delta windows. */
  getNodeTupleRevision(node: Node): number { return this.#nodeTupleRevisions.get(node) ?? this.#emptyRevision; }
  private recordTupleMutation(nodes: readonly Node[]): void {
    const revision = ++this.#tupleRevision;
    for (const node of nodes) this.#nodeTupleRevisions.set(node, revision);
  }
  getDependencySet(tuple: T): DependencySet | null { return this.entries.get(tupleKey(tuple))?.dependencySet ?? null; }
  getEntry(tuple: T): ExtensionEntry<T> | null { return this.entries.get(tupleKey(tuple)) ?? null; }
  isCore(tuple: T): boolean { return this.entries.get(tupleKey(tuple))?.isCore ?? false; }
  getTuplesByPredicate(predicate: Predicate): ExtensionEntry<T>[] {
    return (this.byPredicate.get(predicateKey(predicate)) ?? []).filter(entry => this.isTupleActive(entry.tuple));
  }
  getAllEntries(): ExtensionEntry<T>[] { return this.order.filter(entry => this.isTupleActive(entry.tuple)); }
  retrieve(predicate: Predicate | null, argPattern: ArgumentPattern): ExtensionEntry<T>[] { return this.retrieveStored(predicate,argPattern); }
  retrieveStored(predicate: Predicate | null, argPattern: ArgumentPattern): ExtensionEntry<T>[] {
    const out: ExtensionEntry<T>[] = [];
    const candidates:ExtensionEntry<T>[]=[];
    let nodeCandidates:readonly ExtensionEntry<T>[]|undefined;
    for(const [index,node]of argPattern.entries())if(node!==null&&node!==undefined){
      const bucket=this.#byArgument[index]?.get(node);if(bucket===undefined)return [];
      if(nodeCandidates===undefined||bucket.length<nodeCandidates.length)nodeCandidates=bucket;
    }
    if(predicate!==null){
      const key=predicateKey(predicate),predicateCandidates=this.byPredicate.get(key);if(predicateCandidates===undefined)return [];
      if(nodeCandidates!==undefined&&nodeCandidates.length<predicateCandidates.length){
        const rank=this.#predicateOrder.get(key)!;
        for(const entry of nodeCandidates)if(this.#predicateRanks[entry.index]===rank)candidates.push(entry);
      }else{
        const bindings:(Predicate|Node)[]=[predicate];for(const argument of argPattern){if(argument===null||argument===undefined)break;bindings.push(argument);}
        for(const index of this.#tupleIndex.retrieve(bindings,bindings.map((_value,index)=>index))){const entry=this.order[index];if(entry===undefined)throw new Error('Tuple index references a removed extension');candidates.push(entry);}
        candidates.sort((left,right)=>left.index-right.index);
      }
    }
    // Wildcard scans historically group by predicate, then insertion order.
    // Keep that observable order even though the node index appends chronologically.
    const indexed=predicate!==null||nodeCandidates===undefined?undefined:[...nodeCandidates].sort((left,right)=>
      this.#predicateRanks[left.index]!-this.#predicateRanks[right.index]!||left.index-right.index);
    const lists=predicate===null?(indexed===undefined?[...this.byPredicate.values()]:[indexed]):[candidates];
    for (const list of lists) for (const entry of list) {
      if (!this.isTupleActive(entry.tuple)) continue;
      let matches = true;
      for (let index = 0; index < argPattern.length; index++) {
        const wanted = argPattern[index];
        if (wanted !== null && wanted !== undefined && entry.tuple[index+1] !== wanted) { matches = false; break; }
      }
      if (matches) out.push(entry);
    }
    return out;
  }
  retrieveView(view:ExtensionView,predicate:Predicate|null,argPattern:ArgumentPattern):ExtensionEntry<T>[] {return this.retrieveStoredView(view,predicate,argPattern);}
  retrieveStoredView(view:ExtensionView,predicate:Predicate|null,argPattern:ArgumentPattern):ExtensionEntry<T>[] {
    const lower=view==='DELTA_OLD'?this.afterExtensionOld:0;
    const upper=view==='TOTAL'?this.afterDeltaNew:view==='EXTENSION_OLD'?this.afterExtensionOld:this.afterExtensionThis;
    return this.retrieveStored(predicate,argPattern).filter(entry=>entry.index>=lower&&entry.index<upper);
  }
  isTupleActive(tuple: T): boolean {
    const [, ...nodes] = tuple;
    for (const node of nodes) if (node && !node.isActive()) return false;
    return true;
  }
  propagateDeltaNew(): boolean {
    const changed = this.afterExtensionThis !== this.afterDeltaNew;
    this.afterExtensionOld = this.afterExtensionThis;this.afterExtensionThis = this.afterDeltaNew;
    return changed;
  }
  hasDeltaNew(): boolean { return this.afterExtensionThis !== this.afterDeltaNew; }
  getStoredDeltaOldEntries():ExtensionEntry<T>[]{return this.order.slice(this.afterExtensionOld,this.afterExtensionThis);}
  getDeltaOldEntries(): ExtensionEntry<T>[] { return this.getStoredDeltaOldEntries(); }
  *iterateDeltaOldEntries(predicates?:Pick<ReadonlySet<Predicate>,'has'>):IterableIterator<ExtensionEntry<T>>{for(const entry of this.getStoredDeltaOldEntries())if(predicates===undefined||predicates.has(entry.tuple[0]))yield entry;}
  getStoredDeltaNewSnapshot():ExtensionEntry<T>[]{return this.order.slice(this.afterExtensionThis,this.afterDeltaNew);}
  getDeltaNewSnapshot(): ExtensionEntry<T>[] { return this.getStoredDeltaNewSnapshot(); }
  getDeltaOldSize(): number { return this.afterExtensionThis-this.afterExtensionOld; }
  private currentLevel(): number {
    const point = this.tableau?.getCurrentBranchingPoint();
    if (point === undefined) throw new TypeError('Extension checkpoint requires a current branching point');
    return point.level;
  }
  branchingPointPushed(): void {
    this.indicesByBranchingPoint[this.currentLevel()] = [this.afterExtensionOld,this.afterExtensionThis,this.afterDeltaNew];
  }
  backtrack(): ExtensionEntry<T>[] {
    const snapshot = this.indicesByBranchingPoint[this.currentLevel()];
    if (!snapshot) return [];
    const [oldIndex,thisIndex,newIndex] = snapshot, removed: ExtensionEntry<T>[] = [];
    while (this.order.length > newIndex) {
      const entry = this.order.pop();
      if (entry === undefined) throw new TypeError('Extension rollback exhausted its tuple order');
      this.#predicateRanks.pop();
      this.entries.delete(entry.key);
      this.#tupleIndex.removeTuple(entry.tuple);
      const [, ...nodes]=entry.tuple;
      for(const [position,node]of nodes.entries()){
        const buckets=this.#byArgument[position]!,bucket=buckets.get(node);
        if(bucket!==undefined){
          if(bucket.at(-1)===entry)bucket.pop();
          else {const index=bucket.lastIndexOf(entry);if(index>=0)bucket.splice(index,1);}
          if(bucket.length===0)buckets.delete(node);
        }
      }
      const list = this.byPredicate.get(predicateKey(entry.tuple[0]));
      // Global suffix rollback also visits each predicate bucket in reverse
      // append order. Its surviving prefix needs no membership search.
      if(list){
        if(list.at(-1)===entry)list.pop();
        else {const index=list.indexOf(entry);if(index>=0)list.splice(index,1);}
      }
      this.recordTupleMutation(nodes);
      this.tableau?.tupleRemoved?.(this,entry.tuple,entry);removed.push(entry);
    }
    this.afterExtensionOld = oldIndex;this.afterExtensionThis = thisIndex;this.afterDeltaNew = newIndex;
    return removed;
  }
  clear(): void {
    this.entries.clear();this.order.length = 0;this.byPredicate.clear();this.indicesByBranchingPoint.length = 0;
    this.#tupleIndex.clear();
    this.#predicateOrder.clear();this.#predicateRanks.length=0;for(const buckets of this.#byArgument)buckets.clear();
    this.#emptyRevision = ++this.#tupleRevision; this.#nodeTupleRevisions = new WeakMap();
    this.afterExtensionOld = 0;this.afterExtensionThis = 0;this.afterDeltaNew = 0;
  }
  get size(): number { return this.order.length; }
}
