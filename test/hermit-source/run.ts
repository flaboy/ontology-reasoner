import {comparisonStrict,comparisonDisposition,validComparisonEntry} from './support/comparison-protocol.ts';
import type {SourceComparisonMetadata} from './support/comparison-protocol.ts';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
interface Port {sourceEmpty?:true;sourceObservation?:string;methodId:string;file:string;methodSha256:string;assertions:number;translation:string}
interface Execution {sourceComparison?:SourceComparisonMetadata;sourceAssumption?:string;processTimeoutMs?:number;sourceEmpty?:true;sourceObservation?:string;sourceDisabled:boolean;id:string;methodId:string;caseId?:string;file:string;executionClass:string;assertions:number;conditionalAssertions?:true;configuration:Record<string,string|boolean>}
const index=JSON.parse(readFileSync(join(root,'port-index.json'),'utf8')) as {source:unknown;translated:Port[];translatedExecutions:Execution[];pending:unknown[]};
const correctedIds = new Set(index.translated.filter(port => port.translation === 'xsd11-datetime-corrected-port').map(port => port.methodId));
const selected=process.argv.indexOf('--case');
const ports=selected<0?index.translatedExecutions:index.translatedExecutions.filter(p=>p.methodId===process.argv[selected+1]||p.id===process.argv[selected+1]);
assert(ports.length>0,'no matching translated source case');
const results:{sourceDisabled:boolean;id:string;file:string;exitCode:number|null;signal:NodeJS.Signals|null;status:string;assertions?:number;conditions?:number;error?:string}[]=[];
for(const port of ports){
  const child=spawnSync(process.execPath,[...('bun' in process.versions?['test']:['--max-old-space-size=192']),join(root,port.file)],{
    env:{...process.env,HERMIT_SOURCE_CASE:port.caseId??port.methodId,HERMIT_SOURCE_CONFIGURATION:JSON.stringify(port.configuration)},encoding:'utf8',timeout:port.processTimeoutMs??3000,maxBuffer:1_000_000,
  });
  const line=child.stdout?.split(/\r?\n/).find(l=>l.startsWith('HERMIT_RESULT '));
  let entry:{id?:string;status:string;assertions?:number;conditions?:number;observations?:unknown;comparison?:unknown;reason?:string;error?:string};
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
    if(!validComparisonEntry(entry.comparison,port.sourceComparison,comparisonStrict())||entry.assertions!==0)entry={status:'runner-error',error:'unverified comparison result'};
    else {const expected=comparisonDisposition(entry.comparison);if(entry.status!==expected||(expected==='assertion-failure'?child.status===0:child.status!==0))entry={status:'runner-error',error:'comparison policy or process exit mismatch'};}
  }
  if(entry.status==='runtime-error'&&entry.error?.startsWith('Unsupported datatype:'))entry.status='engine-unsupported';
  results.push({...entry,sourceDisabled:port.sourceDisabled,id:port.id,file:port.file,exitCode:child.status,signal:child.signal});
  if(results.length%50===0)console.log('HermiT source executions: '+results.length+'/'+ports.length);
}
const summary=Object.fromEntries([...new Set(results.map(r=>r.status))].map(status=>[status,results.filter(r=>r.status===status).length]));
const destination=process.env.HERMIT_SOURCE_REPORT||join(root,'results');mkdirSync(destination,{recursive:true});
const runtime='bun' in process.versions?'bun':'node';
writeFileSync(join(destination,selected<0?runtime+'-source-results.json':runtime+'-source-focused-results.json'),JSON.stringify({source:index.source,runtime,node:process.version,bun:process.versions.bun??null,
  summary,translatedMethodCount:index.translated.length,executedVariants:ports.length,pendingMethodCount:index.pending.length,upstreamDisabledExecutions:ports.filter(port=>port.sourceDisabled).length,upstreamDisabledPolicy:'execute-migrated-bodies',emptySourceMethods:index.translated.filter(port=>port.sourceEmpty).length,sourceAssumptionExecutions:ports.filter(port=>port.sourceAssumption!==undefined).length,sourceObservationExecutions:ports.filter(port=>port.sourceObservation!==undefined).length,sourceComparisonExecutions:ports.filter(port=>port.sourceComparison!==undefined).length,
  correctedExpectations: ports.filter(port => correctedIds.has(port.methodId)).map(port => ({id: port.id, policy: 'XSD-1.1-end-of-day', originalSnapshotPreserved: true})),
  notice:'Four reviewed XSD 1.1 date cardinality boundaries are corrected; other translated source bodies and their mapped inherited configurations executed. Pending methods and unexpanded factories do not pass.',results},null,2)+'\n');
console.log(JSON.stringify({summary,translated:index.translated.length,executions:ports.length,pending:index.pending.length},null,2));
if(results.some(r=>r.status!=='pass'&&r.status!=='source-empty'&&r.status!=='source-assumption'&&r.status!=='source-observation'&&r.status!=='comparison-deviation'&&r.status!=='comparison-unsupported'))process.exitCode=1;

function validFeatureObservation(value:unknown,implementation:string):boolean {
 if(!Array.isArray(value)||value.length!==1)return false;
 const entry:unknown=value[0];if(entry===null||typeof entry!=='object'||!('implementation'in entry)||entry.implementation!==implementation||!('ontologiesCreated'in entry)||typeof entry.ontologiesCreated!=='number'||!Number.isInteger(entry.ontologiesCreated)||entry.ontologiesCreated<0||!('probes'in entry))return false;
 const probes=entry.probes;if(probes===null||typeof probes!=='object'||Array.isArray(probes))return false;
 const expected=['LOGICAL','UNRELATED','DECL_A','DECL_B','DECL_C','LABEL_A','LABEL_C','ASSERT_I','DIFFERENT'];
 return Object.keys(probes).length===expected.length&&expected.every(key=>Object.hasOwn(probes,key))&&Object.values(probes).every(item=>typeof item==='boolean');
}
