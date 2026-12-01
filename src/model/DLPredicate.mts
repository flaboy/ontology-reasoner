import {Namespace,BuiltinIri,builtinIri} from '../owl/SemanticVocabulary.mjs';
import type {DescriptionGraph,ExistsDescriptionGraph} from './DescriptionGraph.mjs';
import type {Constant} from './Term.mjs';

// ---------------------------------------------------------------------------
// model/DLPredicate.mts — the predicate hierarchy the calculus reasons in.
//
// Mirrors org.semanticweb.HermiT.model.{DLPredicate, AtomicConcept,
// AtomicNegationConcept, AtLeast, AtLeastConcept, AtLeastDataRange,
// LiteralDataRange, DatatypeRestriction, InternalDatatype, ConstantEnumeration,
// AtomicNegationDataRange, AtomicRole, InverseRole, NegatedAtomicRole,
// Equality, Inequality, AnnotatedEquality, NodeIDLessEqualThan,
// NodeIDsAscendingOrEqual}.
//
// Every predicate is interned so that identity (===) is equality. This is the
// single most important performance property of the whole model layer: the
// extension tables, blocking signatures and clause indexes all rely on it.
// ---------------------------------------------------------------------------

export const PREDICATE_KIND = Object.freeze({
  DESCRIPTION_GRAPH:'DescriptionGraph',
  EXISTS_DESCRIPTION_GRAPH:'ExistsDescriptionGraph',
  ATOMIC_CONCEPT: 'AtomicConcept',
  ATOMIC_NEGATION_CONCEPT: 'AtomicNegationConcept',
  AT_LEAST_CONCEPT: 'AtLeastConcept',
  AT_LEAST_DATA_RANGE: 'AtLeastDataRange',
  LITERAL_DATA_RANGE: 'LiteralDataRange',
  DATATYPE_RESTRICTION: 'DatatypeRestriction',
  INTERNAL_DATATYPE: 'InternalDatatype',
  CONSTANT_ENUMERATION: 'ConstantEnumeration',
  ATOMIC_NEGATION_DATA_RANGE: 'AtomicNegationDataRange',
  ATOMIC_ROLE: 'AtomicRole',
  INVERSE_ROLE: 'InverseRole',
  NEGATED_ATOMIC_ROLE: 'NegatedAtomicRole',
  EQUALITY: 'Equality',
  INEQUALITY: 'Inequality',
  ANNOTATED_EQUALITY: 'AnnotatedEquality',
  NODE_ID_LESS_EQUAL_THAN: 'NodeIDLessEqualThan',
  NODE_IDS_ASCENDING_OR_EQUAL: 'NodeIDsAscendingOrEqual'
} as const);

export type PredicateKind = typeof PREDICATE_KIND[keyof typeof PREDICATE_KIND];
export type LiteralConcept = AtomicConcept | AtomicNegationConcept;
export type PositiveDataRange = LiteralDataRange | DatatypeRestriction | InternalDatatype | ConstantEnumeration;
export type DataRange = PositiveDataRange | AtomicNegationDataRange;
export type Role = AtomicRole | InverseRole;
export type Predicate = DescriptionGraph | ExistsDescriptionGraph | LiteralConcept | AtLeastConcept | AtLeastDataRange | DataRange | Role |
  NegatedAtomicRole | Equality | Inequality | AnnotatedEquality | NodeIDLessEqualThan | NodeIDsAscendingOrEqual;
export interface FacetRestriction {
  readonly facetIRI: string;
  readonly lexicalValue: string;
  readonly datatypeIRI?: string | null;
}

// Well-known IRIs.
export const OWL = Namespace.owl;
export const RDF = Namespace.rdf;
export const RDFS = Namespace.rdfs;
export const XSD = Namespace.xsd;

export const IRI_THING = builtinIri(BuiltinIri.OWL_THING);
export const IRI_NOTHING = builtinIri(BuiltinIri.OWL_NOTHING);
export const IRI_LITERAL = builtinIri(BuiltinIri.RDFS_LITERAL);
export const IRI_TOP_OBJECT_PROPERTY = builtinIri(BuiltinIri.OWL_TOP_OBJECT_PROPERTY);
export const IRI_BOTTOM_OBJECT_PROPERTY = builtinIri(BuiltinIri.OWL_BOTTOM_OBJECT_PROPERTY);
export const IRI_TOP_DATA_PROPERTY = builtinIri(BuiltinIri.OWL_TOP_DATA_PROPERTY);
export const IRI_BOTTOM_DATA_PROPERTY = builtinIri(BuiltinIri.OWL_BOTTOM_DATA_PROPERTY);

/** Abstract base for all predicates. */
export abstract class DLPredicate<K extends PredicateKind = PredicateKind> {
  readonly kind: K;
  constructor(kind: K) {
    this.kind = kind;
  }
  getArity(): number { return 1; }
  toString(): string { return this.kind; }
  /**
   * The negation of this predicate, for the unary concept/data-range
   * predicates. Mirrors HermiT's `LiteralConcept.getNegation()` /
   * `LiteralDataRange.getNegation()`. Overridden below.
   */
  getNegation(): LiteralConcept | DataRange {
    throw new Error(`${this.kind} has no negation.`);
  }
}

// ===========================================================================
// Concepts (unary, object-side)
// ===========================================================================

/** A named class. THING (owl:Thing) and NOTHING (owl:Nothing) are special. */
export class AtomicConcept extends DLPredicate<typeof PREDICATE_KIND.ATOMIC_CONCEPT> {
  readonly iri: string;
  constructor(iri: string) {
    super(PREDICATE_KIND.ATOMIC_CONCEPT);
    this.iri = iri;
  }
  isAlwaysTrue() { return this.iri === IRI_THING; }
  isAlwaysFalse() { return this.iri === IRI_NOTHING; }
  /**
   * ¬owl:Thing is owl:Nothing and vice versa — NOT an `AtomicNegationConcept`.
   * HermiT special-cases this; without it `¬Thing(a)` never clashes and every
   * `trueOf(topNode)` test in domain/range/instance retrieval wrongly succeeds.
   */
  override getNegation(): LiteralConcept {
    if (this.isAlwaysTrue()) return NOTHING;
    if (this.isAlwaysFalse()) return THING;
    return internAtomicNegationConcept(this);
  }
  override toString() { return this.iri; }
}

/** ¬A — negation of an atomic concept. */
export class AtomicNegationConcept extends DLPredicate<typeof PREDICATE_KIND.ATOMIC_NEGATION_CONCEPT> {
  readonly atomicConcept: AtomicConcept;
  constructor(atomicConcept: AtomicConcept) {
    super(PREDICATE_KIND.ATOMIC_NEGATION_CONCEPT);
    this.atomicConcept = atomicConcept;
  }
  isAlwaysTrue() { return this.atomicConcept.isAlwaysFalse(); }
  isAlwaysFalse() { return this.atomicConcept.isAlwaysTrue(); }
  override getNegation(): AtomicConcept { return this.atomicConcept; }
  override toString() { return `not(${this.atomicConcept})`; }
}

// ===========================================================================
// Data ranges (unary, data-side)
// ===========================================================================

/**
 * A concrete data range: a datatype IRI (e.g. xsd:integer). rdfs:Literal is the
 * "always true" data range.
 */
export class LiteralDataRange extends DLPredicate<typeof PREDICATE_KIND.LITERAL_DATA_RANGE> {
  readonly iri: string;
  constructor(iri: string) {
    super(PREDICATE_KIND.LITERAL_DATA_RANGE);
    this.iri = iri;
  }
  isAlwaysTrue() { return this.iri === IRI_LITERAL; }
  isAlwaysFalse() { return false; }
  override getNegation(): AtomicNegationDataRange { return internAtomicNegationDataRange(this); }
  override toString() { return this.iri; }
}

/** ¬DR — negation of an atomic data range. */
export class AtomicNegationDataRange extends DLPredicate<typeof PREDICATE_KIND.ATOMIC_NEGATION_DATA_RANGE> {
  readonly dataRange: PositiveDataRange;
  constructor(dataRange: PositiveDataRange) {
    super(PREDICATE_KIND.ATOMIC_NEGATION_DATA_RANGE);
    this.dataRange = dataRange;
  }
  isAlwaysTrue() { return this.dataRange.isAlwaysFalse(); }
  isAlwaysFalse() { return this.dataRange.isAlwaysTrue(); }
  override getNegation(): PositiveDataRange { return this.dataRange; }
  /** HermiT's `isNegatedInternalDatatype()`. */
  isNegatedInternalDatatype() { return this.dataRange instanceof InternalDatatype; }
  override toString() { return `not(${this.dataRange})`; }
}

/** A datatype with facet restrictions, e.g. xsd:integer[minInclusive 0]. */
export class DatatypeRestriction extends DLPredicate<typeof PREDICATE_KIND.DATATYPE_RESTRICTION> {
  readonly datatypeIRI: string; readonly facets: readonly FacetRestriction[];
  constructor(datatypeIRI: string, facets?: readonly FacetRestriction[] | null) {
    super(PREDICATE_KIND.DATATYPE_RESTRICTION);
    this.datatypeIRI = datatypeIRI;
    // facets: array of { facetIRI, lexicalValue, datatypeIRI }
    this.facets = facets || [];
  }
  isAlwaysTrue() { return false; }
  isAlwaysFalse() { return false; }
  override getNegation(): AtomicNegationDataRange { return internAtomicNegationDataRange(this); }
  override toString() {
    const fr = this.facets.map(f => `${f.facetIRI} "${f.lexicalValue}"`).join(' ');
    return `${this.datatypeIRI}[${fr}]`;
  }
}

/** An internal datatype introduced by normalisation (fresh name for a data range). */
export class InternalDatatype extends DLPredicate<typeof PREDICATE_KIND.INTERNAL_DATATYPE> {
  readonly iri: string;
  constructor(iri: string) {
    super(PREDICATE_KIND.INTERNAL_DATATYPE);
    this.iri = iri;
  }
  isAlwaysTrue() { return false; }
  isAlwaysFalse() { return false; }
  override getNegation(): AtomicNegationDataRange { return internAtomicNegationDataRange(this); }
  override toString() { return this.iri; }
}

/** A oneOf enumeration of constants: { "a", "b", 3 }. */
export class ConstantEnumeration extends DLPredicate<typeof PREDICATE_KIND.CONSTANT_ENUMERATION> {
  readonly constants: readonly Constant[];
  constructor(constants?: readonly Constant[] | null) {
    super(PREDICATE_KIND.CONSTANT_ENUMERATION);
    this.constants = constants || []; // Constant[]
  }
  isAlwaysTrue() { return false; }
  isAlwaysFalse() { return this.constants.length === 0; }
  override getNegation(): AtomicNegationDataRange { return internAtomicNegationDataRange(this); }
  override toString() { return `{${this.constants.map(String).join(', ')}}`; }
}

// ===========================================================================
// Existential concepts (unary): ≥ n R.C
// ===========================================================================

/** ≥ n R.toConcept over an object role. */
export class AtLeastConcept extends DLPredicate<typeof PREDICATE_KIND.AT_LEAST_CONCEPT> {
  readonly number: number; readonly onRole: Role; readonly toConcept: LiteralConcept;
  constructor(number: number, onRole: Role, toConcept: LiteralConcept) {
    super(PREDICATE_KIND.AT_LEAST_CONCEPT);
    this.number = number;
    this.onRole = onRole;       // Role
    this.toConcept = toConcept; // LiteralConcept (AtomicConcept | AtomicNegationConcept | data range)
  }
  isAlwaysFalse() {
    return this.number > 0 && (this.onRole.isAlwaysFalse() || this.toConcept.isAlwaysFalse());
  }
  isAlwaysTrue() { return this.number === 0; }
  override toString() { return `atLeast(${this.number} ${this.onRole} ${this.toConcept})`; }
}

/** ≥ n R.dataRange over a data role. */
export class AtLeastDataRange extends DLPredicate<typeof PREDICATE_KIND.AT_LEAST_DATA_RANGE> {
  readonly number: number; readonly onRole: AtomicRole; readonly toDataRange: DataRange;
  constructor(number: number, onRole: AtomicRole, toDataRange: DataRange) {
    super(PREDICATE_KIND.AT_LEAST_DATA_RANGE);
    this.number = number;
    this.onRole = onRole;           // AtomicRole (data property)
    this.toDataRange = toDataRange; // LiteralDataRange
  }
  isAlwaysFalse() {
    return this.number > 0 && (this.onRole.isAlwaysFalse() || this.toDataRange.isAlwaysFalse());
  }
  isAlwaysTrue() { return this.number === 0; }
  override toString() { return `atLeast(${this.number} ${this.onRole} ${this.toDataRange})`; }
}

// ===========================================================================
// Roles (binary)
// ===========================================================================

/** A named object or data property. */
export class AtomicRole extends DLPredicate<typeof PREDICATE_KIND.ATOMIC_ROLE> {
  readonly iri: string; readonly isData: boolean;
  constructor(iri: string, isData?: boolean) {
    super(PREDICATE_KIND.ATOMIC_ROLE);
    this.iri = iri;
    this.isData = !!isData;
  }
  override getArity() { return 2; }
  isAlwaysTrue() {
    return this.iri === IRI_TOP_OBJECT_PROPERTY || this.iri === IRI_TOP_DATA_PROPERTY;
  }
  isAlwaysFalse() {
    return this.iri === IRI_BOTTOM_OBJECT_PROPERTY || this.iri === IRI_BOTTOM_DATA_PROPERTY;
  }
  isObjectRole() { return !this.isData; }
  isDataRole() { return this.isData; }
  /**
   * R⁻ — the inverse role. Mirrors HermiT's `AtomicRole.getInverse()`, which
   * returns `this` for the two extreme OBJECT roles: `owl:topObjectProperty` and
   * `owl:bottomObjectProperty` are their own inverses.
   *
   * That special case is load-bearing, not cosmetic. `classifyObjectProperties`
   * builds `conceptsForRoles` / `rolesForConcepts` maps keyed by the roles it
   * actually enumerates, and `QuasiOrderClassificationForRoles` mirrors every
   * subsumption through `conceptsForRoles.get(rolesForConcepts.get(c).getInverse())`.
   * If `TOP_OBJECT_ROLE.getInverse()` returned a distinct `InverseRole`, that
   * lookup would yield `undefined` and the mirrored edge would be garbage.
   *
   * The IRI comparison is used rather than identity against the exported
   * `TOP_OBJECT_ROLE` / `BOTTOM_OBJECT_ROLE` constants only because those are
   * declared further down this module; roles are interned, so the two are
   * equivalent. The DATA roles are deliberately not special-cased, matching
   * HermiT — OWL 2 has no inverse data properties, so the case never arises.
   */
  getInverse(): Role {
    if (this.iri === IRI_TOP_OBJECT_PROPERTY || this.iri === IRI_BOTTOM_OBJECT_PROPERTY) return this;
    return internInverseRole(this);
  }
  override toString() { return this.iri; }
}

/** R⁻ — the inverse of a role. inv(R)(Y,X) ≡ R(X,Y). */
export class InverseRole extends DLPredicate<typeof PREDICATE_KIND.INVERSE_ROLE> {
  readonly inverseRole: AtomicRole;
  constructor(inverseRole: AtomicRole) {
    super(PREDICATE_KIND.INVERSE_ROLE);
    this.inverseRole = inverseRole; // the role this is the inverse of
  }
  override getArity() { return 2; }
  isAlwaysTrue() { return this.inverseRole.isAlwaysTrue(); }
  isAlwaysFalse() { return this.inverseRole.isAlwaysFalse(); }
  /** (R⁻)⁻ = R. */
  getInverse(): AtomicRole { return this.inverseRole; }
  override toString() { return `inv(${this.inverseRole})`; }
}

/** ¬R — negation of a role (used in disjoint-properties axioms). */
export class NegatedAtomicRole extends DLPredicate<typeof PREDICATE_KIND.NEGATED_ATOMIC_ROLE> {
  readonly atomicRole: AtomicRole;
  constructor(atomicRole: AtomicRole) {
    super(PREDICATE_KIND.NEGATED_ATOMIC_ROLE);
    this.atomicRole = atomicRole;
  }
  override getArity() { return 2; }
  isAlwaysTrue() { return this.atomicRole.isAlwaysFalse(); }
  isAlwaysFalse() { return this.atomicRole.isAlwaysTrue(); }
  override toString() { return `not(${this.atomicRole})`; }
}

// ===========================================================================
// Equality / inequality / ordering predicates
// ===========================================================================

/** ≈ — the built-in equality predicate. */
export class Equality extends DLPredicate<typeof PREDICATE_KIND.EQUALITY> {
  constructor() { super(PREDICATE_KIND.EQUALITY); }
  override getArity() { return 2; }
  override toString() { return '='; }
}

/** ≉ — the built-in inequality predicate. */
export class Inequality extends DLPredicate<typeof PREDICATE_KIND.INEQUALITY> {
  constructor() { super(PREDICATE_KIND.INEQUALITY); }
  override getArity() { return 2; }
  override toString() { return '!='; }
}

/**
 * An equality "annotated" with the at-most context (cardinality, role, concept)
 * that produced it. Drives the merge step for ≤ n R.C restrictions. Arity 3:
 * (y_i, y_j, X).
 */
export class AnnotatedEquality extends DLPredicate<typeof PREDICATE_KIND.ANNOTATED_EQUALITY> {
  readonly cardinality: number; readonly onRole: Role; readonly toConcept: LiteralConcept;
  constructor(cardinality: number, onRole: Role, toConcept: LiteralConcept) {
    super(PREDICATE_KIND.ANNOTATED_EQUALITY);
    this.cardinality = cardinality;
    this.onRole = onRole;
    this.toConcept = toConcept;
  }
  override getArity() { return 3; }
  override toString() { return `=[${this.cardinality} ${this.onRole} ${this.toConcept}]`; }
}

/** Node-ID ordering used when translating at-most restrictions. Arity 2. */
export class NodeIDLessEqualThan extends DLPredicate<typeof PREDICATE_KIND.NODE_ID_LESS_EQUAL_THAN> {
  constructor() { super(PREDICATE_KIND.NODE_ID_LESS_EQUAL_THAN); }
  override getArity() { return 2; }
  override toString() { return '<='; }
}

/** "All argument node IDs strictly ascending or all equal". Variable arity. */
export class NodeIDsAscendingOrEqual extends DLPredicate<typeof PREDICATE_KIND.NODE_IDS_ASCENDING_OR_EQUAL> {
  readonly _arity: number;
  constructor(arity: number) {
    super(PREDICATE_KIND.NODE_IDS_ASCENDING_OR_EQUAL);
    this._arity = arity;
  }
  override getArity() { return this._arity; }
  override toString() { return 'NodeIDsAscendingOrEqual'; }
}

// ===========================================================================
// Interning managers — one per predicate type.
// ===========================================================================

// The key callback defines the input tuple, including optional arguments.
function makeInterner<Args extends unknown[], Key, Value>(keyFn: (...args: Args) => Key, ctor: (...args: NoInfer<Args>) => Value): (...args: Args) => Value {
  const map = new Map<Key, Value>();
  return function intern(...args: Args): Value {
    const key = keyFn(...args);
    let v = map.get(key);
    if (!v) {
      v = ctor(...args);
      map.set(key, v);
    }
    return v;
  };
}

export const internAtomicConcept = makeInterner(
  (iri: string) => iri,
  (iri) => new AtomicConcept(iri)
);

export const internAtomicNegationConcept = makeInterner(
  (c: AtomicConcept) => c.iri,
  (c) => new AtomicNegationConcept(c)
);

export const internLiteralDataRange = makeInterner(
  (iri: string) => iri,
  (iri) => new LiteralDataRange(iri)
);

export const internAtomicNegationDataRange = makeInterner(
  (dr: PositiveDataRange) => dr,
  (dr) => new AtomicNegationDataRange(dr)
);

export const internDatatypeRestriction = makeInterner(
  (iri: string, facets?: readonly FacetRestriction[] | null) => JSON.stringify([iri,(facets??[]).map(f=>[f.facetIRI,f.datatypeIRI??null,f.lexicalValue])]),
  (iri: string, facets?: readonly FacetRestriction[] | null) => new DatatypeRestriction(iri, facets)
);

export const internInternalDatatype = makeInterner(
  (iri: string) => iri,
  (iri) => new InternalDatatype(iri)
);

export const internConstantEnumeration = makeInterner(
  (constants: readonly Constant[]) => constants.map(c => c.toString()).join(','),
  (constants) => new ConstantEnumeration(constants)
);

export const internAtomicRole = makeInterner(
  (iri: string, isData?: boolean) => iri + '|' + (isData ? 'D' : 'O'),
  (iri: string, isData?: boolean) => new AtomicRole(iri, isData)
);

export const internInverseRole = makeInterner(
  (r: AtomicRole) => 'inv|' + r.toString(),
  (r) => new InverseRole(r)
);

export const internNegatedAtomicRole = makeInterner(
  (r: AtomicRole) => 'not|' + r.toString(),
  (r) => new NegatedAtomicRole(r)
);

export const internAtLeastConcept = makeInterner(
  (n: number, role: Role, concept: LiteralConcept) => `${n}|${role.toString()}|${concept.toString()}`,
  (n, role, concept) => new AtLeastConcept(n, role, concept)
);

export const internAtLeastDataRange = makeInterner(
  (n: number, role: AtomicRole, dr: DataRange) => `${n}|${role.toString()}|${dr.toString()}`,
  (n, role, dr) => new AtLeastDataRange(n, role, dr)
);

export const internAnnotatedEquality = makeInterner(
  (card: number, role: Role, concept: LiteralConcept) => `${card}|${role.toString()}|${concept.toString()}`,
  (card, role, concept) => new AnnotatedEquality(card, role, concept)
);

export const internNodeIDsAscendingOrEqual = makeInterner(
  (arity: number) => arity,
  (arity) => new NodeIDsAscendingOrEqual(arity)
);

// Singletons.
export const EQUALITY = new Equality();
export const INEQUALITY = new Inequality();
export const NODE_ID_LESS_EQUAL_THAN = new NodeIDLessEqualThan();

// Distinguished atomic concepts / roles.
export const THING = internAtomicConcept(IRI_THING);
export const NOTHING = internAtomicConcept(IRI_NOTHING);
/** internal:nam#Named — asserted on every named individual (nominal handling). */
export const INTERNAL_NAMED = internAtomicConcept('internal:nam#Named');
export const LITERAL = internLiteralDataRange(IRI_LITERAL);
/**
 * rdfs:Literal as an *internal* datatype. HermiT uses this (not
 * LiteralDataRange) for the "always true" data range on concrete nodes, so
 * containsDataRangeAssertion can short-circuit on it.
 */
export const RDFS_LITERAL = internInternalDatatype(IRI_LITERAL);
export const TOP_OBJECT_ROLE = internAtomicRole(IRI_TOP_OBJECT_PROPERTY, false);
export const BOTTOM_OBJECT_ROLE = internAtomicRole(IRI_BOTTOM_OBJECT_PROPERTY, false);
export const TOP_DATA_ROLE = internAtomicRole(IRI_TOP_DATA_PROPERTY, true);
export const BOTTOM_DATA_ROLE = internAtomicRole(IRI_BOTTOM_DATA_PROPERTY, true);
