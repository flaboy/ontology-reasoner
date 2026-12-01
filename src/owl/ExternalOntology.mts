import {Semantic as S,semanticCode} from './SemanticVocabulary.mjs';
import * as E from './OWLExpressions.mjs';
import {SWRLVariable,isVariable} from './SWRLModel.mjs';
import type {SWRLAtom,IndividualArgument,DataArgument} from './SWRLModel.mjs';
import type {InputAxiom,NormalizationEntity,OntologyDocument} from '../structural/normalization-model.mjs';
import type {ClausificationInput} from '../structural/OWLClausification.mjs';

/** External parser objects are decoded into actual native expressions before entering the engine. */
function field(value:unknown,key:PropertyKey):unknown {return value!==null&&(typeof value==='object'||typeof value==='function')?Reflect.get(value,key):undefined;}
function call(value:unknown,key:string):unknown {const method=field(value,key);return typeof method==='function'?Reflect.apply(method,value,[]):undefined;}
function iterable(value:unknown):value is Iterable<unknown> {return value!==null&&typeof value==='object'&&typeof field(value,Symbol.iterator)==='function';}
function items(value:unknown):unknown[] {if(!iterable(value))throw new TypeError('Expected an iterable parser field');return [...value];}
function get(value:unknown,key:string,getter?:string):unknown {return field(value,key)??(getter?call(value,getter):undefined);}
function iri(value:unknown):string {const result=E.iriString(value);if(result===null)throw new TypeError('Expected an IRI');return result;}
function tag(value:unknown):string|number|null {return E.exprType(value);}
function list(value:unknown,key:string):unknown[] {return items(get(value,key));}
function integer(value:unknown):number {const result=Number(value);if(!Number.isSafeInteger(result)||result<0)throw new TypeError('Invalid cardinality');return result;}
export function externalIndividual(value:unknown):E.Individual {
 const id=get(value,'nodeId','getID');
 if(id!==undefined||call(value,'isAnonymous')===true)return E.anonymousIndividual(String(id??value));
 return E.namedIndividual(iri(value));
}
export function externalLiteral(value:unknown):E.OWLLiteral {
 if(value instanceof E.OWLLiteral)return value;
 if(typeof value==='string'||typeof value==='number'||typeof value==='boolean'||typeof value==='bigint')return E.literal(value);
 const lexical=get(value,'lexicalValue','getLiteral');
 if(typeof lexical!=='string'&&typeof lexical!=='number'&&typeof lexical!=='boolean'&&typeof lexical!=='bigint')throw new TypeError('Invalid literal lexical value');
 const datatype=call(value,'getDatatypeIRI')??get(value,'datatype','getDatatype');
 const language=get(value,'lang','getLang');
 if(language!==null&&language!==undefined&&typeof language!=='string')throw new TypeError('Invalid literal language');
 return E.literal(lexical,datatype===null||datatype===undefined?null:iri(datatype),language??null);
}
export function externalObjectProperty(value:unknown):E.ObjectPropertyExpression {
 if(tag(value)===S.ObjectInverseOf)return E.objectInverseOf(externalObjectProperty(get(value,'property')??get(value,'operand')??get(value,'inverse')));
 return E.objectProperty(iri(value));
}
function dataProperty(value:unknown):E.OWLDataProperty {return E.dataProperty(iri(value));}
export function externalDataRange(value:unknown):E.DataRange {
 switch(tag(value)){
  case S.DataIntersectionOf:return E.dataIntersectionOf(list(value,'operands').map(externalDataRange));
  case S.DataUnionOf:return E.dataUnionOf(list(value,'operands').map(externalDataRange));
  case S.DataComplementOf:return E.dataComplementOf(externalDataRange(get(value,'operand')??get(value,'dataRange')));
  case S.DataOneOf:return E.dataOneOf(items(get(value,'operands')??get(value,'values','getValues')).map(externalLiteral));
  case S.DatatypeRestriction:return E.datatypeRestriction(E.datatype(iri(get(value,'datatype'))),items(get(value,'facetRestrictions')??[]).map(f=>({facet:iri(get(f,'facet')),value:externalLiteral(get(f,'value'))})));
  case S.Datatype:return E.datatype(iri(value));
  default:if(typeof value==='string')return E.datatype(value);throw new TypeError('Unsupported parser data-range shape');
 }
}
export function externalClassExpression(value:unknown):E.ClassExpression {
 const property=get(value,'property');const filler=get(value,'filler');
 switch(tag(value)){
  case S.OWLClass:case S.Class:return E.owlClass(iri(value));
  case S.ObjectIntersectionOf:return E.objectIntersectionOf(list(value,'operands').map(externalClassExpression));
  case S.ObjectUnionOf:return E.objectUnionOf(list(value,'operands').map(externalClassExpression));
  case S.ObjectComplementOf:return E.objectComplementOf(externalClassExpression(get(value,'operand')));
  case S.ObjectSomeValuesFrom:return E.objectSomeValuesFrom(externalObjectProperty(property),externalClassExpression(filler));
  case S.ObjectAllValuesFrom:return E.objectAllValuesFrom(externalObjectProperty(property),externalClassExpression(filler));
  case S.ObjectHasValue:return E.objectHasValue(externalObjectProperty(property),externalIndividual(filler??get(value,'value')));
  case S.ObjectOneOf:return E.objectOneOf(items(get(value,'operands')??get(value,'individuals')).map(externalIndividual));
  case S.ObjectHasSelf:return E.objectHasSelf(externalObjectProperty(property));
  case S.ObjectMinCardinality:return E.objectMinCardinality(integer(get(value,'cardinality')),externalObjectProperty(property),filler==null?null:externalClassExpression(filler));
  case S.ObjectMaxCardinality:return E.objectMaxCardinality(integer(get(value,'cardinality')),externalObjectProperty(property),filler==null?null:externalClassExpression(filler));
  case S.ObjectExactCardinality:return E.objectExactCardinality(integer(get(value,'cardinality')),externalObjectProperty(property),filler==null?null:externalClassExpression(filler));
  case S.DataSomeValuesFrom:return E.dataSomeValuesFrom(dataProperty(property),externalDataRange(filler));
  case S.DataAllValuesFrom:return E.dataAllValuesFrom(dataProperty(property),externalDataRange(filler));
  case S.DataHasValue:return E.dataHasValue(dataProperty(property),externalLiteral(get(value,'value')??filler));
  case S.DataMinCardinality:return E.dataMinCardinality(integer(get(value,'cardinality')),dataProperty(property),filler==null?null:externalDataRange(filler));
  case S.DataMaxCardinality:return E.dataMaxCardinality(integer(get(value,'cardinality')),dataProperty(property),filler==null?null:externalDataRange(filler));
  case S.DataExactCardinality:return E.dataExactCardinality(integer(get(value,'cardinality')),dataProperty(property),filler==null?null:externalDataRange(filler));
  default:if(typeof value==='string')return E.owlClass(value);throw new TypeError('Unsupported parser class-expression shape');
 }
}
function externalEntity(value:unknown):NormalizationEntity {
 const raw=get(value,'entityType','getEntityType')??tag(value);switch(typeof raw==='string'?semanticCode(raw):raw){
  case S.Class:case S.OWLClass:return E.owlClass(iri(value));
  case S.ObjectProperty:return E.objectProperty(iri(value));
  case S.DataProperty:return E.dataProperty(iri(value));
  case S.NamedIndividual:return E.namedIndividual(iri(value));
  case S.Datatype:return E.datatype(iri(value));
  case S.AnnotationProperty:return new E.OWLEntity(iri(value),E.EntityType.ANNOTATION_PROPERTY);
  default:throw new TypeError('Unsupported parser entity');
 }
}
function variable(value:unknown):SWRLVariable|null {if(!isVariable(value))return null;return new SWRLVariable(String(get(value,'name')??iri(get(value,'iri'))));}
function individualArgument(value:unknown):IndividualArgument {return variable(value)??externalIndividual(get(value,'individual')??value);}
function dataArgument(value:unknown):DataArgument {return variable(value)??externalLiteral(get(value,'literal')??value);}
function externalRuleAtom(value:unknown):SWRLAtom {
 const first=get(value,'arg1'),second=get(value,'arg2');
 switch(tag(value)){
  case 'ClassAtom':return {type:'ClassAtom',classExpression:externalClassExpression(get(value,'classExpression')),arg:individualArgument(get(value,'arg'))};
  case 'ObjectPropertyAtom':return {type:'ObjectPropertyAtom',property:externalObjectProperty(get(value,'property')),arg1:individualArgument(first),arg2:individualArgument(second)};
  case 'DataPropertyAtom':return {type:'DataPropertyAtom',property:dataProperty(get(value,'property')),arg1:individualArgument(first),arg2:dataArgument(second)};
  case 'SameAsAtom':return {type:'SameAsAtom',arg1:individualArgument(first),arg2:individualArgument(second)};
  case 'DifferentFromAtom':return {type:'DifferentFromAtom',arg1:individualArgument(first),arg2:individualArgument(second)};
  case 'DataRangeAtom':return {type:'DataRangeAtom',dataRange:externalDataRange(get(value,'dataRange')),arg:dataArgument(get(value,'arg'))};
  case 'BuiltInAtom':return {type:'BuiltInAtom',builtin:iri(get(value,'builtin')),args:list(value,'args').map(dataArgument)};
  default:throw new TypeError('Unsupported parser SWRL atom');
 }
}
export function externalAxiom(value:unknown):InputAxiom {
 const rawKind=get(value,'axiomType','getAxiomType'),kind=typeof rawKind==='string'?semanticCode(rawKind)??rawKind:rawKind;
 if(kind==='SWRLRule'||(iterable(get(value,'body'))&&iterable(get(value,'head'))))return {type:'SWRLRule',body:list(value,'body').map(externalRuleAtom),head:list(value,'head').map(externalRuleAtom)};
 const property=get(value,'property');
 switch(kind){
  case S.Declaration:return {axiomType:kind,entity:externalEntity(get(value,'entity'))};
  case S.SubClassOf:return {axiomType:kind,subClass:externalClassExpression(get(value,'subClass')),superClass:externalClassExpression(get(value,'superClass'))};
  case S.EquivalentClasses:return {axiomType:kind,classExpressions:list(value,'classExpressions').map(externalClassExpression)};
  case S.DisjointClasses:return {axiomType:kind,classExpressions:list(value,'classExpressions').map(externalClassExpression)};
  case S.DisjointUnion:return {axiomType:kind,owlClass:E.owlClass(iri(get(value,'owlClass'))),classExpressions:list(value,'classExpressions').map(externalClassExpression)};
  case S.SubObjectPropertyOf:return {axiomType:kind,subProperty:externalObjectProperty(get(value,'subProperty')),superProperty:externalObjectProperty(get(value,'superProperty'))};
  case S.SubObjectPropertyChainOf:return {axiomType:kind,propertyChain:list(value,'propertyChain').map(externalObjectProperty),superProperty:externalObjectProperty(get(value,'superProperty'))};
  case S.EquivalentObjectProperties:case S.DisjointObjectProperties:return {axiomType:kind,properties:list(value,'properties').map(externalObjectProperty)};
  case S.ObjectPropertyDomain:return {axiomType:kind,property:externalObjectProperty(property),domain:externalClassExpression(get(value,'domain'))};
  case S.ObjectPropertyRange:return {axiomType:kind,property:externalObjectProperty(property),range:externalClassExpression(get(value,'range'))};
  case S.InverseObjectProperties:return {axiomType:kind,firstProperty:externalObjectProperty(get(value,'firstProperty')??get(value,'property1')),secondProperty:externalObjectProperty(get(value,'secondProperty')??get(value,'property2'))};
  case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:case S.ReflexiveObjectProperty:case S.IrreflexiveObjectProperty:case S.SymmetricObjectProperty:case S.AsymmetricObjectProperty:case S.TransitiveObjectProperty:return {axiomType:kind,property:externalObjectProperty(property)};
  case S.SubDataPropertyOf:return {axiomType:kind,subProperty:dataProperty(get(value,'subProperty')),superProperty:dataProperty(get(value,'superProperty'))};
  case S.EquivalentDataProperties:case S.DisjointDataProperties:return {axiomType:kind,properties:list(value,'properties').map(dataProperty)};
  case S.DataPropertyDomain:return {axiomType:kind,property:dataProperty(property),domain:externalClassExpression(get(value,'domain'))};
  case S.DataPropertyRange:return {axiomType:kind,property:dataProperty(property),range:externalDataRange(get(value,'range'))};
  case S.FunctionalDataProperty:return {axiomType:kind,property:dataProperty(property)};
  case S.DatatypeDefinition:return {axiomType:kind,datatype:E.datatype(iri(get(value,'datatype'))),dataRange:externalDataRange(get(value,'dataRange'))};
  case S.HasKey:return {axiomType:kind,classExpression:externalClassExpression(get(value,'classExpression')),propertyExpressions:list(value,'propertyExpressions').map(p=>E.isDataProperty(p)?dataProperty(p):externalObjectProperty(p))};
  case S.SameIndividual:case S.DifferentIndividuals:return {axiomType:kind,individuals:list(value,'individuals').map(externalIndividual)};
  case S.ClassAssertion:return {axiomType:kind,classExpression:externalClassExpression(get(value,'classExpression')),individual:externalIndividual(get(value,'individual'))};
  case S.ObjectPropertyAssertion:case S.NegativeObjectPropertyAssertion:return {axiomType:kind,property:externalObjectProperty(property),subject:externalIndividual(get(value,'subject')),object:externalIndividual(get(value,'object'))};
  case S.DataPropertyAssertion:return {axiomType:kind,property:dataProperty(property),subject:externalIndividual(get(value,'subject')),object:externalLiteral(get(value,'literal')??get(value,'object'))};
  case S.NegativeDataPropertyAssertion:return {axiomType:kind,property:dataProperty(property),subject:externalIndividual(get(value,'subject')),object:externalLiteral(get(value,'literal')??get(value,'object'))};
  case S.AnnotationAssertion:return {axiomType:kind,property:iri(property),subject:iri(get(value,'subject')),value:iri(get(value,'value'))};
  case S.SubAnnotationPropertyOf:return {axiomType:kind,subProperty:iri(get(value,'subProperty')),superProperty:iri(get(value,'superProperty'))};
  case S.AnnotationPropertyDomain:return {axiomType:kind,property:iri(property),domain:iri(get(value,'domain'))};
  case S.AnnotationPropertyRange:return {axiomType:kind,property:iri(property),range:iri(get(value,'range'))};
  case 'ImportsDeclaration':return {axiomType:kind};
  default:throw new TypeError('Unsupported parser axiom: '+String(kind));
 }
}
export interface ExternalOntologyDocument extends OntologyDocument {
 readonly prefixes:ReadonlyMap<string,string>;
 getAxioms():InputAxiom[];
 getClassesInSignature():E.OWLClass[];
 getObjectPropertiesInSignature():E.OWLObjectProperty[];
 getDataPropertiesInSignature():E.OWLDataProperty[];
 getIndividualsInSignature():E.Individual[];
}
function document(value:unknown,cache=new Map<object,ExternalOntologyDocument>()):ExternalOntologyDocument {
 if(value===null||typeof value!=='object')throw new TypeError('Ontology document object required');const existing=cache.get(value);if(existing)return existing;
 const axioms=items(call(value,'getAxioms')??get(value,'_axioms')).map(externalAxiom);
 const id=call(value,'getOntologyID')??get(value,'id');const ontologyIRI=id==null?null:typeof id==='object'&&'ontologyIRI'in id?id.ontologyIRI==null?null:iri(id.ontologyIRI):iri(id);
 const prefixes=new Map<string,string>();const raw=call(value,'getPrefixes')??get(value,'prefixes')??get(value,'_prefixes');
 const entries:Iterable<readonly [unknown,unknown]>=raw instanceof Map?raw.entries():raw!==null&&typeof raw==='object'?Object.entries(raw):[];
 for(const [key,val] of entries)if(typeof key==='string'&&typeof val==='string')prefixes.set(key,val);
 const signature=(name:string):unknown[]=>{const values=call(value,name);return values==null?[]:items(values);};
 const result:ExternalOntologyDocument={prefixes,getAxioms:()=>axioms,getOntologyID:()=>ontologyIRI,getImportsClosure:()=>items(call(value,'getImportsClosure')??[]).map(imported=>document(imported,cache)),
 getClassesInSignature:()=>signature('getClassesInSignature').map(v=>E.owlClass(iri(v))),
 getObjectPropertiesInSignature:()=>signature('getObjectPropertiesInSignature').map(v=>E.objectProperty(iri(v))),
 getDataPropertiesInSignature:()=>signature('getDataPropertiesInSignature').map(dataProperty),
 getIndividualsInSignature:()=>signature('getIndividualsInSignature').map(externalIndividual)};cache.set(value,result);return result;
}
export function externalOntology(value:unknown):ClausificationInput {const cache=new Map<object,ExternalOntologyDocument>();return Array.isArray(value)?value.map(item=>document(item,cache)):document(value,cache);}
export interface ExternalOntologyLoader {loadFromFile(path:string):ExternalOntologyDocument;loadWithImports(path:string):ClausificationInput}
export interface ExternalParserModule {
 readonly OntologyLoader:new()=>ExternalOntologyLoader;
 constructModel(name:'SWRLVariable'|'SWRLRule'|'SWRLClassAtom'|'SWRLObjectPropertyAtom', ...args:unknown[]):unknown;
}
export function externalParserModule(value:unknown):ExternalParserModule {
 const constructor=field(value,'OntologyLoader')??field(field(value,'default'),'OntologyLoader');
 if(typeof constructor!=='function')throw new TypeError('Parser module does not provide OntologyLoader');
 const loaderConstructor=constructor;
 class NativeOntologyLoader implements ExternalOntologyLoader {
  private readonly raw:unknown;
  constructor(){this.raw=Reflect.construct(loaderConstructor,[]);}
  private load(name:string,path:string):ClausificationInput {const method=field(this.raw,name);if(typeof method!=='function')throw new TypeError('Parser loader method missing: '+name);const result:unknown=Reflect.apply(method,this.raw,[path]);return externalOntology(result);}
  loadFromFile(path:string):ExternalOntologyDocument { const method=field(this.raw,'loadFromFile'); if(typeof method!=='function')throw new TypeError('Parser loader method missing'); return document(Reflect.apply(method,this.raw,[path])); }
  loadWithImports(path:string):ClausificationInput{return this.load('loadWithImports',path);}
 }
 return {OntologyLoader:NativeOntologyLoader, constructModel(name,...args) { const ctor=field(value,name)??field(field(value,'default'),name); if(typeof ctor!=='function')throw new TypeError('Parser model constructor missing: '+name); return Reflect.construct(ctor,args); }};
}
