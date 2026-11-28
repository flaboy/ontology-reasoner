import {comparisonStrict,comparisonDisposition,validComparisonTrace} from './support/comparison-protocol.ts';
import type {SourceComparisonMetadata} from './support/comparison-protocol.ts';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
interface Port {sourceEmpty?:true;sourceObservation?:string;methodId:string;file:string;methodSha256:string;assertions:number;translation:string}
interface Execution {sourceComparison?:SourceComparisonMetadata;sourceAssumption?:string;processTimeoutMs?:number;processMemoryLimitMb?:number;processBudget?:'AllHeavyTests';sourceEmpty?:true;sourceObservation?:string;sourceDisabled:boolean;id:string;methodId:string;caseId?:string;file:string;executionClass:string;assertions:number;conditionalAssertions?:true;configuration:Record<string,string|boolean>}
const index=JSON.parse(readFileSync(join(root,'port-index.json'),'utf8')) as {expectationCorrections:{methodId:string;methodSha256:string;policy:'XSD-1.1-end-of-day'|'XSD-exact-decimal-seconds'|'OWL-key-property-category'|'XSD-anyURI-empty-reference'}[];source:unknown;translated:Port[];translatedExecutions:Execution[];pending:unknown[]};
const correctionPolicies=new Map(index.expectationCorrections.map(correction=>[correction.methodId,correction.policy]));
assert.equal(correctionPolicies.size,index.expectationCorrections.length,'duplicate correction policy');
assert.deepEqual([...correctionPolicies.keys()].sort(),index.translated.filter(port=>['xsd11-datetime-corrected-port','owl-key-corrected-port','xsd-uri-corrected-port'].includes(port.translation)).map(port=>port.methodId).sort(),'missing reviewed correction policy');
for(const correction of index.expectationCorrections)assert.equal(index.translated.find(port=>port.methodId===correction.methodId)?.methodSha256,correction.methodSha256,'correction source hash mismatch');
const selected=process.argv.indexOf('--case');
const ports=selected<0?index.translatedExecutions:index.translatedExecutions.filter(p=>p.methodId===process.argv[selected+1]||p.id===process.argv[selected+1]);
assert(ports.length>0,'no matching translated source case');
const results:{sourceDisabled:boolean;id:string;file:string;exitCode:number|null;signal:NodeJS.Signals|null;status:string;assertions?:number;conditions?:number;error?:string;executionScope:string;caseExitCode:number|null;processTimeoutMs:number;processMemoryLimitMb?:number;processBudget?:'AllHeavyTests'}[]=[];
// Dynamic comparison factories retain one process and source-order shared state.
// Focused single-row runs still replay the whole factory, selecting only its report row.
interface GroupResult {stdout:string;stderr:string;status:number|null;signal:NodeJS.Signals|null;error?:Error;factoryExitCode?:number|null}
const comparisonGroups=new Map<string,Map<string,GroupResult>>();
const successfulStatuses=new Set(['pass','comparison-deviation','comparison-unsupported','source-empty','source-assumption','source-observation']);
function comparisonChild(port:Execution):GroupResult {
 const groupKey=JSON.stringify([port.file,port.methodId,port.configuration]);let rows=comparisonGroups.get(groupKey);
 if(rows===undefined){
  const expected=index.translatedExecutions.filter(candidate=>candidate.file===port.file&&candidate.methodId===port.methodId&&JSON.stringify(candidate.configuration)===JSON.stringify(port.configuration));
  const deadline=Math.max(300000,...expected.map(value=>value.processTimeoutMs??3000));
  const child=spawnSync(process.execPath,[...('bun'in process.versions?['test','--timeout',String(deadline)]:['--max-old-space-size=1024']),join(root,port.file)],{env:{...process.env,HERMIT_SOURCE_CASE:'',HERMIT_SOURCE_GROUP:port.methodId,HERMIT_SOURCE_CONFIGURATION:JSON.stringify(port.configuration)},encoding:'utf8',timeout:deadline,maxBuffer:64_000_000});
  rows=new Map();const actual=new Map<string,{line:string;status:string}>();let invalid=false;
  for(const line of child.stdout?.split(/\r?\n/)??[]){if(!line.startsWith('HERMIT_RESULT '))continue;try{const entry:unknown=JSON.parse(line.slice('HERMIT_RESULT '.length));if(entry===null||typeof entry!=='object'||!('id'in entry)||typeof entry.id!=='string'||!('status'in entry)||typeof entry.status!=='string'||actual.has(entry.id)){invalid=true;continue;}actual.set(entry.id,{line,status:entry.status});}catch{invalid=true;}}
  const expectedIds=new Set(expected.map(value=>value.caseId??value.methodId));if([...actual.keys()].some(id=>!expectedIds.has(id)))invalid=true;
  const failures=[...actual.values()].some(value=>!successfulStatuses.has(value.status));
  // A clean process must account for every registered row; an unexplained nonzero exit
  // (including teardown failure) cannot validate otherwise successful rows.
  const complete=actual.size===expected.length,exitMatches=child.status===(failures?1:0);
  for(const item of expected){const id=item.caseId??item.methodId,result=actual.get(id);
   if(invalid||complete&&!exitMatches)rows.set(id,{stdout:'HERMIT_RESULT '+JSON.stringify({id,status:'runner-error',error:'comparison factory process/manifest mismatch'}),stderr:child.stderr??'',status:1,signal:child.signal});
   else if(result!==undefined)rows.set(id,{stdout:result.line,stderr:'',status:successfulStatuses.has(result.status)?0:1,signal:null});
   else rows.set(id,{stdout:'',stderr:child.stderr??'',status:child.status,signal:child.signal,...(child.error?{error:child.error}:{})});
  }
  for(const result of rows.values())result.factoryExitCode=child.status;
  comparisonGroups.set(groupKey,rows);
 }
 const result=rows.get(port.caseId??port.methodId);assert(result,'Comparison factory did not register its requested row');return result;
}
for(const port of ports){
  const child=port.sourceComparison?comparisonChild(port):spawnSync(process.execPath,[...('bun' in process.versions?['test','--timeout',String(port.processTimeoutMs??3000)]:['--max-old-space-size='+String(port.processMemoryLimitMb??192)]),join(root,port.file)],{
    env:{...process.env,HERMIT_SOURCE_CASE:port.caseId??port.methodId,HERMIT_SOURCE_CONFIGURATION:JSON.stringify(port.configuration)},encoding:'utf8',timeout:port.processTimeoutMs??3000,maxBuffer:1_000_000,
  });
  const line=child.stdout?.split(/\r?\n/).find(l=>l.startsWith('HERMIT_RESULT '));
  let entry:{id?:string;status:string;assertions?:number;conditions?:number;observations?:unknown;comparison?:unknown;comparisons?:unknown;reason?:string;error?:string};
  if(line)entry=JSON.parse(line.slice('HERMIT_RESULT '.length));
  else entry={status:child.error?.message.includes('ETIMEDOUT')?'timeout':'runtime-error',error:child.error?.message||child.stderr?.slice(-3000)||'no result emitted'};
  if(line&&entry.id!==(port.caseId??port.methodId))entry={status:'runner-error',error:'child reported a different source method'};
  const countValid=port.conditionalAssertions?Number.isInteger(entry.assertions)&&entry.assertions!>=0&&entry.assertions!<=port.assertions&&Number.isInteger(entry.conditions)&&entry.conditions!>0:entry.assertions===port.assertions;
  if(entry.status==='source-assumption'&&(!port.sourceAssumption||entry.reason!==port.sourceAssumption||entry.assertions!==0||child.status!==0))entry={status:'runner-error',error:'unverified source assumption disposition'};
  if(port.sourceAssumption&&entry.status==='pass')entry={status:'runner-error',error:'source assumption must not count as a semantic pass'};
  if(entry.status==='source-empty'&&(!port.sourceEmpty||entry.assertions!==0||child.status!==0))entry={status:'runner-error',error:'unverified empty source disposition'};
  if(port.sourceEmpty&&entry.status==='pass')entry={status:'runner-error',error:'empty source must not count as a semantic pass'};
  if(entry.status==='source-observation'&&(!port.sourceObservation||entry.assertions!==0||child.status!==0||!validFeatureObservation(entry.observations,port.sourceObservation)))entry={status:'runner-error',error:'unverified source observation disposition'};
  if(port.sourceObservation&&entry.status==='pass')entry={status:'runner-error',error:'source observation must not count as a semantic pass'};
  if(entry.status==='pass'&&(child.status!==0||!countValid))entry={status:'runner-error',error:'inconsistent child exit/assertion count'};
  if(['comparison-deviation','comparison-unsupported'].includes(entry.status)&&!port.sourceComparison)entry={status:'runner-error',error:'undeclared comparison result'};
  if(port.sourceComparison&&['pass','comparison-deviation','comparison-unsupported','assertion-failure'].includes(entry.status)&&!(entry.status==='assertion-failure'&&entry.comparison===undefined&&child.status!==0&&countValid)){
    const trace=entry.comparisons??[entry.comparison];
    if(!validComparisonTrace(trace,port.sourceComparison,comparisonStrict())||entry.assertions!==0)entry={status:'runner-error',error:'unverified comparison trace'};
    else {const last=trace.at(-1);assert(last);const expected=comparisonDisposition(last);if(JSON.stringify(last)!==JSON.stringify(entry.comparison)||entry.status!==expected||(expected==='assertion-failure'?child.status===0:child.status!==0))entry={status:'runner-error',error:'comparison policy or process exit mismatch'};}
  }
  if(entry.status==='runtime-error'&&entry.error?.startsWith('Unsupported datatype:'))entry.status='engine-unsupported';
  results.push({...entry,sourceDisabled:port.sourceDisabled,id:port.id,file:port.file,exitCode:'factoryExitCode'in child?child.factoryExitCode??null:child.status,caseExitCode:child.status,executionScope:port.sourceComparison?'dynamic-factory':'isolated',signal:child.signal,processTimeoutMs:port.sourceComparison?Math.max(300000,port.processTimeoutMs??0):port.processTimeoutMs??3000,...('bun'in process.versions?{}:{processMemoryLimitMb:port.sourceComparison?1024:port.processMemoryLimitMb??192}),...(port.processBudget===undefined?{}:{processBudget:port.processBudget})});
  if(results.length%50===0)console.log('HermiT source executions: '+results.length+'/'+ports.length);
}
const summary=Object.fromEntries([...new Set(results.map(r=>r.status))].map(status=>[status,results.filter(r=>r.status===status).length]));
const destination=process.env.HERMIT_SOURCE_REPORT||join(root,'results');mkdirSync(destination,{recursive:true});
const runtime='bun' in process.versions?'bun':'node';
writeFileSync(join(destination,selected<0?runtime+'-source-results.json':runtime+'-source-focused-results.json'),JSON.stringify({source:index.source,runtime,node:process.version,bun:process.versions.bun??null,
  summary,translatedMethodCount:index.translated.length,executedVariants:ports.length,pendingMethodCount:index.pending.length,upstreamDisabledExecutions:ports.filter(port=>port.sourceDisabled).length,upstreamDisabledPolicy:'execute-migrated-bodies',emptySourceMethods:index.translated.filter(port=>port.sourceEmpty).length,sourceAssumptionExecutions:ports.filter(port=>port.sourceAssumption!==undefined).length,sourceObservationExecutions:ports.filter(port=>port.sourceObservation!==undefined).length,sourceComparisonExecutions:ports.filter(port=>port.sourceComparison!==undefined).length,
  correctedExpectations: ports.filter(port => correctionPolicies.has(port.methodId)).map(port => ({id: port.id, policy: correctionPolicies.get(port.methodId), originalSnapshotPreserved: true})),
  notice:'Reviewed date, key-category and URI corrections are explicitly listed with their policies; other translated source bodies and their mapped inherited configurations executed. Pending methods and unexpanded factories do not pass.',results},null,2)+'\n');
console.log(JSON.stringify({summary,translated:index.translated.length,executions:ports.length,pending:index.pending.length},null,2));
if(results.some(r=>r.status!=='pass'&&r.status!=='source-empty'&&r.status!=='source-assumption'&&r.status!=='source-observation'&&r.status!=='comparison-deviation'&&r.status!=='comparison-unsupported'))process.exitCode=1;

function validFeatureObservation(value:unknown,implementation:string):boolean {
 if(!Array.isArray(value)||value.length!==1)return false;
 const entry:unknown=value[0];if(entry===null||typeof entry!=='object'||!('implementation'in entry)||entry.implementation!==implementation||!('ontologiesCreated'in entry)||typeof entry.ontologiesCreated!=='number'||!Number.isInteger(entry.ontologiesCreated)||entry.ontologiesCreated<0||!('probes'in entry))return false;
 const probes=entry.probes;if(probes===null||typeof probes!=='object'||Array.isArray(probes))return false;
 const expected=['LOGICAL','UNRELATED','DECL_A','DECL_B','DECL_C','LABEL_A','LABEL_C','ASSERT_I','DIFFERENT'];
 return Object.keys(probes).length===expected.length&&expected.every(key=>Object.hasOwn(probes,key))&&Object.values(probes).every(item=>typeof item==='boolean');
}
