// Source-equivalent result conversion from AbstractReasonerTest. No inference here.
import assert from 'node:assert/strict';
import {isDeepStrictEqual} from 'node:util';
import {factory,AdapterNotSupportedError} from './model-factory.ts';
export interface PropertyNode {getEntities:()=>Set<unknown>}
export interface PropertyNodeSet {getNodes:()=>Set<PropertyNode>}
const NS='file:/c/test.owl#';
export const sourceIRI=(value:string)=>value.includes('#')?value:NS+value;
export const EQ=(...values:string[])=>new Set(values.map(sourceIRI));
export const EQInv=(...values:string[])=>new Set(values.map(value=>'InverseOf('+sourceIRI(value)+')'));
export const IRIs=(...values:string[])=>values.map(sourceIRI);
export function sourceStringVarargs(values:(string|string[])[]):string[]{
  if(values.length===1&&Array.isArray(values[0]))return values[0];
  if(values.some(Array.isArray))throw new AdapterNotSupportedError('mixed string and array varargs are invalid in Java');
  return values as string[];
}
export function propertyNodeStrings(node:PropertyNode,objects:boolean):Set<string>{
  const result=new Set<string>();
  for(const value of node.getEntities()){
    const inverse=objects&&factory('isObjectInverseOf',value)===true;
    const iri=factory('iriString',inverse?factory('namedPropertyOf',value):value);
    if(typeof iri!=='string')throw new AdapterNotSupportedError('property result has no IRI');
    result.add(inverse?'InverseOf('+iri+')':iri);
  }
  return result;
}
export function propertyNodeSetStrings(nodes:PropertyNodeSet,objects:boolean):Set<Set<string>>{
  const result=new Set<Set<string>>();
  for(const node of nodes.getNodes()){
    const strings=propertyNodeStrings(node,objects);
    // Java HashSet<Set<String>> uses set equality, not object identity.
    if(![...result].some(value=>isDeepStrictEqual(value,strings)))result.add(strings);
  }
  return result;
}
export function assertSourceContainsAll<T>(actual:Set<T>,...control:T[]):void{
  // Preserve the source helper's size check and each membership assertion,
  // including its behavior if the expected varargs contain a duplicate.
  assert.equal(actual.size,control.length);
  for(const expected of control)assert([...actual].some(value=>isDeepStrictEqual(value,expected)), 'expected member missing');
}
