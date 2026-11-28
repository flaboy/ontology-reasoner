import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {OWLAxioms} from '../../lib/structural/OWLAxioms.mjs';
import {OWLNormalization} from '../../lib/structural/OWLNormalization.mjs';
import {ObjectPropertyInclusionManager} from '../../lib/structural/ObjectPropertyInclusionManager.mjs';
import {SWRLVariable, classAtom} from '../../lib/structural/RuleNormalizer.mjs';

test('typed normalizer preserves named definitions, reuse and defining inclusions', () => {
  const state = new OWLAxioms(), normalization = new OWLNormalization(state, 7);
  const expression = E.objectSomeValuesFrom(E.objectProperty('urn:normal:r'), E.owlClass('urn:normal:A'));
  const first = normalization.getClassFor(expression), second = normalization.getClassFor(expression);
  assert.equal(first.definition.iri, 'internal:def#a7'); assert.equal(first.alreadyExists, false);
  assert.equal(second.definition, first.definition); assert.equal(second.alreadyExists, true);
  if (!first.alreadyExists) assert.equal(first.definingInclusion.length, 2);
});
test('fresh datatype and negative nominal definitions retain HermiT namespaces and independent counters', () => {
  const normalization = new OWLNormalization(new OWLAxioms(), 7);
  const dataRange = E.dataIntersectionOf([E.datatype(E.XSD_NS + 'nonNegativeInteger'), E.datatype(E.XSD_NS + 'nonPositiveInteger')]);
  const first = normalization.getDefinitionForDataRange(dataRange), same = normalization.getDefinitionForDataRange(dataRange);
  assert.equal(first.definition.iri, 'internal:defdata#a0');
  assert.equal(same.definition, first.definition); assert.equal(same.alreadyExists, true);
  const nominal = E.objectOneOf([E.namedIndividual('urn:normal:individual')]);
  const negative = normalization.getDefinitionForNegativeNominal(nominal);
  assert.equal(negative.definition.iri, 'internal:nnq#b0');
  assert.equal(normalization.getDefinitionForNegativeNominal(nominal).definition, negative.definition);
});
test('typed normalizer consumes class and data worklists without mixing their signatures', () => {
  const state = new OWLAxioms(), normalizer = new OWLNormalization(state);
  const a = E.owlClass('urn:normal:A'), b = E.owlClass('urn:normal:B'), datatype = E.datatype('urn:normal:integer');
  normalizer.processAxioms([
    {axiomType: E.AxiomType.DECLARATION, entity: a},
    E.subclassOf(a, b),
    {axiomType: E.AxiomType.DATATYPE_DEFINITION, datatype, dataRange: E.datatype(E.XSD_NS + 'integer')}
  ]);
  assert.deepEqual(state.classes, new Set([a]));
  assert.equal(state.conceptInclusions.length, 1); assert.equal(state.dataRangeInclusions.length, 2);
  assert.equal(state.definedDatatypesIRIs.has(datatype.iri), true);
});
test('typed ontology entry normalizes SWRL rules through the actual context', () => {
  const state = new OWLAxioms(), normalizer = new OWLNormalization(state), x = new SWRLVariable('x');
  normalizer.processOntology({getAxioms: () => [{body: [classAtom(E.owlClass('urn:normal:A'), x)], head: [classAtom(E.owlClass('urn:normal:B'), x)]}]});
  assert.equal(state.rules.length, 1); assert.equal(state.rules[0]?.head.length, 1);
});
test('normalizer deep exports preserve Set input, signatures and parser property/literal aliases', async () => {
  const exported = await import('@flaboy/ontology-reasoner/src/structural/OWLNormalization.js');
  assert.equal(exported.OWLNormalization, OWLNormalization);
  const state = new OWLAxioms(), normalizer = new OWLNormalization(state);
  const r = E.objectProperty('urn:normal:r'), s = E.objectProperty('urn:normal:s');
  const dp = E.dataProperty('urn:normal:dp'), a = E.namedIndividual('urn:normal:a');
  normalizer.processOntology({
    getAxioms: () => new Set([
      {axiomType: E.AxiomType.INVERSE_OBJECT_PROPERTIES, property1: r, property2: s},
      {axiomType: E.AxiomType.DATA_PROPERTY_ASSERTION, property: dp, subject: a, literal: 'value'}
    ]),
    getClassesInSignature: () => new Set([E.owlClass('urn:normal:A')]),
    getObjectPropertiesInSignature: () => new Set([r]),
    getDataPropertiesInSignature: () => new Set([dp]),
    getIndividualsInSignature: () => new Set([a])
  });
  assert.equal(state.classes.size, 1); assert.equal(state.namedIndividuals.has(a), true);
  assert.equal(state.simpleObjectPropertyInclusions.length, 2);
  assert.deepEqual(state.simpleObjectPropertyInclusions[0], [r, E.inversePropertyOf(s)]);
  assert.deepEqual(state.facts, [E.dataPropertyAssertion(dp, a, E.literal('value'))]);
  assert.equal(exported.ontologyIRIOf({getOntologyID: () => ({ontologyIRI: 'urn:normal:ontology'})}), 'urn:normal:ontology');
  assert.equal(exported.ontologyIRIOf({id: {ontologyIRI: null}}), null);
});
test('normalization retains explicit inverse declarations including inverse expressions', () => {
  const state = new OWLAxioms(), normalizer = new OWLNormalization(state);
  const r = E.objectProperty('urn:explicit:r'), inverseS = E.inversePropertyOf(E.objectProperty('urn:explicit:s'));
  normalizer.processAxioms([{axiomType: E.AxiomType.INVERSE_OBJECT_PROPERTIES, firstProperty: r, secondProperty: inverseS}]);
  assert.equal(state.explicitInverses.get(r)?.has(inverseS), true);
  assert.equal(state.explicitInverses.get(inverseS)?.has(r), true);
  const manager = new ObjectPropertyInclusionManager(state);
  assert.equal(manager.inversePropertiesMap.get(E.structuralKey(r))?.has(E.structuralKey(inverseS)), true);
});
