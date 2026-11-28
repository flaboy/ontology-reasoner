import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../lib/owl/OWLExpressions.mjs';
import {sourceKeyClausifier} from './hermit-source/support/harness.ts';

test('source key clause rendering preserves Java atom syntax for actual native clauses',()=>{
 const clause=sourceKeyClausifier.clausifyKey(E.hasKey(E.owlClass('urn:key:C'),[E.objectProperty('urn:key:r'),E.dataProperty('urn:key:d')]));
 const body=Array.from({length:clause.getBodyLength()},(_,index)=>clause.getBodyAtom(index)!.toString());
 const head=Array.from({length:clause.getHeadLength()},(_,index)=>clause.getHeadAtom(index)!.toString());
 for(let index=0;index<clause.getBodyLength();index++)assert.equal(clause.getBodyAtom(index).nativeAtom,clause.nativeClause.getBodyAtom(index));
 for(let index=0;index<clause.getHeadLength();index++)assert.equal(clause.getHeadAtom(index).nativeAtom,clause.nativeClause.getHeadAtom(index));
 assert(body.includes('<internal:nam#Named>(X1)'));
 assert(body.includes('<urn:key:r>(X1,Y1)'));
 assert(body.includes('<urn:key:d>(X2,Y3)'));
 assert.deepEqual(new Set(head),new Set(['X1 == X2','Y2 != Y3']));
});
