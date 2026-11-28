import assert from 'node:assert/strict';
import {executeProjectWG} from '../../scripts/wg-project.mts';
import {wgWorkerInput} from '../hermit-source/support/wg-protocol.ts';
process.once('message',(value:unknown)=>{
 void (async()=>{
  assert(value!==null&&typeof value==='object'&&'input'in value);const input=wgWorkerInput(value.input),mode=input.premise?.source;
  if(mode==='block'){setInterval(()=>{},1000);return;}
  const result=await executeProjectWG({...input,premise:{format:'FUNCTIONAL',source:'Ontology(<urn:fixture:child>)'}});
  assert(process.send!==undefined);
  process.send(mode==='forged'?{...result,assertions:0}:result,()=>{
   if(mode==='duplicate'){process.send?.(result,()=>{if(process.connected)process.disconnect();});}
   else {if(mode==='blocked-cleanup')setInterval(()=>{},1000);if(mode==='pass-then-error')process.exitCode=7;if(process.connected)process.disconnect();}
  });
 })().catch(error=>{console.error(error);process.exitCode=1;if(process.connected)process.disconnect();});
});
