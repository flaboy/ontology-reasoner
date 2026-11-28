// Java AssertionError is not a RuntimeException. Test/harness failures cannot
// satisfy the source's expected engine exception, even inside a broad catch.
import assert from 'node:assert/strict';
import {EngineRuntimeError} from './model-factory.ts';
export function expectSourceRuntimeException(operation:()=>void):void {
  let caught=false;
  try{operation();}catch(error){if(error instanceof EngineRuntimeError)caught=true;else throw error;}
  assert(caught,'source expected RuntimeException from engine loading');
}
