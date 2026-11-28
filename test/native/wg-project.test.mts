import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {selectSlowProjectCases, executeProjectWG, executeIsolatedProjectWG} from '../../scripts/wg-project.mts';
import type {WGWorkerInput} from '../hermit-source/support/wg-protocol.ts';

const index=()=>JSON.parse(readFileSync(new URL('../hermit-source/port-index.json',import.meta.url),'utf8')) as unknown;
const input=(source='Ontology(<urn:project:test>)',positive=true):WGWorkerInput=>({mode:'consistency',positive,useDisjunctionLearning:true,premise:{format:'FUNCTIONAL',source},conclusion:null});
const fixture=new URL('../fixtures/wg-project-worker.mts',import.meta.url);

test('project slow-case inventory retains all 169 source rows and provider/configuration overlaps',()=>{
 const rows=selectSlowProjectCases(index());assert.equal(rows.length,169);assert.equal(new Set(rows.map(row=>row.sourceExecutionId)).size,169);
 assert.equal(rows.filter(row=>row.mode==='consistency').length,121);assert.equal(rows.filter(row=>row.mode==='entailment').length,48);
 const learning=rows.filter(row=>row.row.identifier==='WebOnt-description-logic-208');assert(learning.some(row=>row.row.useDisjunctionLearning));assert(learning.some(row=>!row.row.useDisjunctionLearning));
});
test('project inventory rejects missing rows, duplicate source executions and source/parameter drift',()=>{
 const value=index();assert(value!==null&&typeof value==='object'&&'translatedExecutions'in value&&Array.isArray(value.translatedExecutions));
 const executions:readonly unknown[]=value.translatedExecutions;
 const first=executions.find(item=>item!==null&&typeof item==='object'&&'sourceAssumption'in item);assert(first!==undefined);
 assert.throws(()=>selectSlowProjectCases({...value,translatedExecutions:executions.filter(item=>item!==first)}));
 assert.throws(()=>selectSlowProjectCases({...value,translatedExecutions:[...executions,first]}));
 assert(first!==null&&typeof first==='object');const corrupted={...first,sourceAssumption:'changed'};
 assert.throws(()=>selectSlowProjectCases({...value,translatedExecutions:executions.map(item=>item===first?corrupted:item)}));
});
test('the project worker executes real consistency assertions and retains negative results and preparation errors',async()=>{
 const pass=await executeProjectWG(input(),{reasoningTimeoutMs:1000});assert.equal(pass.status,'pass');assert.equal(pass.assertions,1);assert.equal(pass.exitCode,0);
 const failure=await executeProjectWG(input(undefined,false),{reasoningTimeoutMs:1000});assert.equal(failure.status,'assertion-failure');assert.equal(failure.assertions,1);assert.equal(failure.actual,true);assert.equal(failure.expected,false);
 const invalid=await executeProjectWG(input('not an ontology'),{reasoningTimeoutMs:1000});assert.equal(invalid.status,'adapter-error');assert.equal(invalid.assertions,0);
});
test('project timeout terminates blocked reasoning and does not turn a missing result into pass',async()=>{
 const result=await executeProjectWG(input('block'),{workerURL:fixture,reasoningTimeoutMs:30});assert.equal(result.status,'timeout');assert.equal(result.stage,'reasoning');assert.equal(result.assertions,0);
});
test('project worker rejects duplicate ready, premature pass and failure after a reported pass',async()=>{
 for(const mode of ['duplicate-ready','premature-pass','pass-then-error']){
  const result=await executeProjectWG(input(mode),{workerURL:fixture,reasoningTimeoutMs:1000});assert.notEqual(result.status,'pass');assert.equal(result.status,'runner-error');
 }
});
test('project acceptance waits for clean worker exit and bounds cleanup after the result',async()=>{
 const good=await executeProjectWG(input('clean-pass'),{workerURL:fixture,reasoningTimeoutMs:1000});assert.equal(good.status,'pass');assert.equal(good.exitCode,0);
 const stuck=await executeProjectWG(input('blocked-cleanup'),{workerURL:fixture,reasoningTimeoutMs:1000,cleanupTimeoutMs:30});assert.equal(stuck.status,'runner-error');assert.equal(stuck.stage,'cleanup');
});
test('the process RSS watchdog terminates its worker and reports a resource limit instead of pass',async()=>{
 const result=await executeProjectWG(input('block'),{workerURL:fixture,reasoningTimeoutMs:1000,memoryLimitMb:1,readResidentBytes:()=>2*1024*1024});
 assert.equal(result.status,'resource-limit');assert.equal(result.assertions,0);assert.equal(result.peakResidentBytes,2*1024*1024);assert.equal(result.memoryLimitMb,1);assert.notEqual(result.exitCode,null);
});

test('isolated cases have independent processes and a resource-limited case cannot contaminate its successor',async()=>{
 const limited=await executeIsolatedProjectWG(input(),{memoryLimitMb:1,reasoningTimeoutMs:1000});
 const good=await executeIsolatedProjectWG(input(),{reasoningTimeoutMs:1000});
 assert.equal(limited.status,'resource-limit');assert.equal(good.status,'pass');assert.equal(good.subprocessExitCode,0);
 assert(limited.subprocessPID!==null&&good.subprocessPID!==null);assert.notEqual(limited.subprocessPID,good.subprocessPID);
});
test('subprocess acceptance rejects a pass followed by abnormal exit and bounds a hung child',async()=>{
 const childURL=new URL('../fixtures/wg-project-child.mts',import.meta.url);
 for(const mode of ['pass-then-error','duplicate','forged','blocked-cleanup']){
  const result=await executeIsolatedProjectWG(input(mode),{childURL,reasoningTimeoutMs:1000,cleanupTimeoutMs:100});assert.equal(result.status,'runner-error');
 }
 const blocked=await executeIsolatedProjectWG(input('block'),{childURL,reasoningTimeoutMs:20,preparationTimeoutMs:20,cleanupTimeoutMs:20,startupTimeoutMs:1000});
 assert.equal(blocked.status,'runner-error');assert.equal(blocked.subprocessSignal,'SIGKILL');
});
