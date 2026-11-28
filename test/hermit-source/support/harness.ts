import {executeCorpusComparison} from './comparison-corpus-invariants.ts';
import type {CorpusComparisonTable} from './comparison-corpus-invariants.ts';
import {executeHandComparison} from './comparison-hand-computed.ts';
import type {HandComparisonTable} from './comparison-hand-computed.ts';
import {executeComparisonLocality} from './comparison-locality.ts';
import type {ComparisonLocalityTable} from './comparison-locality.ts';
import {SourceComparisonAbort,comparisonStrict,comparisonDisposition,validComparisonTrace,applyComparisonPolicy} from './comparison-protocol.ts';
import type {SourceComparisonMetadata,SourceComparisonEntry} from './comparison-protocol.ts';
const sourceComparisonEntries:SourceComparisonEntry[]=[];
export function sourceHandComparison(table:HandComparisonTable,index:number):void{executeHandComparison(table,index,entry=>sourceComparisonEntries.push(entry));}
export function sourceComparisonLocality(table:ComparisonLocalityTable,index:number):void{const entry=executeComparisonLocality(table,index);sourceComparisonEntries.push(entry);applyComparisonPolicy(entry);}
import {executeSourceWGCase} from './wg-execution.ts';
import {SourceAssumption,SourceWGTimeout} from './source-assumption.ts';
import type {SourceWGRow,WGMode} from './wg-registry.ts';
export type {SourceWGRow} from './wg-registry.ts';
export {sourceBlockingValidatorFixture} from './blocking-validator-source.ts';
export type {DLClause as SourceDLClause} from '../../../lib/model/DLClause.mjs';
import {sourceGraphFixture as createSourceGraphFixture} from './graph-source.ts';
import {sourceModuleFeatureFixture as createModuleFeatureFixture} from './module-feature-source.ts';
import type {SourceModuleFeatureObservation} from './module-feature-source.ts';
const sourceFeatureObservations:SourceModuleFeatureObservation[]=[];
export function sourceModuleFeatureFixture(){return createModuleFeatureFixture(value=>sourceFeatureObservations.push(value));}
import {sourceInverseAnonymous,sourceBadInverse} from './inverse-anonymous-source.ts';
export {SourcePropertyCorpus} from './property-corpus.ts';
export {SourceClassNode as OWLClassNode,SourceObjectPropertyNode as OWLObjectPropertyNode,SourceClassNodeSet as OWLClassNodeSet,SourceObjectPropertyNodeSet as OWLObjectPropertyNodeSet} from './expected-query-nodes.ts';
import {SourceResourceManager} from './resource-manager.ts';
import type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
export type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
import {sourceInternalsFixture as createInternalsFixture} from './internals-source.ts';
export {sourceInternalsTuple} from './internals-source.ts';
import {sourceNIFixture as createNIFixture} from './ni-source.ts';
export {sourceRequireNode} from './ni-source.ts';
import {CountingMonitor} from '../../../lib/monitor/CountingMonitor.mjs';
export {CountingMonitor} from '../../../lib/monitor/CountingMonitor.mjs';
import {StringWriter as NativeStringWriter} from '../../../lib/cli/Writer.mjs';
export {StringWriter as NativeStringWriter} from '../../../lib/cli/Writer.mjs';
export {sourceOWLFacet as OWLFacet} from './locality-factory.ts';
import {sourceSameAsAxioms} from './same-as-input.ts';
export {SourceLocalityExecutor} from './locality-executor.ts';
export {NativeSyntacticModuleExtractor,NativeSemanticModuleExtractor,SourceEvaluatorModuleExtractor,SyntacticLocalityEvaluator,sourceFullScanStar,sourceFullScan,axiomSignature} from './module-oracle.ts';
export type {LocalityEvaluator} from '../../../lib/modularity/Locality.mjs';
import {EntailmentChecker} from '../../../lib/reasoner/EntailmentChecker.mjs';
import {externalAxiom,externalLiteral} from '../../../lib/owl/ExternalOntology.mjs';
import * as nativeOwlExpressions from '../../../lib/owl/OWLExpressions.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {sourceKeyClause} from './structural-results.ts';
export {localityFactory as sourceKeyFactory} from './locality-factory.ts';
export const sourceKeyClausifier={clausifyKey:sourceKeyClause};
import {RuleSafetyError} from '../../../lib/structural/RuleNormalizer.mjs';
export {LocalityOntologyManager,LocalityStateError,SemanticLocalityEvaluator,SourceLocalityFaultFactory} from './locality-lifecycle.ts';
import {sourceTupleFixture as createTupleFixture} from './tuple-source.ts';
export {sourceStringRows,sourceRowAt} from './tuple-source.ts';
import {SourceAutomataSet,sourceAssertNoEpsilon} from './automata-source.ts';
import type {SourceTransition} from './automata-source.ts';
export type {SourceAutomatonState} from './automata-source.ts';
export {sourceAutomataStateAt,SourceAutomataSet,SourceAutomaton,SourceTransition,SourceEpsilonRemover,SourceAutomatonReducer,SourceAutomatonStar,SourceContainsEpsilon,sourceEpsilonToolBox,SourceConcurrentModificationError,SourceNoSuchElementError,sourceAutomataFixture} from './automata-source.ts';
import {m_dataFactory} from './owl-data-factory.ts';
import type {SourcePlainValue} from './plain-values.ts';
export {SourcePlainInterval,SourcePlainLiteralValue,plainDatatypeRegistry,plainSubset,plainRestriction,plainInterval,RDF_PLAIN_LITERAL,XSD_NS} from './plain-values.ts';
export type {SourcePlainValue} from './plain-values.ts';
import {SourceModuleFixture} from './module-source.ts';
import {SourceAnonymousModuleFixture} from './anonymous-module-source.ts';
import {JavaStream} from './query-results.ts';
export type {InputAxiom} from '../../../lib/structural/normalization-model.mjs';
import {SourceLocalityFixture} from './locality-source.ts';
export type {NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
export {UnsupportedLocalityError} from '../../../lib/modularity/Locality.mjs';
import {getSimplified} from '../../../lib/structural/ExpressionManager.mjs';
import {externalClassExpression} from '../../../lib/owl/ExternalOntology.mjs';
import {owlClass,objectProperty,exprEquals} from '../../../lib/owl/OWLExpressions.mjs';
import {DependencySetFactory} from '../../../lib/tableau/DependencySetFactory.mjs';
import type {DependencySet} from '../../../lib/tableau/DependencySet.mjs';
export {UnionDependencySet} from '../../../lib/tableau/UnionDependencySet.mjs';
export const sourceDependencyFactory=new DependencySetFactory();
import {sourceDateTime,datesShareTimeline} from './datetime-source.ts';
import type {SourceDateTime,SourceDatePointInterval} from './datetime-source.ts';
export {sourceDateTime,datePointWithoutTZ,datePointWithTZ,loadSourceDateTimes,xsd11DateElements} from './datetime-source.ts';
import {decodedBinary} from './binary-source.ts';
export {binaryInterval,binarySourceRegistry,BinaryDataType,addAllBinaryOfLength} from './binary-source.ts';
import {SourceQueryChecker,tupleKey} from './datalog-source.ts';
import type {ModelTerm} from '../../../lib/model/Term.mjs';
export {DatalogEngine,ConjunctiveQuery,datalogVariable,datalogIndividual,datalogConcept,datalogRole,datalogAtom,datalogTerms,datalogAtoms} from './datalog-source.ts';
import {structuralKey} from '../../../lib/owl/compatibility.mjs';
import {sourceIndividualNode} from './model-factory.ts';
import {Constant} from '../../../lib/model/Term.mjs';
export {sourceURI, sequenceDatatypeRegistry, anyURISubset, anyURIRestriction, XSD_ANY_URI, INT_C, STR_C, Constant, sourceSequenceFail, sourceIsJavaException, MalformedSequenceLiteralError} from './sequence-values.ts';
// TypeScript port of AbstractReasonerTest's datatype helpers.
// HermiT (University of Oxford et al.), LGPL-3.0-or-later; see SOURCE.md.
import assert from 'node:assert/strict';
import test from 'node:test';
import { factory,createModelReasoner,AdapterNotSupportedError,EngineContractMismatchError,EngineRuntimeError } from './model-factory.ts';
import type { Reasoner } from './model-factory.ts';
import { modelForFunctionalAxioms } from './functional-model.ts';
import {FixtureOntology} from './fixture-ontology.ts';
import {expectSourceRuntimeException} from './expected-exceptions.ts';
import {structuralClauses,assertStructuralStrings} from './structural-results.ts';
import {normalizedAxiomStrings} from './normalization-results.ts';
import {SourceNode,SourceNodeSet} from './query-results.ts';
export {InferenceType} from './model-factory.ts';
import {sourceIRI,propertyNodeStrings,propertyNodeSetStrings,assertSourceContainsAll,sourceStringVarargs} from './property-results.ts';
export {EQ,EQInv,IRIs} from './property-results.ts';
export {m_dataFactory,IRI,OWLManager} from './owl-data-factory.ts';
const XSD='http://www.w3.org/2001/XMLSchema#';
const OWL='http://www.w3.org/2002/07/owl#';
const RDF='http://www.w3.org/1999/02/22-rdf-syntax-ns#';
export const NS='file:/c/test.owl#';
const expand=(name:string)=>name.startsWith('xsd:')?XSD+name.slice(4):name.startsWith('owl:')?OWL+name.slice(4):name.startsWith('rdf:')?RDF+name.slice(4):name.startsWith('rdfs:')?'http://www.w3.org/2000/01/rdf-schema#'+name.slice(5):name;
export function DR(datatype:string,...restrictions:unknown[]):unknown {
  const dt=factory('datatype',expand(datatype));
  if(!restrictions.length)return dt;
  assert.equal(restrictions.length%2,0,'upstream facet pairs');
  const facets=[];
  for(let i=0;i<restrictions.length;i+=2){assert.equal(typeof restrictions[i],'string');facets.push({facet:expand(restrictions[i] as string),value:restrictions[i+1]});}
  return factory('datatypeRestriction',dt,facets);
}
export const NOT=(range:unknown)=>factory('dataComplementOf',range);
export const OO=(...elements:unknown[])=>factory('dataOneOf',elements);
export const S=(...elements:unknown[])=>elements;
const literal=(value:string,datatype:string)=>factory('literal',value,expand(datatype));
export const INT=(value:string)=>literal(value,'xsd:integer');
export const DEC=(value:string)=>literal(value,'xsd:decimal');
export const RAT=(numerator:string,denominator:string)=>literal(numerator+'/'+denominator,'owl:rational');
export const FLT=(value:string)=>literal(value,'xsd:float');
export const DBL=(value:string)=>literal(value,'xsd:double');
export const DATE=(value:string)=>literal(value,'xsd:dateTime');
export const DATES=(value:string)=>literal(value,'xsd:dateTimeStamp');
export const AURI=(value:string)=>literal(value,'xsd:anyURI');
export const HEXB=(value:string)=>literal(value,'xsd:hexBinary');
export const B64B=(value:string)=>literal(value,'xsd:base64Binary');
export const XMLL=(value:string)=>literal(value,'rdf:XMLLiteral');
export function STR(value:string,languageTag?:string):unknown {
  return languageTag===undefined?literal(value,'xsd:string'):factory('literal',value,null,languageTag);
}
export function buildDRTask(cardinality:number,forbidden:unknown[]|null,parts:unknown[]):unknown[] {
  const a=factory('namedIndividual',NS+'a'),A=factory('owlClass',NS+'A'),dp=factory('dataProperty',NS+'dp');
  const axioms:unknown[]=[{axiomType:'Declaration',entity:a},{axiomType:'Declaration',entity:A},{axiomType:'Declaration',entity:dp},
    factory('subclassOf',A,factory('dataMinCardinality',cardinality,dp,factory('topDatatype')))];
  for(const part of parts)axioms.push(factory('subclassOf',A,factory('dataAllValuesFrom',dp,part)));
  axioms.push(factory('classAssertion',A,a));
  for(const [index,value] of (forbidden??[]).entries()){
    const fv=factory('dataProperty',NS+'fv'+index);
    axioms.push({axiomType:'DisjointDataProperties',properties:[dp,fv]},factory('dataPropertyAssertion',fv,a,value));
  }
  return axioms;
}
const sourceGraphFixtures=new Set<ReturnType<typeof createSourceGraphFixture>>();
const sourceLocalityFixtures=new Set<SourceLocalityFixture>();
let assertionCount=0;
let conditionCount=0;
let activeReasoner:Reasoner|undefined;
const independentSourceReasoners=new Set<Reasoner>();
const managedOntologies=new Set<FixtureOntology>();
const sourceResourceManager=new SourceResourceManager();
let loadedOntology:{getAxioms:()=>unknown[]}|undefined;
function ontology():FixtureOntology {
  if(!(loadedOntology instanceof FixtureOntology))throw new AdapterNotSupportedError('source has not loaded a mutable ontology');
  return loadedOntology;
}
export const m_ontology={add:(axiom:unknown)=>ontology().add(axiom),remove:(axiom:unknown)=>ontology().remove(axiom)};
export interface SourceAxiomTarget {add(axiom:unknown):void;remove(axiom:unknown):void}
export interface SourceOntologyChange {apply():void}
export class AddAxiom implements SourceOntologyChange {readonly target:SourceAxiomTarget;readonly axiom:unknown;constructor(target:SourceAxiomTarget,axiom:unknown){this.target=target;this.axiom=axiom;} apply():void{this.target.add(this.axiom);}}
export class RemoveAxiom implements SourceOntologyChange {readonly target:SourceAxiomTarget;readonly axiom:unknown;constructor(target:SourceAxiomTarget,axiom:unknown){this.target=target;this.axiom=axiom;} apply():void{this.target.remove(this.axiom);}}
export const m_ontologyManager={createOntology:()=>sourceAnonymousOntology(),loadOntology:(iri:string)=>sourceResourceManager.load(iri),getOWLDataFactory:()=>m_dataFactory,addAxiom:(target:SourceAxiomTarget,axiom:unknown)=>target.add(axiom),removeAxiom:(target:SourceAxiomTarget,axiom:unknown)=>target.remove(axiom),removeOntology:(target:typeof m_ontology|FixtureOntology):boolean=>managedOntologies.delete(target instanceof FixtureOntology?target:ontology()),applyChange:(change:SourceOntologyChange):void=>change.apply(),applyChanges:(changes:Iterable<SourceOntologyChange>):void=>{for(const change of changes)change.apply();}};
function sourceAnonymousOntology():FixtureOntology {const anonymousID='_:source-'+crypto.randomUUID(),model=new FixtureOntology({getAxioms:()=>[],getOntologyID:()=>({ontologyIRI:null,anonymousID})});managedOntologies.add(model);return model;}
export function getEmptyOntology(ontologyIRI:string):FixtureOntology {const result=new FixtureOntology({getAxioms:()=>[],getOntologyID:()=>({ontologyIRI})});managedOntologies.add(result);return result;}
let activeConfiguration:Record<string,string|boolean>={throwInconsistentOntologyException:false};
function loadModel(model:{getAxioms:()=>unknown[]}):void {
  activeReasoner?.dispose();activeReasoner=undefined;activeReasoner=createModelReasoner(model,activeConfiguration);
}
function reasoner():Reasoner {if(!activeReasoner)throw new AdapterNotSupportedError('source test has not loaded a reasoner');return activeReasoner;}
function disposeActive():void {activeReasoner?.dispose();activeReasoner=undefined;}
export const m_reasoner={
 printHierarchies:(...args:Parameters<Reasoner['printHierarchies']>)=>reasoner().printHierarchies(...args),
 getDataPropertyValues:(...args:Parameters<Reasoner['getDataPropertyValues']>)=>reasoner().getDataPropertyValues(...args),
 getObjectPropertyInstances:(...args:Parameters<Reasoner['getObjectPropertyInstances']>)=>reasoner().getObjectPropertyInstances(...args),
getObjectPropertyDomains:(...args:Parameters<Reasoner['getObjectPropertyDomains']>)=>new SourceNodeSet(reasoner().getObjectPropertyDomains(...args)),
getObjectPropertyRanges:(...args:Parameters<Reasoner['getObjectPropertyRanges']>)=>new SourceNodeSet(reasoner().getObjectPropertyRanges(...args)),
getDataPropertyDomains:(...args:Parameters<Reasoner['getDataPropertyDomains']>)=>new SourceNodeSet(reasoner().getDataPropertyDomains(...args)),

getDLOntology:()=>reasoner().getDLOntology(),
answerQuery:(...args:Parameters<Reasoner['answerQuery']>)=>reasoner().answerQuery(...args),
isConsistent:(...args:Parameters<Reasoner['isConsistent']>)=>reasoner().isConsistent(...args),
isSatisfiable:(...args:Parameters<Reasoner['isSatisfiable']>)=>reasoner().isSatisfiable(...args),
isEntailed:(...args:Parameters<Reasoner['isEntailed']>)=>reasoner().isEntailed(...args),
hasType:(...args:Parameters<Reasoner['hasType']>)=>reasoner().hasType(...args),
classifyClasses:(...args:Parameters<Reasoner['classifyClasses']>)=>reasoner().classifyClasses(...args),
dispose:(...args:Parameters<Reasoner['dispose']>)=>reasoner().dispose(...args),
getSuperObjectProperties:(...args:Parameters<Reasoner['getSuperObjectProperties']>)=>new SourceNodeSet(reasoner().getSuperObjectProperties(...args)),
getSubObjectProperties:(...args:Parameters<Reasoner['getSubObjectProperties']>)=>new SourceNodeSet(reasoner().getSubObjectProperties(...args)),
getPrefixes:()=>reasoner().getPrefixes(),
getDisjointObjectProperties:(...args:Parameters<Reasoner['getDisjointObjectProperties']>)=>new SourceNodeSet(reasoner().getDisjointObjectProperties(...args)),
getEquivalentObjectProperties:(...args:Parameters<Reasoner['getEquivalentObjectProperties']>)=>new SourceNode(reasoner().getEquivalentObjectProperties(...args)),
getSuperDataProperties:(...args:Parameters<Reasoner['getSuperDataProperties']>)=>new SourceNodeSet(reasoner().getSuperDataProperties(...args)),
getSubDataProperties:(...args:Parameters<Reasoner['getSubDataProperties']>)=>new SourceNodeSet(reasoner().getSubDataProperties(...args)),
getEquivalentDataProperties:(...args:Parameters<Reasoner['getEquivalentDataProperties']>)=>new SourceNode(reasoner().getEquivalentDataProperties(...args)),
getInstances:(...args:Parameters<Reasoner['getInstances']>)=>new SourceNodeSet(reasoner().getInstances(...args)),
getSuperClasses:(...args:Parameters<Reasoner['getSuperClasses']>)=>new SourceNodeSet(reasoner().getSuperClasses(...args)),
getSubClasses:(...args:Parameters<Reasoner['getSubClasses']>)=>new SourceNodeSet(reasoner().getSubClasses(...args)),
getDisjointClasses:(...args:Parameters<Reasoner['getDisjointClasses']>)=>new SourceNodeSet(reasoner().getDisjointClasses(...args)),
getTypes:(...args:Parameters<Reasoner['getTypes']>)=>new SourceNodeSet(reasoner().getTypes(...args)),
getDifferentIndividuals:(...args:Parameters<Reasoner['getDifferentIndividuals']>)=>new SourceNodeSet(reasoner().getDifferentIndividuals(...args)),
getObjectPropertyValues:(...args:Parameters<Reasoner['getObjectPropertyValues']>)=>new SourceNodeSet(reasoner().getObjectPropertyValues(...args)),
getEquivalentClasses:(...args:Parameters<Reasoner['getEquivalentClasses']>)=>new SourceNode(reasoner().getEquivalentClasses(...args)),
getInverseObjectProperties:(...args:Parameters<Reasoner['getInverseObjectProperties']>)=>new SourceNode(reasoner().getInverseObjectProperties(...args)),
getSameIndividuals:(...args:Parameters<Reasoner['getSameIndividuals']>)=>new SourceNode(sourceIndividualNode(reasoner().getSameIndividuals(...args))),
getUnsatisfiableClasses:(...args:Parameters<Reasoner['getUnsatisfiableClasses']>)=>new SourceNode(reasoner().getUnsatisfiableClasses(...args)),
applyChange:(...args:Parameters<Reasoner['applyChange']>)=>reasoner().applyChange(...args),
flush:(...args:Parameters<Reasoner['flush']>)=>reasoner().flush(...args),
canProcessPendingChangesIncrementally:(...args:Parameters<Reasoner['canProcessPendingChangesIncrementally']>)=>reasoner().canProcessPendingChangesIncrementally(...args),
precomputeInferences:(...args:Parameters<Reasoner['precomputeInferences']>)=>reasoner().precomputeInferences(...args),
hasObjectPropertyRelationship:(...args:Parameters<Reasoner['hasObjectPropertyRelationship']>)=>reasoner().hasObjectPropertyRelationship(...args)
};
export function getOntologyWithAxioms(source:string):FixtureOntology {const result=new FixtureOntology(modelForFunctionalAxioms(source));managedOntologies.add(result);return result;}
export function loadOntologyWithAxioms(source:string):void {loadedOntology=getOntologyWithAxioms(source);}
export function asSet<T>(values:Iterable<T>):Set<T>{return new Set(values);}
export function assertEntails(axioms:unknown,expected:boolean):void {
 assertionCount++;const checker=new EntailmentChecker(reasoner().native,nativeOwlExpressions);
 if(Array.isArray(axioms)||axioms instanceof Set){const values:Iterable<unknown>=axioms;assert.equal(checker.entails(new Set([...values].map(externalAxiom))),expected);}
 else assert.equal(checker.entails(externalAxiom(axioms)),expected);
}
export const getConfiguration=():Record<string,string|boolean>=>({...activeConfiguration});
export function createReasoner(configuration?:Record<string,string|boolean>,descriptionGraphs:null=null):void {
  if(descriptionGraphs!==null)throw new AdapterNotSupportedError('description graph construction is not yet ported');
  if(!loadedOntology)throw new AdapterNotSupportedError('source has not loaded an ontology');
  if(configuration)activeConfiguration=configuration;
  loadModel(loadedOntology);

}
export const createOWLReasoner=createReasoner;
export function loadReasonerWithAxioms(source:string):void {loadOntologyWithAxioms(source);createReasoner();}
export function assertLoadingRuntimeException(source:string):void {assertionCount++;expectSourceRuntimeException(()=>loadReasonerWithAxioms(source));}
export const getDLClauses=():string[]=>structuralClauses(ontology());
export function assertStructuralContainsAll(name:string,actual:string[],expected:string[]):void {assertionCount++;assertStructuralStrings(name,actual,expected);}
export function getNormalizedAxiomsString(source:string):Set<string> {loadOntologyWithAxioms(source);return normalizedAxiomStrings(ontology());}
export function assertNormalization(source:string,...expected:string[]):void {assertionCount++;assertSourceContainsAll(getNormalizedAxiomsString(source),...expected);}
export function sourceSetEquals(actual:Set<string>,expected:Set<string>):boolean {conditionCount++;return actual.size===expected.size&&[...actual].every(value=>expected.has(value));}
export const sourceTreeJoin=(values:Set<string>,separator:string)=>[...values].sort().join(separator);
// HashSet does not specify iteration order. In this fixed source test, joining
// control2 only occurs on an already-unequal rejection branch (guarded in tests).
export const sourceHashJoin=(values:Set<string>,separator:string)=>[...values].join(separator);
export const C=(iri:string)=>factory('owlClass',iri);
export const DT=(iri:string)=>factory('datatype',iri);
export const OP=(iri:string)=>factory('objectProperty',iri);
export const DP=(iri:string)=>factory('dataProperty',iri);
export const NI=(iri:string)=>factory('namedIndividual',iri);
export const NS_DT=(name:string)=>DT(NS+name);
export const PL=(lexicalForm:string,languageTag:string)=>factory('literal',lexicalForm,null,languageTag);
export const NS_C=(name:string)=>factory('owlClass',NS+name);
export const NS_OP=(name:string)=>factory('objectProperty',NS+name);
export const NS_DP=(name:string)=>factory('dataProperty',NS+name);
export const NS_NI=(name:string)=>factory('namedIndividual',NS+name);
const concept=(value:unknown)=>typeof value==='string'?factory('owlClass',value.includes('#')?value:NS+value):value;
export function assertABoxSatisfiable(expected:boolean):void {assertionCount++;assert.equal(reasoner().isConsistent(),expected);}
export function assertSatisfiable(value:unknown,expected:boolean):void {assertionCount++;assert.equal(reasoner().isSatisfiable(concept(value)),expected);}
export function assertSubsumedBy(sub:unknown,sup:unknown,expected:boolean):void {
  assertionCount++;assert.equal(reasoner().isEntailed(factory('subclassOf',concept(sub),concept(sup))),expected);
}
export function assertInstanceOf(value:unknown,individual:unknown,expected:boolean):void {assertionCount++;assert.equal(reasoner().hasType(individual,value,false),expected);}
function assertObjectProperties(name:string,direct:boolean,sub:boolean,inverse:boolean,control:Set<string>[]):void {
  let property=factory('objectProperty',sourceIRI(name));if(inverse)property=factory('objectInverseOf',property);
  const actual=sub?reasoner().getSubObjectProperties(property,direct):reasoner().getSuperObjectProperties(property,direct);
  assertionCount++;assertSourceContainsAll(propertyNodeSetStrings(actual,true),...control);
}
export const assertDirectSuperObjectProperties=(name:string,...control:Set<string>[])=>assertObjectProperties(name,true,false,false,control);
export const assertDirectSuperObjectPropertiesOfInverse=(name:string,...control:Set<string>[])=>assertObjectProperties(name,true,false,true,control);
export const assertSuperObjectProperties=(name:string,...control:Set<string>[])=>assertObjectProperties(name,false,false,false,control);
export const assertSuperObjectPropertiesOfInverse=(name:string,...control:Set<string>[])=>assertObjectProperties(name,false,false,true,control);
export const assertDirectSubObjectProperties=(name:string,...control:Set<string>[])=>assertObjectProperties(name,true,true,false,control);
export const assertDirectSubObjectPropertiesOfInverse=(name:string,...control:Set<string>[])=>assertObjectProperties(name,true,true,true,control);
export const assertSubObjectProperties=(name:string,...control:Set<string>[])=>assertObjectProperties(name,false,true,false,control);
export const assertSubObjectPropertiesOfInverse=(name:string,...control:Set<string>[])=>assertObjectProperties(name,false,true,true,control);
function assertDataProperties(name:string,direct:boolean,sub:boolean,control:Set<string>[]):void {
  const property=factory('dataProperty',sourceIRI(name));
  const actual=sub?reasoner().getSubDataProperties(property,direct):reasoner().getSuperDataProperties(property,direct);
  assertionCount++;assertSourceContainsAll(propertyNodeSetStrings(actual,false),...control);
}
export const assertDirectSuperDataProperties=(name:string,...control:Set<string>[])=>assertDataProperties(name,true,false,control);
export const assertSuperDataProperties=(name:string,...control:Set<string>[])=>assertDataProperties(name,false,false,control);
export const assertDirectSubDataProperties=(name:string,...control:Set<string>[])=>assertDataProperties(name,true,true,control);
export const assertSubDataProperties=(name:string,...control:Set<string>[])=>assertDataProperties(name,false,true,control);
export function assertEquivalentObjectProperties(name:string,...control:(string|string[])[]):void {
  const actual=propertyNodeStrings(reasoner().getEquivalentObjectProperties(factory('objectProperty',sourceIRI(name))),true);
  assertionCount++;assertSourceContainsAll(actual,...sourceStringVarargs(control));
}
export function assertEquivalentDataProperties(name:string,...control:(string|string[])[]):void {
  const actual=propertyNodeStrings(reasoner().getEquivalentDataProperties(factory('dataProperty',sourceIRI(name))),false);
  assertionCount++;assertSourceContainsAll(actual,...sourceStringVarargs(control));
}
export function assertInstancesOf(expression:unknown,direct:boolean,...control:(string|string[])[]):void {
  const result=new Set<string>();for(const individual of reasoner().getInstances(expression,direct).getFlattened()){
    const iri=factory('iriString',individual);if(typeof iri!=='string')throw new AdapterNotSupportedError('individual result has no IRI');result.add(iri);
  }
  assertionCount++;assertSourceContainsAll(result,...sourceStringVarargs(control));
}
export function assertTrue(value:unknown,message?:string|(()=>string)):void {assertionCount++;assert.equal(value,true,typeof message==='function'?(value===true?undefined:message()):message);}
export function assertFalse(value:unknown,message?:string|(()=>string)):void {assertionCount++;assert.equal(value,false,typeof message==='function'?(value===false?undefined:message()):message);}
export function assertEquals(expected:unknown,actual:unknown,message?:string):void {
  if(expected instanceof nativeOwlExpressions.OWLAnonymousIndividual&&actual instanceof nativeOwlExpressions.OWLAnonymousIndividual){assertionCount++;assert.equal(actual.nodeId,expected.nodeId,message);return;}
  if(expected instanceof Set && actual instanceof Set){assertionCount++;assert.deepEqual(new Set([...actual].map(structuralKey)),new Set([...expected].map(structuralKey)),message);return;}
  if(expected instanceof Constant && actual instanceof Constant){assertionCount++;assert.deepEqual(actual,expected);return;}
  if(expected!==null&&typeof expected==='object'||actual!==null&&typeof actual==='object')throw new AdapterNotSupportedError('nonprimitive JUnit equality requires explicit port');
  assertionCount++;assert.equal(actual,expected,message);
}
export function assertSequenceContainsAll(actual: Set<Constant>, ...expected: Constant[]): void {
  assertionCount++; assert.equal(actual.size, expected.length);
  for (const value of expected) assert(actual.has(value), 'expected sequence value missing');
}
function assertLoadingConstraint(source:string,expected:boolean,fragment:string):void {
  let valid=true;try{loadReasonerWithAxioms(source);}catch(error){
    if(error instanceof Error&&error.message.includes(fragment))valid=false;else throw error;
  }
  assertionCount++;assert.equal(valid,expected);
}
export const assertRegular=(source:string,expected:boolean)=>assertLoadingConstraint(source,expected,'The given property hierarchy is not regular');
export const assertSimple=(source:string,expected:boolean)=>assertLoadingConstraint(source,expected,"Non-simple property '");
export class StringBuilder {
  private value:string;
  constructor(initial?:string|number){this.value=typeof initial==='string'?initial:'';}
  append(value:unknown):this {this.value+=String(value);return this;}
  toString():string{return this.value;}
}
export class StringBuffer extends StringBuilder {}
function check(expected:boolean,cardinality:number,forbidden:unknown[]|null,parts:unknown[]):void {
  const axioms=buildDRTask(cardinality,forbidden,parts);
  loadModel({getAxioms:()=>axioms});assertABoxSatisfiable(expected);
}
export function assertDRSatisfiable(expected:boolean,...arguments_:unknown[]):void {
  if(typeof arguments_[0]==='number')check(expected,arguments_[0],[STR('$internal$')],arguments_.slice(1));
  else check(expected,1,null,arguments_);
}
export function assertDRSatisfiableUseCliqueOptimization(expected:boolean,cardinality:number,...parts:unknown[]):void {
  check(expected,cardinality,null,parts);
}
export function assertDRSatisfiableNEQ(expected:boolean,...arguments_:unknown[]):void {
  const cardinality=typeof arguments_[0]==='number'?arguments_.shift() as number:1;
  const forbidden=arguments_.shift();assert(Array.isArray(forbidden)||forbidden===null,'upstream forbidden value array');
  check(expected,cardinality,forbidden,arguments_);
}
export interface SourceMeta {sourceComparison?:SourceComparisonMetadata;sourceAssumption?:string;sourceEmpty?:true;sourceObservation?:string;conditionalAssertions?:true;providerId?:string;providerSha256?:string;id:string;file:string;startLine:number;endLine:number;sha256:string;assertions:number;configuration:Record<string,string|boolean>}
export type SourceArgumentRow=[string,string,string[]];
export function sourceParameterizedTest(meta:SourceMeta,rows:SourceArgumentRow[],body:(name:string,axioms:string,expected:string[])=>void):void {
  for(const [index,row] of rows.entries())sourceTest({...meta,id:meta.id+'[arguments:'+index+']'},()=>body(...row));
}
export function sourceTest(meta:SourceMeta,body:()=>void|Promise<void>):void {
  if(process.env.HERMIT_SOURCE_CASE&&process.env.HERMIT_SOURCE_CASE!==meta.id)return;
  if(process.env.HERMIT_SOURCE_GROUP&&!meta.id.startsWith(process.env.HERMIT_SOURCE_GROUP+'['))return;
  test(meta.id,async()=>{
    activeReasoner=undefined;
    loadedOntology=undefined;
    activeConfiguration=process.env.HERMIT_SOURCE_CONFIGURATION?sourceConfiguration(process.env.HERMIT_SOURCE_CONFIGURATION):meta.configuration;
    assert(activeConfiguration&&Object.values(activeConfiguration).every(v=>typeof v==='boolean'||typeof v==='string'),'invalid source configuration');
    sourceComparisonEntries.length=0;
    sourceFeatureObservations.length=0;
    assertionCount=0;
    conditionCount=0;
    try{
      await body();
      assert.equal(meta.sourceAssumption,undefined,'Expected source assumption did not abort the body');
      if(meta.sourceComparison){assert(validComparisonTrace(sourceComparisonEntries,meta.sourceComparison,comparisonStrict()),'Source comparison trace mismatch');const last=sourceComparisonEntries.at(-1);assert(last);assert.equal(comparisonDisposition(last),'pass');}
      if(meta.sourceObservation){assert.equal(assertionCount,0,'An observation must not invent assertions');assert.equal(sourceFeatureObservations.length,1,'The source feature probe must execute once');assert.equal(sourceFeatureObservations[0]?.implementation,meta.sourceObservation,'The expected source feature probe must execute');}
      if(meta.sourceEmpty)assert.equal(assertionCount,0,'An empty source override must not invent assertions');
      if(meta.conditionalAssertions){assert(assertionCount<=meta.assertions,'too many conditional assertions');assert(conditionCount>0,'source conditional checks were not evaluated');}
      else assert.equal(assertionCount,meta.assertions,'translated assertion count differs');
      console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status:meta.sourceEmpty?'source-empty':meta.sourceObservation?'source-observation':'pass',comparison:sourceComparisonEntries.at(-1),comparisons:sourceComparisonEntries.length?[...sourceComparisonEntries]:undefined,observations:sourceFeatureObservations.length?[...sourceFeatureObservations]:undefined,assertions:assertionCount,conditions:meta.conditionalAssertions?conditionCount:undefined}));
    }catch(error){
      if(error instanceof SourceComparisonAbort){assert(meta.sourceComparison,'Undeclared comparison disposition');assert.equal(assertionCount,0);assert.equal(sourceComparisonEntries.at(-1),error.entry);assert(validComparisonTrace(sourceComparisonEntries,meta.sourceComparison,comparisonStrict()),'Invalid comparison disposition');const status=comparisonDisposition(error.entry);assert(status==='comparison-deviation'||status==='comparison-unsupported');console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status,assertions:0,comparison:error.entry,comparisons:[...sourceComparisonEntries],reason:error.message}));return;}
      if(error instanceof SourceAssumption){assert.equal(error.message,meta.sourceAssumption,'Source assumption does not match its parameter row');assert.equal(assertionCount,0,'Source assumption must precede assertions');console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status:'source-assumption',assertions:0,reason:error.message}));return;}
      const status=sourceFailureStatus(error);
      console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status,assertions:assertionCount,conditions:meta.conditionalAssertions?conditionCount:undefined,comparison:sourceComparisonEntries.at(-1),comparisons:sourceComparisonEntries.length?[...sourceComparisonEntries]:undefined,error:sourceFailureMessage(error)}));
      throw error;
    }finally{try{disposeActive();}finally{for(const fixture of sourceGraphFixtures)fixture.dispose();sourceGraphFixtures.clear();for(const fixture of sourceLocalityFixtures)fixture.dispose();sourceLocalityFixtures.clear();for(const independent of independentSourceReasoners)independent.dispose();independentSourceReasoners.clear();managedOntologies.clear();sourceResourceManager.clear();}}
  });
}

function sourceConfiguration(json: string): Record<string, string | boolean> {
 const value: unknown = JSON.parse(json);
 assert(value !== null && typeof value === 'object' && !Array.isArray(value), 'invalid source configuration');
 const result: Record<string, string | boolean> = {};
 for (const [key, item] of Object.entries(value)) { assert(typeof item === 'string' || typeof item === 'boolean', 'invalid source configuration'); result[key] = item; }
 return result;
}

export function assertDatalogContainsAll(actual:Iterable<ModelTerm>|null,expected:readonly ModelTerm[]):void {
  assertionCount++;if(actual===null)throw new TypeError('Source expected a materialized equivalence class');const values=new Set(actual);assert.equal(values.size,expected.length);for(const value of expected)assert(values.has(value),'source expected term absent');
}
function assertDatalogAnswers(actual:readonly (readonly ModelTerm[])[],expected:readonly (readonly ModelTerm[])[]):void {
  assertionCount++;assert.equal(actual.length,expected.length);const keys=new Set(actual.map(tupleKey));for(const row of expected)assert(keys.has(tupleKey(row)),'source expected answer tuple absent');
}
export class QueryChecker extends SourceQueryChecker {constructor(){super(assertDatalogAnswers);}}

export function assertBinaryData(value:Constant,expected:string):void {assertionCount++;const bytes=decodedBinary(value);assert.equal(bytes.length,expected.length);for(let index=0;index<expected.length;index++)assert.equal(bytes.charCodeAt(index),expected.charCodeAt(index));}
export function assertBinaryContainsAll(actual:readonly Constant[],expected:readonly Constant[]):void {assertionCount++;assert.equal(actual.length,expected.length);const words=new Set(actual.map(decodedBinary));for(const value of expected)assert(words.has(decodedBinary(value)),'source expected binary value missing');}

export function assertDateParsing(lexical:string):void {assertionCount++;assert.equal(sourceDateTime(lexical).toString(),lexical);}
export function assertDateElements(base:SourceDateTime,interval:SourceDatePointInterval,...rows:(SourceDateTime|SourceDateTime[])[]):void {
  assertionCount++;const expected=rows.flatMap(row=>Array.isArray(row)?row:[row]),actual=interval.values();
  assert.equal(actual.length,expected.length);const keys=new Set(actual.map(value=>value.identity()));for(const value of expected){assert(keys.has(value.identity()),'source date value missing');assert(datesShareTimeline(base,value),'source expected timeline differs');}
}

export function assertDSEquals(value:DependencySet,...expectedSortedMembers:number[]):void {assertionCount++;let current=value.levels.length-1;for(let index=expectedSortedMembers.length-1;index>=0;index--)assert.equal(value.levels[current--],expectedSortedMembers[index]);}
export function assertSame(expected:unknown,actual:unknown):void{assertionCount++;assert.equal(actual,expected);}
export function assertNotEquals(expected:unknown,actual:unknown):void{assertionCount++;assert.notEqual(actual,expected);}

export const expressionSourceClass=owlClass(NS+'A');
export const expressionSourceProperty=objectProperty(NS+'p');
export const sourceExpressionManager={getSimplified:(value:unknown)=>getSimplified(externalClassExpression(value))};
export function assertExpressionEquals(expected:unknown,actual:unknown):void{assertionCount++;assert(exprEquals(expected,actual),'source expression mismatch');}

export function sourceLocalityFixture(classId:string):SourceLocalityFixture{const fixture=new SourceLocalityFixture(classId,()=>{assertionCount++;});sourceLocalityFixtures.add(fixture);return fixture;}
export function assertDoesNotThrow<T>(operation:()=>T):T{assertionCount++;let result:{value:T}|undefined;assert.doesNotThrow(()=>{result={value:operation()};});if(result===undefined)throw new Error('Source non-throwing operation did not return');return result.value;}

export function sourceAnonymousModuleFixture():SourceAnonymousModuleFixture{return new SourceAnonymousModuleFixture(()=>{assertionCount++;});}
export function assertAll(...checks:(()=>unknown)[]):void{assertionCount++;const failures:unknown[]=[];for(const check of checks)try{check();}catch(error){failures.push(error);}if(failures.length)throw new AggregateError(failures,'Source grouped assertions failed');}

export function sourceModuleFixture():SourceModuleFixture{return new SourceModuleFixture();}
export function sourceStream<T>(values:Iterable<T>):JavaStream<T>{return new JavaStream(values);}
export function sourceLoopIndex(value:number):void{void value;}
export function sourceAxiomEquals(first:unknown,second:unknown):boolean{return structuralKey(first)===structuralKey(second);}

function plainValueKey(value:SourcePlainValue):string{return typeof value==='string'?JSON.stringify(['text',value]):JSON.stringify(['language',value.string,value.languageTag]);}
export function assertPlainEquals(expected:SourcePlainValue|number,actual:SourcePlainValue|number):void{
  assertionCount++;if(typeof expected==='number'||typeof actual==='number'){assert.equal(actual,expected);return;}
  assert.equal(plainValueKey(actual),plainValueKey(expected));
}
export function assertPlainContainsAll(actual:Iterable<SourcePlainValue>,...expected:(SourcePlainValue|SourcePlainValue[])[]):void{
  assertionCount++;const wanted=expected.flatMap(value=>Array.isArray(value)?value:[value]);
  const keys=[...actual].map(plainValueKey);assert.equal(keys.length,wanted.length);assert.deepEqual(new Set(keys),new Set(wanted.map(plainValueKey)));
}

export function contains(values:Iterable<unknown>,value:unknown):boolean {const key=structuralKey(value);for(const item of values)if(structuralKey(item)===key)return true;return false;}

export function assertAutomataEquals<T>(expected:T|SourceAutomataSet<T>,actual:T|SourceAutomataSet<T>,message?:string):void{
 assertionCount++;if(expected instanceof SourceAutomataSet&&actual instanceof SourceAutomataSet)assert(expected.equals(actual),message);else assert.equal(actual,expected,message);
}
export function assertAutomataSame<T>(expected:T,actual:T,message?:string):void{assertionCount++;assert.equal(actual,expected,message);}
export function assertAutomataNoEpsilon(values:Iterable<SourceTransition>):void{assertionCount++;sourceAssertNoEpsilon(values);}

export function sourceTupleFixture(classId:string){return createTupleFixture(classId,()=>{assertionCount++;});}

export function assertLocalityThrows(type:new (...args:never[])=>Error,operation:()=>unknown):void{assertionCount++;assert.throws(operation,type);}

export function sourceIndependentReasoner(){
 const independent=createModelReasoner(ontology(),{throwInconsistentOntologyException:true});independentSourceReasoners.add(independent);
 return {getObjectPropertyValues:(...args:Parameters<Reasoner['getObjectPropertyValues']>)=>new SourceNodeSet(independent.getObjectPropertyValues(...args))};
}
export function sourceBooleanAnd(left:boolean,right:boolean):boolean{return left&&right;}
export function assertRuleSafetyRejection(operation:()=>void):void{
 assertionCount++;assert.throws(operation,(error:unknown)=>error instanceof EngineRuntimeError&&error.cause instanceof RuleSafetyError);
}

export function readSourceStructuralControl(name:string):string[]{
 if(!/^res\/[a-z0-9-]+-control\.txt$/.test(name))throw new RangeError('Unexpected structural control resource');
 const text=readFileSync(new URL('../resources/org/semanticweb/HermiT/structural/'+name,import.meta.url),'utf8'),lines=text.split(/\r?\n/);
 if(text.endsWith('\n'))lines.pop();return lines;
}

export function assertNativeConclusionException(values:Iterable<unknown>):void{
 assertionCount++;const axioms=new Set([...values].map(externalAxiom)),checker=new EntailmentChecker(reasoner().native,nativeOwlExpressions);
 // Decode before entering the expected-exception boundary. Harness assertion
 // failures cannot satisfy Java's Exception expectation.
 assert.throws(()=>checker.entails(axioms),(error:unknown)=>error instanceof Error&&!(error instanceof assert.AssertionError)&&!(error instanceof AdapterNotSupportedError)&&!(error instanceof EngineContractMismatchError));
}

export function sourcePropertyCondition(condition:boolean):boolean{conditionCount++;return condition;}
export function sourceConditionalWindow(minimum:number,maximum:number,conditions:number):void{
 assert(assertionCount>=minimum&&assertionCount<=maximum,'Property assertions outside the reviewed source bounds');
 assert.equal(conditionCount,conditions,'Source property branch matrix was not fully evaluated');
}

export const TL=(lexicalForm:string,datatype:string)=>nativeOwlExpressions.literal(lexicalForm,expand(datatype));
export function assertLiteralValues(actual:Set<nativeOwlExpressions.OWLLiteral>,...expected:unknown[]):void{
 assertionCount++;assert(actual instanceof Set,'OWLAPI data property values must be a Set');
 const expectedKeys=expected.map(value=>nativeOwlExpressions.structuralKey(externalLiteral(value))),actualKeys=[...actual].map(value=>nativeOwlExpressions.structuralKey(value));
 assert.equal(actual.size,expected.length);assert.deepEqual(new Set(actualKeys),new Set(expectedKeys));
}

export const sourceIndividualNodeSetPolicy={BY_NAME:'BY_NAME',BY_SAME_AS:'BY_SAME_AS'} as const;
type SourceFreshConfiguration={throwInconsistentOntologyException:boolean;individualNodeSetPolicy:'BY_NAME'|'BY_SAME_AS'};
export const sourceFreshConfiguration=():SourceFreshConfiguration=>({throwInconsistentOntologyException:true,individualNodeSetPolicy:'BY_NAME'});
export function sourceLoadSameAsTest(configuration:SourceFreshConfiguration):void{loadOntologyWithAxioms(sourceSameAsAxioms);createOWLReasoner(configuration);}

export function sourceHierarchyText():string{const buffer=new NativeStringWriter();reasoner().native.printHierarchies(buffer,true,true,true);buffer.flush();return buffer.toString();}
export function assertHierarchies(name:string):void{
 assertionCount++;if(!/^res\/(?:OWLLink\/)?[A-Za-z0-9_.-]+\.txt$/.test(name))throw new AdapterNotSupportedError('Unexpected hierarchy control path');
 const text=readFileSync(new URL('../resources/org/semanticweb/HermiT/reasoner/'+name,import.meta.url),'utf8'),lines=text.split(/\r\n|\r|\n/);
 if(lines.at(-1)==='')lines.pop();const expected=lines.map(line=>line+'\n').join('');
 const actual=sourceHierarchyText(),directory=process.env.HERMIT_SOURCE_DIAGNOSTIC_DIR;
 if(directory&&actual!==expected){mkdirSync(directory,{recursive:true});writeFileSync(join(directory,'hierarchy-actual.txt'),actual);writeFileSync(join(directory,'hierarchy-expected.txt'),expected);}
 assert.equal(actual,expected);
}

export function sourceMonitoredReasoner(monitor:CountingMonitor,useDisjunctionLearning:boolean):Reasoner{
 const independent=createModelReasoner(ontology(),{throwInconsistentOntologyException:true,useDisjunctionLearning},{monitor});
 independentSourceReasoners.add(independent);return independent;
}

export function sourceNIFixture(){return createNIFixture(()=>{assertionCount++;});}
export function assertNull(value:unknown):void{assertionCount++;assert.equal(value,null);}

export function assertNotSame(expected:unknown,actual:unknown):void{assertionCount++;assert.notEqual(actual,expected);}

export function sourceInternalsFixture(classId:string){return createInternalsFixture(classId,()=>{assertionCount++;});}

export interface SourceDynamicRow {name:string;kind:LocalityKind;assertions:number;sourceComparison?:SourceComparisonMetadata}
export function sourceDynamicRow(row:SourceDynamicRow):SourceDynamicRow{return row;}
export function sourceDynamicTest(meta:SourceMeta,rows:readonly SourceDynamicRow[],body:(kind:LocalityKind,dynamicIndex:number)=>void):void {
 for(const [index,row]of rows.entries())sourceTest({...meta,id:meta.id+'[dynamic:'+index+']',assertions:row.assertions,...(row.sourceComparison?{sourceComparison:row.sourceComparison}:{})},()=>body(row.kind,index));
}

function sourceResourceLocation(name:string,sourcePackage:'reasoner'|'structural'):URL {
 if(!/^res\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+$/.test(name)||name.split('/').some(segment=>segment==='.'||segment==='..'))throw new AdapterNotSupportedError('Unexpected ontology resource path');
 return new URL('../resources/org/semanticweb/HermiT/'+sourcePackage+'/'+name,import.meta.url);
}
export function registerMappingToResource(ontologyIRI:string,name:string):void {sourceResourceManager.register(ontologyIRI,sourceResourceLocation(name,'reasoner').href);}
export function sourceUseOntology(model:FixtureOntology):void {loadedOntology=model;for(const ontology of model.getImportsClosure())managedOntologies.add(ontology);}
export function loadOntologyFromResource(name:string,sourcePackage:'reasoner'|'structural'='reasoner'):void {sourceUseOntology(sourceResourceManager.load(sourceResourceLocation(name,sourcePackage).href));}
export const sourceFamilyIRI=(name:string):string=>'http://example.com/owl/families/'+name;
export function sourcePrintStackTrace(error:unknown):void {if(!(error instanceof Error)||error instanceof AdapterNotSupportedError||error instanceof EngineContractMismatchError||error instanceof assert.AssertionError)throw error;process.stderr.write((error.stack??error.message)+'\n');}
export function loadReasonerFromResource(name:string):void {loadOntologyFromResource(name);createReasoner();}

export function sourceCSVTest(meta:SourceMeta,rows:readonly [string,string,string][],body:(name:string,ontology:string,control:string)=>void):void {
 for(const [index,row]of rows.entries())sourceTest({...meta,id:meta.id+'[arguments:'+index+']'},()=>body(...row));
}
export function assertClausification(name:string,ontologyResource:string,controlResource:string):void {
 loadOntologyFromResource(ontologyResource,'structural');assertStructuralContainsAll(name,getDLClauses(),readSourceStructuralControl(controlResource));
}

export function sourceCheckInverseAnonymous(source:string):void{sourceInverseAnonymous(source,()=>{assertionCount++;});}

export function sourceReadIndependentResource(name:string):FixtureOntology{const manager=new SourceResourceManager();return manager.load(sourceResourceLocation(name,'reasoner').href);}
export function sourceNonBufferingReasoner(ontology:FixtureOntology):Reasoner{const instance=createModelReasoner(ontology,{throwInconsistentOntologyException:true,bufferChanges:false});independentSourceReasoners.add(instance);return instance;}

export {datesShareTimeline} from './datetime-source.ts';
export function sourceIndependentModelReasoner(ontology:FixtureOntology):Reasoner{const instance=createModelReasoner(ontology,{throwInconsistentOntologyException:true});independentSourceReasoners.add(instance);return instance;}

function sourceFailureStatus(error:unknown):'timeout'|'assertion-failure'|'engine-api-mismatch'|'adapter-error'|'runtime-error'{
 if(error instanceof SourceWGTimeout)return 'timeout';
 if(error instanceof assert.AssertionError)return 'assertion-failure';
 if(error instanceof EngineContractMismatchError)return 'engine-api-mismatch';
 if(error instanceof AdapterNotSupportedError)return 'adapter-error';
 if(error instanceof AggregateError){const errors:unknown[]=error.errors,statuses=errors.map(sourceFailureStatus);if(statuses.length&&statuses.every(value=>value==='assertion-failure'))return 'assertion-failure';if(statuses.includes('adapter-error'))return 'adapter-error';if(statuses.includes('engine-api-mismatch'))return 'engine-api-mismatch';}
 return 'runtime-error';
}
function sourceFailureMessage(error:unknown):string{if(error instanceof AggregateError){const errors:unknown[]=error.errors;return error.message+': '+errors.map(sourceFailureMessage).join('; ');}return error instanceof Error?error.message:String(error);}

export function sourceGraphFixture(){const fixture=createSourceGraphFixture(()=>{assertionCount++;},()=>ontology());sourceGraphFixtures.add(fixture);return fixture;}

export function sourceCheckBadInverse(source:string):void{sourceBadInverse(source,()=>{assertionCount++;});}
export function sourceReadManagedResource(name:string):FixtureOntology{return sourceResourceManager.load(sourceResourceLocation(name,'reasoner').href);}
export function assertSourceNonSimpleResource(name:string):void{
 loadOntologyFromResource(name);assertionCount++;
 try{createReasoner();}catch(error){if(error instanceof EngineRuntimeError&&error.cause instanceof Error&&error.cause.message.includes('Non-simple property'))return;throw error;}
 assert.fail('Expected source non-simple property rejection');
}

export async function assertWGCase(mode:WGMode,row:SourceWGRow,slowCases:readonly string[]):Promise<void>{await executeSourceWGCase(mode,row,slowCases,()=>{assertionCount++;});}
export function sourceWGTest(meta:SourceMeta,rows:readonly SourceWGRow[],body:(row:SourceWGRow)=>Promise<void>):void{for(const [index,row]of rows.entries())sourceTest({...meta,id:meta.id+'[arguments:'+index+']',assertions:row.sourceAssumption===undefined?2:0,...(row.sourceAssumption===undefined?{}:{sourceAssumption:row.sourceAssumption})},()=>body(row));}

export function sourceCorpusComparison(table:CorpusComparisonTable,index:number):void{executeCorpusComparison(table,index,entry=>sourceComparisonEntries.push(entry));}
