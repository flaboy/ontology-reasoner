import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createIndividual} from '../../lib/model/Term.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {OWLAxioms} from '../../lib/structural/OWLAxioms.mjs';
import {ObjectPropertyInclusionManager} from '../../lib/structural/ObjectPropertyInclusionManager.mjs';
import {isObjectRoleRelationshipEntailed} from '../../lib/reasoner/ObjectRoleQueries.mjs';
import type {ObjectRoleQueryContext} from '../../lib/reasoner/ObjectRoleQueries.mjs';

test('complex role query builds a negative OWL assertion and clears delta state even on failure', () => {
  const state = new OWLAxioms(), r = E.objectProperty('urn:query:r'), a = E.namedIndividual('urn:query:a'), b = E.namedIndividual('urn:query:b'); state.makeTransitive(r);
  let cleared = 0;
  const context: ObjectRoleQueryContext = {dlOntology: new DLOntology({}), objectPropertyInclusionManager: new ObjectPropertyInclusionManager(state), isConsistent: () => true,
    getTableau: (...axioms) => {
      assert.equal(axioms.length, 1); const axiom = axioms[0]; assert(axiom && 'axiomType' in axiom); assert.equal(axiom.axiomType, E.AxiomType.NEGATIVE_OBJECT_PROPERTY_ASSERTION);
      return {isSatisfiable: options => { assert.equal(options.perTestNegativeFactsNoDependency, undefined); throw new Error('query failure'); }, clearAdditionalDLOntology: () => { cleared++; }};
    }};
  assert.throws(() => isObjectRoleRelationshipEntailed(context, a, r, b), /query failure/); assert.equal(cleared, 1);
});
test('simple inverse role query swaps the endpoints exactly once', () => {
  const r = E.objectProperty('urn:query:r'), a = E.namedIndividual('urn:query:a'), b = E.namedIndividual('urn:query:b');
  const context: ObjectRoleQueryContext = {dlOntology: new DLOntology({}), objectPropertyInclusionManager: new ObjectPropertyInclusionManager(new OWLAxioms()), isConsistent: () => true,
    getTableau: (...axioms) => {
      assert.equal(axioms.length, 0);
      return {isSatisfiable: options => { assert.deepEqual(options.perTestNegativeFactsNoDependency, [createAtom(P.internAtomicRole(r.iri), createIndividual(b.iri), createIndividual(a.iri))]); return false; }, clearAdditionalDLOntology: () => {}};
    }};
  assert.equal(isObjectRoleRelationshipEntailed(context, a, E.inversePropertyOf(r), b), true);
});
test('top object property and its inverse entail every named relationship', () => {
  const context: ObjectRoleQueryContext = {dlOntology: new DLOntology({}), objectPropertyInclusionManager: new ObjectPropertyInclusionManager(new OWLAxioms()), isConsistent: () => true,
    getTableau: () => { throw new Error('top needs no countermodel'); }};
  const top = E.objectProperty(E.IRI_TOP_OBJECT_PROPERTY), a = E.namedIndividual('urn:query:a'), b = E.namedIndividual('urn:query:b');
  assert.equal(isObjectRoleRelationshipEntailed(context, a, top, b), true);
  assert.equal(isObjectRoleRelationshipEntailed(context, a, E.inversePropertyOf(top), b), true);
});
