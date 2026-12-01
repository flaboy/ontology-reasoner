import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {OWLAxioms} from '../../lib/structural/OWLAxioms.mjs';
import {RuleNormalizer, Rule2FactConverter, SWRLVariable, classAtom, objectPropertyAtom, dataPropertyAtom, isVariable, variableName} from '../../lib/structural/RuleNormalizer.mjs';
import type {RuleNormalizationContext} from '../../lib/structural/RuleNormalizer.mjs';

function context(axioms: OWLAxioms): RuleNormalizationContext {
  return {
    axioms,
    negative: E.objectComplementOf,
    negativeDataRange: E.dataComplementOf,
    getDefinitionFor: () => { throw new Error('unexpected class definition'); },
    getClassFor: () => { throw new Error('unexpected class definition'); },
    getDefinitionForDataRange: () => { throw new Error('unexpected data definition'); }
  };
}
test('SWRL variable identity retains local, tagged and parser IRI recognition', () => {
  const local = new SWRLVariable('?x'); assert.equal(variableName(local), 'x'); assert.equal(isVariable(local), true);
  assert.equal(isVariable({type: 'SWRLVariable', name: 'y'}), true);
  assert.equal(variableName({iri: 'urn:variable:z'}), 'urn:variable:z');
  assert.equal(isVariable(E.namedIndividual('urn:variable:z')), false);
  assert.equal(isVariable(E.literal('z')), false);
  assert.equal(isVariable({name: 'x', toString: () => '?x'}), false);
});
test('typed SWRL normalization preserves head splitting and named class atoms', () => {
  const axioms = new OWLAxioms(), x = new SWRLVariable('x');
  const a = E.owlClass('urn:rules:A'), b = E.owlClass('urn:rules:B'), c = E.owlClass('urn:rules:C');
  new RuleNormalizer(context(axioms), [], []).normalize({body: [classAtom(a, x)], head: [classAtom(b, x), classAtom(c, x)]});
  assert.equal(axioms.rules.length, 2);
  assert.equal(axioms.rules[0]?.body[0]?.type, 'ClassAtom');
  assert.equal(axioms.rules[0]?.head[0]?.type, 'ClassAtom');
});
test('empty-body SWRL facts preserve inverse roles and data assertions', () => {
  const axioms = new OWLAxioms(), converter = new Rule2FactConverter(context(axioms), []);
  const a = E.namedIndividual('urn:rules:a'), b = E.namedIndividual('urn:rules:b');
  const role = E.objectProperty('urn:rules:r');
  converter.convert(objectPropertyAtom(E.objectInverseOf(role), a, b));
  converter.convert(dataPropertyAtom(E.dataProperty('urn:rules:p'), a, E.literal(1)));
  assert.equal(axioms.facts[0]?.axiomType, S.ObjectPropertyAssertion);
  assert.equal(axioms.facts[1]?.axiomType, S.DataPropertyAssertion);
  const first = axioms.facts[0];
  if (first?.axiomType === S.ObjectPropertyAssertion) { assert.equal(first.subject, b); assert.equal(first.object, a); }
});
