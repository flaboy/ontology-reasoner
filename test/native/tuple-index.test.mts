import test from 'node:test';
import assert from 'node:assert/strict';
import {TupleIndex} from '../../lib/tableau/TupleIndex.mjs';

test('tuple index allocates maps only for proper prefixes rather than every tuple leaf',()=>{
 const OriginalMap=globalThis.Map;let allocations=0;
 class CountedMap<K,V> extends OriginalMap<K,V>{constructor(){super();allocations++;}}
 try{
  globalThis.Map=CountedMap;
  const index=new TupleIndex<number>([0,1],value=>value);
  for(let i=0;i<10000;i++)index.addTuple([7,i],i);
  const insertionMaps=allocations;
  assert.equal(insertionMaps,2,'Only the root and the shared first-component prefix need child maps');
  assert.equal(index.getTupleIndex([7,9999]),9999);
  assert.equal(index.addTuple([7,9999],10000),9999);
  assert.equal(index.removeTuple([7,9999]),9999);
  assert.equal(index.getTupleIndex([7,9999]),-1);
 }finally{globalThis.Map=OriginalMap;}
});
test('compact tuple index preserves buffer selection and traversal order after removal and prefix reuse',()=>{
 const index=new TupleIndex<string>([2,0,1],value=>value);
 const tuples=[['a','x','p'],['b','y','p'],['c','z','q']];
 for(const [i,tuple]of tuples.entries())index.addTuple(tuple,i);
 assert.deepEqual([...index.retrieve([],[])],[2,1,0]);
 assert.deepEqual([...index.retrieve(['ignored','p'],[1])],[1,0]);
 assert.deepEqual([...index.retrieve(['b','p'],[1,0])],[1]);
 assert.deepEqual([...index.retrieve(['y','b','p'],[2,1,0])],[1]);
 assert.equal(index.removeTuple(['b','y','p']),1);assert.equal(index.removeTuple(['a','x','p']),0);
 assert.deepEqual([...index.retrieve(['p'],[0])],[]);
 assert.equal(index.addTuple(['d','w','p'],3),3);assert.deepEqual([...index.retrieve([],[])],[3,2]);
 assert.equal(index.removeTuple(['absent','x','p']),-1);index.clear();assert.deepEqual([...index.retrieve([],[])],[]);
 assert.equal(index.addTuple(['a','x','p'],0),0);assert.equal(index.getTupleIndex(['a','x','p']),0);
});
test('compact tuple index preserves the empty sequence and validates malformed bindings',()=>{
 const empty=new TupleIndex<number>([],value=>value);
 assert.equal(empty.getTupleIndex([]),-1);assert.equal(empty.addTuple([],0),0);assert.equal(empty.addTuple([9],4),0);
 assert.deepEqual([...empty.retrieve([],[])],[0]);assert.equal(empty.removeTuple([]),0);assert.equal(empty.removeTuple([]),-1);
 empty.clear();assert.equal(empty.addTuple([],8),8);
 assert.throws(()=>new TupleIndex<number>([0,0],value=>value),RangeError);
 const index=new TupleIndex<number>([1,0],value=>value);
 assert.throws(()=>index.addTuple([1],0),RangeError);assert.throws(()=>index.addTuple([1,2],-1),RangeError);
 index.addTuple([1,2],0);assert.throws(()=>[...index.retrieve([1,2,3],[0,1,2])],RangeError);
 assert.throws(()=>[...index.retrieve([],[0])],RangeError);
});
