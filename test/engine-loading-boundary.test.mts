import assert from 'node:assert/strict';
import test from 'node:test';
import {createModelReasoner} from './hermit-source/support/model-factory.ts';
import {expectSourceRuntimeException} from './hermit-source/support/expected-exceptions.ts';

test('An engine-construction invariant cannot satisfy a source RuntimeException expectation',()=>{
 const invariant=new assert.AssertionError({message:'engine-construction invariant'});
 assert.throws(()=>expectSourceRuntimeException(()=>createModelReasoner({getAxioms:()=>[]},{},{monitor:{setTableau:()=>{throw invariant;}}})),error=>error===invariant);
});
test('An engine-construction stack overflow cannot satisfy a source RuntimeException expectation',()=>{
 const overflow=new RangeError('Maximum call stack size exceeded');
 assert.throws(()=>expectSourceRuntimeException(()=>createModelReasoner({getAxioms:()=>[]},{},{monitor:{setTableau:()=>{throw overflow;}}})),error=>error===overflow);
});
