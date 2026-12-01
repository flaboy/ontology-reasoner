import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// ---------------------------------------------------------------------------
// structural/OWLAxioms.mts — the intermediate representation produced by
// OWLNormalization and consumed by OWLClausification.
//
// Port of org.semanticweb.HermiT.structural.OWLAxioms. It is a plain data
// holder: normalization decomposes an ontology's axioms into these collections
// and clausification turns them into DL-clauses.
//
// Note on `conceptInclusions`: each entry is an ARRAY representing a
// DISJUNCTION (a clause head), not a conjunction. `A ⊑ B` becomes
// `[¬A, B]` meaning "¬A ∨ B". This matches HermiT exactly and is what makes
// the later clausification a direct head/body split.
// ---------------------------------------------------------------------------

import * as E from '../owl/OWLExpressions.mjs';
import type {ClassExpression, DataRange, ObjectPropertyExpression, ObjectPropertyReference, OWLDataProperty, Individual, OWLClass, IRIInput, Axiom} from '../owl/OWLExpressions.mjs';
import type {SWRLAtom} from '../owl/SWRLModel.mjs';
export type Fact = Axiom<typeof S.ClassAssertion | typeof S.ObjectPropertyAssertion | typeof S.NegativeObjectPropertyAssertion | typeof S.DataPropertyAssertion | typeof S.NegativeDataPropertyAssertion | typeof S.SameIndividual | typeof S.DifferentIndividuals>;

/** `R1∘…∘Rn ⊑ S`. The single-argument form is the transitivity axiom R∘R ⊑ R. */
export class ComplexObjectPropertyInclusion {
  readonly subObjectProperties: ObjectPropertyExpression[];
  readonly superObjectProperty: ObjectPropertyExpression;
  constructor(subObjectProperties: readonly ObjectPropertyExpression[], superObjectProperty: ObjectPropertyExpression);
  constructor(subObjectProperties: ObjectPropertyExpression);
  constructor(subObjectProperties: readonly ObjectPropertyExpression[] | ObjectPropertyExpression, superObjectProperty?: ObjectPropertyExpression) {
    if (isPropertyArray(subObjectProperties)) {
      if (superObjectProperty === undefined) throw new TypeError('A property chain requires a superproperty');
      this.subObjectProperties = subObjectProperties.slice();
      this.superObjectProperty = superObjectProperty;
    } else {
      const p = subObjectProperties;
      this.subObjectProperties = [p, p];
      this.superObjectProperty = p;
    }
  }
  toString() {
    return `${this.subObjectProperties.join(' ∘ ')} ⊑ ${this.superObjectProperty}`;
  }
}

/** A SWRL rule in disjunctive form: body ∧ … → head ∨ … */
export class DisjunctiveRule {
  readonly body: SWRLAtom[];
  readonly head: SWRLAtom[];
  constructor(body: readonly SWRLAtom[], head: readonly SWRLAtom[]) {
    this.body = body.slice();
    this.head = head.slice();
  }
  toString() {
    return `${this.body.join(' ∧ ')} -> ${this.head.join(' ∨ ')}`;
  }
}

export class OWLAxioms {
  classes: Set<OWLClass>;
  objectProperties: Set<ObjectPropertyReference>;
  objectPropertiesOccurringInOWLAxioms: Set<ObjectPropertyReference>;
  complexObjectPropertyExpressions: Set<ObjectPropertyExpression>;
  dataProperties: Set<OWLDataProperty>;
  namedIndividuals: Set<Individual>;
  conceptInclusions: ClassExpression[][];
  dataRangeInclusions: DataRange[][];
  simpleObjectPropertyInclusions: [ObjectPropertyExpression, ObjectPropertyExpression][];
  complexObjectPropertyInclusions: ComplexObjectPropertyInclusion[];
  disjointObjectProperties: ObjectPropertyExpression[][];
  reflexiveObjectProperties: Set<ObjectPropertyExpression>;
  irreflexiveObjectProperties: Set<ObjectPropertyExpression>;
  asymmetricObjectProperties: Set<ObjectPropertyExpression>;
  explicitInverses: Map<ObjectPropertyExpression, Set<ObjectPropertyExpression>>;
  dataPropertyInclusions: [OWLDataProperty, OWLDataProperty][];
  disjointDataProperties: OWLDataProperty[][];
  facts: Fact[];
  hasKeys: Axiom<typeof S.HasKey>[];
  definedDatatypesIRIs: Set<string>;
  rules: DisjunctiveRule[];

  constructor() {
    this.classes = new Set();
    this.objectProperties = new Set();
    /**
     * Named object properties that actually occur in OWL axioms (as opposed to
     * merely appearing in a declaration). HermiT uses this to decide whether
     * the built-in top/bottom properties need axiomatizing.
     */
    this.objectPropertiesOccurringInOWLAxioms = new Set();
    /**
     * Object property expressions known to be non-simple (transitive, or
     * containing a non-simple property in a chain). Populated by
     */
    this.complexObjectPropertyExpressions = new Set();
    this.dataProperties = new Set();
    this.namedIndividuals = new Set();

    this.conceptInclusions = [];
    this.dataRangeInclusions = [];

    this.simpleObjectPropertyInclusions = [];
    this.complexObjectPropertyInclusions = [];
    this.disjointObjectProperties = [];
    this.reflexiveObjectProperties = new Set();
    this.irreflexiveObjectProperties = new Set();
    this.asymmetricObjectProperties = new Set();

    this.explicitInverses = new Map();
    this.dataPropertyInclusions = [];
    this.disjointDataProperties = [];

    this.facts = [];
    this.hasKeys = [];
    this.definedDatatypesIRIs = new Set();
    this.rules = [];
  }

  // ---- collection helpers (HermiT mutates the fields directly; these keep
  // ---- the call sites readable and guard against accidental aliasing) ----

  addClass(c: OWLClass): this { this.classes.add(c); return this; }
  addObjectProperty(p: ObjectPropertyReference): this { this.objectProperties.add(p); return this; }
  addDataProperty(p: OWLDataProperty): this { this.dataProperties.add(p); return this; }
  addNamedIndividual(i: Individual): this { this.namedIndividuals.add(i); return this; }

  /** Record a named object property that occurs in a *logical* axiom. */
  noteObjectPropertyUse(p: ObjectPropertyExpression): this {
    const named = E.namedPropertyOf(p);
    this.objectProperties.add(named);
    this.objectPropertiesOccurringInOWLAxioms.add(named);
    return this;
  }

  addConceptInclusion(disjunction: readonly ClassExpression[]): this { this.conceptInclusions.push(disjunction.slice()); return this; }
  addDataRangeInclusion(disjunction: readonly DataRange[]): this { this.dataRangeInclusions.push(disjunction.slice()); return this; }

  addSimpleObjectPropertyInclusion(sub: ObjectPropertyExpression, sup: ObjectPropertyExpression): this {
    this.simpleObjectPropertyInclusions.push([sub, sup]);
    return this;
  }
  addComplexObjectPropertyInclusion(inclusion: ComplexObjectPropertyInclusion): this {
    this.complexObjectPropertyInclusions.push(inclusion);
    return this;
  }
  /** `R1∘…∘Rn ⊑ S` */
  addPropertyChain(chain: readonly ObjectPropertyExpression[], superProperty: ObjectPropertyExpression): this {
    this.complexObjectPropertyInclusions.push(
      new ComplexObjectPropertyInclusion(chain, superProperty));
    return this;
  }
  addExplicitInverse(first: ObjectPropertyExpression, second: ObjectPropertyExpression): this {
    const add = (from: ObjectPropertyExpression, to: ObjectPropertyExpression): void => {
      let inverses = this.explicitInverses.get(from);
      if (inverses === undefined) { inverses = new Set<ObjectPropertyExpression>(); this.explicitInverses.set(from, inverses); }
      inverses.add(to);
    };
    add(first, second); add(second, first);
    return this;
  }
  /** `R ⊑ S` for object properties, honouring the ⊥/⊤ shortcuts. */
  addObjectPropertyInclusion(sub: ObjectPropertyExpression, sup: ObjectPropertyExpression): this {
    if (E.isBottomObjectProperty(sub) || E.isTopObjectProperty(sup)) return this;
    this.simpleObjectPropertyInclusions.push([sub, sup]);
    return this;
  }
  /** `R ⊑ S` for data properties, honouring the ⊥/⊤ shortcuts. */
  addDataPropertyInclusion(sub: OWLDataProperty, sup: OWLDataProperty): this {
    if (E.isBottomDataProperty(sub) || E.isTopDataProperty(sup)) return this;
    this.dataPropertyInclusions.push([sub, sup]);
    return this;
  }
  /** R∘R ⊑ R */
  makeTransitive(p: ObjectPropertyExpression): this {
    this.complexObjectPropertyInclusions.push(new ComplexObjectPropertyInclusion(p));
    return this;
  }
  makeReflexive(p: ObjectPropertyExpression): this { this.reflexiveObjectProperties.add(p); return this; }
  makeIrreflexive(p: ObjectPropertyExpression): this { this.irreflexiveObjectProperties.add(p); return this; }
  makeAsymmetric(p: ObjectPropertyExpression): this { this.asymmetricObjectProperties.add(p); return this; }

  addDisjointObjectProperties(properties: readonly ObjectPropertyExpression[]): this {
    this.disjointObjectProperties.push(properties.slice());
    return this;
  }
  addDisjointDataProperties(properties: readonly OWLDataProperty[]): this {
    this.disjointDataProperties.push(properties.slice());
    return this;
  }

  addFact(fact: Fact): this { this.facts.push(fact); return this; }
  addHasKey(hasKey: Axiom<typeof S.HasKey>): this { this.hasKeys.push(hasKey); return this; }
  addDefinedDatatype(iri: IRIInput): this { this.definedDatatypesIRIs.add(E.iriString(iri)); return this; }
  addRule(rule: DisjunctiveRule): this { this.rules.push(rule); return this; }

  /** Total number of axioms represented — used for progress reporting. */
  size() {
    return this.classes.size + this.objectProperties.size + this.dataProperties.size
      + this.namedIndividuals.size + this.conceptInclusions.length
      + this.dataRangeInclusions.length + this.simpleObjectPropertyInclusions.length
      + this.complexObjectPropertyInclusions.length + this.disjointObjectProperties.length
      + this.reflexiveObjectProperties.size + this.irreflexiveObjectProperties.size
      + this.asymmetricObjectProperties.size + this.dataPropertyInclusions.length
      + this.disjointDataProperties.length + this.facts.length + this.hasKeys.length
      + this.definedDatatypesIRIs.size + this.rules.length;
  }
}

function isPropertyArray(value: readonly ObjectPropertyExpression[] | ObjectPropertyExpression): value is readonly ObjectPropertyExpression[] { return Array.isArray(value); }
