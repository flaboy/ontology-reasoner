import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
// Typed construction adapter for the OWLAPI locality source tests; no expected answers.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {NormalizationAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {SWRLVariable} from '../../../lib/owl/SWRLModel.mjs';
import type {SWRLAtom,SWRLRule,IndividualArgument} from '../../../lib/owl/SWRLModel.mjs';
function isArray<T>(value:T|readonly T[]|Set<T>):value is readonly T[]{return Array.isArray(value);}
function elements<T>(values:readonly (T|readonly T[]|Set<T>)[]):T[]{const result:T[]=[];for(const value of values)if(isArray(value))result.push(...value);else if(value instanceof Set)result.push(...value);else result.push(value);return result;}
const classes=(values:readonly (E.ClassExpression|readonly E.ClassExpression[]|Set<E.ClassExpression>)[])=>elements(values);
const objects=(values:readonly (E.ObjectPropertyExpression|readonly E.ObjectPropertyExpression[]|Set<E.ObjectPropertyExpression>)[])=>elements(values);
const datas=(values:readonly (E.OWLDataProperty|readonly E.OWLDataProperty[]|Set<E.OWLDataProperty>)[])=>elements(values);
const people=(values:readonly (E.Individual|readonly E.Individual[]|Set<E.Individual>)[])=>elements(values);
function literal(value:E.LexicalValue,datatypeOrLanguage?:E.IRIInput):E.OWLLiteral {
  if(datatypeOrLanguage!==undefined){const iri=E.iriString(datatypeOrLanguage);if(iri===null)throw new TypeError('Literal datatype or language is invalid');return iri.includes(':')?E.literal(value,iri):E.literal(value,null,iri);}
  return E.literal(value,typeof value==='boolean'?E.XSD_NS+'boolean':typeof value==='number'?E.XSD_NS+(Number.isInteger(value)?'integer':'double'):typeof value==='bigint'?E.XSD_NS+'integer':null);
}
function objectCharacteristic<K extends typeof OWLCode.FunctionalObjectProperty|typeof OWLCode.InverseFunctionalObjectProperty|typeof OWLCode.SymmetricObjectProperty|typeof OWLCode.TransitiveObjectProperty|typeof OWLCode.ReflexiveObjectProperty|typeof OWLCode.IrreflexiveObjectProperty|typeof OWLCode.AsymmetricObjectProperty>(kind:K,property:E.ObjectPropertyExpression):{axiomType:K;property:E.ObjectPropertyExpression}{return {axiomType:kind,property};}
function sourceDatatypeRestriction(datatype:E.OWLDatatype,facets:readonly E.FacetInput[]):E.OWLDatatypeRestriction;
function sourceDatatypeRestriction(datatype:E.OWLDatatype,first:E.FacetInput,...rest:E.FacetInput[]):E.OWLDatatypeRestriction;
function sourceDatatypeRestriction(datatype:E.OWLDatatype,facet:E.IRIInput,value:E.OWLLiteral):E.OWLDatatypeRestriction;
function sourceDatatypeRestriction(datatype:E.OWLDatatype,facet:E.IRIInput|E.FacetInput|readonly E.FacetInput[],...rest:(E.FacetInput|E.OWLLiteral)[]):E.OWLDatatypeRestriction {
 if(Array.isArray(facet)){if(rest.length)throw new TypeError('Unexpected extra facet arguments');return E.datatypeRestriction(datatype,facet);}
 if(typeof facet==='object'&&'facet'in facet&&'value'in facet){
  const facets:E.FacetInput[]=[facet];for(const item of rest){if(!('facet'in item&&'value'in item))throw new TypeError('Facet restriction required');facets.push(item);}return E.datatypeRestriction(datatype,facets);
 }
 const value=rest[0];if(rest.length!==1||!(value instanceof E.OWLLiteral))throw new TypeError('Datatype facet literal required');
 if(typeof facet==='string'||typeof facet==='object'&&('getIRI'in facet||'_iri'in facet))return E.datatypeRestriction(datatype,[{facet,value}]);
 throw new TypeError('Unsupported datatype facet overload');
}
export const localityFactory={
  getOWLClass:E.owlClass,getOWLDatatype:E.datatype,getOWLObjectProperty:E.objectProperty,getOWLDataProperty:E.dataProperty,getOWLNamedIndividual:E.namedIndividual,getOWLAnonymousIndividual:(id:string=crypto.randomUUID())=>E.anonymousIndividual(id),
  getOWLThing:E.owlThing,getOWLNothing:E.owlNothing,getTopDatatype:E.topDatatype,
  getOWLTopObjectProperty:E.topObjectProperty,getOWLBottomObjectProperty:E.bottomObjectProperty,getOWLTopDataProperty:E.topDataProperty,getOWLBottomDataProperty:E.bottomDataProperty,
  getOWLObjectInverseOf:E.objectInverseOf,getOWLObjectComplementOf:E.objectComplementOf,getOWLObjectSomeValuesFrom:E.objectSomeValuesFrom,getOWLObjectAllValuesFrom:E.objectAllValuesFrom,getOWLObjectHasValue:E.objectHasValue,getOWLObjectHasSelf:E.objectHasSelf,
  getOWLObjectMinCardinality:E.objectMinCardinality,getOWLObjectMaxCardinality:E.objectMaxCardinality,getOWLObjectExactCardinality:E.objectExactCardinality,
  getOWLDataSomeValuesFrom:E.dataSomeValuesFrom,getOWLDataAllValuesFrom:E.dataAllValuesFrom,getOWLDataHasValue:E.dataHasValue,getOWLDataMinCardinality:E.dataMinCardinality,getOWLDataMaxCardinality:E.dataMaxCardinality,getOWLDataExactCardinality:E.dataExactCardinality,
  getOWLObjectIntersectionOf:(...values:Parameters<typeof classes>[0])=>E.objectIntersectionOf(classes(values)),getOWLObjectUnionOf:(...values:Parameters<typeof classes>[0])=>E.objectUnionOf(classes(values)),
  getOWLObjectOneOf:(...values:Parameters<typeof people>[0])=>E.objectOneOf(people(values)),
  getOWLDataIntersectionOf:(...values:(E.DataRange|readonly E.DataRange[]|Set<E.DataRange>)[])=>E.dataIntersectionOf(elements(values)),
  getOWLDataUnionOf:(...values:(E.DataRange|readonly E.DataRange[]|Set<E.DataRange>)[])=>E.dataUnionOf(elements(values)),
  getOWLDataComplementOf:E.dataComplementOf,getOWLDataOneOf:(...values:(E.OWLLiteral|readonly E.OWLLiteral[]|Set<E.OWLLiteral>)[])=>E.dataOneOf(elements(values)),getOWLLiteral:literal,
  getOWLSubClassOfAxiom:E.subclassOf,getOWLClassAssertionAxiom:E.classAssertion,
  getOWLEquivalentClassesAxiom:(...values:Parameters<typeof classes>[0])=>E.equivalentClasses(classes(values)),getOWLDisjointClassesAxiom:(...values:Parameters<typeof classes>[0])=>E.disjointClasses(classes(values)),
  getOWLDisjointUnionAxiom:(owlClass:E.OWLClass,...values:Parameters<typeof classes>[0]):NormalizationAxiom<typeof OWLCode.DisjointUnion>=>({axiomType:OWLCode.DisjointUnion,owlClass,classExpressions:classes(values)}),
  getOWLObjectPropertyAssertionAxiom:E.objectPropertyAssertion,getOWLNegativeObjectPropertyAssertionAxiom:E.negativeObjectPropertyAssertion,getOWLDataPropertyAssertionAxiom:E.dataPropertyAssertion,getOWLNegativeDataPropertyAssertionAxiom:E.negativeDataPropertyAssertion,
  getOWLSameIndividualAxiom:(...values:Parameters<typeof people>[0])=>E.sameIndividual(people(values)),getOWLDifferentIndividualsAxiom:(...values:Parameters<typeof people>[0])=>E.differentIndividuals(people(values)),
  getOWLSubObjectPropertyOfAxiom:(subProperty:E.ObjectPropertyExpression,superProperty:E.ObjectPropertyExpression):NormalizationAxiom<typeof OWLCode.SubObjectPropertyOf>=>({axiomType:OWLCode.SubObjectPropertyOf,subProperty,superProperty}),
  getOWLSubDataPropertyOfAxiom:(subProperty:E.OWLDataProperty,superProperty:E.OWLDataProperty):NormalizationAxiom<typeof OWLCode.SubDataPropertyOf>=>({axiomType:OWLCode.SubDataPropertyOf,subProperty,superProperty}),
  getOWLSubPropertyChainOfAxiom:(propertyChain:readonly E.ObjectPropertyExpression[],superProperty:E.ObjectPropertyExpression):NormalizationAxiom<typeof OWLCode.SubObjectPropertyChainOf>=>({axiomType:OWLCode.SubObjectPropertyChainOf,propertyChain,superProperty}),
  getOWLInverseObjectPropertiesAxiom:(firstProperty:E.ObjectPropertyExpression,secondProperty:E.ObjectPropertyExpression):NormalizationAxiom<typeof OWLCode.InverseObjectProperties>=>({axiomType:OWLCode.InverseObjectProperties,firstProperty,secondProperty}),
  getOWLEquivalentObjectPropertiesAxiom:(...values:Parameters<typeof objects>[0]):NormalizationAxiom<typeof OWLCode.EquivalentObjectProperties>=>({axiomType:OWLCode.EquivalentObjectProperties,properties:objects(values)}),
  getOWLDisjointObjectPropertiesAxiom:(...values:Parameters<typeof objects>[0]):NormalizationAxiom<typeof OWLCode.DisjointObjectProperties>=>({axiomType:OWLCode.DisjointObjectProperties,properties:objects(values)}),
  getOWLEquivalentDataPropertiesAxiom:(...values:Parameters<typeof datas>[0]):NormalizationAxiom<typeof OWLCode.EquivalentDataProperties>=>({axiomType:OWLCode.EquivalentDataProperties,properties:datas(values)}),
  getOWLDisjointDataPropertiesAxiom:(...values:Parameters<typeof datas>[0]):NormalizationAxiom<typeof OWLCode.DisjointDataProperties>=>({axiomType:OWLCode.DisjointDataProperties,properties:datas(values)}),
  getOWLObjectPropertyDomainAxiom:(property:E.ObjectPropertyExpression,domain:E.ClassExpression):NormalizationAxiom<typeof OWLCode.ObjectPropertyDomain>=>({axiomType:OWLCode.ObjectPropertyDomain,property,domain}),
  getOWLObjectPropertyRangeAxiom:(property:E.ObjectPropertyExpression,range:E.ClassExpression):NormalizationAxiom<typeof OWLCode.ObjectPropertyRange>=>({axiomType:OWLCode.ObjectPropertyRange,property,range}),
  getOWLDataPropertyDomainAxiom:(property:E.OWLDataProperty,domain:E.ClassExpression):NormalizationAxiom<typeof OWLCode.DataPropertyDomain>=>({axiomType:OWLCode.DataPropertyDomain,property,domain}),
  getOWLDataPropertyRangeAxiom:(property:E.OWLDataProperty,range:E.DataRange):NormalizationAxiom<typeof OWLCode.DataPropertyRange>=>({axiomType:OWLCode.DataPropertyRange,property,range}),
  getOWLFunctionalObjectPropertyAxiom:(property:E.ObjectPropertyExpression)=>objectCharacteristic(OWLCode.FunctionalObjectProperty,property),getOWLInverseFunctionalObjectPropertyAxiom:(property:E.ObjectPropertyExpression)=>objectCharacteristic(OWLCode.InverseFunctionalObjectProperty,property),
  getOWLSymmetricObjectPropertyAxiom:(property:E.ObjectPropertyExpression)=>objectCharacteristic(OWLCode.SymmetricObjectProperty,property),getOWLTransitiveObjectPropertyAxiom:(property:E.ObjectPropertyExpression)=>objectCharacteristic(OWLCode.TransitiveObjectProperty,property),
  getOWLReflexiveObjectPropertyAxiom:(property:E.ObjectPropertyExpression)=>objectCharacteristic(OWLCode.ReflexiveObjectProperty,property),getOWLIrreflexiveObjectPropertyAxiom:(property:E.ObjectPropertyExpression)=>objectCharacteristic(OWLCode.IrreflexiveObjectProperty,property),getOWLAsymmetricObjectPropertyAxiom:(property:E.ObjectPropertyExpression)=>objectCharacteristic(OWLCode.AsymmetricObjectProperty,property),
  getOWLFunctionalDataPropertyAxiom:(property:E.OWLDataProperty):NormalizationAxiom<typeof OWLCode.FunctionalDataProperty>=>({axiomType:OWLCode.FunctionalDataProperty,property}),
  getOWLHasKeyAxiom:(expression:E.ClassExpression,...properties:(E.ObjectPropertyExpression|E.OWLDataProperty|readonly (E.ObjectPropertyExpression|E.OWLDataProperty)[]|Set<E.ObjectPropertyExpression|E.OWLDataProperty>)[])=>E.hasKey(expression,elements(properties)),
  getOWLDeclarationAxiom:(entity:NormalizationEntity):NormalizationAxiom<typeof OWLCode.Declaration>=>({axiomType:OWLCode.Declaration,entity}),
  getOWLDatatypeDefinitionAxiom:(datatype:E.OWLDatatype,dataRange:E.DataRange):NormalizationAxiom<typeof OWLCode.DatatypeDefinition>=>({axiomType:OWLCode.DatatypeDefinition,datatype,dataRange}),
  getOWLFacetRestriction:(facet:E.IRIInput,value:E.OWLLiteral):E.FacetInput=>({facet,value}),
  getOWLDatatypeRestriction:sourceDatatypeRestriction,
  getOWLDatatypeMinMaxInclusiveRestriction:(minimum:number,maximum:number)=>E.datatypeRestriction(E.datatype(E.XSD_NS+'integer'),[{facet:E.XSD_NS+'minInclusive',value:literal(minimum)},{facet:E.XSD_NS+'maxInclusive',value:literal(maximum)}]),
  getRDFSLabel:()=>new E.OWLEntity(E.RDFS_NS+'label',OWLCode.AnnotationProperty),getRDFSComment:()=>new E.OWLEntity(E.RDFS_NS+'comment',OWLCode.AnnotationProperty),
  getOWLAnnotation:(property:E.IRIInput,value:E.OWLAnnotation['value']):E.OWLAnnotation=>({property,value}),
  getOWLAnnotationAssertionAxiom:(property:E.IRIInput,subject:E.IRIInput|E.OWLAnonymousIndividual,value:E.IRIInput|E.OWLLiteral|E.OWLAnonymousIndividual):NormalizationAxiom<typeof OWLCode.AnnotationAssertion>=>({axiomType:OWLCode.AnnotationAssertion,property,subject,value}),
  getOWLAnnotationPropertyDomainAxiom:(property:E.IRIInput,domain:E.IRIInput):NormalizationAxiom<typeof OWLCode.AnnotationPropertyDomain>=>({axiomType:OWLCode.AnnotationPropertyDomain,property,domain}),
  getOWLAnnotationPropertyRangeAxiom:(property:E.IRIInput,range:E.IRIInput):NormalizationAxiom<typeof OWLCode.AnnotationPropertyRange>=>({axiomType:OWLCode.AnnotationPropertyRange,property,range}),
  getSWRLVariable:(iri:E.IRIInput)=>new SWRLVariable(E.iriString(iri)??''),
  getSWRLClassAtom:(classExpression:E.ClassExpression,arg:IndividualArgument):SWRLAtom=>({type:'ClassAtom',classExpression,arg}),
  getSWRLRule:(body:Iterable<SWRLAtom>,head:Iterable<SWRLAtom>):SWRLRule=>({type:'SWRLRule',body:[...body],head:[...head]})
};
export const sourceOWLFacet={MIN_INCLUSIVE:E.XSD_NS+'minInclusive',MAX_INCLUSIVE:E.XSD_NS+'maxInclusive',MIN_EXCLUSIVE:E.XSD_NS+'minExclusive',MAX_EXCLUSIVE:E.XSD_NS+'maxExclusive',LENGTH:E.XSD_NS+'length',MIN_LENGTH:E.XSD_NS+'minLength',MAX_LENGTH:E.XSD_NS+'maxLength',PATTERN:E.XSD_NS+'pattern'} as const;
