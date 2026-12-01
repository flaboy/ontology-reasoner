import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {ManchesterSemanticLocalityEvaluator,ToolsSemanticLocalityEvaluator} from '../../lib/modularity/LegacySemanticLocality.mjs';
import type {LegacySemanticKernel,LegacySemanticKernelFactory} from '../../lib/modularity/LegacySemanticLocality.mjs';
import {ToolsSignature} from '../../lib/modularity/ToolsLocalityEvaluator.mjs';
import {LocalityOntologyManager} from '../../lib/modularity/Locality.mjs';
import type {LocalityOntology} from '../../lib/modularity/Locality.mjs';
import type {InputAxiom} from '../../lib/structural/normalization-model.mjs';
import type {InferenceType} from '../../lib/ConfigurationOptions.mjs';
const A=E.owlClass('urn:legacy-semantic:A'),B=E.owlClass('urn:legacy-semantic:B'),p=E.objectProperty('urn:legacy-semantic:p');
function traceFactory(){
 const roots:LocalityOntology[]=[],queries:InputAxiom[]=[],satisfiable:E.ClassExpression[]=[],precomputed:InferenceType[][]=[],modes:string[]=[];let disposals=0;
 const kernel:LegacySemanticKernel={isEntailed:axiom=>{queries.push(axiom);return true;},isSatisfiable:expression=>{satisfiable.push(expression);return true;},precomputeInferences:(...types)=>{precomputed.push(types);},dispose:()=>{disposals++;}};
 const factory:LegacySemanticKernelFactory={createReasoner:ontology=>{roots.push(ontology);modes.push('buffering');return kernel;},createNonBufferingReasoner:ontology=>{roots.push(ontology);modes.push('non-buffering');return kernel;}};
 return {factory,roots,queries,satisfiable,precomputed,modes,get disposals(){return disposals;}};
}
test('Clark semantic replacement preserves source handling of built-ins, collapsed equivalence and unchecked disjointness',()=>{
 const trace=traceFactory(),manager=new LocalityOntologyManager(),evaluator=new ManchesterSemanticLocalityEvaluator(manager,trace.factory);
 assert.deepEqual(trace.modes,['non-buffering']);assert.equal(trace.roots[0]?.getAxiomCount(),0);
 assert(evaluator.isLocal(E.subclassOf(E.owlThing(),A),[]));assert.deepEqual(trace.queries[0],E.subclassOf(E.owlNothing(),E.owlNothing()));
 trace.queries.length=0;assert(!evaluator.isLocal(E.equivalentClasses([A,B]),[]));assert.equal(trace.queries.length,0);
 assert(evaluator.isLocal(E.disjointClasses([A,B]),[A,B]));assert.equal(trace.queries.length,0);
 evaluator.close();evaluator.close();assert.equal(trace.disposals,1);assert.equal(manager.getOntologies().size,0);
});
test('Clark semantic retained cardinality fillers remain unrewritten and unsupported axiom kinds remain errors',()=>{
 const trace=traceFactory(),evaluator=new ManchesterSemanticLocalityEvaluator(new LocalityOntologyManager(),trace.factory),restriction=E.objectMinCardinality(1,p,A);
 assert(evaluator.isLocal(E.subclassOf(restriction,E.owlNothing()),[p]));assert.deepEqual(trace.queries[0],E.subclassOf(restriction,E.owlNothing()));
 assert.throws(()=>evaluator.isLocal({axiomType:S.TransitiveObjectProperty,property:p},[]),TypeError);evaluator.close();
});
test('Tools semantic preprocessing uses declarations, precomputes hierarchy and keeps original entailment queries across signatures',()=>{
 const trace=traceFactory(),manager=new LocalityOntologyManager(),evaluator=new ToolsSemanticLocalityEvaluator(manager,trace.factory),axiom=E.subclassOf(A,B);evaluator.preprocess([axiom]);
 assert.deepEqual(trace.modes,['buffering']);assert.deepEqual(trace.precomputed,[['CLASS_HIERARCHY']]);assert.deepEqual(trace.roots[0]?.getAxioms(),[{axiomType:S.Declaration,entity:A},{axiomType:S.Declaration,entity:B}]);
 evaluator.setSignatureValue(new ToolsSignature([],false));assert(evaluator.local(axiom));evaluator.setSignatureValue(new ToolsSignature([],true));assert(evaluator.local(axiom));assert.deepEqual(trace.queries,[axiom,axiom]);
 evaluator.close();assert.equal(trace.disposals,1);assert.equal(manager.getOntologies().size,0);
});
test('Tools semantic nested-domain loops execute every query and retain pre-failure locality state',()=>{
 const trace=traceFactory(),evaluator=new ToolsSemanticLocalityEvaluator(new LocalityOntologyManager(),trace.factory),domain=E.objectSomeValuesFrom(p,A),axiom={axiomType:S.ObjectPropertyDomain,property:p,domain};evaluator.preprocess([axiom]);assert(evaluator.local(axiom));
 assert.deepEqual(trace.queries,[E.subclassOf(domain,domain),E.subclassOf(A,domain)]);
 const empty=E.equivalentClasses([]);assert.throws(()=>evaluator.local(empty),RangeError);
 assert(!evaluator.local({axiomType:S.DatatypeDefinition,datatype:E.datatype('urn:legacy-semantic:datatype'),dataRange:E.datatype(E.XSD_NS+'integer')}));evaluator.close();
});
test('Legacy semantic comparators execute actual native queries and release native kernels',()=>{
 const manager=new LocalityOntologyManager(),clark=new ManchesterSemanticLocalityEvaluator(manager),tools=new ToolsSemanticLocalityEvaluator(manager),range={axiomType:S.ObjectPropertyRange,property:p,range:A};
 try{assert(clark.isLocal(E.subclassOf(A,B),[]));tools.preprocess([range]);assert(!tools.local(range));}finally{clark.close();tools.close();}
 assert.equal(manager.getOntologies().size,0);
});
