import assert from 'node:assert/strict';
import {Worker} from 'node:worker_threads';
import {fork} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {sourceWGRegistry,selectWGDocument} from '../test/hermit-source/support/wg-registry.ts';
import type {SourceWGRow,WGMode} from '../test/hermit-source/support/wg-registry.ts';
import {wgWorkerInput,wgWorkerMessage} from '../test/hermit-source/support/wg-protocol.ts';
import type {WGWorkerInput} from '../test/hermit-source/support/wg-protocol.ts';

export interface SlowProjectCase {readonly sourceExecutionId:string;readonly mode:WGMode;readonly row:SourceWGRow}
function object(value:unknown):Record<string,unknown>{assert(value!==null&&typeof value==='object'&&!Array.isArray(value));return value as Record<string,unknown>;}
function sourceRow(value:unknown,mode:WGMode):SourceWGRow{
 const row=object(value);assert.equal(typeof row.provider,'string');assert.equal(typeof row.descriptorIRI,'string');assert.equal(typeof row.identifier,'string');assert.equal(row.dumpDirectory,null);assert.equal(typeof row.useDisjunctionLearning,'boolean');
 assert.equal(typeof row.sourceAssumption,'string');assert.equal(row.sourceAssumption,row.identifier);
 const common={provider:String(row.provider),descriptorIRI:String(row.descriptorIRI),identifier:String(row.identifier),dumpDirectory:null,useDisjunctionLearning:row.useDisjunctionLearning===true,sourceAssumption:String(row.sourceAssumption)};
 if(row.testType==='ConsistencyTest'||row.testType==='PositiveEntailmentTest'){assert.equal(row.positive,true);assert.equal(mode,row.testType==='ConsistencyTest'?'consistency':'entailment');return {...common,testType:row.testType,positive:true};}
 assert(row.testType==='InconsistencyTest'||row.testType==='NegativeEntailmentTest');assert.equal(row.positive,false);assert.equal(mode,row.testType==='InconsistencyTest'?'consistency':'entailment');return {...common,testType:row.testType,positive:false};
}
export function selectSlowProjectCases(value:unknown):SlowProjectCase[]{
 const index=object(value);assert(Array.isArray(index.parameterized)&&Array.isArray(index.translatedExecutions));
 const parameters=new Map<string,{mode:WGMode;rows:readonly unknown[]}>();let expectedRows=0;
 for(const value of index.parameterized){const parameter=object(value);assert.equal(typeof parameter.methodId,'string');if(!String(parameter.methodId).startsWith('org.semanticweb.HermiT.owl_wg_tests.'))continue;
  assert(parameter.mode==='consistency'||parameter.mode==='entailment');assert(Array.isArray(parameter.rows));assert(!parameters.has(String(parameter.methodId)));parameters.set(String(parameter.methodId),{mode:parameter.mode,rows:parameter.rows});
  expectedRows+=parameter.rows.filter(value=>object(value).sourceAssumption!==undefined).length;
 }
 assert.equal(parameters.size,2);const rows:SlowProjectCase[]=[],seen=new Set<string>();
 for(const value of index.translatedExecutions){const execution=object(value);if(execution.sourceAssumption===undefined)continue;
  assert.equal(typeof execution.sourceAssumption,'string');assert.equal(typeof execution.methodId,'string');assert.equal(typeof execution.id,'string');assert.equal(execution.assertions,0);
  const methodId=String(execution.methodId),parameter=parameters.get(methodId);assert(parameter);assert(typeof execution.parameterIndex==='number'&&Number.isInteger(execution.parameterIndex)&&execution.parameterIndex>=0);
  const row=sourceRow(parameter.rows[execution.parameterIndex],parameter.mode),id=String(execution.id);assert.equal(row.identifier,execution.sourceAssumption);assert.equal(id,methodId.replace('#','::')+'[arguments:'+execution.parameterIndex+']');assert(!seen.has(id));seen.add(id);
  const configuration=object(execution.configuration);assert.equal(configuration.useDisjunctionLearning,row.useDisjunctionLearning);assert.equal(configuration.throwInconsistentOntologyException,false);
  rows.push({sourceExecutionId:id,mode:parameter.mode,row});
 }
 assert.equal(rows.length,expectedRows,'A declared slow source row is missing its execution');return rows;
}

type ProjectStatus='pass'|'assertion-failure'|'adapter-error'|'runtime-error'|'timeout'|'runner-error'|'resource-limit';
type ProjectStage='preparation'|'reasoning'|'cleanup'|'finished';
export interface WGProjectOutcome {readonly status:ProjectStatus;readonly stage:ProjectStage;readonly assertions:0|1;readonly exitCode:number|null;readonly durationMs:number;readonly preparationMs:number|null;readonly reasoningMs:number|null;readonly expected:boolean;readonly actual?:boolean;readonly error?:string;readonly memoryLimitMb:number;readonly peakResidentBytes:number;readonly nodeWorkerHeapLimitMb:number|null;readonly memoryControl:'node-heap-and-process-rss-watchdog'|'process-rss-watchdog'}
export interface WGProjectOptions {readonly reasoningTimeoutMs?:number;readonly preparationTimeoutMs?:number;readonly cleanupTimeoutMs?:number;readonly workerURL?:URL;readonly memoryLimitMb?:number;readonly readResidentBytes?:()=>number}
export async function executeProjectWG(value:WGWorkerInput,options:WGProjectOptions={}):Promise<WGProjectOutcome>{
 const input=wgWorkerInput(value),reasoningTimeoutMs=options.reasoningTimeoutMs??300000,preparationTimeoutMs=options.preparationTimeoutMs??30000,cleanupTimeoutMs=options.cleanupTimeoutMs??5000;
 for(const timeout of [reasoningTimeoutMs,preparationTimeoutMs,cleanupTimeoutMs])assert(Number.isInteger(timeout)&&timeout>0&&timeout<=300000);
 const memoryLimitMb=options.memoryLimitMb??1536,readResidentBytes=options.readResidentBytes??(()=>process.memoryUsage().rss),nodeWorkerHeapLimitMb='bun'in process.versions?null:1024;
 assert(Number.isInteger(memoryLimitMb)&&memoryLimitMb>0&&memoryLimitMb<=16384);let peakResidentBytes=0;
 const memoryControl=nodeWorkerHeapLimitMb===null?'process-rss-watchdog':'node-heap-and-process-rss-watchdog';
 const started=performance.now();let readyAt:number|undefined,resultAt:number|undefined;
 type Result=Pick<WGProjectOutcome,'status'|'stage'|'assertions'>&Partial<Pick<WGProjectOutcome,'actual'|'error'>>;
 return new Promise<WGProjectOutcome>(resolveResult=>{
  let worker:Worker;try{worker=new Worker(options.workerURL??new URL('../test/hermit-source/support/wg-worker.mts',import.meta.url),{workerData:input,...(nodeWorkerHeapLimitMb===null?{}:{resourceLimits:{maxOldGenerationSizeMb:nodeWorkerHeapLimitMb}})});}catch(error){resolveResult({status:'runner-error',stage:'preparation',assertions:0,exitCode:null,durationMs:performance.now()-started,preparationMs:null,reasoningMs:null,expected:input.positive,error:String(error),memoryLimitMb,peakResidentBytes,nodeWorkerHeapLimitMb,memoryControl});return;}
  let done=false,pending:Result|undefined,workerError:string|undefined,timer:ReturnType<typeof setTimeout>,memoryTimer:ReturnType<typeof setInterval>|undefined;
  const complete=(result:Result,exitCode:number|null)=>resolveResult({...result,exitCode,durationMs:performance.now()-started,preparationMs:readyAt===undefined?null:readyAt-started,reasoningMs:readyAt===undefined?null:(resultAt??performance.now())-readyAt,expected:input.positive,memoryLimitMb,peakResidentBytes,nodeWorkerHeapLimitMb,memoryControl});
  const cancelTimers=()=>{clearTimeout(timer);if(memoryTimer!==undefined)clearInterval(memoryTimer);};
  const stop=(result:Result)=>{if(done)return;done=true;cancelTimers();void worker.terminate().then(code=>complete(result,code),error=>complete({status:'runner-error',stage:result.stage,assertions:result.assertions,error:'Worker termination failed: '+String(error)},null));};
  timer=setTimeout(()=>stop({status:'timeout',stage:'preparation',assertions:0,error:'Project preparation budget exceeded'}),preparationTimeoutMs);
  worker.on('error',error=>{workerError=error.message;});
  worker.on('exit',code=>{if(done)return;done=true;cancelTimers();
   if(workerError!==undefined||code!==0)complete({status:'runner-error',stage:pending?'cleanup':readyAt===undefined?'preparation':'reasoning',assertions:pending?.assertions??0,error:workerError??'Worker exited abnormally: '+code},code);
   else if(pending!==undefined)complete(pending,code);
   else complete({status:'runner-error',stage:readyAt===undefined?'preparation':'reasoning',assertions:0,error:'Worker exited without an assertion result'},code);
  });
  worker.on('message',(value:unknown)=>{if(done)return;try{
   const message=wgWorkerMessage(value);
   if(message.phase==='ready'){
    assert(readyAt===undefined&&pending===undefined,'Duplicate or late worker ready');readyAt=performance.now();clearTimeout(timer);timer=setTimeout(()=>stop({status:'timeout',stage:'reasoning',assertions:0,error:'Project reasoning budget exceeded'}),reasoningTimeoutMs);worker.postMessage('run');return;
   }
   assert(pending===undefined,'Duplicate worker result');
   if(readyAt===undefined)assert(message.status==='adapter-error'&&message.assertions===0,'Worker result arrived before ready');
   else assert(message.status!=='adapter-error','Preparation error arrived after ready');
   if(message.status==='pass')assert(message.assertions===1,'Pass has no semantic assertion');
   if(message.status==='assertion-failure')assert(message.assertions===1&&typeof message.actual==='boolean'&&message.expected===input.positive&&message.actual!==message.expected,'Invalid boolean assertion failure');
   resultAt=performance.now();pending={status:message.status,stage:message.status==='pass'?'finished':readyAt===undefined?'preparation':'reasoning',assertions:message.assertions,...(message.error===undefined?{}:{error:message.error}),...(message.actual===undefined?{}:{actual:message.actual})};
   clearTimeout(timer);timer=setTimeout(()=>stop({status:'runner-error',stage:'cleanup',assertions:pending?.assertions??0,error:'Worker cleanup budget exceeded'}),cleanupTimeoutMs);
  }catch(error){stop({status:'runner-error',stage:pending?'cleanup':readyAt===undefined?'preparation':'reasoning',assertions:0,error:String(error)});}});
  const sampleMemory=()=>{if(done)return;try{
   const resident=readResidentBytes();assert(Number.isFinite(resident)&&resident>=0,'Invalid RSS observation');peakResidentBytes=Math.max(peakResidentBytes,resident);
   if(resident>memoryLimitMb*1024*1024)stop({status:'resource-limit',stage:pending?'cleanup':readyAt===undefined?'preparation':'reasoning',assertions:pending?.assertions??0,error:'Process RSS watchdog budget exceeded; this is not a hard runtime heap limit'});
  }catch(error){stop({status:'runner-error',stage:'preparation',assertions:0,error:String(error)});}};
  memoryTimer=setInterval(sampleMemory,25);sampleMemory();
 });
}


export interface IsolatedWGProjectOptions extends Pick<WGProjectOptions,'reasoningTimeoutMs'|'preparationTimeoutMs'|'cleanupTimeoutMs'|'memoryLimitMb'> {readonly childURL?:URL;readonly startupTimeoutMs?:number}
export interface IsolatedWGProjectOutcome extends WGProjectOutcome {readonly subprocessPID:number|null;readonly subprocessExitCode:number|null;readonly subprocessSignal:NodeJS.Signals|null}
export function projectOutcome(value:unknown,expected:boolean):WGProjectOutcome{
 const row=object(value),status=row.status,stage=row.stage,assertions=row.assertions,exitCode=row.exitCode,memoryLimitMb=row.memoryLimitMb,nodeWorkerHeapLimitMb=row.nodeWorkerHeapLimitMb,memoryControl=row.memoryControl,error=row.error,actual=row.actual;
 assert(status==='pass'||status==='assertion-failure'||status==='adapter-error'||status==='runtime-error'||status==='timeout'||status==='runner-error'||status==='resource-limit');
 assert(stage==='preparation'||stage==='reasoning'||stage==='cleanup'||stage==='finished');
 assert(assertions===0||assertions===1);assert.equal(row.expected,expected);
 assert(exitCode===null||typeof exitCode==='number'&&Number.isInteger(exitCode));
 const duration=(value:unknown):number=>{assert(typeof value==='number'&&Number.isFinite(value)&&value>=0);return value;};
 const optionalDuration=(value:unknown):number|null=>value===null?null:duration(value);
 const durationMs=duration(row.durationMs),peakResidentBytes=duration(row.peakResidentBytes),preparationMs=optionalDuration(row.preparationMs),reasoningMs=optionalDuration(row.reasoningMs);
 assert(typeof memoryLimitMb==='number'&&Number.isInteger(memoryLimitMb)&&memoryLimitMb>0&&memoryLimitMb<=16384);
 assert(nodeWorkerHeapLimitMb===null||nodeWorkerHeapLimitMb===1024);
 assert(memoryControl==='process-rss-watchdog'||memoryControl==='node-heap-and-process-rss-watchdog');
 assert.equal(memoryControl,nodeWorkerHeapLimitMb===null?'process-rss-watchdog':'node-heap-and-process-rss-watchdog');
 assert(error===undefined||typeof error==='string');assert(actual===undefined||typeof actual==='boolean');
 if(status==='pass')assert(assertions===1&&stage==='finished'&&exitCode===0&&error===undefined);
 if(status==='assertion-failure')assert(assertions===1&&stage==='reasoning'&&typeof actual==='boolean'&&actual!==expected);
 return {status,stage,assertions,exitCode,durationMs,peakResidentBytes,preparationMs,reasoningMs,expected,memoryLimitMb,nodeWorkerHeapLimitMb,memoryControl,...(error===undefined?{}:{error}),...(actual===undefined?{}:{actual})};
}

export async function executeIsolatedProjectWG(value:WGWorkerInput,options:IsolatedWGProjectOptions={}):Promise<IsolatedWGProjectOutcome>{
 const input=wgWorkerInput(value),reasoningTimeoutMs=options.reasoningTimeoutMs??300000,preparationTimeoutMs=options.preparationTimeoutMs??30000,cleanupTimeoutMs=options.cleanupTimeoutMs??5000,startupTimeoutMs=options.startupTimeoutMs??10000,memoryLimitMb=options.memoryLimitMb??1536;
 for(const timeout of [reasoningTimeoutMs,preparationTimeoutMs,cleanupTimeoutMs,startupTimeoutMs])assert(Number.isInteger(timeout)&&timeout>0&&timeout<=300000);
 assert(Number.isInteger(memoryLimitMb)&&memoryLimitMb>0&&memoryLimitMb<=16384);
 const started=performance.now();
 const fallback=(error:string):WGProjectOutcome=>({status:'runner-error',stage:'preparation',assertions:0,exitCode:null,durationMs:performance.now()-started,preparationMs:null,reasoningMs:null,expected:input.positive,error,memoryLimitMb,peakResidentBytes:0,nodeWorkerHeapLimitMb:'bun'in process.versions?null:1024,memoryControl:'bun'in process.versions?'process-rss-watchdog':'node-heap-and-process-rss-watchdog'});
 return new Promise(resolveResult=>{
  const child=fork(fileURLToPath(options.childURL??new URL('./wg-project-child.mts',import.meta.url)),[],{execPath:process.execPath,execArgv:[],stdio:['ignore','ignore','pipe','ipc'],serialization:'json'});
  let pending:WGProjectOutcome|undefined,failure:string|undefined,stderr='',finished=false;
  const stop=(error:string)=>{failure??=error;child.kill('SIGKILL');};
  let timer=setTimeout(()=>stop('Isolated project subprocess exceeded its total lifecycle budget'),startupTimeoutMs+preparationTimeoutMs+reasoningTimeoutMs+cleanupTimeoutMs);
  child.stderr?.on('data',(data:Buffer)=>{stderr=(stderr+data.toString('utf8')).slice(-8192);});
  child.on('error',error=>{failure??=error.message;});
  child.on('message',(message:unknown)=>{try{
   assert(pending===undefined,'Duplicate subprocess result');pending=projectOutcome(message,input.positive);
   assert.equal(pending.memoryLimitMb,memoryLimitMb,'Subprocess changed its memory budget');
   assert.equal(pending.nodeWorkerHeapLimitMb,'bun'in process.versions?null:1024,'Subprocess changed runtime memory controls');
   clearTimeout(timer);timer=setTimeout(()=>stop('Subprocess did not exit after its result'),cleanupTimeoutMs);
  }catch(error){stop(String(error));}});
  child.on('close',(code,signal)=>{
   if(finished)return;finished=true;clearTimeout(timer);
   const result=failure!==undefined?fallback(failure):code!==0||signal!==null?fallback('Subprocess exited abnormally: '+String(code)+' '+String(signal)+' '+stderr):pending??fallback('Subprocess exited without a result');
   resolveResult({...result,subprocessPID:child.pid??null,subprocessExitCode:code,subprocessSignal:signal});
  });
  child.send({input,options:{reasoningTimeoutMs,preparationTimeoutMs,cleanupTimeoutMs,memoryLimitMb}},error=>{if(error)stop('Failed to send subprocess input: '+error.message);});
 });
}

async function main():Promise<void>{
 const flags=new Map<string,string>();for(let index=2;index<process.argv.length;index+=2){const key=process.argv[index],value=process.argv[index+1];assert(key!==undefined&&value!==undefined&&['--output','--case','--reasoning-timeout-ms'].includes(key)&&!flags.has(key),'Invalid project verification arguments');flags.set(key,value);}
 const output=flags.get('--output');assert(output,'--output is required');const root=fileURLToPath(new URL('../',import.meta.url)),indexBytes=readFileSync(join(root,'test/hermit-source/port-index.json')),index:unknown=JSON.parse(indexBytes.toString('utf8'));
 const all=selectSlowProjectCases(index);assert.equal(all.length,169);const identifier=flags.get('--case'),selected=identifier===undefined?all:all.filter(row=>row.row.identifier===identifier);assert(selected.length>0,'No matching slow project cases');
 const reasoningTimeoutMs=Number(flags.get('--reasoning-timeout-ms')??300000);assert(Number.isInteger(reasoningTimeoutMs)&&reasoningTimeoutMs>0&&reasoningTimeoutMs<=300000);
 const implementation=createHash('sha256');for(const name of readdirSync(join(root,'src'),{recursive:true,encoding:'utf8'}).filter(name=>name.endsWith('.mts')).map(name=>name.replaceAll('\\','/')).sort()){implementation.update('src/'+name+'\0');implementation.update(readFileSync(join(root,'src',name)));implementation.update('\0');}
 const report:{scope:string;sourceAssumptionsPreserved:number;selectedExecutions:number;complete:boolean;implementationSha256:string;sourceIndexSha256:string;runtime:string;node:string;bun:string|null;reasoningTimeoutMs:number;sourceReasoningTimeoutMs:number;summary:Partial<Record<ProjectStatus,number>>;results:(SlowProjectCase&IsolatedWGProjectOutcome)[]}={scope:'Independent project verification of source-assumed WG cases; every selected provider row executes in a fresh subprocess and worker, with no result reuse; source assumptions and original source 1000ms deadlines unchanged',sourceAssumptionsPreserved:all.length,selectedExecutions:selected.length,complete:false,implementationSha256:implementation.digest('hex'),sourceIndexSha256:createHash('sha256').update(indexBytes).digest('hex'),runtime:'bun'in process.versions?'bun':'node',node:process.version,bun:process.versions.bun??null,reasoningTimeoutMs,sourceReasoningTimeoutMs:1000,summary:{},results:[]};
 mkdirSync(dirname(resolve(output)),{recursive:true});const save=()=>writeFileSync(output,JSON.stringify(report,null,2)+'\n');save();
 for(const problem of selected){const descriptor=sourceWGRegistry().find(value=>value.iri===problem.row.descriptorIRI);assert(descriptor&&descriptor.identifier===problem.row.identifier);const common={positive:problem.row.positive,useDisjunctionLearning:problem.row.useDisjunctionLearning,premise:selectWGDocument(descriptor,'Premise')};const input:WGWorkerInput=problem.mode==='consistency'?{...common,mode:'consistency',conclusion:null}:{...common,mode:'entailment',conclusion:selectWGDocument(descriptor,problem.row.positive?'Conclusion':'NonConclusion')};
  const result=await executeIsolatedProjectWG(input,{reasoningTimeoutMs});report.results.push({...problem,...result});report.summary[result.status]=(report.summary[result.status]??0)+1;report.complete=report.results.length===selected.length;save();console.log(JSON.stringify({completed:report.results.length,total:selected.length,identifier:problem.row.identifier,provider:problem.row.provider,mode:problem.mode,status:result.status,durationMs:result.durationMs}));
 }
 if(report.results.some(result=>result.status!=='pass'))process.exitCode=1;
}
if(process.argv[1]!==undefined&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await main().catch(error=>{console.error(error);process.exitCode=1;});
