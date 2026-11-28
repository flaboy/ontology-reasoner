import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {OWLAxioms, ComplexObjectPropertyInclusion} from '../../lib/structural/OWLAxioms.mjs';
import {ObjectPropertyInclusionManager, Graph, IllegalArgumentException, findEquivalentProperties, buildInversePropertiesMap} from '../../lib/structural/ObjectPropertyInclusionManager.mjs';

// W3C OWL 2 Structural Specification §11.1 example: only the chain super-role
// and its superproperties are non-simple; hasFather and its subrole stay simple.
test('chain members retain simplicity while chain superproperties and inverses are complex', () => {
  const father = E.objectProperty('urn:simple:hasFather'), brother = E.objectProperty('urn:simple:hasBrother');
  const uncle = E.objectProperty('urn:simple:hasUncle'), relative = E.objectProperty('urn:simple:hasRelative');
  const biological = E.objectProperty('urn:simple:hasBiologicalFather');
  const state = new OWLAxioms();
  state.addPropertyChain([father, brother], uncle);
  state.addObjectPropertyInclusion(uncle, relative);
  state.addObjectPropertyInclusion(biological, father);
  const manager = new ObjectPropertyInclusionManager(state);
  for (const simple of [father, brother, biological]) {
    assert.equal(manager.isComplex(simple), false);
    assert.equal(manager.isComplex(E.inversePropertyOf(simple)), false);
  }
  for (const complex of [uncle, relative]) {
    assert.equal(manager.isComplex(complex), true);
    assert.equal(manager.isComplex(E.inversePropertyOf(complex)), true);
  }
  state.conceptInclusions.push([E.objectMinCardinality(2, father)]);
  assert.equal(manager.rewriteAxioms(null, state, 7), 7);
  state.conceptInclusions.push([E.objectMaxCardinality(2, uncle)]);
  assert.throws(() => manager.rewriteAxioms(null, state, 7), IllegalArgumentException);
});
test('structural property graph retains live sets, inverse edges and independent closures', () => {
  const r = E.objectProperty('urn:graph:r'), s = E.objectProperty('urn:graph:s'), t = E.objectProperty('urn:graph:t');
  const graph = new Graph(); graph.addEdge(r, s).addEdge(s, t);
  const copy = graph.clone(); copy.transitivelyClose();
  assert.deepEqual(graph.getSuccessorElements(r), [s]);
  assert.deepEqual(copy.getSuccessorElements(r), [s, t]);
  assert.deepEqual(graph.getInverse().getSuccessorElements(s), [r]);
  const live = graph.getSuccessors(r); live.clear(); assert.deepEqual(graph.getSuccessorElements(r), []);
  copy.removeElements([s]); assert.deepEqual(copy.getSuccessorElements(r), [t]);
});
test('property equivalence and explicit inverse maps preserve structural identities', async () => {
  const [extensionless, legacy] = await Promise.all([
    import('@flaboy/ontology-reasoner/src/structural/ObjectPropertyInclusionManager'),
    import('@flaboy/ontology-reasoner/src/structural/ObjectPropertyInclusionManager.js')
  ]);
  assert.equal(extensionless.ObjectPropertyInclusionManager, ObjectPropertyInclusionManager);
  assert.equal(legacy.ObjectPropertyInclusionManager, ObjectPropertyInclusionManager);
  const r = E.objectProperty('urn:map:r'), s = E.objectProperty('urn:map:s');
  const key = (p: E.ObjectPropertyExpression) => E.structuralKey(p);
  assert.equal(findEquivalentProperties([[r, s], [s, r]]).get(key(r))?.has(key(s)), true);
  const inverse = buildInversePropertiesMap([[r, E.inversePropertyOf(s)], [s, E.inversePropertyOf(r)]]);
  assert.equal(inverse.get(key(r))?.has(key(s)), true);
  assert.equal(inverse.get(key(s))?.has(key(r)), true);
  assert.equal(inverse.exprOf.get(key(r)), r);
});
test('complex inclusions require a superproperty at the native construction boundary', () => {
  const r = E.objectProperty('urn:chain:r');
  assert.equal(new ComplexObjectPropertyInclusion([r], r).superObjectProperty, r);
  assert.throws(() => Reflect.construct(ComplexObjectPropertyInclusion, [[r]]), /superproperty/);
});
test('one-way inverse subproperty inclusion is not an explicit inverse relation', () => {
  const r = E.objectProperty('urn:oneway:r'), s = E.objectProperty('urn:oneway:s');
  const inverse = buildInversePropertiesMap([[r, E.inversePropertyOf(s)]]);
  assert.equal(inverse.get(E.structuralKey(r))?.has(E.structuralKey(s)) ?? false, false);
});
