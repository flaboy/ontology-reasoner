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
      case 'Datatype':add(value);return;
      case 'DataComplementOf':data(value.operand);return;
      case 'DataIntersectionOf':case 'DataUnionOf':for(const operand of value.operands)data(operand);return;
      case 'DataOneOf':for(const item of value.values)literal(item);return;
      case 'DatatypeRestriction':add(value.datatype);for(const facet of value.facetRestrictions)literal(facet.value);return;
    }
  };
  const expression=(value:E.ClassExpression):void=>{
    switch(value.type){
      case 'OWLClass':add(value);return;
      case 'ObjectComplementOf':expression(value.operand);return;
      case 'ObjectIntersectionOf':case 'ObjectUnionOf':for(const operand of value.operands)expression(operand);return;
      case 'ObjectSomeValuesFrom':case 'ObjectAllValuesFrom':objectProperty(value.property);expression(value.filler);return;
      case 'ObjectHasValue':objectProperty(value.property);individual(value.value??value.filler);return;
      case 'ObjectOneOf':for(const item of value.individuals)individual(item);return;
      case 'ObjectHasSelf':objectProperty(value.property);return;
      case 'ObjectMinCardinality':case 'ObjectMaxCardinality':case 'ObjectExactCardinality':objectProperty(value.property);expression(E.cardinalityFiller(value,false));return;
      case 'DataSomeValuesFrom':case 'DataAllValuesFrom':add(value.property);data(value.filler);return;
      case 'DataHasValue':add(value.property);literal(value.value??value.filler);return;
      case 'DataMinCardinality':case 'DataMaxCardinality':case 'DataExactCardinality':add(value.property);data(E.cardinalityFiller(value,true));return;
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
    case 'Declaration':add(axiom.entity);break;
    case 'SubClassOf':expression(axiom.subClass);expression(axiom.superClass);break;
    case 'EquivalentClasses':case 'DisjointClasses':for(const item of axiom.classExpressions)expression(item);break;
    case 'DisjointUnion':add(axiom.owlClass);for(const item of axiom.classExpressions)expression(item);break;
    case 'SubObjectPropertyOf':objectProperty(axiom.subProperty);objectProperty(axiom.superProperty);break;
    case 'SubObjectPropertyChainOf':for(const item of axiom.propertyChain)objectProperty(item);objectProperty(axiom.superProperty);break;
    case 'EquivalentObjectProperties':case 'DisjointObjectProperties':for(const item of axiom.properties)objectProperty(item);break;
    case 'InverseObjectProperties':{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');objectProperty(first);objectProperty(second);break;}
    case 'ObjectPropertyDomain':objectProperty(axiom.property);expression(axiom.domain);break;
    case 'ObjectPropertyRange':objectProperty(axiom.property);expression(axiom.range);break;
    case 'FunctionalObjectProperty':case 'InverseFunctionalObjectProperty':case 'ReflexiveObjectProperty':case 'IrreflexiveObjectProperty':case 'SymmetricObjectProperty':case 'AsymmetricObjectProperty':case 'TransitiveObjectProperty':objectProperty(axiom.property);break;
    case 'SubDataPropertyOf':add(axiom.subProperty);add(axiom.superProperty);break;
    case 'EquivalentDataProperties':case 'DisjointDataProperties':for(const item of axiom.properties)add(item);break;
    case 'DataPropertyDomain':add(axiom.property);expression(axiom.domain);break;
    case 'DataPropertyRange':add(axiom.property);data(axiom.range);break;
    case 'FunctionalDataProperty':add(axiom.property);break;
    case 'DatatypeDefinition':add(axiom.datatype);data(axiom.dataRange);break;
    case 'HasKey':expression(axiom.classExpression);for(const item of axiom.propertyExpressions){if(E.isDataProperty(item))add(item);else objectProperty(item);}break;
    case 'SameIndividual':case 'DifferentIndividuals':for(const item of axiom.individuals)individual(item);break;
    case 'ClassAssertion':expression(axiom.classExpression);individual(axiom.individual);break;
    case 'ObjectPropertyAssertion':case 'NegativeObjectPropertyAssertion':objectProperty(axiom.property);individual(axiom.subject);individual(axiom.object);break;
    case 'DataPropertyAssertion':case 'NegativeDataPropertyAssertion':add(axiom.property);individual(axiom.subject);literal(E.assertionLiteral(axiom));break;
    case 'AnnotationAssertion':case 'SubAnnotationPropertyOf':case 'AnnotationPropertyDomain':case 'AnnotationPropertyRange':break;
  }
  return new Set(entities.values());
}

export function isBuiltInEntity(entity:NormalizationEntity):boolean {
  switch(entity.entityType){
    case 'Class':return entity.iri===E.IRI_THING||entity.iri===E.IRI_NOTHING;
    case 'ObjectProperty':return entity.iri===E.IRI_TOP_OBJECT_PROPERTY||entity.iri===E.IRI_BOTTOM_OBJECT_PROPERTY;
    case 'DataProperty':return entity.iri===E.IRI_TOP_DATA_PROPERTY||entity.iri===E.IRI_BOTTOM_DATA_PROPERTY;
    case 'Datatype':return builtInDatatypeIRIs.has(entity.iri);
    case 'NamedIndividual':return false;
    case 'AnnotationProperty':return [E.RDFS_NS+'label',E.RDFS_NS+'comment',E.RDFS_NS+'seeAlso',E.RDFS_NS+'isDefinedBy',...['versionInfo','deprecated','priorVersion','backwardCompatibleWith','incompatibleWith'].map(name=>E.OWL_NS+name)].includes(entity.iri);
  }
}
