import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
import {externalObjectProperty,externalClassExpression,externalDataRange,externalLiteral} from '../../../lib/owl/ExternalOntology.mjs';
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {NormalizationAxiom} from '../../../lib/structural/normalization-model.mjs';
// Test-only OWLAPI construction adapter; no reasoning or expected answers here.
import { factory,AdapterNotSupportedError } from './model-factory.ts';
import {sourceIRI} from './property-results.ts';
interface FactorySpec {readonly target:string;readonly arity:readonly number[];readonly collection?:boolean}
const direct={
  getOWLClass:{target:'owlClass',arity:[1]}, getOWLDatatype:{target:'datatype',arity:[1]},
  getOWLObjectProperty:{target:'objectProperty',arity:[1]},getOWLDataProperty:{target:'dataProperty',arity:[1]},
  getOWLNamedIndividual:{target:'namedIndividual',arity:[1]},getOWLAnonymousIndividual:{target:'anonymousIndividual',arity:[1]},
  getOWLThing:{target:'owlThing',arity:[0]},getOWLNothing:{target:'owlNothing',arity:[0]},getTopDatatype:{target:'topDatatype',arity:[0]},
  getOWLTopObjectProperty:{target:'topObjectProperty',arity:[0]},getOWLBottomObjectProperty:{target:'bottomObjectProperty',arity:[0]},
  getOWLTopDataProperty:{target:'topDataProperty',arity:[0]},getOWLBottomDataProperty:{target:'bottomDataProperty',arity:[0]},
  getOWLObjectInverseOf:{target:'objectInverseOf',arity:[1]},getOWLObjectComplementOf:{target:'objectComplementOf',arity:[1]},
  getOWLObjectSomeValuesFrom:{target:'objectSomeValuesFrom',arity:[2]},getOWLObjectAllValuesFrom:{target:'objectAllValuesFrom',arity:[2]},
  getOWLObjectHasValue:{target:'objectHasValue',arity:[2]},getOWLObjectHasSelf:{target:'objectHasSelf',arity:[1]},
  getOWLObjectIntersectionOf:{target:'objectIntersectionOf',arity:[],collection:true},getOWLObjectUnionOf:{target:'objectUnionOf',arity:[],collection:true},
  getOWLObjectOneOf:{target:'objectOneOf',arity:[],collection:true},
  getOWLDataComplementOf:{target:'dataComplementOf',arity:[1]},getOWLDataSomeValuesFrom:{target:'dataSomeValuesFrom',arity:[2]},
  getOWLDataAllValuesFrom:{target:'dataAllValuesFrom',arity:[2]},getOWLDataHasValue:{target:'dataHasValue',arity:[2]},
  getOWLDataIntersectionOf:{target:'dataIntersectionOf',arity:[],collection:true},getOWLDataUnionOf:{target:'dataUnionOf',arity:[],collection:true},
  getOWLDataOneOf:{target:'dataOneOf',arity:[],collection:true},
  getOWLObjectMinCardinality:{target:'objectMinCardinality',arity:[2,3]},getOWLObjectMaxCardinality:{target:'objectMaxCardinality',arity:[2,3]},
  getOWLObjectExactCardinality:{target:'objectExactCardinality',arity:[2,3]},getOWLDataMinCardinality:{target:'dataMinCardinality',arity:[2,3]},
  getOWLDataMaxCardinality:{target:'dataMaxCardinality',arity:[2,3]},getOWLDataExactCardinality:{target:'dataExactCardinality',arity:[2,3]},
  getOWLSubClassOfAxiom:{target:'subclassOf',arity:[2]},getOWLClassAssertionAxiom:{target:'classAssertion',arity:[2]},
  getOWLObjectPropertyAssertionAxiom:{target:'objectPropertyAssertion',arity:[3]},getOWLNegativeObjectPropertyAssertionAxiom:{target:'negativeObjectPropertyAssertion',arity:[3]},
  getOWLDataPropertyAssertionAxiom:{target:'dataPropertyAssertion',arity:[3]},getOWLNegativeDataPropertyAssertionAxiom:{target:'negativeDataPropertyAssertion',arity:[3]},
  getOWLEquivalentClassesAxiom:{target:'equivalentClasses',arity:[],collection:true},getOWLDisjointClassesAxiom:{target:'disjointClasses',arity:[],collection:true},
  getOWLSameIndividualAxiom:{target:'sameIndividual',arity:[],collection:true},getOWLDifferentIndividualsAxiom:{target:'differentIndividuals',arity:[],collection:true}
};
function dataProperty(value:unknown):E.OWLDataProperty{const iri=E.iriString(value);if(iri===null)throw new AdapterNotSupportedError('Data property IRI required');return E.dataProperty(iri);}
type ObjectCharacteristic=typeof OWLCode.FunctionalObjectProperty|typeof OWLCode.InverseFunctionalObjectProperty|typeof OWLCode.ReflexiveObjectProperty|typeof OWLCode.IrreflexiveObjectProperty|typeof OWLCode.SymmetricObjectProperty|typeof OWLCode.AsymmetricObjectProperty|typeof OWLCode.TransitiveObjectProperty;
function characteristic<K extends ObjectCharacteristic>(axiomType:K,property:unknown):NormalizationAxiom<K>{return {axiomType,property:externalObjectProperty(property)};}
function datatype(value:unknown):E.OWLDatatype{const range=externalDataRange(value);if(range.type!==OWLCode.Datatype)throw new AdapterNotSupportedError('Named datatype required');return range;}
function facet(value:unknown):E.FacetInput{
 if(value===null||typeof value!=='object')throw new AdapterNotSupportedError('Facet restriction required');
 const key:unknown=Reflect.get(value,'facet'),literal:unknown=Reflect.get(value,'value');
 const iri=E.iriString(key);if(iri===null)throw new AdapterNotSupportedError('Facet IRI required');return {facet:iri,value:externalLiteral(literal)};
}
const propertyAxioms={
 getOWLDisjointObjectPropertiesAxiom:(...values:unknown[]):NormalizationAxiom<typeof OWLCode.DisjointObjectProperties>=>{const first=values[0],items=values.length===1&&(Array.isArray(first)||first instanceof Set)?[...first]:values;return {axiomType:OWLCode.DisjointObjectProperties,properties:items.map(externalObjectProperty)};},
 getOWLSubPropertyChainOfAxiom:(chain:Iterable<unknown>,superProperty:unknown):NormalizationAxiom<typeof OWLCode.SubObjectPropertyChainOf>=>({axiomType:OWLCode.SubObjectPropertyChainOf,propertyChain:[...chain].map(externalObjectProperty),superProperty:externalObjectProperty(superProperty)}),
 getOWLSubObjectPropertyOfAxiom:(subProperty:unknown,superProperty:unknown):NormalizationAxiom<typeof OWLCode.SubObjectPropertyOf>=>({axiomType:OWLCode.SubObjectPropertyOf,subProperty:externalObjectProperty(subProperty),superProperty:externalObjectProperty(superProperty)}),
 getOWLHasKeyAxiom:(expression:unknown,...values:unknown[]):NormalizationAxiom<typeof OWLCode.HasKey>=>{
  const first=values[0],properties:readonly unknown[]=values.length===1&&(Array.isArray(first)||first instanceof Set)?[...first]:values;
  return {axiomType:OWLCode.HasKey,classExpression:externalClassExpression(expression),propertyExpressions:properties.map(value=>E.isDataProperty(value)?dataProperty(value):externalObjectProperty(value))};
 },
 getOWLFacetRestriction:(key:unknown,value:unknown):E.FacetInput=>{const iri=E.iriString(key);if(iri===null)throw new AdapterNotSupportedError('Facet IRI required');return {facet:iri,value:externalLiteral(value)};},
 getOWLDatatypeRestriction:(input:unknown,...values:unknown[]):E.OWLDatatypeRestriction=>{
  const first=values[0],facets:readonly unknown[]=values.length===1&&(Array.isArray(first)||first instanceof Set)?[...first]:values;
  return E.datatypeRestriction(datatype(input),facets.map(facet));
 },
 getOWLDatatypeDefinitionAxiom:(input:unknown,range:unknown):NormalizationAxiom<typeof OWLCode.DatatypeDefinition>=>({axiomType:OWLCode.DatatypeDefinition,datatype:datatype(input),dataRange:externalDataRange(range)}),

 getOWLFunctionalObjectPropertyAxiom:(property:unknown)=>characteristic(OWLCode.FunctionalObjectProperty,property),
 getOWLInverseFunctionalObjectPropertyAxiom:(property:unknown)=>characteristic(OWLCode.InverseFunctionalObjectProperty,property),
 getOWLReflexiveObjectPropertyAxiom:(property:unknown)=>characteristic(OWLCode.ReflexiveObjectProperty,property),
 getOWLIrreflexiveObjectPropertyAxiom:(property:unknown)=>characteristic(OWLCode.IrreflexiveObjectProperty,property),
 getOWLSymmetricObjectPropertyAxiom:(property:unknown)=>characteristic(OWLCode.SymmetricObjectProperty,property),
 getOWLAsymmetricObjectPropertyAxiom:(property:unknown)=>characteristic(OWLCode.AsymmetricObjectProperty,property),
 getOWLTransitiveObjectPropertyAxiom:(property:unknown)=>characteristic(OWLCode.TransitiveObjectProperty,property),
 getOWLFunctionalDataPropertyAxiom:(property:unknown):NormalizationAxiom<typeof OWLCode.FunctionalDataProperty>=>({axiomType:OWLCode.FunctionalDataProperty,property:dataProperty(property)}),
 getOWLObjectPropertyDomainAxiom:(property:unknown,domain:unknown):NormalizationAxiom<typeof OWLCode.ObjectPropertyDomain>=>({axiomType:OWLCode.ObjectPropertyDomain,property:externalObjectProperty(property),domain:externalClassExpression(domain)}),
 getOWLObjectPropertyRangeAxiom:(property:unknown,range:unknown):NormalizationAxiom<typeof OWLCode.ObjectPropertyRange>=>({axiomType:OWLCode.ObjectPropertyRange,property:externalObjectProperty(property),range:externalClassExpression(range)}),
 getOWLDataPropertyDomainAxiom:(property:unknown,domain:unknown):NormalizationAxiom<typeof OWLCode.DataPropertyDomain>=>({axiomType:OWLCode.DataPropertyDomain,property:dataProperty(property),domain:externalClassExpression(domain)}),
 getOWLDataPropertyRangeAxiom:(property:unknown,range:unknown):NormalizationAxiom<typeof OWLCode.DataPropertyRange>=>({axiomType:OWLCode.DataPropertyRange,property:dataProperty(property),range:externalDataRange(range)})
};
export const dataFactoryMethods=new Set([...Object.keys(direct),...Object.keys(propertyAxioms),'getOWLLiteral','getOWLDeclarationAxiom']);
export const IRI=Object.assign(sourceIRI,{create:(value:string):string=>value});
export const OWLManager={createOWLOntologyManager:()=>({getOWLDataFactory:()=>m_dataFactory})};
function invokeDirect(key:keyof typeof direct,args:unknown[]):unknown {
 const spec:FactorySpec=direct[key];
 if(spec.collection){const first=args[0];const values:unknown[]=args.length===1&&(Array.isArray(first)||first instanceof Set)?Array.from(first):args;return factory(spec.target,values);}
 if(!spec.arity.includes(args.length))throw new AdapterNotSupportedError('unported factory overload '+key);
 return factory(spec.target,...args);
}
export const m_dataFactory={
 ...propertyAxioms,
 getOWLClass:(...args:unknown[]):unknown=>invokeDirect('getOWLClass',args),
 getOWLDatatype:(...args:unknown[]):unknown=>invokeDirect('getOWLDatatype',args),
 getOWLObjectProperty:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectProperty',args),
 getOWLDataProperty:(...args:unknown[]):unknown=>invokeDirect('getOWLDataProperty',args),
 getOWLNamedIndividual:(...args:unknown[]):unknown=>invokeDirect('getOWLNamedIndividual',args),
 getOWLAnonymousIndividual:(...args:unknown[]):unknown=>invokeDirect('getOWLAnonymousIndividual',args),
 getOWLThing:(...args:unknown[]):unknown=>invokeDirect('getOWLThing',args),
 getOWLNothing:(...args:unknown[]):unknown=>invokeDirect('getOWLNothing',args),
 getTopDatatype:(...args:unknown[]):unknown=>invokeDirect('getTopDatatype',args),
 getOWLTopObjectProperty:(...args:unknown[]):unknown=>invokeDirect('getOWLTopObjectProperty',args),
 getOWLBottomObjectProperty:(...args:unknown[]):unknown=>invokeDirect('getOWLBottomObjectProperty',args),
 getOWLTopDataProperty:(...args:unknown[]):unknown=>invokeDirect('getOWLTopDataProperty',args),
 getOWLBottomDataProperty:(...args:unknown[]):unknown=>invokeDirect('getOWLBottomDataProperty',args),
 getOWLObjectInverseOf:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectInverseOf',args),
 getOWLObjectComplementOf:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectComplementOf',args),
 getOWLObjectSomeValuesFrom:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectSomeValuesFrom',args),
 getOWLObjectAllValuesFrom:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectAllValuesFrom',args),
 getOWLObjectHasValue:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectHasValue',args),
 getOWLObjectHasSelf:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectHasSelf',args),
 getOWLObjectIntersectionOf:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectIntersectionOf',args),
 getOWLObjectUnionOf:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectUnionOf',args),
 getOWLObjectOneOf:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectOneOf',args),
 getOWLDataComplementOf:(...args:unknown[]):unknown=>invokeDirect('getOWLDataComplementOf',args),
 getOWLDataSomeValuesFrom:(...args:unknown[]):unknown=>invokeDirect('getOWLDataSomeValuesFrom',args),
 getOWLDataAllValuesFrom:(...args:unknown[]):unknown=>invokeDirect('getOWLDataAllValuesFrom',args),
 getOWLDataHasValue:(...args:unknown[]):unknown=>invokeDirect('getOWLDataHasValue',args),
 getOWLDataIntersectionOf:(...args:unknown[]):unknown=>invokeDirect('getOWLDataIntersectionOf',args),
 getOWLDataUnionOf:(...args:unknown[]):unknown=>invokeDirect('getOWLDataUnionOf',args),
 getOWLDataOneOf:(...args:unknown[]):unknown=>invokeDirect('getOWLDataOneOf',args),
 getOWLObjectMinCardinality:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectMinCardinality',args),
 getOWLObjectMaxCardinality:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectMaxCardinality',args),
 getOWLObjectExactCardinality:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectExactCardinality',args),
 getOWLDataMinCardinality:(...args:unknown[]):unknown=>invokeDirect('getOWLDataMinCardinality',args),
 getOWLDataMaxCardinality:(...args:unknown[]):unknown=>invokeDirect('getOWLDataMaxCardinality',args),
 getOWLDataExactCardinality:(...args:unknown[]):unknown=>invokeDirect('getOWLDataExactCardinality',args),
 getOWLSubClassOfAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLSubClassOfAxiom',args),
 getOWLClassAssertionAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLClassAssertionAxiom',args),
 getOWLObjectPropertyAssertionAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLObjectPropertyAssertionAxiom',args),
 getOWLNegativeObjectPropertyAssertionAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLNegativeObjectPropertyAssertionAxiom',args),
 getOWLDataPropertyAssertionAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLDataPropertyAssertionAxiom',args),
 getOWLNegativeDataPropertyAssertionAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLNegativeDataPropertyAssertionAxiom',args),
 getOWLEquivalentClassesAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLEquivalentClassesAxiom',args),
 getOWLDisjointClassesAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLDisjointClassesAxiom',args),
 getOWLSameIndividualAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLSameIndividualAxiom',args),
 getOWLDifferentIndividualsAxiom:(...args:unknown[]):unknown=>invokeDirect('getOWLDifferentIndividualsAxiom',args),
 getOWLLiteral:(...args:unknown[]):unknown=>{if(args.length<1||args.length>2||typeof args[0]!=='string')throw new AdapterNotSupportedError('unported OWLLiteral overload');const [value,kind]=args;return typeof kind==='string'?factory('literal',value,null,kind):factory('literal',value,kind);},
 getOWLDeclarationAxiom:(...args:unknown[]):unknown=>{if(args.length!==1)throw new AdapterNotSupportedError('unported declaration overload');return {axiomType:OWLCode.Declaration,entity:args[0]};}
};
