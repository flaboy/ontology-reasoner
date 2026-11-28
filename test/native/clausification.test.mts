import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createVariable, X, Y} from '../../lib/model/Term.mjs';
import {OWLAxioms} from '../../lib/structural/OWLAxioms.mjs';
import {OWLClausification, DataRangeConverter, UnsupportedDatatypeException, NormalizedAxiomClausifier, FactClausifier, getRoleAtom, getLiteralConcept, getIndividual, createDLOntology} from '../../lib/structural/OWLClausification.mjs';
import {GROUP, groupOf} from '../../lib/datatypes/datatype-groups.mjs';
import {SWRLVariable, classAtom} from '../../lib/structural/RuleNormalizer.mjs';

test('clausification helpers preserve inverse argument order and literal concept identity', async () => {
  const [extensionless, legacy] = await Promise.all([
    import('@flaboy/ontology-reasoner/src/structural/OWLClausification'),
    import('@flaboy/ontology-reasoner/src/structural/OWLClausification.js')
  ]);
  assert.equal(extensionless.OWLClausification, OWLClausification);
  assert.equal(legacy.createDLOntology, createDLOntology);
  const r = E.objectProperty('urn:cl:r'), a = E.owlClass('urn:cl:A');
  assert.equal(getRoleAtom(E.inversePropertyOf(r), X, Y), createAtom(P.internAtomicRole(r.iri), Y, X));
  assert.equal(getLiteralConcept(E.objectComplementOf(a)), P.internAtomicConcept(a.iri).getNegation());
  assert.equal(getIndividual(E.anonymousIndividual('blank')).isAnonymous(), true);
});
test('datatype conversion retains typed literals, definitions, facets and explicit unsupported handling', () => {
  const warnings: string[] = [], unknown = new Set<P.DatatypeRestriction>();
  const converter = new DataRangeConverter({definedDatatypeIRIs: new Set(['urn:cl:defined']), allUnknownDatatypeRestrictions: unknown, warningMonitor: message => warnings.push(message), ignoreUnsupportedDatatypes: true});
  assert.equal(converter.convertDataRange(E.datatype('urn:cl:defined')), P.internInternalDatatype('urn:cl:defined'));
  const range = converter.convertDataRange(E.datatypeRestriction(E.datatype(E.XSD_NS + 'integer'), [{facet: E.XSD_NS + 'minInclusive', value: E.literal(2, E.XSD_NS + 'integer')}]));
  assert.equal(range.kind, P.PREDICATE_KIND.DATATYPE_RESTRICTION);
  assert.throws(()=>converter.convertDataRange(E.datatypeRestriction(E.datatype(E.XSD_NS+'integer'),[{facet:E.XSD_NS+'minInclusive',value:E.literal('2')}])), /requires an integer, decimal or rational/);
  assert.equal(converter.convertDataRange(E.literal('text')).lexicalValue, 'text');
  assert.equal(converter.convertLiteral(E.literal('bonjour', null, 'fr')).lexicalValue, 'bonjour@fr');
  converter.convertDataRange(E.datatype('urn:cl:unknown'));
  assert.equal(unknown.has(P.internDatatypeRestriction('urn:cl:unknown', [])), true); assert.equal(warnings.length, 1);
  assert.throws(() => new DataRangeConverter().convertDataRange(E.datatype('urn:cl:unknown')), UnsupportedDatatypeException);
});
test('normalized concept clauses preserve head/body polarity and reset their work state', () => {
  const facts = new Set<ReturnType<typeof createAtom>>(), clausifier = new NormalizedAxiomClausifier(new DataRangeConverter(), facts);
  const a = E.owlClass('urn:cl:A'), b = E.owlClass('urn:cl:B');
  clausifier.visit(E.objectComplementOf(a)); clausifier.visit(b);
  const clause = clausifier.getDLClause();
  assert.deepEqual(clause.bodyAtoms, [createAtom(P.internAtomicConcept(a.iri), X)]);
  assert.deepEqual(clause.headAtoms, [createAtom(P.internAtomicConcept(b.iri), X)]);
  const empty = clausifier.getDLClause(); assert.equal(empty.headAtoms.length + empty.bodyAtoms.length, 0);
  assert.equal(empty.getSafeVersion(P.RDFS_LITERAL).bodyAtoms[0]?.dlPredicate, P.RDFS_LITERAL);
});
test('typed front end consumes imported ontology documents and concrete axiom inputs', () => {
  const a = E.owlClass('urn:cl:A'), b = E.owlClass('urn:cl:B'), individual = E.namedIndividual('urn:cl:a');
  const result = new OWLClausification().preprocessAndClausify([
    {getAxioms: () => [E.subclassOf(a, b)]},
    {getAxioms: () => [E.classAssertion(a, individual)]}
  ], {ontologyIRI: 'urn:cl:imports'});
  assert.equal(result.dlOntology.ontologyIRI, 'urn:cl:imports');
  assert.equal(result.dlOntology.dlClauses.length, 1); assert.equal(result.dlOntology.positiveFacts.length, 1);
  assert.equal(createDLOntology([E.subclassOf(a, b)]).dlClauses.length, 1);
});
test('fact clausifier keeps signed role facts and data constants separate', () => {
  const positive = new Set<ReturnType<typeof createAtom>>(), negative = new Set<ReturnType<typeof createAtom>>();
  const clausifier = new FactClausifier(new DataRangeConverter(), positive, negative);
  const a = E.namedIndividual('urn:cl:a'), b = E.anonymousIndividual('b'), r = E.objectProperty('urn:cl:r'), dp = E.dataProperty('urn:cl:dp');
  clausifier.visit(E.objectPropertyAssertion(E.inversePropertyOf(r), a, b));
  clausifier.visit(E.negativeObjectPropertyAssertion(r, a, E.namedIndividual('urn:cl:c')));
  clausifier.visit(E.dataPropertyAssertion(dp, a, E.literal(3)));
  assert.equal(positive.has(getRoleAtom(r, getIndividual(b), getIndividual(a))), true);
  assert.equal(positive.size, 2); assert.equal(negative.size, 1);
});
test('complete typed normalization-to-clause path preserves SWRL named-variable guards', () => {
  const a = E.owlClass('urn:cl:A'), b = E.owlClass('urn:cl:B'), x = new SWRLVariable('x');
  const result = new OWLClausification().preprocessAndClausify([{body: [classAtom(a, x)], head: [classAtom(b, x)]}]);
  assert.equal(result.axioms instanceof OWLAxioms, true);
  assert.equal(result.dlOntology.dlClauses[0]?.bodyAtoms.some(atom => atom.dlPredicate === P.INTERNAL_NAMED), true);
  assert.equal(result.dlOntology.dlClauses[0]?.headAtoms[0]?.getArgument(0), createVariable('x'));
});
test('datatype group classification is shared by converter and concrete-domain code', () => {
  assert.equal(groupOf(E.XSD_NS + 'integer'), GROUP.NUMERIC); assert.equal(groupOf(E.XSD_NS + 'string'), GROUP.STRING);
  assert.equal(groupOf(E.XSD_NS + 'dateTime'), GROUP.DATETIME); assert.equal(groupOf(E.XSD_NS + 'base64Binary'), GROUP.BINARY);
  assert.equal(groupOf('internal:anonymous-constants'), GROUP.ANONYMOUS_CONSTANTS);
  assert.equal(groupOf(null), GROUP.OTHER); assert.equal(groupOf(undefined), GROUP.OTHER);
});
test('datatype restrictions reject missing facet IRIs before entering the predicate model', () => {
  const converter = new DataRangeConverter();
  assert.throws(() => converter.convertDataRange(E.datatypeRestriction(E.datatype(E.XSD_NS + 'integer'), [{facet: null, value: E.literal(1)}])), /facet IRI/);
});
