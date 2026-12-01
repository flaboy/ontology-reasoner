import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';

test('OWL entity and expression factories retain canonical identity and normalization', async () => {
  const publicModule = await import('@flaboy/ontology-reasoner/src/owl/OWLExpressions');
  const legacyPath = await import('@flaboy/ontology-reasoner/src/owl/OWLExpressions.js');
  assert.equal(publicModule.owlClass, E.owlClass);
  assert.equal(legacyPath.owlClass, E.owlClass);
  const a = E.owlClass('urn:owl-test:A'), b = E.owlClass('urn:owl-test:B');
  const role = E.objectProperty('urn:owl-test:r');
  assert.equal(E.owlClass('urn:owl-test:A'), a);
  assert.equal(E.objectIntersectionOf([b, a, a]), E.objectIntersectionOf([a, b]));
  assert.equal(E.objectIntersectionOf([]), E.owlThing());
  assert.equal(E.objectUnionOf([]), E.owlNothing());
  assert.equal(E.objectInverseOf(E.objectInverseOf(role)), role);
  assert.equal(E.namedPropertyOf(E.objectInverseOf(role)), role);
  assert.equal(E.cardinalityFiller(E.objectMinCardinality(1, role), false), E.owlThing());
  assert.equal(E.objectSomeValuesFrom(role, a), E.objectSomeValuesFrom(role, a));
});
test('OWL literals, data ranges and facets retain their effective datatypes and language values', () => {
  const integer = E.datatype(E.XSD_NS + 'integer'), p = E.dataProperty('urn:owl-test:age');
  assert.equal(E.literal(42, integer), E.literal('42', integer));
  assert.equal(E.literal('hello@en', E.IRI_RDF_PLAIN_LITERAL), E.literal('hello', null, 'en'));
  assert.equal(E.literal('hello@', E.IRI_RDF_PLAIN_LITERAL), E.literal('hello'));
  assert.equal(E.literal('hello').getDatatypeIRI(), E.IRI_XSD_STRING);
  assert.equal(E.cardinalityFiller(E.dataMinCardinality(1, p), true), E.topDatatype());
  const range = E.datatypeRestriction(integer, [{facet: E.XSD_NS + 'minInclusive', value: E.literal(1, integer)}]);
  assert.equal(range.getFacetRestrictions()[0]?.value.lexicalValue, '1');
  assert.equal(E.dataOneOf([E.literal(2), E.literal(1), E.literal(1)]), E.dataOneOf([E.literal(1), E.literal(2)]));
});
test('OWL compatibility entry points preserve external IRI and expression field conventions', () => {
  assert.equal(E.iriString({getIRI: () => ({_iri: 'urn:external:iri'})}), 'urn:external:iri');
  const a = E.owlClass('urn:owl-test:A'), b = E.owlClass('urn:owl-test:B');
  assert.equal(E.structuralKey({type: S.ObjectIntersectionOf, classExpressions: [b, a]}), E.structuralKey(E.objectIntersectionOf([a, b])));
  assert.equal(E.exprType({entityType: S.Class}), S.OWLClass);
  const externalProperty = {entityType: S.ObjectProperty, iri: {_iri: 'urn:external:r'}, getShortForm: () => 'r'};
  const inverse = E.inversePropertyOf(externalProperty);
  assert.equal(E.namedPropertyOf(inverse), externalProperty);
  assert.equal(E.inversePropertyOf(inverse), externalProperty);
  assert.equal(E.structuralKey({type: 'ExternalUnknown', toString: () => 'external'}), '?ExternalUnknown:external');
});
test('OWL axiom factory retains concrete fields, defensive array copies and assertion literals', () => {
  const a = E.owlClass('urn:owl-test:A'), b = E.owlClass('urn:owl-test:B');
  const classes = [a, b], axiom = E.equivalentClasses(classes); classes.pop();
  assert.equal(axiom.axiomType, S.EquivalentClasses); assert.equal(axiom.classExpressions.length, 2);
  const individual = E.namedIndividual('urn:owl-test:a'), value = E.literal(1);
  assert.equal(E.assertionLiteral(E.dataPropertyAssertion(E.dataProperty('urn:owl-test:age'), individual, value)), value);
  assert.equal(E.subclassOf(a, b).superClass, b);
});
test('Annotation properties have their own interned native entity type',()=>{
 const annotation=E.annotationProperty('urn:owl-test:note');assert(annotation instanceof E.OWLAnnotationProperty);assert.equal(annotation,E.annotationProperty('urn:owl-test:note'));assert.equal(annotation.getEntityType(),S.AnnotationProperty);assert(annotation.isOWLAnnotationProperty());assert.notEqual(annotation,E.objectProperty('urn:owl-test:note'));assert.equal(annotation.isOWLClass(),false);
});
