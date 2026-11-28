import {AtomicConcept,AtomicRole,AtomicNegationDataRange,InternalDatatype} from './DLPredicate.mjs';
import type {DataRange} from './DLPredicate.mjs';
const rangeIDs=new WeakMap<DataRange,number>();let nextRangeID=0;
function rangeID(range:DataRange):number{let id=rangeIDs.get(range);if(id===undefined){id=++nextRangeID;rangeIDs.set(range,id);}return id;}
/** Positive definitional label for an object subject's data maximum. Data
 * ranges retain identity: equal display text is not a datatype value proof. */
export class AtMostDataRange extends AtomicConcept {
 readonly number:number;readonly onRole:AtomicRole;readonly toDataRange:DataRange;
 readonly premiseDataRange:InternalDatatype|null;readonly outsideDataRange:DataRange|null;
 readonly isNonHorn:boolean;
 constructor(number:number,onRole:AtomicRole,toDataRange:DataRange){
  if(!Number.isSafeInteger(number)||number<0)throw new RangeError('Invalid data maximum cardinality');
  if(!onRole.isDataRole())throw new TypeError('Data maximum requires a data role');
  super('internal:data-maximum#'+JSON.stringify([number,onRole.iri,rangeID(toDataRange)]));
  this.number=number;this.onRole=onRole;this.toDataRange=toDataRange;
  const negated=toDataRange.getNegation();
  this.premiseDataRange=negated instanceof AtomicNegationDataRange&&negated.dataRange instanceof InternalDatatype?negated.dataRange:null;
  this.outsideDataRange=this.premiseDataRange!==null||negated.isAlwaysFalse()?null:negated;
  this.isNonHorn=number>1||number===1&&this.outsideDataRange!==null;
 }
}
const byRange=new WeakMap<DataRange,Map<string,AtMostDataRange>>();
export function internAtMostDataRange(number:number,onRole:AtomicRole,range:DataRange):AtMostDataRange {
 let cache=byRange.get(range);if(cache===undefined){cache=new Map();byRange.set(range,cache);}
 const key=JSON.stringify([number,onRole.iri,onRole.isDataRole()]),existing=cache.get(key);if(existing!==undefined)return existing;
 const value=new AtMostDataRange(number,onRole,range);cache.set(key,value);return value;
}
