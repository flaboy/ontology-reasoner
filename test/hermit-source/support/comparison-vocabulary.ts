import {Semantic as SemanticTags} from '../../../lib/owl/SemanticVocabulary.mjs';
// HermiT comparison Vocabulary 94bdca96; LGPL-3.0-or-later.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import type {SWRLAtom,IndividualArgument} from '../../../lib/owl/SWRLModel.mjs';
import {localityFactory} from './locality-factory.ts';
import {compareOwlApiObjects} from './owlapi-renderer.ts';
import {comparisonAxiomText,comparisonObjectText} from './comparison-renderer.ts';
export const NS='urn:modularity-comparison#';
export const iri=(name:string)=>NS+name;
export const cls=(name:string)=>E.owlClass(iri(name));
export const A=cls('A'),B=cls('B'),C=cls('C'),D=cls('D'),G=cls('G'),H=cls('H'),CLASS_E=cls('E');
export const R=E.objectProperty(iri('r')),S=E.objectProperty(iri('s')),T=E.objectProperty(iri('t'));
export const P=E.dataProperty(iri('p')),Q=E.dataProperty(iri('q'));
export const I=E.namedIndividual(iri('i')),J=E.namedIndividual(iri('j')),K=E.namedIndividual(iri('k')),X=E.literal('x');
export const BOT='BOTTOM' as const,TOP='TOP' as const;
export function list<Values extends readonly unknown[]>(...values:Values):Values{return values;}
export function set<Values extends readonly unknown[]>(...values:Values):Set<Values[number]>{return new Set(values);}
export function unmodifiable<Value>(values:readonly Value[]):readonly Value[]{return values;}
export function sig(...values:NormalizationEntity[]):Set<NormalizationEntity>{return new Set(values);}
function isArray<Value>(value:Value|readonly Value[]|Set<Value>):value is readonly Value[]{return Array.isArray(value);}
function flatten<Value>(values:readonly (Value|readonly Value[]|Set<Value>)[]):Value[]{const result:Value[]=[];for(const value of values){if(value instanceof Set)result.push(...value);else if(isArray(value))result.push(...value);else result.push(value);}return result;}
function ordered<Value>(values:readonly Value[]):Value[]{return [...new Map(values.map(value=>[E.structuralKey(value),value])).values()].sort(compareOwlApiObjects);}
type ClassValues=(E.ClassExpression|readonly E.ClassExpression[]|Set<E.ClassExpression>)[];
type ObjectValues=(E.ObjectPropertyExpression|readonly E.ObjectPropertyExpression[]|Set<E.ObjectPropertyExpression>)[];
type DataValues=(E.OWLDataProperty|readonly E.OWLDataProperty[]|Set<E.OWLDataProperty>)[];
export const F={...localityFactory,
  getStringOWLDatatype:()=>E.datatype(E.XSD_NS+'string'),getBooleanOWLDatatype:()=>E.datatype(E.XSD_NS+'boolean'),getIntegerOWLDatatype:()=>E.datatype(E.XSD_NS+'integer'),
  getOWLAnnotationProperty:(value:E.IRIInput)=>new E.OWLEntity(E.iriString(value)??'',SemanticTags.AnnotationProperty),
  getOWLSubAnnotationPropertyOfAxiom:(subProperty:E.IRIInput,superProperty:E.IRIInput)=>({axiomType:SemanticTags.SubAnnotationPropertyOf,subProperty,superProperty}),
  getSWRLIndividualArgument:(value:E.Individual):IndividualArgument=>value,
  getOWLObjectIntersectionOf:(...values:ClassValues)=>E.objectIntersectionOf(ordered(flatten(values))),
  getOWLObjectUnionOf:(...values:ClassValues)=>E.objectUnionOf(ordered(flatten(values))),
  getOWLEquivalentClassesAxiom:(...values:ClassValues)=>E.equivalentClasses(ordered(flatten(values))),
  getOWLDisjointClassesAxiom:(...values:ClassValues)=>E.disjointClasses(ordered(flatten(values))),
  getOWLEquivalentObjectPropertiesAxiom:(...values:ObjectValues)=>({axiomType:SemanticTags.EquivalentObjectProperties,properties:ordered(flatten(values))}),
  getOWLDisjointObjectPropertiesAxiom:(...values:ObjectValues)=>({axiomType:SemanticTags.DisjointObjectProperties,properties:ordered(flatten(values))}),
  getOWLEquivalentDataPropertiesAxiom:(...values:DataValues)=>({axiomType:SemanticTags.EquivalentDataProperties,properties:ordered(flatten(values))}),
  getOWLDisjointDataPropertiesAxiom:(...values:DataValues)=>({axiomType:SemanticTags.DisjointDataProperties,properties:ordered(flatten(values))}),
};
export const thing=E.owlThing,nothing=E.owlNothing,sub=E.subclassOf,not=E.objectComplementOf;
export const disjoint=(...values:E.ClassExpression[])=>F.getOWLDisjointClassesAxiom(...values);
export const equivalent=(...values:E.ClassExpression[])=>F.getOWLEquivalentClassesAxiom(...values);
export const and=(...values:E.ClassExpression[])=>F.getOWLObjectIntersectionOf(...values);
export const or=(...values:E.ClassExpression[])=>F.getOWLObjectUnionOf(...values);
export const some=E.objectSomeValuesFrom,all=E.objectAllValuesFrom,min=E.objectMinCardinality,max=E.objectMaxCardinality,exact=E.objectExactCardinality;
export function render(value:InputAxiom|NormalizationEntity|string):string{
  const text=typeof value==='string'?value:'axiomType'in value||'body'in value?comparisonAxiomText(value):comparisonObjectText(value);
  return text.replaceAll(NS,'').replaceAll('<','').replaceAll('>','').replaceAll(E.OWL_NS,'owl:').replaceAll(E.XSD_NS,'xsd:').replaceAll(E.RDFS_NS,'rdfs:');
}
export type {InputAxiom,NormalizationEntity,SWRLAtom};

export const Collections={unmodifiableList:unmodifiable,singleton:<Value>(value:Value)=>new Set([value])};
export const LocalityClass={BOTTOM:BOT,TOP,STAR:'STAR'} as const;
export const Arrays={asList:list};
