import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {singletonEmptyRoleModel} from '../fixtures/singleton-object-model.mts';
import {verifyWG909SingletonModel} from '../fixtures/wg-909-model.mts';

test('WG 909 has an independently evaluated singleton model satisfying all 38 parsed original axioms',()=>{
 const proof=verifyWG909SingletonModel();assert.equal(proof.checkedAxioms,38);assert(proof.results.every(row=>row.satisfied));assert.equal(proof.originalSourceExpected,false);
});
test('finite model verification rejects unknown classes, unsupported data constraints and falsifying object axioms',()=>{
 const model=singletonEmptyRoleModel(new Map()),r=E.objectProperty('urn:singleton:r'),d=E.namedIndividual('urn:singleton:d');
 assert.throws(()=>model.expression(E.owlClass('urn:unassigned')));
 const unsupportedExpression=E.dataSomeValuesFrom(E.dataProperty('urn:data'),E.datatype(E.XSD_NS+'integer'));
 assert.throws(()=>model.expression(unsupportedExpression),/Unsupported finite model expression/);
 assert.throws(()=>model.expression(E.objectSomeValuesFrom(r,unsupportedExpression)),/Unsupported finite model expression/);
 assert.throws(()=>model.expression(E.objectMaxCardinality(1000000000,r,unsupportedExpression)),/Unsupported finite model expression/);
 const unsupported=E.dataPropertyAssertion(E.dataProperty('urn:data'),d,E.literal('1',E.XSD_NS+'integer'));
 assert.throws(()=>model.axiom(unsupported),/Unsupported finite model axiom/);
 assert.equal(model.axiom(E.objectPropertyAssertion(r,d,d)),false);assert.equal(model.axiom(E.classAssertion(E.objectMinCardinality(1,r,E.owlThing()),d)),false);
 assert.equal(model.axiom(E.classAssertion(E.objectMaxCardinality(1000000000,r,E.owlThing()),d)),true);
 assert.equal(model.expression(E.objectSomeValuesFrom(E.objectInverseOf(r),E.owlThing())),false);
 assert.equal(model.expression(E.objectSomeValuesFrom(E.objectProperty(E.OWL_NS+'topObjectProperty'),E.owlThing())),true);
});
