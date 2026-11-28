import {parentPort,workerData} from 'node:worker_threads';
import {wgWorkerInput} from '../hermit-source/support/wg-protocol.ts';
const input=wgWorkerInput(workerData),mode=input.premise?.source,port=parentPort;
if(port===null)throw new Error('A test parent port is required');
const result={phase:'result',status:'pass',assertions:1} as const;
if(mode==='premature-pass'){port.postMessage(result);port.close();}
else{
 port.postMessage({phase:'ready'});if(mode==='duplicate-ready')port.postMessage({phase:'ready'});
 port.once('message',()=>{
  if(mode==='block'){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,60000);return;}
  port.postMessage(result);
  if(mode==='pass-then-error')throw new Error('Fixture cleanup failed after result');
  if(mode==='blocked-cleanup'){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,60000);return;}
  port.close();
 });
}
