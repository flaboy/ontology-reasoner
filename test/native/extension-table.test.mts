import test from 'node:test';
import assert from 'node:assert/strict';
import {ExtensionTable, tupleKey, predicateKey} from '../../lib/tableau/ExtensionTable.mjs';
import type {BinaryTuple, TernaryTuple, ExtensionTableOwner, ExtensionEntry, GroundTuple} from '../../lib/tableau/ExtensionTable.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';

const a=P.internAtomicConcept('urn:table:A'),b=P.internAtomicConcept('urn:table:B'),c=P.internAtomicConcept('urn:table:C');
function fixture() {
  let level=0;const events:string[]=[];
  const owner:ExtensionTableOwner={needsThingExtension:false,needsRDFSLiteralExtension:false,getCurrentBranchingPoint:() => ({level}),tupleAdded:(_table,tuple) => {events.push('add:'+tupleKey(tuple));},tupleRemoved:(_table,tuple) => {events.push('remove:'+tupleKey(tuple));},assertionCoreSet:tuple => {events.push('core:'+tupleKey(tuple));}};
  return {owner,events,setLevel:(value:number) => {level=value;}};
}
test('typed extension entries retain original dependency derivations and widen only the core flag', async () => {
  const [plain,legacy]=await Promise.all([import('@flaboy/ontology-reasoner/src/tableau/ExtensionTable'),import('@flaboy/ontology-reasoner/src/tableau/ExtensionTable.js')]);
  assert.equal(plain.ExtensionTable,ExtensionTable);assert.equal(legacy.tupleKey,tupleKey);
  const {owner,events}=fixture(),table=new ExtensionTable<BinaryTuple>(owner,2),node=new Node(1,NODE_TYPE.NAMED_NODE),tuple:BinaryTuple=[a,node],original=getDependencySet([1]);
  assert.equal(table.addTuple(tuple,original,false),true);assert.equal(table.addTuple([a,node],getDependencySet([2]),true),false);
  assert.equal(table.getDependencySet(tuple),original);assert.equal(table.isCore(tuple),true);assert.equal(table.size,1);assert.equal(events.length,2);
  assert.equal(table.getEntry(tuple)?.tuple,tuple);assert.equal(predicateKey(a),predicateKey(P.internAtomicConcept(a.iri)));
  assert.throws(() => Reflect.apply(table.addTuple,table,[[a,node,node],PERMANENT]),TypeError);
});
test('typed extension retrieval distinguishes role direction, wildcards and node activity', () => {
  const table=new ExtensionTable<TernaryTuple>(null,3),r=P.internAtomicRole('urn:table:r'),first=new Node(1,NODE_TYPE.TREE_NODE),second=new Node(2,NODE_TYPE.TREE_NODE);
  table.addTuple([r,first,second],PERMANENT);table.addTuple([r,second,first],PERMANENT);
  assert.equal(table.retrieve(r,[first,null]).length,1);assert.equal(table.retrieve(null,[null,first]).length,1);assert.equal(table.getAllEntries().length,2);
  second.pruned=true;assert.equal(table.getAllEntries().length,0);assert.equal(table.containsTupleRaw([r,first,second]),true);second.pruned=false;assert.equal(table.getAllEntries().length,2);
});
test('bound-node retrieval avoids inspecting unrelated tuple activity',()=>{
 class ObservedNode extends Node {reads=0;override isActive():boolean{this.reads++;return super.isActive();}}
 const table=new ExtensionTable<TernaryTuple>(null,3),r=P.internAtomicRole('urn:table:indexed'),nodes=Array.from({length:502},(_,index)=>new ObservedNode(index+1,NODE_TYPE.TREE_NODE)),target=nodes[501]!;
 for(let index=0;index<500;index++)table.addTuple([r,nodes[index]!,nodes[index+1]!],PERMANENT);
 table.addTuple([r,nodes[0]!,target],PERMANENT);
 for(const predicate of [null,r]){
  for(const node of nodes)node.reads=0;assert.equal(table.retrieve(predicate,[null,target]).length,1);
  assert(nodes.reduce((sum,node)=>sum+node.reads,0)<=2,'A node-bound lookup must not scan activity of unrelated facts');
 }
});
test('node-bound retrieval preserves predicate grouping through rollback, pruning and reuse',()=>{
 const {owner}=fixture(),table=new ExtensionTable<TernaryTuple>(owner,3),r=P.internAtomicRole('urn:table:r-index'),s=P.internAtomicRole('urn:table:s-index'),first=new Node(1,NODE_TYPE.TREE_NODE),second=new Node(2,NODE_TYPE.TREE_NODE),target=new Node(3,NODE_TYPE.TREE_NODE);
 table.addTuple([r,first,target],PERMANENT);table.addTuple([s,first,target],PERMANENT);table.addTuple([r,second,target],PERMANENT);
 assert.deepEqual(table.retrieve(null,[null,target]).map(entry=>entry.tuple),[[r,first,target],[r,second,target],[s,first,target]]);
 table.propagateDeltaNew();table.branchingPointPushed();table.addTuple([s,second,target],getDependencySet([0]));
 table.backtrack();assert.equal(table.retrieve(null,[second,target]).length,1);
 target.pruned=true;assert.equal(table.retrieve(null,[null,target]).length,0);target.pruned=false;
 table.clear();assert.equal(table.retrieve(null,[null,target]).length,0);table.addTuple([s,second,target],PERMANENT);
 assert.deepEqual(table.retrieve(null,[second,target]).map(entry=>entry.tuple),[[s,second,target]]);
});
test('typed extension delta windows rotate without re-propagating duplicate facts', () => {
  const table=new ExtensionTable<BinaryTuple>(null,2),node=new Node(1,NODE_TYPE.NAMED_NODE);
  table.addTuple([a,node],PERMANENT);assert.equal(table.getDeltaOldSize(),0);assert.equal(table.getDeltaNewSnapshot().length,1);
  assert.equal(table.propagateDeltaNew(),true);assert.equal(table.getDeltaOldEntries().length,1);table.addTuple([a,node],getDependencySet([1]));assert.equal(table.hasDeltaNew(),false);
  table.addTuple([b,node],PERMANENT);assert.equal(table.propagateDeltaNew(),true);assert.deepEqual(table.getDeltaOldEntries().map(entry => entry.tuple[0]),[b]);assert.equal(table.propagateDeltaNew(),false);
});
test('typed extension backtracking uses absolute branching levels and emits removal callbacks', () => {
  const {owner,events,setLevel}=fixture(),table=new ExtensionTable<BinaryTuple>(owner,2),node=new Node(1,NODE_TYPE.TREE_NODE);
  table.addTuple([a,node],PERMANENT);table.propagateDeltaNew();table.branchingPointPushed();table.addTuple([b,node],getDependencySet([0]));setLevel(2);table.branchingPointPushed();table.addTuple([c,node],getDependencySet([2]));
  setLevel(0);const removed=table.backtrack();assert.deepEqual(removed.map(entry => entry.tuple[0]),[c,b]);assert.equal(table.size,1);assert.equal(table.containsTuple([a,node]),true);assert.equal(table.hasDeltaNew(),false);assert.equal(events.filter(value => value.startsWith('remove:')).length,2);
  setLevel(1);assert.deepEqual(table.backtrack(),[]);
});
test('typed extension builtin omission is controlled by the actual tableau demand flags', () => {
  const {owner}=fixture(),table=new ExtensionTable<BinaryTuple>(owner,2),abstract=new Node(1,NODE_TYPE.NAMED_NODE),concrete=new Node(2,NODE_TYPE.CONCRETE_NODE);
  assert.equal(table.addTuple([P.THING,abstract],PERMANENT),false);assert.equal(table.addTuple([P.RDFS_LITERAL,concrete],PERMANENT),false);
  owner.needsThingExtension=true;owner.needsRDFSLiteralExtension=true;assert.equal(table.addTuple([P.THING,abstract],PERMANENT),true);assert.equal(table.addTuple([P.RDFS_LITERAL,concrete],PERMANENT),true);
  table.clear();assert.equal(table.size,0);assert.equal(table.getAllEntries().length,0);assert.equal(table.indicesByBranchingPoint.length,0);
});
test('typed extension callbacks carry real entries and preserve reentrant additions', () => {
  const node=new Node(1,NODE_TYPE.NAMED_NODE),removed:ExtensionEntry<GroundTuple>[]=[];
  let table:ExtensionTable<BinaryTuple>;
  const owner:ExtensionTableOwner={needsThingExtension:true,needsRDFSLiteralExtension:true,getCurrentBranchingPoint:() => ({level:0}),tupleAdded:(_table,tuple) => {if(tuple[0] === a)table.addTuple([b,node],PERMANENT);},tupleRemoved:(_table,_tuple,entry) => {removed.push(entry);}};
  table=new ExtensionTable<BinaryTuple>(owner,2);table.branchingPointPushed();table.addTuple([a,node],PERMANENT);assert.equal(table.size,2);table.backtrack();assert.equal(removed.length,2);assert.equal(table.size,0);
});
