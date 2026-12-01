import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
import {individualOf,literalOf,isVariable} from '../owl/SWRLModel.mjs';
import type {IndividualArgument,DataArgument} from '../owl/SWRLModel.mjs';
import {builtInDatatypeIRIs} from './DatatypeVocabulary.mjs';
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
export function entityKey(entity:NormalizationEntity|E.ObjectPropertyReference):string {
  const kind=entity.entityType??E.EntityType.OBJECT_PROPERTY,iri=E.iriString(entity);
  if(iri===null)throw new TypeError('Signature entity has no IRI');return kind+':'+iri;
}
export function axiomSignature(axiom:InputAxiom):Set<NormalizationEntity>{
  const entities=new Map<string,NormalizationEntity>();
  const add=(entity:NormalizationEntity)=>entities.set(entityKey(entity),entity);
  const literal=(value:E.LiteralInput)=>add(E.datatype(E.literal(value).getDatatypeIRI()));
  const individual=(value:E.Individual)=>{if(value instanceof E.OWLNamedIndividual)add(value);};
  const objectProperty=(value:E.ObjectPropertyExpression)=>{const named=E.namedPropertyOf(value),iri=E.iriString(named);if(iri===null)throw new TypeError('Object property signature has no IRI');add(E.objectProperty(iri));};
  const data=(value:E.DataRange):void=>{
    switch(value.type){
      case S.Datatype:add(value);return;
      case S.DataComplementOf:data(value.operand);return;
      case S.DataIntersectionOf:case S.DataUnionOf:for(const operand of value.operands)data(operand);return;
      case S.DataOneOf:for(const item of value.values)literal(item);return;
      case S.DatatypeRestriction:add(value.datatype);for(const facet of value.facetRestrictions)literal(facet.value);return;
    }
  };
  const expression=(value:E.ClassExpression):void=>{
    switch(value.type){
      case S.OWLClass:add(value);return;
      case S.ObjectComplementOf:expression(value.operand);return;
      case S.ObjectIntersectionOf:case S.ObjectUnionOf:for(const operand of value.operands)expression(operand);return;
      case S.ObjectSomeValuesFrom:case S.ObjectAllValuesFrom:objectProperty(value.property);expression(value.filler);return;
      case S.ObjectHasValue:objectProperty(value.property);individual(value.value??value.filler);return;
      case S.ObjectOneOf:for(const item of value.individuals)individual(item);return;
      case S.ObjectHasSelf:objectProperty(value.property);return;
      case S.ObjectMinCardinality:case S.ObjectMaxCardinality:case S.ObjectExactCardinality:objectProperty(value.property);expression(E.cardinalityFiller(value,false));return;
      case S.DataSomeValuesFrom:case S.DataAllValuesFrom:add(value.property);data(value.filler);return;
      case S.DataHasValue:add(value.property);literal(value.value??value.filler);return;
      case S.DataMinCardinality:case S.DataMaxCardinality:case S.DataExactCardinality:add(value.property);data(E.cardinalityFiller(value,true));return;
    }
  };
  if(isRule(axiom)){
    const individualArgument=(value:IndividualArgument)=>{const decoded=individualOf(value);if(decoded!==null)individual(decoded);};
    const dataArgument=(value:DataArgument)=>{if(!isVariable(value)){const decoded=literalOf(value);if(!isVariable(decoded))literal(decoded);}};
    // Both predicates and grounded arguments participate in signature closure.
    for(const atom of [...axiom.body,...axiom.head])switch(atom.type){
      case 'ClassAtom':expression(atom.classExpression);individualArgument(atom.arg);break;
      case 'ObjectPropertyAtom':objectProperty(atom.property);individualArgument(atom.arg1);individualArgument(atom.arg2);break;
      case 'DataPropertyAtom':add(atom.property);individualArgument(atom.arg1);dataArgument(atom.arg2);break;
      case 'DataRangeAtom':data(atom.dataRange);dataArgument(atom.arg);break;
      case 'SameAsAtom':case 'DifferentFromAtom':individualArgument(atom.arg1);individualArgument(atom.arg2);break;
      case 'BuiltInAtom':for(const value of atom.args)dataArgument(value);break;
    }
    return new Set(entities.values());
  }
  switch(axiom.axiomType){
    case 'ImportsDeclaration':break;
    case S.Declaration:add(axiom.entity);break;
    case S.SubClassOf:expression(axiom.subClass);expression(axiom.superClass);break;
    case S.EquivalentClasses:case S.DisjointClasses:for(const item of axiom.classExpressions)expression(item);break;
    case S.DisjointUnion:add(axiom.owlClass);for(const item of axiom.classExpressions)expression(item);break;
    case S.SubObjectPropertyOf:objectProperty(axiom.subProperty);objectProperty(axiom.superProperty);break;
    case S.SubObjectPropertyChainOf:for(const item of axiom.propertyChain)objectProperty(item);objectProperty(axiom.superProperty);break;
    case S.EquivalentObjectProperties:case S.DisjointObjectProperties:for(const item of axiom.properties)objectProperty(item);break;
    case S.InverseObjectProperties:{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');objectProperty(first);objectProperty(second);break;}
    case S.ObjectPropertyDomain:objectProperty(axiom.property);expression(axiom.domain);break;
    case S.ObjectPropertyRange:objectProperty(axiom.property);expression(axiom.range);break;
    case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:case S.ReflexiveObjectProperty:case S.IrreflexiveObjectProperty:case S.SymmetricObjectProperty:case S.AsymmetricObjectProperty:case S.TransitiveObjectProperty:objectProperty(axiom.property);break;
    case S.SubDataPropertyOf:add(axiom.subProperty);add(axiom.superProperty);break;
    case S.EquivalentDataProperties:case S.DisjointDataProperties:for(const item of axiom.properties)add(item);break;
    case S.DataPropertyDomain:add(axiom.property);expression(axiom.domain);break;
    case S.DataPropertyRange:add(axiom.property);data(axiom.range);break;
    case S.FunctionalDataProperty:add(axiom.property);break;
    case S.DatatypeDefinition:add(axiom.datatype);data(axiom.dataRange);break;
    case S.HasKey:expression(axiom.classExpression);for(const item of axiom.propertyExpressions){if(E.isDataProperty(item))add(item);else objectProperty(item);}break;
    case S.SameIndividual:case S.DifferentIndividuals:for(const item of axiom.individuals)individual(item);break;
    case S.ClassAssertion:expression(axiom.classExpression);individual(axiom.individual);break;
    case S.ObjectPropertyAssertion:case S.NegativeObjectPropertyAssertion:objectProperty(axiom.property);individual(axiom.subject);individual(axiom.object);break;
    case S.DataPropertyAssertion:case S.NegativeDataPropertyAssertion:add(axiom.property);individual(axiom.subject);literal(E.assertionLiteral(axiom));break;
    case S.AnnotationAssertion:case S.SubAnnotationPropertyOf:case S.AnnotationPropertyDomain:case S.AnnotationPropertyRange:break;
  }
  return new Set(entities.values());
}

export function isBuiltInEntity(entity:NormalizationEntity):boolean {
  switch(entity.entityType){
    case S.Class:return entity.iri===E.IRI_THING||entity.iri===E.IRI_NOTHING;
    case S.ObjectProperty:return entity.iri===E.IRI_TOP_OBJECT_PROPERTY||entity.iri===E.IRI_BOTTOM_OBJECT_PROPERTY;
    case S.DataProperty:return entity.iri===E.IRI_TOP_DATA_PROPERTY||entity.iri===E.IRI_BOTTOM_DATA_PROPERTY;
    case S.Datatype:return builtInDatatypeIRIs.has(entity.iri);
    case S.NamedIndividual:return false;
    case S.AnnotationProperty:return [E.RDFS_NS+'label',E.RDFS_NS+'comment',E.RDFS_NS+'seeAlso',E.RDFS_NS+'isDefinedBy',...['versionInfo','deprecated','priorVersion','backwardCompatibleWith','incompatibleWith'].map(name=>E.OWL_NS+name)].includes(entity.iri);
  }
}
