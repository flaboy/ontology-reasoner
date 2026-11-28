import {iriString, isObjectInverseOf, namedPropertyOf, structuralKey, atomKey, propertyShortForm} from './compatibility.mjs';
export {iriString, exprType, isNamedClass, isObjectProperty, isDataProperty, isDatatype, isObjectInverseOf, isOWLThing, isOWLNothing, isTopDatatype, isBottomDataRange, isTopObjectProperty, isBottomObjectProperty, isTopDataProperty, isBottomDataProperty, operandOf, operandsOf, isAnonymousProperty, namedPropertyOf, inversePropertyOf, cardinalityFiller, isObjectCardinality, isDataCardinality, structuralKey, exprEquals, atomKey, assertionLiteral} from './compatibility.mjs';

// ---------------------------------------------------------------------------
// owl/OWLExpressions.mts — a minimal, self-contained OWL 2 expression model.
//
// The object shapes here are *structurally identical* to protege-js's model
// (`src/model/OWLEntity.js`, `OWLClassExpression.js`, `OWLAxiom.js`), so the
// structural transformation in `src/structural/` can consume a protege-js
// OWLOntology directly without copying it. Everything is duck-typed: we read
// `.type` / `.axiomType` / `.operands` / `.property` / `.filler` rather than
// doing `instanceof` checks against a particular package.
//
// Two things protege-js does not provide are added here:
//   • OWLObjectInverseOf — an anonymous inverse object property expression.
//     Without it, `R⁻` cannot be represented at all, and HermiT's whole
//     treatment of inverse roles (pairwise blocking, role automata, mirrored
//     automata) depends on it.
//   • structural interning — the factory memoises every expression it builds,
//     so structurally equal expressions are `===`. HermiT gets this for free
//     from the OWL API's structural-equality entity stores; we need it because
//     normalization uses expressions as Map keys (`m_definitions`).
//
// For expressions that come from an *external* parser (protege-js) identity is
// not guaranteed, so all normalization maps key on `structuralKey(expr)`
// instead of the object itself. That works uniformly for both sources.
// ---------------------------------------------------------------------------

export const OWL_NS = 'http://www.w3.org/2002/07/owl#';
export const RDF_NS = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
export const RDFS_NS = 'http://www.w3.org/2000/01/rdf-schema#';
export const XSD_NS = 'http://www.w3.org/2001/XMLSchema#';

export const IRI_THING = OWL_NS + 'Thing';
export const IRI_NOTHING = OWL_NS + 'Nothing';
export const IRI_RDFS_LITERAL = RDFS_NS + 'Literal';
export const IRI_TOP_OBJECT_PROPERTY = OWL_NS + 'topObjectProperty';
export const IRI_BOTTOM_OBJECT_PROPERTY = OWL_NS + 'bottomObjectProperty';
export const IRI_TOP_DATA_PROPERTY = OWL_NS + 'topDataProperty';
export const IRI_BOTTOM_DATA_PROPERTY = OWL_NS + 'bottomDataProperty';
export const IRI_RDF_PLAIN_LITERAL = RDF_NS + 'PlainLiteral';
export const IRI_XSD_STRING = XSD_NS + 'string';

export const EntityType = Object.freeze({
  CLASS: 'Class',
  OBJECT_PROPERTY: 'ObjectProperty',
  DATA_PROPERTY: 'DataProperty',
  NAMED_INDIVIDUAL: 'NamedIndividual',
  DATATYPE: 'Datatype',
  ANNOTATION_PROPERTY: 'AnnotationProperty'
} as const);

/** Mirrors protege-js's ClassExpressionType, plus OBJECT_INVERSE_OF. */
export const ClassExpressionType = Object.freeze({
  OWL_CLASS: 'OWLClass',
  OBJECT_INVERSE_OF: 'ObjectInverseOf',
  OBJECT_INTERSECTION_OF: 'ObjectIntersectionOf',
  OBJECT_UNION_OF: 'ObjectUnionOf',
  OBJECT_COMPLEMENT_OF: 'ObjectComplementOf',
  OBJECT_SOME_VALUES_FROM: 'ObjectSomeValuesFrom',
  OBJECT_ALL_VALUES_FROM: 'ObjectAllValuesFrom',
  OBJECT_HAS_VALUE: 'ObjectHasValue',
  OBJECT_ONE_OF: 'ObjectOneOf',
  OBJECT_HAS_SELF: 'ObjectHasSelf',
  OBJECT_MIN_CARDINALITY: 'ObjectMinCardinality',
  OBJECT_MAX_CARDINALITY: 'ObjectMaxCardinality',
  OBJECT_EXACT_CARDINALITY: 'ObjectExactCardinality',
  DATA_SOME_VALUES_FROM: 'DataSomeValuesFrom',
  DATA_ALL_VALUES_FROM: 'DataAllValuesFrom',
  DATA_HAS_VALUE: 'DataHasValue',
  DATA_MIN_CARDINALITY: 'DataMinCardinality',
  DATA_MAX_CARDINALITY: 'DataMaxCardinality',
  DATA_EXACT_CARDINALITY: 'DataExactCardinality',
  DATA_INTERSECTION_OF: 'DataIntersectionOf',
  DATA_UNION_OF: 'DataUnionOf',
  DATA_COMPLEMENT_OF: 'DataComplementOf',
  DATA_ONE_OF: 'DataOneOf',
  DATATYPE: 'Datatype',
  DATATYPE_RESTRICTION: 'DatatypeRestriction'
} as const);

export const AxiomType = Object.freeze({
  DECLARATION: 'Declaration',
  SUBCLASS_OF: 'SubClassOf',
  EQUIVALENT_CLASSES: 'EquivalentClasses',
  DISJOINT_CLASSES: 'DisjointClasses',
  DISJOINT_UNION: 'DisjointUnion',
  SUB_OBJECT_PROPERTY_OF: 'SubObjectPropertyOf',
  SUB_PROPERTY_CHAIN_OF: 'SubObjectPropertyChainOf',
  EQUIVALENT_OBJECT_PROPERTIES: 'EquivalentObjectProperties',
  DISJOINT_OBJECT_PROPERTIES: 'DisjointObjectProperties',
  OBJECT_PROPERTY_DOMAIN: 'ObjectPropertyDomain',
  OBJECT_PROPERTY_RANGE: 'ObjectPropertyRange',
  INVERSE_OBJECT_PROPERTIES: 'InverseObjectProperties',
  FUNCTIONAL_OBJECT_PROPERTY: 'FunctionalObjectProperty',
  INVERSE_FUNCTIONAL_OBJECT_PROPERTY: 'InverseFunctionalObjectProperty',
  REFLEXIVE_OBJECT_PROPERTY: 'ReflexiveObjectProperty',
  IRREFLEXIVE_OBJECT_PROPERTY: 'IrreflexiveObjectProperty',
  SYMMETRIC_OBJECT_PROPERTY: 'SymmetricObjectProperty',
  ASYMMETRIC_OBJECT_PROPERTY: 'AsymmetricObjectProperty',
  TRANSITIVE_OBJECT_PROPERTY: 'TransitiveObjectProperty',
  SUB_DATA_PROPERTY_OF: 'SubDataPropertyOf',
  EQUIVALENT_DATA_PROPERTIES: 'EquivalentDataProperties',
  DISJOINT_DATA_PROPERTIES: 'DisjointDataProperties',
  DATA_PROPERTY_DOMAIN: 'DataPropertyDomain',
  DATA_PROPERTY_RANGE: 'DataPropertyRange',
  FUNCTIONAL_DATA_PROPERTY: 'FunctionalDataProperty',
  DATATYPE_DEFINITION: 'DatatypeDefinition',
  HAS_KEY: 'HasKey',
  SAME_INDIVIDUAL: 'SameIndividual',
  DIFFERENT_INDIVIDUALS: 'DifferentIndividuals',
  CLASS_ASSERTION: 'ClassAssertion',
  OBJECT_PROPERTY_ASSERTION: 'ObjectPropertyAssertion',
  NEGATIVE_OBJECT_PROPERTY_ASSERTION: 'NegativeObjectPropertyAssertion',
  DATA_PROPERTY_ASSERTION: 'DataPropertyAssertion',
  NEGATIVE_DATA_PROPERTY_ASSERTION: 'NegativeDataPropertyAssertion',
  ANNOTATION_ASSERTION: 'AnnotationAssertion',
  SUB_ANNOTATION_PROPERTY_OF: 'SubAnnotationPropertyOf',
  ANNOTATION_PROPERTY_DOMAIN: 'AnnotationPropertyDomain',
  ANNOTATION_PROPERTY_RANGE: 'AnnotationPropertyRange'
} as const);

/** Axiom types that carry no DL semantics and are skipped by normalization. */
export const NON_LOGICAL_AXIOM_TYPES = new Set<AxiomKind>([
  AxiomType.DECLARATION,
  AxiomType.ANNOTATION_ASSERTION,
  AxiomType.SUB_ANNOTATION_PROPERTY_OF,
  AxiomType.ANNOTATION_PROPERTY_DOMAIN,
  AxiomType.ANNOTATION_PROPERTY_RANGE
]);

export type EntityKind = typeof EntityType[keyof typeof EntityType];
export type ExpressionKind = typeof ClassExpressionType[keyof typeof ClassExpressionType];
export type AxiomKind = typeof AxiomType[keyof typeof AxiomType];
const ENTITY_EXPRESSION_TYPES = {
  Class: 'OWLClass', ObjectProperty: 'ObjectProperty', DataProperty: 'DataProperty',
  NamedIndividual: 'NamedIndividual', Datatype: 'Datatype', AnnotationProperty: 'AnnotationProperty'
} as const;
export interface IRIObject {readonly _iri: string}
export interface IRIEntity {getIRI(): IRIInput}
export type IRIInput = string | IRIObject | IRIEntity;
export type LexicalValue = string | number | boolean | bigint;
export interface LiteralLike {
  readonly lexicalValue: LexicalValue;
  readonly datatype?: IRIInput | null;
  readonly lang?: string | null;
  getDatatypeIRI?(): string;
  getLang?(): string | null;
}
export type LiteralInput = LexicalValue | LiteralLike;
export type Individual = OWLNamedIndividual | OWLAnonymousIndividual;
export type ObjectPropertyReference = (
  {readonly entityType: 'ObjectProperty'; readonly type?: 'ObjectProperty'} |
  {readonly type: 'ObjectProperty'; readonly entityType?: 'ObjectProperty'}
) & (
  {readonly iri: IRIInput} | {getIRI(): IRIInput}
);
export type ObjectPropertyExpression = ObjectPropertyReference | OWLObjectInverseOf;
export type ObjectCardinalityKind = 'ObjectMinCardinality' | 'ObjectMaxCardinality' | 'ObjectExactCardinality';
export type DataCardinalityKind = 'DataMinCardinality' | 'DataMaxCardinality' | 'DataExactCardinality';
export type ClassExpression = OWLClass | OWLObjectIntersectionOf | OWLObjectUnionOf | OWLObjectComplementOf |
  OWLObjectSomeValuesFrom | OWLObjectAllValuesFrom | OWLObjectHasValue | OWLObjectOneOf | OWLObjectHasSelf |
  OWLObjectCardinalityRestriction | OWLDataSomeValuesFrom | OWLDataAllValuesFrom | OWLDataHasValue | OWLDataCardinalityRestriction;
export type DataRange = OWLDatatype | OWLDataIntersectionOf | OWLDataUnionOf | OWLDataComplementOf | OWLDataOneOf | OWLDatatypeRestriction;
export type InternedExpression = Exclude<ClassExpression, OWLClass> | Exclude<DataRange, OWLDatatype> | OWLObjectInverseOf;
export type NativeExpression = ClassExpression | DataRange | ObjectPropertyExpression | OWLDataProperty | Individual;
export interface FacetInput {readonly facet: IRIInput | null; readonly value: LiteralInput}
export interface FacetRestriction {readonly facet: string | null; readonly value: OWLLiteral}
export interface OWLAnnotation {
  readonly property: IRIInput;
  readonly value: IRIInput | OWLLiteral | OWLAnonymousIndividual;
  readonly annotations?: readonly OWLAnnotation[];
}
export interface AxiomFields {
  Declaration: {entity: OWLEntity};
  SubClassOf: {subClass: ClassExpression; superClass: ClassExpression};
  EquivalentClasses: {classExpressions: readonly ClassExpression[]};
  DisjointClasses: {classExpressions: readonly ClassExpression[]};
  DisjointUnion: {owlClass: OWLClass; classExpressions: readonly ClassExpression[]};
  SubObjectPropertyOf: {subProperty: ObjectPropertyExpression; superProperty: ObjectPropertyExpression};
  SubObjectPropertyChainOf: {propertyChain: readonly ObjectPropertyExpression[]; superProperty: ObjectPropertyExpression};
  EquivalentObjectProperties: {properties: readonly ObjectPropertyExpression[]};
  DisjointObjectProperties: {properties: readonly ObjectPropertyExpression[]};
  ObjectPropertyDomain: {property: ObjectPropertyExpression; domain: ClassExpression};
  ObjectPropertyRange: {property: ObjectPropertyExpression; range: ClassExpression};
  InverseObjectProperties: {firstProperty: ObjectPropertyExpression; secondProperty: ObjectPropertyExpression};
  FunctionalObjectProperty: {property: ObjectPropertyExpression};
  InverseFunctionalObjectProperty: {property: ObjectPropertyExpression};
  ReflexiveObjectProperty: {property: ObjectPropertyExpression};
  IrreflexiveObjectProperty: {property: ObjectPropertyExpression};
  SymmetricObjectProperty: {property: ObjectPropertyExpression};
  AsymmetricObjectProperty: {property: ObjectPropertyExpression};
  TransitiveObjectProperty: {property: ObjectPropertyExpression};
  SubDataPropertyOf: {subProperty: OWLDataProperty; superProperty: OWLDataProperty};
  EquivalentDataProperties: {properties: readonly OWLDataProperty[]};
  DisjointDataProperties: {properties: readonly OWLDataProperty[]};
  DataPropertyDomain: {property: OWLDataProperty; domain: ClassExpression};
  DataPropertyRange: {property: OWLDataProperty; range: DataRange};
  FunctionalDataProperty: {property: OWLDataProperty};
  DatatypeDefinition: {datatype: OWLDatatype; dataRange: DataRange};
  HasKey: {classExpression: ClassExpression; propertyExpressions: readonly (ObjectPropertyExpression | OWLDataProperty)[]};
  SameIndividual: {individuals: readonly Individual[]};
  DifferentIndividuals: {individuals: readonly Individual[]};
  ClassAssertion: {classExpression: ClassExpression; individual: Individual};
  ObjectPropertyAssertion: {property: ObjectPropertyExpression; subject: Individual; object: Individual};
  NegativeObjectPropertyAssertion: {property: ObjectPropertyExpression; subject: Individual; object: Individual};
  DataPropertyAssertion: {property: OWLDataProperty; subject: Individual; object: OWLLiteral; literal: OWLLiteral};
  NegativeDataPropertyAssertion: {property: OWLDataProperty; subject: Individual; object: OWLLiteral; literal: OWLLiteral};
  AnnotationAssertion: {property: IRIInput; subject: IRIInput | OWLAnonymousIndividual; value: IRIInput | OWLLiteral | OWLAnonymousIndividual};
  SubAnnotationPropertyOf: {subProperty: IRIInput; superProperty: IRIInput};
  AnnotationPropertyDomain: {property: IRIInput; domain: IRIInput};
  AnnotationPropertyRange: {property: IRIInput; range: IRIInput};
}
export type Axiom<K extends AxiomKind = AxiomKind> = {[Tag in K]: OWLAxiom<Tag> & AxiomFields[Tag]}[K];

// ===========================================================================
// IRI / literal
// ===========================================================================

/**
 * Accepts an IRI object, a string, or an entity, and returns the IRI string.
 *
 * Entity-aware on purpose: `OWLEntity.toString()` returns the SHORT form in
 * both this module and protege-js, so falling back to `toString()` for an
 * entity would silently yield `integer` instead of
 * `http://www.w3.org/2001/XMLSchema#integer`.
 */
export class OWLLiteral {
  readonly lexicalValue: string; readonly datatype: IRIInput | null; readonly lang: string | null;
  constructor(lexicalValue: LexicalValue, datatype: IRIInput | null = null, lang: string | null = null) {
    this.lexicalValue = String(lexicalValue);
    this.datatype = datatype; // OWLDatatype | IRI-string | null
    this.lang = lang || null;
  }
  getLiteral() { return this.lexicalValue; }
  getLang() { return this.lang; }
  getDatatype() { return this.datatype; }
  /**
   * The effective datatype IRI.
   *
   * A language-tagged literal is an `rdf:PlainLiteral`. An UNTAGGED, UNTYPED
   * literal is an `xsd:string`: OWL 2 Syntax §2.3 gives `"abc"` the datatype
   * `xsd:string`, and OWL API's `getOWLLiteral(String)` builds it that way — so
   * HermiT's `convertLiteral` reaches its `else` branch and emits
   * `Constant.create("abc", xsd:string)`. Defaulting to `rdf:PlainLiteral`
   * instead made `"test"` and `"test"^^xsd:string` two DIFFERENT constants,
   * which is why HermiT's `EntailmentTest.testBlankWithDTs3` failed here.
   */
  getDatatypeIRI() {
    if (this.lang) return IRI_RDF_PLAIN_LITERAL;
    const dt = iriString(this.datatype);
    return dt || IRI_XSD_STRING;
  }
  isRDFPlainLiteral() { return !!this.lang || iriString(this.datatype) === IRI_RDF_PLAIN_LITERAL; }
  toString(): string {
    if (this.lang) return `"${this.lexicalValue}"@${this.lang}`;
    const dt = iriString(this.datatype);
    return dt ? `"${this.lexicalValue}"^^<${dt}>` : `"${this.lexicalValue}"`;
  }
}

// ===========================================================================
// Entities
// ===========================================================================

export class OWLEntity <K extends EntityKind = EntityKind> {
  readonly iri: string; readonly entityType: K; readonly type: typeof ENTITY_EXPRESSION_TYPES[K];
  constructor(iri: string, entityType: K) {
    this.iri = iri;
    this.entityType = entityType;
    // protege-js compatibility shims
    this.type = ENTITY_EXPRESSION_TYPES[entityType];
  }
  getIRI() { return this.iri; }
  getEntityType() { return this.entityType; }
  getShortForm(): string {
    const h = this.iri.lastIndexOf('#');
    if (h >= 0) return this.iri.slice(h + 1);
    const s = this.iri.lastIndexOf('/');
    return s >= 0 ? this.iri.slice(s + 1) : this.iri;
  }
  isOWLClass() { return this.entityType === EntityType.CLASS; }
  isOWLObjectProperty() { return this.entityType === EntityType.OBJECT_PROPERTY; }
  isOWLDataProperty() { return this.entityType === EntityType.DATA_PROPERTY; }
  isOWLNamedIndividual() { return this.entityType === EntityType.NAMED_INDIVIDUAL; }
  isOWLDatatype() { return this.entityType === EntityType.DATATYPE; }
  isOWLAnnotationProperty() { return this.entityType === EntityType.ANNOTATION_PROPERTY; }
  toString(): string { return this.getShortForm(); }
}

export class OWLClass extends OWLEntity<typeof EntityType.CLASS> {
  constructor(iri: string) { super(iri, EntityType.CLASS); }
}
export class OWLObjectProperty extends OWLEntity<typeof EntityType.OBJECT_PROPERTY> {
  constructor(iri: string) { super(iri, EntityType.OBJECT_PROPERTY); }
  isAnonymous() { return false; }
  getNamedProperty(): OWLObjectProperty { return this; }
  getInverseProperty(): ObjectPropertyExpression { return objectInverseOf(this); }
}
export class OWLDataProperty extends OWLEntity<typeof EntityType.DATA_PROPERTY> {
  constructor(iri: string) { super(iri, EntityType.DATA_PROPERTY); }
}
export class OWLAnnotationProperty extends OWLEntity<typeof EntityType.ANNOTATION_PROPERTY> {
  constructor(iri: string) { super(iri, EntityType.ANNOTATION_PROPERTY); }
}
export class OWLNamedIndividual extends OWLEntity<typeof EntityType.NAMED_INDIVIDUAL> {
  constructor(iri: string) { super(iri, EntityType.NAMED_INDIVIDUAL); }
  isAnonymous() { return false; }
}
export class OWLDatatype extends OWLEntity<typeof EntityType.DATATYPE> {
  constructor(iri: string) { super(iri, EntityType.DATATYPE); }
}

export class OWLAnonymousIndividual {
  readonly nodeId: string; readonly entityType: 'NamedIndividual';
  constructor(nodeId: string | number) {
    this.nodeId = String(nodeId).replace(/^_:/, '');
    this.entityType = EntityType.NAMED_INDIVIDUAL;
  }
  getNodeId() { return this.nodeId; }
  isAnonymous() { return true; }
  isOWLNamedIndividual() { return false; }
  getShortForm(): string { return this.nodeId; }
  toString(): string { return `_:${this.nodeId}`; }
}

/**
 * R⁻ — the anonymous inverse of an object property expression. protege-js has
 * no class for this; without it inverse roles cannot be represented.
 */
export class OWLObjectInverseOf {
  readonly type: 'ObjectInverseOf'; readonly property: ObjectPropertyExpression; readonly inverse: ObjectPropertyExpression;
  constructor(property: ObjectPropertyExpression) {
    this.type = ClassExpressionType.OBJECT_INVERSE_OF;
    this.property = property; // the expression being inverted
    this.inverse = property;  // OWL API calls the accessor getInverse()
  }
  isAnonymous() { return true; }
  getInverse() { return this.property; }
  getNamedProperty(): ObjectPropertyReference { return namedPropertyOf(this.property); }
  getInverseProperty(): ObjectPropertyExpression { return this.property; }
  getShortForm(): string { return `${propertyShortForm(namedPropertyOf(this.property))}⁻`; }
  toString(): string { return `ObjectInverseOf(${this.property})`; }
}

// ===========================================================================
// Anonymous class expressions / data ranges
// ===========================================================================

export class OWLObjectIntersectionOf {
  readonly type: 'ObjectIntersectionOf'; readonly operands: readonly ClassExpression[];
  constructor(operands: readonly ClassExpression[]) { this.type = ClassExpressionType.OBJECT_INTERSECTION_OF; this.operands = operands.slice(); }
  toString(): string { return `ObjectIntersectionOf(${this.operands.join(' ')})`; }
}
export class OWLObjectUnionOf {
  readonly type: 'ObjectUnionOf'; readonly operands: readonly ClassExpression[];
  constructor(operands: readonly ClassExpression[]) { this.type = ClassExpressionType.OBJECT_UNION_OF; this.operands = operands.slice(); }
  toString(): string { return `ObjectUnionOf(${this.operands.join(' ')})`; }
}
export class OWLObjectComplementOf {
  readonly type: 'ObjectComplementOf'; readonly operand: ClassExpression;
  constructor(operand: ClassExpression) { this.type = ClassExpressionType.OBJECT_COMPLEMENT_OF; this.operand = operand; }
  toString(): string { return `ObjectComplementOf(${this.operand})`; }
}
export class OWLObjectSomeValuesFrom {
  readonly type: 'ObjectSomeValuesFrom'; readonly property: ObjectPropertyExpression; readonly filler: ClassExpression;
  constructor(property: ObjectPropertyExpression, filler: ClassExpression) {
    this.type = ClassExpressionType.OBJECT_SOME_VALUES_FROM;
    this.property = property; this.filler = filler;
  }
  toString(): string { return `ObjectSomeValuesFrom(${this.property} ${this.filler})`; }
}
export class OWLObjectAllValuesFrom {
  readonly type: 'ObjectAllValuesFrom'; readonly property: ObjectPropertyExpression; readonly filler: ClassExpression;
  constructor(property: ObjectPropertyExpression, filler: ClassExpression) {
    this.type = ClassExpressionType.OBJECT_ALL_VALUES_FROM;
    this.property = property; this.filler = filler;
  }
  toString(): string { return `ObjectAllValuesFrom(${this.property} ${this.filler})`; }
}
export class OWLObjectHasValue {
  readonly type: 'ObjectHasValue'; readonly property: ObjectPropertyExpression; readonly value: Individual; readonly filler: Individual;
  constructor(property: ObjectPropertyExpression, value: Individual) {
    this.type = ClassExpressionType.OBJECT_HAS_VALUE;
    this.property = property; this.value = value; this.filler = value;
  }
  toString(): string { return `ObjectHasValue(${this.property} ${this.value})`; }
}
export class OWLObjectOneOf {
  readonly type: 'ObjectOneOf'; readonly operands: readonly Individual[]; readonly individuals: readonly Individual[];
  constructor(individuals: readonly Individual[]) {
    this.type = ClassExpressionType.OBJECT_ONE_OF;
    this.operands = individuals.slice();
    this.individuals = this.operands;
  }
  getIndividuals() { return this.operands; }
  toString(): string { return `ObjectOneOf(${this.operands.join(' ')})`; }
}
export class OWLObjectHasSelf {
  readonly type: 'ObjectHasSelf'; readonly property: ObjectPropertyExpression;
  constructor(property: ObjectPropertyExpression) { this.type = ClassExpressionType.OBJECT_HAS_SELF; this.property = property; }
  toString(): string { return `ObjectHasSelf(${this.property})`; }
}
/**
 * Covers min/max/exact and their qualified variants. protege-js uses the same
 * single class with a discriminating `type`.
 */
export class OWLObjectCardinalityRestriction <K extends ObjectCardinalityKind = ObjectCardinalityKind> {
  readonly type: K; readonly cardinality: number; readonly property: ObjectPropertyExpression; readonly filler: ClassExpression | null | undefined;
  constructor(type: K, cardinality: number, property: ObjectPropertyExpression, filler?: ClassExpression | null) {
    this.type = type;
    this.cardinality = cardinality;
    this.property = property;
    this.filler = filler;
  }
  getCardinality() { return this.cardinality; }
  getProperty() { return this.property; }
  getFiller() { return this.filler; }
  toString(): string { return `${this.type}(${this.cardinality} ${this.property} ${this.filler || ''})`; }
}

export class OWLDataSomeValuesFrom {
  readonly type: 'DataSomeValuesFrom'; readonly property: OWLDataProperty; readonly filler: DataRange;
  constructor(property: OWLDataProperty, filler: DataRange) {
    this.type = ClassExpressionType.DATA_SOME_VALUES_FROM;
    this.property = property; this.filler = filler;
  }
  toString(): string { return `DataSomeValuesFrom(${this.property} ${this.filler})`; }
}
export class OWLDataAllValuesFrom {
  readonly type: 'DataAllValuesFrom'; readonly property: OWLDataProperty; readonly filler: DataRange;
  constructor(property: OWLDataProperty, filler: DataRange) {
    this.type = ClassExpressionType.DATA_ALL_VALUES_FROM;
    this.property = property; this.filler = filler;
  }
  toString(): string { return `DataAllValuesFrom(${this.property} ${this.filler})`; }
}
export class OWLDataHasValue {
  readonly type: 'DataHasValue'; readonly property: OWLDataProperty; readonly value: OWLLiteral; readonly filler: OWLLiteral;
  constructor(property: OWLDataProperty, value: OWLLiteral) {
    this.type = ClassExpressionType.DATA_HAS_VALUE;
    this.property = property; this.value = value; this.filler = value;
  }
  toString(): string { return `DataHasValue(${this.property} ${this.value})`; }
}
export class OWLDataCardinalityRestriction <K extends DataCardinalityKind = DataCardinalityKind> {
  readonly type: K; readonly cardinality: number; readonly property: OWLDataProperty; readonly filler: DataRange | null | undefined;
  constructor(type: K, cardinality: number, property: OWLDataProperty, filler?: DataRange | null) {
    this.type = type;
    this.cardinality = cardinality;
    this.property = property;
    this.filler = filler;
  }
  getCardinality() { return this.cardinality; }
  getProperty() { return this.property; }
  getFiller() { return this.filler; }
  toString(): string { return `${this.type}(${this.cardinality} ${this.property} ${this.filler || ''})`; }
}

export class OWLDataIntersectionOf {
  readonly type: 'DataIntersectionOf'; readonly operands: readonly DataRange[];
  constructor(operands: readonly DataRange[]) { this.type = ClassExpressionType.DATA_INTERSECTION_OF; this.operands = operands.slice(); }
  toString(): string { return `DataIntersectionOf(${this.operands.join(' ')})`; }
}
export class OWLDataUnionOf {
  readonly type: 'DataUnionOf'; readonly operands: readonly DataRange[];
  constructor(operands: readonly DataRange[]) { this.type = ClassExpressionType.DATA_UNION_OF; this.operands = operands.slice(); }
  toString(): string { return `DataUnionOf(${this.operands.join(' ')})`; }
}
export class OWLDataComplementOf {
  readonly type: 'DataComplementOf'; readonly operand: DataRange; readonly dataRange: DataRange;
  constructor(operand: DataRange) {
    this.type = ClassExpressionType.DATA_COMPLEMENT_OF;
    this.operand = operand;
    this.dataRange = operand; // OWL API calls the accessor getDataRange()
  }
  getDataRange() { return this.operand; }
  toString(): string { return `DataComplementOf(${this.operand})`; }
}
export class OWLDataOneOf {
  readonly type: 'DataOneOf'; readonly operands: readonly OWLLiteral[]; readonly values: readonly OWLLiteral[];
  constructor(literals: readonly OWLLiteral[]) {
    this.type = ClassExpressionType.DATA_ONE_OF;
    this.operands = literals.slice();
    this.values = this.operands;
  }
  getValues() { return this.operands; }
  toString(): string { return `DataOneOf(${this.operands.join(' ')})`; }
}
export class OWLDatatypeRestriction {
  readonly type: 'DatatypeRestriction'; readonly datatype: OWLDatatype; readonly facetRestrictions: readonly FacetRestriction[];
  constructor(datatype: OWLDatatype, facetRestrictions?: readonly FacetInput[] | null) {
    this.type = ClassExpressionType.DATATYPE_RESTRICTION;
    this.datatype = datatype;
    this.facetRestrictions = (facetRestrictions || []).map(f => ({
      facet: iriString(f.facet),
      value: f.value instanceof OWLLiteral ? f.value : literalOf(f.value)
    }));
  }
  getDatatype() { return this.datatype; }
  getFacetRestrictions() { return this.facetRestrictions; }
  toString(): string {
    const fr = this.facetRestrictions.map(f => `${f.facet} ${f.value}`).join(' ');
    return `DatatypeRestriction(${this.datatype} ${fr})`;
  }
}

// ===========================================================================
// Axioms
// ===========================================================================

export class OWLAxiom <K extends AxiomKind = AxiomKind> {
  readonly axiomType: K; readonly annotations: OWLAnnotation[];
  constructor(axiomType: K) { this.axiomType = axiomType; this.annotations = []; }
  getAxiomType() { return this.axiomType; }
  getAnnotatedAxiom(annotations:Iterable<OWLAnnotation>):this {
    const merged=[...new Map([...this.annotations,...annotations].map(annotation=>[structuralKey(annotation),annotation])).values()];
    return Object.assign(new OWLAxiom(this.axiomType),this,{annotations:merged});
  }
  toString(): string { return `${this.axiomType}(${JSON.stringify(Object.keys(this))})`; }
}

function _axiom<K extends AxiomKind>(type: K, fields: AxiomFields[K]): OWLAxiom<K> & AxiomFields[K] {
  const a = new OWLAxiom(type);
  return Object.assign(a, fields);
}

// ===========================================================================
// Interning factory
// ===========================================================================

const _entityCache = new Map<string, OWLEntity>();
const _exprCache = new Map<string, InternedExpression>();
const _literalCache = new Map<string, OWLLiteral>();

function _internEntity<T extends OWLEntity>(ctor: new (iri: string) => T, iri: string): T {
  const key = `${ctor.name}|${iri}`;
  const cached = _entityCache.get(key);
  if (cached) {
    if (cached instanceof ctor) return cached;
    throw new TypeError('Entity interning invariant violated');
  }
  const entity = new ctor(iri); _entityCache.set(key, entity); return entity;
}

export function owlClass(iri: IRIInput) { return _internEntity(OWLClass, iriString(iri)); }
export function objectProperty(iri: IRIInput) { return _internEntity(OWLObjectProperty, iriString(iri)); }
export function dataProperty(iri: IRIInput) { return _internEntity(OWLDataProperty, iriString(iri)); }
export function annotationProperty(iri: IRIInput) { return _internEntity(OWLAnnotationProperty, iriString(iri)); }
export function namedIndividual(iri: IRIInput) { return _internEntity(OWLNamedIndividual, iriString(iri)); }
export function datatype(iri: IRIInput) { return _internEntity(OWLDatatype, iriString(iri)); }

const _anonIndividualCache = new Map<string, OWLAnonymousIndividual>();
export function anonymousIndividual(nodeId: string | number) {
  const id = String(nodeId).replace(/^_:/, '');
  let a = _anonIndividualCache.get(id);
  if (!a) { a = new OWLAnonymousIndividual(id); _anonIndividualCache.set(id, a); }
  return a;
}

export function literal(lexicalValue: LiteralInput, datatypeIri: IRIInput | null = null, lang: string | null = null): OWLLiteral {
  if (lexicalValue instanceof OWLLiteral) return lexicalValue;
  if (lexicalValue && typeof lexicalValue === 'object' && lexicalValue.lexicalValue !== undefined) {
    // Already a literal-shaped object (possibly from protege-js): normalise it.
    return literal(
      lexicalValue.lexicalValue,
      (lexicalValue.getDatatypeIRI && lexicalValue.getDatatypeIRI()) || iriString(lexicalValue.datatype),
      lexicalValue.lang || lexicalValue.getLang && lexicalValue.getLang()
    );
  }
  // `rdf:PlainLiteral` carries its language tag INSIDE the lexical form, as
  // `"abc@en-gb"`. OWL API parses that out at construction time, so HermiT never
  // sees the `@` — see `OWLDataFactoryInternalsImplNoCache.getOWLLiteral(String,
  // OWLDatatype)`:
  //
  //   if (datatype.isRDFPlainLiteral() || datatype.equals(LANGSTRING)) {
  //       int sep = lexicalValue.lastIndexOf('@');
  //       if (sep != -1) return getBasicLiteral(lex, lang, LANGSTRING);
  //       else           return getBasicLiteral(lexicalValue, XSDSTRING);
  //   }
  //
  // and `OWLLiteral.getLiteral()`'s contract: *"If the literal is of the form
  // `"abc@"^^rdf:PlainLiteral` then the return value will be `"abc"` (without
  // the language tag included)."* HermiT's own value space agrees —
  // `RDFPlainLiteralDatatypeHandler.parseLiteral` splits at `lastIndexOf('@')`
  // and maps an EMPTY tag to a bare `String`, i.e. the `xsd:string` data value.
  //
  // Skipping the split left `lexicalValue === 'abc@'` with
  // `isRDFPlainLiteral() === true`, so `convertLiteral` appended a second
  // separator and emitted `Constant("abc@@", rdf:PlainLiteral)` — a different
  // constant from both `"abc"` and `PL("abc","")`. That broke HermiT's
  // `ComplexConceptTest.testConceptWithDatatypes` and
  // `OWLReasonerTest.testGetDataPropertyValues`, which each assert the two
  // spellings denote ONE value.
  if (!lang && iriString(datatypeIri) === IRI_RDF_PLAIN_LITERAL) {
    const lex = String(lexicalValue);
    const sep = lex.lastIndexOf('@');
    // No separator at all ⇒ OWL API falls back to `xsd:string`.
    return sep === -1 ? literal(lex, IRI_XSD_STRING, null) : literal(lex.substring(0, sep), null, lex.substring(sep + 1));
  }
  // See OWLLiteral.getDatatypeIRI: untagged + untyped ⇒ xsd:string (OWL 2 §2.3).
  const dtIri = lang ? IRI_RDF_PLAIN_LITERAL : (iriString(datatypeIri) || IRI_XSD_STRING);
  const key = `${lexicalValue}|${lang || ''}|${dtIri}`;
  let l = _literalCache.get(key);
  if (!l) {
    l = new OWLLiteral(String(lexicalValue), lang ? null : datatype(dtIri), lang || null);
    _literalCache.set(key, l);
  }
  return l;
}
/** Alias used when the input may already be an OWLLiteral. */
export const literalOf = literal;

function _intern<T extends InternedExpression>(key: string, build: () => T, ctor: abstract new (...args: never[]) => NoInfer<T>): T {
  const cached = _exprCache.get(key);
  if (cached) {
    if (cached instanceof ctor) return cached;
    throw new TypeError('Expression interning invariant violated');
  }
  const expression = build(); _exprCache.set(key, expression); return expression;
}

export function objectInverseOf(property: ObjectPropertyExpression): ObjectPropertyExpression {
  if (isObjectInverseOf(property)) return namedPropertyOf(property);
  return _intern(`inv(${atomKey(property)})`, () => new OWLObjectInverseOf(property), OWLObjectInverseOf);
}

export function owlThing() { return owlClass(IRI_THING); }
export function owlNothing() { return owlClass(IRI_NOTHING); }
export function topDatatype() { return datatype(IRI_RDFS_LITERAL); }
export function topObjectProperty() { return objectProperty(IRI_TOP_OBJECT_PROPERTY); }
export function bottomObjectProperty() { return objectProperty(IRI_BOTTOM_OBJECT_PROPERTY); }
export function topDataProperty() { return dataProperty(IRI_TOP_DATA_PROPERTY); }
export function bottomDataProperty() { return dataProperty(IRI_BOTTOM_DATA_PROPERTY); }

/** n-ary connectives dedupe and sort their operands (like OWL API). */
function _normalizeNary<T extends ClassExpression | DataRange>(operands: readonly (T | null | undefined)[], _isDataSide: boolean): T[] {
  const byKey = new Map<string, T>();
  for (const op of operands) {
    if (op === null || op === undefined) continue;
    byKey.set(structuralKey(op), op);
  }
  const sorted = [...byKey.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return sorted.map(kv => kv[1]);
}

export function objectIntersectionOf(operands: readonly (ClassExpression | null | undefined)[]) {
  const ops = _normalizeNary(operands, false);
  if (ops.length === 0) return owlThing();
  if (ops.length === 1) return ops[0]!;
  const key = `and(${ops.map(structuralKey).join(',')})`;
  return _intern(key, () => new OWLObjectIntersectionOf(ops), OWLObjectIntersectionOf);
}

export function objectUnionOf(operands: readonly (ClassExpression | null | undefined)[]) {
  const ops = _normalizeNary(operands, false);
  if (ops.length === 0) return owlNothing();
  if (ops.length === 1) return ops[0]!;
  const key = `or(${ops.map(structuralKey).join(',')})`;
  return _intern(key, () => new OWLObjectUnionOf(ops), OWLObjectUnionOf);
}

export function objectComplementOf(operand: ClassExpression) {
  const key = `not(${structuralKey(operand)})`;
  return _intern(key, () => new OWLObjectComplementOf(operand), OWLObjectComplementOf);
}

export function objectSomeValuesFrom(property: ObjectPropertyExpression, filler: ClassExpression) {
  const key = `some(${atomKey(property)},${structuralKey(filler)})`;
  return _intern(key, () => new OWLObjectSomeValuesFrom(property, filler), OWLObjectSomeValuesFrom);
}
export function objectAllValuesFrom(property: ObjectPropertyExpression, filler: ClassExpression) {
  const key = `only(${atomKey(property)},${structuralKey(filler)})`;
  return _intern(key, () => new OWLObjectAllValuesFrom(property, filler), OWLObjectAllValuesFrom);
}
export function objectHasValue(property: ObjectPropertyExpression, value: Individual) {
  const key = `value(${atomKey(property)},${atomKey(value)})`;
  return _intern(key, () => new OWLObjectHasValue(property, value), OWLObjectHasValue);
}
export function objectOneOf(individuals: readonly Individual[]) {
  const inds = [...new Set(individuals.map(atomKey))].sort()
    .map(k => individuals.find(i => atomKey(i) === k)!);
  const key = `oneOf(${inds.map(atomKey).join(',')})`;
  return _intern(key, () => new OWLObjectOneOf(inds), OWLObjectOneOf);
}
export function objectHasSelf(property: ObjectPropertyExpression) {
  const key = `self(${atomKey(property)})`;
  return _intern(key, () => new OWLObjectHasSelf(property), OWLObjectHasSelf);
}

function _objectCard<K extends ObjectCardinalityKind>(type: K, cardinality: number, property: ObjectPropertyExpression, filler?: ClassExpression | null) {
  const f = filler === undefined || filler === null ? owlThing() : filler;
  const key = `card(${type},${cardinality},${atomKey(property)},${structuralKey(f)})`;
  return _intern(key, () => new OWLObjectCardinalityRestriction(type, cardinality, property, f), OWLObjectCardinalityRestriction);
}
export function objectMinCardinality(cardinality: number, property: ObjectPropertyExpression, filler?: ClassExpression | null) {
  return _objectCard(ClassExpressionType.OBJECT_MIN_CARDINALITY, cardinality, property, filler);
}
export function objectMaxCardinality(cardinality: number, property: ObjectPropertyExpression, filler?: ClassExpression | null) {
  return _objectCard(ClassExpressionType.OBJECT_MAX_CARDINALITY, cardinality, property, filler);
}
export function objectExactCardinality(cardinality: number, property: ObjectPropertyExpression, filler?: ClassExpression | null) {
  return _objectCard(ClassExpressionType.OBJECT_EXACT_CARDINALITY, cardinality, property, filler);
}

export function dataSomeValuesFrom(property: OWLDataProperty, filler: DataRange) {
  const key = `dsome(${atomKey(property)},${structuralKey(filler)})`;
  return _intern(key, () => new OWLDataSomeValuesFrom(property, filler), OWLDataSomeValuesFrom);
}
export function dataAllValuesFrom(property: OWLDataProperty, filler: DataRange) {
  const key = `donly(${atomKey(property)},${structuralKey(filler)})`;
  return _intern(key, () => new OWLDataAllValuesFrom(property, filler), OWLDataAllValuesFrom);
}
export function dataHasValue(property: OWLDataProperty, value: OWLLiteral) {
  const key = `dvalue(${atomKey(property)},${atomKey(value)})`;
  return _intern(key, () => new OWLDataHasValue(property, value), OWLDataHasValue);
}

function _dataCard<K extends DataCardinalityKind>(type: K, cardinality: number, property: OWLDataProperty, filler?: DataRange | null) {
  const f = filler === undefined || filler === null ? topDatatype() : filler;
  const key = `card(${type},${cardinality},${atomKey(property)},${structuralKey(f)})`;
  return _intern(key, () => new OWLDataCardinalityRestriction(type, cardinality, property, f), OWLDataCardinalityRestriction);
}
export function dataMinCardinality(cardinality: number, property: OWLDataProperty, filler?: DataRange | null) {
  return _dataCard(ClassExpressionType.DATA_MIN_CARDINALITY, cardinality, property, filler);
}
export function dataMaxCardinality(cardinality: number, property: OWLDataProperty, filler?: DataRange | null) {
  return _dataCard(ClassExpressionType.DATA_MAX_CARDINALITY, cardinality, property, filler);
}
export function dataExactCardinality(cardinality: number, property: OWLDataProperty, filler?: DataRange | null) {
  return _dataCard(ClassExpressionType.DATA_EXACT_CARDINALITY, cardinality, property, filler);
}

export function dataIntersectionOf(operands: readonly (DataRange | null | undefined)[]) {
  const ops = _normalizeNary(operands, true);
  if (ops.length === 0) return topDatatype();
  if (ops.length === 1) return ops[0]!;
  const key = `dand(${ops.map(structuralKey).join(',')})`;
  return _intern(key, () => new OWLDataIntersectionOf(ops), OWLDataIntersectionOf);
}
export function dataUnionOf(operands: readonly (DataRange | null | undefined)[]) {
  const ops = _normalizeNary(operands, true);
  if (ops.length === 0) return dataComplementOf(topDatatype());
  if (ops.length === 1) return ops[0]!;
  const key = `dor(${ops.map(structuralKey).join(',')})`;
  return _intern(key, () => new OWLDataUnionOf(ops), OWLDataUnionOf);
}
export function dataComplementOf(operand: DataRange) {
  const key = `dnot(${structuralKey(operand)})`;
  return _intern(key, () => new OWLDataComplementOf(operand), OWLDataComplementOf);
}
export function dataOneOf(literals: readonly OWLLiteral[]) {
  const ls = [...new Set(literals.map(atomKey))].sort()
    .map(k => literals.find(l => atomKey(l) === k)!);
  const key = `doneOf(${ls.map(atomKey).join(',')})`;
  return _intern(key, () => new OWLDataOneOf(ls), OWLDataOneOf);
}
export function datatypeRestriction(dt: OWLDatatype, facetRestrictions?: readonly FacetInput[] | null) {
  const frs = (facetRestrictions || []).map(f => ({
    facet: iriString(f.facet),
    value: literal(f.value)
  }));
  const key = `dtres(${atomKey(dt)},${frs.map(f => `${f.facet}:${atomKey(f.value)}`).sort().join(',')})`;
  return _intern(key, () => new OWLDatatypeRestriction(dt, frs), OWLDatatypeRestriction);
}

// ---- axiom constructors ----------------------------------------------------

export const subclassOf = (subClass: ClassExpression, superClass: ClassExpression) =>
  _axiom(AxiomType.SUBCLASS_OF, { subClass, superClass });
export const equivalentClasses = (classExpressions: readonly ClassExpression[]) =>
  _axiom(AxiomType.EQUIVALENT_CLASSES, { classExpressions: classExpressions.slice() });
export const disjointClasses = (classExpressions: readonly ClassExpression[]) =>
  _axiom(AxiomType.DISJOINT_CLASSES, { classExpressions: classExpressions.slice() });
export const disjointUnion = (owlClass: OWLClass, classExpressions: readonly ClassExpression[]) =>
  _axiom(AxiomType.DISJOINT_UNION, { owlClass, classExpressions: classExpressions.slice() });
export const classAssertion = (classExpression: ClassExpression, individual: Individual) =>
  _axiom(AxiomType.CLASS_ASSERTION, { classExpression, individual });
export const objectPropertyAssertion = (property: ObjectPropertyExpression, subject: Individual, object: Individual) =>
  _axiom(AxiomType.OBJECT_PROPERTY_ASSERTION, { property, subject, object });
export const negativeObjectPropertyAssertion = (property: ObjectPropertyExpression, subject: Individual, object: Individual) =>
  _axiom(AxiomType.NEGATIVE_OBJECT_PROPERTY_ASSERTION, { property, subject, object });
export const dataPropertyAssertion = (property: OWLDataProperty, subject: Individual, lit: OWLLiteral) =>
  _axiom(AxiomType.DATA_PROPERTY_ASSERTION, { property, subject, object: lit, literal: lit });
export const negativeDataPropertyAssertion = (property: OWLDataProperty, subject: Individual, lit: OWLLiteral) =>
  _axiom(AxiomType.NEGATIVE_DATA_PROPERTY_ASSERTION, { property, subject, object: lit, literal: lit });
export const sameIndividual = (individuals: readonly Individual[]) =>
  _axiom(AxiomType.SAME_INDIVIDUAL, { individuals: individuals.slice() });
export const differentIndividuals = (individuals: readonly Individual[]) =>
  _axiom(AxiomType.DIFFERENT_INDIVIDUALS, { individuals: individuals.slice() });
export const hasKey = (classExpression: ClassExpression, propertyExpressions: readonly (ObjectPropertyExpression | OWLDataProperty)[]) =>
  _axiom(AxiomType.HAS_KEY, { classExpression, propertyExpressions: propertyExpressions.slice() });
