// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076, owlreal/Numbers,
// NumberRange, NumberInterval and OWLRealDatatypeHandler; LGPL-3.0-or-later.
import { XSD, LiteralDataRange, DatatypeRestriction, ConstantEnumeration } from '../model/DLPredicate.mjs';
import type { PositiveDataRange } from '../model/DLPredicate.mjs';
import {createConstant} from '../model/Term.mjs';
import type {Constant} from '../model/Term.mjs';
export const OWL_REAL = 'http://www.w3.org/2002/07/owl#real';
export const OWL_RATIONAL = 'http://www.w3.org/2002/07/owl#rational';
export interface Rational {
    readonly numerator: bigint;
    readonly denominator: bigint;
}
export type ExactBounds = readonly [
    bigint | null,
    bigint | null
];
type Stratum = 1 | 2 | 3 | 4; // INTEGER, DECIMAL\INTEGER, RATIONAL\DECIMAL, REAL\RATIONAL
export interface Endpoint {
    readonly value: Rational;
    readonly inclusive: boolean;
}
export interface NumericInterval {
    readonly stratum: Stratum;
    readonly lower: Endpoint | null;
    readonly upper: Endpoint | null;
}
const integerBounds = new Map<string, ExactBounds>([
    ['integer', [null, null]], ['long', [-9223372036854775808n, 9223372036854775807n]], ['int', [-2147483648n, 2147483647n]], ['short', [-32768n, 32767n]], ['byte', [-128n, 127n]],
    ['nonNegativeInteger', [0n, null]], ['positiveInteger', [1n, null]], ['nonPositiveInteger', [null, 0n]], ['negativeInteger', [null, -1n]], ['unsignedLong', [0n, 18446744073709551615n]], ['unsignedInt', [0n, 4294967295n]], ['unsignedShort', [0n, 65535n]], ['unsignedByte', [0n, 255n]]
]);
export function boundsOf(iri: string): ExactBounds | null { return iri.startsWith(XSD) ? integerBounds.get(iri.slice(XSD.length)) ?? null : null; }
export function exactRank(iri: string): Stratum | null { if (boundsOf(iri) !== null)
    return 1; if (iri === XSD + 'decimal')
    return 2; if (iri === OWL_RATIONAL)
    return 3; if (iri === OWL_REAL)
    return 4; return null; }
function gcd(a: bigint, b: bigint): bigint { a = a < 0n ? -a : a; while (b !== 0n) {
    const next = a % b;
    a = b;
    b = next;
} return a; }
function rational(numerator: bigint, denominator: bigint): Rational { if (denominator <= 0n)
    throw new TypeError('Rational denominator must be positive'); const divisor = gcd(numerator, denominator); return { numerator: numerator / divisor, denominator: denominator / divisor }; }
export function compareExact(left: Rational, right: Rational): number { const diff = left.numerator * right.denominator - right.numerator * left.denominator; return diff < 0n ? -1 : diff > 0n ? 1 : 0; }
export function parseExact(lexical: string, iri: string): Rational | null {
    const rank = exactRank(iri);
    if (rank === null || iri === OWL_REAL)
        return null;
    if (rank === 1) {
        if (!/^[+-]?\d+$/.test(lexical))
            return null;
        const value = BigInt(lexical), bounds = boundsOf(iri);
        if (bounds !== null && ((bounds[0] !== null && value < bounds[0]) || (bounds[1] !== null && value > bounds[1])))
            return null;
        return { numerator: value, denominator: 1n };
    }
    if (rank === 3) {
        const match = /^([+-]?\d+)\/(\+?\d+)$/.exec(lexical);
        if (!match || match[1] === undefined || match[2] === undefined)
            return null;
        const denominator = BigInt(match[2]);
        return denominator > 0n ? rational(BigInt(match[1]), denominator) : null;
    }
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(lexical))
        return null;
    const negative = lexical.startsWith('-'), [whole = '', fraction = ''] = lexical.replace(/^[+-]/, '').split('.');
    return rational(BigInt((whole || '0') + fraction) * (negative ? -1n : 1n), 10n ** BigInt(fraction.length));
}
export function valueStratum(value: Rational): 1 | 2 | 3 { if (value.denominator === 1n)
    return 1; let denominator = value.denominator; while (denominator % 2n === 0n)
    denominator /= 2n; while (denominator % 5n === 0n)
    denominator /= 5n; return denominator === 1n ? 2 : 3; }
export function exactMembership(value: Rational, iri: string): boolean | null { const rank = exactRank(iri); if (rank === null)
    return null; if (valueStratum(value) > rank)
    return false; const bounds = boundsOf(iri); return bounds === null || ((bounds[0] === null || value.numerator >= bounds[0]) && (bounds[1] === null || value.numerator <= bounds[1])); }
function floor(value: Rational): bigint { const quotient = value.numerator / value.denominator; return value.numerator < 0n && value.numerator % value.denominator !== 0n ? quotient - 1n : quotient; }
function ceil(value: Rational): bigint { return -floor({ numerator: -value.numerator, denominator: value.denominator }); }
function endpoint(integer: bigint): Endpoint { return { value: { numerator: integer, denominator: 1n }, inclusive: true }; }
function normalize(interval: NumericInterval): NumericInterval | null {
    let { lower, upper } = interval;
    if (interval.stratum === 1) {
        if (lower !== null)
            lower = endpoint(lower.inclusive ? ceil(lower.value) : floor(lower.value) + 1n);
        if (upper !== null)
            upper = endpoint(upper.inclusive ? floor(upper.value) : ceil(upper.value) - 1n);
    }
    if (lower !== null && upper !== null) {
        const order = compareExact(lower.value, upper.value);
        if (order > 0 || order === 0 && (!lower.inclusive || !upper.inclusive || valueStratum(lower.value) !== interval.stratum))
            return null;
    }
    return { stratum: interval.stratum, lower, upper };
}
function intersect(left: NumericInterval, right: NumericInterval): NumericInterval | null {
    if (left.stratum !== right.stratum)
        return null;
    let lower = left.lower, upper = left.upper;
    if (right.lower !== null) {
        const cmp = lower === null ? 1 : compareExact(right.lower.value, lower.value);
        if (cmp > 0)
            lower = right.lower;
        else if (cmp === 0 && lower !== null)
            lower = { value: lower.value, inclusive: lower.inclusive && right.lower.inclusive };
    }
    if (right.upper !== null) {
        const cmp = upper === null ? -1 : compareExact(right.upper.value, upper.value);
        if (cmp < 0)
            upper = right.upper;
        else if (cmp === 0 && upper !== null)
            upper = { value: upper.value, inclusive: upper.inclusive && right.upper.inclusive };
    }
    return normalize({ stratum: left.stratum, lower, upper });
}
export function intersectNumeric(left: readonly NumericInterval[], right: readonly NumericInterval[]): NumericInterval[] { return left.flatMap(a => right.flatMap(b => { const value = intersect(a, b); return value === null ? [] : [value]; })); }
export function subtractNumeric(left: readonly NumericInterval[], right: readonly NumericInterval[]): NumericInterval[] {
    let result = left.slice();
    for (const exclusion of right)
        result = result.flatMap(cell => {
            const common = intersect(cell, exclusion);
            if (common === null)
                return [cell];
            const parts: NumericInterval[] = [];
            if (common.lower !== null) {
                const before = normalize({ stratum: cell.stratum, lower: cell.lower, upper: { value: common.lower.value, inclusive: !common.lower.inclusive } });
                if (before !== null)
                    parts.push(before);
            }
            if (common.upper !== null) {
                const after = normalize({ stratum: cell.stratum, lower: { value: common.upper.value, inclusive: !common.upper.inclusive }, upper: cell.upper });
                if (after !== null)
                    parts.push(after);
            }
            return parts;
        });
    return result;
}
export function numericPredicate(predicate: PositiveDataRange): NumericInterval[] | null {
    if (predicate instanceof ConstantEnumeration) {
        const cells: NumericInterval[] = [];
        for (const constant of predicate.constants) {
            const value = parseExact(constant.lexicalValue, constant.datatypeIRI ?? '');
            if (value === null)
                return null;
            const point = { value, inclusive: true };
            cells.push({ stratum: valueStratum(value), lower: point, upper: point });
        }
        return cells;
    }
    const iri = predicate instanceof LiteralDataRange ? predicate.iri : predicate instanceof DatatypeRestriction ? predicate.datatypeIRI : null;
    if (iri === null)
        return null;
    const rank = exactRank(iri);
    if (rank === null)
        return null;
    const bounds = boundsOf(iri);
    let lower: Endpoint | null = bounds?.[0] == null ? null : endpoint(bounds[0]), upper: Endpoint | null = bounds?.[1] == null ? null : endpoint(bounds[1]);
    if (predicate instanceof DatatypeRestriction)
        for (const facet of predicate.facets) {
            const isLower = facet.facetIRI === XSD + 'minInclusive' || facet.facetIRI === XSD + 'minExclusive', isUpper = facet.facetIRI === XSD + 'maxInclusive' || facet.facetIRI === XSD + 'maxExclusive';
            if (!isLower && !isUpper)
                return null;
            const value = parseExact(facet.lexicalValue, facet.datatypeIRI ?? XSD + 'decimal');
            if (value === null)
                return null;
            const next = { value, inclusive: facet.facetIRI.endsWith('Inclusive') };
            if (isLower) {
                const cmp = lower === null ? 1 : compareExact(value, lower.value);
                if (cmp > 0)
                    lower = next;
                else if (cmp === 0 && lower !== null)
                    lower = { value, inclusive: lower.inclusive && next.inclusive };
            }
            else {
                const cmp = upper === null ? -1 : compareExact(value, upper.value);
                if (cmp < 0)
                    upper = next;
                else if (cmp === 0 && upper !== null)
                    upper = { value, inclusive: upper.inclusive && next.inclusive };
            }
        }
    const cells: NumericInterval[] = [];
    for (const stratum of [1, 2, 3, 4] as const)
        if (stratum <= rank) {
            const cell = normalize({ stratum, lower, upper });
            if (cell !== null)
                cells.push(cell);
        }
    return cells;
}
/** A superset when an opaque positive or negative is omitted; emptiness remains conclusive. */
export function numericConjunction(positives: readonly PositiveDataRange[], negatives: readonly PositiveDataRange[] = []): NumericInterval[] | null {
    let result: NumericInterval[] | null = null;
    for (const predicate of positives) {
        const space = numericPredicate(predicate);
        if (space !== null)
            result = result === null ? space : intersectNumeric(result, space);
    }
    if (result === null)
        return null;
    for (const predicate of negatives) {
        const space = numericPredicate(predicate);
        if (space !== null)
            result = subtractNumeric(result, space);
    }
    return result;
}
export function enumerateNumeric(intervals: readonly NumericInterval[], limit = 1025): Constant[] | null {
    const values: Constant[] = [], seen = new Set<string>();
    for (const cell of intervals) {
        if (cell.lower === null || cell.upper === null)
            return null;
        if (cell.stratum !== 1) {
            if (compareExact(cell.lower.value, cell.upper.value) !== 0)
                return null;
            const value = cell.lower.value, key = value.numerator + '/' + value.denominator;
            if (!seen.has(key)) {
                seen.add(key);
                values.push(createConstant(key, OWL_RATIONAL));
            }
            continue;
        }
        const lo = cell.lower.value.numerator, hi = cell.upper.value.numerator;
        if (hi - lo + 1n > BigInt(limit))
            return null;
        for (let value = lo; value <= hi; value++) {
            const key = value + '/1';
            if (!seen.has(key)) {
                seen.add(key);
                values.push(createConstant(String(value), XSD + 'integer'));
                if (values.length > limit)
                    return null;
            }
        }
    }
    return values;
}
