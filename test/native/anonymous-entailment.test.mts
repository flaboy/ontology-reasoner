import assert from 'node:assert/strict';
import test from 'node:test';
import {createReasoner, E} from '../../lib/index.mjs';

const p=E.objectProperty('urn:anon:p'),q=E.objectProperty('urn:anon:q'),r=E.objectProperty('urn:anon:r'),s=E.objectProperty('urn:anon:s');
const a=E.namedIndividual('urn:anon:a'),b=E.namedIndividual('urn:anon:b'),c=E.namedIndividual('urn:anon:c');
const root=E.anonymousIndividual('root'),branch=E.anonymousIndividual('branch');

test('anonymous tree entailment preserves every named relation on a non-root vertex',()=>{
 const query=[E.objectPropertyAssertion(p,root,branch),E.objectPropertyAssertion(r,branch,b),E.objectPropertyAssertion(s,branch,c)];
 for(const complete of [false,true]){
  const filler=complete?E.objectIntersectionOf([E.objectHasValue(r,b),E.objectHasValue(s,c)]):E.objectHasValue(r,b);
  const reasoner=createReasoner([E.classAssertion(E.objectSomeValuesFrom(p,filler),a)]);
  try{assert.equal(reasoner.isEntailed(query),complete);}finally{reasoner.dispose();}
 }
});
test('anonymous forest roots count assertions rather than distinct named neighbors',()=>{
 const query=[E.objectPropertyAssertion(p,root,branch),E.objectPropertyAssertion(r,branch,b),E.objectPropertyAssertion(s,branch,b)];
 const reasoner=createReasoner([E.classAssertion(E.objectSomeValuesFrom(p,E.objectIntersectionOf([E.objectHasValue(r,b),E.objectHasValue(s,b)])),a)]);
 try{assert.equal(reasoner.isEntailed(query),true);}finally{reasoner.dispose();}
});
test('anchored anonymous roll-up preserves inverse named relations and rejects a forest with no legal root',()=>{
 const query=[E.objectPropertyAssertion(p,a,root),E.objectPropertyAssertion(q,root,branch),E.objectPropertyAssertion(r,b,branch),E.objectPropertyAssertion(s,branch,c)];
 for(const complete of [false,true]){
  const constraints=complete?[E.objectHasValue(E.inversePropertyOf(r),b),E.objectHasValue(s,c)]:[E.objectHasValue(s,c)];
  const reasoner=createReasoner([E.classAssertion(E.objectSomeValuesFrom(p,E.objectSomeValuesFrom(q,E.objectIntersectionOf(constraints))),a)]);
  try{
   assert.equal(reasoner.isEntailed(query),complete);
   assert.throws(()=>reasoner.isEntailed([E.objectPropertyAssertion(p,a,root),E.objectPropertyAssertion(s,root,c)]),/no root/);
  }finally{reasoner.dispose();}
 }
});
