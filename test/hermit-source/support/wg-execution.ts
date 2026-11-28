import assert from 'node:assert/strict';
import {Worker} from 'node:worker_threads';
import {sourceWGRegistry,selectWGDocument} from './wg-registry.ts';
import type {SourceWGRow,WGMode} from './wg-registry.ts';
import {wgWorkerMessage} from './wg-protocol.ts';
import type {WGWorkerInput} from './wg-protocol.ts';
import {SourceAssumption,SourceWGTimeout} from './source-assumption.ts';
import {AdapterNotSupportedError} from './model-factory.ts';
export async function executeSourceWGCase(mode:WGMode,row:SourceWGRow,slowCases:readonly string[],record:()=>void):Promise<void>{
 const descriptor=sourceWGRegistry().find(value=>value.iri===row.descriptorIRI);if(descriptor===undefined||descriptor.identifier!==row.identifier)throw new AdapterNotSupportedError('WG descriptor differs from source row');
 if(slowCases.includes(descriptor.identifier))throw new SourceAssumption(descriptor.identifier);
 if(mode==='consistency'&&row.testType!=='ConsistencyTest'&&row.testType!=='InconsistencyTest'||mode==='entailment'&&row.testType!=='PositiveEntailmentTest'&&row.testType!=='NegativeEntailmentTest')throw new AdapterNotSupportedError('WG mode differs from its source argument');
 if(row.dumpDirectory!==null)throw new AdapterNotSupportedError('Source WG dump directory must be null');
 const common={positive:row.positive,useDisjunctionLearning:row.useDisjunctionLearning,premise:selectWGDocument(descriptor,'Premise')};
 const data:WGWorkerInput=mode==='consistency'?{...common,mode,conclusion:null}:{...common,mode,conclusion:selectWGDocument(descriptor,row.positive?'Conclusion':'NonConclusion')};
 await new Promise<void>((resolve,reject)=>{
  const worker=new Worker(new URL('./wg-worker.mts',import.meta.url),{workerData:data});let finished=false,ready=false;let timer:ReturnType<typeof setTimeout>|undefined;
  const finish=(error?:unknown)=>{if(finished)return;finished=true;if(timer!==undefined)clearTimeout(timer);void worker.terminate().then(()=>{if(error===undefined)resolve();else reject(error);},reject);};
  worker.on('error',finish);worker.on('exit',code=>{if(!finished)finish(new Error('WG worker exited before its result: '+code));});
  worker.on('message',(value:unknown)=>{if(finished)return;try{
   const message=wgWorkerMessage(value);
   if(message.phase==='ready'){if(ready)throw new TypeError('WG worker became ready twice');ready=true;record();timer=setTimeout(()=>finish(new SourceWGTimeout('WG reasoning exceeded assertTimeoutPreemptively(1000 ms)')),1000);worker.postMessage('run');return;}
   if(message.assertions===1)record();
   if(message.status==='pass'){if(!ready||message.assertions!==1)throw new TypeError('WG worker passed without its original assertion');finish();}
   else if(message.status==='assertion-failure')finish(new assert.AssertionError({message:message.error??'WG assertion failed',actual:message.actual,expected:message.expected,operator:'strictEqual'}));
   else if(message.status==='adapter-error')finish(new AdapterNotSupportedError(message.error??'WG resource preparation failed'));
   else finish(new Error(message.error??'WG worker failed'));
  }catch(error){finish(error);}});
 });
}
