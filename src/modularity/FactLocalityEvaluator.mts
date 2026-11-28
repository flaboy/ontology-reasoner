// FaCT++AD standard visitors, OWLAPI dee53400, Apache-2.0 alternative.
// Legacy visitor state and calculus differences are intentionally retained for comparison.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {entityKey} from './Signature.mjs';
export type FactExpression=E.ClassExpression|E.DataRange|E.OWLObjectProperty|E.OWLDataProperty|E.OWLObjectInverseOf|E.OWLLiteral;
type Property=E.ObjectPropertyExpression|E.OWLDataProperty;
export function factProperty(value:Property):E.OWLObjectProperty|E.OWLDataProperty|E.OWLObjectInverseOf {
  if(value instanceof E.OWLObjectInverseOf)return value;
  if(value instanceof E.OWLDataProperty)return value;
  const iri=E.iriString(E.namedPropertyOf(value));if(iri===null)throw new TypeError('Property has no IRI');return E.objectProperty(iri);
}
export class FactSignature {
  keys=new Set<string>();topClasses=false;topRoles=false;
  set(signature:Iterable<NormalizationEntity>,topClasses:boolean,topRoles=topClasses):void{this.keys=new Set([...signature].map(entityKey));this.topClasses=topClasses;this.topRoles=topRoles;}
}
export class FactLocalityEvaluator {
  readonly signature:FactSignature;#bottomState=false;#topState=false;#localState=true;
  constructor(signature=new FactSignature()){this.signature=signature;}
  setSignature(signature:Iterable<NormalizationEntity>,topClasses:boolean,topRoles=topClasses):void{this.signature.set(signature,topClasses,topRoles);}
  private largerThan(value:FactExpression,n:number):boolean {
    if(n===0)return this.top(value)||value instanceof E.OWLDatatype;
    if(!(value instanceof E.OWLLiteral)&&'type'in value&&['Datatype','DataComplementOf','DataIntersectionOf','DataUnionOf','DataOneOf','DatatypeRestriction'].includes(value.type)&&this.top(value))return true;
    return value instanceof E.OWLDatatype&&[E.XSD_NS+'string',E.XSD_NS+'dateTime',E.XSD_NS+'dateTimeStamp'].includes(value.iri);
  }
  private minBottom(n:number,p:Property,filler:E.ClassExpression|E.DataRange):boolean{return n>0&&(this.bottom(factProperty(p))||this.bottom(filler));}
  private maxBottom(n:number,p:Property,filler:E.ClassExpression|E.DataRange):boolean{return this.bottom(factProperty(p))&&this.largerThan(filler,n);}
  private minTop(n:number,p:Property,filler:E.ClassExpression|E.DataRange):boolean{return n===0||this.top(factProperty(p))&&this.largerThan(filler,n-1);}
  private maxTop(p:Property,filler:E.ClassExpression|E.DataRange):boolean{return this.bottom(factProperty(p))||this.bottom(filler);}
  bottom(value:FactExpression):boolean {
    if(!(value instanceof E.OWLLiteral)){
      if(value.type==='OWLClass'){if(E.isOWLNothing(value))return true;if(E.isOWLThing(value))return false;}
      if(value.type==='ObjectProperty'){if(E.isBottomObjectProperty(value))return true;if(E.isTopObjectProperty(value))return false;}
      if(value.type==='DataProperty'){if(E.isBottomDataProperty(value))return true;if(E.isTopDataProperty(value))return false;}
      if(value.type==='Datatype'&&E.isTopDatatype(value))return false;
    }
    const result=this.bottomVisit(value);this.#bottomState=result;return this.#bottomState;
  }
  private bottomVisit(value:FactExpression):boolean {
    if(value instanceof E.OWLLiteral)return false;
    switch(value.type){
      case 'ObjectInverseOf':return this.bottom(factProperty(value.property));
      case 'OWLClass':return !this.signature.topClasses&&!this.signature.keys.has(entityKey(value));
      case 'ObjectProperty':case 'DataProperty':return !this.signature.topRoles&&!this.signature.keys.has(entityKey(value));
      case 'ObjectComplementOf':case 'DataComplementOf':return this.top(value.operand);
      case 'ObjectIntersectionOf':return value.operands.some(item=>this.bottom(item));
      case 'ObjectUnionOf':return value.operands.every(item=>this.bottom(item));
      case 'ObjectOneOf':return value.individuals.length===0;
      case 'ObjectHasSelf':case 'ObjectHasValue':case 'DataHasValue':return this.bottom(factProperty(value.property));
      case 'ObjectSomeValuesFrom':case 'DataSomeValuesFrom':return this.minBottom(1,value.property,value.filler);
      case 'ObjectAllValuesFrom':return this.top(factProperty(value.property))&&this.bottom(value.filler);
      case 'DataAllValuesFrom':return this.top(factProperty(value.property))&&!this.top(value.filler);
      case 'ObjectMinCardinality':return this.minBottom(value.cardinality,value.property,E.cardinalityFiller(value,false));
      case 'DataMinCardinality':return this.minBottom(value.cardinality,value.property,E.cardinalityFiller(value,true));
      case 'ObjectMaxCardinality':return this.maxBottom(value.cardinality,value.property,E.cardinalityFiller(value,false));
      case 'DataMaxCardinality':return this.maxBottom(value.cardinality,value.property,E.cardinalityFiller(value,true));
      case 'ObjectExactCardinality':{const filler=E.cardinalityFiller(value,false);return this.minBottom(value.cardinality,value.property,filler)||this.maxBottom(value.cardinality,value.property,filler);}
      case 'DataExactCardinality':{const filler=E.cardinalityFiller(value,true);return this.minBottom(value.cardinality,value.property,filler)||this.maxBottom(value.cardinality,value.property,filler);}
      case 'Datatype':return false;
      case 'DataOneOf':return value.values.length===0;
      // The FaCT visitor has explicit handlers for these data nodes.
      case 'DatatypeRestriction':return false;
      case 'DataIntersectionOf':for(const item of value.operands)if(this.bottom(item))return this.#bottomState;return false;
      case 'DataUnionOf':for(const item of value.operands)if(!this.bottom(item))return this.#bottomState;return true;
    }
  }
  top(value:FactExpression):boolean {
    if(!(value instanceof E.OWLLiteral)){
      if(value.type==='OWLClass'){if(E.isOWLThing(value))return true;if(E.isOWLNothing(value))return false;}
      if(value.type==='ObjectProperty'){if(E.isTopObjectProperty(value))return true;if(E.isBottomObjectProperty(value))return false;}
      if(value.type==='DataProperty'){if(E.isTopDataProperty(value))return true;if(E.isBottomDataProperty(value))return false;}
      if(value.type==='Datatype'&&E.isTopDatatype(value))return true;
    }
    const result=this.topVisit(value);this.#topState=result;return this.#topState;
  }
  private topVisit(value:FactExpression):boolean {
    if(value instanceof E.OWLLiteral)return false;
    switch(value.type){
      case 'ObjectInverseOf':return this.top(factProperty(value.property));
      case 'OWLClass':return this.signature.topClasses&&!this.signature.keys.has(entityKey(value));
      case 'ObjectProperty':case 'DataProperty':return this.signature.topRoles&&!this.signature.keys.has(entityKey(value));
      case 'ObjectComplementOf':case 'DataComplementOf':return this.bottom(value.operand);
      case 'ObjectIntersectionOf':return value.operands.every(item=>this.top(item));
      case 'ObjectUnionOf':return value.operands.some(item=>this.top(item));
      case 'ObjectOneOf':case 'DataOneOf':return false;
      case 'ObjectHasSelf':case 'ObjectHasValue':case 'DataHasValue':return this.top(factProperty(value.property));
      case 'ObjectSomeValuesFrom':case 'DataSomeValuesFrom':return this.minTop(1,value.property,value.filler);
      case 'ObjectAllValuesFrom':case 'DataAllValuesFrom':return this.top(value.filler)||this.bottom(factProperty(value.property));
      case 'ObjectMinCardinality':return this.minTop(value.cardinality,value.property,E.cardinalityFiller(value,false));
      case 'DataMinCardinality':return this.minTop(value.cardinality,value.property,E.cardinalityFiller(value,true));
      case 'ObjectMaxCardinality':return this.maxTop(value.property,E.cardinalityFiller(value,false));
      case 'DataMaxCardinality':return this.maxTop(value.property,E.cardinalityFiller(value,true));
      case 'ObjectExactCardinality':{const filler=E.cardinalityFiller(value,false);return this.minTop(value.cardinality,value.property,filler)&&this.maxTop(value.property,filler);}
      case 'DataExactCardinality':{const filler=E.cardinalityFiller(value,true);return this.minTop(value.cardinality,value.property,filler)&&this.maxTop(value.property,filler);}
      case 'Datatype':return E.isTopDatatype(value);
      case 'DatatypeRestriction':return false;
      case 'DataIntersectionOf':return value.operands.some(item=>!this.top(item));
      case 'DataUnionOf':return value.operands.some(item=>this.top(item));
    }
  }
  isLocal(axiom:InputAxiom,signature:Iterable<NormalizationEntity>,topClasses=false,topRoles=topClasses):boolean {
    this.setSignature(signature,topClasses,topRoles);return this.local(axiom);
  }
  local(axiom:InputAxiom):boolean {
    const result=this.localVisit(axiom);this.#localState=result;return result;
  }
  private localVisit(axiom:InputAxiom):boolean {
    if(isRule(axiom))return this.#localState;
    const equivalent=(values:readonly FactExpression[])=>{const first=values[0];return values.length<=1||first!==undefined&&(this.bottom(first)?values.slice(1).every(value=>this.bottom(value)):this.top(first)&&values.slice(1).every(value=>this.top(value)));};
    const disjoint=(values:readonly FactExpression[])=>{let nonBottom=false;for(const value of values)if(!this.bottom(value)){if(nonBottom)return false;nonBottom=true;}return true;};
    switch(axiom.axiomType){
      case 'Declaration':return true;
      case 'AnnotationAssertion':case 'SubAnnotationPropertyOf':case 'AnnotationPropertyDomain':case 'AnnotationPropertyRange':case 'HasKey':case 'DatatypeDefinition':return this.#localState;
      case 'ImportsDeclaration':return this.#localState;
      case 'EquivalentClasses':return equivalent(axiom.classExpressions);
      case 'DisjointClasses':return disjoint(axiom.classExpressions);
      case 'DisjointUnion':{const lhsTop=this.top(axiom.owlClass);if(!lhsTop&&!this.bottom(axiom.owlClass))return false;let topFound=false;for(const value of axiom.classExpressions)if(!this.bottom(value)){if(!lhsTop||!this.top(value)||topFound)return false;topFound=true;}return !lhsTop||topFound;}
      case 'SubClassOf':return this.bottom(axiom.subClass)||this.top(axiom.superClass);
      case 'ClassAssertion':return this.top(axiom.classExpression);
      case 'EquivalentObjectProperties':return equivalent(axiom.properties.map(factProperty));
      case 'EquivalentDataProperties':return equivalent(axiom.properties);
      case 'DisjointObjectProperties':return disjoint(axiom.properties.map(factProperty));
      case 'DisjointDataProperties':return disjoint(axiom.properties);
      case 'InverseObjectProperties':{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');return this.bottom(factProperty(first))&&this.bottom(factProperty(second))||this.top(factProperty(first))&&this.top(factProperty(second));}
      case 'SubObjectPropertyOf':case 'SubDataPropertyOf':return this.top(factProperty(axiom.superProperty))||this.bottom(factProperty(axiom.subProperty));
      case 'SubObjectPropertyChainOf':return this.#localState;
      case 'ObjectPropertyDomain':case 'DataPropertyDomain':return this.top(axiom.domain)||this.bottom(factProperty(axiom.property));
      case 'ObjectPropertyRange':case 'DataPropertyRange':return this.top(axiom.range)||this.bottom(factProperty(axiom.property));
      case 'TransitiveObjectProperty':case 'SymmetricObjectProperty':return this.bottom(factProperty(axiom.property))||this.top(factProperty(axiom.property));
      case 'ReflexiveObjectProperty':case 'ObjectPropertyAssertion':return this.top(factProperty(axiom.property));
      case 'IrreflexiveObjectProperty':case 'AsymmetricObjectProperty':case 'FunctionalObjectProperty':case 'InverseFunctionalObjectProperty':case 'FunctionalDataProperty':case 'NegativeObjectPropertyAssertion':return this.bottom(factProperty(axiom.property));
      // Source checks the literal object, rather than the data property.
      case 'DataPropertyAssertion':return this.top(E.literal(E.assertionLiteral(axiom)));
      case 'NegativeDataPropertyAssertion':return this.bottom(E.literal(E.assertionLiteral(axiom)));
      case 'SameIndividual':case 'DifferentIndividuals':return false;
    }
  }
}
