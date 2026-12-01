import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// OWLAPI dee53400 SyntacticLocalityEvaluator, Apache-2.0 alternative.
// A deliberately conservative syntactic calculus; no reasoner answers are substituted.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import type {LocalityEvaluator,SemanticLocalityKind} from './Locality.mjs';
import {entityKey} from './Signature.mjs';
import {builtInDatatypeIRIs} from './LocalityRewriter.mjs';
const finiteDatatypes=new Set(['language','long','int','short','byte','unsignedLong','unsignedInt','unsignedShort','unsignedByte','float','double','boolean'].map(name=>E.XSD_NS+name));
class DataRangeFacts {
  static top(range:E.DataRange):boolean{switch(range.type){case S.Datatype:return E.isTopDatatype(range);case S.DataComplementOf:return this.empty(range.operand);case S.DataIntersectionOf:return range.operands.every(value=>this.top(value));case S.DataUnionOf:return range.operands.some(value=>this.top(value));default:return false;}}
  static empty(range:E.DataRange):boolean{switch(range.type){case S.DataComplementOf:return this.top(range.operand);case S.DataIntersectionOf:return range.operands.some(value=>this.empty(value));case S.DataUnionOf:return range.operands.every(value=>this.empty(value));case S.DataOneOf:return range.values.length===0;default:return false;}}
  static proper(range:E.DataRange):boolean{switch(range.type){case S.Datatype:return builtInDatatypeIRIs.has(range.iri)&&!E.isTopDatatype(range);case S.DataOneOf:return true;case S.DatatypeRestriction:return this.proper(range.datatype);case S.DataComplementOf:return this.atLeast(range.operand,1);case S.DataIntersectionOf:return range.operands.some(value=>this.proper(value));default:return false;}}
  static atLeast(range:E.DataRange,n:number):boolean{
    if(n<=0||this.top(range))return true;
    switch(range.type){
      case S.Datatype:return builtInDatatypeIRIs.has(range.iri)&&(range.iri===E.XSD_NS+'boolean'?n<=2:n===1||!finiteDatatypes.has(range.iri));
      case S.DataOneOf:return n===1&&range.values.length>0;
      case S.DataUnionOf:return range.operands.some(value=>this.atLeast(value,n));
      case S.DataComplementOf:return n===1&&this.proper(range.operand);
      case S.DataIntersectionOf:return range.operands.some((value,index)=>this.atLeast(value,n)&&range.operands.every((other,j)=>j===index||this.top(other)));
      default:return false;
    }
  }
  static upper(range:E.DataRange):number{
    if(this.empty(range))return 0;
    switch(range.type){
      case S.Datatype:return range.iri===E.XSD_NS+'boolean'?2:Infinity;
      case S.DataOneOf:return range.values.length;
      case S.DatatypeRestriction:return this.upper(range.datatype);
      case S.DataIntersectionOf:return Math.min(Infinity,...range.operands.map(value=>this.upper(value)));
      case S.DataUnionOf:{let sum=0;for(const value of range.operands){const n=this.upper(value);if(n===Infinity||sum>Number.MAX_SAFE_INTEGER-n)return Infinity;sum+=n;}return sum;}
      default:return Infinity;
    }
  }
}
class ExpressionClassifier {
  readonly #kind:SemanticLocalityKind;readonly #signature:ReadonlySet<string>;
  constructor(kind:SemanticLocalityKind,signature:Iterable<NormalizationEntity>){this.#kind=kind;this.#signature=new Set([...signature].map(entityKey));}
  objectBottom(value:E.ObjectPropertyExpression):boolean{const named=E.namedPropertyOf(value);return E.isBottomObjectProperty(named)||!E.isTopObjectProperty(named)&&this.#kind==='BOTTOM'&&!this.#signature.has(entityKey(named));}
  objectTop(value:E.ObjectPropertyExpression):boolean{const named=E.namedPropertyOf(value);return E.isTopObjectProperty(named)||!E.isBottomObjectProperty(named)&&this.#kind==='TOP'&&!this.#signature.has(entityKey(named));}
  dataBottom(value:E.OWLDataProperty):boolean{return E.isBottomDataProperty(value)||!E.isTopDataProperty(value)&&this.#kind==='BOTTOM'&&!this.#signature.has(entityKey(value));}
  dataTop(value:E.OWLDataProperty):boolean{return E.isTopDataProperty(value)||!E.isBottomDataProperty(value)&&this.#kind==='TOP'&&!this.#signature.has(entityKey(value));}
  bottom(value:E.ClassExpression):boolean{
    switch(value.type){
      case S.OWLClass:return E.isOWLNothing(value)||!E.isOWLThing(value)&&this.#kind==='BOTTOM'&&!this.#signature.has(entityKey(value));
      case S.ObjectComplementOf:return this.top(value.operand);
      case S.ObjectIntersectionOf:return value.operands.some(item=>this.bottom(item));
      case S.ObjectUnionOf:return value.operands.every(item=>this.bottom(item));
      case S.ObjectOneOf:return value.individuals.length===0;
      case S.ObjectSomeValuesFrom:return this.objectBottom(value.property)||this.bottom(value.filler);
      case S.ObjectAllValuesFrom:return this.objectTop(value.property)&&this.bottom(value.filler);
      case S.ObjectHasSelf:case S.ObjectHasValue:return this.objectBottom(value.property);
      case S.ObjectMinCardinality:return value.cardinality>0&&(this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false)));
      case S.ObjectMaxCardinality:return value.cardinality===0&&this.objectTop(value.property)&&this.top(E.cardinalityFiller(value,false));
      case S.ObjectExactCardinality:return value.cardinality===0?this.objectTop(value.property)&&this.top(E.cardinalityFiller(value,false)):this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false));
      case S.DataSomeValuesFrom:return this.dataBottom(value.property)||DataRangeFacts.empty(value.filler);
      case S.DataAllValuesFrom:return this.dataTop(value.property)&&DataRangeFacts.proper(value.filler);
      case S.DataHasValue:return this.dataBottom(value.property);
      case S.DataMinCardinality:return value.cardinality>0&&(this.dataBottom(value.property)||DataRangeFacts.upper(E.cardinalityFiller(value,true))<value.cardinality);
      case S.DataMaxCardinality:return this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality+1);
      case S.DataExactCardinality:return value.cardinality>0&&(this.dataBottom(value.property)||DataRangeFacts.upper(E.cardinalityFiller(value,true))<value.cardinality)||this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality+1);
    }
  }
  top(value:E.ClassExpression):boolean{
    switch(value.type){
      case S.OWLClass:return E.isOWLThing(value)||!E.isOWLNothing(value)&&this.#kind==='TOP'&&!this.#signature.has(entityKey(value));
      case S.ObjectComplementOf:return this.bottom(value.operand);
      case S.ObjectIntersectionOf:return value.operands.every(item=>this.top(item));
      case S.ObjectUnionOf:return value.operands.some(item=>this.top(item));
      case S.ObjectOneOf:return false;
      case S.ObjectSomeValuesFrom:return this.objectTop(value.property)&&this.top(value.filler);
      case S.ObjectAllValuesFrom:return this.objectBottom(value.property)||this.top(value.filler);
      case S.ObjectHasSelf:case S.ObjectHasValue:return this.objectTop(value.property);
      case S.ObjectMinCardinality:return value.cardinality===0||value.cardinality===1&&this.objectTop(value.property)&&this.top(E.cardinalityFiller(value,false));
      case S.ObjectMaxCardinality:return this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false));
      case S.ObjectExactCardinality:return value.cardinality===0&&(this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false)));
      case S.DataSomeValuesFrom:return this.dataTop(value.property)&&DataRangeFacts.atLeast(value.filler,1);
      case S.DataAllValuesFrom:return this.dataBottom(value.property)||DataRangeFacts.top(value.filler);
      case S.DataHasValue:return this.dataTop(value.property);
      case S.DataMinCardinality:return value.cardinality===0||this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality);
      case S.DataMaxCardinality:return this.dataBottom(value.property)||DataRangeFacts.upper(E.cardinalityFiller(value,true))<=value.cardinality;
      case S.DataExactCardinality:return value.cardinality===0&&this.dataBottom(value.property)||this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality)&&DataRangeFacts.upper(E.cardinalityFiller(value,true))<=value.cardinality;
    }
  }
}
export class SyntacticLocalityEvaluator implements LocalityEvaluator {
  static readonly BOTTOM=new SyntacticLocalityEvaluator('BOTTOM');
  static readonly TOP=new SyntacticLocalityEvaluator('TOP');
  readonly #kind:SemanticLocalityKind;
  constructor(kind:SemanticLocalityKind){this.#kind=kind;}
  isLocal(axiom:InputAxiom,signature:Iterable<NormalizationEntity>):boolean{
    if(isRule(axiom))return false;if(axiom.axiomType==='ImportsDeclaration'||E.NON_LOGICAL_AXIOM_TYPES.has(axiom.axiomType))return true;
    const e=new ExpressionClassifier(this.#kind,signature);
    switch(axiom.axiomType){
      case S.SubClassOf:return e.bottom(axiom.subClass)||e.top(axiom.superClass);
      case S.EquivalentClasses:return new Set(axiom.classExpressions.map(E.structuralKey)).size<=1||axiom.classExpressions.every(value=>e.bottom(value))||axiom.classExpressions.every(value=>e.top(value));
      case S.DisjointClasses:return axiom.classExpressions.filter(value=>!e.bottom(value)).length<=1;
      case S.DisjointUnion:return e.bottom(axiom.owlClass)?axiom.classExpressions.every(value=>e.bottom(value)):e.top(axiom.owlClass)&&axiom.classExpressions.filter(value=>e.top(value)).length===1&&axiom.classExpressions.every(value=>e.top(value)||e.bottom(value));
      case S.ClassAssertion:return e.top(axiom.classExpression);
      case S.ObjectPropertyDomain:return e.objectBottom(axiom.property)||e.top(axiom.domain);
      case S.ObjectPropertyRange:return e.objectBottom(axiom.property)||e.top(axiom.range);
      case S.DataPropertyDomain:return e.dataBottom(axiom.property)||e.top(axiom.domain);
      case S.DataPropertyRange:return e.dataBottom(axiom.property)||DataRangeFacts.top(axiom.range);
      case S.SubObjectPropertyOf:return e.objectBottom(axiom.subProperty)||e.objectTop(axiom.superProperty)||E.exprEquals(axiom.subProperty,axiom.superProperty);
      case S.SubDataPropertyOf:return e.dataBottom(axiom.subProperty)||e.dataTop(axiom.superProperty)||E.exprEquals(axiom.subProperty,axiom.superProperty);
      case S.SubObjectPropertyChainOf:return e.objectTop(axiom.superProperty)||axiom.propertyChain.some(value=>e.objectBottom(value));
      case S.EquivalentObjectProperties:return new Set(axiom.properties.map(E.structuralKey)).size<=1||axiom.properties.every(value=>e.objectBottom(value))||axiom.properties.every(value=>e.objectTop(value));
      case S.EquivalentDataProperties:return new Set(axiom.properties.map(E.structuralKey)).size<=1||axiom.properties.every(value=>e.dataBottom(value))||axiom.properties.every(value=>e.dataTop(value));
      case S.InverseObjectProperties:{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');return e.objectBottom(first)&&e.objectBottom(second)||e.objectTop(first)&&e.objectTop(second)||E.exprEquals(E.objectInverseOf(first),second);}
      case S.DisjointObjectProperties:return axiom.properties.filter(value=>!e.objectBottom(value)).length<=1;
      case S.DisjointDataProperties:return axiom.properties.filter(value=>!e.dataBottom(value)).length<=1;
      case S.SymmetricObjectProperty:case S.TransitiveObjectProperty:return e.objectBottom(axiom.property)||e.objectTop(axiom.property);
      case S.AsymmetricObjectProperty:case S.IrreflexiveObjectProperty:case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:return e.objectBottom(axiom.property);
      case S.ReflexiveObjectProperty:case S.ObjectPropertyAssertion:return e.objectTop(axiom.property);
      case S.NegativeObjectPropertyAssertion:return e.objectBottom(axiom.property);
      case S.FunctionalDataProperty:case S.NegativeDataPropertyAssertion:return e.dataBottom(axiom.property);
      case S.DataPropertyAssertion:return e.dataTop(axiom.property);
      case S.HasKey:return e.bottom(axiom.classExpression);
      case S.DatatypeDefinition:case S.SameIndividual:case S.DifferentIndividuals:return false;
      default:return false;
    }
  }
}
