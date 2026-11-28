// HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076, datetime handlers;
// OWL 2 §4.7 and XSD 1.1 §3.3.7. No host Date/timezone or millisecond rounding.
import {XSD, LiteralDataRange, DatatypeRestriction} from '../model/DLPredicate.mjs';
import type {PositiveDataRange, FacetRestriction} from '../model/DLPredicate.mjs';
import {createConstant} from '../model/Term.mjs';
import type {Constant} from '../model/Term.mjs';
import {compareExact} from './ExactNumeric.mjs';
import type {Rational, Endpoint} from './ExactNumeric.mjs';

export interface DateTimeValue {
  readonly timeline: Rational;
  readonly offset: number | null;
  /** Retained lexical representation metadata; ignored by XSD 1.1 value identity. */
  readonly endOfDay: boolean;
}
export interface DateTimeInterval {
  readonly zoned: boolean;
  readonly lower: Endpoint | null;
  readonly upper: Endpoint | null;
}
export type DateTimeSpace = readonly DateTimeInterval[];
const parsedValues = new WeakMap<Constant, DateTimeValue | null>();
const predicateSpaces = new WeakMap<PositiveDataRange, DateTimeSpace | null>();
const correction = 14n * 60n * 60n;
const orderedFacets = ['minInclusive', 'minExclusive', 'maxInclusive', 'maxExclusive'].map(name => XSD + name);
export function isDateTimeDatatype(iri: string | null): boolean { return iri === XSD + 'dateTime' || iri === XSD + 'dateTimeStamp'; }
function floorDiv(n: bigint, d: bigint): bigint { const q = n / d; return n < 0n && n % d !== 0n ? q - 1n : q; }
function shift(value: Rational, seconds: bigint): Rational { return {numerator: value.numerator + seconds * value.denominator, denominator: value.denominator}; }
function yearStart(year: bigint): bigint {
  const previous = year - 1n;
  return 365n * previous + floorDiv(previous, 4n) - floorDiv(previous, 100n) + floorDiv(previous, 400n);
}
function monthDays(year: bigint, month: number): number {
  if (month === 2) return year % 4n === 0n && (year % 100n !== 0n || year % 400n === 0n) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export function parseDateTime(lexical: string, iri = XSD + 'dateTime'): DateTimeValue | null {
  if (!isDateTimeDatatype(iri)) return null;
  const text = lexical.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, '');
  const match = /^(-?(?:[1-9]\d{3,}|0\d{3}))-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(Z|([+-])(\d{2}):(\d{2}))?$/.exec(text);
  if (match === null || match[1] === undefined) return null;
  const year = BigInt(match[1]), month = Number(match[2]), day = Number(match[3]);
  const hour = Number(match[4]), minute = Number(match[5]), second = Number(match[6]), fraction = match[7] ?? '';
  if (month < 1 || month > 12 || day < 1 || day > monthDays(year, month)
    || hour > 24 || minute > 59 || second > 59 || hour === 24 && (minute !== 0 || second !== 0 || /[1-9]/.test(fraction))) return null;
  let offset: number | null = null;
  if (match[8] === 'Z') offset = 0;
  else if (match[8] !== undefined) {
    const zoneHour = Number(match[10]), zoneMinute = Number(match[11]);
    if (zoneHour > 14 || zoneMinute > 59 || zoneHour === 14 && zoneMinute !== 0) return null;
    offset = (match[9] === '-' ? -1 : 1) * (zoneHour * 60 + zoneMinute);
    if (offset === 0) offset = 0;
  }
  if (iri === XSD + 'dateTimeStamp' && offset === null) return null;
  let days = yearStart(year) + BigInt(day - 1);
  for (let m = 1; m < month; m++) days += BigInt(monthDays(year, m));
  const whole = days * 86400n + BigInt(hour * 3600 + minute * 60 + second) - BigInt((offset ?? 0) * 60);
  const denominator = 10n ** BigInt(fraction.length);
  return {timeline: {numerator: whole * denominator + BigInt(fraction || '0'), denominator}, offset, endOfDay: hour === 24};
}
export function dateTimeValue(constant: Constant): DateTimeValue | null {
  if (parsedValues.has(constant)) return parsedValues.get(constant) ?? null;
  const value = parseDateTime(constant.lexicalValue, constant.datatypeIRI ?? '');
  parsedValues.set(constant, value); return value;
}

/** Formats retained representation metadata, independently of datatype identity policy. */
export function formatDateTime(value: DateTimeValue): string {
  const local = shift(value.timeline, BigInt((value.offset ?? 0) * 60));
  const whole = floorDiv(local.numerator, local.denominator), remainder = local.numerator - whole * local.denominator;
  let days = floorDiv(whole, 86400n), clock = whole - days * 86400n;
  if (value.endOfDay) {
    if (clock !== 0n || remainder !== 0n) throw new TypeError('End-of-day representation requires midnight');
    days--;
  }
  const era = floorDiv(days, 146097n);
  let lower = era * 400n + 1n, upper = lower + 400n;
  while (lower + 1n < upper) { const mid = floorDiv(lower + upper, 2n); if (yearStart(mid) <= days) lower = mid; else upper = mid; }
  const year = lower; let dayInYear = days - yearStart(year), month = 1;
  while (dayInYear >= BigInt(monthDays(year, month))) { dayInYear -= BigInt(monthDays(year, month)); month++; }
  const pad = (n: bigint | number, width = 2) => String(n).padStart(width, '0');
  const yearText = (year < 0n ? '-' : '') + pad(year < 0n ? -year : year, 4);
  const hour = value.endOfDay ? 24n : clock / 3600n; clock %= 3600n;
  let fraction = '', fractionRest = remainder, factor = local.denominator;
  while (factor % 10n === 0n && factor > 1n) factor /= 10n;
  if (factor !== 1n) throw new TypeError('Date/time fraction must have a decimal denominator');
  if (fractionRest !== 0n) {
    const scale = local.denominator.toString().length - 1;
    fraction = '.' + fractionRest.toString().padStart(scale, '0');
  }
  const zone = value.offset === null ? '' : value.offset === 0 ? 'Z'
    : (value.offset < 0 ? '-' : '+') + pad(Math.floor(Math.abs(value.offset) / 60)) + ':' + pad(Math.abs(value.offset) % 60);
  return `${yearText}-${pad(month)}-${pad(dayInYear + 1n)}T${pad(hour)}:${pad(clock / 60n)}:${pad(clock % 60n)}${fraction}${zone}`;
}

function intersect(left: DateTimeInterval, right: DateTimeInterval): DateTimeInterval | null {
  if (left.zoned !== right.zoned) return null;
  let lower = left.lower, upper = left.upper;
  if (right.lower !== null) {
    const cmp = lower === null ? 1 : compareExact(right.lower.value, lower.value);
    if (cmp > 0) lower = right.lower;
    else if (cmp === 0 && lower !== null) lower = {value: lower.value, inclusive: lower.inclusive && right.lower.inclusive};
  }
  if (right.upper !== null) {
    const cmp = upper === null ? -1 : compareExact(right.upper.value, upper.value);
    if (cmp < 0) upper = right.upper;
    else if (cmp === 0 && upper !== null) upper = {value: upper.value, inclusive: upper.inclusive && right.upper.inclusive};
  }
  if (lower !== null && upper !== null) {
    const cmp = compareExact(lower.value, upper.value);
    if (cmp > 0 || cmp === 0 && (!lower.inclusive || !upper.inclusive)) return null;
  }
  return {zoned: left.zoned, lower, upper};
}
export function intersectDateTimes(left: DateTimeSpace, right: DateTimeSpace): DateTimeInterval[] {
  return left.flatMap(a => right.flatMap(b => { const common = intersect(a, b); return common === null ? [] : [common]; }));
}
export function subtractDateTimes(left: DateTimeSpace, right: DateTimeSpace): DateTimeInterval[] {
  let cells = left.slice();
  for (const exclusion of right) cells = cells.flatMap(cell => {
    const common = intersect(cell, exclusion); if (common === null) return [cell];
    const parts: DateTimeInterval[] = [];
    if (common.lower !== null) { const before = intersect(cell, {zoned: cell.zoned, lower: null, upper: {value: common.lower.value, inclusive: !common.lower.inclusive}}); if (before !== null) parts.push(before); }
    if (common.upper !== null) { const after = intersect(cell, {zoned: cell.zoned, lower: {value: common.upper.value, inclusive: !common.upper.inclusive}, upper: null}); if (after !== null) parts.push(after); }
    return parts;
  });
  return cells;
}

function predicateSpace(predicate: PositiveDataRange): DateTimeSpace | null {
  const iri = predicate instanceof LiteralDataRange ? predicate.iri : predicate instanceof DatatypeRestriction ? predicate.datatypeIRI : null;
  if (!isDateTimeDatatype(iri)) return null;
  let cells: DateTimeSpace = [{zoned: true, lower: null, upper: null}, ...(iri === XSD + 'dateTime' ? [{zoned: false, lower: null, upper: null}] : [])];
  if (predicate instanceof DatatypeRestriction) for (const facet of predicate.facets) {
    if (!orderedFacets.includes(facet.facetIRI)) return null;
    const bound = parseDateTime(facet.lexicalValue, facet.datatypeIRI ?? ''); if (bound === null) return null;
    const isLower = facet.facetIRI === XSD + 'minInclusive' || facet.facetIRI === XSD + 'minExclusive';
    cells = cells.flatMap(cell => {
      const sameKind = cell.zoned === (bound.offset !== null);
      const endpoint: Endpoint = {value: sameKind ? bound.timeline : shift(bound.timeline, isLower ? correction : -correction), inclusive: sameKind && facet.facetIRI.endsWith('Inclusive')};
      const next = intersect(cell, {zoned: cell.zoned, lower: isLower ? endpoint : null, upper: isLower ? null : endpoint});
      return next === null ? [] : [next];
    });
  }
  return cells;
}
export function dateTimePredicate(predicate: PositiveDataRange): DateTimeSpace | null {
  if (predicateSpaces.has(predicate)) return predicateSpaces.get(predicate) ?? null;
  const space = predicateSpace(predicate); predicateSpaces.set(predicate, space); return space;
}
export function dateTimeMembership(constant: Constant, predicate: PositiveDataRange): boolean | null {
  const space = dateTimePredicate(predicate); if (space === null) return null;
  const value = dateTimeValue(constant); if (value === null) return false;
  return space.some(cell => cell.zoned === (value.offset !== null)
    && (cell.lower === null || (cell.lower.inclusive ? compareExact(value.timeline, cell.lower.value) >= 0 : compareExact(value.timeline, cell.lower.value) > 0))
    && (cell.upper === null || (cell.upper.inclusive ? compareExact(value.timeline, cell.upper.value) <= 0 : compareExact(value.timeline, cell.upper.value) < 0)));
}
export function dateTimeConjunction(positives: readonly PositiveDataRange[], negatives: readonly PositiveDataRange[] = []): DateTimeSpace | null {
  let result: DateTimeSpace | null = null;
  for (const predicate of positives) { const next = dateTimePredicate(predicate); if (next !== null) result = result === null ? next : intersectDateTimes(result, next); }
  if (result === null) return null;
  for (const predicate of negatives) { const next = dateTimePredicate(predicate); if (next !== null) result = subtractDateTimes(result, next); }
  return result;
}
export function validateDateTimeLiteral(constant: Constant): void {
  if (isDateTimeDatatype(constant.datatypeIRI) && dateTimeValue(constant) === null) throw new TypeError('Malformed date/time literal');
}
export function validateDateTimeFacets(iri: string, facets: readonly FacetRestriction[]): void {
  if (!isDateTimeDatatype(iri)) return;
  for (const facet of facets) if (!orderedFacets.includes(facet.facetIRI) || parseDateTime(facet.lexicalValue, facet.datatypeIRI ?? '') === null) throw new TypeError('Date/time facets require a supported ordering facet and a date/time bound');
}

/** Exact finite timeline points. Zoned points have one identity per legal minute offset. */
export function enumerateDateTimes(space: DateTimeSpace, limit = 100000): Constant[] | null {
  if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError('Invalid date enumeration limit');
  // Any nonempty interval with distinct endpoints contains infinitely many decimal seconds.
  for (const cell of space) {
    if (cell.lower === null || cell.upper === null || compareExact(cell.lower.value, cell.upper.value) !== 0) return null;
  }
  const result: Constant[] = [], seen = new Set<string>();
  for (const cell of space) {
    if (cell.lower === null || cell.upper === null || !cell.lower.inclusive || !cell.upper.inclusive) continue;
    const timeline = cell.lower.value;
    for (let offset = cell.zoned ? -840 : 0; offset <= (cell.zoned ? 840 : 0); offset++) {
      const lexical = formatDateTime({timeline, offset: cell.zoned ? offset : null, endOfDay: false});
      let divisor = timeline.numerator < 0n ? -timeline.numerator : timeline.numerator, remainder = timeline.denominator;
      while (remainder !== 0n) { const next = divisor % remainder; divisor = remainder; remainder = next; }
      const key = String(timeline.numerator / divisor) + '/' + String(timeline.denominator / divisor) + ':' + (cell.zoned ? String(offset) : 'local');
      if (seen.has(key)) continue;
      if (result.length >= limit) return null;
      seen.add(key); result.push(createConstant(lexical, XSD + 'dateTime'));
    }
  }
  return result;
}
