// Clark & Parsia 2011 / OWLAPI dee53400, Apache-2.0 alternative.
// This is the legacy calculus used by the Manchester segmenter, including its
// documented differences from the native OWLAPI locality implementation.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import type {LocalityEvaluator} from './Locality.mjs';
import {entityKey} from './Signature.mjs';
import {builtInDatatypeIRIs} from './DatatypeVocabulary.mjs';
export type ManchesterLocalityKind='BOTTOM_BOTTOM'|'TOP_BOTTOM'|'TOP_TOP';
const finite=new Set(['language','long','int','short','byte','unsignedLong','unsignedInt','unsignedShort','unsignedByte','float','double','boolean'].map(name=>E.XSD_NS+name));
function knownDatatype(range:E.DataRange,infinite=false):boolean {
  return range.type==='Datatype'&&(E.isTopDatatype(range)||builtInDatatypeIRIs.has(range.iri)&&(!infinite||!finite.has(range.iri)));
}
class LegacyExpressions {
  readonly kind:ManchesterLocalityKind;readonly signature:ReadonlySet<string>;
  constructor(kind:ManchesterLocalityKind,signature:Iterable<NormalizationEntity>){this.kind=kind;this.signature=new Set([...signature].map(entityKey));}
  absent(entity:NormalizationEntity|E.ObjectPropertyReference):boolean{return !this.signature.has(entityKey(entity));}
  objectAbsent(property:E.ObjectPropertyExpression):boolean{return this.absent(E.namedPropertyOf(property));}
  get topRoles():boolean{return this.kind==='TOP_TOP';}
  bottom(value:E.ClassExpression):boolean {
    switch(value.type){
      case 'OWLClass':return E.isOWLNothing(value)||this.kind==='BOTTOM_BOTTOM'&&!E.isOWLThing(value)&&this.absent(value);
      case 'ObjectComplementOf':return this.top(value.operand);
      case 'ObjectIntersectionOf':return value.operands.some(item=>this.bottom(item));
      case 'ObjectUnionOf':return value.operands.every(item=>this.bottom(item));
      case 'ObjectOneOf':return value.individuals.length===0;
      case 'ObjectHasSelf':case 'ObjectHasValue':return !this.topRoles&&this.objectAbsent(value.property);
      case 'ObjectSomeValuesFrom':return this.bottom(value.filler)||!this.topRoles&&this.objectAbsent(value.property);
      case 'ObjectAllValuesFrom':return this.topRoles&&this.objectAbsent(value.property)&&this.bottom(value.filler);
      case 'ObjectMinCardinality':return value.cardinality>0&&(this.bottom(E.cardinalityFiller(value,false))||!this.topRoles&&this.objectAbsent(value.property));
      case 'ObjectMaxCardinality':return this.topRoles&&value.cardinality>0&&this.objectAbsent(value.property)&&this.top(E.cardinalityFiller(value,false));
      case 'ObjectExactCardinality':return value.cardinality>0&&(this.topRoles?this.bottom(E.cardinalityFiller(value,false))||this.objectAbsent(value.property)&&this.top(E.cardinalityFiller(value,false)):this.objectAbsent(value.property)||this.bottom(E.cardinalityFiller(value,false)));
      case 'DataSomeValuesFrom':case 'DataHasValue':return !this.topRoles&&this.absent(value.property);
      case 'DataAllValuesFrom':return this.topRoles&&this.absent(value.property)&&!E.isTopDatatype(value.filler);
      case 'DataMinCardinality':return !this.topRoles&&value.cardinality>0&&this.absent(value.property);
      case 'DataMaxCardinality':return this.topRoles&&this.absent(value.property)&&knownDatatype(E.cardinalityFiller(value,true),value.cardinality>1);
      case 'DataExactCardinality':return this.absent(value.property)&&(this.topRoles?knownDatatype(E.cardinalityFiller(value,true),value.cardinality>0):value.cardinality>0);
    }
  }
  top(value:E.ClassExpression):boolean {
    switch(value.type){
      case 'OWLClass':return E.isOWLThing(value)||this.kind!=='BOTTOM_BOTTOM'&&!E.isOWLNothing(value)&&this.absent(value);
      case 'ObjectComplementOf':return this.bottom(value.operand);
      case 'ObjectIntersectionOf':return value.operands.every(item=>this.top(item));
      case 'ObjectUnionOf':return value.operands.some(item=>this.top(item));
      case 'ObjectOneOf':return false;
      case 'ObjectHasSelf':case 'ObjectHasValue':return this.topRoles&&this.objectAbsent(value.property);
      case 'ObjectSomeValuesFrom':return this.topRoles&&this.objectAbsent(value.property)&&this.top(value.filler);
      case 'ObjectAllValuesFrom':return this.top(value.filler)||!this.topRoles&&this.objectAbsent(value.property);
      case 'ObjectMinCardinality':return value.cardinality===0||this.topRoles&&this.objectAbsent(value.property)&&this.top(E.cardinalityFiller(value,false));
      case 'ObjectMaxCardinality':return this.bottom(E.cardinalityFiller(value,false))||!this.topRoles&&this.objectAbsent(value.property);
      case 'ObjectExactCardinality':return value.cardinality===0&&(this.bottom(E.cardinalityFiller(value,false))||!this.topRoles&&this.objectAbsent(value.property));
      case 'DataSomeValuesFrom':return this.topRoles&&this.absent(value.property)&&knownDatatype(value.filler);
      case 'DataHasValue':return this.topRoles&&this.absent(value.property);
      case 'DataAllValuesFrom':return E.isTopDatatype(value.filler)||!this.topRoles&&this.absent(value.property);
      case 'DataMinCardinality':return value.cardinality===0||this.topRoles&&this.absent(value.property)&&knownDatatype(E.cardinalityFiller(value,true),value.cardinality>1);
      case 'DataMaxCardinality':return !this.topRoles&&this.absent(value.property);
      case 'DataExactCardinality':return !this.topRoles&&value.cardinality===0&&this.absent(value.property);
    }
  }
}
export class ManchesterLocalityEvaluator implements LocalityEvaluator {
  readonly #kind:ManchesterLocalityKind;
  constructor(kind:ManchesterLocalityKind){this.#kind=kind;}
  isLocal(axiom:InputAxiom,signature:Iterable<NormalizationEntity>):boolean {
    if(isRule(axiom))return false;
    const e=new LegacyExpressions(this.#kind,signature);
    switch(axiom.axiomType){
      case 'Declaration':case 'AnnotationAssertion':case 'SubAnnotationPropertyOf':case 'AnnotationPropertyDomain':case 'AnnotationPropertyRange':case 'DatatypeDefinition':case 'HasKey':case 'SameIndividual':case 'DifferentIndividuals':return true;
      case 'ImportsDeclaration':return false;
      case 'SubClassOf':return e.bottom(axiom.subClass)||e.top(axiom.superClass);
      case 'EquivalentClasses':return axiom.classExpressions.length<2||axiom.classExpressions.every(value=>e.bottom(value))||axiom.classExpressions.every(value=>e.top(value));
      case 'DisjointClasses':return axiom.classExpressions.filter(value=>!e.bottom(value)).length<=1;
      case 'DisjointUnion':return e.absent(axiom.owlClass)&&(this.#kind==='BOTTOM_BOTTOM'?axiom.classExpressions.every(value=>e.bottom(value)):axiom.classExpressions.every(value=>e.bottom(value)||e.top(value))&&axiom.classExpressions.filter(value=>!e.bottom(value)&&e.top(value)).length<=1);
      case 'ClassAssertion':return e.top(axiom.classExpression);
      case 'SubObjectPropertyOf':return e.objectAbsent(e.topRoles?axiom.superProperty:axiom.subProperty);
      case 'SubDataPropertyOf':return e.absent(e.topRoles?axiom.superProperty:axiom.subProperty);
      case 'SubObjectPropertyChainOf':return e.topRoles?e.objectAbsent(axiom.superProperty):axiom.propertyChain.some(value=>e.objectAbsent(value));
      case 'EquivalentObjectProperties':return axiom.properties.length===1||axiom.properties.every(value=>e.objectAbsent(value));
      case 'EquivalentDataProperties':return axiom.properties.length===1||axiom.properties.every(value=>e.absent(value));
      case 'DisjointObjectProperties':return !e.topRoles&&axiom.properties.filter(value=>value instanceof E.OWLObjectProperty&&!e.absent(value)).length<=1;
      case 'DisjointDataProperties':return !e.topRoles&&axiom.properties.filter(value=>!e.absent(value)).length<=1;
      case 'InverseObjectProperties':{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');return e.objectAbsent(first)&&e.objectAbsent(second);}
      case 'SymmetricObjectProperty':case 'TransitiveObjectProperty':return e.objectAbsent(axiom.property);
      case 'FunctionalObjectProperty':case 'InverseFunctionalObjectProperty':case 'AsymmetricObjectProperty':case 'IrreflexiveObjectProperty':case 'NegativeObjectPropertyAssertion':return !e.topRoles&&e.objectAbsent(axiom.property);
      case 'ReflexiveObjectProperty':case 'ObjectPropertyAssertion':return e.topRoles&&e.objectAbsent(axiom.property);
      case 'FunctionalDataProperty':case 'NegativeDataPropertyAssertion':return !e.topRoles&&e.absent(axiom.property);
      case 'DataPropertyAssertion':return e.topRoles&&e.absent(axiom.property);
      case 'ObjectPropertyDomain':return e.top(axiom.domain)||!e.topRoles&&e.objectAbsent(axiom.property);
      case 'ObjectPropertyRange':return e.top(axiom.range)||!e.topRoles&&e.objectAbsent(axiom.property);
      case 'DataPropertyDomain':return e.top(axiom.domain)||!e.topRoles&&e.absent(axiom.property);
      case 'DataPropertyRange':return E.isTopDatatype(axiom.range)||!e.topRoles&&e.absent(axiom.property);
    }
  }
}
