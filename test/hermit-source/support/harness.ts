import {sourceIndividualNode} from './model-factory.ts';
// TypeScript port of AbstractReasonerTest's datatype helpers.
// HermiT (University of Oxford et al.), LGPL-3.0-or-later; see SOURCE.md.
import assert from 'node:assert/strict';
import test from 'node:test';
import { factory,createModelReasoner,AdapterNotSupportedError,EngineContractMismatchError } from './model-factory.ts';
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
let assertionCount=0;
let conditionCount=0;
let activeReasoner:Reasoner|undefined;
let loadedOntology:{getAxioms:()=>unknown[]}|undefined;
function ontology():FixtureOntology {
  if(!(loadedOntology instanceof FixtureOntology))throw new AdapterNotSupportedError('source has not loaded a mutable ontology');
  return loadedOntology;
}
export const m_ontology={add:(axiom:unknown)=>ontology().add(axiom),remove:(axiom:unknown)=>ontology().remove(axiom)};
export const m_ontologyManager={addAxiom:(target:typeof m_ontology,axiom:unknown)=>target.add(axiom),removeAxiom:(target:typeof m_ontology,axiom:unknown)=>target.remove(axiom)};
let activeConfiguration:Record<string,string|boolean>={throwInconsistentOntologyException:false};
function loadModel(model:{getAxioms:()=>unknown[]}):void {
  activeReasoner?.dispose();activeReasoner=undefined;activeReasoner=createModelReasoner(model,activeConfiguration);
}
function reasoner():Reasoner {if(!activeReasoner)throw new AdapterNotSupportedError('source test has not loaded a reasoner');return activeReasoner;}
function disposeActive():void {activeReasoner?.dispose();activeReasoner=undefined;}
export const m_reasoner={
answerQuery:(...args:Parameters<Reasoner['answerQuery']>)=>reasoner().answerQuery(...args),
isConsistent:(...args:Parameters<Reasoner['isConsistent']>)=>reasoner().isConsistent(...args),
isSatisfiable:(...args:Parameters<Reasoner['isSatisfiable']>)=>reasoner().isSatisfiable(...args),
isEntailed:(...args:Parameters<Reasoner['isEntailed']>)=>reasoner().isEntailed(...args),
hasType:(...args:Parameters<Reasoner['hasType']>)=>reasoner().hasType(...args),
classifyClasses:(...args:Parameters<Reasoner['classifyClasses']>)=>reasoner().classifyClasses(...args),
dispose:(...args:Parameters<Reasoner['dispose']>)=>reasoner().dispose(...args),
getSuperObjectProperties:(...args:Parameters<Reasoner['getSuperObjectProperties']>)=>new SourceNodeSet(reasoner().getSuperObjectProperties(...args)),
getSubObjectProperties:(...args:Parameters<Reasoner['getSubObjectProperties']>)=>new SourceNodeSet(reasoner().getSubObjectProperties(...args)),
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
export function loadOntologyWithAxioms(source:string):void {loadedOntology=new FixtureOntology(modelForFunctionalAxioms(source));}
export const getConfiguration=():Record<string,string|boolean>=>({...activeConfiguration});
export function createReasoner(configuration?:Record<string,string|boolean>,descriptionGraphs:null=null):void {
  if(descriptionGraphs!==null)throw new AdapterNotSupportedError('description graph construction is not yet ported');
  if(!loadedOntology)throw new AdapterNotSupportedError('source has not loaded an ontology');
  if(configuration)activeConfiguration=configuration;
  loadModel(loadedOntology);
  ontology().onChange=change=>reasoner().applyChange(change);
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
export function assertTrue(value:unknown):void {assertionCount++;assert.equal(value,true);}
export function assertFalse(value:unknown):void {assertionCount++;assert.equal(value,false);}
export function assertEquals(expected:unknown,actual:unknown):void {
  if(expected!==null&&typeof expected==='object'||actual!==null&&typeof actual==='object')throw new AdapterNotSupportedError('nonprimitive JUnit equality requires explicit port');
  assertionCount++;assert.equal(actual,expected);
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
export interface SourceMeta {conditionalAssertions?:true;providerId?:string;providerSha256?:string;id:string;file:string;startLine:number;endLine:number;sha256:string;assertions:number;configuration:Record<string,string|boolean>}
export type SourceArgumentRow=[string,string,string[]];
export function sourceParameterizedTest(meta:SourceMeta,rows:SourceArgumentRow[],body:(name:string,axioms:string,expected:string[])=>void):void {
  for(const [index,row] of rows.entries())sourceTest({...meta,id:meta.id+'[arguments:'+index+']'},()=>body(...row));
}
export function sourceTest(meta:SourceMeta,body:()=>void):void {
  if(process.env.HERMIT_SOURCE_CASE&&process.env.HERMIT_SOURCE_CASE!==meta.id)return;
  test(meta.id,()=>{
    activeReasoner=undefined;
    loadedOntology=undefined;
    activeConfiguration=process.env.HERMIT_SOURCE_CONFIGURATION?sourceConfiguration(process.env.HERMIT_SOURCE_CONFIGURATION):meta.configuration;
    assert(activeConfiguration&&Object.values(activeConfiguration).every(v=>typeof v==='boolean'||typeof v==='string'),'invalid source configuration');
    assertionCount=0;
    conditionCount=0;
    try{
      body();
      if(meta.conditionalAssertions){assert(assertionCount<=meta.assertions,'too many conditional assertions');assert(conditionCount>0,'source conditional checks were not evaluated');}
      else assert.equal(assertionCount,meta.assertions,'translated assertion count differs');
      console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status:'pass',assertions:assertionCount,conditions:meta.conditionalAssertions?conditionCount:undefined}));
    }catch(error){
      const status=error instanceof assert.AssertionError?'assertion-failure':error instanceof EngineContractMismatchError?'engine-api-mismatch':error instanceof AdapterNotSupportedError?'adapter-error':'runtime-error';
      console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status,assertions:assertionCount,conditions:meta.conditionalAssertions?conditionCount:undefined,error:error instanceof Error?error.message:String(error)}));
      throw error;
    }finally{disposeActive();}
  });
}

function sourceConfiguration(json: string): Record<string, string | boolean> {
 const value: unknown = JSON.parse(json);
 assert(value !== null && typeof value === 'object' && !Array.isArray(value), 'invalid source configuration');
 const result: Record<string, string | boolean> = {};
 for (const [key, item] of Object.entries(value)) { assert(typeof item === 'string' || typeof item === 'boolean', 'invalid source configuration'); result[key] = item; }
 return result;
}
