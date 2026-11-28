// Java value objects are adapted at the boundary; all membership, language,
// cardinality and enumeration operations execute the native sequence engine.
import {SequenceValueSpaceSubset,parseSequenceLiteral} from '../../../lib/datatypes/SequenceValueSpaceSubset.mjs';
import {sequenceValue} from '../../../lib/datatypes/SequenceValueSpace.mjs';
import {RDF,XSD,internDatatypeRestriction} from '../../../lib/model/DLPredicate.mjs';
import {Constant,createConstant} from '../../../lib/model/Term.mjs';
import type {DatatypeRestriction} from '../../../lib/model/DLPredicate.mjs';
export class SourcePlainLiteralValue {
  readonly string:string;readonly languageTag:string;
  constructor(string:string,languageTag:string){this.string=string;this.languageTag=languageTag;}
}
export type SourcePlainValue=string|SourcePlainLiteralValue;
export const RDF_PLAIN_LITERAL=RDF+'PlainLiteral';
export const XSD_NS=XSD;
function constant(value:SourcePlainValue):Constant{return typeof value==='string'?createConstant(value,XSD+'string'):createConstant(value.string+'@'+value.languageTag,RDF_PLAIN_LITERAL);}
function raw(value:Constant):SourcePlainValue{
  const decoded=sequenceValue(value);if(decoded===null||decoded.kind!=='text')throw new TypeError('Expected a native text value');
  const separator=decoded.word.lastIndexOf('\0');if(separator<0)throw new TypeError('Missing native language separator');
  const text=decoded.word.slice(0,separator),language=decoded.word.slice(separator+1);
  return language===''?text:new SourcePlainLiteralValue(text,language);
}
function expand(value:string):string{return value.replace(/^xsd:/,XSD).replace(/^rdf:/,RDF);}
export function plainRestriction(datatype:string,...arguments_:(string|Constant)[]):DatatypeRestriction{
  if(arguments_.length%2!==0)throw new TypeError('Incomplete source facet pair');
  const facets=[];
  for(let index=0;index<arguments_.length;index+=2){const name=arguments_[index],value=arguments_[index+1];if(typeof name!=='string'||!(value instanceof Constant))throw new TypeError('Invalid source facet pair');facets.push({facetIRI:expand(name),lexicalValue:value.lexicalValue,datatypeIRI:value.datatypeIRI});}
  return internDatatypeRestriction(expand(datatype),facets);
}
export class SourcePlainSubset {
  readonly native:SequenceValueSpaceSubset;
  constructor(native:SequenceValueSpaceSubset){this.native=native;}
  hasCardinalityAtLeast(minimum:number):boolean{return this.native.hasCardinalityAtLeast(minimum);}
  containsDataValue(value:SourcePlainValue):boolean{return this.native.containsDataValue(constant(value));}
  enumerateDataValues(target:Set<SourcePlainValue>|SourcePlainValue[]):void{const values:Constant[]=[];this.native.enumerateDataValues(values);for(const value of values){const converted=raw(value);if(target instanceof Set)target.add(converted);else target.push(converted);}}
}
export const plainSubset=(datatype:string,...arguments_:(string|Constant)[])=>new SourcePlainSubset(SequenceValueSpaceSubset.fromRestriction(plainRestriction(datatype,...arguments_)));
export const plainDatatypeRegistry={parseLiteral:(lexical:string,datatype:string):SourcePlainValue=>raw(parseSequenceLiteral(lexical,datatype)),conjoinWithDRNegation:(space:SourcePlainSubset,restriction:DatatypeRestriction)=>new SourcePlainSubset(space.native.conjoinWithDRNegation(restriction))};
// The source's length interval with absent language tag is the same native
// xsd:string restriction. Its XML character count is retained independently.
export class SourcePlainInterval {
  static readonly CHARACTER_COUNT=1_112_033;
  readonly #space:SourcePlainSubset;
  constructor(minimum:number,maximum:number){this.#space=plainSubset('xsd:string','xsd:minLength',createConstant(String(minimum),XSD+'integer'),'xsd:maxLength',createConstant(String(maximum),XSD+'integer'));}
  subtractSizeFrom(argument:number):number{
    if(!Number.isSafeInteger(argument))throw new RangeError('Expected a safe integer');if(argument<=0||this.#space.hasCardinalityAtLeast(argument))return 0;
    let low=0,high=argument;while(low+1<high){const mid=Math.floor((low+high)/2);if(this.#space.hasCardinalityAtLeast(mid))low=mid;else high=mid;}return argument-low;
  }
  enumerateValues(target:SourcePlainValue[]):void{this.#space.enumerateDataValues(target);}
}
export const plainInterval=(minimum:number,maximum:number)=>new SourcePlainInterval(minimum,maximum);
