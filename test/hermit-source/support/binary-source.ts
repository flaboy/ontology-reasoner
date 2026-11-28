import {SequenceValueSpaceSubset,parseSequenceLiteral} from '../../../lib/datatypes/SequenceValueSpaceSubset.mjs';
import {sequenceValue} from '../../../lib/datatypes/SequenceValueSpace.mjs';
import {internDatatypeRestriction,XSD} from '../../../lib/model/DLPredicate.mjs';
import {createConstant} from '../../../lib/model/Term.mjs';
import type {Constant} from '../../../lib/model/Term.mjs';
export const BinaryDataType={HEX_BINARY:XSD+'hexBinary',BASE_64_BINARY:XSD+'base64Binary'} as const;
export class SourceBinaryInterval {
  readonly #subset:SequenceValueSpaceSubset;
  constructor(type:string,minimum:number,maximum:number){this.#subset=SequenceValueSpaceSubset.fromRestriction(internDatatypeRestriction(type,[
    {facetIRI:XSD+'minLength',lexicalValue:String(minimum),datatypeIRI:XSD+'integer'},
    {facetIRI:XSD+'maxLength',lexicalValue:String(maximum),datatypeIRI:XSD+'integer'}]));}
  subtractSizeFrom(size:number):number {
    if(!Number.isSafeInteger(size)||size<0)throw new RangeError('Expected nonnegative integer size');
    if(this.#subset.hasCardinalityAtLeast(size))return 0;
    let lower=0,upper=size;
    while(lower+1<upper){const mid=Math.floor((lower+upper)/2);if(this.#subset.hasCardinalityAtLeast(mid))lower=mid;else upper=mid;}
    return size-lower;
  }
  enumerateValues(target:Constant[]):void {this.#subset.enumerateDataValues(target);}
}
export const binaryInterval=(type:string,minimum:number,maximum:number)=>new SourceBinaryInterval(type,minimum,maximum);
export const binarySourceRegistry={parseBase64Binary:(lexical:string)=>parseSequenceLiteral(lexical,XSD+'base64Binary')};
export function addAllBinaryOfLength(target:Constant[],type:string,buffer:Uint8Array,position:number):void {
  if(position===buffer.length){
    const bytes=buffer.slice(),hex=Array.from(bytes,byte=>byte.toString(16).padStart(2,'0')).join('');
    if(type!==XSD+'hexBinary')throw new TypeError('Source independent enumeration expects hex binary');
    target.push(createConstant(hex,type));
  }else for(let byte=0;byte<=255;byte++){buffer[position]=byte;addAllBinaryOfLength(target,type,buffer,position+1);}
}
export function decodedBinary(value:Constant):string {const decoded=sequenceValue(value);if(decoded===null||!['hex','base64'].includes(decoded.kind))throw new TypeError('Invalid source binary value');return decoded.word;}
