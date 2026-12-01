import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import type {NormalizationAxiom} from '../../lib/structural/normalization-model.mjs';

/** Independent finite interpretation, not a reasoner: one object, every user
 * object role empty, every individual denotes that object, explicit class map.
 * Unsupported expressions/axioms fail closed instead of contributing a pass. */
export function singletonEmptyRoleModel(classes:ReadonlyMap<string,boolean>){
 const role=(property:E.ObjectPropertyExpression):boolean=>{
  if(property instanceof E.OWLObjectInverseOf)return role(property.property);
  const iri='iri'in property?E.iriString(property.iri):E.iriString(property.getIRI());
  return iri===E.OWL_NS+'topObjectProperty';
 };
 const expression=(value:E.ClassExpression):boolean=>{
  switch(value.type){
   case S.OWLClass:{
    const iri=E.iriString(value.iri);if(iri===E.OWL_NS+'Thing')return true;if(iri===E.OWL_NS+'Nothing')return false;
    const result=classes.get(iri);if(result===undefined)throw new TypeError('Unassigned model class '+iri);return result;
   }
   case S.ObjectOneOf:return value.operands.length>0;
   case S.ObjectIntersectionOf:return value.operands.map(expression).every(Boolean);
   case S.ObjectUnionOf:return value.operands.map(expression).some(Boolean);
   case S.ObjectComplementOf:return !expression(value.operand);
   case S.ObjectSomeValuesFrom:{const filler=expression(value.filler);return role(value.property)&&filler;}
   case S.ObjectAllValuesFrom:{const filler=expression(value.filler);return !role(value.property)||filler;}
   case S.ObjectHasValue:case S.ObjectHasSelf:return role(value.property);
   case S.ObjectMinCardinality:case S.ObjectMaxCardinality:case S.ObjectExactCardinality:{
    const filler=expression(value.filler??E.owlThing()),count=role(value.property)&&filler?1:0;
    return value.type===S.ObjectMinCardinality?count>=value.cardinality:value.type===S.ObjectMaxCardinality?count<=value.cardinality:count===value.cardinality;
   }
   default:throw new TypeError('Unsupported finite model expression '+value.type);
  }
 };
 const axiom=(value:NormalizationAxiom):boolean=>{
  switch(value.axiomType){
   case S.Declaration:return true;
   case S.ClassAssertion:return expression(value.classExpression);
   case S.EquivalentClasses:{const results=value.classExpressions.map(expression);return results.every(result=>result===results[0]);}
   case S.SubClassOf:{const sub=expression(value.subClass),sup=expression(value.superClass);return !sub||sup;}
   case S.DisjointClasses:return value.classExpressions.filter(expression).length<=1;
   case S.InverseObjectProperties:{
    const first=value.firstProperty??value.property1,second=value.secondProperty??value.property2;
    if(first===undefined||second===undefined)throw new TypeError('Missing inverse properties');return role(first)===role(second);
   }
   case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:case S.SymmetricObjectProperty:case S.TransitiveObjectProperty:return true;
   case S.ObjectPropertyDomain:{const domain=expression(value.domain);return !role(value.property)||domain;}
   case S.ObjectPropertyRange:{const range=expression(value.range);return !role(value.property)||range;}
   case S.ObjectPropertyAssertion:return role(value.property);
   case S.NegativeObjectPropertyAssertion:return !role(value.property);
   case S.SameIndividual:return true;
   case S.DifferentIndividuals:return value.individuals.length<=1;
   case S.ReflexiveObjectProperty:return role(value.property);
   case S.IrreflexiveObjectProperty:case S.AsymmetricObjectProperty:return !role(value.property);
   default:throw new TypeError('Unsupported finite model axiom '+value.axiomType);
  }
 };
 return {expression,axiom};
}
