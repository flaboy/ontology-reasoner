import test from 'node:test';
import assert from 'node:assert/strict';
import {SetFactory, LabelSet} from '../../lib/blocking/SetFactory.mjs';
import {internAtomicConcept, internAtomicRole} from '../../lib/model/DLPredicate.mjs';
import type {BlockingLabelElement} from '../../lib/blocking/BlockingSignature.mjs';

test('label identity separates the confirmed concatenated-IRI counterexample',()=>{
  const factory=new SetFactory<BlockingLabelElement>(),left=factory.getSet([internAtomicConcept('urn:a'),internAtomicConcept('urn:burn:c')]),right=factory.getSet([internAtomicConcept('urn:aurn:b'),internAtomicConcept('urn:c')]);
  assert.notEqual(left,right);assert.equal(right.contains(internAtomicConcept('urn:c')),true);assert.equal(right.contains(internAtomicConcept('urn:a')),false);
});
test('labels are sets: duplicates and ordering do not create different identities',()=>{
  const factory=new SetFactory<string>(),label=factory.getSet(['b','a','a']);assert.equal(label,factory.getSet(['a','b']));assert.equal(label.size(),2);
  const input=['a'];const direct=new LabelSet(input);input.push('b');assert.equal(direct.size(),1);assert.equal(Object.isFrozen(direct.elements),true);
});
test('same display names do not equate concepts, roles or distinct object references',()=>{
  const factory=new SetFactory<BlockingLabelElement>(),concept=internAtomicConcept('urn:same'),role=internAtomicRole('urn:same');assert.notEqual(factory.getSet([concept]),factory.getSet([role]));
  const objects=new SetFactory<object>(),left={toString:()=>'same'},right={toString:()=>'same'};
  assert.notEqual(objects.getSet([left]),objects.getSet([right]));assert.equal(objects.getSet([left,right]),objects.getSet([right,left]));
  const bare:object=Object.create(null);assert.doesNotThrow(()=>objects.getSet([bare]));
});
test('primitive membership follows set identity including NaN, signed zero and same-description symbols',()=>{
  const factory=new SetFactory<string|number|bigint|symbol|null|undefined>(),first=Symbol('x'),second=Symbol('x');
  assert.notEqual(factory.getSet([1]),factory.getSet(['1']));assert.notEqual(factory.getSet([1]),factory.getSet([1n]));assert.notEqual(factory.getSet([null]),factory.getSet([undefined]));
  assert.equal(factory.getSet([NaN,NaN]).contains(NaN),true);assert.equal(factory.getSet([0,-0]),factory.getSet([0]));assert.notEqual(factory.getSet([first]),factory.getSet([second]));assert.equal(factory.getSet([first,second]),factory.getSet([second,first]));
});
test('colliding buckets retain exact labels through reference release and permanent cleanup',()=>{
  const factory=new SetFactory<symbol>(),first=Symbol('x'),second=Symbol('x'),left=factory.getSet([first]),right=factory.getSet([second]);
  factory.makePermanent(right);factory.addReference(left);factory.removeReference(left);assert.equal(factory.getSet([second]),right);assert.notEqual(factory.getSet([first]),left);
  factory.clearNonpermanent();assert.equal(factory.sizeInMemory(),1);assert.equal(factory.getSet([second]),right);
});
