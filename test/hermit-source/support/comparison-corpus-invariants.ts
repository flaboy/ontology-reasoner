// HermiT comparison corpus invariants; LGPL-3.0-or-later.
// Plans construct source inputs only. Query execution remains in the instance body.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {axiomSignature,entityKey} from '../../../lib/modularity/Signature.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
import {comparisonCorpora} from './comparison-corpora.ts';
import type {ComparisonCorpus} from './comparison-corpora.ts';
import {comparisonExtractors,comparisonDecompositions} from './comparison-implementations.ts';
import type {ComparisonExtractorImpl,ComparisonDecompositionImpl,ComparisonDecomposed} from './comparison-implementations.ts';
import {ComparisonModuleStore,ComparisonDecompositionStore,ComparisonSemanticOracle,axiomDifference,axiomKeys,sameAxioms,runtimeException} from './comparison-query-support.ts';
import {ComparisonRecorder} from './comparison-hand-computed.ts';
import type {SourceComparisonMetadata,SourceComparisonEntry} from './comparison-protocol.ts';
import {render} from './comparison-vocabulary.ts';
import {comparisonScope} from './comparison-scope.ts';
export type CorpusComparisonTable='modules'|'decompositions';
export interface CorpusComparisonPlan {
 name:string;kind:LocalityKind;assertions:0;sourceComparison:SourceComparisonMetadata;
 implementationIndex:number;corpusIndex:number;seedIndex:number;
}
const TYPES=['BOTTOM','TOP','STAR'] as const;
const SEMANTIC_LIMIT=200;
export function corpusComparisonPlan(table:CorpusComparisonTable):CorpusComparisonPlan[]{
 const rows:CorpusComparisonPlan[]=[],corpora=comparisonCorpora();
 const implementations=table==='modules'?comparisonExtractors(true):comparisonDecompositions();
 for(const [implementationIndex,impl]of implementations.entries())for(const [corpusIndex,corpus]of corpora.entries()){
  const semantic='semantic'in impl&&impl.semantic;
  if(table==='modules'&&semantic&&corpus.logicalAxioms.size>SEMANTIC_LIMIT)continue;
  for(const kind of TYPES){
   const add=(category:string,seedIndex:number,caseId:string):void=>{
    const sourceComparison:SourceComparisonMetadata={suite:table==='modules'?'modules-shared':'decomposition-shared',implementation:impl.name,caseId,category,reference:impl.reference,semantic,policy:'reference',expected:true,check:category==='depleting'?'depleting':'structural',localityKind:kind};
    rows.push({name:impl.name+'/'+caseId+' '+category,kind,assertions:0,sourceComparison,implementationIndex,corpusIndex,seedIndex});
   };
   const id=corpus.name+':'+kind.toLowerCase();
   if(table==='modules'){
    for(const [seedIndex,[key]]of [...corpus.signatures].entries())for(const category of ['subset','idempotent',kind==='STAR'?'star-nesting':'depleting'])add(category,seedIndex,id+':'+key);
    add('monotone',-1,id);
   }else for(const category of ['partition','principal-ideal','tautologies','order'])add(category,-1,id);
  }
 }
 return rows;
}
function containsEntities(large:ReadonlySet<NormalizationEntity>,small:ReadonlySet<NormalizationEntity>):boolean{const keys=new Set([...large].map(entityKey));return [...small].every(entity=>keys.has(entityKey(entity)));}
function moduleOrRecord(store:ComparisonModuleStore,report:ComparisonRecorder,impl:ComparisonExtractorImpl,corpus:ComparisonCorpus,kind:LocalityKind,seed:ReadonlySet<NormalizationEntity>,id:string):Set<InputAxiom>{
 try{const module=store.module(impl,corpus.name,corpus.logicalAxioms,kind,seed);report.metric('Module sizes',id,impl.name,module.size);return module;}
 catch(error){if(!runtimeException(error))throw error;report.metric('Module sizes',id,impl.name,'ERR');return report.failure(error);}
}
function structural(report:ComparisonRecorder,matches:boolean,detail:string):void{report.record({kind:'structural',matches},matches?'':detail);}
class ModuleScope {readonly store=new ComparisonModuleStore();readonly oracle=new ComparisonSemanticOracle();close():void{try{this.store.close();}finally{this.oracle.close();}}}
class DecompositionScope {readonly store=new ComparisonDecompositionStore();readonly ideals=new Map<string,IdealCheck>();close():void{this.ideals.clear();}}
function executeModule(row:CorpusComparisonPlan,corpus:ComparisonCorpus,report:ComparisonRecorder):void{
 const impl=comparisonExtractors(true)[row.implementationIndex];if(impl===undefined)throw new Error('Missing source module implementation');
 const {store,oracle}=comparisonScope('shared-module-corpus',()=>new ModuleScope(),(value):value is ModuleScope=>value instanceof ModuleScope),category=row.sourceComparison.category,id=row.sourceComparison.caseId;
 {
  if(category==='monotone'){
   const seeds=[...corpus.signatures],violations:string[]=[];
   for(const small of seeds)for(const large of seeds){
    if(small===large||!containsEntities(large[1],small[1]))continue;
    let m1:Set<InputAxiom>,m2:Set<InputAxiom>;
    try{m1=store.module(impl,corpus.name,corpus.logicalAxioms,row.kind,small[1]);m2=store.module(impl,corpus.name,corpus.logicalAxioms,row.kind,large[1]);}
    catch(error){if(!runtimeException(error))throw error;return report.failure(error);}
    if(axiomDifference(m1,m2).size!==0)violations.push(small[0]+' gives '+m1.size+' axioms, '+large[0]+' only '+m2.size);
   }
   structural(report,violations.length===0,violations.join('; '));return;
  }
  const seed=[...corpus.signatures.values()][row.seedIndex];if(seed===undefined)throw new Error('Missing corpus seed');
  const module=moduleOrRecord(store,report,impl,corpus,row.kind,seed,id);
  if(category==='subset'){const foreign=axiomDifference(module,corpus.logicalAxioms);structural(report,foreign.size===0,'axioms not in the base: '+[...foreign].map(render).join(', '));return;}
  if(category==='idempotent'){
   let again:ReadonlySet<InputAxiom>;
   try{const prepared=impl.prepare(module,row.kind);try{again=prepared.extract(seed);}finally{prepared.close();}}
   catch(error){if(!runtimeException(error))throw error;return report.failure(error);}
   structural(report,sameAxioms(again,module),'module has '+module.size+' axioms, re-extraction has '+again.size);return;
  }
  if(category==='depleting'){
   if(row.kind==='STAR')throw new Error('STAR cannot have a depleting source check');
   const verdict=oracle.check(corpus.logicalAxioms,module,seed,row.kind);
   report.metric('Oracle coverage',id,impl.name,verdict.undecided===0?'all decided':verdict.undecided+' undecided');
   report.record({kind:'depleting',oracle:{violations:verdict.violations.length,undecided:verdict.undecided}},verdict.violations.length===0?'':verdict.violations.length+' axioms left out that are semantically NOT local, e.g. '+verdict.violations.slice(0,3).map(render).join(', '));return;
  }
  if(category!=='star-nesting')throw new Error('Unknown source module category');
  let bottom:Set<InputAxiom>,top:Set<InputAxiom>;
  try{bottom=store.module(impl,corpus.name,corpus.logicalAxioms,'BOTTOM',seed);top=store.module(impl,corpus.name,corpus.logicalAxioms,'TOP',seed);}
  catch(error){if(!runtimeException(error))throw error;return report.failure(error);}
  const bottomKeys=axiomKeys(bottom),topKeys=axiomKeys(top),outside=[...module].filter(axiom=>!bottomKeys.has(E.structuralKey(axiom))||!topKeys.has(E.structuralKey(axiom)));
  structural(report,outside.length===0,outside.length+' STAR axioms outside BOTTOM or TOP, e.g. '+outside.slice(0,3).map(render).join(', '));
 }
}
interface IdealCheck {wrongIdeals:number;wrongTautologies:number;example:string;failure?:Error}
function idealCheck(impl:ComparisonDecompositionImpl,corpus:ComparisonCorpus,kind:LocalityKind,d:ComparisonDecomposed):IdealCheck{
 const check:IdealCheck={wrongIdeals:0,wrongTautologies:0,example:''},tautologies=axiomKeys(d.tautologies);
 try{const extractor=impl.extractor.prepare(corpus.logicalAxioms,kind);try{
  for(const axiom of corpus.logicalAxioms){
   const module=new Set(extractor.extract(axiomSignature(axiom))),key=E.structuralKey(axiom);
   if(!axiomKeys(module).has(key)){
    if(!tautologies.has(key)){check.wrongTautologies++;if(check.example==='')check.example='e.g. tautology '+render(axiom)+' is not reported as one';}continue;
   }
   if(tautologies.has(key))check.wrongTautologies++;
   const ideal=d.ideal(axiom);if(ideal===null||!sameAxioms(module,ideal)){check.wrongIdeals++;if(check.example==='')check.example='e.g. '+render(axiom)+': module has '+module.size+' axioms, ideal '+(ideal===null?'missing':ideal.size);}
  }
 }finally{extractor.close();}}
 catch(error){if(!runtimeException(error))throw error;check.failure=error;}
 return check;
}
function atomKey(atom:ReadonlySet<InputAxiom>):string{return JSON.stringify([...axiomKeys(atom)].sort());}
function executeDecomposition(row:CorpusComparisonPlan,corpus:ComparisonCorpus,report:ComparisonRecorder):void{
 const implementations=comparisonDecompositions(),impl=implementations[row.implementationIndex];if(impl===undefined)throw new Error('Missing source decomposition');
 const scope=comparisonScope('shared-decomposition-corpus',()=>new DecompositionScope(),(value):value is DecompositionScope=>value instanceof DecompositionScope),store=scope.store,id=row.sourceComparison.caseId,category=row.sourceComparison.category;
 let d:ComparisonDecomposed;
 try{
  d=store.get(impl,corpus.name,corpus.logicalAxioms,row.kind);report.metric('Decomposition shape',id,impl.name,d.atoms.length+' / '+d.tautologies.size+' / '+d.edges());
  if(!impl.reference){try{const reference=implementations[0];if(reference===undefined)throw new Error('Missing reference decomposition');const other=store.get(reference,corpus.name,corpus.logicalAxioms,row.kind);const keys=new Set(other.atoms.map(atomKey)),actual=new Set(d.atoms.map(atomKey));report.metric('Decomposition shape',id,'same as modularity-ad',keys.size===actual.size&&[...keys].every(key=>actual.has(key))?'yes':'no');}catch(error){if(!runtimeException(error))throw error;}}
 }catch(error){if(!runtimeException(error))throw error;report.metric('Decomposition shape',id,impl.name,'ERR');return report.failure(error);}
 if(category==='principal-ideal'||category==='tautologies'){
  const cacheKey=JSON.stringify(['ideal',impl.name,corpus.name,row.kind]);let check=scope.ideals.get(cacheKey);if(check===undefined){check=idealCheck(impl,corpus,row.kind,d);scope.ideals.set(cacheKey,check);}if(check.failure!==undefined)return report.failure(check.failure);
  if(category==='principal-ideal')structural(report,check.wrongIdeals===0,check.wrongIdeals+' of '+corpus.logicalAxioms.size+' principal ideals differ from '+impl.extractor.name+', '+check.example);
  else structural(report,check.wrongTautologies===0,check.wrongTautologies+' axioms misclassified as (non-)tautologies'+(check.example.startsWith('e.g. tautology')?', '+check.example:''));return;
 }
 const problems:string[]=[];
 if(category==='partition'){
  const seen=new Map<string,InputAxiom>();
  for(const atom of d.atoms){if(atom.size===0)problems.push('empty atom');for(const axiom of atom){const key=E.structuralKey(axiom);if(seen.has(key))problems.push('in two atoms: '+render(axiom));seen.set(key,axiom);}}
  for(const axiom of d.tautologies){const key=E.structuralKey(axiom);if(seen.has(key))problems.push('atom axiom also reported as tautology: '+render(axiom));seen.set(key,axiom);}
  const missing=[...axiomDifference(corpus.logicalAxioms,seen.values())],foreign=axiomDifference(seen.values(),corpus.logicalAxioms);if(missing[0]!==undefined)problems.push(missing.length+' axioms neither in an atom nor a tautology, e.g. '+render(missing[0]));if(foreign.size>0)problems.push(foreign.size+' axioms not in the base');
 }else if(category==='order'){
  const atoms=new Map(d.atoms.map(atom=>[atomKey(atom),atom]));
  for(const atom of d.atoms){const deps=d.dependencies.get(atom)??new Set<Set<InputAxiom>>(),keys=new Set([...deps].map(atomKey));if(keys.has(atomKey(atom)))problems.push('self dependency');
   for(const dep of deps){const target=atoms.get(atomKey(dep));if(target===undefined){problems.push('dependency on an unknown atom');continue;}const transitive=d.dependencies.get(target)??new Set<Set<InputAxiom>>(),targetKeys=new Set([...transitive].map(atomKey));if(targetKeys.has(atomKey(atom)))problems.push('cycle '+[...atom].map(render).sort().join(',')+' <-> '+[...dep].map(render).sort().join(','));else if([...targetKeys].some(key=>!keys.has(key)))problems.push('not transitive');}
  }
 }else throw new Error('Unknown source decomposition category');
 structural(report,problems.length===0,(category==='order'?[...new Set(problems)]:problems).slice(0,3).join('; '));
}
export function executeCorpusComparison(table:CorpusComparisonTable,index:number,emit:(entry:SourceComparisonEntry)=>void):void{
 const row=corpusComparisonPlan(table)[index];if(row===undefined)throw new RangeError('Unknown corpus comparison instance');const corpus=comparisonCorpora()[row.corpusIndex];if(corpus===undefined)throw new Error('Missing comparison corpus');
 const report=new ComparisonRecorder(row.sourceComparison,emit);
 if(table==='modules')executeModule(row,corpus,report);else executeDecomposition(row,corpus,report);
}
