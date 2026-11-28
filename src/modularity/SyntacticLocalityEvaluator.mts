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
  static top(range:E.DataRange):boolean{switch(range.type){case 'Datatype':return E.isTopDatatype(range);case 'DataComplementOf':return this.empty(range.operand);case 'DataIntersectionOf':return range.operands.every(value=>this.top(value));case 'DataUnionOf':return range.operands.some(value=>this.top(value));default:return false;}}
  static empty(range:E.DataRange):boolean{switch(range.type){case 'DataComplementOf':return this.top(range.operand);case 'DataIntersectionOf':return range.operands.some(value=>this.empty(value));case 'DataUnionOf':return range.operands.every(value=>this.empty(value));case 'DataOneOf':return range.values.length===0;default:return false;}}
  static proper(range:E.DataRange):boolean{switch(range.type){case 'Datatype':return builtInDatatypeIRIs.has(range.iri)&&!E.isTopDatatype(range);case 'DataOneOf':return true;case 'DatatypeRestriction':return this.proper(range.datatype);case 'DataComplementOf':return this.atLeast(range.operand,1);case 'DataIntersectionOf':return range.operands.some(value=>this.proper(value));default:return false;}}
  static atLeast(range:E.DataRange,n:number):boolean{
    if(n<=0||this.top(range))return true;
    switch(range.type){
      case 'Datatype':return builtInDatatypeIRIs.has(range.iri)&&(range.iri===E.XSD_NS+'boolean'?n<=2:n===1||!finiteDatatypes.has(range.iri));
      case 'DataOneOf':return n===1&&range.values.length>0;
      case 'DataUnionOf':return range.operands.some(value=>this.atLeast(value,n));
      case 'DataComplementOf':return n===1&&this.proper(range.operand);
      case 'DataIntersectionOf':return range.operands.some((value,index)=>this.atLeast(value,n)&&range.operands.every((other,j)=>j===index||this.top(other)));
      default:return false;
    }
  }
  static upper(range:E.DataRange):number{
    if(this.empty(range))return 0;
    switch(range.type){
      case 'Datatype':return range.iri===E.XSD_NS+'boolean'?2:Infinity;
      case 'DataOneOf':return range.values.length;
      case 'DatatypeRestriction':return this.upper(range.datatype);
      case 'DataIntersectionOf':return Math.min(Infinity,...range.operands.map(value=>this.upper(value)));
      case 'DataUnionOf':{let sum=0;for(const value of range.operands){const n=this.upper(value);if(n===Infinity||sum>Number.MAX_SAFE_INTEGER-n)return Infinity;sum+=n;}return sum;}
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
      case 'OWLClass':return E.isOWLNothing(value)||!E.isOWLThing(value)&&this.#kind==='BOTTOM'&&!this.#signature.has(entityKey(value));
      case 'ObjectComplementOf':return this.top(value.operand);
      case 'ObjectIntersectionOf':return value.operands.some(item=>this.bottom(item));
      case 'ObjectUnionOf':return value.operands.every(item=>this.bottom(item));
      case 'ObjectOneOf':return value.individuals.length===0;
      case 'ObjectSomeValuesFrom':return this.objectBottom(value.property)||this.bottom(value.filler);
      case 'ObjectAllValuesFrom':return this.objectTop(value.property)&&this.bottom(value.filler);
      case 'ObjectHasSelf':case 'ObjectHasValue':return this.objectBottom(value.property);
      case 'ObjectMinCardinality':return value.cardinality>0&&(this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false)));
      case 'ObjectMaxCardinality':return value.cardinality===0&&this.objectTop(value.property)&&this.top(E.cardinalityFiller(value,false));
      case 'ObjectExactCardinality':return value.cardinality===0?this.objectTop(value.property)&&this.top(E.cardinalityFiller(value,false)):this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false));
      case 'DataSomeValuesFrom':return this.dataBottom(value.property)||DataRangeFacts.empty(value.filler);
      case 'DataAllValuesFrom':return this.dataTop(value.property)&&DataRangeFacts.proper(value.filler);
      case 'DataHasValue':return this.dataBottom(value.property);
      case 'DataMinCardinality':return value.cardinality>0&&(this.dataBottom(value.property)||DataRangeFacts.upper(E.cardinalityFiller(value,true))<value.cardinality);
      case 'DataMaxCardinality':return this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality+1);
      case 'DataExactCardinality':return value.cardinality>0&&(this.dataBottom(value.property)||DataRangeFacts.upper(E.cardinalityFiller(value,true))<value.cardinality)||this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality+1);
    }
  }
  top(value:E.ClassExpression):boolean{
    switch(value.type){
      case 'OWLClass':return E.isOWLThing(value)||!E.isOWLNothing(value)&&this.#kind==='TOP'&&!this.#signature.has(entityKey(value));
      case 'ObjectComplementOf':return this.bottom(value.operand);
      case 'ObjectIntersectionOf':return value.operands.every(item=>this.top(item));
      case 'ObjectUnionOf':return value.operands.some(item=>this.top(item));
      case 'ObjectOneOf':return false;
      case 'ObjectSomeValuesFrom':return this.objectTop(value.property)&&this.top(value.filler);
      case 'ObjectAllValuesFrom':return this.objectBottom(value.property)||this.top(value.filler);
      case 'ObjectHasSelf':case 'ObjectHasValue':return this.objectTop(value.property);
      case 'ObjectMinCardinality':return value.cardinality===0||value.cardinality===1&&this.objectTop(value.property)&&this.top(E.cardinalityFiller(value,false));
      case 'ObjectMaxCardinality':return this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false));
      case 'ObjectExactCardinality':return value.cardinality===0&&(this.objectBottom(value.property)||this.bottom(E.cardinalityFiller(value,false)));
      case 'DataSomeValuesFrom':return this.dataTop(value.property)&&DataRangeFacts.atLeast(value.filler,1);
      case 'DataAllValuesFrom':return this.dataBottom(value.property)||DataRangeFacts.top(value.filler);
      case 'DataHasValue':return this.dataTop(value.property);
      case 'DataMinCardinality':return value.cardinality===0||this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality);
      case 'DataMaxCardinality':return this.dataBottom(value.property)||DataRangeFacts.upper(E.cardinalityFiller(value,true))<=value.cardinality;
      case 'DataExactCardinality':return value.cardinality===0&&this.dataBottom(value.property)||this.dataTop(value.property)&&DataRangeFacts.atLeast(E.cardinalityFiller(value,true),value.cardinality)&&DataRangeFacts.upper(E.cardinalityFiller(value,true))<=value.cardinality;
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
      case 'SubClassOf':return e.bottom(axiom.subClass)||e.top(axiom.superClass);
      case 'EquivalentClasses':return new Set(axiom.classExpressions.map(E.structuralKey)).size<=1||axiom.classExpressions.every(value=>e.bottom(value))||axiom.classExpressions.every(value=>e.top(value));
      case 'DisjointClasses':return axiom.classExpressions.filter(value=>!e.bottom(value)).length<=1;
      case 'DisjointUnion':return e.bottom(axiom.owlClass)?axiom.classExpressions.every(value=>e.bottom(value)):e.top(axiom.owlClass)&&axiom.classExpressions.filter(value=>e.top(value)).length===1&&axiom.classExpressions.every(value=>e.top(value)||e.bottom(value));
      case 'ClassAssertion':return e.top(axiom.classExpression);
      case 'ObjectPropertyDomain':return e.objectBottom(axiom.property)||e.top(axiom.domain);
      case 'ObjectPropertyRange':return e.objectBottom(axiom.property)||e.top(axiom.range);
      case 'DataPropertyDomain':return e.dataBottom(axiom.property)||e.top(axiom.domain);
      case 'DataPropertyRange':return e.dataBottom(axiom.property)||DataRangeFacts.top(axiom.range);
      case 'SubObjectPropertyOf':return e.objectBottom(axiom.subProperty)||e.objectTop(axiom.superProperty)||E.exprEquals(axiom.subProperty,axiom.superProperty);
      case 'SubDataPropertyOf':return e.dataBottom(axiom.subProperty)||e.dataTop(axiom.superProperty)||E.exprEquals(axiom.subProperty,axiom.superProperty);
      case 'SubObjectPropertyChainOf':return e.objectTop(axiom.superProperty)||axiom.propertyChain.some(value=>e.objectBottom(value));
      case 'EquivalentObjectProperties':return new Set(axiom.properties.map(E.structuralKey)).size<=1||axiom.properties.every(value=>e.objectBottom(value))||axiom.properties.every(value=>e.objectTop(value));
      case 'EquivalentDataProperties':return new Set(axiom.properties.map(E.structuralKey)).size<=1||axiom.properties.every(value=>e.dataBottom(value))||axiom.properties.every(value=>e.dataTop(value));
      case 'InverseObjectProperties':{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');return e.objectBottom(first)&&e.objectBottom(second)||e.objectTop(first)&&e.objectTop(second)||E.exprEquals(E.objectInverseOf(first),second);}
      case 'DisjointObjectProperties':return axiom.properties.filter(value=>!e.objectBottom(value)).length<=1;
      case 'DisjointDataProperties':return axiom.properties.filter(value=>!e.dataBottom(value)).length<=1;
      case 'SymmetricObjectProperty':case 'TransitiveObjectProperty':return e.objectBottom(axiom.property)||e.objectTop(axiom.property);
      case 'AsymmetricObjectProperty':case 'IrreflexiveObjectProperty':case 'FunctionalObjectProperty':case 'InverseFunctionalObjectProperty':return e.objectBottom(axiom.property);
      case 'ReflexiveObjectProperty':case 'ObjectPropertyAssertion':return e.objectTop(axiom.property);
      case 'NegativeObjectPropertyAssertion':return e.objectBottom(axiom.property);
      case 'FunctionalDataProperty':case 'NegativeDataPropertyAssertion':return e.dataBottom(axiom.property);
      case 'DataPropertyAssertion':return e.dataTop(axiom.property);
      case 'HasKey':return e.bottom(axiom.classExpression);
      case 'DatatypeDefinition':case 'SameIndividual':case 'DifferentIndividuals':return false;
      default:return false;
    }
  }
}
