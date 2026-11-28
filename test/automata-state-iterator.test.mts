import test from 'node:test';
import assert from 'node:assert/strict';
import {SourceAutomataSet,SourceConcurrentModificationError} from './hermit-source/support/automata-source.ts';

test('source state iteration reads one live collection per step instead of rebuilding it for every member',()=>{
 const values=new Set(Array.from({length:100},(_,index)=>index));let reads=0;
 const states=new SourceAutomataSet(()=>{reads++;return new Set(values);},value=>{values.add(value);},value=>values.delete(value));
 const iterator=states.iterator(),actual:number[]=[];while(iterator.hasNext())actual.push(iterator.next());
 assert.deepEqual(actual,[...values]);assert(reads<=101,'Live membership validation must not reconstruct a projection once per member');
});
test('source state iteration still rejects a same-size membership change between steps',()=>{
 const states=SourceAutomataSet.owned([1,2,3]),iterator=states.iterator();assert.equal(iterator.next(),1);
 states.remove(2);states.add(4);assert.throws(()=>iterator.next(),SourceConcurrentModificationError);
});
