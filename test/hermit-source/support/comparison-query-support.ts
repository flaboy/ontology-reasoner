// HermiT SemanticOracle and ModuleStore; LGPL-3.0-or-later.
import {AssertionError} from 'node:assert';
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import type {LocalityKind,SemanticLocalityKind} from '../../../lib/modularity/Locality.mjs';
import {LocalityOntologyManager} from '../../../lib/modularity/Locality.mjs';
import {SemanticLocalityEvaluator} from '../../../lib/modularity/SemanticLocalityEvaluator.mjs';
import {axiomSignature,entityKey} from '../../../lib/modularity/Signature.mjs';
import type {ComparisonPrepared,ComparisonExtractorImpl,ComparisonDecompositionImpl,ComparisonDecomposed} from './comparison-implementations.ts';
export function stackOverflow(error:unknown):boolean{return error instanceof RangeError&&/call stack|stack overflow/i.test(error.message);}
export function runtimeException(error:unknown):error is Error{return error instanceof Error&&!(error instanceof AssertionError)&&!stackOverflow(error);}
export function axiomKeys(axioms:Iterable<InputAxiom>):Set<string>{return new Set([...axioms].map(E.structuralKey));}
export function axiomDifference(left:Iterable<InputAxiom>,right:Iterable<InputAxiom>):Set<InputAxiom>{const keys=axiomKeys(right);return new Set([...left].filter(axiom=>!keys.has(E.structuralKey(axiom))));}
export function sameAxioms(left:Iterable<InputAxiom>,right:Iterable<InputAxiom>):boolean{const a=axiomKeys(left),b=axiomKeys(right);return a.size===b.size&&[...a].every(key=>b.has(key));}
export interface OracleEvaluator {isLocalOrThrow(axiom:InputAxiom,signature:Iterable<NormalizationEntity>):boolean;dispose():void}
export interface ComparisonVerdict {violations:InputAxiom[];undecided:number}
export class ComparisonSemanticOracle {
  readonly #bottom:OracleEvaluator;readonly #top:OracleEvaluator;readonly #cache=new Map<string,boolean|null>();#closed=false;
  constructor(factory:(kind:SemanticLocalityKind)=>OracleEvaluator=(()=>{const manager=new LocalityOntologyManager();return kind=>new SemanticLocalityEvaluator(kind,manager);})()){
    this.#bottom=factory('BOTTOM');try{this.#top=factory('TOP');}catch(error){this.#bottom.dispose();throw error;}
  }
  isLocal(kind:SemanticLocalityKind,axiom:InputAxiom,signature:ReadonlySet<NormalizationEntity>):boolean|null {
    const key=JSON.stringify([kind,E.structuralKey(axiom),[...signature].map(entityKey).sort()]);const known=this.#cache.get(key);if(known!==undefined)return known;
    let result:boolean|null;try{result=(kind==='BOTTOM'?this.#bottom:this.#top).isLocalOrThrow(axiom,signature);}catch(error){if(!runtimeException(error))throw error;result=null;}this.#cache.set(key,result);return result;
  }
  check(base:ReadonlySet<InputAxiom>,module:ReadonlySet<InputAxiom>,seed:ReadonlySet<NormalizationEntity>,kind:SemanticLocalityKind):ComparisonVerdict {
    const signature=new Map([...seed].map(entity=>[entityKey(entity),entity]));for(const axiom of module)for(const entity of axiomSignature(axiom))signature.set(entityKey(entity),entity);
    const frozen=new Set(signature.values()),verdict:ComparisonVerdict={violations:[],undecided:0};for(const axiom of axiomDifference(base,module)){const local=this.isLocal(kind,axiom,frozen);if(local===null)verdict.undecided++;else if(!local)verdict.violations.push(axiom);}return verdict;
  }
  close():void{if(this.#closed)return;this.#closed=true;const errors:unknown[]=[];for(const evaluator of [this.#bottom,this.#top])try{evaluator.dispose();}catch(error){errors.push(error);}if(errors.length)throw new AggregateError(errors,'Comparison oracle cleanup failed');}
}
export class ComparisonModuleStore {
  readonly #prepared=new Map<string,ComparisonPrepared|Error>();readonly #modules=new Map<string,Set<InputAxiom>|Error>();#closed=false;
  prepared(impl:ComparisonExtractorImpl,name:string,base:ReadonlySet<InputAxiom>,kind:LocalityKind):ComparisonPrepared {
    const key=JSON.stringify([impl.name,name,kind]);let value=this.#prepared.get(key);if(value===undefined){try{value=impl.prepare(base,kind);}catch(error){if(!runtimeException(error))throw error;value=error;}this.#prepared.set(key,value);}if(value instanceof Error)throw value;return value;
  }
  module(impl:ComparisonExtractorImpl,name:string,base:ReadonlySet<InputAxiom>,kind:LocalityKind,signature:ReadonlySet<NormalizationEntity>):Set<InputAxiom>{
    const key=JSON.stringify([impl.name,name,kind,[...signature].map(entityKey).sort()]);let value=this.#modules.get(key);
    if(value===undefined){try{const actual=this.prepared(impl,name,base,kind).extract(signature);value=new Set(new Map([...actual].map(axiom=>[E.structuralKey(axiom),axiom])).values());}catch(error){if(runtimeException(error))value=error;else if(stackOverflow(error)){value=new Error('Source module extraction overflow',{cause:error});value.name='IllegalStateException';}else throw error;}this.#modules.set(key,value);}if(value instanceof Error)throw value;return value;
  }
  close():void{if(this.#closed)return;this.#closed=true;const errors:unknown[]=[];for(const value of this.#prepared.values())if(!(value instanceof Error))try{value.close();}catch(error){errors.push(error);}if(errors.length)throw new AggregateError(errors,'Comparison module store cleanup failed');}
}
export class ComparisonDecompositionStore {
  readonly #cache=new Map<string,ComparisonDecomposed|Error>();
  get(impl:ComparisonDecompositionImpl,name:string,base:ReadonlySet<InputAxiom>,kind:LocalityKind):ComparisonDecomposed{
    const key=JSON.stringify([impl.name,name,kind]);let value=this.#cache.get(key);
    if(value===undefined){try{value=impl.decompose(base,kind);}catch(error){if(runtimeException(error))value=error;else if(stackOverflow(error)){value=new Error('Source decomposition overflow',{cause:error});value.name='IllegalStateException';}else throw error;}this.#cache.set(key,value);}if(value instanceof Error)throw value;return value;
  }
}
export function decompositionKey(value:{atoms:Iterable<Set<InputAxiom>>;dependencies:ReadonlyMap<Set<InputAxiom>,ReadonlySet<Set<InputAxiom>>>;tautologies:ReadonlySet<InputAxiom>}):string {
  const key=(atom:ReadonlySet<InputAxiom>)=>JSON.stringify([...axiomKeys(atom)].sort()),atoms=[...new Set([...value.atoms].map(key))].sort(),deps=new Map<string,string[]>();
  for(const atom of value.atoms)deps.set(key(atom),[...new Set([...value.dependencies.get(atom)??[]].map(key))].sort());
  return JSON.stringify([atoms,[...deps].sort(([a],[b])=>a<b?-1:a>b?1:0),[...axiomKeys(value.tautologies)].sort()]);
}
