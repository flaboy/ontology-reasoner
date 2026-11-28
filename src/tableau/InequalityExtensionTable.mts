import {ExtensionTable,tupleKey} from './ExtensionTable.mjs';
import type {TernaryTuple,ExtensionEntry,ExtensionTableOwner,ArgumentPattern,ExtensionView} from './ExtensionTable.mjs';
import {INEQUALITY} from '../model/DLPredicate.mjs';
import type {Predicate} from '../model/DLPredicate.mjs';
import type {DependencySet} from './DependencySet.mjs';
import {InequalityGroups} from './InequalityGroups.mjs';

/** Physical rows retain ordinary indices; virtual inequality rows have index
 * -1 and are filtered by the provider's own checkpointed delta windows. */
export class InequalityExtensionTable extends ExtensionTable<TernaryTuple>{
 readonly groups=new InequalityGroups();
 constructor(owner:ExtensionTableOwner){super(owner,3);}
 override addTuple(tuple:TernaryTuple,dependency?:DependencySet|null,isCore=true):boolean {
  if(tuple[0]===INEQUALITY&&this.groups.pair(tuple[1],tuple[2],true)!==null)return false;
  return super.addTuple(tuple,dependency,isCore);
 }
 override containsTuple(tuple:TernaryTuple):boolean{return super.containsTuple(tuple)||tuple[0]===INEQUALITY&&this.groups.pair(tuple[1],tuple[2],true)!==null;}
 override containsTupleRaw(tuple:TernaryTuple):boolean{return super.containsTupleRaw(tuple)||tuple[0]===INEQUALITY&&this.groups.pair(tuple[1],tuple[2])!==null;}
 override getDependencySet(tuple:TernaryTuple):DependencySet|null{return super.getDependencySet(tuple)??(tuple[0]===INEQUALITY?this.groups.pair(tuple[1],tuple[2])?.dependency??null:null);}
 override getEntry(tuple:TernaryTuple):ExtensionEntry<TernaryTuple>|null {const entry=super.getEntry(tuple);if(entry!==null)return entry;const pair=tuple[0]===INEQUALITY?this.groups.pair(tuple[1],tuple[2]):null;return pair===null?null:{tuple,key:tupleKey(tuple),dependencySet:pair.dependency,isCore:true,index:-1};}
 override isCore(tuple:TernaryTuple):boolean{return super.isCore(tuple)||tuple[0]===INEQUALITY&&this.groups.pair(tuple[1],tuple[2])!==null;}
 private *virtual(pattern:ArgumentPattern=[],view:ExtensionView|'DELTA_NEW'='TOTAL'):IterableIterator<ExtensionEntry<TernaryTuple>> {
  for(const entry of this.groups.iterate(pattern,view))if(!super.containsTupleRaw(entry.tuple))yield entry;
 }
 override retrieve(predicate:Predicate|null,pattern:ArgumentPattern):ExtensionEntry<TernaryTuple>[] {const rows=super.retrieveStored(predicate,pattern);return predicate!==null&&predicate!==INEQUALITY?rows:[...rows,...this.virtual(pattern)];}
 override retrieveView(view:ExtensionView,predicate:Predicate|null,pattern:ArgumentPattern):ExtensionEntry<TernaryTuple>[] {const rows=super.retrieveStoredView(view,predicate,pattern);return predicate!==null&&predicate!==INEQUALITY?rows:[...rows,...this.virtual(pattern,view)];}
 override getAllEntries():ExtensionEntry<TernaryTuple>[]{return [...super.getAllEntries(),...this.virtual()];}
 override getTuplesByPredicate(predicate:Predicate):ExtensionEntry<TernaryTuple>[]{return this.retrieve(predicate,[]);}
 override getDeltaOldEntries():ExtensionEntry<TernaryTuple>[]{return [...this.iterateDeltaOldEntries()];}
 override *iterateDeltaOldEntries(predicates?:Pick<ReadonlySet<Predicate>,'has'>):IterableIterator<ExtensionEntry<TernaryTuple>> {
  yield* super.iterateDeltaOldEntries(predicates);if(predicates===undefined||predicates.has(INEQUALITY))yield* this.virtual([],'DELTA_OLD');
 }
 override getDeltaOldSize():number {let count=0;for(const _entry of this.iterateDeltaOldEntries())count++;return count;}
 override getDeltaNewSnapshot():ExtensionEntry<TernaryTuple>[]{return [...super.getStoredDeltaNewSnapshot(),...this.virtual([],'DELTA_NEW')];}
 override propagateDeltaNew():boolean{const ordinary=super.propagateDeltaNew(),compact=this.groups.propagate();return ordinary||compact;}
 override hasDeltaNew():boolean{return super.hasDeltaNew()||this.groups.hasDelta();}
 private level():number {const point=this.tableau?.getCurrentBranchingPoint();if(point===undefined)throw new TypeError('Compact checkpoint requires a branching point');return point.level;}
 override branchingPointPushed():void{super.branchingPointPushed();this.groups.checkpoint(this.level());}
 override backtrack():ExtensionEntry<TernaryTuple>[]{this.groups.backtrack(this.level());return super.backtrack();}
 override clear():void{this.groups.clear();super.clear();}
}
