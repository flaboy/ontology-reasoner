import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
import {internAtMostDataRange} from '../model/AtMostDataRange.mjs';
import {internAtMostConcept} from '../model/AtMostConcept.mjs';
import type {DescriptionGraph} from '../model/DescriptionGraph.mjs';
import {validateDateTimeLiteral, validateDateTimeFacets} from '../datatypes/DateTimeValueSpace.mjs';
import {validateFloatingLiteral,validateFloatingFacets} from '../datatypes/FloatingValueSpace.mjs';
import {validateSequenceLiteral,validateSequenceFacets} from '../datatypes/SequenceValueSpace.mjs';
import {parseExact,exactRank,OWL_REAL} from '../datatypes/ExactNumeric.mjs';

// ---------------------------------------------------------------------------
// structural/OWLClausification.mts
//
// Port of org.semanticweb.HermiT.structural.OWLClausification.
//
// Turns a normalized `OWLAxioms` set into a `DLOntology`: a set of DL-clauses
// (head₁ ∨ … ∨ headₙ ← body₁ ∧ … ∧ bodyₘ) plus positive and negative ground
// facts.
//
// == Shape of the input ==
// After `OWLNormalization`, every concept inclusion is a DISJUNCTION whose
// members are drawn from a small restricted grammar:
//
//   A | ¬A | {a₁,…,aₙ} | ¬{a} | ∃R.C | ∀R.C | ∀R.¬{a} | Self(R) | ¬Self(R)
//   ≥n R.C | ≤n R.C | ∃dp.D | ∀dp.D | ≥n dp.D | ≤n dp.D
//
// with C ∈ {A, ¬A} and D a literal data range. That grammar is what makes the
// clausifier a flat visitor with no recursion into sub-expressions: each
// disjunct becomes exactly one head atom or one body atom, and the whole
// disjunction becomes one clause.
//
// Complex roles are handled by the role-automaton universal expansion before
// clausification. Role-chain materialization is not part of this frontend.
// ---------------------------------------------------------------------------

import * as E from '../owl/OWLExpressions.mjs';
import type {ClassExpression, DataRange, LiteralInput, LiteralLike, IRIInput, OWLDatatype, OWLDataProperty, OWLObjectOneOf, OWLDataOneOf, OWLDatatypeRestriction, OWLObjectSomeValuesFrom, OWLObjectAllValuesFrom, OWLObjectCardinalityRestriction, OWLDataSomeValuesFrom, OWLDataAllValuesFrom, OWLDataCardinalityRestriction, ObjectPropertyExpression, ObjectPropertyReference, Individual as OWLIndividual, Axiom} from '../owl/OWLExpressions.mjs';
import {OWLAxioms} from './OWLAxioms.mjs';
import type {Fact, DisjunctiveRule, ComplexObjectPropertyInclusion} from './OWLAxioms.mjs';
import {OWLNormalization, ontologyIRIOf} from './OWLNormalization.mjs';
import {BuiltInPropertyManager} from './BuiltInPropertyManager.mjs';
import {ObjectPropertyInclusionManager} from './ObjectPropertyInclusionManager.mjs';
import {OWLAxiomsExpressivity} from './OWLAxiomsExpressivity.mjs';
import {SWRLAtomType, isVariable, variableName} from './RuleNormalizer.mjs';
import type {SWRLAtom, RuleArgument} from '../owl/SWRLModel.mjs';
import {createAtom} from '../model/Atom.mjs';
import type {Atom} from '../model/Atom.mjs';
import {createDLClause} from '../model/DLClause.mjs';
import type {DLClause} from '../model/DLClause.mjs';
import {DLOntology} from '../model/DLOntology.mjs';
import {createVariable, createIndividual, createAnonymousIndividual, createConstant, createAnonymousConstant, X, Y as P_Y, Z as P_Z} from '../model/Term.mjs';
import type {Variable, Individual, Constant, ModelTerm} from '../model/Term.mjs';
import * as P from '../model/DLPredicate.mjs';
import {groupOf, GROUP} from '../datatypes/datatype-groups.mjs';
import {hasExpressionType, expressionWithType} from './expression-kind.mjs';
import type {OntologyInput, OntologyDocument, InputAxiom} from './normalization-model.mjs';
export type ClausificationInput = OntologyInput | readonly OntologyDocument[];
export interface ClausificationConfiguration {
  readonly warningMonitor?: ((message: string) => void) | null | undefined;
  readonly ignoreUnsupportedDatatypes?: boolean | undefined;
}
export interface DataRangeConverterOptions extends ClausificationConfiguration {
  readonly definedDatatypeIRIs?: Set<string>;
  readonly allUnknownDatatypeRestrictions?: Set<P.DatatypeRestriction>;
}
export interface ClausificationOptions {
  readonly descriptionGraphs?:Iterable<DescriptionGraph>;
  readonly ontologyIRI?: string | null;
  readonly firstReplacementIndex?: number;
}
export interface ClausificationResult {
  readonly dlOntology: DLOntology;
  readonly axioms: OWLAxioms;
  readonly objectPropertyInclusionManager: ObjectPropertyInclusionManager;
  readonly expressivity: OWLAxiomsExpressivity;
}

const T = E.ClassExpressionType;
const AT = E.AxiomType;

const INTERNAL_DEFDATA_PREFIX = 'internal:defdata#';
const INTERNAL_UNKNOWN_DATATYPE_PREFIX = 'internal:unknown-datatype#';
const KB_IRI = 'urn:hermit:kb';

function invalidNormalForm(what: string) {
  return new Error(`Internal error: invalid normal form (${what}).`);
}

// ===========================================================================
// Static translation helpers (HermiT's protected static methods)
// ===========================================================================

/**
 * A | ¬A  →  AtomicConcept(A) | AtomicNegationConcept(A).
 * Port of `getLiteralConcept`.
 */
export function getLiteralConcept(description: ClassExpression): P.LiteralConcept {
  if (hasExpressionType(description, T.OWL_CLASS)) return P.internAtomicConcept(E.iriString(description.iri || description.getIRI()));
  if (hasExpressionType(description, T.OBJECT_COMPLEMENT_OF)) {
    const internal = E.operandOf(description);
    if (!hasExpressionType(internal, T.OWL_CLASS)) throw invalidNormalForm('complement of non-class');
    return P.internAtomicConcept(E.iriString(internal.iri || internal.getIRI())).getNegation();
  }
  throw invalidNormalForm(`getLiteralConcept(${description})`);
}

/**
 * R  →  AtomicRole(R);  R⁻  →  InverseRole(AtomicRole(R)).
 * Port of `getRole`.
 */
export function getRole(objectPropertyExpression: ObjectPropertyExpression): P.Role {
  if (!E.isAnonymousProperty(objectPropertyExpression)) {
    const named = E.namedPropertyOf(objectPropertyExpression);
    return P.internAtomicRole(roleIRI(named), false);
  }
  const internal = E.namedPropertyOf(objectPropertyExpression);
  if (!internal || E.isAnonymousProperty(internal)) throw invalidNormalForm('nested inverse role');
  return P.internAtomicRole(roleIRI(internal), false).getInverse();
}

/** Port of `getAtomicRole` for data properties. */
export function getAtomicRole(dataPropertyExpression: OWLDataProperty): P.AtomicRole {
  if (!E.isDataProperty(dataPropertyExpression)) {
    throw invalidNormalForm(`getAtomicRole(${dataPropertyExpression})`);
  }
  return P.internAtomicRole(
    E.iriString(dataPropertyExpression.iri || dataPropertyExpression.getIRI()), true);
}

/**
 * `R(first, second)` — for an ANONYMOUS property (an inverse) the arguments are
 * SWAPPED and the named role is used, so `R⁻(X,Y)` becomes the atom `R(Y,X)`.
 * InverseRole therefore never reaches the extension tables.
 * Port of the OWLObjectPropertyExpression overload of `getRoleAtom`.
 */
export function getRoleAtom(objectProperty: ObjectPropertyExpression, first: ModelTerm, second: ModelTerm): Atom {
  if (!E.isAnonymousProperty(objectProperty)) {
    const named = E.namedPropertyOf(objectProperty);
    const role = P.internAtomicRole(roleIRI(named), false);
    return createAtom(role, first, second);
  }
  const internal = E.namedPropertyOf(objectProperty);
  if (!internal) throw new Error('Internal error: unsupported type of object property!');
  const role = P.internAtomicRole(roleIRI(internal), false);
  return createAtom(role, second, first);
}

/** Port of the OWLDataPropertyExpression overload of `getRoleAtom`. */
export function getDataRoleAtom(dataProperty: OWLDataProperty, first: ModelTerm, second: ModelTerm): Atom {
  return createAtom(getAtomicRole(dataProperty), first, second);
}

/** Port of `getIndividual`. */
export function getIndividual(individual: OWLIndividual & {getID?(): unknown}): Individual {
  const nodeId = 'nodeId' in individual ? individual.nodeId : undefined;
  const isAnon = typeof individual.isAnonymous === 'function' ? individual.isAnonymous() : nodeId !== undefined;
  if (isAnon) {
    const id = nodeId !== undefined ? nodeId : String((individual.getID && individual.getID()) || individual);
    return createAnonymousIndividual(id);
  }
  return createIndividual(individualIRI(individual));
}

/** Preserve field-before-getter identity when both are supplied. */
interface EntityIdentity {readonly iri?: IRIInput; getIRI?(): IRIInput}
function entityIRI(entity: EntityIdentity): string {
  if (entity.iri !== undefined) return E.iriString(entity.iri);
  if (entity.getIRI) return E.iriString(entity.getIRI());
  throw invalidNormalForm('entity IRI');
}
function individualIRI(individual: OWLIndividual & EntityIdentity): string {
  return entityIRI(individual);
}
function roleIRI(property: ObjectPropertyReference): string {
  if ('iri' in property && property.iri) return E.iriString(property.iri);
  if ('getIRI' in property) return E.iriString(property.getIRI());
  throw invalidNormalForm('object property IRI');
}

// ===========================================================================
// DataRangeConverter
// ===========================================================================

/**
 * Translates an OWL data range into a `LiteralDataRange` predicate.
 * Port of HermiT's inner class `DataRangeConverter`.
 */
export class DataRangeConverter {
  readonly warningMonitor: ((message: string) => void) | null;
  readonly definedDatatypeIRIs: Set<string>;
  readonly allUnknownDatatypeRestrictions: Set<P.DatatypeRestriction>;
  readonly ignoreUnsupportedDatatypes: boolean;
  /**
   * @param {object} [options]
   * @param {function(string):void} [options.warningMonitor]
   * @param {Set<string>} [options.definedDatatypeIRIs]
   * @param {Set<object>} [options.allUnknownDatatypeRestrictions]
   * @param {boolean} [options.ignoreUnsupportedDatatypes]
   */
  constructor(options: DataRangeConverterOptions = {}) {
    this.warningMonitor = options.warningMonitor || null;
    this.definedDatatypeIRIs = options.definedDatatypeIRIs || new Set();
    this.allUnknownDatatypeRestrictions = options.allUnknownDatatypeRestrictions || new Set();
    this.ignoreUnsupportedDatatypes = !!options.ignoreUnsupportedDatatypes;
  }

  /** @returns {object} a LiteralDataRange predicate */
  convertDataRange(dataRange: DataRange): P.DataRange;
  convertDataRange(dataRange: LiteralLike): Constant;
  convertDataRange(dataRange: DataRange | LiteralLike): P.DataRange | Constant {
    const t = E.exprType(dataRange);
    switch (t) {
      case T.DATATYPE:
        return this._convertDatatype(rangeWithType(dataRange, T.DATATYPE));
      case T.DATA_COMPLEMENT_OF:
        return this.convertDataRange(E.operandOf(rangeWithType(dataRange, T.DATA_COMPLEMENT_OF))).getNegation();
      case T.DATA_ONE_OF:
        return this._convertDataOneOf(rangeWithType(dataRange, T.DATA_ONE_OF));
      case T.DATATYPE_RESTRICTION:
        return this._convertDatatypeRestriction(rangeWithType(dataRange, T.DATATYPE_RESTRICTION));
      default:
        if ('lexicalValue' in dataRange && dataRange.lexicalValue !== undefined) return this.convertLiteral(dataRange);
        throw invalidNormalForm(`convertDataRange(${dataRange})`);
    }
  }

  _convertDatatype(object: OWLDatatype): P.DataRange {
    const datatypeURI = E.iriString(object.iri || object.getIRI());
    if (datatypeURI === P.IRI_LITERAL) return P.RDFS_LITERAL;
    if (datatypeURI.startsWith(INTERNAL_DEFDATA_PREFIX) || this.definedDatatypeIRIs.has(datatypeURI)) {
      return P.internInternalDatatype(datatypeURI);
    }
    const datatype = P.internDatatypeRestriction(datatypeURI, []);
    if (datatypeURI.startsWith(INTERNAL_UNKNOWN_DATATYPE_PREFIX)) {
      this.allUnknownDatatypeRestrictions.add(datatype);
    } else if (!this._isSupportedDatatype(datatypeURI)) {
      if (!this.ignoreUnsupportedDatatypes) {
        throw new UnsupportedDatatypeException(datatypeURI);
      }
      this._warn(`Ignoring unsupported datatype '${datatypeURI}'.`);
      this.allUnknownDatatypeRestrictions.add(datatype);
    }
    return datatype;
  }

  _convertDataOneOf(object: OWLDataOneOf): P.ConstantEnumeration {
    const constants = new Set<Constant>();
    for (const literal of E.operandsOf(object)) constants.add(this.convertLiteral(literal));
    return P.internConstantEnumeration([...constants]);
  }

  _convertDatatypeRestriction(object: OWLDatatypeRestriction): P.DataRange {
    const dt = object.datatype;
    if (!E.isDatatype(dt)) {
      throw new Error('Datatype restrictions are supported only on OWL datatypes.');
    }
    const datatypeURI = E.iriString(dt.iri || dt.getIRI());
    const facets = object.facetRestrictions || [];
    if (datatypeURI === P.IRI_LITERAL) {
      if (facets.length > 0) throw new Error('rdfs:Literal does not support any facets.');
      return P.RDFS_LITERAL;
    }
    const facetDescriptors = facets.map(f => {
      const value = this.convertLiteral(f.value);
      const facetIRI = E.iriString(f.facet);
      if (facetIRI === null) throw invalidNormalForm('datatype facet IRI');
      return {
        facetIRI,
        lexicalValue: value.lexicalValue,
        datatypeIRI: value.datatypeIRI
      };
    });
    if(exactRank(datatypeURI)!==null)for(const facet of facetDescriptors){
      if(!['minInclusive','minExclusive','maxInclusive','maxExclusive'].some(name=>facet.facetIRI===P.XSD+name))throw new TypeError('Unsupported exact numeric facet: '+facet.facetIRI);
      if(parseExact(facet.lexicalValue,facet.datatypeIRI??'')===null)throw new TypeError('Exact numeric facet requires an integer, decimal or rational bound');
    }
    validateSequenceFacets(datatypeURI,facetDescriptors);
    validateFloatingFacets(datatypeURI,facetDescriptors);
    validateDateTimeFacets(datatypeURI,facetDescriptors);
    const datatype = P.internDatatypeRestriction(datatypeURI, facetDescriptors);
    if (!this._isSupportedDatatype(datatypeURI)) {
      if (!this.ignoreUnsupportedDatatypes) throw new UnsupportedDatatypeException(datatypeURI);
      this._warn(`Ignoring unsupported datatype '${datatypeURI}'.`);
      this.allUnknownDatatypeRestrictions.add(datatype);
    }
    return datatype;
  }

  /** An OWLLiteral → a Constant term. */
  convertLiteral(object: LiteralInput): Constant {
    const lit = E.literal(object);
    try {
      if (lit.isRDFPlainLiteral && lit.isRDFPlainLiteral()) {
        // HermiT appends '@' + lang (empty when there is no language tag).
        const constant=createConstant(`${lit.lexicalValue}@${lit.lang || ''}`,E.IRI_RDF_PLAIN_LITERAL);validateSequenceLiteral(constant);validateFloatingLiteral(constant);return constant;
      }
      const dtIri = E.iriString(lit.getDatatypeIRI());
      if (dtIri === E.IRI_RDF_PLAIN_LITERAL) {
        const constant=createConstant(`${lit.lexicalValue}@${lit.lang || ''}`,E.IRI_RDF_PLAIN_LITERAL);validateSequenceLiteral(constant);validateFloatingLiteral(constant);return constant;
      }
      if (!this._isSupportedDatatype(dtIri)) throw new UnsupportedDatatypeException(dtIri);
      if(exactRank(dtIri)!==null&&(dtIri===OWL_REAL||parseExact(lit.lexicalValue,dtIri)===null))throw new TypeError('Malformed numeric literal: '+lit.lexicalValue+'^^'+dtIri);
      const constant=createConstant(lit.lexicalValue,dtIri);validateSequenceLiteral(constant);validateFloatingLiteral(constant);validateDateTimeLiteral(constant);return constant;
    } catch (err) {
      if (err instanceof UnsupportedDatatypeException && this.ignoreUnsupportedDatatypes) {
        this._warn(`Ignoring unsupported datatype '${lit}'.`);
        return createAnonymousConstant(lit.lexicalValue);
      }
      throw err;
    }
  }

  /**
   * Stand-in for HermiT's `DatatypeRegistry.validateDatatypeRestriction`: a
   * datatype is supported iff `DatatypeReasoning` knows its value space.
   */
  _isSupportedDatatype(iri: string): boolean {
    if (iri === P.IRI_LITERAL) return true;
    return groupOf(iri) !== GROUP.OTHER;
  }

  _warn(message: string): void {
    if (this.warningMonitor) this.warningMonitor(message);
  }
}

export class UnsupportedDatatypeException extends Error {
  constructor(iri: string) {
    super(`Unsupported datatype: ${iri}`);
    this.name = 'UnsupportedDatatypeException';
  }
}

// ===========================================================================
// NormalizedAxiomClausifier
// ===========================================================================

/**
 * Accumulates the head and body atoms of the clause for one concept inclusion.
 * Each disjunct of the inclusion is visited in turn; a positive disjunct
 * yields a head atom and a negative one a body atom.
 * Port of HermiT's inner class `NormalizedAxiomClausifier`.
 */
export class NormalizedAxiomClausifier {
  readonly dataRangeConverter: DataRangeConverter;
  readonly positiveFacts: Set<Atom>;
  readonly headAtoms: Atom[] = [];
  readonly bodyAtoms: Atom[] = [];
  yIndex = 0;
  zIndex = 0;
  constructor(dataRangeConverter: DataRangeConverter, positiveFacts: Set<Atom>) {
    this.dataRangeConverter = dataRangeConverter;
    this.positiveFacts = positiveFacts;
    this.yIndex = 0;
    this.zIndex = 0;
  }

  getDLClause() {
    const dlClause = createDLClause(this.headAtoms.slice(), this.bodyAtoms.slice());
    this.headAtoms.length = 0;
    this.bodyAtoms.length = 0;
    this.yIndex = 0;
    this.zIndex = 0;
    return dlClause;
  }

  ensureYNotZero() { if (this.yIndex === 0) this.yIndex++; }

  nextY() {
    const result = this.yIndex === 0 ? P_Y : createVariable(`Y${this.yIndex}`);
    this.yIndex++;
    return result;
  }

  nextZ() {
    const result = this.zIndex === 0 ? P_Z : createVariable(`Z${this.zIndex}`);
    this.zIndex++;
    return result;
  }

  /**
   * The internal concept naming a nominal, plus the ground fact asserting it.
   * Port of `getConceptForNominal`.
   */
  getConceptForNominal(individual: OWLIndividual) {
    const nodeId = 'nodeId' in individual ? individual.nodeId : undefined;
    const isAnon = typeof individual.isAnonymous === 'function' ? individual.isAnonymous() : nodeId !== undefined;
    const result = isAnon
      ? P.internAtomicConcept(`internal:anon#${nodeId}`)
      : P.internAtomicConcept(`internal:nom#${individualIRI(individual)}`);
    this.positiveFacts.add(createAtom(result, getIndividual(individual)));
    return result;
  }

  /** Visit one disjunct of a concept inclusion. */
  visit(description: ClassExpression): void {
    switch (E.exprType(description)) {
      case T.OWL_CLASS: {
        const view = expressionWithType(description, T.OWL_CLASS);
        this.headAtoms.push(createAtom(
          P.internAtomicConcept(E.iriString(view.iri || view.getIRI())), X));
        return;

      }

      case T.OBJECT_INTERSECTION_OF:
      case T.OBJECT_UNION_OF:
        throw invalidNormalForm(`connective in clause head: ${description}`);

      case T.OBJECT_COMPLEMENT_OF: {
        const view = expressionWithType(description, T.OBJECT_COMPLEMENT_OF);
        this._visitComplement(E.operandOf(view));
        return;

      }

      case T.OBJECT_ONE_OF: {
        const view = expressionWithType(description, T.OBJECT_ONE_OF);
        this._visitObjectOneOf(view);
        return;

      }

      case T.OBJECT_SOME_VALUES_FROM: {
        const view = expressionWithType(description, T.OBJECT_SOME_VALUES_FROM);
        this._visitObjectSomeValuesFrom(view);
        return;

      }

      case T.OBJECT_ALL_VALUES_FROM: {
        const view = expressionWithType(description, T.OBJECT_ALL_VALUES_FROM);
        this._visitObjectAllValuesFrom(view);
        return;

      }

      case T.OBJECT_HAS_VALUE:
        throw invalidNormalForm('ObjectHasValue should have been simplified');

      case T.OBJECT_HAS_SELF: {
        const view = expressionWithType(description, T.OBJECT_HAS_SELF);
        this.headAtoms.push(getRoleAtom(view.property, X, X));
        return;

      }

      case T.OBJECT_MIN_CARDINALITY: {
        const view = expressionWithType(description, T.OBJECT_MIN_CARDINALITY);
        this._visitObjectMinCardinality(view);
        return;

      }

      case T.OBJECT_MAX_CARDINALITY: {
        const view = expressionWithType(description, T.OBJECT_MAX_CARDINALITY);
        this._visitObjectMaxCardinality(view);
        return;

      }

      case T.OBJECT_EXACT_CARDINALITY:
        throw invalidNormalForm('ObjectExactCardinality should have been split');

      case T.DATA_SOME_VALUES_FROM: {
        const view = expressionWithType(description, T.DATA_SOME_VALUES_FROM);
        this._visitDataSomeValuesFrom(view);
        return;

      }

      case T.DATA_ALL_VALUES_FROM: {
        const view = expressionWithType(description, T.DATA_ALL_VALUES_FROM);
        this._visitDataAllValuesFrom(view);
        return;

      }

      case T.DATA_HAS_VALUE:
        throw invalidNormalForm('DataHasValue should have been simplified');

      case T.DATA_MIN_CARDINALITY: {
        const view = expressionWithType(description, T.DATA_MIN_CARDINALITY);
        this._visitDataMinCardinality(view);
        return;

      }

      case T.DATA_MAX_CARDINALITY: {
        const view = expressionWithType(description, T.DATA_MAX_CARDINALITY);
        this._visitDataMaxCardinality(view);
        return;

      }

      case T.DATA_EXACT_CARDINALITY:
        throw invalidNormalForm('DataExactCardinality should have been split');

      default:
        throw invalidNormalForm(`unhandled disjunct ${description}`);
    }
  }

  /** ¬D as a body atom. */
  _visitComplement(description: ClassExpression): void {
    if (hasExpressionType(description, T.OBJECT_HAS_SELF)) {
      this.bodyAtoms.push(getRoleAtom(description.property, X, X));
      return;
    }
    if (hasExpressionType(description, T.OBJECT_ONE_OF) && E.operandsOf(description).length === 1) {
      const individual = E.operandsOf(description)[0]!;
      this.bodyAtoms.push(createAtom(this.getConceptForNominal(individual), X));
      return;
    }
    if (!hasExpressionType(description, T.OWL_CLASS)) throw invalidNormalForm(`complement of ${description}`);
    this.bodyAtoms.push(createAtom(
      P.internAtomicConcept(E.iriString(description.iri || description.getIRI())), X));
  }

  /** {a₁,…,aₙ} as a head: X ≈ Z₁ ∨ … ∨ X ≈ Zₙ with internal:nom#ai(Zi) in the body. */
  _visitObjectOneOf(object: OWLObjectOneOf): void {
    for (const individual of E.operandsOf(object)) {
      const z = this.nextZ();
      const conceptForNominal = this.getConceptForNominal(individual);
      this.headAtoms.push(createAtom(P.EQUALITY, X, z));
      this.bodyAtoms.push(createAtom(conceptForNominal, z));
    }
  }

  _visitObjectSomeValuesFrom(object: OWLObjectSomeValuesFrom): void {
    const filler = object.filler;
    if (hasExpressionType(filler, T.OBJECT_ONE_OF)) {
      for (const individual of E.operandsOf(filler)) {
        const z = this.nextZ();
        this.bodyAtoms.push(createAtom(this.getConceptForNominal(individual), z));
        this.headAtoms.push(getRoleAtom(object.property, X, z));
      }
      return;
    }
    const toConcept = getLiteralConcept(filler);
    const onRole = getRole(object.property);
    const atLeastConcept = P.internAtLeastConcept(1, onRole, toConcept);
    if (!atLeastConcept.isAlwaysFalse()) this.headAtoms.push(createAtom(atLeastConcept, X));
  }

  _visitObjectAllValuesFrom(object: OWLObjectAllValuesFrom): void {
    const y = this.nextY();
    this.bodyAtoms.push(getRoleAtom(object.property, X, y));
    const filler = object.filler;
    if (hasExpressionType(filler, T.OWL_CLASS)) {
      const atomicConcept = P.internAtomicConcept(E.iriString(filler.iri || filler.getIRI()));
      if (!atomicConcept.isAlwaysFalse()) this.headAtoms.push(createAtom(atomicConcept, y));
    } else if (hasExpressionType(filler, T.OBJECT_ONE_OF)) {
      for (const individual of E.operandsOf(filler)) {
        const zInd = this.nextZ();
        this.bodyAtoms.push(createAtom(this.getConceptForNominal(individual), zInd));
        this.headAtoms.push(createAtom(P.EQUALITY, y, zInd));
      }
    } else if (hasExpressionType(filler, T.OBJECT_COMPLEMENT_OF)) {
      const operand = E.operandOf(filler);
      if (hasExpressionType(operand, T.OWL_CLASS)) {
        const internalAtomicConcept = P.internAtomicConcept(E.iriString(operand.iri || operand.getIRI()));
        if (!internalAtomicConcept.isAlwaysTrue()) this.bodyAtoms.push(createAtom(internalAtomicConcept, y));
      } else if (hasExpressionType(operand, T.OBJECT_ONE_OF) && E.operandsOf(operand).length === 1) {
        const individual = E.operandsOf(operand)[0]!;
        this.bodyAtoms.push(createAtom(this.getConceptForNominal(individual), y));
      } else {
        throw invalidNormalForm(`∀R.¬${operand}`);
      }
    } else {
      throw invalidNormalForm(`∀R.${filler}`);
    }
  }

  _visitObjectMinCardinality(object: OWLObjectCardinalityRestriction<typeof S.ObjectMinCardinality>): void {
    const toConcept = getLiteralConcept(E.cardinalityFiller(object, false));
    const onRole = getRole(object.property);
    const atLeastConcept = P.internAtLeastConcept(object.cardinality, onRole, toConcept);
    if (!atLeastConcept.isAlwaysFalse()) this.headAtoms.push(createAtom(atLeastConcept, X));
  }

  /**
   * ≤n R.C becomes the "at most" clause: n+1 distinct R-successors of X that
   * are all C must be pairwise equal. The extra Y variables are guarded by
   * node-id ordering atoms so the clause is deterministic.
   */
  _visitObjectMaxCardinality(object: OWLObjectCardinalityRestriction<typeof S.ObjectMaxCardinality>): void {
    const cardinality = object.cardinality;
    // Small clauses retain their source layout; large bounds have constant-size
    // definitional labels and are enforced against actual live successors.
    if(cardinality>32){this.headAtoms.push(createAtom(internAtMostConcept(cardinality,getRole(object.property),getLiteralConcept(E.cardinalityFiller(object,false))),X));return;}
    const onObjectProperty = object.property;
    const filler = E.cardinalityFiller(object, false);
    this.ensureYNotZero();

    let isPositive;
    let atomicConcept: P.AtomicConcept | null;
    if (hasExpressionType(filler, T.OWL_CLASS)) {
      isPositive = true;
      atomicConcept = P.internAtomicConcept(E.iriString(filler.iri || filler.getIRI()));
      if (atomicConcept.isAlwaysTrue()) atomicConcept = null;
    } else if (hasExpressionType(filler, T.OBJECT_COMPLEMENT_OF)) {
      const internal = E.operandOf(filler);
      if (!hasExpressionType(internal, T.OWL_CLASS)) throw invalidNormalForm(`≤n R.${filler}`);
      isPositive = false;
      atomicConcept = P.internAtomicConcept(E.iriString(internal.iri || internal.getIRI()));
      if (atomicConcept.isAlwaysFalse()) atomicConcept = null;
    } else {
      throw invalidNormalForm(`≤n R.${filler}`);
    }

    const onRole = getRole(onObjectProperty);
    const toConcept = getLiteralConcept(filler);
    const annotatedEquality = P.internAnnotatedEquality(cardinality, onRole, toConcept);

    const yVars: Variable[] = [];
    for (let i = 0; i <= cardinality; i++) {
      const y = this.nextY();
      yVars.push(y);
      this.bodyAtoms.push(getRoleAtom(onObjectProperty, X, y));
      if (atomicConcept !== null) {
        const atom = createAtom(atomicConcept, y);
        if (isPositive) this.bodyAtoms.push(atom);
        else this.headAtoms.push(atom);
      }
    }
    // Node ID comparisons are not needed for functionality axioms, whose
    // effect is simulated by the way the rules are applied.
    if (yVars.length > 2) {
      for (let i = 0; i < yVars.length - 1; i++) {
        this.bodyAtoms.push(createAtom(P.NODE_ID_LESS_EQUAL_THAN, yVars[i]!, yVars[i + 1]!));
      }
      this.bodyAtoms.push(createAtom(P.internNodeIDsAscendingOrEqual(yVars.length), ...yVars));
    }
    for (let i = 0; i < yVars.length; i++) {
      for (let j = i + 1; j < yVars.length; j++) {
        this.headAtoms.push(createAtom(annotatedEquality, yVars[i]!, yVars[j]!, X));
      }
    }
  }

  _visitDataSomeValuesFrom(object: OWLDataSomeValuesFrom): void {
    if (E.isBottomDataProperty(object.property)) return;
    const atomicRole = getAtomicRole(object.property);
    const literalRange = this.dataRangeConverter.convertDataRange(object.filler);
    const atLeastDataRange = P.internAtLeastDataRange(1, atomicRole, literalRange);
    if (!atLeastDataRange.isAlwaysFalse()) this.headAtoms.push(createAtom(atLeastDataRange, X));
  }

  _visitDataAllValuesFrom(object: OWLDataAllValuesFrom): void {
    const literalRange = this.dataRangeConverter.convertDataRange(object.filler);
    if (E.isTopDataProperty(object.property)) {
      if (literalRange.isAlwaysFalse()) return; // ⊤ ⊑ ⊥
    }
    const y = this.nextY();
    this.bodyAtoms.push(getDataRoleAtom(object.property, X, y));
    if ('isNegatedInternalDatatype' in literalRange && literalRange.isNegatedInternalDatatype()) {
      const negatedRange = literalRange.getNegation();
      if (!negatedRange.isAlwaysTrue()) this.bodyAtoms.push(createAtom(negatedRange, y));
    } else if (!literalRange.isAlwaysFalse()) {
      this.headAtoms.push(createAtom(literalRange, y));
    }
  }

  _visitDataMinCardinality(object: OWLDataCardinalityRestriction<typeof S.DataMinCardinality>): void {
    if (E.isBottomDataProperty(object.property) && object.cardinality !== 0) return;
    const atomicRole = getAtomicRole(object.property);
    const literalRange = this.dataRangeConverter.convertDataRange(
      E.cardinalityFiller(object, true));
    const atLeast = P.internAtLeastDataRange(object.cardinality, atomicRole, literalRange);
    if (!atLeast.isAlwaysFalse()) this.headAtoms.push(createAtom(atLeast, X));
  }

  _visitDataMaxCardinality(object: OWLDataCardinalityRestriction<typeof S.DataMaxCardinality>): void {
    const number = object.cardinality;
    if(number>32){this.headAtoms.push(createAtom(internAtMostDataRange(number,getAtomicRole(object.property),this.dataRangeConverter.convertDataRange(E.cardinalityFiller(object,true))),X));return;}
    const negatedDataRange = this.dataRangeConverter
      .convertDataRange(E.cardinalityFiller(object, true)).getNegation();
    this.ensureYNotZero();
    const yVars: Variable[] = [];
    for (let i = 0; i <= number; i++) {
      const y = this.nextY();
      yVars.push(y);
      this.bodyAtoms.push(getDataRoleAtom(object.property, X, y));
      if ('isNegatedInternalDatatype' in negatedDataRange && negatedDataRange.isNegatedInternalDatatype()) {
        const negated = negatedDataRange.getNegation();
        if (!negated.isAlwaysTrue()) this.bodyAtoms.push(createAtom(negated, y));
      } else if (!negatedDataRange.isAlwaysFalse()) {
        this.headAtoms.push(createAtom(negatedDataRange, y));
      }
    }
    for (let i = 0; i < yVars.length; i++) {
      for (let j = i + 1; j < yVars.length; j++) {
        this.headAtoms.push(createAtom(P.EQUALITY, yVars[i]!, yVars[j]!));
      }
    }
  }
}

// ===========================================================================
// NormalizedDataRangeAxiomClausifier
// ===========================================================================

/**
 * Port of HermiT's inner class `NormalizedDataRangeAxiomClausifier`: turns a
 * data-range inclusion (a disjunction of literal data ranges) into a clause
 * over a single concrete-node variable X.
 */
export class NormalizedDataRangeAxiomClausifier {
  readonly dataRangeConverter: DataRangeConverter;
  readonly definedDatatypeIRIs: ReadonlySet<string>;
  readonly headAtoms: Atom[] = [];
  readonly bodyAtoms: Atom[] = [];
  yIndex = 0;
  constructor(dataRangeConverter: DataRangeConverter, definedDatatypeIRIs: ReadonlySet<string>) {
    this.dataRangeConverter = dataRangeConverter;
    this.definedDatatypeIRIs = definedDatatypeIRIs;
    this.yIndex = 0;
  }

  getDLClause() {
    const dlClause = createDLClause(this.headAtoms.slice(), this.bodyAtoms.slice());
    this.headAtoms.length = 0;
    this.bodyAtoms.length = 0;
    this.yIndex = 0;
    return dlClause;
  }

  ensureYNotZero() { if (this.yIndex === 0) this.yIndex++; }

  nextY() {
    const result = this.yIndex === 0 ? P_Y : createVariable(`Y${this.yIndex}`);
    this.yIndex++;
    return result;
  }

  visit(dataRange: DataRange): void {
    const t = E.exprType(dataRange);
    switch (t) {
      case T.DATATYPE: {
        const literalRange = this.dataRangeConverter.convertDataRange(dataRange);
        this.headAtoms.push(createAtom(literalRange, X));
        return;
      }
      case T.DATA_INTERSECTION_OF:
      case T.DATA_UNION_OF:
        throw invalidNormalForm(`data-range connective: ${dataRange}`);

      case T.DATA_COMPLEMENT_OF: {
        const description = E.operandOf(expressionWithType(dataRange, T.DATA_COMPLEMENT_OF));
        const iri = E.isDatatype(description)
          ? E.iriString(description.iri || description.getIRI())
          : null;
        if (iri !== null && (iri.startsWith('internal:') || this.definedDatatypeIRIs.has(iri))) {
          this.bodyAtoms.push(createAtom(P.internInternalDatatype(iri), X));
          return;
        }
        const literalRange = this.dataRangeConverter.convertDataRange(dataRange);
        if ('isNegatedInternalDatatype' in literalRange && literalRange.isNegatedInternalDatatype()) {
          const negatedDatatype = literalRange.getNegation();
          if (!negatedDatatype.isAlwaysTrue()) this.bodyAtoms.push(createAtom(negatedDatatype, X));
        } else if (!literalRange.isAlwaysFalse()) {
          this.headAtoms.push(createAtom(literalRange, X));
        }
        return;
      }
      case T.DATA_ONE_OF: {
        const literalRange = this.dataRangeConverter.convertDataRange(dataRange);
        this.headAtoms.push(createAtom(literalRange, X));
        return;
      }
      case T.DATATYPE_RESTRICTION: {
        const literalRange = this.dataRangeConverter.convertDataRange(dataRange);
        this.headAtoms.push(createAtom(literalRange, X));
        return;
      }
      default:
        throw invalidNormalForm(`data range ${dataRange}`);
    }
  }
}

// ===========================================================================
// FactClausifier
// ===========================================================================

/** Port of HermiT's inner class `FactClausifier`. */
export class FactClausifier {
  readonly dataRangeConverter: DataRangeConverter;
  readonly positiveFacts: Set<Atom>;
  readonly negativeFacts: Set<Atom>;
  constructor(dataRangeConverter: DataRangeConverter, positiveFacts: Set<Atom>, negativeFacts: Set<Atom>) {
    this.dataRangeConverter = dataRangeConverter;
    this.positiveFacts = positiveFacts;
    this.negativeFacts = negativeFacts;
  }

  visit(fact: Fact): void {
    switch (fact.axiomType) {
      case AT.SAME_INDIVIDUAL: {
        const individuals = E.operandsOf(fact).length > 0 ? E.operandsOf(fact) : fact.individuals;
        for (let i = 0; i < individuals.length - 1; i++) {
          this.positiveFacts.add(createAtom(
            P.EQUALITY, getIndividual(individuals[i]!), getIndividual(individuals[i + 1]!)));
        }
        return;
      }
      case AT.DIFFERENT_INDIVIDUALS: {
        const individuals = E.operandsOf(fact).length > 0 ? E.operandsOf(fact) : fact.individuals;
        for (let i = 0; i < individuals.length; i++) {
          for (let j = i + 1; j < individuals.length; j++) {
            this.positiveFacts.add(createAtom(
              P.INEQUALITY, getIndividual(individuals[i]!), getIndividual(individuals[j]!)));
          }
        }
        return;
      }
      case AT.CLASS_ASSERTION:
        this._visitClassAssertion(fact);
        return;
      case AT.OBJECT_PROPERTY_ASSERTION:
        this.positiveFacts.add(getRoleAtom(
          fact.property, getIndividual(fact.subject), getIndividual(fact.object)));
        return;
      case AT.NEGATIVE_OBJECT_PROPERTY_ASSERTION:
        this.negativeFacts.add(getRoleAtom(
          fact.property, getIndividual(fact.subject), getIndividual(fact.object)));
        return;
      case AT.DATA_PROPERTY_ASSERTION: {
        const targetValue = this.dataRangeConverter.convertLiteral(E.assertionLiteral(fact));
        this.positiveFacts.add(getDataRoleAtom(
          fact.property, getIndividual(fact.subject), targetValue));
        return;
      }
      case AT.NEGATIVE_DATA_PROPERTY_ASSERTION: {
        const targetValue = this.dataRangeConverter.convertLiteral(E.assertionLiteral(fact));
        this.negativeFacts.add(getDataRoleAtom(
          fact.property, getIndividual(fact.subject), targetValue));
        return;
      }
      default:
        throw invalidNormalForm(`fact type ${factKind(fact)}`);
    }
  }

  _visitClassAssertion(object: Axiom<typeof S.ClassAssertion>): void {
    const description = object.classExpression;
    const individual = getIndividual(object.individual);

    if (hasExpressionType(description, T.OWL_CLASS)) {
      this.positiveFacts.add(createAtom(
        P.internAtomicConcept(E.iriString(description.iri || description.getIRI())), individual));
      return;
    }
    if (hasExpressionType(description, T.OBJECT_HAS_SELF)) {
      this.positiveFacts.add(getRoleAtom(description.property, individual, individual));
      return;
    }
    if (hasExpressionType(description, T.OBJECT_COMPLEMENT_OF)) {
      const operand = E.operandOf(description);
      if (hasExpressionType(operand, T.OWL_CLASS)) {
        this.negativeFacts.add(createAtom(
          P.internAtomicConcept(E.iriString(operand.iri || operand.getIRI())), individual));
        return;
      }
      if (hasExpressionType(operand, T.OBJECT_HAS_SELF)) {
        this.negativeFacts.add(getRoleAtom(operand.property, individual, individual));
        return;
      }
    }
    throw invalidNormalForm(`ClassAssertion(${description}, ${object.individual})`);
  }
}

// ===========================================================================
// NormalizedRuleClausifier
// ===========================================================================

/**
 * Port of HermiT's inner class `NormalizedRuleClausifier`. Role categories
 * propagate through connected rules; ordinary rules retain named-individual
 * guards while graph rules can bind anonymous graph vertices.
 */
function rulePropertyIRI(property:unknown):string{const iri=E.iriString(property);if(iri===null)throw new TypeError('Rule object property IRI required');return iri;}

export class NormalizedRuleClausifier {
  readonly objectPropertiesOccurringInOWLAxioms: ReadonlySet<ObjectPropertyReference>;
  readonly graphObjectProperties=new Set<string>();
  readonly nonGraphObjectProperties=new Set<string>();
  readonly dataRangeConverter: DataRangeConverter;
  readonly dlClauses: Set<DLClause>;
  readonly headAtoms: Atom[] = [];
  readonly bodyAtoms: Atom[] = [];
  readonly abstractVariables = new Set<Variable>();
  /**
   * @param {Set<object>} objectPropertiesOccurringInOWLAxioms
   * @param {DataRangeConverter} dataRangeConverter
   * @param {Set<object>} dlClauses
   */
  constructor(objectPropertiesOccurringInOWLAxioms: ReadonlySet<ObjectPropertyReference>, dataRangeConverter: DataRangeConverter, dlClauses: Set<DLClause>, descriptionGraphs:Iterable<DescriptionGraph>=[]) {
    this.objectPropertiesOccurringInOWLAxioms = objectPropertiesOccurringInOWLAxioms;
    for(const property of objectPropertiesOccurringInOWLAxioms)this.nonGraphObjectProperties.add(rulePropertyIRI(property));
    for(const graph of descriptionGraphs)for(let index=0;index<graph.getNumberOfEdges();index++)this.graphObjectProperties.add(graph.getEdge(index).atomicRole.iri);
    for(const property of this.graphObjectProperties)if(this.nonGraphObjectProperties.has(property))throw new TypeError('Mixing graph and non-graph object properties is not supported.');
    this.dataRangeConverter = dataRangeConverter;
    this.dlClauses = dlClauses;
  }

  processRules(rules: Iterable<DisjunctiveRule>): void {
    const unprocessed=[...rules];let changed=true;
    while(unprocessed.length&&changed){changed=false;for(let index=0;index<unprocessed.length;){
      const rule=unprocessed[index]!;const properties=[...rule.body,...rule.head].flatMap(atom=>atom.type===SWRLAtomType.OBJECT_PROPERTY?[rulePropertyIRI(E.namedPropertyOf(atom.property))]:[]);
      const graph=properties.some(property=>this.graphObjectProperties.has(property)),ordinary=properties.some(property=>this.nonGraphObjectProperties.has(property));
      if(graph&&ordinary)throw new TypeError('A SWRL rule mixes graph and non-graph object properties, which is not supported.');
      let undetermined=properties.some(property=>!this.graphObjectProperties.has(property)&&!this.nonGraphObjectProperties.has(property));
      if(undetermined&&(graph||ordinary)){const target=graph?this.graphObjectProperties:this.nonGraphObjectProperties;for(const property of properties)target.add(property);undetermined=false;}
      if(!undetermined){unprocessed.splice(index,1);this.clausify(rule,ordinary||properties.length===0);changed=true;}else index++;
    }}
    for(const rule of unprocessed)this.clausify(rule,true);
  }

  /**
   * @param {import('./OWLAxioms').DisjunctiveRule} rule
   * @param {boolean} restrictToNamed guard abstract variables with internal:nam#Named
   */
  clausify(rule: DisjunctiveRule, restrictToNamed: boolean): void {
    this.headAtoms.length = 0;
    this.bodyAtoms.length = 0;
    this.abstractVariables.clear();
    for (const atom of rule.body) this.bodyAtoms.push(this.visitAtom(atom));
    for (const atom of rule.head) this.headAtoms.push(this.visitAtom(atom));
    if (restrictToNamed) {
      for (const variable of this.abstractVariables) {
        this.bodyAtoms.push(createAtom(P.INTERNAL_NAMED, variable));
      }
    }
    this.dlClauses.add(createDLClause(this.headAtoms.slice(), this.bodyAtoms.slice()));
    this.headAtoms.length = 0;
    this.bodyAtoms.length = 0;
    this.abstractVariables.clear();
  }

  visitAtom(atom: SWRLAtom): Atom {
    switch (atom.type) {
      case SWRLAtomType.CLASS: {
        const predicate = atom.classExpression;
        if (!E.isNamedClass(predicate)) {
          throw new Error(
            'Internal error: SWRL rule class atoms should be normalized to contain only named classes, '
            + `but this class atom has a complex concept: ${predicate}`);
        }
        const variable = toVariable(atom.arg);
        this.abstractVariables.add(variable);
        return createAtom(P.internAtomicConcept(E.iriString(predicate.iri || predicate.getIRI())), variable);
      }
      case SWRLAtomType.DATA_RANGE: {
        const variable = toVariable(atom.arg);
        const literalRange = this.dataRangeConverter.convertDataRange(atom.dataRange);
        return createAtom(literalRange, variable);
      }
      case SWRLAtomType.OBJECT_PROPERTY: {
        const v1 = toVariable(atom.arg1);
        const v2 = toVariable(atom.arg2);
        this.abstractVariables.add(v1);
        this.abstractVariables.add(v2);
        return getRoleAtom(atom.property, v1, v2);
      }
      case SWRLAtomType.DATA_PROPERTY: {
        const v1 = toVariable(atom.arg1);
        const v2 = toVariable(atom.arg2);
        this.abstractVariables.add(v1);
        return getDataRoleAtom(atom.property, v1, v2);
      }
      case SWRLAtomType.SAME_AS:
        return createAtom(P.EQUALITY, toVariable(atom.arg1), toVariable(atom.arg2));
      case SWRLAtomType.DIFFERENT_FROM:
        return createAtom(P.INEQUALITY, toVariable(atom.arg1), toVariable(atom.arg2));
      default:
        throw new Error('Rules with SWRL built-in atoms are not yet supported.');
    }
  }
}

export function toVariable(argument: RuleArgument): Variable {
  if (isVariable(argument)) return createVariable(variableName(argument));
  throw new Error('Internal error: all arguments in a SWRL rule should have been normalized to variables.');
}

// ===========================================================================
// OWLClausification
// ===========================================================================

export class OWLClausification {
  readonly configuration: ClausificationConfiguration;
  /**
   * @param {object} [configuration]
   * @param {function(string):void} [configuration.warningMonitor]
   * @param {boolean} [configuration.ignoreUnsupportedDatatypes]
   */
  constructor(configuration: ClausificationConfiguration = {}) {
    this.configuration = configuration;
  }

  /**
   * The full HermiT front end: normalize → built-in properties → role
   * hierarchy → expressivity → clausify.
   *
   * @param {object|object[]} ontology a protege-js OWLOntology, or an array of axioms
   * @param {object} [options]
   * @param {number} [options.firstReplacementIndex]
   * @returns {{dlOntology: DLOntology, axioms: OWLAxioms,
   *            objectPropertyInclusionManager: ObjectPropertyInclusionManager,
   *            expressivity: OWLAxiomsExpressivity}}
   */
  preprocessAndClausify(ontology: ClausificationInput, options: ClausificationOptions = {}): ClausificationResult {
    const ontologyIRI = options.ontologyIRI
      || (ontology && !isInputArray(ontology) ? ontologyIRIOf(ontology) : null)
      || KB_IRI;

    const axioms = new OWLAxioms();
    const normalization = new OWLNormalization(axioms, options.firstReplacementIndex || 0);

    if(isInputArray(ontology)&&!isOntologyArray(ontology))normalization.processOntology(ontology);
    else {
      const roots=isOntologyArray(ontology)?ontology:[ontology],visited=new Set<OntologyDocument>();
      const visit=(document:OntologyDocument):void=>{if(visited.has(document))return;visited.add(document);normalization.processOntology(document);for(const imported of document.getImportsClosure?.()??[])visit(imported);};
      for(const root of roots)visit(root);
    }

    const builtInPropertyManager = new BuiltInPropertyManager();
    builtInPropertyManager.axiomatizeBuiltInPropertiesAsNeeded(axioms);

    // Computes axioms.complexObjectPropertyExpressions.
    const objectPropertyInclusionManager = new ObjectPropertyInclusionManager(axioms);
    objectPropertyInclusionManager.rewriteNegativeObjectPropertyAssertions(
      null, axioms, normalization.definitionsCount);
    objectPropertyInclusionManager.rewriteAxioms(null, axioms, 0);

    const axiomsExpressivity = new OWLAxiomsExpressivity(axioms);
    const dlOntology = this.clausify(ontologyIRI, axioms, axiomsExpressivity,options.descriptionGraphs);

    return { dlOntology, axioms, objectPropertyInclusionManager, expressivity: axiomsExpressivity };
  }

  /**
   * Port of HermiT's `clausify`.
   * @param {string} ontologyIRI
   * @param {OWLAxioms} axioms
   * @param {OWLAxiomsExpressivity} axiomsExpressivity
   * @returns {DLOntology}
   */
  clausify(ontologyIRI: string, axioms: OWLAxioms, axiomsExpressivity: OWLAxiomsExpressivity,descriptionGraphs:Iterable<DescriptionGraph>=[]): DLOntology {
    const graphs=[...descriptionGraphs];
    const dlClauses = new Set<DLClause>();
    const positiveFacts = new Set<Atom>();
    const negativeFacts = new Set<Atom>();
    const allUnknownDatatypeRestrictions = new Set<P.DatatypeRestriction>();

    const dataRangeConverter = new DataRangeConverter({
      warningMonitor: this.configuration.warningMonitor,
      definedDatatypeIRIs: axioms.definedDatatypesIRIs,
      allUnknownDatatypeRestrictions,
      ignoreUnsupportedDatatypes: this.configuration.ignoreUnsupportedDatatypes
    });

    // ---- simple role inclusions: R(X,Y) → S(X,Y) ----
    for (const inclusion of axioms.simpleObjectPropertyInclusions) {
      const subRoleAtom = getRoleAtom(inclusion[0], X, P_Y);
      const superRoleAtom = getRoleAtom(inclusion[1], X, P_Y);
      dlClauses.add(createDLClause([superRoleAtom], [subRoleAtom]));
    }

    // ---- data property inclusions ----
    for (const inclusion of axioms.dataPropertyInclusions) {
      const subProp = getDataRoleAtom(inclusion[0], X, P_Y);
      const superProp = getDataRoleAtom(inclusion[1], X, P_Y);
      dlClauses.add(createDLClause([superProp], [subProp]));
    }

    // ---- asymmetric: R(X,Y) ∧ R(Y,X) → ⊥ ----
    for (const objectPropertyExpression of axioms.asymmetricObjectProperties) {
      const roleAtom = getRoleAtom(objectPropertyExpression, X, P_Y);
      const inverseRoleAtom = getRoleAtom(objectPropertyExpression, P_Y, X);
      dlClauses.add(createDLClause([], [roleAtom, inverseRoleAtom]));
    }

    // ---- reflexive: ⊤(X) → R(X,X) ----
    for (const objectPropertyExpression of axioms.reflexiveObjectProperties) {
      const roleAtom = getRoleAtom(objectPropertyExpression, X, X);
      const bodyAtom = createAtom(P.THING, X);
      dlClauses.add(createDLClause([roleAtom], [bodyAtom]));
    }

    // ---- irreflexive: R(X,X) → ⊥ ----
    for (const objectPropertyExpression of axioms.irreflexiveObjectProperties) {
      dlClauses.add(createDLClause([], [getRoleAtom(objectPropertyExpression, X, X)]));
    }

    // ---- disjoint object properties ----
    for (const properties of axioms.disjointObjectProperties) {
      for (let i = 0; i < properties.length; i++) {
        for (let j = i + 1; j < properties.length; j++) {
          const atomI = getRoleAtom(properties[i]!, X, P_Y);
          const atomJ = getRoleAtom(properties[j]!, X, P_Y);
          dlClauses.add(createDLClause([], [atomI, atomJ]));
        }
      }
    }

    // ---- ⊥ data property ----
    if (_containsBottomDataProperty(axioms.dataProperties)) {
      dlClauses.add(createDLClause([], [createAtom(P.BOTTOM_DATA_ROLE, X, P_Y)]));
    }

    // ---- disjoint data properties: dp1(X,Y) ∧ dp2(X,Z) → Y ≠ Z ----
    for (const properties of axioms.disjointDataProperties) {
      for (let i = 0; i < properties.length; i++) {
        for (let j = i + 1; j < properties.length; j++) {
          const atomI = getDataRoleAtom(properties[i]!, X, P_Y);
          const atomJ = getDataRoleAtom(properties[j]!, X, P_Z);
          const atomIJ = createAtom(P.INEQUALITY, P_Y, P_Z);
          dlClauses.add(createDLClause([atomIJ], [atomI, atomJ]));
        }
      }
    }

    // ---- concept inclusions ----
    const clausifier = new NormalizedAxiomClausifier(dataRangeConverter, positiveFacts);
    for (const inclusion of axioms.conceptInclusions) {
      for (const description of inclusion) clausifier.visit(description);
      const dlClause = clausifier.getDLClause();
      dlClauses.add(dlClause.getSafeVersion(P.THING));
    }

    // ---- data range inclusions ----
    const dataRangeClausifier = new NormalizedDataRangeAxiomClausifier(
      dataRangeConverter, axioms.definedDatatypesIRIs);
    for (const inclusion of axioms.dataRangeInclusions) {
      for (const description of inclusion) dataRangeClausifier.visit(description);
      const dlClause = dataRangeClausifier.getDLClause();
      dlClauses.add(dlClause.getSafeVersion(P.RDFS_LITERAL));
    }

    // ---- keys ----
    for (const hasKey of axioms.hasKeys) dlClauses.add(clausifyKey(hasKey));

    // ---- facts ----
    const factClausifier = new FactClausifier(dataRangeConverter, positiveFacts, negativeFacts);
    for (const fact of axioms.facts) factClausifier.visit(fact);

    // ---- signature ----
    const atomicConcepts = new Set<P.AtomicConcept>();
    for (const owlClass of axioms.classes) {
      atomicConcepts.add(P.internAtomicConcept(entityIRI(owlClass)));
    }

    const individuals = new Set<Individual>();
    const tagNamedIndividuals = axioms.hasKeys.length > 0 || axioms.rules.length > 0;
    for (const owlIndividual of axioms.namedIndividuals) {
      // `getIndividual`, not `createIndividual`: the reasoner's query axioms
      // (and any ABox with blank nodes) put *anonymous* individuals into
      // `axioms.namedIndividuals`, and those have no IRI.
      const individual = getIndividual(owlIndividual);
      individuals.add(individual);
      // All named individuals are tagged with a concept, so that keys/rules are
      // only applied to them.
      if (tagNamedIndividuals && !individual.isAnonymous()) {
        positiveFacts.add(createAtom(P.INTERNAL_NAMED, individual));
      }
    }

    const atomicObjectRoles = new Set<P.AtomicRole>();
    for (const owlObjectProperty of axioms.objectProperties) {
      atomicObjectRoles.add(P.internAtomicRole(entityIRI(owlObjectProperty), false));
    }

    const complexObjectRoles = new Set<P.Role>();
    for (const objectPropertyExpression of axioms.complexObjectPropertyExpressions) {
      complexObjectRoles.add(getRole(objectPropertyExpression));
    }

    const atomicDataRoles = new Set<P.AtomicRole>();
    for (const owlDataProperty of axioms.dataProperties) {
      atomicDataRoles.add(getAtomicRole(owlDataProperty));
    }

    for(const graph of graphs)graph.produceStartDLClauses(dlClauses);

    // ---- SWRL rules ----
    if (axioms.rules.length > 0) {
      new NormalizedRuleClausifier(
        axioms.objectPropertiesOccurringInOWLAxioms, dataRangeConverter, dlClauses,graphs
      ).processRules(axioms.rules);
    }

    return new DLOntology({
      ontologyIRI,
      dlClauses: [...dlClauses],
      queryDLClauses: clausifyComplexObjectPropertyInclusions(axioms.complexObjectPropertyInclusions),
      positiveFacts: [...positiveFacts],
      negativeFacts: [...negativeFacts],
      atomicConcepts,
      atomicObjectRoles,
      complexObjectRoles,
      atomicDataRoles,
      allUnknownDatatypeRestrictions,
      hasUnknownDatatypeRestrictions: allUnknownDatatypeRestrictions.size > 0,
      definedDatatypesIRIs: axioms.definedDatatypesIRIs,
      individuals,
      hasInverseRoles: axiomsExpressivity.hasInverseRoles,
      hasAtMostRestrictions: axiomsExpressivity.hasAtMostRestrictions,
      hasNominals: axiomsExpressivity.hasNominals,
      hasDatatypes: axiomsExpressivity.hasDatatypes
    });
  }
}

function isInputArray(input: ClausificationInput): input is readonly InputAxiom[] | readonly OntologyDocument[] {
  return Array.isArray(input);
}
function isOntologyArray(input: ClausificationInput): input is readonly OntologyDocument[] {
  return isInputArray(input) && input.length > 0 && _looksLikeOntology(input[0]);
}
function _looksLikeOntology(x: InputAxiom | OntologyDocument | undefined): x is OntologyDocument {
  return x !== undefined && !('axiomType' in x)
    && (('getAxioms' in x && typeof x.getAxioms === 'function') || ('_axioms' in x && x._axioms !== undefined));
}

function _containsBottomDataProperty(dataProperties: Iterable<OWLDataProperty>) {
  for (const p of dataProperties) if (E.isBottomDataProperty(p)) return true;
  return false;
}

/**
 * Compile the finite-query RBox program; these clauses do not enter the reasoning tableau.
 *
 * `R1∘…∘Rn ⊑ S` becomes
 *
 *   R1(X,Y1) ∧ R2(Y1,Y2) ∧ … ∧ Rn(Yn-1,Yn) → S(X,Yn)
 *
 * which is exactly the hyperresolution rule that derives the S-edge whenever
 * the chain is present. Transitivity `R∘R ⊑ R` is the n = 2 special case.
 */
export function clausifyComplexObjectPropertyInclusions(complexObjectPropertyInclusions: Iterable<ComplexObjectPropertyInclusion>): DLClause[] {
  const clauses: DLClause[] = [];
  let index = 0;
  for (const inclusion of complexObjectPropertyInclusions) {
    const subs = inclusion.subObjectProperties;
    const sup = inclusion.superObjectProperty;
    if (subs.length === 0) continue;

    const bodyAtoms: Atom[] = [];
    let previous = X;
    const used: Variable[] = [];
    for (let i = 0; i < subs.length; i++) {
      const next = i === subs.length - 1
        ? createVariable(`W${index}`)
        : createVariable(`W${index}_${i + 1}`);
      bodyAtoms.push(getRoleAtom(subs[i]!, previous, next));
      used.push(next);
      previous = next;
    }
    const headAtom = getRoleAtom(sup, X, previous);
    clauses.push(createDLClause([headAtom], bodyAtoms));
    index++;
  }
  return clauses;
}

/**
 * Port of HermiT's `clausifyKey`.
 *
 * Key(C, dp₁ … dpₙ op₁ … opₘ) becomes
 *
 *   X1 ≈ X2 ∨ dp₁(X1,Y1) ≠ dp₁(X2,Y2) ∨ …
 *   ← internal:nam#Named(X1) ∧ internal:nam#Named(X2) ∧ C(X1) ∧ C(X2)
 *     ∧ op(X1,Yk) ∧ op(X2,Yk) ∧ internal:nam#Named(Yk) ∧ …
 */
export function clausifyKey(object: Axiom<typeof S.HasKey>): DLClause {
  const headAtoms: Atom[] = [];
  const bodyAtoms: Atom[] = [];
  const X1 = createVariable('X1');
  const X2 = createVariable('X2');

  headAtoms.push(createAtom(P.EQUALITY, X1, X2));
  // Keys only work on datatypes and named individuals.
  bodyAtoms.push(createAtom(P.INTERNAL_NAMED, X1));
  bodyAtoms.push(createAtom(P.INTERNAL_NAMED, X2));

  // After normalization the key's class expression is a concept name or the
  // negation of one.
  const description = object.classExpression;
  if (hasExpressionType(description, T.OWL_CLASS)) {
    if (!E.isOWLThing(description)) {
      const concept = P.internAtomicConcept(E.iriString(description.iri || description.getIRI()));
      bodyAtoms.push(createAtom(concept, X1));
      bodyAtoms.push(createAtom(concept, X2));
    }
  } else if (hasExpressionType(description, T.OBJECT_COMPLEMENT_OF)) {
    const internal = E.operandOf(description);
    if (!hasExpressionType(internal, T.OWL_CLASS)) throw invalidNormalForm('HasKey class expression');
    const concept = P.internAtomicConcept(E.iriString(internal.iri || internal.getIRI()));
    headAtoms.push(createAtom(concept, X1));
    headAtoms.push(createAtom(concept, X2));
  } else {
    throw invalidNormalForm('HasKey class expression');
  }

  // protege-js stores object and data properties in one flat array.
  const propertyExpressions = object.propertyExpressions || [];
  let yIndex = 1;
  for (const p of propertyExpressions) {
    if (E.isDataProperty(p)) {
      // Data properties go to the body with different variables; the head
      // gets an atom asserting inequality between the data values.
      const y = createVariable(`Y${yIndex++}`);
      bodyAtoms.push(getDataRoleAtom(p, X1, y));
      const y2 = createVariable(`Y${yIndex++}`);
      bodyAtoms.push(getDataRoleAtom(p, X2, y2));
      headAtoms.push(createAtom(P.INEQUALITY, y, y2));
    } else {
      // Object properties share one variable, and the key value must be named.
      const y = createVariable(`Y${yIndex++}`);
      bodyAtoms.push(getRoleAtom(p, X1, y));
      bodyAtoms.push(getRoleAtom(p, X2, y));
      bodyAtoms.push(createAtom(P.INTERNAL_NAMED, y));
    }
  }

  return createDLClause(headAtoms, bodyAtoms);
}

/**
 * Convenience wrapper matching HermiT's static entry point.
 * @returns {DLOntology}
 */
export function createDLOntology(ontology: ClausificationInput, configuration: ClausificationConfiguration = {}): DLOntology {
  return new OWLClausification(configuration).preprocessAndClausify(ontology).dlOntology;
}

function isRangeWithType<K extends DataRange['type']>(value: DataRange | LiteralLike, type: K): value is DataRange & {readonly type: K} {
  return E.exprType(value) === type;
}
function rangeWithType<K extends DataRange['type']>(value: DataRange | LiteralLike, type: K): DataRange & {readonly type: K} {
  if (isRangeWithType(value, type)) return value;
  throw invalidNormalForm('data-range visitor tag mismatch');
}

function factKind(fact: {readonly axiomType: string}): string { return fact.axiomType; }
