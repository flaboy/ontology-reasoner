import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import * as M from '../../lib/structural/ExpressionManager.mjs';
import {SWRLVariable} from '../../lib/owl/SWRLModel.mjs';
import {OWLAxioms, ComplexObjectPropertyInclusion, DisjunctiveRule} from '../../lib/structural/OWLAxioms.mjs';
import {OWLAxiomsExpressivity} from '../../lib/structural/OWLAxiomsExpressivity.mjs';

test('expression transformations retain class/data separation and cardinality/complement behavior', () => {
  const a = E.owlClass('urn:normalize:A'), b = E.owlClass('urn:normalize:B'), role = E.objectProperty('urn:normalize:r');
  assert.equal(M.getComplementNNF(E.owlThing()), E.owlNothing());
  assert.equal(M.getSimplified(E.objectIntersectionOf([E.owlThing(), a])), a);
  assert.equal(E.structuralKey(M.getComplementNNF(E.objectIntersectionOf([a, b]))), E.structuralKey(E.objectUnionOf([E.objectComplementOf(a), E.objectComplementOf(b)])));
  assert.equal(M.getSimplified(E.objectMinCardinality(1, role, a)), E.objectSomeValuesFrom(role, a));
  const integer = E.datatype(E.XSD_NS + 'integer');
  assert.equal(M.getDataRangeNNF(E.dataComplementOf(E.dataComplementOf(integer))), integer);
  assert.equal(M.getDataRangeSimplified(E.dataIntersectionOf([E.topDatatype(), integer])), integer);
  assert.equal(M.getNNF(null), null); assert.equal(M.getDataRangeNNF(undefined), undefined);
  const foreignThing = {entityType: S.Class, iri: {_iri: E.IRI_THING}};
  const foreignComplement: unknown = Reflect.apply(M.getComplementNNF, undefined, [foreignThing]);
  assert.equal(foreignComplement, E.owlNothing());
});
test('normalized axiom collections retain copies, property tuples and transitivity', () => {
  const state = new OWLAxioms(), a = E.owlClass('urn:normalize:A'), role = E.objectProperty('urn:normalize:r');
  const disjunction = [a]; state.addConceptInclusion(disjunction); disjunction.pop();
  assert.equal(state.conceptInclusions[0]?.[0], a);
  state.addObjectPropertyInclusion(E.bottomObjectProperty(), role);
  assert.equal(state.simpleObjectPropertyInclusions.length, 0);
  state.addPropertyChain([role, role], role).makeTransitive(role);
  assert.equal(state.complexObjectPropertyInclusions.length, 2);
  assert.deepEqual(new ComplexObjectPropertyInclusion(role).subObjectProperties, [role, role]);
  const variable = new SWRLVariable('x');
  const atom = {type: 'ClassAtom' as const, classExpression: a, arg: variable};
  const body = [atom], rule = new DisjunctiveRule(body, [atom]); body.pop();
  state.addRule(rule); assert.equal(rule.body.length, 1);
});
test('expressivity scans normalized facts, inverse roles and concrete-domain restrictions', () => {
  const state = new OWLAxioms(), a = E.owlClass('urn:normalize:A'), role = E.objectProperty('urn:normalize:r');
  state.addConceptInclusion([E.objectMaxCardinality(1, E.objectInverseOf(role), a)]);
  state.addFact(E.classAssertion(E.objectOneOf([E.namedIndividual('urn:normalize:a')]), E.namedIndividual('urn:normalize:b')));
  state.addDataProperty(E.dataProperty('urn:normalize:age'));
  const flags = new OWLAxiomsExpressivity(state);
  assert.equal(flags.hasAtMostRestrictions, true); assert.equal(flags.hasInverseRoles, true);
  assert.equal(flags.hasNominals, true); assert.equal(flags.hasDatatypes, true);
});

test('built-in properties receive axioms only when used and respect skip options', async () => {
  const {BuiltInPropertyManager} = await import('../../lib/structural/BuiltInPropertyManager.mjs');
  const manager = new BuiltInPropertyManager(), empty = new OWLAxioms();
  assert.equal(manager.axiomatizeBuiltInPropertiesAsNeeded(empty).usesTopObjectProperty, false);
  assert.equal(empty.size(), 0);
  const state = new OWLAxioms(); state.addConceptInclusion([E.objectHasSelf(E.topObjectProperty())]);
  assert.equal(manager.axiomatizeBuiltInPropertiesAsNeeded(state).usesTopObjectProperty, true);
  assert.equal(state.complexObjectPropertyInclusions.length, 1);
  assert.equal(state.simpleObjectPropertyInclusions.length, 1);
  assert.equal(state.conceptInclusions.length, 2);
  const skipped = new OWLAxioms(); skipped.addConceptInclusion([E.objectHasSelf(E.topObjectProperty())]);
  manager.axiomatizeBuiltInPropertiesAsNeeded(skipped, {skipTopObjectProperty: true});
  assert.equal(skipped.complexObjectPropertyInclusions.length, 0);
});
