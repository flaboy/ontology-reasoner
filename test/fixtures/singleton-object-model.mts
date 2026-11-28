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
   case 'OWLClass':{
    const iri=E.iriString(value.iri);if(iri===E.OWL_NS+'Thing')return true;if(iri===E.OWL_NS+'Nothing')return false;
    const result=classes.get(iri);if(result===undefined)throw new TypeError('Unassigned model class '+iri);return result;
   }
   case 'ObjectOneOf':return value.operands.length>0;
   case 'ObjectIntersectionOf':return value.operands.map(expression).every(Boolean);
   case 'ObjectUnionOf':return value.operands.map(expression).some(Boolean);
   case 'ObjectComplementOf':return !expression(value.operand);
   case 'ObjectSomeValuesFrom':{const filler=expression(value.filler);return role(value.property)&&filler;}
   case 'ObjectAllValuesFrom':{const filler=expression(value.filler);return !role(value.property)||filler;}
   case 'ObjectHasValue':case 'ObjectHasSelf':return role(value.property);
   case 'ObjectMinCardinality':case 'ObjectMaxCardinality':case 'ObjectExactCardinality':{
    const filler=expression(value.filler??E.owlThing()),count=role(value.property)&&filler?1:0;
    return value.type==='ObjectMinCardinality'?count>=value.cardinality:value.type==='ObjectMaxCardinality'?count<=value.cardinality:count===value.cardinality;
   }
   default:throw new TypeError('Unsupported finite model expression '+value.type);
  }
 };
 const axiom=(value:NormalizationAxiom):boolean=>{
  switch(value.axiomType){
   case 'Declaration':return true;
   case 'ClassAssertion':return expression(value.classExpression);
   case 'EquivalentClasses':{const results=value.classExpressions.map(expression);return results.every(result=>result===results[0]);}
   case 'SubClassOf':{const sub=expression(value.subClass),sup=expression(value.superClass);return !sub||sup;}
   case 'DisjointClasses':return value.classExpressions.filter(expression).length<=1;
   case 'InverseObjectProperties':{
    const first=value.firstProperty??value.property1,second=value.secondProperty??value.property2;
    if(first===undefined||second===undefined)throw new TypeError('Missing inverse properties');return role(first)===role(second);
   }
   case 'FunctionalObjectProperty':case 'InverseFunctionalObjectProperty':case 'SymmetricObjectProperty':case 'TransitiveObjectProperty':return true;
   case 'ObjectPropertyDomain':{const domain=expression(value.domain);return !role(value.property)||domain;}
   case 'ObjectPropertyRange':{const range=expression(value.range);return !role(value.property)||range;}
   case 'ObjectPropertyAssertion':return role(value.property);
   case 'NegativeObjectPropertyAssertion':return !role(value.property);
   case 'SameIndividual':return true;
   case 'DifferentIndividuals':return value.individuals.length<=1;
   case 'ReflexiveObjectProperty':return role(value.property);
   case 'IrreflexiveObjectProperty':case 'AsymmetricObjectProperty':return !role(value.property);
   default:throw new TypeError('Unsupported finite model axiom '+value.axiomType);
  }
 };
 return {expression,axiom};
}
