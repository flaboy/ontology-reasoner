import type {Reasoner,AxiomChange} from '../reasoner/Reasoner.mjs';
import type {ConfigurationOptions} from '../Configuration.mjs';
import type {ClausificationInput} from '../structural/OWLClausification.mjs';
import type {InputAxiom} from '../structural/normalization-model.mjs';
import type {InferenceType} from '../ConfigurationOptions.mjs';
import type {QuerySpec} from '../datalog/QuerySpec.mjs';
import {Node,NodeSet} from '../reasoner/Node.mjs';
import * as E from '../owl/OWLExpressions.mjs';
import { createReasoner } from '../reasoner/Reasoner.mjs';
import { Configuration } from '../Configuration.mjs';
import { createIndividual } from '../model/Term.mjs';
import { CollectingQueryResultCollector } from '../datalog/ConjunctiveQuery.mjs';
// ---------------------------------------------------------------------------
// src/adapter/protege.js — glue between protege-js and DL-JS-REASONER.
//
// protege-js parses OWL documents into an `OWLOntology` whose axioms are OWL
// API-shaped objects (`getAxiomType()`, `getIRI()`, `entities()`, ...).
// `Reasoner` already accepts those objects directly (the structural layer
// duck-types on `.axiomType`/`.type`/`.entityType`), so the adapter's job is
// NOT conversion — it is ergonomics:
//
//   * accept IRI strings where the raw reasoner wants expression objects,
//   * return plain arrays of IRI strings where the raw reasoner returns
//     `Node`/`NodeSet`,
//   * mirror protege-js' own `ReasonerQueries` method names, so code written
//     against the forward-chaining RL reasoner can be pointed at full OWL 2 DL
//     reasoning by swapping one constructor.
//
// protege-js' `OWL2RLReasoner` is a forward-chaining rule engine over a triple
// store: it materialises an OWL 2 RL closure and can only answer queries that
// are expressible as triple lookups. This adapter exposes a complete
// tableau-based OWL 2 DL reasoner — consistency, class-expression
// satisfiability, subsumption over arbitrary (not just named) class
// expressions, classification, realisation, arbitrary axiom entailment,
// disjointness, property characteristics, datatype reasoning and conjunctive
// query answering.
// ---------------------------------------------------------------------------

/** Normalise anything IRI-ish to a plain IRI string. */
function iri(x: E.IRIInput | E.NativeExpression) {
  const value=E.iriString(x);if(value===null)throw new TypeError('Missing IRI');return value;
}

/** A `Node`/`NodeSet`/`Set`/array of entities → sorted array of IRI strings. */
function toIriArray<T extends E.NativeExpression>(nodeOrSet: Node<T>|NodeSet<T>|ReadonlySet<T>|readonly T[]|T|null|undefined): string[] {
 let entities:Iterable<T>;
 if(nodeOrSet===null||nodeOrSet===undefined)entities=[];
 else if(nodeOrSet instanceof NodeSet)entities=nodeOrSet.getFlattened();
 else if(nodeOrSet instanceof Node)entities=nodeOrSet.getEntities();
 else if(nodeOrSet instanceof Set||Array.isArray(nodeOrSet))entities=nodeOrSet;
 else {const value=E.iriString(nodeOrSet);return value===null?[]:[value];}
 return [...new Set([...entities].map(iri).filter((value):value is string=>typeof value==='string'))].sort();
}

/**
 * A protege-js-friendly façade over {@link Reasoner}.
 *
 * Construct with a protege-js `OWLOntology` (or anything with `getAxioms()`):
 *
 *   const { reasonerFor } = require('dl-js-reasoner');
 *   const r = reasonerFor(ont);
 *   r.isConsistent();
 *   r.getSubClasses('http://example.org#A');
 */
class ProtegeAdapter {
 readonly reasoner:Reasoner;
 readonly ontology:ClausificationInput;
  /**
   * @param {object} ontology a protege-js `OWLOntology`
   * @param {object|Configuration} [configuration] reasoner configuration
   */
  constructor(ontology: ClausificationInput, configuration?: Configuration | ConfigurationOptions) {
    const config = configuration instanceof Configuration
      ? configuration
      : new Configuration(configuration || {});
    /** The underlying full-power reasoner. Exposed for anything not wrapped. */
    this.reasoner = createReasoner(ontology, config);
    this.ontology = ontology;
  }

  // ---- metadata -------------------------------------------------------------

  getReasonerName() { return this.reasoner.getReasonerName(); }
  getReasonerVersion() { return this.reasoner.getReasonerVersion(); }
  getRootOntology() { return this.reasoner.getRootOntology(); }
  getConfiguration() { return this.reasoner.getConfiguration(); }
  getBufferingMode() { return this.reasoner.getBufferingMode(); }
  getPrefixes() { return this.reasoner.getPrefixes(); }
  getTableauStatistics() { return this.reasoner.getTableauStatistics(); }
  getDLOntology() { return this.reasoner.getDLOntology(); }

  // ---- incremental changes --------------------------------------------------

  /** Buffer (or, in non-buffering mode, apply) an ontology change. */
  applyChange(change: AxiomChange) { this.reasoner.applyChange(change); return this; }
  applyChanges(changes: Iterable<AxiomChange>) { this.reasoner.applyChanges(changes); return this; }
  getPendingChanges() { return this.reasoner.getPendingChanges(); }
  /**
   * Whether the buffered changes can be applied by re-clausifying only the
   * ABox (fast) rather than rebuilding the whole `DLOntology`. True when every
   * pending change is an assertion over already-declared entities and the
   * ontology has no nominals. Useful for predicting `flush()` cost.
   */
  canProcessPendingChangesIncrementally() {
    return this.reasoner.canProcessPendingChangesIncrementally();
  }
  /** Force buffered changes to take effect. */
  flush() { this.reasoner.flush(); return this; }
  dispose() { this.reasoner.dispose(); }
  interrupt() { this.reasoner.interrupt(); }

  // ---- consistency / satisfiability ----------------------------------------

  /** Whether the whole ontology (TBox + ABox) has a model. */
  isConsistent() { return this.reasoner.isConsistent(); }

  /**
   * Whether a class is satisfiable. Accepts an IRI string or a class expression.
   * @param {string|object} classIriOrExpression
   */
  isSatisfiable(classIriOrExpression: string | E.ClassExpression) {
    return this.reasoner.isSatisfiable(_class(classIriOrExpression));
  }

  /** Every unsatisfiable class, as IRI strings (excludes `owl:Nothing`). */
  getUnsatisfiableClasses() {
    return toIriArray(this.reasoner.getUnsatisfiableClasses())
      .filter((s) => s !== E.IRI_NOTHING);
  }

  // ---- subsumption ----------------------------------------------------------

  /**
   * Whether `sub ⊑ super`. Both arguments may be IRI strings or class
   * expressions — unlike protege-js' RL reasoner, arbitrary class expressions
   * (unions, cardinality restrictions, ...) are supported.
   */
  isSubClassOf(sub: string | E.ClassExpression, sup: string | E.ClassExpression) {
    return this.reasoner.isSubClassOf(_class(sub), _class(sup));
  }

  /** Superclasses of a class, as IRI strings. `direct` = immediate only. */
  getSuperClasses(classIriOrExpression: string | E.ClassExpression, { direct = false } = {}) {
    return toIriArray(this.reasoner.getSuperClasses(_class(classIriOrExpression), direct));
  }

  /** Subclasses of a class, as IRI strings. */
  getSubClasses(classIriOrExpression: string | E.ClassExpression, { direct = false } = {}) {
    return toIriArray(this.reasoner.getSubClasses(_class(classIriOrExpression), direct));
  }

  /** Classes equivalent to a class, as IRI strings. */
  getEquivalentClasses(classIriOrExpression: string | E.ClassExpression) {
    return toIriArray(this.reasoner.getEquivalentClasses(_class(classIriOrExpression)));
  }

  /** Classes disjoint with a class, as IRI strings (always includes `owl:Nothing`). */
  getDisjointClasses(classIriOrExpression: string | E.ClassExpression) {
    return toIriArray(this.reasoner.getDisjointClasses(_class(classIriOrExpression)));
  }

  /** Classes with no proper named superclass, as IRI strings. */
  getTopClasses() {
    return toIriArray(this.reasoner.getSubClasses(E.owlThing(), true));
  }

  // ---- individuals ----------------------------------------------------------

  /** Named individuals known to be instances of a class, as IRI strings. */
  getInstances(classIriOrExpression: string | E.ClassExpression, { direct = false } = {}) {
    return toIriArray(this.reasoner.getInstances(_class(classIriOrExpression), direct));
  }

  /** Classes an individual is an instance of, as IRI strings. */
  getTypes(individualIri: E.IRIInput, { direct = false } = {}) {
    return toIriArray(this.reasoner.getTypes(E.namedIndividual(iri(individualIri)), direct));
  }

  /** Whether an individual is an instance of a class. */
  hasType(individualIri: E.IRIInput, classIriOrExpression: string | E.ClassExpression, direct = false) {
    return this.reasoner.hasType(
      E.namedIndividual(iri(individualIri)), _class(classIriOrExpression), direct);
  }

  /** Individuals provably identical to `individualIri`, as IRI strings. */
  getSameIndividuals(individualIri: E.IRIInput) {
    return toIriArray(this.reasoner.getSameIndividuals(E.namedIndividual(iri(individualIri))));
  }

  /** Whether two individuals are provably the same. */
  isSameIndividual(individualIri1: E.IRIInput, individualIri2: E.IRIInput) {
    return this.reasoner.isSameIndividual(
      E.namedIndividual(iri(individualIri1)), E.namedIndividual(iri(individualIri2)));
  }

  /** Individuals provably different from `individualIri`, as IRI strings. */
  getDifferentIndividuals(individualIri: E.IRIInput) {
    return toIriArray(this.reasoner.getDifferentIndividuals(E.namedIndividual(iri(individualIri))));
  }

  // ---- property values ------------------------------------------------------

  /** Object-property fillers of an individual, as IRI strings. */
  getObjectPropertyValues(individualIri: E.IRIInput, propertyIri: string) {
    return toIriArray(this.reasoner.getObjectPropertyValues(
      E.namedIndividual(iri(individualIri)), E.objectProperty(iri(propertyIri))));
  }

  /** Data-property values of an individual, as protege-js `OWLLiteral`s. */
  getDataPropertyValues(individualIri: E.IRIInput, propertyIri: string) {
    const nodeSet = this.reasoner.getDataPropertyValues(
      E.namedIndividual(iri(individualIri)), E.dataProperty(iri(propertyIri)));
    const out = [];
    for (const node of (nodeSet === null ? [] : nodeSet.getNodes())) {
      for (const literal of node.getEntities()) out.push(literal);
    }
    return out;
  }

  /** Whether `subject -property-> object` holds. */
  hasObjectPropertyRelationship(subjectIri: E.IRIInput, propertyIri: string, objectIri: E.IRIInput) {
    return this.reasoner.hasObjectPropertyRelationship(
      E.namedIndividual(iri(subjectIri)),
      E.objectProperty(iri(propertyIri)),
      E.namedIndividual(iri(objectIri)));
  }

  // ---- object properties ----------------------------------------------------

  isSubObjectPropertyOf(sub: string, sup: string) {
    return this.reasoner.isSubObjectPropertyExpressionOf(_objectProperty(sub), _objectProperty(sup));
  }

  getSuperObjectProperties(propertyIri: string, { direct = false } = {}) {
    return toIriArray(this.reasoner.getSuperObjectProperties(_objectProperty(propertyIri), direct));
  }

  getSubObjectProperties(propertyIri: string, { direct = false } = {}) {
    return toIriArray(this.reasoner.getSubObjectProperties(_objectProperty(propertyIri), direct));
  }

  getEquivalentObjectProperties(propertyIri: string) {
    return toIriArray(this.reasoner.getEquivalentObjectProperties(_objectProperty(propertyIri)));
  }

  getInverseObjectProperties(propertyIri: string) {
    return toIriArray(this.reasoner.getInverseObjectProperties(_objectProperty(propertyIri)));
  }

  getDisjointObjectProperties(propertyIri: string) {
    return toIriArray(this.reasoner.getDisjointObjectProperties(_objectProperty(propertyIri)));
  }

  getObjectPropertyDomains(propertyIri: string, { direct = false } = {}) {
    return toIriArray(this.reasoner.getObjectPropertyDomains(_objectProperty(propertyIri), direct));
  }

  getObjectPropertyRanges(propertyIri: string, { direct = false } = {}) {
    return toIriArray(this.reasoner.getObjectPropertyRanges(_objectProperty(propertyIri), direct));
  }

  // ---- data properties ------------------------------------------------------

  isSubDataPropertyOf(sub: string, sup: string) {
    return this.reasoner.isSubDataPropertyOf(_dataProperty(sub), _dataProperty(sup));
  }

  getSuperDataProperties(propertyIri: string, { direct = false } = {}) {
    return toIriArray(this.reasoner.getSuperDataProperties(_dataProperty(propertyIri), direct));
  }

  getSubDataProperties(propertyIri: string, { direct = false } = {}) {
    return toIriArray(this.reasoner.getSubDataProperties(_dataProperty(propertyIri), direct));
  }

  getEquivalentDataProperties(propertyIri: string) {
    return toIriArray(this.reasoner.getEquivalentDataProperties(_dataProperty(propertyIri)));
  }

  getDisjointDataProperties(propertyIri: string) {
    return toIriArray(this.reasoner.getDisjointDataProperties(_dataProperty(propertyIri)));
  }

  getDataPropertyDomains(propertyIri: string, { direct = false } = {}) {
    return toIriArray(this.reasoner.getDataPropertyDomains(_dataProperty(propertyIri), direct));
  }

  // ---- property characteristics --------------------------------------------

  isFunctional(propertyIri: string) { return this.reasoner.isFunctional(_property(propertyIri)); }
  isInverseFunctional(propertyIri: string) { return this.reasoner.isInverseFunctional(_objectProperty(propertyIri)); }
  isSymmetric(propertyIri: string) { return this.reasoner.isSymmetric(_objectProperty(propertyIri)); }
  isAsymmetric(propertyIri: string) { return this.reasoner.isAsymmetric(_objectProperty(propertyIri)); }
  isTransitive(propertyIri: string) { return this.reasoner.isTransitive(_objectProperty(propertyIri)); }
  isReflexive(propertyIri: string) { return this.reasoner.isReflexive(_objectProperty(propertyIri)); }
  isIrreflexive(propertyIri: string) { return this.reasoner.isIrreflexive(_objectProperty(propertyIri)); }

  // ---- entailment -----------------------------------------------------------

  /**
   * Whether an axiom (or array/Set of axioms) is entailed. Pass protege-js
   * axiom objects, or build one with the `E.*` factories.
   */
  isEntailed(axiom: InputAxiom | readonly InputAxiom[] | Set<InputAxiom>) { return this.reasoner.isEntailed(axiom); }

  isEntailmentCheckingSupported(axiomType: string) {
    return this.reasoner.isEntailmentCheckingSupported(axiomType);
  }

  // ---- conjunctive query answering ------------------------------------------

  /**
   * Answer a conjunctive query over the materialised ABox.
   *
   * This is the one query kind protege-js' forward-chaining reasoners cannot
   * answer at all: they materialise an OWL 2 RL closure and can only look up
   * triples, so a multi-atom conjunction with joins, or any query whose answer
   * needs full OWL 2 DL entailment (transitivity, inverse roles, cardinalities,
   * `SameIndividual`), is out of reach.
   *
   *   adapter.query({
   *     select: ['?X', '?Y'],
   *     where: [
   *       { class: EX + 'Person', arg: '?X' },
   *       { objectProperty: EX + 'hasParent', subject: '?X', object: '?Y' }
   *     ]
   *   })
   *   // → [['http://…#mary', 'http://…#john'], …]
   *
   * Answers are returned as arrays of IRI / literal strings, de-duplicated, in
   * the order `select` specifies. **Where the ontology merges individuals**
   * (`SameIndividual`, a functional property, …) each answer is reported in
   * terms of the equivalence-class representative — see
   * {@link ProtegeAdapter#getSameIndividuals} and
   * {@link ProtegeAdapter#getQueryRepresentative}.
   *
   * Requires a **Horn** ontology: a disjunctive head cannot be represented in a
   * materialised ABox, so `getDatalogEngine()` throws for one. An inconsistent
   * ontology throws too, since every answer would be vacuous.
   *
   * @param {{select?: Array, where: Array}} spec see `../datalog/QuerySpec.js`
   * @returns {string[][]}
   */
  query(spec: QuerySpec) { return this.reasoner.query(spec); }

  /**
   * As {@link ProtegeAdapter#query}, but returns the raw `Term[][]` so callers
   * can distinguish individuals from literals programmatically.
   */
  answerQuery(spec: QuerySpec) {
    const collector = new CollectingQueryResultCollector();
    this.reasoner.createQuery(spec).evaluate(collector);
    return collector.results;
  }

  /**
   * Build a {@link ConjunctiveQuery} for repeated evaluation (e.g. against a
   * stream of collectors). The returned object exposes `getAnswers()`,
   * `evaluate(collector)` and the HermiT-style accessors.
   */
  createQuery(spec: QuerySpec) { return this.reasoner.createQuery(spec); }

  /**
   * The `DatalogEngine` behind the query methods — exposes
   * `getEquivalenceClass(term)`, `getRepresentative(term)` and
   * `getTermForNode(node)` for callers that need the raw materialisation.
   */
  getDatalogEngine() { return this.reasoner.getDatalogEngine(); }

  /**
   * The representative that query answers report merged individuals by.
   * Returns an IRI string, or `null` if the individual is unknown to the
   * materialised ABox.
   */
  getQueryRepresentative(individualIri: E.IRIInput) {
    const rep = this.getDatalogEngine()
      .getRepresentative(createIndividual(iri(individualIri)));
    return rep !== null && rep.isIndividual() ? rep.iri : null;
  }

  // ---- precomputation -------------------------------------------------------

  precomputeInferences(...inferenceTypes: InferenceType[]) {
    return this.reasoner.precomputeInferences(...inferenceTypes);
  }

  isPrecomputed(inferenceType: InferenceType) { return this.reasoner.isPrecomputed(inferenceType); }
  getPrecomputableInferenceTypes() { return this.reasoner.getPrecomputableInferenceTypes(); }

  /** Classify the class hierarchy (and, by default, the property hierarchies). */
  classify() { this.reasoner.classifyClasses(); return this; }
  classifyClasses() { this.reasoner.classifyClasses(); return this; }
  classifyObjectProperties() { this.reasoner.classifyObjectProperties(); return this; }
  classifyDataProperties() { this.reasoner.classifyDataProperties(); return this; }
  realise() { this.reasoner.realise(); return this; }
}

// ---- argument coercion helpers ---------------------------------------------

/** IRI string → `OWLClass`; anything else passes through untouched. */
function _class(x: string | E.ClassExpression) {
  return typeof x === 'string' ? E.owlClass(x) : x;
}

/** IRI string → `OWLObjectProperty`; anything else passes through untouched. */
function _objectProperty(x: string | E.ObjectPropertyExpression) {
  return typeof x === 'string' ? E.objectProperty(x) : x;
}

/** IRI string → `OWLDataProperty`; anything else passes through untouched. */
function _dataProperty(x: string | E.OWLDataProperty) {
  return typeof x === 'string' ? E.dataProperty(x) : x;
}

/** IRI string → object or data property, guessing from the ontology is not
 *  possible here, so default to an object property; callers who need a data
 *  property should pass an expression object. */
function _property(x: string | E.ObjectPropertyExpression) {
  return typeof x === 'string' ? E.objectProperty(x) : x;
}

/**
 * Build a {@link ProtegeAdapter} for a protege-js `OWLOntology`.
 *
 * @param {object} ontology a protege-js `OWLOntology`
 * @param {object|Configuration} [configuration] reasoner configuration
 * @returns {ProtegeAdapter}
 */
function reasonerFor(ontology: ClausificationInput, configuration?: Configuration | ConfigurationOptions) {
  return new ProtegeAdapter(ontology, configuration);
}

export {ProtegeAdapter, reasonerFor, toIriArray, iri};
export default {ProtegeAdapter, reasonerFor, toIriArray, iri};
