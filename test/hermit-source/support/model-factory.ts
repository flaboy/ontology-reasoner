import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
import {AssertionError} from 'node:assert';
import {FixtureOntology} from './fixture-ontology.ts';
import type {PrintWriter} from '../../../lib/cli/Writer.mjs';
import type {Node,NodeSet} from '../../../lib/reasoner/Node.mjs';
import * as library from '../../../lib/index.mjs';
import type {Reasoner as NativeReasoner} from '../../../lib/reasoner/Reasoner.mjs';
import {externalAxiom,externalClassExpression,externalObjectProperty,externalIndividual} from '../../../lib/owl/ExternalOntology.mjs';
import type {ConfigurationOptions} from '../../../lib/Configuration.mjs';
import type {OntologyDocument} from '../../../lib/structural/normalization-model.mjs';
import type {Atom} from '../../../lib/model/Atom.mjs';
import type {ModelTerm} from '../../../lib/model/Term.mjs';
import type {ResultNode,ResultNodeSet} from './query-results.ts';

export class AdapterNotSupportedError extends Error {}
export class EngineContractMismatchError extends Error {}
export class EngineRuntimeError extends Error {
  constructor(error:unknown){super(error instanceof Error?error.message:String(error),{cause:error});this.name='EngineRuntimeError';}
}
export const InferenceType=library.INFERENCE_TYPE;
export function factory(name:string,...args:unknown[]):unknown {
  const method:unknown=Reflect.get(library.E,name);
  if(typeof method!=='function')throw new AdapterNotSupportedError('missing model factory '+name);
  return Reflect.apply(method,library.E,args);
}
export function createModelReasoner(model:{getAxioms:()=>unknown[]},configuration:Record<string,string|boolean>={throwInconsistentOntologyException:false},runtime:ConfigurationOptions={}):Reasoner {
  const guarded=new Proxy(model,{get(target,key){
    const value:unknown=Reflect.get(target,key,target);
    if(typeof value!=='function'||!['getAxioms','getOntologyID'].includes(String(key)))return value;
    return (...args:unknown[])=>{
      try{return Reflect.apply(value,target,args);}
      catch(error){throw new AdapterNotSupportedError('fixture model callback '+String(key)+' failed',{cause:error});}
    };
  }});
  try{const native:OntologyDocument={getAxioms:()=>{try{return (model instanceof FixtureOntology?model.getImportsClosure().flatMap(ontology=>ontology.getAxioms()):guarded.getAxioms()).map(externalAxiom);}catch(error){if(error instanceof AdapterNotSupportedError)throw error;throw new AdapterNotSupportedError('fixture axiom conversion failed',{cause:error});}},getOntologyID:()=>{const method:unknown=Reflect.get(guarded,'getOntologyID');if(typeof method!=='function')return null;const value:unknown=Reflect.apply(method,guarded,[]);if(value===null||value===undefined)return null;if(typeof value==='object'&&'ontologyIRI' in value)return value.ontologyIRI===null||value.ontologyIRI===undefined?null:iri(value.ontologyIRI);return iri(value);}};const result=new Reasoner(library.createReasoner(native,{...sourceConfiguration(configuration),...runtime}));if(model instanceof FixtureOntology)for(const ontology of model.getImportsClosure())result.releaseWith(ontology.addChangeListener(change=>result.applyChange(change)));return result;}catch(error){
    if(error instanceof AssertionError||error instanceof RangeError&&/call stack|stack overflow/i.test(error.message))throw error;
    if(error instanceof AdapterNotSupportedError||error instanceof EngineContractMismatchError)throw error;
    throw new EngineRuntimeError(error);
  }
}

function sourceConfiguration(input:Readonly<Record<string,string|boolean>>):ConfigurationOptions {
 const configuration=new library.Configuration();
 for(const [key,value] of Object.entries(input)){
  switch(key){
   case 'throwInconsistentOntologyException':case 'bufferChanges':case 'useDisjunctionLearning':case 'ignoreUnsupportedDatatypes':case 'forceQuasiOrderClassification':if(typeof value!=='boolean')throw new AdapterNotSupportedError('boolean configuration expected');configuration[key]=value;break;
   case 'directBlockingType':{const actual=Object.values(library.DIRECT_BLOCKING_TYPE).find(candidate=>candidate===value);if(actual===undefined)throw new AdapterNotSupportedError('invalid direct blocking type');configuration.directBlockingType=actual;break;}
   case 'blockingStrategyType':{const actual=Object.values(library.BLOCKING_STRATEGY_TYPE).find(candidate=>candidate===value);if(actual===undefined)throw new AdapterNotSupportedError('invalid blocking strategy');configuration.blockingStrategyType=actual;break;}
   case 'blockingSignatureCacheType':{const actual=Object.values(library.BLOCKING_SIGNATURE_CACHE_TYPE).find(candidate=>candidate===value);if(actual===undefined)throw new AdapterNotSupportedError('invalid blocking cache');configuration.blockingSignatureCacheType=actual;break;}
   case 'existentialStrategyType':{const actual=Object.values(library.EXISTENTIAL_STRATEGY_TYPE).find(candidate=>candidate===value);if(actual===undefined)throw new AdapterNotSupportedError('invalid expansion strategy');configuration.existentialStrategyType=actual;break;}
   case 'freshEntityPolicy':{const actual=Object.values(library.FRESH_ENTITY_POLICY).find(candidate=>candidate===value);if(actual===undefined)throw new AdapterNotSupportedError('invalid fresh entity policy');configuration.freshEntityPolicy=actual;break;}
   case 'individualNodeSetPolicy':{const actual=Object.values(library.INDIVIDUAL_NODE_SET_POLICY).find(candidate=>candidate===value);if(actual===undefined)throw new AdapterNotSupportedError('invalid individual policy');configuration.individualNodeSetPolicy=actual;break;}
   default:throw new AdapterNotSupportedError('unported source configuration '+key);
  }
 }
 return configuration;
}
function named(value:unknown):library.OWLNamedIndividual {const individual=externalIndividual(value);if('nodeId' in individual)throw new AdapterNotSupportedError('named individual required');return individual;}
export class Reasoner {
 private readonly releases=new Set<()=>void>();
 readonly native:NativeReasoner;
 constructor(native:NativeReasoner){this.native=native;}
 answerQuery(queryAtoms:Atom[],answerTerms:ModelTerm[]):ModelTerm[][] {return this.native.answerQuery(queryAtoms,answerTerms);}
 getDLOntology(){return this.native.getDLOntology();}
 isConsistent():boolean{return this.native.isConsistent();}
 isSatisfiable(expression:unknown):boolean{return this.native.isSatisfiable(externalClassExpression(expression));}
 isEntailed(axiom:unknown):boolean{if(Array.isArray(axiom)||axiom instanceof Set){const values:Iterable<unknown>=axiom;return this.native.isEntailed([...values].map(externalAxiom));}return this.native.isEntailed(externalAxiom(axiom));}
 hasType(individual:unknown,concept:unknown,direct:boolean):boolean{return this.native.hasType(externalIndividual(individual),externalClassExpression(concept),direct);}
 printHierarchies(writer:PrintWriter,classes=true,objectProperties=true,dataProperties=true):void{this.native.printHierarchies(writer,classes,objectProperties,dataProperties);}
 classifyClasses(){return this.native.classifyClasses();}
 releaseWith(operation:()=>void):void{this.releases.add(operation);}
 dispose():void {try{for(const release of this.releases)release();this.releases.clear();}finally{this.native.dispose();}}
 getPrefixes(){return this.native.getPrefixes();}
 getDisjointObjectProperties(property:unknown):ResultNodeSet{return nodeSetResult(this.native.getDisjointObjectProperties(externalObjectProperty(property)),externalObjectProperty);}
 getObjectPropertyDomains(property:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getObjectPropertyDomains(externalObjectProperty(property),direct),namedClass);}
 getObjectPropertyRanges(property:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getObjectPropertyRanges(externalObjectProperty(property),direct),namedClass);}
 getDataPropertyDomains(property:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getDataPropertyDomains(dataProperty(property),direct),namedClass);}
 getSuperObjectProperties(property:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getSuperObjectProperties(externalObjectProperty(property),direct),externalObjectProperty);}
 getSubObjectProperties(property:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getSubObjectProperties(externalObjectProperty(property),direct),externalObjectProperty);}
 getEquivalentObjectProperties(property:unknown):ResultNode{return nodeResult(this.native.getEquivalentObjectProperties(externalObjectProperty(property)),externalObjectProperty);}
 getSuperDataProperties(property:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getSuperDataProperties(library.E.dataProperty(iri(property)),direct),dataProperty);}
 getSubDataProperties(property:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getSubDataProperties(library.E.dataProperty(iri(property)),direct),dataProperty);}
 getEquivalentDataProperties(property:unknown):ResultNode{return nodeResult(this.native.getEquivalentDataProperties(library.E.dataProperty(iri(property))),dataProperty);}
 getInstances(expression:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getInstances(externalClassExpression(expression),direct),named);}
 getSuperClasses(expression:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getSuperClasses(externalClassExpression(expression),direct),namedClass);}
 getSubClasses(expression:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getSubClasses(externalClassExpression(expression),direct),namedClass);}
 getDisjointClasses(expression:unknown):ResultNodeSet{return nodeSetResult(this.native.getDisjointClasses(externalClassExpression(expression)),namedClass);}
 getTypes(individual:unknown,direct:boolean):ResultNodeSet{return nodeSetResult(this.native.getTypes(externalIndividual(individual),direct),namedClass);}
 getDifferentIndividuals(individual:unknown):ResultNodeSet{return nodeSetResult(this.native.getDifferentIndividuals(named(individual)),named);}
 getDataPropertyValues(individual:unknown,property:unknown):Set<library.OWLLiteral>{return this.native.getDataPropertyValues(named(individual),dataProperty(property));}
 getObjectPropertyInstances(property:unknown):SourceIndividualMap{return new SourceIndividualMap(this.native.getObjectPropertyInstances(externalObjectProperty(property)));}
 getObjectPropertyValues(individual:unknown,property:unknown):ResultNodeSet{return nodeSetResult(this.native.getObjectPropertyValues(externalIndividual(individual),externalObjectProperty(property)),named);}
 getEquivalentClasses(expression:unknown):ResultNode{return nodeResult(this.native.getEquivalentClasses(externalClassExpression(expression)),namedClass);}
 getInverseObjectProperties(property:unknown):ResultNode{return nodeResult(this.native.getInverseObjectProperties(externalObjectProperty(property)),externalObjectProperty);}
 getSameIndividuals(individual:unknown):Node<library.OWLNamedIndividual>{return this.native.getSameIndividuals(named(individual));}
 getUnsatisfiableClasses():ResultNode{return nodeResult(this.native.getUnsatisfiableClasses(),namedClass);}
 applyChange(change:{axiom:unknown;isAdd:boolean}) {return this.native.applyChange({axiom:externalAxiom(change.axiom),isAdd:change.isAdd});}
 flush():void {this.native.flush();}
 canProcessPendingChangesIncrementally():boolean {return this.native.canProcessPendingChangesIncrementally();}
 precomputeInferences(...types:string[]):void {const native=types.map(type=>{const result=Object.values(library.INFERENCE_TYPE).find(value=>value===type);if(result===undefined)throw new AdapterNotSupportedError('unported inference type '+type);return result;});this.native.precomputeInferences(...native);}
 hasObjectPropertyRelationship(subject:unknown,property:unknown,object:unknown):boolean{return this.native.hasObjectPropertyRelationship(externalIndividual(subject),externalObjectProperty(property),externalIndividual(object));}
}
function iri(value:unknown):string {const result=library.E.iriString(value);if(result===null)throw new AdapterNotSupportedError('IRI expected');return result;}

function nodeResult<T,>(node:Node<T>,decode:(value:unknown)=>T):ResultNode {
 return {getEntities:()=>new Set<unknown>(node.getEntities()),contains:value=>node.contains(decode(value)),isEmpty:()=>node.isEmpty(),getSize:()=>node.getSize(),getRepresentativeElement:()=>node.getRepresentativeElement()};
}
function nodeSetResult<T,>(nodes:NodeSet<T>,decode:(value:unknown)=>T):ResultNodeSet {
 return {getFlattened:()=>new Set<unknown>(nodes.getFlattened()),getNodes:()=>new Set([...nodes.getNodes()].map(node=>nodeResult(node,decode))),containsEntity:value=>nodes.containsEntity(decode(value)),isEmpty:()=>nodes.isEmpty()};
}
const dataProperty=(value:unknown)=>library.E.dataProperty(iri(value));
function namedClass(value:unknown):library.OWLClass {const expression=externalClassExpression(value);if(expression.type!==OWLCode.OWLClass)throw new AdapterNotSupportedError('named class required');return expression;}

export function sourceIndividualNode(node: Node<library.OWLNamedIndividual>): ResultNode { return nodeResult(node, named); }

class SourceIndividualSet {
 readonly #values:ReadonlySet<library.OWLNamedIndividual>;
 constructor(values:ReadonlySet<library.OWLNamedIndividual>){this.#values=values;}
 size():number{return this.#values.size;}
 contains(value:unknown):boolean{return this.#values.has(named(value));}
}
export class SourceIndividualMap {
 readonly #values:ReadonlyMap<library.OWLNamedIndividual,Set<library.OWLNamedIndividual>>;
 constructor(values:ReadonlyMap<library.OWLNamedIndividual,Set<library.OWLNamedIndividual>>){this.#values=values;}
 size():number{return this.#values.size;}
 isEmpty():boolean{return this.#values.size===0;}
 containsKey(value:unknown):boolean{return this.#values.has(named(value));}
 get(value:unknown):SourceIndividualSet{const found=this.#values.get(named(value));if(found===undefined)throw new Error('Missing source map key');return new SourceIndividualSet(found);}
}
