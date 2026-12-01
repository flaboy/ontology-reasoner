import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
// Structural profile checks for the anonymous-witness source fixtures.
// W3C OWL 2 Structural Specification §11: declarations, named nominals,
// positive assertion forests, parallel-edge and named-neighbour restrictions.
// Inputs outside this checked source grammar are explicitly unsupported.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {axiomSignature,entityKey} from '../../../lib/modularity/Signature.mjs';
import {builtInDatatypeIRIs} from '../../../lib/modularity/DatatypeVocabulary.mjs';
import {isRule} from '../../../lib/structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {AdapterNotSupportedError} from './model-factory.ts';
export function isSourceBuiltIn(entity:NormalizationEntity):boolean {
 switch(entity.entityType){
  case OWLCode.Class:return entity.iri===E.IRI_THING||entity.iri===E.IRI_NOTHING;
  case OWLCode.ObjectProperty:return entity.iri===E.IRI_TOP_OBJECT_PROPERTY||entity.iri===E.IRI_BOTTOM_OBJECT_PROPERTY;
  case OWLCode.DataProperty:return entity.iri===E.IRI_TOP_DATA_PROPERTY||entity.iri===E.IRI_BOTTOM_DATA_PROPERTY;
  case OWLCode.Datatype:return builtInDatatypeIRIs.has(entity.iri);
  case OWLCode.AnnotationProperty:return [E.RDFS_NS+'comment',E.RDFS_NS+'label',E.RDFS_NS+'seeAlso',E.RDFS_NS+'isDefinedBy',E.OWL_NS+'deprecated',E.OWL_NS+'versionInfo',E.OWL_NS+'priorVersion',E.OWL_NS+'backwardCompatibleWith',E.OWL_NS+'incompatibleWith'].includes(entity.iri);
  case OWLCode.NamedIndividual:return false;
 }
}
export function checkAnonymousSourceProfile(input:Iterable<InputAxiom>):string[]{
 const axioms=[...new Map([...input].map(axiom=>[E.structuralKey(axiom),axiom])).values()],violations:string[]=[],declarations=new Set<string>(),kinds=new Map<string,Set<number>>(),vertices=new Map<string,Set<string>>(),namedEdges=new Map<string,number>(),pairs=new Set<string>();
 const vertex=(individual:E.Individual):void=>{if(individual instanceof E.OWLAnonymousIndividual&&!vertices.has(individual.nodeId))vertices.set(individual.nodeId,new Set());};
 const namedIndividual=(individual:E.Individual):void=>{if(individual instanceof E.OWLAnonymousIndividual)violations.push('Anonymous individual in a named-only position');};
 const literal=(value:E.LiteralInput|undefined):void=>{if(value===undefined)throw new AdapterNotSupportedError('Missing assertion literal');const term=E.literal(value),datatype=term.getDatatypeIRI();if(!builtInDatatypeIRIs.has(datatype))throw new AdapterNotSupportedError('Anonymous fixture profile does not support custom datatype validation');};
 const property=(value:E.ObjectPropertyExpression):void=>{const named=E.namedPropertyOf(value),iri=E.iriString(named);if(iri===null||!/^[A-Za-z][A-Za-z0-9+.-]*:/.test(iri))violations.push('Invalid object property IRI');};
 const expression=(value:E.ClassExpression):void=>{
  switch(value.type){
   case OWLCode.OWLClass:return;
   case OWLCode.ObjectComplementOf:expression(value.operand);return;
   case OWLCode.ObjectIntersectionOf:case OWLCode.ObjectUnionOf:value.operands.forEach(expression);return;
   case OWLCode.ObjectOneOf:value.individuals.forEach(namedIndividual);return;
   case OWLCode.ObjectHasValue:property(value.property);namedIndividual(value.value);return;
   case OWLCode.ObjectSomeValuesFrom:case OWLCode.ObjectAllValuesFrom:property(value.property);expression(value.filler);return;
   case OWLCode.ObjectHasSelf:property(value.property);return;
   case OWLCode.DataHasValue:literal(value.value);return;
   default:throw new AdapterNotSupportedError('Anonymous fixture profile constructor not implemented: '+value.type);
  }
 };
 for(const axiom of axioms){if(isRule(axiom))throw new AdapterNotSupportedError('Rules are outside the anonymous fixture profile grammar');if(axiom.axiomType===OWLCode.Declaration){declarations.add(entityKey(axiom.entity));const values=kinds.get(axiom.entity.iri)??new Set();values.add(axiom.entity.entityType);kinds.set(axiom.entity.iri,values);}}
 for(const [iri,values]of kinds){if(values.has(OWLCode.Class)&&values.has(OWLCode.Datatype))violations.push('Class/datatype punning: '+iri);if([...values].filter(kind=>new Set<number>([OWLCode.ObjectProperty,OWLCode.DataProperty,OWLCode.AnnotationProperty]).has(kind)).length>1)violations.push('Conflicting property kinds: '+iri);}
 for(const axiom of axioms){
  if(isRule(axiom))throw new AdapterNotSupportedError('Rules are outside the anonymous fixture profile grammar');
  for(const entity of axiomSignature(axiom)){if(!/^[A-Za-z][A-Za-z0-9+.-]*:/.test(entity.iri))violations.push('Relative entity IRI');if(!isSourceBuiltIn(entity)&&!declarations.has(entityKey(entity)))violations.push('Undeclared signature entity: '+entityKey(entity));}
  switch(axiom.axiomType){
   case OWLCode.Declaration:break;
   case OWLCode.ClassAssertion:vertex(axiom.individual);expression(axiom.classExpression);break;
   case OWLCode.DataPropertyAssertion:vertex(axiom.subject);literal(axiom.literal??axiom.object);break;
   case OWLCode.ObjectPropertyAssertion:{
    vertex(axiom.subject);vertex(axiom.object);property(axiom.property);const left=axiom.subject,right=axiom.object;
    if(left instanceof E.OWLAnonymousIndividual&&right instanceof E.OWLAnonymousIndividual){const pair=JSON.stringify([left.nodeId,right.nodeId].sort());if(left.nodeId===right.nodeId||pairs.has(pair))violations.push('Anonymous graph self-loop or parallel assertion');pairs.add(pair);vertices.get(left.nodeId)!.add(right.nodeId);vertices.get(right.nodeId)!.add(left.nodeId);}
    else if(left instanceof E.OWLAnonymousIndividual||right instanceof E.OWLAnonymousIndividual){const id=left instanceof E.OWLAnonymousIndividual?left.nodeId:right instanceof E.OWLAnonymousIndividual?right.nodeId:undefined;if(id===undefined)throw new Error('Missing anonymous graph endpoint');namedEdges.set(id,(namedEdges.get(id)??0)+1);}break;
   }
   case OWLCode.SameIndividual:case OWLCode.DifferentIndividuals:axiom.individuals.forEach(namedIndividual);break;
   case OWLCode.NegativeObjectPropertyAssertion:namedIndividual(axiom.subject);namedIndividual(axiom.object);property(axiom.property);break;
   case OWLCode.NegativeDataPropertyAssertion:namedIndividual(axiom.subject);literal(axiom.literal??axiom.object);break;
   case OWLCode.FunctionalDataProperty:break;
   case OWLCode.DataPropertyDomain:expression(axiom.domain);break;
   case OWLCode.SubClassOf:expression(axiom.subClass);expression(axiom.superClass);break;
   case OWLCode.EquivalentClasses:case OWLCode.DisjointClasses:axiom.classExpressions.forEach(expression);break;
   default:throw new AdapterNotSupportedError('Anonymous fixture profile axiom not implemented: '+axiom.axiomType);
  }
 }
 const seen=new Set<string>();for(const first of vertices.keys())if(!seen.has(first)){
  const work=[first];seen.add(first);let edges=0,rootCandidate=false;
  for(let index=0;index<work.length;index++){const id=work[index]!;if((namedEdges.get(id)??0)<=1)rootCandidate=true;const neighbours=vertices.get(id)!;edges+=neighbours.size;for(const next of neighbours)if(!seen.has(next)){seen.add(next);work.push(next);}}
  if(edges/2!==work.length-1)violations.push('Anonymous assertion graph is not a forest');if(!rootCandidate)violations.push('Anonymous tree has no permitted named-neighbour root');
 }
 return violations;
}
