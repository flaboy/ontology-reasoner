import test from 'node:test';
import assert from 'node:assert/strict';
import {createVariable, createIndividual, createAnonymousIndividual, createConstant, X, Y} from '../../lib/model/Term.mjs';
import {THING, NOTHING, TOP_OBJECT_ROLE, XSD, EQUALITY, internAtomicConcept, internAtomicRole, internAtLeastConcept, internDatatypeRestriction, internAtomicNegationDataRange,internNodeIDsAscendingOrEqual} from '../../lib/model/DLPredicate.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {Prefixes} from '../../lib/Prefixes.mjs';

test('model factories preserve canonical identity, variable narrowing and literal lexical conversion', () => {
  assert.equal(createVariable('X'), X);
  assert.equal(X.getArgumentVariable(), X);
  assert.equal(createIndividual('urn:a').getArgumentVariable(), null);
  assert.equal(createConstant(42, XSD + 'integer'), createConstant('42', XSD + 'integer'));
  assert.equal(createAnonymousIndividual('a').isAnonymous(), true);
});
test('predicate factories preserve inverse, negation and facet identity', () => {
  const concept = internAtomicConcept('urn:A'), role = internAtomicRole('urn:r');
  assert.equal(concept.getNegation().getNegation(), concept);
  assert.equal(THING.getNegation(), NOTHING);
  assert.equal(TOP_OBJECT_ROLE.getInverse(), TOP_OBJECT_ROLE);
  assert.equal(role.getInverse().getInverse(), role);
  assert.equal(internAtLeastConcept(2, role, concept), internAtLeastConcept(2, role, concept));
  const restriction = internDatatypeRestriction(XSD + 'integer', [{facetIRI: XSD + 'minInclusive', lexicalValue: '1'}]);
  assert.equal(internAtomicNegationDataRange(restriction).getNegation(), restriction);
  assert.equal(internDatatypeRestriction(XSD + 'integer', null), internDatatypeRestriction(XSD + 'integer'));
});
test('atoms and clauses preserve interning, arity validation and DL safety', () => {
  const concept = internAtomicConcept('urn:model-test:A');
  const atom = createAtom(concept, X);
  assert.equal(atom, createAtom(concept, X));
  assert.equal(atom.getArgument(1), undefined);
  assert.throws(() => createAtom(EQUALITY, X), /arity mismatch/);
  const clause = createDLClause([atom], []);
  const safe = clause.getSafeVersion(THING);
  assert.equal(safe.bodyAtoms.length, 1);
  assert.equal(safe.bodyAtoms[0], createAtom(THING, X));
  assert.equal(safe.getSafeVersion(THING), safe);
  assert.equal(createDLClause([createAtom(concept, Y)], [atom]).isAtomicConceptInclusion(), false);
});
test('atom interning distinguishes delimiter-bearing variable names in different argument positions',()=>{
  const role=internAtomicRole('urn:model-test:delimiter-role'),left=createAtom(role,createVariable('a,Variable:b'),createVariable('c')),right=createAtom(role,createVariable('a'),createVariable('b,Variable:c'));
  assert.notEqual(left,right);assert.equal(left.getArgument(0),createVariable('a,Variable:b'));assert.equal(right.getArgument(1),createVariable('b,Variable:c'));
});
test('atom interning keeps object and data roles with the same IRI distinct',()=>{
 const objectRole=internAtomicRole('urn:model-test:shared-role',false),dataRole=internAtomicRole('urn:model-test:shared-role',true);
 const objectAtom=createAtom(objectRole,X,Y),dataAtom=createAtom(dataRole,X,Y);assert.notEqual(objectAtom,dataAtom);assert.equal(dataAtom.getDLPredicate(),dataRole);
});
test('ontology collects embedded signatures, explicit declarations and indexed data facts', () => {
  const concept = internAtomicConcept('urn:model-test:embedded'), declared = internAtomicConcept('urn:model-test:declared');
  const role = internAtomicRole('urn:model-test:r'), dataRole = internAtomicRole('urn:model-test:age', true);
  const individual = createIndividual('urn:model-test:a'), value = createConstant(42, XSD + 'integer');
  const clause = createDLClause([createAtom(internAtLeastConcept(1, role, concept), X)], []);
  const ontology = new DLOntology({dlClauses: [clause, clause], atomicConcepts: new Set([declared]),
    positiveFacts: [createAtom(dataRole, individual, value)], hasDatatypes: true});
  assert.equal(ontology.dlClauses.length, 1);
  assert.equal(ontology.containsAtomicConcept(concept), true);
  assert.equal(ontology.containsAtomicConcept(declared), true);
  assert.equal(ontology.containsObjectRole(role), true);
  assert.equal(ontology.dataPropertyAssertions.get(dataRole)?.get(individual)?.has(value), true);
  const prefixes = new Prefixes(); prefixes.declarePrefix('test:', 'urn:model-test:');
  assert.match(ontology.toString(prefixes), /test: = <urn:model-test:>/);
  assert.equal(prefixes.expandAbbreviatedIRI(prefixes.abbreviateIRI(concept.iri)), concept.iri);
});

test('Node ordering predicates retain the HermiT structural name and argument arity',()=>{
 const predicate=internNodeIDsAscendingOrEqual(3),z=createVariable('Z');assert.equal(predicate.getArity(),3);assert.equal(predicate.toString(),'NodeIDsAscendingOrEqual');const atom=createAtom(predicate,X,Y,z);assert.equal(atom.getArity(),3);assert.deepEqual(atom.arguments,[X,Y,z]);
});
