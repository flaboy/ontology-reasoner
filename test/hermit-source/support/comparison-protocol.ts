import {AssertionError} from 'node:assert';
export type ComparisonOutcome='PASS'|'UNSOUND'|'INCOMPLETE'|'BROKEN'|'ERROR'|'UNSUPPORTED';
export interface OracleCoverage {violations:number;undecided:number}
export type ComparisonEvidence=
 |{kind:'structural';matches:boolean}
 |{kind:'depleting';oracle:OracleCoverage}
 |{kind:'tautologies';sound:boolean}
 |{kind:'module-expected';missing:number;extra:number;localityKind:'BOTTOM'|'TOP'|'STAR';oracle?:OracleCoverage}
 |{kind:'beyond-module';missesMinimum:boolean;outsideCalculus:boolean;localityKind:'BOTTOM'|'TOP'|'STAR';oracle?:OracleCoverage}
 |{kind:'exception';unsupported:boolean;name:string};
export interface ComparisonMetric {table:string;row:string;column:string;value:string|number}
export interface SourceComparisonMetadata {suite:string;implementation:string;caseId:string;category:string;reference:boolean;semantic:boolean;policy:'reference-except-beyond-incomplete'|'reference'|'soundness-only';expected:boolean;check?:Exclude<ComparisonEvidence['kind'],'exception'>;localityKind?:'BOTTOM'|'TOP'|'STAR';trace?:'nested-abort'}
export interface SourceComparisonEntry {suite:string;implementation:string;caseId:string;category:string;reference:boolean;asserted:boolean;strict:boolean;outcome:ComparisonOutcome;detail:string;actual?:boolean;expected:boolean;evidence?:ComparisonEvidence;metrics?:readonly ComparisonMetric[]}
export function evidenceOutcome(evidence:ComparisonEvidence):ComparisonOutcome {
 switch(evidence.kind){
  case 'exception':return evidence.unsupported?'UNSUPPORTED':'ERROR';
  case 'structural':return evidence.matches?'PASS':'BROKEN';
  case 'tautologies':return evidence.sound?'PASS':'UNSOUND';
  case 'depleting':return evidence.oracle.violations===0?'PASS':'UNSOUND';
  case 'module-expected':return evidence.missing>0?(evidence.extra===0&&evidence.localityKind!=='STAR'&&evidence.oracle?.violations===0?'PASS':'UNSOUND'):evidence.extra>0?'INCOMPLETE':'PASS';
  case 'beyond-module':return evidence.missesMinimum||(evidence.oracle?.violations??0)>0?'UNSOUND':evidence.outsideCalculus?'INCOMPLETE':'PASS';
 }
}
export function comparisonAsserted(meta:SourceComparisonMetadata,outcome:ComparisonOutcome):boolean {
 if(outcome==='ERROR'||outcome==='UNSUPPORTED')return meta.reference;
 if(meta.policy==='soundness-only')return meta.reference&&outcome==='UNSOUND';
 return meta.reference&&!(meta.policy==='reference-except-beyond-incomplete'&&outcome==='INCOMPLETE'&&!meta.semantic&&meta.category==='beyond-calculus');
}
export type ComparisonDisposition='pass'|'assertion-failure'|'comparison-deviation'|'comparison-unsupported';
export function comparisonStrict():boolean{return (process.env.HERMIT_COMPARISON_STRICT??'').toLowerCase()==='true';}
export function comparisonDisposition(entry:SourceComparisonEntry):ComparisonDisposition {
 if(entry.outcome==='PASS')return 'pass';
 if(entry.strict||entry.asserted&&entry.outcome!=='UNSUPPORTED')return 'assertion-failure';
 return entry.outcome==='UNSUPPORTED'?'comparison-unsupported':'comparison-deviation';
}
export class SourceComparisonAbort extends Error {readonly entry:SourceComparisonEntry;constructor(entry:SourceComparisonEntry){super(entry.implementation+' / '+entry.caseId+': '+entry.outcome+' - '+entry.detail);this.name='TestAbortedException';this.entry=entry;}}
export class SourceComparisonFailure extends AssertionError {readonly entry:SourceComparisonEntry;constructor(entry:SourceComparisonEntry){super({message:entry.implementation+' / '+entry.caseId+': '+entry.outcome+' - '+entry.detail});this.entry=entry;}}
export function applyComparisonPolicy(entry:SourceComparisonEntry):void{const status=comparisonDisposition(entry);if(status==='assertion-failure')throw new SourceComparisonFailure(entry);if(status!=='pass')throw new SourceComparisonAbort(entry);}
export function validComparisonEntry(value:unknown,meta:SourceComparisonMetadata,strict:boolean):value is SourceComparisonEntry {
 if(value===null||typeof value!=='object'||Array.isArray(value))return false;
 if(!('suite'in value)||value.suite!==meta.suite||!('implementation'in value)||value.implementation!==meta.implementation||!('caseId'in value)||value.caseId!==meta.caseId||!('category'in value)||value.category!==meta.category||!('reference'in value)||value.reference!==meta.reference||!('strict'in value)||value.strict!==strict||!('expected'in value)||value.expected!==meta.expected||!('outcome'in value)||!('asserted'in value)||!('detail'in value)||typeof value.detail!=='string')return false;
 const outcome=value.outcome;if(outcome!=='PASS'&&outcome!=='UNSOUND'&&outcome!=='INCOMPLETE'&&outcome!=='BROKEN'&&outcome!=='ERROR'&&outcome!=='UNSUPPORTED')return false;
 const asserted=comparisonAsserted(meta,outcome);if(value.asserted!==asserted)return false;
 if('metrics'in value&&(!Array.isArray(value.metrics)||!value.metrics.every(metric=>metric!==null&&typeof metric==='object'&&'table'in metric&&typeof metric.table==='string'&&'row'in metric&&typeof metric.row==='string'&&'column'in metric&&typeof metric.column==='string'&&'value'in metric&&(typeof metric.value==='string'||typeof metric.value==='number'&&Number.isFinite(metric.value)))))return false;
 if(meta.check!==undefined){
  if(meta.expected!==true||!('evidence'in value)||!validEvidence(value.evidence))return false;const evidence=value.evidence;
  if(evidence.kind==='exception')return (outcome==='ERROR'||outcome==='UNSUPPORTED')&&outcome===evidenceOutcome(evidence)&&!('actual'in value);
  if(evidence.kind!==meta.check||outcome!==evidenceOutcome(evidence)||!('actual'in value)||value.actual!==(outcome==='PASS'))return false;
  if('localityKind'in evidence&&evidence.localityKind!==meta.localityKind)return false;
  if(evidence.kind==='module-expected'&&evidence.missing>0&&evidence.extra===0&&evidence.localityKind!=='STAR'&&evidence.oracle===undefined)return false;
  if(evidence.kind==='beyond-module'&&evidence.localityKind!=='STAR'&&evidence.oracle===undefined)return false;
  return true;
 }
 if(outcome==='ERROR'||outcome==='UNSUPPORTED')return !('actual'in value);
 if(!('actual'in value)||typeof value.actual!=='boolean')return false;
 return outcome===(value.actual===meta.expected?'PASS':value.actual?'UNSOUND':'INCOMPLETE');
}
function isRecord(value:unknown):value is Record<string,unknown>{return value!==null&&typeof value==='object'&&!Array.isArray(value);}
function count(value:unknown):value is number{return typeof value==='number'&&Number.isSafeInteger(value)&&value>=0;}
function oracle(value:unknown):value is OracleCoverage{return isRecord(value)&&count(value.violations)&&count(value.undecided);}
function validEvidence(value:unknown):value is ComparisonEvidence {
 if(!isRecord(value))return false;
 switch(value.kind){
  case 'exception':return typeof value.unsupported==='boolean'&&typeof value.name==='string';
  case 'structural':return typeof value.matches==='boolean';
  case 'tautologies':return typeof value.sound==='boolean';
  case 'depleting':return oracle(value.oracle);
  case 'module-expected':case 'beyond-module':{
   if(value.localityKind!=='BOTTOM'&&value.localityKind!=='TOP'&&value.localityKind!=='STAR'||value.oracle!==undefined&&!oracle(value.oracle))return false;
   return value.kind==='module-expected'?count(value.missing)&&count(value.extra):typeof value.missesMinimum==='boolean'&&typeof value.outsideCalculus==='boolean';
  }
  default:return false;
 }
}
export function validComparisonTrace(value:unknown,meta:SourceComparisonMetadata,strict:boolean):value is SourceComparisonEntry[]{
 if(!Array.isArray(value)||value.length<1||value.length>(meta.trace==='nested-abort'?2:1)||!value.every(entry=>validComparisonEntry(entry,meta,strict)))return false;
 if(value.length===1)return true;
 const first:unknown=value[0],last:unknown=value[1];if(!validComparisonEntry(first,meta,strict)||!validComparisonEntry(last,meta,strict))return false;
 const disposition=comparisonDisposition(first);return (disposition==='comparison-deviation'||disposition==='comparison-unsupported')&&last.outcome==='ERROR'&&last.evidence?.kind==='exception'&&last.evidence.name==='TestAbortedException';
}
