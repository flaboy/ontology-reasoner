import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
interface Port {methodId:string;file:string;methodSha256:string;assertions:number}
interface Execution {id:string;methodId:string;caseId?:string;file:string;executionClass:string;assertions:number;conditionalAssertions?:true;configuration:Record<string,string|boolean>}
const index=JSON.parse(readFileSync(join(root,'port-index.json'),'utf8')) as {source:unknown;translated:Port[];translatedExecutions:Execution[];pending:unknown[]};
const selected=process.argv.indexOf('--case');
const ports=selected<0?index.translatedExecutions:index.translatedExecutions.filter(p=>p.methodId===process.argv[selected+1]||p.id===process.argv[selected+1]);
assert(ports.length>0,'no matching translated source case');
const results:{id:string;file:string;exitCode:number|null;signal:NodeJS.Signals|null;status:string;assertions?:number;conditions?:number;error?:string}[]=[];
for(const port of ports){
  const child=spawnSync(process.execPath,[...('bun' in process.versions?['test']:['--max-old-space-size=192']),join(root,port.file)],{
    env:{...process.env,HERMIT_SOURCE_CASE:port.caseId??port.methodId,HERMIT_SOURCE_CONFIGURATION:JSON.stringify(port.configuration)},encoding:'utf8',timeout:3000,maxBuffer:1_000_000,
  });
  const line=child.stdout?.split(/\r?\n/).find(l=>l.startsWith('HERMIT_RESULT '));
  let entry:{id?:string;status:string;assertions?:number;conditions?:number;error?:string};
  if(line)entry=JSON.parse(line.slice('HERMIT_RESULT '.length));
  else entry={status:child.error?.message.includes('ETIMEDOUT')?'timeout':'runtime-error',error:child.error?.message||child.stderr?.slice(-3000)||'no result emitted'};
  if(line&&entry.id!==(port.caseId??port.methodId))entry={status:'runner-error',error:'child reported a different source method'};
  const countValid=port.conditionalAssertions?Number.isInteger(entry.assertions)&&entry.assertions!>=0&&entry.assertions!<=port.assertions&&Number.isInteger(entry.conditions)&&entry.conditions!>0:entry.assertions===port.assertions;
  if(entry.status==='pass'&&(child.status!==0||!countValid))entry={status:'runner-error',error:'inconsistent child exit/assertion count'};
  if(entry.status==='runtime-error'&&entry.error?.startsWith('Unsupported datatype:'))entry.status='engine-unsupported';
  results.push({...entry,id:port.id,file:port.file,exitCode:child.status,signal:child.signal});
  if(results.length%50===0)console.log('HermiT source executions: '+results.length+'/'+ports.length);
}
const summary=Object.fromEntries([...new Set(results.map(r=>r.status))].map(status=>[status,results.filter(r=>r.status===status).length]));
const destination=process.env.HERMIT_SOURCE_REPORT||join(root,'results');mkdirSync(destination,{recursive:true});
const runtime='bun' in process.versions?'bun':'node';
writeFileSync(join(destination,selected<0?runtime+'-source-results.json':runtime+'-source-focused-results.json'),JSON.stringify({source:index.source,runtime,node:process.version,bun:process.versions.bun??null,
  summary,translatedMethodCount:index.translated.length,executedVariants:ports.length,pendingMethodCount:index.pending.length,
  notice:'Translated source bodies and their mapped inherited configurations executed. Pending methods and unexpanded factories do not pass.',results},null,2)+'\n');
console.log(JSON.stringify({summary,translated:index.translated.length,executions:ports.length,pending:index.pending.length},null,2));
if(results.some(r=>r.status!=='pass'))process.exitCode=1;
