import {Semantic as S,semanticCode,semanticName} from './SemanticVocabulary.mjs';
// Native OWL/XML structural mapping, following https://www.w3.org/TR/owl2-xml-serialization/.
// XML parsing performs no I/O; import resolution is owned by the ontology manager.
import * as E from './OWLExpressions.mjs';
import {readXMLDocument,xmlAttribute,xmlElements,xmlText,resolveXMLIRI,XML_NAMESPACE,isXMLNCName} from './XMLDocument.mjs';
import type {XMLElement,XMLReadOptions} from './XMLDocument.mjs';
import type {NormalizationAxiom,OntologyDocument,NormalizationEntity} from '../structural/normalization-model.mjs';
export type AnnotatedXMLAxiom=NormalizationAxiom&{readonly annotations?:readonly E.OWLAnnotation[]};
export interface OWLXMLDocument extends OntologyDocument {
 getAxioms():AnnotatedXMLAxiom[];
 getOntologyID():{ontologyIRI:string|null;anonymousID?:string};
 getImports():string[];getVersionIRI():string|null;getAnnotations():E.OWLAnnotation[];
}
export type DeclarationXMLDocument=OWLXMLDocument;
export function readOWLXML(input:string,options:XMLReadOptions={}):OWLXMLDocument{
 const root=readXMLDocument(input,options),scope='urn:ontology-reasoner:xml:'+crypto.randomUUID();
 const fail=(message:string):never=>{throw new SyntaxError(message);};
 const attr=(element:XMLElement,name:string)=>xmlAttribute(element,'',name);
 const requireAttr=(element:XMLElement,name:string):string=>attr(element,name)??fail('Missing OWL/XML '+name);
 const iri=(value:string,element:XMLElement)=>resolveXMLIRI(value,element.baseIRI);
 function children(element:XMLElement,attributes:readonly string[]=[],text=false):XMLElement[]{
  if(element.namespaceURI!==E.OWL_NS)fail('Foreign OWL/XML element '+element.qualifiedName);
  for(const attribute of element.attributes)if(!(attribute.namespaceURI===XML_NAMESPACE&&['base','lang'].includes(attribute.localName))&&!(attribute.namespaceURI===''&&attributes.includes(attribute.localName))&&!(element===root&&attribute.namespaceURI==='http://www.w3.org/2001/XMLSchema-instance'&&attribute.localName==='schemaLocation'))fail('Unexpected OWL/XML attribute '+attribute.qualifiedName);
  if(!text&&element.children.some(value=>typeof value==='string'&&value.trim()!==''))fail('Unexpected OWL/XML text in '+element.localName);
  return xmlElements(element);
 }
 if(root.localName!=='Ontology')fail('OWL/XML ontology element required');
 const nodes=children(root,['ontologyIRI','versionIRI']),prefixes=new Map<string,string>();
 for(const node of nodes)if(node.localName==='Prefix'){
  if(children(node,['name','IRI']).length)fail('Malformed OWL/XML prefix');
  const name=requireAttr(node,'name');if(name!==''&&!isXMLNCName(name))fail('Invalid OWL/XML prefix name');
  if(prefixes.has(name))fail('Duplicate OWL/XML prefix');prefixes.set(name,iri(requireAttr(node,'IRI'),node));
 }
 function abbreviated(value:string):string{
  const colon=value.indexOf(':');if(colon<0)fail('Invalid OWL/XML abbreviated IRI');
  const prefix=prefixes.get(value.slice(0,colon));if(prefix===undefined)return fail('Unknown OWL/XML prefix');return prefix+value.slice(colon+1);
 }
 function entityIRI(node:XMLElement):string{
  if(children(node,['IRI','abbreviatedIRI']).length)fail('Malformed OWL/XML entity');
  const full=attr(node,'IRI'),short=attr(node,'abbreviatedIRI');if((full===null)===(short===null))fail('Exactly one OWL/XML entity IRI required');
  return full!==null?iri(full,node):abbreviated(short!);
 }
 function requireName(node:XMLElement,name:string|number):void{if(node.localName!==(typeof name==='number'?semanticName(name):name))fail('Expected OWL/XML '+name);}
 function count(node:XMLElement,values:readonly XMLElement[],minimum:number,maximum=minimum):void{if(values.length<minimum||values.length>maximum)fail('Invalid OWL/XML '+node.localName+' arity');}
 function at(values:readonly XMLElement[],index:number):XMLElement{return values[index]??fail('Missing OWL/XML operand');}
 function dataProperty(node:XMLElement):E.OWLDataProperty{requireName(node,S.DataProperty);return E.dataProperty(entityIRI(node));}
 function datatype(node:XMLElement):E.OWLDatatype{requireName(node,S.Datatype);return E.datatype(entityIRI(node));}
 function namedClass(node:XMLElement):E.OWLClass{requireName(node,S.Class);return E.owlClass(entityIRI(node));}
 function annotationProperty(node:XMLElement):string{requireName(node,S.AnnotationProperty);return entityIRI(node);}
 function objectProperty(node:XMLElement):E.ObjectPropertyExpression{
  if(semanticCode(node.localName)===S.ObjectProperty)return E.objectProperty(entityIRI(node));
  requireName(node,S.ObjectInverseOf);const values=children(node);count(node,values,1);requireName(at(values,0),S.ObjectProperty);return E.objectInverseOf(E.objectProperty(entityIRI(at(values,0))));
 }
 const anonymous=new Map<string,E.OWLAnonymousIndividual>();
 function individual(node:XMLElement):E.Individual{
  if(semanticCode(node.localName)===S.NamedIndividual)return E.namedIndividual(entityIRI(node));
  requireName(node,'AnonymousIndividual');count(node,children(node,['nodeID']),0);const id=requireAttr(node,'nodeID');if(!isXMLNCName(id))fail('Invalid OWL/XML nodeID');let value=anonymous.get(id);if(value===undefined){value=E.anonymousIndividual(scope+':'+id);anonymous.set(id,value);}return value;
 }
 function literal(node:XMLElement):E.OWLLiteral{
  requireName(node,'Literal');count(node,children(node,['datatypeIRI'],true),0);const type=attr(node,'datatypeIRI'),language=xmlAttribute(node,XML_NAMESPACE,'lang');
  if(type!==null&&language!==null)fail('OWL/XML literal cannot specify both datatypeIRI and xml:lang');
  if(language!==null&&!/^[A-Za-z]+(?:-[A-Za-z0-9]+)*$/.test(language))fail('Invalid OWL/XML literal language');
  return E.literal(xmlText(node),type===null?null:iri(type,node),language===null?null:language.toLowerCase());
 }
 function range(node:XMLElement):E.DataRange{
  if(semanticCode(node.localName)===S.Datatype)return datatype(node);
  const values=children(node);
  const type=semanticCode(node.localName);switch(type){
   case S.DataIntersectionOf:case S.DataUnionOf:count(node,values,2,Infinity);return semanticCode(node.localName)===S.DataIntersectionOf?E.dataIntersectionOf(values.map(range)):E.dataUnionOf(values.map(range));
   case S.DataComplementOf:count(node,values,1);return E.dataComplementOf(range(at(values,0)));
   case S.DataOneOf:count(node,values,1,Infinity);return E.dataOneOf(values.map(literal));
   case S.DatatypeRestriction:{
    count(node,values,2,Infinity);const type=datatype(at(values,0)),facets=values.slice(1).map(value=>{requireName(value,'FacetRestriction');const arguments_=children(value,['facet']);count(value,arguments_,1);return {facet:iri(requireAttr(value,'facet'),value),value:literal(at(arguments_,0))};});return E.datatypeRestriction(type,facets);
   }
   default:return fail('Unsupported OWL/XML data range '+node.localName);
  }
 }
 function cardinality(node:XMLElement):number{
  const lexical=requireAttr(node,'cardinality').replace(/^[\x20\t\r\n]+|[\x20\t\r\n]+$/g,'');if(!/^[+-]?[0-9]+$/.test(lexical))fail('Invalid OWL/XML cardinality');const value=Number(lexical);if(!Number.isSafeInteger(value)||value<0)fail('OWL/XML cardinality exceeds the exact non-negative integer range');return value===0?0:value;
 }
 function cls(node:XMLElement):E.ClassExpression{
  if(semanticCode(node.localName)===S.Class)return namedClass(node);
  const isCardinality=/^(Object|Data)(Min|Max|Exact)Cardinality$/.test(node.localName),values=children(node,isCardinality?['cardinality']:[]);
  const type=semanticCode(node.localName);switch(type){
   case S.ObjectIntersectionOf:case S.ObjectUnionOf:count(node,values,2,Infinity);return semanticCode(node.localName)===S.ObjectIntersectionOf?E.objectIntersectionOf(values.map(cls)):E.objectUnionOf(values.map(cls));
   case S.ObjectComplementOf:count(node,values,1);return E.objectComplementOf(cls(at(values,0)));
   case S.ObjectOneOf:count(node,values,1,Infinity);return E.objectOneOf(values.map(individual));
   case S.ObjectSomeValuesFrom:case S.ObjectAllValuesFrom:count(node,values,2);return semanticCode(node.localName)===S.ObjectSomeValuesFrom?E.objectSomeValuesFrom(objectProperty(at(values,0)),cls(at(values,1))):E.objectAllValuesFrom(objectProperty(at(values,0)),cls(at(values,1)));
   case S.ObjectHasValue:count(node,values,2);return E.objectHasValue(objectProperty(at(values,0)),individual(at(values,1)));
   case S.ObjectHasSelf:count(node,values,1);return E.objectHasSelf(objectProperty(at(values,0)));
   case S.ObjectMinCardinality:case S.ObjectMaxCardinality:case S.ObjectExactCardinality:{
    count(node,values,1,2);const n=cardinality(node),property=objectProperty(at(values,0)),filler=values[1]===undefined?undefined:cls(values[1]);return semanticCode(node.localName)===S.ObjectMinCardinality?E.objectMinCardinality(n,property,filler):semanticCode(node.localName)===S.ObjectMaxCardinality?E.objectMaxCardinality(n,property,filler):E.objectExactCardinality(n,property,filler);
   }
   case S.DataSomeValuesFrom:case S.DataAllValuesFrom:{
    count(node,values,2);return semanticCode(node.localName)===S.DataSomeValuesFrom?E.dataSomeValuesFrom(dataProperty(at(values,0)),range(at(values,1))):E.dataAllValuesFrom(dataProperty(at(values,0)),range(at(values,1)));
   }
   case S.DataHasValue:count(node,values,2);return E.dataHasValue(dataProperty(at(values,0)),literal(at(values,1)));
   case S.DataMinCardinality:case S.DataMaxCardinality:case S.DataExactCardinality:{
    count(node,values,1,2);const n=cardinality(node),property=dataProperty(at(values,0)),filler=values[1]===undefined?undefined:range(values[1]);return semanticCode(node.localName)===S.DataMinCardinality?E.dataMinCardinality(n,property,filler):semanticCode(node.localName)===S.DataMaxCardinality?E.dataMaxCardinality(n,property,filler):E.dataExactCardinality(n,property,filler);
   }
   default:return fail('Unsupported OWL/XML class expression '+node.localName);
  }
 }
 function iriValue(node:XMLElement):string{
  if(node.localName!=='IRI'&&node.localName!=='AbbreviatedIRI')return fail('Expected OWL/XML IRI value');count(node,children(node,[],true),0);return node.localName==='IRI'?iri(xmlText(node).trim(),node):abbreviated(xmlText(node).trim());
 }
 function annotationValue(node:XMLElement):string|E.OWLLiteral|E.OWLAnonymousIndividual{
  if(node.localName==='Literal')return literal(node);
  if(node.localName==='AnonymousIndividual'){const value=individual(node);if(!(value instanceof E.OWLAnonymousIndividual))return fail('Expected anonymous annotation value');return value;}
  return iriValue(node);
 }
 function annotations(node:XMLElement):{values:XMLElement[];annotations:E.OWLAnnotation[]}{
  const values=children(node),nested:E.OWLAnnotation[]=[];let offset=0;while(values[offset]?.localName==='Annotation'){nested.push(annotation(at(values,offset)));offset++;}
  if(values.slice(offset).some(value=>value.localName==='Annotation'))fail('OWL/XML annotations must precede operands');return {values:values.slice(offset),annotations:nested};
 }
 function annotation(node:XMLElement):E.OWLAnnotation{
  requireName(node,'Annotation');const parts=annotations(node);count(node,parts.values,2);return {property:annotationProperty(at(parts.values,0)),value:annotationValue(at(parts.values,1)),annotations:parts.annotations};
 }
 function entity(node:XMLElement):NormalizationEntity{
  const type=semanticCode(node.localName);switch(type){case S.Class:return namedClass(node);case S.ObjectProperty:return E.objectProperty(entityIRI(node));case S.DataProperty:return dataProperty(node);case S.Datatype:return datatype(node);case S.NamedIndividual:return E.namedIndividual(entityIRI(node));case S.AnnotationProperty:return new E.OWLEntity(annotationProperty(node),S.AnnotationProperty);default:return fail('Invalid OWL/XML declaration entity');}
 }
 function axiom(node:XMLElement):AnnotatedXMLAxiom{
  const parts=annotations(node),values=parts.values;
  const exact=(n:number)=>count(node,values,n),many=(n:number)=>count(node,values,n,Infinity);
  const classAt=(n:number)=>cls(at(values,n)),objectAt=(n:number)=>objectProperty(at(values,n)),dataAt=(n:number)=>dataProperty(at(values,n)),individualAt=(n:number)=>individual(at(values,n));
  let result:NormalizationAxiom;
  const type=semanticCode(node.localName);switch(type){
   case S.Declaration:exact(1);result={axiomType:S.Declaration,entity:entity(at(values,0))};break;
   case S.SubClassOf:exact(2);result=E.subclassOf(classAt(0),classAt(1));break;
   case S.EquivalentClasses:case S.DisjointClasses:many(2);result=semanticCode(node.localName)===S.EquivalentClasses?E.equivalentClasses(values.map(cls)):E.disjointClasses(values.map(cls));break;
   case S.DisjointUnion:many(3);result=E.disjointUnion(namedClass(at(values,0)),values.slice(1).map(cls));break;
   case S.SubObjectPropertyOf:{
    exact(2);const first=at(values,0);if(first.localName==='ObjectPropertyChain'){const chain=children(first);count(first,chain,2,Infinity);result={axiomType:S.SubObjectPropertyChainOf,propertyChain:chain.map(objectProperty),superProperty:objectAt(1)};}else result={axiomType:S.SubObjectPropertyOf,subProperty:objectAt(0),superProperty:objectAt(1)};break;
   }
   case S.EquivalentObjectProperties:case S.DisjointObjectProperties:many(2);result={axiomType:type,properties:values.map(objectProperty)};break;
   case S.InverseObjectProperties:exact(2);result={axiomType:S.InverseObjectProperties,firstProperty:objectAt(0),secondProperty:objectAt(1)};break;
   case S.ObjectPropertyDomain:exact(2);result={axiomType:S.ObjectPropertyDomain,property:objectAt(0),domain:classAt(1)};break;
   case S.ObjectPropertyRange:exact(2);result={axiomType:S.ObjectPropertyRange,property:objectAt(0),range:classAt(1)};break;
   case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:case S.ReflexiveObjectProperty:case S.IrreflexiveObjectProperty:case S.SymmetricObjectProperty:case S.AsymmetricObjectProperty:case S.TransitiveObjectProperty:exact(1);result={axiomType:type,property:objectAt(0)};break;
   case S.SubDataPropertyOf:exact(2);result={axiomType:S.SubDataPropertyOf,subProperty:dataAt(0),superProperty:dataAt(1)};break;
   case S.EquivalentDataProperties:case S.DisjointDataProperties:many(2);result={axiomType:type,properties:values.map(dataProperty)};break;
   case S.DataPropertyDomain:exact(2);result={axiomType:S.DataPropertyDomain,property:dataAt(0),domain:classAt(1)};break;
   case S.DataPropertyRange:exact(2);result={axiomType:S.DataPropertyRange,property:dataAt(0),range:range(at(values,1))};break;
   case S.FunctionalDataProperty:exact(1);result={axiomType:S.FunctionalDataProperty,property:dataAt(0)};break;
   case S.DatatypeDefinition:exact(2);result={axiomType:S.DatatypeDefinition,datatype:datatype(at(values,0)),dataRange:range(at(values,1))};break;
   case S.HasKey:many(1);result=E.hasKey(classAt(0),values.slice(1).map(value=>semanticCode(value.localName)===S.DataProperty?dataProperty(value):objectProperty(value)));break;
   case S.SameIndividual:case S.DifferentIndividuals:many(2);result=semanticCode(node.localName)===S.SameIndividual?E.sameIndividual(values.map(individual)):E.differentIndividuals(values.map(individual));break;
   case S.ClassAssertion:exact(2);result=E.classAssertion(classAt(0),individualAt(1));break;
   case S.ObjectPropertyAssertion:case S.NegativeObjectPropertyAssertion:exact(3);result=semanticCode(node.localName)===S.ObjectPropertyAssertion?E.objectPropertyAssertion(objectAt(0),individualAt(1),individualAt(2)):E.negativeObjectPropertyAssertion(objectAt(0),individualAt(1),individualAt(2));break;
   case S.DataPropertyAssertion:case S.NegativeDataPropertyAssertion:exact(3);result=semanticCode(node.localName)===S.DataPropertyAssertion?E.dataPropertyAssertion(dataAt(0),individualAt(1),literal(at(values,2))):E.negativeDataPropertyAssertion(dataAt(0),individualAt(1),literal(at(values,2)));break;
   case S.AnnotationAssertion:{
    exact(3);const subject=at(values,1),subjectValue=subject.localName==='AnonymousIndividual'?individual(subject):iriValue(subject);if(typeof subjectValue!=='string'&&!(subjectValue instanceof E.OWLAnonymousIndividual))return fail('Invalid annotation subject');result={axiomType:S.AnnotationAssertion,property:annotationProperty(at(values,0)),subject:subjectValue,value:annotationValue(at(values,2))};break;
   }
   case S.SubAnnotationPropertyOf:exact(2);result={axiomType:S.SubAnnotationPropertyOf,subProperty:annotationProperty(at(values,0)),superProperty:annotationProperty(at(values,1))};break;
   case S.AnnotationPropertyDomain:exact(2);result={axiomType:S.AnnotationPropertyDomain,property:annotationProperty(at(values,0)),domain:iriValue(at(values,1))};break;
   case S.AnnotationPropertyRange:exact(2);result={axiomType:S.AnnotationPropertyRange,property:annotationProperty(at(values,0)),range:iriValue(at(values,1))};break;
   default:return fail('Unsupported OWL/XML axiom '+node.localName);
  }
  return parts.annotations.length===0?result:{...result,annotations:parts.annotations};
 }
 const axioms=new Map<string,AnnotatedXMLAxiom>(),imports:string[]=[],ontologyAnnotations:E.OWLAnnotation[]=[];
 for(const node of nodes){
  if(node.localName==='Prefix')continue;
  if(node.localName==='Import'){count(node,children(node,[],true),0);imports.push(iri(xmlText(node).trim(),node));}
  else if(node.localName==='Annotation')ontologyAnnotations.push(annotation(node));
  else {const value=axiom(node);axioms.set(E.structuralKey(value),value);}
 }
 const ontologyValue=attr(root,'ontologyIRI'),versionValue=attr(root,'versionIRI'),ontologyIRI=ontologyValue===null?null:iri(ontologyValue,root),versionIRI=versionValue===null?null:iri(versionValue,root);
 if(ontologyIRI===null&&versionIRI!==null)fail('An OWL/XML version IRI requires an ontology IRI');
 return {getAxioms:()=>[...axioms.values()],getOntologyID:()=>({ontologyIRI,...(ontologyIRI===null?{anonymousID:scope}:{})}),getImports:()=>[...new Set(imports)],getVersionIRI:()=>versionIRI,getAnnotations:()=>ontologyAnnotations.slice()};
}
/** Compatibility name retained for callers that only consume declarations. */
export const readOWLXMLDeclarations=readOWLXML;
