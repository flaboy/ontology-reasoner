import {DLOntology} from '../model/DLOntology.mjs';

/**
 * Finite Horn query materialization retains the RBox program over existing
 * ground terms. The main reasoning ontology keeps automaton-expanded clauses.
 */
export function createFiniteQueryOntology(ontology: DLOntology): DLOntology {
  if (!ontology.queryDLClauses?.length) return ontology;
  return new DLOntology({
    ontologyIRI: ontology.ontologyIRI,
    dlClauses: [...ontology.dlClauses, ...ontology.queryDLClauses],
    positiveFacts: ontology.positiveFacts,
    negativeFacts: ontology.negativeFacts,
    atomicConcepts: ontology.allAtomicConcepts,
    atomicObjectRoles: ontology.allAtomicObjectRoles,
    atomicDataRoles: ontology.allAtomicDataRoles,
    complexObjectRoles: ontology.complexObjectRoles,
    individuals: ontology.allIndividuals,
    allUnknownDatatypeRestrictions: ontology.allUnknownDatatypeRestrictions,
    definedDatatypesIRIs: ontology.definedDatatypesIRIs,
    hasInverseRoles: ontology.hasInverseRoles,
    hasAtMostRestrictions: ontology.hasAtMostRestrictions,
    hasNominals: ontology.hasNominals,
    hasDatatypes: ontology.hasDatatypes,
    hasUnknownDatatypeRestrictions: ontology.hasUnknownDatatypeRestrictions
  });
}
