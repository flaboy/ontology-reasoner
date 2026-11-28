import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
export interface Reasoner {
  isConsistent:()=>boolean; isSatisfiable:(expression:unknown)=>boolean;
  isEntailed:(axiom:unknown)=>boolean; hasType:(individual:unknown,concept:unknown,direct:boolean)=>boolean;
  classifyClasses:()=>unknown;dispose:()=>void;
}
const library=require('../../../src/index.js') as {
  E:Record<string,unknown>;
  createReasoner:(o:{getAxioms:()=>unknown[]},config:Record<string,string|boolean>)=>Reasoner;
};
export class AdapterNotSupportedError extends Error {}
export function factory(name:string,...args:unknown[]):unknown {
  const method=library.E[name];
  if(typeof method!=='function')throw new AdapterNotSupportedError('missing model factory '+name);
  return Reflect.apply(method,library.E,args) as unknown;
}
export const createModelReasoner=(model:{getAxioms:()=>unknown[]},configuration:Record<string,string|boolean>={throwInconsistentOntologyException:false})=>library.createReasoner(model,configuration);
