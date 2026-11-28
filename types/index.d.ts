/** Typed application-facing façade. Advanced tableau internals are not part of this contract. */
export interface IRI { toString():string }
export interface Entity<K extends string,T extends string> {
  readonly type:K;readonly entityType:T;readonly iri:string;
  getIRI():string|IRI; getEntityType():T; getShortForm():string;toString():string;
}
export type OWLClass=Entity<'OWLClass','Class'>;
export type OWLObjectProperty=Entity<'ObjectProperty','ObjectProperty'>;
export type OWLDataProperty=Entity<'DataProperty','DataProperty'>;
export type OWLNamedIndividual=Entity<'NamedIndividual','NamedIndividual'>;
export type OWLDatatype=Entity<'Datatype','Datatype'>;
export interface OWLAnonymousIndividual {readonly nodeId:string;isAnonymous():true;toString():string}
export type OWLIndividual=OWLNamedIndividual|OWLAnonymousIndividual;
export interface OWLObjectInverseOf {readonly type:'ObjectInverseOf';readonly property:OWLObjectProperty;toString():string}
export type ObjectPropertyExpression=OWLObjectProperty|OWLObjectInverseOf;
export interface Expression<K extends string> {readonly type:K;toString():string}
export type ClassExpression=OWLClass|Expression<
  'ObjectIntersectionOf'|'ObjectUnionOf'|'ObjectComplementOf'|'ObjectSomeValuesFrom'|'ObjectAllValuesFrom'|
  'ObjectHasValue'|'ObjectOneOf'|'ObjectHasSelf'|'ObjectMinCardinality'|'ObjectMaxCardinality'|'ObjectExactCardinality'|
  'DataSomeValuesFrom'|'DataAllValuesFrom'|'DataHasValue'|'DataMinCardinality'|'DataMaxCardinality'|'DataExactCardinality'>;
export type DataRange=OWLDatatype|Expression<'DataIntersectionOf'|'DataUnionOf'|'DataComplementOf'|'DataOneOf'|'DatatypeRestriction'>;
export interface OWLLiteral {
  readonly lexicalValue:string;readonly datatype:OWLDatatype|string|null;readonly lang:string|null;
  getLiteral():string;getLang():string|null;getDatatype():OWLDatatype|string|null;getDatatypeIRI():string;toString():string;
}
export interface OWLAxiom {readonly axiomType:string;readonly [field:string]:unknown}
export interface OntologyLike {getAxioms():Iterable<OWLAxiom>}
export type OntologyInput=OntologyLike|readonly OWLAxiom[]|readonly OntologyLike[];
export interface AxiomChange {axiom:OWLAxiom;isAdd:boolean}
export class Node<T> implements Iterable<T> {
  constructor(entities?:T|Iterable<T>);add(entity:T):this;getEntities():Set<T>;getEntitiesMinus(entity:T):Set<T>;
  getRepresentativeElement():T|null;getSize():number;isEmpty():boolean;isSingleton():boolean;contains(entity:T):boolean;
  [Symbol.iterator]():Iterator<T>;toString():string;
}
export class NodeSet<T> implements Iterable<Node<T>> {
  constructor(nodes?:Node<T>|Iterable<Node<T>>|T|Iterable<T>);addNode(node:Node<T>):this;
  getNodes():Set<Node<T>>;getFlattened():Set<T>;getEntitiesMinus(entity:T):Set<T>;
  isEmpty():boolean;isSingleton():boolean;containsEntity(entity:T):boolean;getNodeForEntity(entity:T):Node<T>|null;
  [Symbol.iterator]():Iterator<Node<T>>;toString():string;
}
export const FRESH_ENTITY_POLICY:Readonly<{ALLOW:'ALLOW';DISALLOW:'DISALLOW'}>;
export const INDIVIDUAL_NODE_SET_POLICY:Readonly<{BY_NAME:'BY_NAME';BY_SAME_AS:'BY_SAME_AS'}>;
export const DIRECT_BLOCKING_TYPE:Readonly<{SINGLE:'SINGLE';PAIR_WISE:'PAIR_WISE';OPTIMAL:'OPTIMAL'}>;
export const BLOCKING_STRATEGY_TYPE:Readonly<{ANYWHERE:'ANYWHERE';ANCESTOR:'ANCESTOR';COMPLEX_CORE:'COMPLEX_CORE';SIMPLE_CORE:'SIMPLE_CORE';OPTIMAL:'OPTIMAL'}>;
export const BLOCKING_SIGNATURE_CACHE_TYPE:Readonly<{CACHED:'CACHED';NOT_CACHED:'NOT_CACHED'}>;
export const EXISTENTIAL_STRATEGY_TYPE:Readonly<{CREATION_ORDER:'CREATION_ORDER';INDIVIDUAL_REUSE:'INDIVIDUAL_REUSE';EL:'EL'}>;
export const TABLEAU_MONITOR_TYPE:Readonly<{NONE:'NONE';TIMING:'TIMING';TIMING_WITH_PAUSE:'TIMING_WITH_PAUSE';DEBUGGER_NO_HISTORY:'DEBUGGER_NO_HISTORY';DEBUGGER_HISTORY_ON:'DEBUGGER_HISTORY_ON'}>;
export const INFERENCE_TYPE:Readonly<{CLASS_HIERARCHY:'CLASS_HIERARCHY';OBJECT_PROPERTY_HIERARCHY:'OBJECT_PROPERTY_HIERARCHY';DATA_PROPERTY_HIERARCHY:'DATA_PROPERTY_HIERARCHY';CLASS_ASSERTIONS:'CLASS_ASSERTIONS';OBJECT_PROPERTY_ASSERTIONS:'OBJECT_PROPERTY_ASSERTIONS';DATA_PROPERTY_ASSERTIONS:'DATA_PROPERTY_ASSERTIONS';SAME_INDIVIDUAL:'SAME_INDIVIDUAL';DIFFERENT_INDIVIDUALS:'DIFFERENT_INDIVIDUALS';DISJOINT_CLASSES:'DISJOINT_CLASSES'}>;
type Value<T>=T[keyof T];
export type InferenceType=Value<typeof INFERENCE_TYPE>;
export interface ConfigurationOptions {
  warningMonitor?:((message:string)=>void)|null;
  reasonerProgressMonitor?:{reasonerTaskStarted?(description:string):void;reasonerTaskProgressChanged?(step:number,total:number):void;reasonerTaskStopped?():void}|null;
  tableauMonitorType?:Value<typeof TABLEAU_MONITOR_TYPE>;
  directBlockingType?:Value<typeof DIRECT_BLOCKING_TYPE>;
  blockingStrategyType?:Value<typeof BLOCKING_STRATEGY_TYPE>;
  blockingSignatureCacheType?:Value<typeof BLOCKING_SIGNATURE_CACHE_TYPE>;
  existentialStrategyType?:Value<typeof EXISTENTIAL_STRATEGY_TYPE>;
  individualNodeSetPolicy?:Value<typeof INDIVIDUAL_NODE_SET_POLICY>;
  freshEntityPolicy?:Value<typeof FRESH_ENTITY_POLICY>;
  ignoreUnsupportedDatatypes?:boolean;useDisjunctionLearning?:boolean;bufferChanges?:boolean;
  throwInconsistentOntologyException?:boolean;forceQuasiOrderClassification?:boolean;individualTaskTimeout?:number;
  monitor?:object|null;monitorOptions?:object|null;parameters?:Map<string,unknown>;prepareReasonerInferences?:PrepareReasonerInferences|null;
}
export class Configuration implements ConfigurationOptions {
  constructor(overrides?:ConfigurationOptions);
  warningMonitor:ConfigurationOptions['warningMonitor'];
  tableauMonitorType:Value<typeof TABLEAU_MONITOR_TYPE>;directBlockingType:Value<typeof DIRECT_BLOCKING_TYPE>;
  blockingStrategyType:Value<typeof BLOCKING_STRATEGY_TYPE>;blockingSignatureCacheType:Value<typeof BLOCKING_SIGNATURE_CACHE_TYPE>;
  existentialStrategyType:Value<typeof EXISTENTIAL_STRATEGY_TYPE>;individualNodeSetPolicy:Value<typeof INDIVIDUAL_NODE_SET_POLICY>;
  freshEntityPolicy:Value<typeof FRESH_ENTITY_POLICY>;individualTaskTimeout:number;bufferChanges:boolean;
  throwInconsistentOntologyException:boolean;ignoreUnsupportedDatatypes:boolean;useDisjunctionLearning:boolean;forceQuasiOrderClassification:boolean;
  parameters:Map<string,unknown>;clone():Configuration;getTimeOut():number;getFreshEntityPolicy():Value<typeof FRESH_ENTITY_POLICY>;
  getIndividualNodeSetPolicy():Value<typeof INDIVIDUAL_NODE_SET_POLICY>;
}
export class PrepareReasonerInferences {
  constructor(overrides?:Partial<PrepareReasonerInferences>);
  classClassificationRequired:boolean;objectPropertyClassificationRequired:boolean;dataPropertyClassificationRequired:boolean;
  objectPropertyDomainsRequired:boolean;objectPropertyRangesRequired:boolean;realisationRequired:boolean;
  objectPropertyRealisationRequired:boolean;dataPropertyRealisationRequired:boolean;sameAs:boolean;
}
export class Reasoner {
  constructor(ontology:OntologyInput,configuration?:ConfigurationOptions);
  dispose():void;interrupt():void;getReasonerName():string;getReasonerVersion():string;getRootOntology():OntologyInput;
  getDataFactory():typeof E;getConfiguration():Configuration;getBufferingMode():'BUFFERING'|'NON_BUFFERING';getTimeOut():number;
  isConsistent():boolean;isSatisfiable(expression:ClassExpression):boolean;isSubClassOf(sub:ClassExpression,sup:ClassExpression):boolean;
  isEntailed(axiom:OWLAxiom|OWLAxiom[]|Set<OWLAxiom>):boolean;isEntailmentCheckingSupported(axiomType:string):boolean;
  classify():void;classifyClasses():void;classifyObjectProperties():void;classifyDataProperties():void;realise():void;realiseObjectProperties():void;
  getTopClassNode():Node<OWLClass>;getBottomClassNode():Node<OWLClass>;getUnsatisfiableClasses():Node<OWLClass>;
  getEquivalentClasses(expression:ClassExpression):Node<OWLClass>;
  getSuperClasses(expression:ClassExpression,direct:boolean):NodeSet<OWLClass>;getSubClasses(expression:ClassExpression,direct:boolean):NodeSet<OWLClass>;
  getDisjointClasses(expression:ClassExpression):NodeSet<OWLClass>;
  getTopObjectPropertyNode():Node<ObjectPropertyExpression>;getBottomObjectPropertyNode():Node<ObjectPropertyExpression>;
  getSuperObjectProperties(property:ObjectPropertyExpression,direct:boolean):NodeSet<ObjectPropertyExpression>;
  getSubObjectProperties(property:ObjectPropertyExpression,direct:boolean):NodeSet<ObjectPropertyExpression>;
  getEquivalentObjectProperties(property:ObjectPropertyExpression):Node<ObjectPropertyExpression>;getInverseObjectProperties(property:ObjectPropertyExpression):Node<ObjectPropertyExpression>;
  getObjectPropertyDomains(property:ObjectPropertyExpression,direct:boolean):NodeSet<OWLClass>;getObjectPropertyRanges(property:ObjectPropertyExpression,direct:boolean):NodeSet<OWLClass>;
  getDisjointObjectProperties(property:ObjectPropertyExpression):NodeSet<ObjectPropertyExpression>;
  getTopDataPropertyNode():Node<OWLDataProperty>;getBottomDataPropertyNode():Node<OWLDataProperty>;
  getSuperDataProperties(property:OWLDataProperty,direct:boolean):NodeSet<OWLDataProperty>;getSubDataProperties(property:OWLDataProperty,direct:boolean):NodeSet<OWLDataProperty>;
  getEquivalentDataProperties(property:OWLDataProperty):Node<OWLDataProperty>;getDataPropertyDomains(property:OWLDataProperty,direct:boolean):NodeSet<OWLClass>;
  getDisjointDataProperties(property:OWLDataProperty):NodeSet<OWLDataProperty>;
  hasType(individual:OWLIndividual,type:ClassExpression,direct:boolean):boolean;getTypes(individual:OWLIndividual,direct:boolean):NodeSet<OWLClass>;
  getInstances(expression:ClassExpression,direct:boolean):NodeSet<OWLNamedIndividual>;
  isSameIndividual(a:OWLIndividual,b:OWLIndividual):boolean;
  /** Current fork returns NodeSet; HermiT's Node contract remains an audited gap. */
  getSameIndividuals(individual:OWLIndividual):NodeSet<OWLNamedIndividual>;
  getDifferentIndividuals(individual:OWLNamedIndividual):NodeSet<OWLNamedIndividual>;
  getObjectPropertyValues(individual:OWLIndividual,property:ObjectPropertyExpression):NodeSet<OWLNamedIndividual>;
  getObjectPropertyInstances(property:ObjectPropertyExpression):Map<OWLNamedIndividual,Set<OWLNamedIndividual>>;
  hasObjectPropertyRelationship(subject:OWLIndividual,property:ObjectPropertyExpression,object:OWLIndividual):boolean;
  getDataPropertyValues(individual:OWLIndividual,property:OWLDataProperty):Set<OWLLiteral>;
  hasDataPropertyRelationship(subject:OWLIndividual,property:OWLDataProperty,value:OWLLiteral):boolean;
  precomputeInferences(...types:InferenceType[]):void;isPrecomputed(type:InferenceType):boolean;getPrecomputableInferenceTypes():InferenceType[];
  applyChange(change:AxiomChange):void;applyChanges(changes:Iterable<AxiomChange>):void;flush():void;
  getPendingAxiomAdditions():OWLAxiom[];getPendingAxiomRemovals():OWLAxiom[];getPendingChanges():AxiomChange[];
  canProcessPendingChangesIncrementally():boolean;
}
export function createReasoner(ontology:OntologyInput,configuration?:ConfigurationOptions,options?:{bufferChanges?:boolean}):Reasoner;
export function createNonBufferingReasoner(ontology:OntologyInput,configuration?:ConfigurationOptions):Reasoner;
export class InconsistentOntologyException extends Error {}
export class FreshEntitiesException extends Error {constructor(entities:Iterable<unknown>)}
export const REASONER_NAME:string;
export const REASONER_VERSION:string;
export namespace E {
  function owlClass(iri:string):OWLClass;
  function objectProperty(iri:string):OWLObjectProperty;
  function dataProperty(iri:string):OWLDataProperty;
  function namedIndividual(iri:string):OWLNamedIndividual;
  function datatype(iri:string):OWLDatatype;
  function anonymousIndividual(id:string):OWLAnonymousIndividual;
  function literal(value:string,datatype?:OWLDatatype|string|null,lang?:string|null):OWLLiteral;
  function owlThing():OWLClass;function owlNothing():OWLClass;function topDatatype():OWLDatatype;
  function topObjectProperty():OWLObjectProperty;function bottomObjectProperty():OWLObjectProperty;
  function topDataProperty():OWLDataProperty;function bottomDataProperty():OWLDataProperty;
  function objectInverseOf(property:ObjectPropertyExpression):ObjectPropertyExpression;
  function objectIntersectionOf(operands:ClassExpression[]):ClassExpression;function objectUnionOf(operands:ClassExpression[]):ClassExpression;
  function objectComplementOf(operand:ClassExpression):ClassExpression;
  function objectSomeValuesFrom(property:ObjectPropertyExpression,filler:ClassExpression):ClassExpression;
  function objectAllValuesFrom(property:ObjectPropertyExpression,filler:ClassExpression):ClassExpression;
  function objectHasValue(property:ObjectPropertyExpression,value:OWLIndividual):ClassExpression;
  function objectOneOf(individuals:OWLIndividual[]):ClassExpression;function objectHasSelf(property:ObjectPropertyExpression):ClassExpression;
  function objectMinCardinality(cardinality:number,property:ObjectPropertyExpression,filler?:ClassExpression):ClassExpression;
  function objectMaxCardinality(cardinality:number,property:ObjectPropertyExpression,filler?:ClassExpression):ClassExpression;
  function objectExactCardinality(cardinality:number,property:ObjectPropertyExpression,filler?:ClassExpression):ClassExpression;
  function dataSomeValuesFrom(property:OWLDataProperty,filler:DataRange):ClassExpression;
  function dataAllValuesFrom(property:OWLDataProperty,filler:DataRange):ClassExpression;
  function dataHasValue(property:OWLDataProperty,value:OWLLiteral):ClassExpression;
  function dataMinCardinality(cardinality:number,property:OWLDataProperty,filler?:DataRange):ClassExpression;
  function dataMaxCardinality(cardinality:number,property:OWLDataProperty,filler?:DataRange):ClassExpression;
  function dataExactCardinality(cardinality:number,property:OWLDataProperty,filler?:DataRange):ClassExpression;
  function dataIntersectionOf(operands:DataRange[]):DataRange;function dataUnionOf(operands:DataRange[]):DataRange;
  function dataComplementOf(operand:DataRange):DataRange;function dataOneOf(values:OWLLiteral[]):DataRange;
  function datatypeRestriction(datatype:OWLDatatype,facets:{facet:string;value:OWLLiteral}[]):DataRange;
  function subclassOf(sub:ClassExpression,sup:ClassExpression):OWLAxiom;
  function equivalentClasses(expressions:ClassExpression[]):OWLAxiom;function disjointClasses(expressions:ClassExpression[]):OWLAxiom;
  function disjointUnion(definedClass:OWLClass,expressions:ClassExpression[]):OWLAxiom;
  function classAssertion(expression:ClassExpression,individual:OWLIndividual):OWLAxiom;
  function objectPropertyAssertion(property:ObjectPropertyExpression,subject:OWLIndividual,object:OWLIndividual):OWLAxiom;
  function negativeObjectPropertyAssertion(property:ObjectPropertyExpression,subject:OWLIndividual,object:OWLIndividual):OWLAxiom;
  function dataPropertyAssertion(property:OWLDataProperty,subject:OWLIndividual,value:OWLLiteral):OWLAxiom;
  function negativeDataPropertyAssertion(property:OWLDataProperty,subject:OWLIndividual,value:OWLLiteral):OWLAxiom;
  function sameIndividual(individuals:OWLIndividual[]):OWLAxiom;function differentIndividuals(individuals:OWLIndividual[]):OWLAxiom;
  function hasKey(expression:ClassExpression,properties:(ObjectPropertyExpression|OWLDataProperty)[]):OWLAxiom;
  function structuralKey(value:unknown):string;function exprEquals(a:unknown,b:unknown):boolean;
}
export {E as OWLExpressions};
