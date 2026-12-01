import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
import {isRule} from './normalization-model.mjs';
import type {InputAxiom,NormalizationAxiom} from './normalization-model.mjs';
import type {DataRangeConverterOptions} from './OWLClausification.mjs';
import type {Atom} from '../model/Atom.mjs';
import type {ModelTerm,Individual,Constant} from '../model/Term.mjs';
import {hasExpressionType,expressionWithType} from './expression-kind.mjs';
export interface ReducedABoxOptions extends DataRangeConverterOptions {
 readonly allAtomicConcepts?: ReadonlySet<P.AtomicConcept>;
 readonly allAtomicObjectRoles?: ReadonlySet<P.AtomicRole>;
 readonly allAtomicDataRoles?: ReadonlySet<P.AtomicRole>;
}
import * as E from '../owl/OWLExpressions.mjs';
import * as P from '../model/DLPredicate.mjs';
import { createAtom } from '../model/Atom.mjs';
import { DataRangeConverter, getRoleAtom, getDataRoleAtom, getIndividual } from './OWLClausification.mjs';
// ---------------------------------------------------------------------------
// structural/ReducedABoxOnlyClausification.js
//
// Port of org.semanticweb.HermiT.structural.ReducedABoxOnlyClausification.
//
// A *restricted* clausifier used only by `Reasoner.flush()` when every pending
// change is an ABox assertion (or a declaration of an entity that already
// exists). In that situation the TBox/RBox clauses are untouched, so instead of
// re-running the whole normalization + clausification pipeline we translate the
// changed axioms straight into ground facts and splice them into the existing
// `DLOntology`.
//
// What it can translate — exactly the shapes that become ground facts:
//
//   SameIndividual(a,b,…)            → =(a,b) ∧ =(b,…)          [positive]
//   DifferentIndividuals(a,b,…)      → !=(a,b) ∧ …               [positive]
//   ClassAssertion(A, a)             → A(a)                      [positive]
//   ClassAssertion(Self(R), a)       → R(a,a)                    [positive]
//   ClassAssertion(∃R.{b}, a)        → R(a,b)                    [positive]
//   ClassAssertion(¬…, a)            → the same, negated         [negative]
//   ObjectPropertyAssertion(R,a,b)   → R(a,b)                    [positive]
//   NegativeObjectPropertyAssertion  → R(a,b)                    [negative]
//   DataPropertyAssertion(dp,a,"v")  → dp(a,"v")                 [positive]
//   NegativeDataPropertyAssertion    → dp(a,"v")                 [negative]
//
// Every class/property mentioned must ALREADY occur in the loaded ontology's
// signature: a fresh name would need a new clause (or at least a new signature
// entry that classification enumerates), which this path cannot produce. The
// caller (`Reasoner.canProcessPendingChangesIncrementally`) enforces that, and
// this class throws if it is violated anyway — a fresh name here is an internal
// error, not a user error.
//
// == Divergences from HermiT ==
//   • Literal → Constant conversion is delegated to `DataRangeConverter` (the
//     same helper the full clausifier uses) rather than reimplemented, so
//     `ignoreUnsupportedDatatypes` / `warningMonitor` behave identically on
//     both paths.
//   • `ClassAssertion(ObjectHasValue)` is accepted here (as in HermiT) even
//     though the full path's `FactClausifier` never sees it — `OWLNormalization`
//     rewrites it into an `ObjectPropertyAssertion` first. The incremental path
//     receives RAW axioms, so it must handle the un-normalized shape itself.
//   • `ClassAssertion(DataHasValue)` and `ClassAssertion(∃dp.{v})` are accepted
//     too, and rewritten to a data-property fact exactly as
//     `OWLNormalization._visitAxiom` does. HermiT REJECTS both here (they are
//     not `OWLObjectHasValue`), so such a change forces it to reload the whole
//     ontology. Accepting them is sound — it is the same rewrite the full path
//     performs — and strictly widens what can be flushed incrementally.
// ---------------------------------------------------------------------------

const T = E.ClassExpressionType;
const AT = E.AxiomType;

function internalError(what: string) {
  return new Error(`Internal error: ${what}`);
}

/** The IRI string of an OWL entity (`.iri` first, `getIRI()` as a fallback). */
function entityIRI(entity: E.IRIInput) {
  return E.iriString(entity);
}

class ReducedABoxOnlyClausification {
 readonly allAtomicConcepts: ReadonlySet<P.AtomicConcept>;
 readonly allAtomicObjectRoles: ReadonlySet<P.AtomicRole>;
 readonly allAtomicDataRoles: ReadonlySet<P.AtomicRole>;
 readonly dataRangeConverter: DataRangeConverter;
 readonly positiveFacts: Set<Atom>;
 readonly negativeFacts: Set<Atom>;
 readonly allIndividuals: Set<Individual>;

  /**
   * @param {object} options
   * @param {Set<object>} options.allAtomicConcepts  the loaded ontology's concept signature
   * @param {Set<object>} options.allAtomicObjectRoles
   * @param {Set<object>} options.allAtomicDataRoles
   * @param {Set<string>} [options.definedDatatypeIRIs]
   * @param {Set<object>} [options.allUnknownDatatypeRestrictions]
   * @param {boolean} [options.ignoreUnsupportedDatatypes]
   * @param {function(string):void} [options.warningMonitor]
   */
  constructor(options: ReducedABoxOptions = {}) {
    this.allAtomicConcepts = options.allAtomicConcepts || new Set();
    this.allAtomicObjectRoles = options.allAtomicObjectRoles || new Set();
    this.allAtomicDataRoles = options.allAtomicDataRoles || new Set();

    this.dataRangeConverter = new DataRangeConverter({
      warningMonitor: options.warningMonitor || null,
      definedDatatypeIRIs: options.definedDatatypeIRIs || new Set(),
      allUnknownDatatypeRestrictions: options.allUnknownDatatypeRestrictions || new Set(),
      ignoreUnsupportedDatatypes: !!options.ignoreUnsupportedDatatypes
    });

    /** @type {Set<object>} facts produced by the most recent `clausify` call */
    this.positiveFacts = new Set();
    /** @type {Set<object>} */
    this.negativeFacts = new Set();
    /** @type {Set<object>} every Individual term seen (accumulates across calls) */
    this.allIndividuals = new Set();
  }

  /**
   * Translate `axioms` into ground facts. The fact sets are CLEARED first, so
   * the result describes exactly the axioms passed in — which is what lets the
   * caller `add` them for an addition and `remove` them for a removal.
   *
   * @param {Iterable<object>} axioms
   */
  clausify(axioms: Iterable<InputAxiom>) {
    this.positiveFacts.clear();
    this.negativeFacts.clear();
    for (const axiom of axioms || []) this._visit(axiom);
    return this;
  }

  getPositiveFacts() { return this.positiveFacts; }
  getNegativeFacts() { return this.negativeFacts; }
  getAllIndividuals() { return this.allIndividuals; }

  // ---- atom builders (signature-checked) ------------------------------------

  /** `A(term)` — throws if `A` is not in the loaded concept signature. */
  _conceptAtom(owlClass: E.OWLClass, term: ModelTerm) {
    const concept = P.internAtomicConcept(entityIRI(owlClass));
    if (!this.allAtomicConcepts.has(concept)) {
      throw internalError(
        'fresh classes in class assertions are not compatible with incremental ABox loading!');
    }
    return createAtom(concept, term);
  }

  /** `R(first, second)` for an object property expression (inverses swap args). */
  _objectRoleAtom(objectProperty: E.ObjectPropertyExpression, first: ModelTerm, second: ModelTerm) {
    const atom = getRoleAtom(objectProperty, first, second);
    if (!(atom.dlPredicate instanceof P.AtomicRole) || !this.allAtomicObjectRoles.has(atom.dlPredicate)) {
      throw internalError(
        'fresh properties in property assertions are not compatible with incremental ABox loading!');
    }
    return atom;
  }

  /** `dp(first, second)` for a data property. */
  _dataRoleAtom(dataProperty: E.OWLDataProperty, first: ModelTerm, second: Constant) {
    const atom = getDataRoleAtom(dataProperty, first, second);
    if (!(atom.dlPredicate instanceof P.AtomicRole) || !this.allAtomicDataRoles.has(atom.dlPredicate)) {
      throw internalError(
        'fresh properties in property assertions are not compatible with incremental ABox loading!');
    }
    return atom;
  }

  /** OWLIndividual → Individual term, recorded in `allIndividuals`. */
  _individual(individual: E.Individual) {
    const ind = getIndividual(individual);
    this.allIndividuals.add(ind);
    return ind;
  }

  // ---- axiom dispatch --------------------------------------------------------

  _visit(axiom: InputAxiom) {
    if(isRule(axiom))throw internalError('invalid axiom type for ABox updates (SWRLRule).');
    switch (axiom.axiomType) {
      case AT.SAME_INDIVIDUAL: {
        const individuals = axiom.individuals;
        for (let i = 0; i < individuals.length - 1; i++) {
          this.positiveFacts.add(createAtom(
            P.EQUALITY, this._individual(individuals[i] ?? (()=>{throw internalError('Missing individual');})()), this._individual(individuals[i + 1] ?? (()=>{throw internalError('Missing individual');})())));
        }
        return;
      }
      case AT.DIFFERENT_INDIVIDUALS: {
        const individuals = axiom.individuals;
        for (let i = 0; i < individuals.length; i++) {
          for (let j = i + 1; j < individuals.length; j++) {
            this.positiveFacts.add(createAtom(
              P.INEQUALITY, this._individual(individuals[i] ?? (()=>{throw internalError('Missing individual');})()), this._individual(individuals[j] ?? (()=>{throw internalError('Missing individual');})())));
          }
        }
        return;
      }
      case AT.CLASS_ASSERTION:
        this._visitClassAssertion(axiom);
        return;
      case AT.OBJECT_PROPERTY_ASSERTION:
        this.positiveFacts.add(this._objectRoleAtom(
          axiom.property, this._individual(axiom.subject), this._individual(axiom.object)));
        return;
      case AT.NEGATIVE_OBJECT_PROPERTY_ASSERTION:
        this.negativeFacts.add(this._objectRoleAtom(
          axiom.property, this._individual(axiom.subject), this._individual(axiom.object)));
        return;
      case AT.DATA_PROPERTY_ASSERTION:
        this.positiveFacts.add(this._dataRoleAtom(
          axiom.property,
          this._individual(axiom.subject),
          this.dataRangeConverter.convertLiteral(E.assertionLiteral(axiom))));
        return;
      case AT.NEGATIVE_DATA_PROPERTY_ASSERTION:
        this.negativeFacts.add(this._dataRoleAtom(
          axiom.property,
          this._individual(axiom.subject),
          this.dataRangeConverter.convertLiteral(E.assertionLiteral(axiom))));
        return;
      default:
        throw internalError(`invalid axiom type for ABox updates (${axiom.axiomType}).`);
    }
  }

  /**
   * `ClassAssertion(D, a)`. `D` must be one of the shapes that normalize to a
   * single ground atom; anything else needs a clause and is rejected.
   */
  _visitClassAssertion(axiom: NormalizationAxiom<typeof S.ClassAssertion>) {
    const description = axiom.classExpression;
    const individual = this._individual(axiom.individual);
    const positive = this._classAssertionAtom(description, individual);
    if (positive !== null) this.positiveFacts.add(positive);
    else this.negativeFacts.add(this._negatedClassAssertionAtom(description, individual));
  }

  /** @returns {object|null} the positive atom, or null when `D` is a negation */
  _classAssertionAtom(description: E.ClassExpression, individual: Individual) {

    if (hasExpressionType(description,T.OWL_CLASS)) return this._conceptAtom(description, individual);
    if (hasExpressionType(description,T.OBJECT_HAS_SELF)) {
      return this._objectRoleAtom(description.property, individual, individual);
    }
    if (hasExpressionType(description,T.OBJECT_HAS_VALUE)) {
      return this._objectRoleAtom(
        description.property, individual, this._individual(description.filler));
    }
    if (hasExpressionType(description,T.DATA_HAS_VALUE)) {
      return this._dataRoleAtom(
        description.property,
        individual,
        this.dataRangeConverter.convertLiteral(
          E.literal(description.value !== undefined ? description.value : description.filler)));
    }
    if (hasExpressionType(description,T.DATA_SOME_VALUES_FROM)) {
      const filler = description.filler;
      if (hasExpressionType(filler,T.DATA_ONE_OF) && filler.values.length === 1) {
        return this._dataRoleAtom(
          description.property,
          individual,
          this.dataRangeConverter.convertLiteral(E.literal(filler.values[0] ?? (()=>{throw internalError('Missing data oneOf literal');})())));
      }
    }
    if (hasExpressionType(description,T.OBJECT_COMPLEMENT_OF)) return null;
    throw internalError('invalid normal form for ABox updates.');
  }

  /** The atom for `¬D`, i.e. the negative fact of `ClassAssertion(¬D, a)`. */
  _negatedClassAssertionAtom(description: E.ClassExpression, individual: Individual) {
    const operand = E.operandOf(expressionWithType(description,T.OBJECT_COMPLEMENT_OF));

    if (hasExpressionType(operand,T.OWL_CLASS)) return this._conceptAtom(operand, individual);
    if (hasExpressionType(operand,T.OBJECT_HAS_SELF)) return this._objectRoleAtom(operand.property, individual, individual);
    if (hasExpressionType(operand,T.OBJECT_HAS_VALUE)) {
      return this._objectRoleAtom(operand.property, individual, this._individual(operand.filler));
    }
    throw internalError('invalid normal form for ABox updates (class assertion with negated class).');
  }
}

/**
 * The axiom types this clausifier can translate — i.e. HermiT's
 * `OWLIndividualAxiom`. Exported so `Reasoner.canProcessPendingChangesIncrementally`
 * and this class can never disagree about what is an ABox axiom.
 */
const INDIVIDUAL_AXIOM_TYPES: ReadonlySet<string|number> = Object.freeze(new Set([
  AT.SAME_INDIVIDUAL,
  AT.DIFFERENT_INDIVIDUALS,
  AT.CLASS_ASSERTION,
  AT.OBJECT_PROPERTY_ASSERTION,
  AT.NEGATIVE_OBJECT_PROPERTY_ASSERTION,
  AT.DATA_PROPERTY_ASSERTION,
  AT.NEGATIVE_DATA_PROPERTY_ASSERTION
]));

/**
 * The class-expression shapes a `ClassAssertion` may carry and still be
 * translatable to a single ground fact. Mirrors the positive branches of
 * `_classAssertionAtom`; `OBJECT_COMPLEMENT_OF` wraps any of them and is
 * handled separately by `_negatedClassAssertionAtom`.
 *
 * Used by `Reasoner.canProcessPendingChangesIncrementally`, so the gate and the
 * translator can never disagree about what is acceptable.
 */
const INCREMENTAL_CLASS_EXPRESSION_TYPES: ReadonlySet<string|number> = Object.freeze(new Set([
  T.OWL_CLASS,
  T.OBJECT_HAS_SELF,
  T.OBJECT_HAS_VALUE,
  T.DATA_HAS_VALUE,
  T.DATA_SOME_VALUES_FROM
]));

export {ReducedABoxOnlyClausification, INDIVIDUAL_AXIOM_TYPES, INCREMENTAL_CLASS_EXPRESSION_TYPES};
export default {ReducedABoxOnlyClausification, INDIVIDUAL_AXIOM_TYPES, INCREMENTAL_CLASS_EXPRESSION_TYPES};
