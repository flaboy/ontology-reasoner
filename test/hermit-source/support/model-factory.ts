import { createRequire } from 'node:module';
import type {Atom} from '../../../lib/model/Atom.mjs';
import type {ModelTerm} from '../../../lib/model/Term.mjs';
import type {ResultNode,ResultNodeSet} from './query-results.ts';
const require=createRequire(import.meta.url);
export interface Reasoner {
  answerQuery:(queryAtoms:Atom[],answerTerms:ModelTerm[])=>ModelTerm[][];
  isConsistent:()=>boolean; isSatisfiable:(expression:unknown)=>boolean;
  isEntailed:(axiom:unknown)=>boolean; hasType:(individual:unknown,concept:unknown,direct:boolean)=>boolean;
  classifyClasses:()=>unknown;dispose:()=>void;
  getSuperObjectProperties:(property:unknown,direct:boolean)=>ResultNodeSet;
  getSubObjectProperties:(property:unknown,direct:boolean)=>ResultNodeSet;
  getEquivalentObjectProperties:(property:unknown)=>ResultNode;
  getSuperDataProperties:(property:unknown,direct:boolean)=>ResultNodeSet;
  getSubDataProperties:(property:unknown,direct:boolean)=>ResultNodeSet;
  getEquivalentDataProperties:(property:unknown)=>ResultNode;
  getInstances:(expression:unknown,direct:boolean)=>ResultNodeSet;
  getSuperClasses:(expression:unknown,direct:boolean)=>ResultNodeSet;
  getSubClasses:(expression:unknown,direct:boolean)=>ResultNodeSet;
  getDisjointClasses:(expression:unknown)=>ResultNodeSet;
  getTypes:(individual:unknown,direct:boolean)=>ResultNodeSet;
  getDifferentIndividuals:(individual:unknown)=>ResultNodeSet;
  getObjectPropertyValues:(individual:unknown,property:unknown)=>ResultNodeSet;
  getEquivalentClasses:(expression:unknown)=>ResultNode;
  getInverseObjectProperties:(property:unknown)=>ResultNode;
  getSameIndividuals:(individual:unknown)=>ResultNodeSet;
  getUnsatisfiableClasses:()=>ResultNode;
  applyChange:(change:{axiom:unknown;isAdd:boolean})=>unknown;
  flush:()=>void;canProcessPendingChangesIncrementally:()=>boolean;
  precomputeInferences:(...types:string[])=>void;
  hasObjectPropertyRelationship:(subject:unknown,property:unknown,object:unknown)=>boolean;
}
const library=require('../../../src/index.js') as {
  E:Record<string,unknown>;
  INFERENCE_TYPE:Readonly<Record<string,string>>;
  createReasoner:(o:{getAxioms:()=>unknown[]},config:Record<string,string|boolean>)=>Reasoner;
};
export class AdapterNotSupportedError extends Error {}
export class EngineContractMismatchError extends Error {}
export class EngineRuntimeError extends Error {
  constructor(error:unknown){super(error instanceof Error?error.message:String(error),{cause:error});this.name='EngineRuntimeError';}
}
export const InferenceType=library.INFERENCE_TYPE;
export function factory(name:string,...args:unknown[]):unknown {
  const method=library.E[name];
  if(typeof method!=='function')throw new AdapterNotSupportedError('missing model factory '+name);
  return Reflect.apply(method,library.E,args) as unknown;
}
export function createModelReasoner(model:{getAxioms:()=>unknown[]},configuration:Record<string,string|boolean>={throwInconsistentOntologyException:false}):Reasoner {
  const guarded=new Proxy(model,{get(target,key){
    const value:unknown=Reflect.get(target,key,target);
    if(typeof value!=='function'||!['getAxioms','getOntologyID'].includes(String(key)))return value;
    return (...args:unknown[])=>{
      try{return Reflect.apply(value,target,args) as unknown;}
      catch(error){throw new AdapterNotSupportedError('fixture model callback '+String(key)+' failed',{cause:error});}
    };
  }});
  try{return library.createReasoner(guarded,configuration);}catch(error){
    if(error instanceof AdapterNotSupportedError||error instanceof EngineContractMismatchError)throw error;
    throw new EngineRuntimeError(error);
  }
}
