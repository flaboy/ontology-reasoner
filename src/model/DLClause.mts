import {atomInterningKey} from './Atom.mjs';
// ---------------------------------------------------------------------------
// model/DLClause.mts — the rule form the whole calculus runs on.
//
// Mirrors org.semanticweb.HermiT.model.DLClause:
//
//     body₁ ∧ … ∧ bodyₘ  →  head₁ ∨ … ∨ headₙ
//
//   n = 0 → firing the clause produces a clash (body unsatisfiable)
//   n = 1 → deterministic (Horn) consequence
//   n > 1 → disjunction: the tableau must branch (GroundDisjunction)
//
// getSafeVersion() enforces DL-safety: every head variable must also occur in
// the body; unsafe head variables get a guarding body atom (Thing / Literal).
// ---------------------------------------------------------------------------

import {TERM_KIND, createVariable} from './Term.mjs';
import type {Variable} from './Term.mjs';
import {AtomicConcept, AtomicNegationConcept, AtomicRole, InverseRole, AnnotatedEquality, AtLeastConcept, AtLeastDataRange, Equality, INTERNAL_NAMED, NodeIDLessEqualThan, NodeIDsAscendingOrEqual, LiteralDataRange, AtomicNegationDataRange,
  DatatypeRestriction, InternalDatatype, ConstantEnumeration} from './DLPredicate.mjs';
import type {Predicate, DataRange} from './DLPredicate.mjs';
import {createAtom} from './Atom.mjs';
import type {Atom} from './Atom.mjs';

export class DLClause {
  readonly headAtoms: readonly Atom[];
  readonly bodyAtoms: readonly Atom[];
  constructor(headAtoms: readonly Atom[], bodyAtoms: readonly Atom[]) {
    this.headAtoms = headAtoms;
    this.bodyAtoms = bodyAtoms;
  }

  getHeadLength() { return this.headAtoms.length; }
  getBodyLength() { return this.bodyAtoms.length; }
  getHeadAtom(i: number):Atom { const atom=this.headAtoms[i];if(atom===undefined)throw new RangeError('Unknown clause head atom');return atom; }
  getBodyAtom(i: number):Atom { const atom=this.bodyAtoms[i];if(atom===undefined)throw new RangeError('Unknown clause body atom');return atom; }

  /**
   * DL-safety: add a guarding body atom for every head variable that does not
   * occur in the body. `safeMakingPredicate` is AtomicConcept(owl:Thing) for
   * object-side clauses and the rdfs:Literal internal datatype (or a literal range) for data-side ones.
   */
  getSafeVersion(safeMakingPredicate: AtomicConcept | LiteralDataRange | InternalDatatype): DLClause {
    const unsafe = new Set<Variable>();
    for (const atom of this.headAtoms) {
      for (let i = 0; i < atom.getArity(); i++) {
        const v = atom.getArgumentVariable(i);
        if (v) unsafe.add(v);
      }
    }
    for (const atom of this.bodyAtoms) {
      for (let i = 0; i < atom.getArity(); i++) {
        const v = atom.getArgumentVariable(i);
        if (v) unsafe.delete(v);
      }
    }
    if (this.headAtoms.length === 0 && this.bodyAtoms.length === 0) {
      unsafe.add(createVariable('X'));
    }
    if (unsafe.size === 0) return this;
    const newBody = this.bodyAtoms.slice();
    for (const v of unsafe) newBody.push(createAtom(safeMakingPredicate, v));
    return createDLClause(this.headAtoms, newBody);
  }

  // ---- recognisers (used by classification & the tableau) -------------------

  /** Source GCI classification used by validated blocking; keys/role inclusions are separate. */
  isGeneralConceptInclusion(): boolean {
    if (this.headAtoms.length === 0) {
      if (this.bodyAtoms.length === 2 && this.bodyAtoms.every(atom => atom.getArity() === 2)) return false;
      if (this.bodyAtoms.some(atom => atom.getArity() !== 1 || !isDataRangePredicate(atom.dlPredicate))) return true;
    }
    for (const atom of this.headAtoms) {
      const predicate = atom.dlPredicate;
      if (predicate instanceof AtLeastConcept || predicate instanceof AtLeastDataRange
        || predicate instanceof AtomicConcept || predicate instanceof AtomicNegationConcept
        || predicate instanceof AnnotatedEquality || predicate instanceof NodeIDLessEqualThan
        || predicate instanceof NodeIDsAscendingOrEqual) return true;
      if (predicate instanceof Equality && this.bodyAtoms.some(body => body.getArity() === 1 && body.dlPredicate === INTERNAL_NAMED)) return false;
      if (isDataRangePredicate(predicate)) return this.bodyAtoms.some(body => body.getArity() === 2);
      if (predicate instanceof AtomicRole || predicate instanceof InverseRole) return false;
    }
    return false;
  }

  /** A(X) → B(X) — the cheap "told subsumer" form. */
  // Exact array-length and atom-arity checks justify the bounded index assertions below.
  isAtomicConceptInclusion() {
    if (this.bodyAtoms.length === 1 && this.headAtoms.length === 1) {
      const body = this.bodyAtoms[0]!;
      const head = this.headAtoms[0]!;
      if (body.getArity() === 1 && head.getArity() === 1
        && body.dlPredicate instanceof AtomicConcept
        && head.dlPredicate instanceof AtomicConcept) {
        const arg = body.getArgument(0);
        return arg!.kind === TERM_KIND.VARIABLE && arg === head.getArgument(0);
      }
    }
    return false;
  }

  /** R(X,Y) → S(X,Y). */
  isAtomicRoleInclusion() {
    if (this.bodyAtoms.length === 1 && this.headAtoms.length === 1) {
      const body = this.bodyAtoms[0]!;
      const head = this.headAtoms[0]!;
      if (body.getArity() === 2 && head.getArity() === 2
        && body.dlPredicate instanceof AtomicRole
        && head.dlPredicate instanceof AtomicRole) {
        const a0 = body.getArgument(0), a1 = body.getArgument(1);
        return a0!.kind === TERM_KIND.VARIABLE && a1!.kind === TERM_KIND.VARIABLE
          && a0 !== a1
          && a0 === head.getArgument(0) && a1 === head.getArgument(1);
      }
    }
    return false;
  }

  /** R(X,Y) → S(Y,X). */
  isAtomicRoleInverseInclusion() {
    if (this.bodyAtoms.length === 1 && this.headAtoms.length === 1) {
      const body = this.bodyAtoms[0]!;
      const head = this.headAtoms[0]!;
      if (body.getArity() === 2 && head.getArity() === 2
        && body.dlPredicate instanceof AtomicRole
        && head.dlPredicate instanceof AtomicRole) {
        const a0 = body.getArgument(0), a1 = body.getArgument(1);
        return a0!.kind === TERM_KIND.VARIABLE && a1!.kind === TERM_KIND.VARIABLE
          && a0 !== a1
          && a0 === head.getArgument(1) && a1 === head.getArgument(0);
      }
    }
    return false;
  }

  /** R(X,Y₁) ∧ R(X,Y₂) → Y₁ ≈[annotated] Y₂  (functionality). */
  isFunctionalityAxiom() {
    return this._isCardinalityAxiom(0);
  }

  /** R(Y₁,X) ∧ R(Y₂,X) → Y₁ ≈[annotated] Y₂  (inverse functionality). */
  isInverseFunctionalityAxiom() {
    return this._isCardinalityAxiom(1);
  }

  _isCardinalityAxiom(sharedArgIndex: number) {
    if (this.bodyAtoms.length !== 2 || this.headAtoms.length !== 1) return false;
    const role = this.bodyAtoms[0]!.dlPredicate;
    if (!(role instanceof AtomicRole)) return false;
    if (this.bodyAtoms[1]!.dlPredicate !== role) return false;
    if (!(this.headAtoms[0]!.dlPredicate instanceof AnnotatedEquality)) return false;
    const x1 = this.bodyAtoms[0]!.getArgumentVariable(sharedArgIndex);
    const x2 = this.bodyAtoms[1]!.getArgumentVariable(sharedArgIndex);
    if (!x1 || x1 !== x2) return false;
    const other = 1 - sharedArgIndex;
    const y1 = this.bodyAtoms[0]!.getArgumentVariable(other);
    const y2 = this.bodyAtoms[1]!.getArgumentVariable(other);
    const h1 = this.headAtoms[0]!.getArgumentVariable(0);
    const h2 = this.headAtoms[0]!.getArgumentVariable(1);
    return y1 && y2 && y1 !== y2 && h1 && h2
      && ((y1 === h1 && y2 === h2) || (y1 === h2 && y2 === h1));
  }

  /** True if every head atom is a data-range membership test (no object side). */
  isDataRangeClause() {
    for (const atom of this.headAtoms) {
      if (!isDataRangePredicate(atom.dlPredicate)) return false;
    }
    return this.headAtoms.length > 0;
  }

  toString() {
    const head = this.headAtoms.map(String).join(' v ');
    const body = this.bodyAtoms.map(String).join(' ^ ');
    return `${head} :- ${body}`;
  }
}

export function isDataRangePredicate(p: Predicate): p is DataRange {
  return p instanceof LiteralDataRange
    || p instanceof AtomicNegationDataRange
    || p instanceof DatatypeRestriction
    || p instanceof InternalDatatype
    || p instanceof ConstantEnumeration;
}

// ---- interning --------------------------------------------------------------

const _clauses = new Map<string, DLClause>();

function clauseKey(headAtoms: readonly Atom[], bodyAtoms: readonly Atom[]): string {
  const graph=[...headAtoms,...bodyAtoms].some(atom=>atom.dlPredicate.kind==='DescriptionGraph'||atom.dlPredicate.kind==='ExistsDescriptionGraph');
  const key=(atom:Atom)=>graph?atomInterningKey(atom):atom.toString();
  return `${headAtoms.map(key).join('v')}:-${bodyAtoms.map(key).join('^')}`;
}

/** Interned DLClause factory (mirrors DLClause.create). */
export function createDLClause(headAtoms: readonly Atom[], bodyAtoms: readonly Atom[]): DLClause {
  const key = clauseKey(headAtoms, bodyAtoms);
  let c = _clauses.get(key);
  if (!c) {
    c = new DLClause(headAtoms, bodyAtoms);
    _clauses.set(key, c);
  }
  return c;
}
