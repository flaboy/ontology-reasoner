import assert from 'node:assert/strict';
import {TupleIndex} from '../../../lib/tableau/TupleIndex.mjs';
import {TupleTable} from '../../../lib/tableau/TupleTable.mjs';
import {TupleTableFullIndex} from '../../../lib/tableau/TupleTableFullIndex.mjs';
export const sourceStringRows=(length:number,width=0):string[][]=>Array.from({length},()=>Array<string>(width).fill(''));
export function sourceRowAt(rows:readonly string[][],index:number):string[]{const row=rows[index];if(row===undefined)throw new RangeError('Missing source tuple row');return row;}
function strings(values:readonly (string|readonly string[])[]):string[]{return values.flatMap(value=>typeof value==='string'?[value]:[...value]);}
export function sourceTupleFixture(classId:string,record:()=>void){
  const m_tupleTable=new TupleTable<string>(2),m_index=new TupleTableFullIndex(m_tupleTable,2),m_tupleIndex=new TupleIndex<string>([0,1,2],value=>value);
  const S=(...values:string[])=>values,I=(...values:number[])=>values,T=(...values:string[])=>values;
  const add=(...values:(string|readonly string[])[]):number=>{const tuple=strings(values),potential=m_tupleTable.getFirstFreeTupleIndex(),actual=m_index.addTuple(tuple,potential);if(actual===potential)m_tupleTable.addTuple(tuple);return actual;};
  const assertAdd=(index:number,...values:(string|readonly string[])[]):void=>{record();assert.equal(add(...values),index);};
  const addTuple=(index:number,values:readonly string[]):void=>{m_tupleIndex.addTuple(values,index);};
  const removeTuple=(values:readonly string[])=>m_tupleIndex.removeTuple(values);
  const assertRetrieval=(selection:readonly string[],expected:readonly number[]):void=>{
    record();const actual=[...m_tupleIndex.retrieve(selection,selection.map((_value,index)=>index))];
    // The Java helper consumes each expected occurrence once and rejects both
    // unexpected and missing tuples. Sorting retains duplicate multiplicity.
    assert.deepEqual(actual.sort((left,right)=>left-right),[...expected].sort((left,right)=>left-right));
  };
  if(!['org.semanticweb.HermiT.tableau.TupleIndexTest','org.semanticweb.HermiT.tableau.TupleTableFullIndexTest'].includes(classId))throw new TypeError('Unknown tuple fixture');
  return {m_tupleTable,m_index,m_tupleIndex,S,I,T,add,assertAdd,addTuple,removeTuple,assertRetrieval};
}
