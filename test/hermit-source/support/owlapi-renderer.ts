import {semanticName} from '../../../lib/owl/SemanticVocabulary.mjs';
// Test-only OWLAPI 5 SimpleRenderer / typeIndex + components comparison adapter.
// Reference: owlcs/owlapi@dee53400f3da0fe009bd50af1285b28095fa5178.
// Derived algorithms: University of Manchester and OWLAPI contributors,
// LGPL-3.0-or-later. No OWLAPI/Java runtime is used.
import {AdapterNotSupportedError,EngineContractMismatchError} from './model-factory.ts';
type Value=Record<string,unknown>;
type Component=string|number|Value|Component[];
const typeIndexes:Record<string,number>={OWLClass:1001,ObjectProperty:1002,ObjectInverseOf:1003,DataProperty:1004,NamedIndividual:1005,AnnotationProperty:1006,
  ObjectIntersectionOf:3001,ObjectUnionOf:3002,ObjectComplementOf:3003,ObjectOneOf:3004,ObjectSomeValuesFrom:3005,ObjectAllValuesFrom:3006,ObjectHasValue:3007,ObjectMinCardinality:3008,ObjectExactCardinality:3009,ObjectMaxCardinality:3010,ObjectHasSelf:3011,
  DataSomeValuesFrom:3012,DataAllValuesFrom:3013,DataHasValue:3014,DataMinCardinality:3015,DataExactCardinality:3016,DataMaxCardinality:3017,
  Datatype:4001,DataComplementOf:4002,DataOneOf:4003,DataIntersectionOf:4004,DataUnionOf:4005,DatatypeRestriction:4006,OWLLiteral:4008};
const entities=new Set(['OWLClass','ObjectProperty','DataProperty','NamedIndividual','Datatype','AnnotationProperty']);
const nary=new Set(['ObjectIntersectionOf','ObjectUnionOf','ObjectOneOf','DataOneOf','DataIntersectionOf','DataUnionOf']);
const cardinalities=new Set(['ObjectMinCardinality','ObjectExactCardinality','ObjectMaxCardinality','DataMinCardinality','DataExactCardinality','DataMaxCardinality']);
const binary=new Set(['ObjectSomeValuesFrom','ObjectAllValuesFrom','DataSomeValuesFrom','DataAllValuesFrom']);
const prefixes:Record<string,string>={owl:'http://www.w3.org/2002/07/owl#',rdfs:'http://www.w3.org/2000/01/rdf-schema#',rdf:'http://www.w3.org/1999/02/22-rdf-syntax-ns#',xsd:'http://www.w3.org/2001/XMLSchema#',xml:'http://www.w3.org/XML/1998/namespace'};
const compareText=(a:string,b:string)=>a<b?-1:a>b?1:0;
function isRecord(value:unknown):value is Value{return value!==null&&typeof value==='object'&&!Array.isArray(value);}
function object(value:unknown):Value {if(!isRecord(value))throw new EngineContractMismatchError('OWL model object expected');return value;}
function text(value:unknown):string {if(typeof value!=='string')throw new EngineContractMismatchError('OWL model string field expected');return value;}
function list(value:unknown):Value[] {if(!Array.isArray(value))throw new EngineContractMismatchError('OWL operand array expected');return value.map(object);}
function kind(value:Value):string{return 'lexicalValue' in value?'OWLLiteral':typeof value.type==='number'?semanticName(value.type):text(value.type);}
const startRanges:readonly (readonly [number,number])[] =[[0x41,0x5A],[0x61,0x7A],[0xC0,0xD6],[0xD8,0xF6],[0xF8,0x2FF],[0x370,0x37D],[0x37F,0x1FFF],[0x200C,0x200D],[0x2070,0x218F],[0x2C00,0x2FEF],[0x3001,0xD7FF],[0xF900,0xFDCF],[0xFDF0,0xFFFD],[0x10000,0xEFFFF]];
const ncStart=(point:number)=>point===0x5F||startRanges.some(([from,to])=>point>=from&&point<=to);
const ncChar=(point:number)=>ncStart(point)||point===0x2D||point===0x2E||point>=0x30&&point<=0x39||point===0xB7||point>=0x300&&point<=0x36F||point>=0x203F&&point<=0x2040;
export function owlApiIriParts(iri:string):[string,string]{
  if(iri.startsWith('_:'))return [iri,''];
  let index=-1;
  for(let position=iri.length-1;position>=0;position--){
    const unit=iri.charCodeAt(position);if(unit>=0xDC00&&unit<=0xDFFF)continue;
    const point=iri.codePointAt(position)!;if(ncStart(point))index=position;if(!ncChar(point))break;
  }
  return index<0?[iri,'']:[iri.slice(0,index),iri.slice(index)];
}
function iri(value:string):string {
  const [namespace,suffix]=owlApiIriParts(value);
  for(const [prefix,expanded] of Object.entries(prefixes))if(namespace===expanded)return prefix+':'+suffix;
  let candidate:string|undefined;
  for(const [prefix,expanded] of Object.entries(prefixes))if(value.startsWith(expanded)&&qname(value.slice(expanded.length)))candidate=value.replaceAll(expanded,prefix+':');
  return candidate&&qname(candidate)?candidate:'<'+value+'>';
}
function qname(value:string):boolean {
  if(!value)return false;let colon=false,inName=false;
  for(const character of value){const point=character.codePointAt(0)!;
    if(character===':'){if(colon||!inName)return false;colon=true;inName=false;}
    else if(!inName){if(!ncStart(point))return false;inName=true;}
    else if(!ncChar(point))return false;
  }
  return true;
}
function cardinality(value:Value):number {
  if(typeof value.cardinality!=='number'||!Number.isSafeInteger(value.cardinality)||value.cardinality<0)throw new EngineContractMismatchError('invalid model cardinality');
  return value.cardinality;
}
function datatype(value:Value):Value {
  if(value.lang)return {type:'Datatype',iri:prefixes.rdf+'PlainLiteral'};
  if(typeof value.datatype==='string')return {type:'Datatype',iri:value.datatype};
  return value.datatype?object(value.datatype):{type:'Datatype',iri:prefixes.xsd+'string'};
}
function components(value:Value):Component[]{
  const type=kind(value);
  if(entities.has(type))return [{iriComponent:text(value.iri)}];
  if(type==='OWLLiteral')return [datatype(value),text(value.lexicalValue),typeof value.lang==='string'?value.lang:''];
  if(type==='DatatypeRestriction')return [object(value.datatype),facetValues(value).map(facet=>[facetOrder(text(facet.facet)),object(facet.value)])];
  if(nary.has(type))return [ordered(list(value.operands))];
  if(type==='ObjectComplementOf'||type==='DataComplementOf')return [object(value.operand)];
  if(type==='ObjectInverseOf'||type==='ObjectHasSelf')return [object(value.property)];
  if(binary.has(type))return [object(value.property),object(value.filler)];
  if(type==='ObjectHasValue'||type==='DataHasValue')return [object(value.property),object(value.value)];
  if(cardinalities.has(type)){
    return [object(value.property),cardinality(value),object(value.filler)];
  }
  throw new AdapterNotSupportedError('unported OWLAPI comparison '+type);
}
const facets=['length','minLength','maxLength','pattern','minInclusive','minExclusive','maxInclusive','maxExclusive','totalDigits','fractionDigits','langRange'];
function facetOrder(value:string):number{const index=facets.findIndex(name=>value===(name==='langRange'?prefixes.rdf:prefixes.xsd)+name);if(index<0)throw new AdapterNotSupportedError('Unknown OWL facet '+value);return index;}
function facetValues(value:Value):Value[]{return list(value.facetRestrictions).slice().sort((a,b)=>facetOrder(text(a.facet))-facetOrder(text(b.facet))||compareOwlApiObjects(a.value,b.value));}
function compareComponent(a:Component,b:Component):number {
  if(Array.isArray(a)&&Array.isArray(b)){
    for(let index=0;index<Math.min(a.length,b.length);index++){const left=a[index],right=b[index];if(left===undefined||right===undefined)throw new EngineContractMismatchError('OWL comparison component missing');const difference=compareComponent(left,right);if(difference)return difference;}
    return a.length-b.length;
  }
  if(typeof a==='string'&&typeof b==='string')return compareText(a,b);
  if(typeof a==='number'&&typeof b==='number')return a-b;
  if(typeof a==='object'&&!Array.isArray(a)&&typeof b==='object'&&!Array.isArray(b)){
    if('iriComponent' in a&&'iriComponent' in b){const pa=owlApiIriParts(text(a.iriComponent)),pb=owlApiIriParts(text(b.iriComponent));return compareText(pa[0],pb[0])||compareText(pa[1],pb[1]);}
    return compareOwlApiObjects(a,b);
  }
  throw new AdapterNotSupportedError('incomparable OWLAPI components');
}
export function compareOwlApiObjects(a:unknown,b:unknown):number {
  const va=object(a),vb=object(b),ka=kind(va),kb=kind(vb),ia=typeIndexes[ka],ib=typeIndexes[kb];
  if(ia===undefined||ib===undefined)throw new AdapterNotSupportedError('unported OWLAPI type order '+ka+'/'+kb);
  return ia-ib||compareComponent(components(va),components(vb));
}
function ordered(values:Value[]):Value[]{
  const result:Value[]=[];for(const value of values.slice().sort(compareOwlApiObjects))if(!result.length||compareOwlApiObjects(result[result.length-1],value)!==0)result.push(value);return result;
}
export function owlApiObjectText(input:unknown):string {
  const value=object(input),type=kind(value);
  if(entities.has(type))return iri(text(value.iri));
  if(type==='DatatypeRestriction')return 'DatatypeRestriction('+owlApiObjectText(value.datatype)+facetValues(value).map(facet=>' facetRestriction('+['length','minLength','maxLength','pattern','>=','>','<=','<','totalDigits','fractionDigits','langRange'][facetOrder(text(facet.facet))]+' '+owlApiObjectText(facet.value)+')').join('')+')';
  if(type==='OWLLiteral'){
    const lexical=text(value.lexicalValue).replace(/\\/g,'\\\\').replace(/"/g,'\\"'),dt=datatype(value);
    if(dt.iri===prefixes.rdf+'PlainLiteral'||dt.iri===prefixes.rdf+'langString')return '"'+lexical+'"'+(value.lang?'@'+text(value.lang):'');
    return '"'+lexical+'"^^'+owlApiObjectText(dt);
  }
  if(nary.has(type))return type+'('+ordered(list(value.operands)).map(owlApiObjectText).join(' ')+')';
  if(type==='ObjectComplementOf'||type==='DataComplementOf')return type+'('+owlApiObjectText(value.operand)+')';
  if(type==='ObjectInverseOf'||type==='ObjectHasSelf')return type+'('+owlApiObjectText(value.property)+')';
  if(binary.has(type))return type+'('+owlApiObjectText(value.property)+' '+owlApiObjectText(value.filler)+')';
  if(type==='ObjectHasValue'||type==='DataHasValue')return type+'('+owlApiObjectText(value.property)+' '+owlApiObjectText(value.value)+')';
  if(cardinalities.has(type))return type+'('+cardinality(value)+' '+owlApiObjectText(value.property)+' '+owlApiObjectText(value.filler)+')';
  throw new AdapterNotSupportedError('unported OWLAPI rendering '+type);
}
export function owlApiAxiomText(input:unknown):string {
  const value=object(input),type=typeof value.axiomType==='number'?semanticName(value.axiomType):text(value.axiomType);
  switch(type){
    case 'EquivalentClasses':case 'DisjointClasses':return type+'('+ordered(list(value.classExpressions)).map(owlApiObjectText).join(' ')+')';
    case 'DisjointUnion':return type+'('+owlApiObjectText(value.owlClass??value.definedClass)+' '+ordered(list(value.classExpressions)).map(owlApiObjectText).join(' ')+')';
    case 'ObjectPropertyDomain':case 'DataPropertyDomain':return type+'('+owlApiObjectText(value.property)+' '+owlApiObjectText(value.domain)+')';
    case 'ObjectPropertyRange':case 'DataPropertyRange':return type+'('+owlApiObjectText(value.property)+' '+owlApiObjectText(value.range)+')';
    case 'SubClassOf':return type+'('+owlApiObjectText(value.subClass)+' '+owlApiObjectText(value.superClass)+')';
    case 'SubObjectPropertyOf':case 'SubDataPropertyOf':return type+'('+owlApiObjectText(value.subProperty)+' '+owlApiObjectText(value.superProperty)+')';
    case 'HasKey':{
      const properties=ordered(list(value.propertyExpressions)),objects=properties.filter(property=>kind(property)!=='DataProperty'),data=properties.filter(property=>kind(property)==='DataProperty');
      return type+'('+owlApiObjectText(value.classExpression)+' ('+objects.map(owlApiObjectText).join(' ')+') ('+data.map(owlApiObjectText).join(' ')+'))';
    }
    case 'ClassAssertion':return type+'('+owlApiObjectText(value.classExpression)+' '+owlApiObjectText(value.individual)+')';
    case 'ObjectPropertyAssertion':case 'NegativeObjectPropertyAssertion':return type+'('+[value.property,value.subject,value.object].map(owlApiObjectText).join(' ')+')';
    case 'DataPropertyAssertion':case 'NegativeDataPropertyAssertion':return type+'('+[value.property,value.subject,value.literal??value.object].map(owlApiObjectText).join(' ')+')';
    case 'SameIndividual':case 'DifferentIndividuals':return type+'('+ordered(list(value.individuals)).map(owlApiObjectText).join(' ')+')';
  }
  throw new AdapterNotSupportedError('unported OWLAPI axiom rendering '+type);
}
