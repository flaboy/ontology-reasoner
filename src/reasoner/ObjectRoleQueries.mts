import * as E from '../owl/OWLExpressions.mjs';
import type {Individual as OWLIndividual, OWLNamedIndividual, ObjectPropertyExpression} from '../owl/OWLExpressions.mjs';
import type {InputAxiom} from '../structural/normalization-model.mjs';
import type {DLOntology} from '../model/DLOntology.mjs';
import type {Atom} from '../model/Atom.mjs';
import type {Individual} from '../model/Term.mjs';
import type {ObjectPropertyInclusionManager} from '../structural/ObjectPropertyInclusionManager.mjs';
import {getIndividual, getRole, getRoleAtom} from '../structural/OWLClausification.mjs';
import {InverseRole} from '../model/DLPredicate.mjs';

export interface ObjectRoleQueryOptions {
  readonly loadPermanentABox: boolean;
  readonly loadAdditionalABox: boolean;
  readonly perTestNegativeFactsNoDependency?: readonly Atom[];
  readonly reasoningTaskDescription: string;
}
export interface ObjectRoleQueryTableau {
  isSatisfiable(options: ObjectRoleQueryOptions): boolean;
  clearAdditionalDLOntology(): void;
}
export interface ObjectRoleQueryContext {
  readonly dlOntology: DLOntology;
  readonly objectPropertyInclusionManager: ObjectPropertyInclusionManager;
  isConsistent(): boolean;
  getTableau(...additionalAxioms: InputAxiom[]): ObjectRoleQueryTableau;
}
export interface ObjectRoleValuesContext extends ObjectRoleQueryContext {
  getAllNamedIndividuals(): ReadonlySet<OWLNamedIndividual>;
}
/** Complex role queries use the same negative-assertion/automaton expansion as ontology axioms. */
export function isObjectRoleRelationshipEntailed(context: ObjectRoleQueryContext, subject: OWLIndividual, property: ObjectPropertyExpression, object: OWLIndividual): boolean {
  if (!context.isConsistent()) return true;
  if (E.isTopObjectProperty(E.namedPropertyOf(property))) return true;
  const description = `hasObjectPropertyRelationship(${property}, ${subject}, ${object})`;
  if (context.objectPropertyInclusionManager.getAutomaton(property) !== undefined) {
    const tableau = context.getTableau(E.negativeObjectPropertyAssertion(property, subject, object));
    try { return !tableau.isSatisfiable({loadPermanentABox: true, loadAdditionalABox: true, reasoningTaskDescription: description}); }
    finally { tableau.clearAdditionalDLOntology(); }
  }
  const assertion = getRoleAtom(property, getIndividual(subject), getIndividual(object));
  return !context.getTableau().isSatisfiable({loadPermanentABox: true, loadAdditionalABox: true,
    perTestNegativeFactsNoDependency: [assertion], reasoningTaskDescription: description});
}
export function getEntailedObjectRoleValues(context: ObjectRoleValuesContext, subject: OWLIndividual, property: ObjectPropertyExpression): Individual[] {
  const role = getRole(property), atomic = role instanceof InverseRole ? role.inverseRole : role;
  if (!E.isTopObjectProperty(E.namedPropertyOf(property)) && !context.dlOntology.containsObjectRole(atomic)) return [];
  const result: Individual[] = [];
  for (const candidate of context.getAllNamedIndividuals()) if (isObjectRoleRelationshipEntailed(context, subject, property, candidate)) result.push(getIndividual(candidate));
  return result;
}
