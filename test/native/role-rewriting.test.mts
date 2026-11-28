import {createFiniteQueryOntology} from '../../lib/datalog/FiniteQueryOntology.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {OWLAxioms} from '../../lib/structural/OWLAxioms.mjs';
import {ObjectPropertyInclusionManager} from '../../lib/structural/ObjectPropertyInclusionManager.mjs';
import {OWLClausification} from '../../lib/structural/OWLClausification.mjs';

test('HermiT universal rewriting reuses replacements and emits state/transition/final inclusions', () => {
  const state = new OWLAxioms(), r = E.objectProperty('urn:rewrite:r'), a = E.owlClass('urn:rewrite:A'), b = E.owlClass('urn:rewrite:B');
  state.makeTransitive(r); const all = E.objectAllValuesFrom(r, b);
  state.conceptInclusions.push([E.objectComplementOf(a), all], [all]);
  const manager = new ObjectPropertyInclusionManager(state), next = manager.rewriteAxioms(null, state, 7);
  assert(next > 7);
  assert.equal(state.conceptInclusions[0]?.[1], E.owlClass('internal:all#a7'));
  assert.equal(state.conceptInclusions[1]?.[0], E.owlClass('internal:all#a7'));
  assert(state.conceptInclusions.slice(2).some(inclusion => inclusion.includes(b)));
  assert(state.conceptInclusions.slice(2).some(inclusion => inclusion.some(expression => expression.type === E.ClassExpressionType.OBJECT_ALL_VALUES_FROM)));
});
test('HermiT universal rewriting preserves negative polarity and does not replace a top filler', () => {
  const state = new OWLAxioms(), r = E.objectProperty('urn:rewrite:r'), b = E.owlClass('urn:rewrite:B'); state.makeTransitive(r);
  const negative = E.objectAllValuesFrom(r, E.objectComplementOf(b)), top = E.objectAllValuesFrom(r, E.owlThing());
  state.conceptInclusions.push([negative], [top]);
  new ObjectPropertyInclusionManager(state).rewriteAxioms(null, state, 3);
  assert.equal(state.conceptInclusions[0]?.[0], E.objectComplementOf(E.owlClass('internal:all#a3')));
  assert.equal(state.conceptInclusions[1]?.[0], top);
});
test('complex negative role assertions become nominal and definition facts, including delta-only input', () => {
  const permanent = new OWLAxioms(), r = E.objectProperty('urn:rewrite:r'), s = E.objectProperty('urn:rewrite:s'); permanent.makeTransitive(r);
  const manager = new ObjectPropertyInclusionManager(permanent), delta = new OWLAxioms();
  const a = E.namedIndividual('urn:rewrite:a'), b = E.namedIndividual('urn:rewrite:b');
  delta.facts.push(E.negativeObjectPropertyAssertion(r, a, b), E.negativeObjectPropertyAssertion(s, a, b));
  assert.equal(manager.rewriteNegativeObjectPropertyAssertions(null, delta, 5), 6);
  assert.equal(delta.facts.filter(fact => fact.axiomType === E.AxiomType.NEGATIVE_OBJECT_PROPERTY_ASSERTION).length, 1);
  assert(delta.facts.some(fact => fact.axiomType === E.AxiomType.CLASS_ASSERTION && fact.classExpression === E.owlClass('internal:def#a5')));
  assert(delta.facts.some(fact => fact.axiomType === E.AxiomType.CLASS_ASSERTION && fact.classExpression === E.owlClass('internal:nom#urn:rewrite:b')));
  assert.equal(delta.conceptInclusions.length, 1);
  assert(manager.rewriteAxioms(null, delta, 6) > 6);
});
test('production clausification unfolds complex roles without emitting materialized chain clauses', () => {
  const r = E.objectProperty('urn:rewrite:r'), a = E.owlClass('urn:rewrite:A');
  const result = new OWLClausification().preprocessAndClausify([
    {axiomType: E.AxiomType.TRANSITIVE_OBJECT_PROPERTY, property: r},
    E.subclassOf(a, E.objectAllValuesFrom(r, E.objectComplementOf(a)))
  ]);
  assert(result.axioms.conceptInclusions.some(inclusion => inclusion.some(expression => expression.type === E.ClassExpressionType.OWL_CLASS && expression.iri.startsWith('internal:all#'))));
  assert.equal(result.dlOntology.dlClauses.some(clause => clause.bodyAtoms.length >= 2 && clause.bodyAtoms.every(atom => atom.dlPredicate instanceof P.AtomicRole) && clause.headAtoms.some(atom => atom.dlPredicate instanceof P.AtomicRole)), false);
});
test('finite query rule program is separate from the automaton reasoning ontology', () => {
  const r = E.objectProperty('urn:query-program:r');
  const result = new OWLClausification().preprocessAndClausify([{axiomType: E.AxiomType.TRANSITIVE_OBJECT_PROPERTY, property: r}]);
  assert.equal(result.dlOntology.dlClauses.length, 0);
  assert.equal(result.dlOntology.queryDLClauses.length, 1);
  const queryOntology = createFiniteQueryOntology(result.dlOntology);
  assert.equal(queryOntology.dlClauses.length, 1);
  assert.equal(result.dlOntology.dlClauses.length, 0);
});
