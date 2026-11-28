// TypeScript port of AbstractReasonerTest's datatype helpers.
// HermiT (University of Oxford et al.), LGPL-3.0-or-later; see SOURCE.md.
import assert from 'node:assert/strict';
import test from 'node:test';
import { factory,createModelReasoner,AdapterNotSupportedError } from './model-factory.ts';
import type { Reasoner } from './model-factory.ts';
import { modelForFunctionalAxioms } from './functional-model.ts';
export {m_dataFactory,IRI} from './owl-data-factory.ts';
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
let activeReasoner:Reasoner|undefined;
let loadedOntology:{getAxioms:()=>unknown[]}|undefined;
let activeConfiguration:Record<string,string|boolean>={throwInconsistentOntologyException:false};
function loadModel(model:{getAxioms:()=>unknown[]}):void {
  activeReasoner?.dispose();activeReasoner=undefined;activeReasoner=createModelReasoner(model,activeConfiguration);
}
function reasoner():Reasoner {if(!activeReasoner)throw new AdapterNotSupportedError('source test has not loaded a reasoner');return activeReasoner;}
function disposeActive():void {activeReasoner?.dispose();activeReasoner=undefined;}
export const m_reasoner=new Proxy({} as Reasoner,{get(_target,key){const current=reasoner();const value=current[key as keyof Reasoner];return typeof value==='function'?value.bind(current):value;}});
export function loadOntologyWithAxioms(source:string):void {loadedOntology=modelForFunctionalAxioms(source);}
export function createReasoner():void {
  if(!loadedOntology)throw new AdapterNotSupportedError('source has not loaded an ontology');
  loadModel(loadedOntology);
}
export const createOWLReasoner=createReasoner;
export function loadReasonerWithAxioms(source:string):void {loadOntologyWithAxioms(source);createReasoner();}
export const C=(iri:string)=>factory('owlClass',iri);
export const DT=(iri:string)=>factory('datatype',iri);
export const OP=(iri:string)=>factory('objectProperty',iri);
export const DP=(iri:string)=>factory('dataProperty',iri);
export const NI=(iri:string)=>factory('namedIndividual',iri);
export const NS_DT=(name:string)=>DT(NS+name);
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
export interface SourceMeta {id:string;file:string;startLine:number;endLine:number;sha256:string;assertions:number;configuration:Record<string,string|boolean>}
export function sourceTest(meta:SourceMeta,body:()=>void):void {
  if(process.env.HERMIT_SOURCE_CASE&&process.env.HERMIT_SOURCE_CASE!==meta.id)return;
  test(meta.id,()=>{
    activeReasoner=undefined;
    loadedOntology=undefined;
    activeConfiguration=process.env.HERMIT_SOURCE_CONFIGURATION?JSON.parse(process.env.HERMIT_SOURCE_CONFIGURATION) as Record<string,string|boolean>:meta.configuration;
    assert(activeConfiguration&&Object.values(activeConfiguration).every(v=>typeof v==='boolean'||typeof v==='string'),'invalid source configuration');
    assertionCount=0;
    try{
      body();assert.equal(assertionCount,meta.assertions,'translated assertion count differs');
      console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status:'pass',assertions:assertionCount}));
    }catch(error){
      const status=error instanceof assert.AssertionError?'assertion-failure':error instanceof AdapterNotSupportedError?'adapter-error':'runtime-error';
      console.log('HERMIT_RESULT '+JSON.stringify({id:meta.id,status,assertions:assertionCount,error:error instanceof Error?error.message:String(error)}));
      throw error;
    }finally{disposeActive();}
  });
}
