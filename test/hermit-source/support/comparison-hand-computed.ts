// HermiT hand-computed module/AD and beyond-calculus checks; LGPL-3.0-or-later.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {UnsupportedLocalityError} from '../../../lib/modularity/Locality.mjs';
import {SourceModuleCases} from './comparison-module-cases.ts';
import {sourceAdCases,sourceTautologyOntology,sourceBeyondModuleSpecs} from './comparison-ad-cases.ts';
import {ComparisonLocalityImplementations,comparisonExtractors,comparisonDecompositions} from './comparison-implementations.ts';
import type {ComparisonDecomposed} from './comparison-implementations.ts';
import {ComparisonModuleStore,ComparisonDecompositionStore,ComparisonSemanticOracle,axiomDifference,axiomKeys,decompositionKey,runtimeException} from './comparison-query-support.ts';
import {comparisonAsserted,comparisonStrict,evidenceOutcome,applyComparisonPolicy} from './comparison-protocol.ts';
import type {SourceComparisonMetadata,SourceComparisonEntry,ComparisonMetric,ComparisonEvidence} from './comparison-protocol.ts';
import type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
import {A,sig,render} from './comparison-vocabulary.ts';
import {comparisonScope} from './comparison-scope.ts';
import type {ComparisonNamedOntology} from './comparison-module-builder.ts';
export type HandComparisonTable='modules'|'decompositions'|'beyond-modules'|'beyond-tautologies';
export interface HandComparisonPlan {name:string;kind:LocalityKind;assertions:0;sourceComparison:SourceComparisonMetadata;implementationIndex:number;caseIndex:number}
const TYPES=['BOTTOM','TOP','STAR'] as const;
export function handComparisonPlan(table:HandComparisonTable):HandComparisonPlan[]{
 const rows:HandComparisonPlan[]=[];
 if(table==='modules'||table==='beyond-modules'){
  const cases=table==='modules'?SourceModuleCases.all():sourceBeyondModuleSpecs;
  for(const [implementationIndex,impl]of comparisonExtractors(true).entries())for(const [caseIndex,c]of cases.entries()){
   const kind=c.type,caseId='id'in c?c.id:'tautology-ontology:'+kind.toLowerCase()+':{A}';
   const sourceComparison:SourceComparisonMetadata={suite:table==='modules'?'modules-shared':'beyond-calculus',implementation:impl.name,caseId,category:table==='modules'?'expected-module':'beyond-calculus-module',reference:impl.reference,semantic:impl.semantic,expected:true,policy:table==='modules'?'reference':'soundness-only',check:table==='modules'?'module-expected':'beyond-module',localityKind:kind};
   rows.push({name:impl.name+'/'+(table==='modules'?caseId:kind.toLowerCase()+' {A}'),kind,assertions:0,sourceComparison,implementationIndex,caseIndex});
  }
 }else{
  const cases=table==='decompositions'?sourceAdCases():TYPES;
  for(const [implementationIndex,impl]of comparisonDecompositions().entries())for(const [caseIndex,c]of cases.entries()){
   const kind=typeof c==='string'?c:c.type,caseId=typeof c==='string'?'tautology-ontology:'+kind.toLowerCase():c.id();
   const sourceComparison:SourceComparisonMetadata={suite:table==='decompositions'?'decomposition-shared':'beyond-calculus',implementation:impl.name,caseId,category:table==='decompositions'?'expected-ad':'beyond-calculus-ad',reference:impl.reference,semantic:false,expected:true,policy:'reference',check:table==='decompositions'?'structural':'tautologies',localityKind:kind,...(table==='beyond-tautologies'?{trace:'nested-abort' as const}:{})};
   rows.push({name:impl.name+'/'+(table==='decompositions'?caseId:kind.toLowerCase()),kind,assertions:0,sourceComparison,implementationIndex,caseIndex});
  }
 }
 return rows;
}
export class ComparisonRecorder {
 readonly #meta:SourceComparisonMetadata;readonly #emit:(entry:SourceComparisonEntry)=>void;readonly #metrics:ComparisonMetric[]=[];
 constructor(meta:SourceComparisonMetadata,emit:(entry:SourceComparisonEntry)=>void){this.#meta=meta;this.#emit=emit;}
 metric(table:string,row:string,column:string,value:string|number):void{this.#metrics.push({table,row,column,value});}
 record(evidence:ComparisonEvidence,detail:string):void{
  const outcome=evidenceOutcome(evidence),entry:SourceComparisonEntry={...this.#meta,asserted:comparisonAsserted(this.#meta,outcome),strict:comparisonStrict(),outcome,detail,evidence,metrics:[...this.#metrics],...(evidence.kind==='exception'?{}:{actual:outcome==='PASS'})};this.#emit(entry);applyComparisonPolicy(entry);
 }
 failure(error:Error):never{this.record({kind:'exception',unsupported:error instanceof UnsupportedLocalityError,name:error.name},error.name+': '+render(error.message));throw new Error('A reported source failure must fail or abort');}
}
function show(ontology:ComparisonNamedOntology,value:ComparisonDecomposed):string{
 const atoms=value.atoms.map(atom=>{const deps=[...value.dependencies.get(atom)??[]].map(dependency=>ontology.labels(dependency)).sort().join(',');return ontology.labels(atom)+(deps===''?'':'>'+deps);}).sort();return 'atoms ['+atoms.join(', ')+'], tautologies '+ontology.labels(value.tautologies);
}
class HandScope {readonly oracle=new ComparisonSemanticOracle();readonly store=new ComparisonModuleStore();readonly decompositions=new ComparisonDecompositionStore();readonly localities=new ComparisonLocalityImplementations(true);close():void{try{this.store.close();}finally{try{this.localities.close();}finally{this.oracle.close();}}}}
class HandAdScope {readonly decompositions=new ComparisonDecompositionStore();close():void{}}
export function executeHandComparison(table:HandComparisonTable,index:number,emit:(entry:SourceComparisonEntry)=>void):void{
 const row=handComparisonPlan(table)[index];if(row===undefined)throw new RangeError('Unknown hand-computed comparison instance');const report=new ComparisonRecorder(row.sourceComparison,emit);
 if(table==='decompositions'){
  const c=sourceAdCases()[row.caseIndex],impl=comparisonDecompositions()[row.implementationIndex];if(c===undefined||impl===undefined)throw new Error('Missing AD source construction');
  let d:ComparisonDecomposed;try{d=comparisonScope('hand-ad',()=>new HandAdScope(),(value):value is HandAdScope=>value instanceof HandAdScope).decompositions.get(impl,c.ontology.name,c.ontology.base(),c.type);}catch(error){if(!runtimeException(error))throw error;return report.failure(error);}
  const matches=decompositionKey(d)===decompositionKey(c);report.record({kind:'structural',matches},matches?'':c.ontology.toString()+': expected '+decompositionKey(c)+' but was '+show(c.ontology,d));return;
 }
 const {oracle,store}=comparisonScope('hand-'+table,()=>new HandScope(),(value):value is HandScope=>value instanceof HandScope);
 {
  if(table==='beyond-tautologies'){
   const ontology=sourceTautologyOntology(),impl=comparisonDecompositions()[row.implementationIndex];if(impl===undefined)throw new Error('Missing beyond AD implementation');
   try{
    const d=impl.decompose(ontology.base(),row.kind);report.metric('Tautologies found by atomic decomposition',row.sourceComparison.caseId,impl.name,ontology.labels(d.tautologies));
    const keys=axiomKeys(d.tautologies),sound=!['t2','t4','t7'].some(label=>{const axiom=ontology.axioms.get(label);if(axiom===undefined)throw new Error('Missing non-tautological source label');return keys.has(E.structuralKey(axiom));});report.record({kind:'tautologies',sound},ontology.labels(d.tautologies));
   }catch(error){if(!runtimeException(error))throw error;report.metric('Tautologies found by atomic decomposition',row.sourceComparison.caseId,impl.name,'ERR');report.failure(error);}
   return;
  }
  const impl=comparisonExtractors(true)[row.implementationIndex];if(impl===undefined)throw new Error('Missing source extractor');
  if(table==='modules'){
   const c=SourceModuleCases.all()[row.caseIndex];if(c===undefined)throw new Error('Missing hand-computed module');
   let actual:Set<import('../../../lib/structural/normalization-model.mjs').InputAxiom>;
   try{actual=store.module(impl,c.ontology.name,c.ontology.base(),c.type,c.signature);}catch(error){if(!runtimeException(error))throw error;return report.failure(error);}
   const missing=axiomDifference(c.expected,actual),extra=axiomDifference(actual,c.expected);let detail=c.ontology.toString()+' expected '+c.ontology.labels(c.expected)+' but was '+c.ontology.labels(actual);
   const evidence:Extract<ComparisonEvidence,{kind:'module-expected'}>={kind:'module-expected',missing:missing.size,extra:extra.size,localityKind:c.type};
   if(missing.size>0&&extra.size===0&&c.type!=='STAR'){const verdict=oracle.check(c.ontology.base(),actual,c.signature,c.type);evidence.oracle={violations:verdict.violations.length,undecided:verdict.undecided};if(verdict.violations.length===0)detail='smaller than the calculus, but sound: '+detail;}
   report.record(evidence,detail);return;
  }
  const ontology=sourceTautologyOntology(),spec=sourceBeyondModuleSpecs[row.caseIndex];if(spec===undefined)throw new Error('Missing beyond module arguments');
  const seed=sig(A),calculus=ontology.select(spec.calculus),minimum=ontology.select(spec.minimum);let module:Set<import('../../../lib/structural/normalization-model.mjs').InputAxiom>;
  try{const prepared=impl.prepare(ontology.base(),spec.type);try{module=new Set(prepared.extract(seed));}finally{prepared.close();}}catch(error){if(!runtimeException(error))throw error;return report.failure(error);}
  const id=row.sourceComparison.caseId;report.metric('Module sizes on the tautology ontology',id,'calculus',ontology.labels(calculus));report.metric('Module sizes on the tautology ontology',id,'minimum',ontology.labels(minimum));report.metric('Module sizes on the tautology ontology',id,impl.name,ontology.labels(module));
  const evidence:Extract<ComparisonEvidence,{kind:'beyond-module'}>={kind:'beyond-module',missesMinimum:axiomDifference(minimum,module).size>0,outsideCalculus:axiomDifference(module,calculus).size>0,localityKind:spec.type};const problems:string[]=[];if(evidence.missesMinimum)problems.push('misses non-tautological axioms');
  if(spec.type!=='STAR'){const verdict=oracle.check(ontology.base(),module,seed,spec.type);evidence.oracle={violations:verdict.violations.length,undecided:verdict.undecided};if(verdict.violations.length>0)problems.push('not depleting');}
  if(problems.length===0&&evidence.outsideCalculus)problems.push('larger than the calculus module');report.record(evidence,ontology.labels(module)+(problems.length===0?'':' - '+problems.join(', ')));
 }
}
