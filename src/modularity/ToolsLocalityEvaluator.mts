import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// OWLAPI tools decomposition visitors, dee53400, Apache-2.0 alternative.
// Legacy visitor state and calculus differences are intentionally retained for comparison.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {entityKey} from './Signature.mjs';
import {builtInDatatypeIRIs} from './DatatypeVocabulary.mjs';
type Expression=E.ClassExpression|E.DataRange|E.OWLObjectProperty|E.OWLDataProperty|E.OWLObjectInverseOf|E.OWLLiteral;
type Property=E.ObjectPropertyExpression|E.OWLDataProperty;
const finite=new Set(['language','long','int','short','byte','unsignedLong','unsignedInt','unsignedShort','unsignedByte','float','double','boolean'].map(name=>E.XSD_NS+name));
function property(value:Property):E.OWLObjectProperty|E.OWLDataProperty|E.OWLObjectInverseOf {
  if(value instanceof E.OWLObjectInverseOf)return value;
  if(value instanceof E.OWLDataProperty)return value;
  const iri=E.iriString(E.namedPropertyOf(value));if(iri===null)throw new TypeError('Property has no IRI');return E.objectProperty(iri);
}
export class ToolsSignature {
  readonly keys:Set<string>;topClasses:boolean;topRoles:boolean;
  constructor(signature:Iterable<NormalizationEntity>=[],topClasses=false,topRoles=topClasses){this.keys=new Set([...signature].map(entityKey));this.topClasses=topClasses;this.topRoles=topRoles;}
}
export class ToolsLocalityEvaluator {
  #signature=new ToolsSignature();#bottomState=false;#topState=false;
  setSignature(signature:Iterable<NormalizationEntity>,topClasses:boolean,topRoles=topClasses):void{this.#signature=new ToolsSignature(signature,topClasses,topRoles);}
  setSignatureValue(signature:ToolsSignature):void{this.#signature=signature;}
  private largerThan(value:Expression,n:number):boolean {
    if(n===0)return this.top(value)||value instanceof E.OWLDatatype;
    return value instanceof E.OWLDatatype&&builtInDatatypeIRIs.has(value.iri)&&!finite.has(value.iri);
  }
  private minBottom(n:number,p:Property,filler:E.ClassExpression|E.DataRange):boolean{return n>0&&(this.bottom(property(p))||this.bottom(filler));}
  private maxBottom(n:number,p:Property,filler:E.ClassExpression|E.DataRange):boolean{return this.bottom(property(p))&&this.largerThan(filler,n);}
  private minTop(n:number,p:Property,filler:E.ClassExpression|E.DataRange):boolean{return n===0||this.top(property(p))&&this.largerThan(filler,n-1);}
  private maxTop(p:Property,filler:E.ClassExpression|E.DataRange):boolean{return this.bottom(property(p))||this.bottom(filler);}
  bottom(value:Expression):boolean {
    if(!(value instanceof E.OWLLiteral)){
      if(value.type===S.OWLClass){if(E.isOWLNothing(value))return true;if(E.isOWLThing(value))return false;}
      if(value.type===S.ObjectProperty){if(E.isBottomObjectProperty(value))return true;if(E.isTopObjectProperty(value))return false;}
      if(value.type===S.DataProperty){if(E.isBottomDataProperty(value))return true;if(E.isTopDataProperty(value))return false;}
      if(value.type===S.Datatype&&E.isTopDatatype(value))return false;
    }
    const result=this.bottomVisit(value);this.#bottomState=result;return result;
  }
  private bottomVisit(value:Expression):boolean {
    if(value instanceof E.OWLLiteral)return false;
    switch(value.type){
      case S.ObjectInverseOf:return this.bottom(property(value.property));
      case S.OWLClass:return !this.#signature.topClasses&&!this.#signature.keys.has(entityKey(value));
      case S.ObjectProperty:case S.DataProperty:return !this.#signature.topRoles&&!this.#signature.keys.has(entityKey(value));
      case S.ObjectComplementOf:case S.DataComplementOf:return this.top(value.operand);
      case S.ObjectIntersectionOf:return value.operands.some(item=>this.bottom(item));
      case S.ObjectUnionOf:return value.operands.every(item=>this.bottom(item));
      case S.ObjectOneOf:return value.individuals.length===0;
      case S.ObjectHasSelf:case S.ObjectHasValue:case S.DataHasValue:return this.bottom(property(value.property));
      case S.ObjectSomeValuesFrom:case S.DataSomeValuesFrom:return this.minBottom(1,value.property,value.filler);
      case S.ObjectAllValuesFrom:return this.top(property(value.property))&&this.bottom(value.filler);
      case S.DataAllValuesFrom:return this.top(property(value.property))&&!this.top(value.filler);
      case S.ObjectMinCardinality:return this.minBottom(value.cardinality,value.property,E.cardinalityFiller(value,false));
      case S.DataMinCardinality:return this.minBottom(value.cardinality,value.property,E.cardinalityFiller(value,true));
      case S.ObjectMaxCardinality:return this.maxBottom(value.cardinality,value.property,E.cardinalityFiller(value,false));
      case S.DataMaxCardinality:return this.maxBottom(value.cardinality,value.property,E.cardinalityFiller(value,true));
      case S.ObjectExactCardinality:{const filler=E.cardinalityFiller(value,false);return this.minBottom(value.cardinality,value.property,filler)||this.maxBottom(value.cardinality,value.property,filler);}
      case S.DataExactCardinality:{const filler=E.cardinalityFiller(value,true);return this.minBottom(value.cardinality,value.property,filler)||this.maxBottom(value.cardinality,value.property,filler);}
      case S.Datatype:return false;
      case S.DataOneOf:return value.values.length===0;
      // The Java visitor does not handle these nodes; its previous field survives.
      case S.DatatypeRestriction:case S.DataIntersectionOf:case S.DataUnionOf:return this.#bottomState;
    }
  }
  top(value:Expression):boolean {
    if(!(value instanceof E.OWLLiteral)){
      if(value.type===S.OWLClass){if(E.isOWLThing(value))return true;if(E.isOWLNothing(value))return false;}
      if(value.type===S.ObjectProperty){if(E.isTopObjectProperty(value))return true;if(E.isBottomObjectProperty(value))return false;}
      if(value.type===S.DataProperty){if(E.isTopDataProperty(value))return true;if(E.isBottomDataProperty(value))return false;}
      if(value.type===S.Datatype&&E.isTopDatatype(value))return true;
    }
    const result=this.topVisit(value);this.#topState=result;return result;
  }
  private topVisit(value:Expression):boolean {
    if(value instanceof E.OWLLiteral)return false;
    switch(value.type){
      case S.ObjectInverseOf:return this.top(property(value.property));
      case S.OWLClass:return this.#signature.topClasses&&!this.#signature.keys.has(entityKey(value));
      case S.ObjectProperty:case S.DataProperty:return this.#signature.topRoles&&!this.#signature.keys.has(entityKey(value));
      case S.ObjectComplementOf:case S.DataComplementOf:return this.bottom(value.operand);
      case S.ObjectIntersectionOf:return value.operands.every(item=>this.top(item));
      case S.ObjectUnionOf:return value.operands.some(item=>this.top(item));
      case S.ObjectOneOf:case S.DataOneOf:return false;
      case S.ObjectHasSelf:case S.ObjectHasValue:case S.DataHasValue:return this.top(property(value.property));
      case S.ObjectSomeValuesFrom:case S.DataSomeValuesFrom:return this.minTop(1,value.property,value.filler);
      case S.ObjectAllValuesFrom:case S.DataAllValuesFrom:return this.top(value.filler)||this.bottom(property(value.property));
      case S.ObjectMinCardinality:return this.minTop(value.cardinality,value.property,E.cardinalityFiller(value,false));
      case S.DataMinCardinality:return this.minTop(value.cardinality,value.property,E.cardinalityFiller(value,true));
      case S.ObjectMaxCardinality:return this.maxTop(value.property,E.cardinalityFiller(value,false));
      case S.DataMaxCardinality:return this.maxTop(value.property,E.cardinalityFiller(value,true));
      case S.ObjectExactCardinality:{const filler=E.cardinalityFiller(value,false);return this.minTop(value.cardinality,value.property,filler)&&this.maxTop(value.property,filler);}
      case S.DataExactCardinality:{const filler=E.cardinalityFiller(value,true);return this.minTop(value.cardinality,value.property,filler)&&this.maxTop(value.property,filler);}
      case S.Datatype:return E.isTopDatatype(value);
      case S.DatatypeRestriction:return false;
      case S.DataIntersectionOf:case S.DataUnionOf:return this.#topState;
    }
  }
  isLocal(axiom:InputAxiom,signature:Iterable<NormalizationEntity>,topClasses=false,topRoles=topClasses):boolean {
    this.setSignature(signature,topClasses,topRoles);return this.local(axiom);
  }
  local(axiom:InputAxiom):boolean {
    if(isRule(axiom))return true;
    const equivalent=(values:readonly Expression[])=>{const first=values[0];return values.length<=1||first!==undefined&&(this.top(first)?values.slice(1).every(value=>this.top(value)):this.bottom(first)&&values.slice(1).every(value=>this.bottom(value)));};
    const disjoint=(values:readonly Expression[])=>{let nonBottom=false;for(const value of values)if(!this.bottom(value)){if(nonBottom)return false;nonBottom=true;}return true;};
    switch(axiom.axiomType){
      case S.Declaration:case S.AnnotationAssertion:case S.SubAnnotationPropertyOf:case S.AnnotationPropertyDomain:case S.AnnotationPropertyRange:case S.HasKey:case S.DatatypeDefinition:return true;
      case 'ImportsDeclaration':return false;
      case S.EquivalentClasses:return equivalent(axiom.classExpressions);
      case S.DisjointClasses:return disjoint(axiom.classExpressions);
      case S.DisjointUnion:{const lhsTop=this.top(axiom.owlClass);if(!lhsTop&&!this.bottom(axiom.owlClass))return false;let topFound=false;for(const value of axiom.classExpressions)if(!this.bottom(value)){if(!lhsTop||!this.top(value)||topFound)return false;topFound=true;}return !lhsTop||topFound;}
      case S.SubClassOf:return this.bottom(axiom.subClass)||this.top(axiom.superClass);
      case S.ClassAssertion:return this.top(axiom.classExpression);
      case S.EquivalentObjectProperties:return equivalent(axiom.properties.map(property));
      case S.EquivalentDataProperties:return equivalent(axiom.properties);
      case S.DisjointObjectProperties:return disjoint(axiom.properties.map(property));
      case S.DisjointDataProperties:return disjoint(axiom.properties);
      case S.InverseObjectProperties:{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');return this.bottom(property(first))&&this.bottom(property(second))||this.top(property(first))&&this.top(property(second));}
      case S.SubObjectPropertyOf:case S.SubDataPropertyOf:return this.top(property(axiom.superProperty))||this.bottom(property(axiom.subProperty));
      case S.SubObjectPropertyChainOf:return this.top(property(axiom.superProperty))||axiom.propertyChain.some(value=>this.bottom(property(value)));
      case S.ObjectPropertyDomain:case S.DataPropertyDomain:return this.top(axiom.domain)||this.bottom(property(axiom.property));
      case S.ObjectPropertyRange:case S.DataPropertyRange:return this.top(axiom.range)||this.bottom(property(axiom.property));
      case S.TransitiveObjectProperty:case S.SymmetricObjectProperty:return this.bottom(property(axiom.property))||this.top(property(axiom.property));
      case S.ReflexiveObjectProperty:case S.ObjectPropertyAssertion:return this.top(property(axiom.property));
      case S.IrreflexiveObjectProperty:case S.AsymmetricObjectProperty:case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:case S.FunctionalDataProperty:case S.NegativeObjectPropertyAssertion:return this.bottom(property(axiom.property));
      // Source checks the literal object, rather than the data property.
      case S.DataPropertyAssertion:return this.top(E.literal(E.assertionLiteral(axiom)));
      case S.NegativeDataPropertyAssertion:return this.bottom(E.literal(E.assertionLiteral(axiom)));
      case S.SameIndividual:case S.DifferentIndividuals:return false;
    }
  }
}
