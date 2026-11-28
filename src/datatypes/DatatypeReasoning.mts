import {readXMLDocument,serializeXML} from '../owl/XMLDocument.mjs';
import {dateTimeValue, dateTimeMembership, dateTimeConjunction, enumerateDateTimes} from './DateTimeValueSpace.mjs';
import {floatingValue as decodedFloatingValue,floatingMembership,floatingConjunction,emptyFloatingSpace,enumerateFloating} from './FloatingValueSpace.mjs';
import {sequenceValue,sequenceKind,sequenceMembership,sequenceConjunction,emptySequenceSpace,enumerateSequence} from './SequenceValueSpace.mjs';
import {parseExact, compareExact, exactMembership, exactRank, boundsOf, numericConjunction, enumerateNumeric, numericPredicate} from './ExactNumeric.mjs';
import { LiteralDataRange, AtomicNegationDataRange, DatatypeRestriction, ConstantEnumeration, InternalDatatype, IRI_LITERAL, XSD, RDF } from '../model/DLPredicate.mjs';
import type { DataRange, PositiveDataRange } from '../model/DLPredicate.mjs';
import { Constant } from '../model/Term.mjs';
import { GROUP, groupOf, IRI_ANONYMOUS_CONSTANTS } from './datatype-groups.mjs';
export { GROUP, groupOf, IRI_ANONYMOUS_CONSTANTS };
export type ParsedDatatypeValue = string | number | boolean;
export type IntegerBounds = import('./ExactNumeric.mjs').ExactBounds;
export interface DataConstraint { readonly predicate: PositiveDataRange; readonly positive: boolean }
export interface ConstraintResult { readonly satisfiable: boolean; readonly explanation: string | null }
// Preserve the current parser's ECMAScript comparison behavior while keeping
// every supported scalar explicit. Complete OWL value spaces remain unfinished.
function less(left: ParsedDatatypeValue, right: ParsedDatatypeValue): boolean {
  return typeof left === 'string' && typeof right === 'string' ? left < right : Number(left) < Number(right);
}
function lessEqual(left: ParsedDatatypeValue, right: ParsedDatatypeValue): boolean {
  return typeof left === 'string' && typeof right === 'string' ? left <= right : Number(left) <= Number(right);
}

/** Exact membership in an integer-derived datatype; malformed/foreign values remain undecidable. */
export function inIntegerBounds(c:Constant,datatypeIRI:string):boolean|null {
  if(boundsOf(datatypeIRI)===null)return null;
  const value=parseExact(c.lexicalValue,c.datatypeIRI??'');
  return value===null?null:exactMembership(value,datatypeIRI);
}
export function isIntegerType(datatypeIRI:string):boolean {return boundsOf(datatypeIRI)!==null;}

/** Two named datatypes are disjoint iff they are in different known groups. */
export function datatypesDisjoint(iri1: string, iri2: string): boolean {
  if (iri1 === iri2) return false;
  if (iri1 === IRI_LITERAL || iri2 === IRI_LITERAL) return false;
  const g1 = groupOf(iri1), g2 = groupOf(iri2);
  const kind1=sequenceKind(iri1),kind2=sequenceKind(iri2);
  if(kind1!==null&&kind2!==null&&kind1!==kind2)return true;
  if((iri1===RDF+'XMLLiteral'&&kind2!==null)||(iri2===RDF+'XMLLiteral'&&kind1!==null))return true;
  if(g1===GROUP.NUMERIC&&g2===GROUP.NUMERIC){
    const family=(iri:string)=>exactRank(iri)!==null?'exact':iri;
    return family(iri1)!==family(iri2);
  }
  // Anonymous constants are disjoint from every real datatype (and from each
  // other unless the lexical forms match, which `iri1 === iri2` cannot express
  // — callers compare full constants via `constantsEqual`).
  if (g1 === GROUP.ANONYMOUS_CONSTANTS || g2 === GROUP.ANONYMOUS_CONSTANTS) {
    return g1 !== g2;
  }
  if (g1 === GROUP.OTHER || g2 === GROUP.OTHER) return false; // unknown: assume overlap (safe)
  return g1 !== g2;
}

// ---- value parsing ----------------------------------------------------------

/** Parse a constant's lexical value into a JS value for comparison. */
export function parseValue(constant: Constant): ParsedDatatypeValue {
  const iri = constant.datatypeIRI;
  const lex = constant.lexicalValue;
  if(iri===RDF+'XMLLiteral')return serializeXML(readXMLDocument('<arbitraryTag>'+lex+'</arbitraryTag>').children,{namespaceMode:'exclusive',comments:true});
  if (!iri || groupOf(iri) === GROUP.NUMERIC) {
    const n = Number(lex);
    return Number.isNaN(n) ? lex : n;
  }
  if (groupOf(iri) === GROUP.DATETIME) {
    const t = Date.parse(lex);
    return Number.isNaN(t) ? lex : t;
  }
  if (iri === XSD + 'boolean') return lex === 'true' || lex === '1';
  return lex;
}

/**
 * Are two constants the same value? (Cross-datatype numeric equality:
 * "5"^^xsd:integer ≡ "5.0"^^xsd:decimal.)
 */
export function constantsEqual(c1: Constant, c2: Constant): boolean {
  if (c1 === c2) return true;
  if (c1.datatypeIRI === c2.datatypeIRI && c1.lexicalValue === c2.lexicalValue) return true;
  const g1 = groupOf(c1.datatypeIRI), g2 = groupOf(c2.datatypeIRI);
  if (g1 !== g2) return false;
  const seq1=sequenceValue(c1),seq2=sequenceValue(c2);
  if(seq1!==null||seq2!==null)return seq1!==null&&seq2!==null&&seq1.kind===seq2.kind&&seq1.word===seq2.word;
  if (g1 === GROUP.NUMERIC) {
    const exact1=parseExact(c1.lexicalValue,c1.datatypeIRI??''),exact2=parseExact(c2.lexicalValue,c2.datatypeIRI??'');
    if(exact1!==null&&exact2!==null)return compareExact(exact1,exact2)===0;
    const floating1 = c1.datatypeIRI === XSD + 'float' || c1.datatypeIRI === XSD + 'double';
    const floating2 = c2.datatypeIRI === XSD + 'float' || c2.datatypeIRI === XSD + 'double';
    // Separate HermiT datatype handlers have disjoint value spaces. Java's
    // Float/Double.equals distinguishes signed zero and canonicalizes NaN.
    if (floating1 || floating2) return c1.datatypeIRI === c2.datatypeIRI && decodedFloatingValue(c1)!==null&&decodedFloatingValue(c2)!==null&&Object.is(decodedFloatingValue(c1)?.value,decodedFloatingValue(c2)?.value);
    return false;
  }
  if (g1 === GROUP.DATETIME) {
    const left = dateTimeValue(c1), right = dateTimeValue(c2);
    if (left !== null && right !== null) {
      if (left.offset !== right.offset || compareExact(left.timeline, right.timeline) !== 0) return false;
      // XSD 1.1 normalizes end-of-day spellings; lexical metadata adds no identity.
      return true;
    }
  }
  return parseValue(c1) === parseValue(c2);
}

// ---- facet checking ---------------------------------------------------------

/**
 * Does `value` satisfy ONE facet restriction?
 *
 * THREE-VALUED: `true` / `false` when the facet is one this port understands,
 * `null` when it is not. `null` means "membership undecidable", and the caller
 * must over-approximate it in whichever direction is safe for it — see
 * `constantMembership`. Returning `true` here instead would be sound for a
 * positive test but UNSOUND for a negative one, where it would exclude a
 * candidate that might well lie outside the range and so manufacture a clash.
 */
function checkFacetValue(value: string, facetIRI: string, facetLex: string, datatypeIRI: string, facetDatatypeIRI?: string | null): boolean | null {
  const exact=parseExact(value,datatypeIRI),bound=parseExact(facetLex,facetDatatypeIRI??XSD+'decimal');
  if(exact!==null&&bound!==null){const cmp=compareExact(exact,bound);switch(facetIRI){case XSD+'minInclusive':return cmp>=0;case XSD+'minExclusive':return cmp>0;case XSD+'maxInclusive':return cmp<=0;case XSD+'maxExclusive':return cmp<0;}}
  const XSF = XSD;
  const fv = parseValue(new Constant(facetLex, guessFacetDatatype(datatypeIRI)));
  const v = parseValue(new Constant(String(value), datatypeIRI));
  switch (facetIRI) {
    case XSF + 'minInclusive': return lessEqual(fv, v);
    case XSF + 'minExclusive': return less(fv, v);
    case XSF + 'maxInclusive': return lessEqual(v, fv);
    case XSF + 'maxExclusive': return less(v, fv);
    case XSF + 'length': return String(value).length === fv;
    case XSF + 'minLength': return lessEqual(fv, String(value).length);
    case XSF + 'maxLength': return lessEqual(String(value).length, fv);
    case XSF + 'pattern': return new RegExp(String(facetLex)).test(String(value));
    case XSF + 'totalDigits': return lessEqual(String(v).replace(/[-.]/g, '').replace(/^0+/, '').length, fv);
    case XSF + 'fractionDigits': {
      const s = String(value);
      const dot = s.indexOf('.');
      return lessEqual(dot < 0 ? 0 : s.length - dot - 1, fv);
    }
    default: return null; // unknown facet: membership undecidable
  }
}

function guessFacetDatatype(datatypeIRI: string): string {
  if (groupOf(datatypeIRI) === GROUP.NUMERIC) return XSD + 'decimal';
  if (groupOf(datatypeIRI) === GROUP.DATETIME) return XSD + 'dateTime';
  return XSD + 'string';
}

// ---- constraint objects -----------------------------------------------------

/**
 * A normalized constraint on one concrete node.
 * { predicate, positive: boolean }
 *
 * `normalizeConstraint` turns model predicates into a checkable form.
 */

/**
 * Does constant `c` lie in data-range predicate `p`?
 *
 * THREE-VALUED: `true`, `false`, or `null` for "undecidable". Undecidable arises
 * exactly where this port has no value-space knowledge: an `InternalDatatype` (a
 * datatype DEFINED by an axiom, opaque to the concrete domain), an unrecognised
 * facet, or an unrecognised predicate shape.
 *
 * Callers must split `null` in the direction that is safe for them, and the two
 * wrappers below do exactly that:
 *
 *   positive test (`c` must be in `p`)     → `constantSatisfies`,          null := true
 *   negative test (`c` must NOT be in `p`) → `constantDefinitelySatisfies`, null := false
 *
 * Both over-approximate towards KEEPING a candidate, so neither can manufacture
 * a clash out of missing knowledge. Using the positive form in a negative test
 * is the bug this guards against: it rejects every candidate and reports the
 * constraints unsatisfiable when they are merely undecidable.
 *
 * @returns {boolean|null}
 */
export function constantMembership(c: Constant, p: DataRange): boolean | null {
  if(!(p instanceof AtomicNegationDataRange)){const membership=dateTimeMembership(c,p);if(membership!==null)return membership;}
  if(!(p instanceof AtomicNegationDataRange)){const membership=floatingMembership(c,p);if(membership!==null)return membership;}
  if(!(p instanceof AtomicNegationDataRange)){const membership=sequenceMembership(c,p);if(membership!==null)return membership;}
  if (p instanceof LiteralDataRange) {
    if (p.isAlwaysTrue()) return true;
    if (!c.datatypeIRI) return p.iri === IRI_LITERAL;
    if (p.iri === c.datatypeIRI) return true;
    if(groupOf(p.iri)===GROUP.OTHER)return null;
    const exact=parseExact(c.lexicalValue,c.datatypeIRI);
    if(exact!==null&&exactRank(p.iri)!==null)return exactMembership(exact,p.iri);
    // Numeric membership uses exact values; IEEE value spaces are separate.
    if (groupOf(p.iri) === GROUP.NUMERIC && groupOf(c.datatypeIRI) === GROUP.NUMERIC) {
      if (numericSubsumes(p.iri, c.datatypeIRI)) return true;
      // `numericSubsumes` is a TYPE-lattice question and stays conservative: it
      // cannot rank the integer-derived datatypes (`xsd:int`, `xsd:short`, …)
      // against each other, and `xsd:integer ⊄ xsd:int` is correct anyway. But
      // here we have a CONCRETE value, so membership is decidable by magnitude
      // instead: 25 ∈ xsd:int even though xsd:integer ⊄ xsd:int. Without this
      // the base check fails and every facet-restricted range over a derived
      // integer type rejects all of its values.
      const byValue = inIntegerBounds(c, p.iri);
      if (byValue !== null) return byValue;
      return false;
    }
    if (p.iri === IRI_LITERAL) return true;
    return false;
  }
  if (p instanceof AtomicNegationDataRange) {
    const m = constantMembership(c, p.dataRange);
    return m === null ? null : !m;
  }
  if (p instanceof DatatypeRestriction) {
    const base = constantMembership(c, new LiteralDataRange(p.datatypeIRI));
    // A base-type mismatch is DEFINITE: the constant cannot be in the range.
    // (`base` is never null today — `LiteralDataRange` membership is decidable —
    // but propagating it keeps this correct if that ever changes.)
    if (base !== true) return base;
    // Every facet must hold. One definite failure decides it; otherwise a single
    // undecidable facet leaves the whole membership undecidable. A restriction
    // with no facets is just its base datatype, hence `true`.
    let undecided = false;
    for (const f of p.facets) {
      const v = checkFacetValue(c.lexicalValue, f.facetIRI, f.lexicalValue, c.datatypeIRI??p.datatypeIRI, f.datatypeIRI);
      if (v === false) return false;
      if (v === null) undecided = true;
    }
    return undecided ? null : true;
  }
  if (p instanceof ConstantEnumeration) {
    return p.constants.some(k => constantsEqual(k, c));
  }
  if (p instanceof InternalDatatype) {
    // A datatype DEFINED by an axiom is opaque to the concrete domain: this port
    // holds no value space for it, so membership of a concrete value is unknown.
    return null;
  }
  return null; // unrecognised predicate: membership unknown
}

/**
 * Positive over-approximation: does `c` POSSIBLY lie in `p`? `null` counts as
 * yes, so an opaque predicate never rejects a candidate it cannot judge.
 */
export function constantSatisfies(c: Constant, p: DataRange): boolean {
  return constantMembership(c, p) !== false;
}

/**
 * Negative-safe form: does `c` DEFINITELY lie in `p`? `null` counts as no, so an
 * opaque predicate cannot exclude a candidate — which would be a spurious clash.
 * Use this, never `constantSatisfies`, wherever a NEGATIVE constraint is tested
 * against a candidate value.
 */
export function constantDefinitelySatisfies(c: Constant, p: DataRange): boolean {
  return constantMembership(c, p) === true;
}

/** Exact real/rational/decimal/integer subset lattice; IEEE float/double are disjoint spaces. */
export function numericSubsumes(sup:string,sub:string):boolean {
  if(sup===sub)return true;
  const upper=exactRank(sup),lower=exactRank(sub);
  if(upper===null||lower===null)return false;
  if(upper!==lower)return upper>lower;
  const outer=boundsOf(sup),inner=boundsOf(sub);
  return outer===null||inner!==null&&(outer[0]===null||inner[0]!==null&&inner[0]>=outer[0])&&(outer[1]===null||inner[1]!==null&&inner[1]<=outer[1]);
}

// ---- the satisfiability check ----------------------------------------------

/**
 * The datatype IRI a POSITIVE data-range predicate tests membership against, or
 * `null` when the predicate is not a (possibly facet-restricted) named datatype.
 *
 * `rdfs:Literal` maps to `null` rather than to its own IRI: it is the always-true
 * data range, and treating it as a datatype would make it "disjoint" from nothing
 * while adding a useless entry to every pairwise scan.
 */
export function datatypeIRIOf(predicate: PositiveDataRange): string | null {
  if (predicate instanceof LiteralDataRange) {
    return predicate.isAlwaysTrue() ? null : predicate.iri;
  }
  if (predicate instanceof DatatypeRestriction) return predicate.datatypeIRI;
  return null;
}

/**
 * Decide whether a set of constraints on ONE concrete node is satisfiable.
 *
 * @param {Array<{predicate: DLPredicate, positive: boolean}>} constraints
 * @returns {{satisfiable: boolean, explanation: string|null}}
 */
export function checkConstraintsSatisfiable(constraints: readonly DataConstraint[]): ConstraintResult {
  const positives = constraints.filter(c => c.positive).map(c => c.predicate);
  const negatives = constraints.filter(c => !c.positive).map(c => c.predicate);

  // 1. A data range and its own negation on the same node → clash.
  //
  // A concrete node holds exactly ONE literal value, so `R(v)` and `¬R(v)`
  // cannot both hold no matter what `R`'s value space is. Deciding this needs
  // no knowledge of `R` at all, which is what makes it sound for the opaque
  // predicates (`InternalDatatype`, unknown facet restrictions) that every
  // later step has to over-approximate. Predicates are interned, so identity
  // suffices; `DatatypeManager._collectConstraints` has already unwrapped an
  // `AtomicNegationDataRange` to its underlying data range.
  const negativeSet = new Set(negatives);
  for (const p of positives) {
    if (negativeSet.has(p)) {
      return {
        satisfiable: false,
        explanation: `a data range and its own negation on the same node: ${p}`
      };
    }
  }

  // 2. Two positive named datatypes from disjoint groups → clash.
  //
  // `namedPos` covers BOTH spellings of a named datatype, because the pipeline
  // only ever produces the second one: `OWLClausification._convertDatatype`
  // turns a bare `xsd:string` into the FACET-FREE restriction `xsd:string[]`.
  // HermiT does the same, which is why its `DatatypeChecker.DVariable.addDataRange`
  // compares `getDatatypeURI()` on restrictions rather than on a separate
  // "literal data range" class. Filtering this step on `LiteralDataRange` alone
  // therefore made the clash UNREACHABLE from real input: a concrete node
  // carrying both `xsd:string[]` and `xsd:integer[]` was reported satisfiable,
  // which is what broke HermiT's `EntailmentTest.testHasKey`.
  //
  // Facets are deliberately ignored here — disjointness is a property of the
  // BASE value spaces, and `xsd:string[minLength 1]` ∧ `xsd:integer[max 5]` is
  // unsatisfiable for exactly the same reason. An uninterpretable base datatype
  // lands in `GROUP.OTHER`, for which `datatypesDisjoint` returns false, so the
  // opaque restrictions `applyUnknownDatatypeRestrictionSemantics` handles can
  // never manufacture a clash here.
  const namedPos = positives.flatMap(predicate => {
    const iri = datatypeIRIOf(predicate);
    return iri === null ? [] : [{predicate, iri}];
  });
  for (let i = 0; i < namedPos.length; i++) {
    for (let j = i + 1; j < namedPos.length; j++) {
      const first = namedPos[i], second = namedPos[j];
      if (first === undefined || second === undefined) throw new Error('Missing named datatype constraint');
      if (datatypesDisjoint(first.iri, second.iri)) {
        return {
          satisfiable: false,
          explanation: `disjoint datatypes ${first.iri} and ${second.iri} on the same node`
        };
      }
    }
  }

  const exactSpace=numericConjunction(positives,negatives);
  if(exactSpace!==null&&exactSpace.length===0)return {satisfiable:false,explanation:'empty exact numeric value space'};

  const temporalSpace=dateTimeConjunction(positives,negatives);
  if(temporalSpace!==null&&temporalSpace.length===0)return {satisfiable:false,explanation:'empty date/time value space'};

  const floatingSpace=floatingConjunction(positives,negatives);
  if(floatingSpace!==null&&emptyFloatingSpace(floatingSpace))return {satisfiable:false,explanation:'empty IEEE floating value space'};
  const sequenceSpace=sequenceConjunction(positives,negatives);
  if(sequenceSpace!==null&&emptySequenceSpace(sequenceSpace))return {satisfiable:false,explanation:'empty sequence value space'};

  // 3. Positive enumeration: try each candidate against everything else.
  const enums = positives.filter(p => p instanceof ConstantEnumeration);
  const firstEnumeration = enums[0];
  if (firstEnumeration !== undefined) {
    let candidates = firstEnumeration.constants.slice();
    for (const e of enums.slice(1)) {
      candidates = candidates.filter(c1 => e.constants.some(c2 => constantsEqual(c1, c2)));
    }
    for (const c of candidates) {
      let ok = true;
      for (const p of positives) {
        if (p instanceof ConstantEnumeration) continue;
        if (!constantSatisfies(c, p)) { ok = false; break; }
      }
      if (ok) {
        for (const p of negatives) {
          // Negative test: only a DEFINITE membership excludes the candidate.
          if (constantDefinitelySatisfies(c, p)) { ok = false; break; }
        }
      }
      if (ok) return { satisfiable: true, explanation: null };
    }
    return {
      satisfiable: false,
      explanation: `no value in {${candidates.map(String).join(', ')}} satisfies all data-range constraints`
    };
  }

  // 4. Positive boolean datatype = finite space {true,false}: enumerate.
  const boolPos = namedPos.find(x => groupOf(x.iri) === GROUP.BOOLEAN);
  if (boolPos && positives.every(p => p instanceof LiteralDataRange || p instanceof DatatypeRestriction)) {
    for (const lex of ['true', 'false']) {
      const c = new Constant(lex, XSD + 'boolean');
      if (positives.every(p => constantSatisfies(c, p))
        && negatives.every(p => !constantDefinitelySatisfies(c, p))) {
        return { satisfiable: true, explanation: null };
      }
    }
    return { satisfiable: false, explanation: 'boolean value space exhausted' };
  }

  // 5. Facet-restricted numeric ranges can be empty (min > max).
  const facetPos = positives.filter(p => p instanceof DatatypeRestriction);
  for (const p of facetPos) {
    if (isEmptyFacetRange(p)) {
      return { satisfiable: false, explanation: `empty facet range ${p}` };
    }
  }
  // Multiple facet restrictions on the same numeric type: intersect bounds.
  const byType = new Map<string, DatatypeRestriction[]>();
  for (const p of facetPos) {
    const list = byType.get(p.datatypeIRI) || [];
    list.push(p);
    byType.set(p.datatypeIRI, list);
  }
  for (const [iri, ps] of byType) {
    if (groupOf(iri) === GROUP.NUMERIC && isEmptyIntersection(ps)) {
      return { satisfiable: false, explanation: `empty intersection of facet ranges on ${iri}` };
    }
  }

  // 6. Negative constraints vs. the positive facet space: if the positive space
  //    is finite (bounded integers / bounded strings), enumerate it and keep the
  //    first value that NO negative constraint definitely excludes; otherwise an
  //    infinite space is never exhausted → satisfiable.
  //
  //    Every negative predicate kind has to be consulted here, not just
  //    `ConstantEnumeration`s. A negative `DatatypeRestriction` can exclude the
  //    whole space on its own — `xsd:integer[6..9]` together with
  //    `¬xsd:integer[≥5]` and `¬xsd:decimal[≤10]` has no solution at all — and
  //    filtering only enumerations reports that node as satisfiable, which loses
  //    the clash and with it every conclusion the reference implementation draws
  //    from the alternative branch. For a `ConstantEnumeration` negative,
  //    `constantDefinitelySatisfies` reduces to exactly the old
  //    `p.constants.some(k => constantsEqual(k, c))` test, so this is a strict
  //    generalisation. Undecidable negatives (`constantDefinitelySatisfies` →
  //    false) KEEP the candidate, so the over-approximation still errs towards
  //    "satisfiable" rather than inventing a clash.
  const finiteSpace = temporalSpace !== null ? enumerateDateTimes(temporalSpace)?.filter(value => positives.every(predicate => constantSatisfies(value, predicate))) ?? null : enumerateFiniteSpace(positives);
  if (finiteSpace) {
    for (const c of finiteSpace) {
      if (negatives.every(p => !constantDefinitelySatisfies(c, p))) {
        return { satisfiable: true, explanation: null };
      }
    }
    return { satisfiable: false, explanation: 'all values of the finite space are excluded by negative constraints' };
  }

  // 7. Default: infinite space (or opaque) → satisfiable.
  return { satisfiable: true, explanation: null };
}

function isEmptyFacetRange(p: DatatypeRestriction): boolean {
  if(exactRank(p.datatypeIRI)!==null){const space=numericPredicate(p);return space!==null&&space.length===0;}
  let min: number | null = null, minEx = false, max: number | null = null, maxEx = false;
  for (const f of p.facets) {
    const v = Number(f.lexicalValue);
    if (Number.isNaN(v)) continue;
    if (f.facetIRI === XSD + 'minInclusive') { if (min === null || v > min) { min = v; minEx = false; } }
    if (f.facetIRI === XSD + 'minExclusive') { if (min === null || v >= min) { min = v; minEx = true; } }
    if (f.facetIRI === XSD + 'maxInclusive') { if (max === null || v < max) { max = v; maxEx = false; } }
    if (f.facetIRI === XSD + 'maxExclusive') { if (max === null || v <= max) { max = v; maxEx = true; } }
  }
  if (min === null || max === null) return false;
  if (min > max) return true;
  if (min === max && (minEx || maxEx)) return true;
  return false;
}

function isEmptyIntersection(ps: readonly DatatypeRestriction[]): boolean {
  if(ps.every(p=>exactRank(p.datatypeIRI)!==null)){const space=numericConjunction(ps);return space!==null&&space.length===0;}
  let min = -Infinity, minEx = false, max = Infinity, maxEx = false;
  for (const p of ps) {
    for (const f of p.facets) {
      const v = Number(f.lexicalValue);
      if (Number.isNaN(v)) continue;
      // A `minInclusive` bound only tightens the intersection when it is
      // STRICTLY greater than the current one. When `v === min` the existing
      // bound is already at least as strong — and if it came from a
      // `minExclusive` it is strictly stronger, so overwriting it with
      // `minEx = false` would WIDEN the range and lose a clash. Leaving it
      // alone is correct in both cases. (`maxExclusive` is symmetric and is
      // handled by the `v === max` branch below, which must set `maxEx`.)
      if (f.facetIRI === XSD + 'minInclusive') { if (v > min) { min = v; minEx = false; } }
      if (f.facetIRI === XSD + 'minExclusive') { if (v >= min) { min = v; minEx = true; } }
      if (f.facetIRI === XSD + 'maxInclusive') { if (v < max) { max = v; maxEx = false; } }
      if (f.facetIRI === XSD + 'maxExclusive') { if (v <= max) { max = v; maxEx = true; } }
    }
  }
  if (min > max) return true;
  if (min === max && (minEx || maxEx)) return true;
  return false;
}

/**
 * If the positive constraints define a small finite space, enumerate it.
 * Currently: bounded xsd:integer ranges (span ≤ 1024) and single-element
 * intersections. Returns Constant[] or null.
 *
 * Opaque positives (`InternalDatatype` — a datatype introduced by
 * normalization, whose value space this port does not carry) are SKIPPED rather
 * than causing a bail-out. Constraints on one node are conjoined, so every
 * positive can only NARROW the space: dropping one yields a superset of the
 * real one. That is the safe direction for both callers —
 * `checkConstraintsSatisfiable` may then report "satisfiable" too eagerly but
 * never invents a clash, and `DatatypeManager._hasPerfectMatching` gets a space
 * that is too large rather than too small (a too-small space is what makes it
 * fail and report a clash the constraints do not imply). Bailing out instead
 * loses real clashes: `xsd:integer[6..9] ∧ internal:defdata#0 ∧ ¬xsd:decimal[≤10]`
 * is unsatisfiable — every value 6..9 is definitely ≤ 10 — but with no
 * enumerated space the node is reported satisfiable and the alternative branch
 * of the disjunction that introduced `defdata#0` is never forced.
 */
export function enumerateFiniteSpace(positives: readonly PositiveDataRange[]): Constant[] | null {
  const temporal = dateTimeConjunction(positives);
  if (temporal !== null) return enumerateDateTimes(temporal)?.filter(value => positives.every(predicate => constantSatisfies(value, predicate))) ?? null;
  if (positives.some(predicate => datatypeIRIOf(predicate) === XSD + 'boolean')) {
    return ['false', 'true'].map(lexical => new Constant(lexical, XSD + 'boolean'))
      .filter(value => positives.every(predicate => constantSatisfies(value, predicate)));
  }
  const floatingSpace=floatingConjunction(positives);
  if(floatingSpace!==null)return enumerateFloating(floatingSpace)?.filter(value=>positives.every(predicate=>constantSatisfies(value,predicate)))??null;
  const sequenceSpace=sequenceConjunction(positives);
  if(sequenceSpace!==null)return enumerateSequence(sequenceSpace)?.filter(value=>positives.every(predicate=>constantSatisfies(value,predicate)))??null;
  const exactSpace=numericConjunction(positives);
  if(exactSpace!==null)return enumerateNumeric(exactSpace)?.filter(value=>positives.every(predicate=>constantSatisfies(value,predicate)))??null;
  return null;
}
