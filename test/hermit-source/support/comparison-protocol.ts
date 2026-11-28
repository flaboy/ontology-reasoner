import {AssertionError} from 'node:assert';
export type ComparisonOutcome='PASS'|'UNSOUND'|'INCOMPLETE'|'BROKEN'|'ERROR'|'UNSUPPORTED';
export interface SourceComparisonMetadata {suite:string;implementation:string;caseId:string;category:string;reference:boolean;semantic:boolean;policy:'reference-except-beyond-incomplete';expected:boolean}
export interface SourceComparisonEntry {suite:string;implementation:string;caseId:string;category:string;reference:boolean;asserted:boolean;strict:boolean;outcome:ComparisonOutcome;detail:string;actual?:boolean;expected:boolean}
export type ComparisonDisposition='pass'|'assertion-failure'|'comparison-deviation'|'comparison-unsupported';
export function comparisonStrict():boolean{return (process.env.HERMIT_COMPARISON_STRICT??'').toLowerCase()==='true';}
export function comparisonDisposition(entry:SourceComparisonEntry):ComparisonDisposition {
 if(entry.outcome==='PASS')return 'pass';
 if(entry.strict||entry.asserted&&entry.outcome!=='UNSUPPORTED')return 'assertion-failure';
 return entry.outcome==='UNSUPPORTED'?'comparison-unsupported':'comparison-deviation';
}
export class SourceComparisonAbort extends Error {readonly entry:SourceComparisonEntry;constructor(entry:SourceComparisonEntry){super(entry.implementation+' / '+entry.caseId+': '+entry.outcome+' - '+entry.detail);this.entry=entry;}}
export class SourceComparisonFailure extends AssertionError {readonly entry:SourceComparisonEntry;constructor(entry:SourceComparisonEntry){super({message:entry.implementation+' / '+entry.caseId+': '+entry.outcome+' - '+entry.detail});this.entry=entry;}}
export function applyComparisonPolicy(entry:SourceComparisonEntry):void{const status=comparisonDisposition(entry);if(status==='assertion-failure')throw new SourceComparisonFailure(entry);if(status!=='pass')throw new SourceComparisonAbort(entry);}
export function validComparisonEntry(value:unknown,meta:SourceComparisonMetadata,strict:boolean):value is SourceComparisonEntry {
 if(value===null||typeof value!=='object'||Array.isArray(value))return false;
 if(!('suite'in value)||value.suite!==meta.suite||!('implementation'in value)||value.implementation!==meta.implementation||!('caseId'in value)||value.caseId!==meta.caseId||!('category'in value)||value.category!==meta.category||!('reference'in value)||value.reference!==meta.reference||!('strict'in value)||value.strict!==strict||!('expected'in value)||value.expected!==meta.expected||!('outcome'in value)||!('asserted'in value)||!('detail'in value)||typeof value.detail!=='string')return false;
 const outcome=value.outcome;if(outcome!=='PASS'&&outcome!=='UNSOUND'&&outcome!=='INCOMPLETE'&&outcome!=='BROKEN'&&outcome!=='ERROR'&&outcome!=='UNSUPPORTED')return false;
 const asserted=meta.reference&&!(outcome==='INCOMPLETE'&&!meta.semantic&&meta.category==='beyond-calculus');if(value.asserted!==asserted)return false;
 if(outcome==='ERROR'||outcome==='UNSUPPORTED')return !('actual'in value);
 if(!('actual'in value)||typeof value.actual!=='boolean')return false;
 return outcome===(value.actual===meta.expected?'PASS':value.actual?'UNSOUND':'INCOMPLETE');
}
