// HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076: floatnum/doublenum handlers.
// IEEE bit ordinals keep adjacent finite values and the two zero identities exact.
import {XSD,LiteralDataRange,DatatypeRestriction,ConstantEnumeration} from '../model/DLPredicate.mjs';
import type {PositiveDataRange,FacetRestriction} from '../model/DLPredicate.mjs';
import {createConstant} from '../model/Term.mjs';
import type {Constant} from '../model/Term.mjs';
export type FloatingKind='float'|'double';
export interface FloatingValue {readonly kind:FloatingKind;readonly bits:bigint;readonly ordinal:bigint|null;readonly value:number}
export interface FloatingInterval {readonly lower:bigint;readonly upper:bigint}
export interface FloatingDomain {readonly intervals:readonly FloatingInterval[];readonly nan:boolean}
export type FloatingSpace=ReadonlyMap<FloatingKind,FloatingDomain>;
interface Format {readonly fraction:number;readonly bias:number;readonly minExponent:number;readonly maxExponent:number;readonly sign:bigint;readonly mask:bigint;readonly infinity:bigint;readonly nan:bigint}
const FORMATS:Readonly<Record<FloatingKind,Format>>={
 float:{fraction:23,bias:127,minExponent:-126,maxExponent:127,sign:0x80000000n,mask:0xffffffffn,infinity:0x7f800000n,nan:0x7fc00000n},
 double:{fraction:52,bias:1023,minExponent:-1022,maxExponent:1023,sign:0x8000000000000000n,mask:0xffffffffffffffffn,infinity:0x7ff0000000000000n,nan:0x7ff8000000000000n}
};
const cache=new WeakMap<Constant,FloatingValue|null>();
const domains=new WeakMap<PositiveDataRange,FloatingSpace|null>();
export function floatingKind(iri:string|null):FloatingKind|null {return iri===XSD+'float'?'float':iri===XSD+'double'?'double':null;}
function ordinal(bits:bigint,format:Format):bigint {return (bits&format.sign)!==0n?format.mask^bits:format.sign|bits;}
function fromBits(kind:FloatingKind,bits:bigint):FloatingValue {
 const format=FORMATS[kind],view=new DataView(new ArrayBuffer(8));let value:number;
 if(kind==='float'){view.setUint32(0,Number(bits));value=view.getFloat32(0);}else{view.setBigUint64(0,bits);value=view.getFloat64(0);}
 return {kind,bits:Number.isNaN(value)?format.nan:bits,ordinal:Number.isNaN(value)?null:ordinal(bits,format),value};
}
function roundEven(numerator:bigint,denominator:bigint):bigint {const quotient=numerator/denominator,remainder=numerator%denominator,twice=remainder*2n;return quotient+(twice>denominator||twice===denominator&&quotient%2n===1n?1n:0n);}
/** Direct decimal -> binary rounding avoids Number -> float double-rounding. */
export function parseFloating(lexical:string,kind:FloatingKind):FloatingValue|null {
 const format=FORMATS[kind],text=lexical.trim(),negative=text.startsWith('-'),sign=negative?format.sign:0n;
 if(text==='NaN')return fromBits(kind,format.nan);
 // Preserve the Java Infinity spellings accepted by HermiT's literal loader.
 if(['INF','+INF','-INF','Infinity','+Infinity','-Infinity'].includes(text))return fromBits(kind,sign|format.infinity);
 const match=/^[+-]?(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(text);if(match===null)return null;
 const fraction=match[2]??match[3]??'',whole=match[1]??'0';let digits=(whole+fraction).replace(/^0+/,'');if(digits==='')return fromBits(kind,sign);
 let scale=BigInt(match[4]??'0')-BigInt(fraction.length);
 const order=BigInt(digits.length)+scale;
 if(order>400n)return fromBits(kind,sign|format.infinity);if(order< -400n)return fromBits(kind,sign);
 const trailing=/0+$/.exec(digits)?.[0].length??0;if(trailing){digits=digits.slice(0,-trailing);scale+=BigInt(trailing);}
 let numerator=BigInt(digits),denominator=1n;if(scale>=0n)numerator*=10n**scale;else denominator=10n**(-scale);
 let exponent=numerator.toString(2).length-denominator.toString(2).length;
 if(exponent>=0?numerator<denominator*(1n<<BigInt(exponent)):numerator*(1n<<BigInt(-exponent))<denominator)exponent--;
 if(exponent>format.maxExponent)return fromBits(kind,sign|format.infinity);
 if(exponent<format.minExponent-format.fraction-1)return fromBits(kind,sign);
 const targetExponent=Math.max(exponent,format.minExponent),shift=format.fraction-targetExponent;
 let significand=shift>=0?roundEven(numerator<<BigInt(shift),denominator):roundEven(numerator,denominator<<BigInt(-shift));
 const implicit=1n<<BigInt(format.fraction);
 if(significand>=implicit*2n){significand>>=1n;exponent++;}
 if(exponent>format.maxExponent)return fromBits(kind,sign|format.infinity);
 if(significand<implicit)return fromBits(kind,sign|significand);
 const encodedExponent=BigInt(Math.max(exponent,format.minExponent)+format.bias);
 return fromBits(kind,sign|(encodedExponent<<BigInt(format.fraction))|(significand-implicit));
}
export function floatingValue(constant:Constant):FloatingValue|null {if(cache.has(constant))return cache.get(constant)??null;const kind=floatingKind(constant.datatypeIRI),value=kind===null?null:parseFloating(constant.lexicalValue,kind);cache.set(constant,value);return value;}
function full(kind:FloatingKind):FloatingDomain {const format=FORMATS[kind];return {intervals:[{lower:ordinal(format.sign|format.infinity,format),upper:ordinal(format.infinity,format)}],nan:true};}
function intersection(left:FloatingDomain,right:FloatingDomain):FloatingDomain {return {nan:left.nan&&right.nan,intervals:left.intervals.flatMap(a=>right.intervals.flatMap(b=>{const lower=a.lower>b.lower?a.lower:b.lower,upper=a.upper<b.upper?a.upper:b.upper;return lower<=upper?[{lower,upper}]:[];}))};}
function difference(left:FloatingDomain,right:FloatingDomain):FloatingDomain {
 let intervals=left.intervals.slice();for(const b of right.intervals)intervals=intervals.flatMap(a=>{if(a.upper<b.lower||a.lower>b.upper)return [a];const parts:FloatingInterval[]=[];if(a.lower<b.lower)parts.push({lower:a.lower,upper:b.lower-1n});if(a.upper>b.upper)parts.push({lower:b.upper+1n,upper:a.upper});return parts;});
 return {intervals,nan:left.nan&&!right.nan};
}
function predicateSpace(predicate:PositiveDataRange):FloatingSpace|null {
 if(predicate instanceof ConstantEnumeration){const result=new Map<FloatingKind,FloatingDomain>();for(const constant of predicate.constants){const value=floatingValue(constant);if(value===null)return null;const previous=result.get(value.kind)??{intervals:[],nan:false};result.set(value.kind,{nan:previous.nan||value.ordinal===null,intervals:value.ordinal===null?previous.intervals:[...previous.intervals,{lower:value.ordinal,upper:value.ordinal}]});}return result;}
 const iri=predicate instanceof LiteralDataRange?predicate.iri:predicate instanceof DatatypeRestriction?predicate.datatypeIRI:null;
 const kind=floatingKind(iri);if(kind===null)return null;let result=full(kind);
 if(predicate instanceof DatatypeRestriction&&predicate.facets.length){const format=FORMATS[kind];let lower=result.intervals[0]?.lower,upper=result.intervals[0]?.upper;if(lower===undefined||upper===undefined)throw new Error('Missing full IEEE range');
  for(const facet of predicate.facets){
   if(facet.datatypeIRI!==XSD+kind)return null;const value=parseFloating(facet.lexicalValue,kind);if(value===null)return null;
   if(value.ordinal===null)return new Map([[kind,{intervals:[],nan:false}]]);
   const zero=value.value===0;let bound=value.ordinal;
   if(facet.facetIRI===XSD+'minInclusive'){if(zero)bound=ordinal(format.sign,format);if(bound>lower)lower=bound;}
   else if(facet.facetIRI===XSD+'minExclusive'){if(zero)bound=ordinal(0n,format);bound++;if(bound>lower)lower=bound;}
   else if(facet.facetIRI===XSD+'maxInclusive'){if(zero)bound=ordinal(0n,format);if(bound<upper)upper=bound;}
   else if(facet.facetIRI===XSD+'maxExclusive'){if(zero)bound=ordinal(format.sign,format);bound--;if(bound<upper)upper=bound;}
   else return null;
  }
  result={nan:false,intervals:lower<=upper?[{lower,upper}]:[]};
 }
 return new Map([[kind,result]]);
}
export function floatingPredicate(predicate:PositiveDataRange):FloatingSpace|null {if(domains.has(predicate))return domains.get(predicate)??null;const result=predicateSpace(predicate);domains.set(predicate,result);return result;}
export function floatingMembership(constant:Constant,predicate:PositiveDataRange):boolean|null {const space=floatingPredicate(predicate);if(space===null)return null;const value=floatingValue(constant);if(value===null)return false;const domain=space.get(value.kind);if(domain===undefined)return false;return value.ordinal===null?domain.nan:domain.intervals.some(range=>value.ordinal!==null&&range.lower<=value.ordinal&&value.ordinal<=range.upper);}
export function floatingConjunction(positives:readonly PositiveDataRange[],negatives:readonly PositiveDataRange[]=[]):FloatingSpace|null {
 let result:Map<FloatingKind,FloatingDomain>|null=null;
 for(const predicate of positives){const next=floatingPredicate(predicate);if(next===null)continue;if(result===null)result=new Map(next);else for(const [kind,domain] of result){const other=next.get(kind);if(other===undefined)result.delete(kind);else result.set(kind,intersection(domain,other));}}
 if(result===null)return null;
 for(const predicate of negatives){const next=floatingPredicate(predicate);if(next===null)continue;for(const [kind,domain] of result){const other=next.get(kind);if(other!==undefined)result.set(kind,difference(domain,other));}}
 return result;
}
export function emptyFloatingSpace(space:FloatingSpace):boolean {return [...space.values()].every(domain=>!domain.nan&&domain.intervals.length===0);}
function valueConstant(kind:FloatingKind,value:FloatingValue):Constant {const lexical=Number.isNaN(value.value)?'NaN':value.value===Infinity?'INF':value.value===-Infinity?'-INF':Object.is(value.value,-0)?'-0':String(value.value);return createConstant(lexical,XSD+kind);}
export function enumerateFloating(space:FloatingSpace,limit=1025):Constant[]|null {
 const result:Constant[]=[],seen=new Set<string>();
 for(const [kind,domain] of space){const format=FORMATS[kind];if(domain.nan)result.push(createConstant('NaN',XSD+kind));
  for(const interval of domain.intervals){if(interval.upper-interval.lower+1n>BigInt(limit))return null;
   for(let key=interval.lower;key<=interval.upper;key++){const id=kind+':'+key;if(seen.has(id))continue;seen.add(id);const bits=key<format.sign?format.mask^key:key^format.sign;result.push(valueConstant(kind,fromBits(kind,bits)));if(result.length>limit)return null;}
  }
 }
 return result;
}
export function validateFloatingLiteral(constant:Constant):void {const kind=floatingKind(constant.datatypeIRI);if(kind!==null&&floatingValue(constant)===null)throw new TypeError('Malformed floating literal');}
export function validateFloatingFacets(iri:string,facets:readonly FacetRestriction[]):void {const kind=floatingKind(iri);if(kind===null)return;for(const facet of facets){if(!['minInclusive','minExclusive','maxInclusive','maxExclusive'].some(name=>facet.facetIRI===XSD+name))throw new TypeError('Unsupported floating facet');if(facet.datatypeIRI!==iri||parseFloating(facet.lexicalValue,kind)===null)throw new TypeError('Floating facet requires a bound in the same IEEE value space');}}
