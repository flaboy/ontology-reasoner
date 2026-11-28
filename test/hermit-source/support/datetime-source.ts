import {readFileSync} from 'node:fs';
import {parseDateTime,formatDateTime,enumerateDateTimes,intersectDateTimes} from '../../../lib/datatypes/DateTimeValueSpace.mjs';
import type {DateTimeValue,DateTimeInterval} from '../../../lib/datatypes/DateTimeValueSpace.mjs';
import {compareExact} from '../../../lib/datatypes/ExactNumeric.mjs';
export class SourceDateTime {
  readonly value:DateTimeValue;
  constructor(lexical:string){const value=parseDateTime(lexical);if(value===null)throw new TypeError('Malformed source date literal');this.value=value;}
  toString():string{return formatDateTime(this.value);}
  getTimeOnTimeline():string {
    let a=this.value.timeline.numerator,b=this.value.timeline.denominator;if(a<0n)a=-a;
    while(b!==0n){const remainder=a%b;a=b;b=remainder;}
    const divisor=a===0n?1n:a;
    return String(this.value.timeline.numerator/divisor)+'/'+String(this.value.timeline.denominator/divisor);
  }
  identity():string{return this.getTimeOnTimeline()+':'+String(this.value.offset);}
}
export const sourceDateTime=(lexical:string)=>new SourceDateTime(lexical);
export class SourceDatePointInterval {
  readonly cell:DateTimeInterval;
  constructor(time:SourceDateTime,zoned:boolean){const endpoint={value:time.value.timeline,inclusive:true};this.cell={zoned,lower:endpoint,upper:endpoint};}
  values():SourceDateTime[]{const values=enumerateDateTimes([this.cell]);if(values===null)throw new RangeError('Source date point enumeration exceeds engine budget');return values.map(value=>new SourceDateTime(value.lexicalValue));}
  subtractSizeFrom(size:number):number{return Math.max(0,size-this.values().length);}
  containsDateTime(time:SourceDateTime):boolean {
    const endpoint={value:time.value.timeline,inclusive:true};return intersectDateTimes([this.cell],[{zoned:time.value.offset!==null,lower:endpoint,upper:endpoint}]).length!==0;
  }
}
export const datePointWithoutTZ=(time:SourceDateTime)=>new SourceDatePointInterval(time,false);
export const datePointWithTZ=(time:SourceDateTime)=>new SourceDatePointInterval(time,true);
export function loadSourceDateTimes(name:string):SourceDateTime[]{
  if(!/^res\/datetime-[123]\.txt$/.test(name))throw new RangeError('Unexpected source date resource');
  return readFileSync(new URL('../resources/org/semanticweb/HermiT/reasoner/'+name,import.meta.url),'utf8').trim().split(/\r?\n/).map(sourceDateTime);
}
export function datesShareTimeline(left:SourceDateTime,right:SourceDateTime):boolean{return compareExact(left.value.timeline,right.value.timeline)===0;}

/** XSD 1.1 identity normalization applies only to the supplied expected resource values. */
export function xsd11DateElements(values:readonly SourceDateTime[]):SourceDateTime[]{return [...new Map(values.map(value=>[value.identity(),value])).values()];}
