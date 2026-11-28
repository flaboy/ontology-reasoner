import assert from 'node:assert/strict';
import {executeProjectWG} from './wg-project.mts';
import {wgWorkerInput} from '../test/hermit-source/support/wg-protocol.ts';

process.once('message',(value:unknown)=>{
 void (async()=>{
  assert(value!==null&&typeof value==='object'&&'input'in value&&'options'in value);
  const input=wgWorkerInput(value.input),options=value.options;
  assert(options!==null&&typeof options==='object');
  for(const key of ['reasoningTimeoutMs','preparationTimeoutMs','cleanupTimeoutMs','memoryLimitMb'])assert(key in options&&typeof Reflect.get(options,key)==='number');
  assert('reasoningTimeoutMs'in options&&typeof options.reasoningTimeoutMs==='number');
  assert('preparationTimeoutMs'in options&&typeof options.preparationTimeoutMs==='number');
  assert('cleanupTimeoutMs'in options&&typeof options.cleanupTimeoutMs==='number');
  assert('memoryLimitMb'in options&&typeof options.memoryLimitMb==='number');
  const result=await executeProjectWG(input,{reasoningTimeoutMs:options.reasoningTimeoutMs,preparationTimeoutMs:options.preparationTimeoutMs,cleanupTimeoutMs:options.cleanupTimeoutMs,memoryLimitMb:options.memoryLimitMb});
  assert(process.send!==undefined);process.send(result,error=>{if(error){console.error(error);process.exitCode=1;}if(process.connected)process.disconnect();});
 })().catch(error=>{console.error(error);process.exitCode=1;if(process.connected)process.disconnect();});
});
