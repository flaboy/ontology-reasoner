import test from 'node:test';
import assert from 'node:assert/strict';
import {constantsEqual, constantMembership, checkConstraintsSatisfiable} from '../../lib/datatypes/DatatypeReasoning.mjs';
import {createConstant} from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {createReasoner, E} from '../../lib/index.mjs';
import {parseDateTime, formatDateTime, intersectDateTimes, subtractDateTimes, dateTimeConjunction, enumerateDateTimes} from '../../lib/datatypes/DateTimeValueSpace.mjs';
import type {DateTimeInterval} from '../../lib/datatypes/DateTimeValueSpace.mjs';
import {compareExact} from '../../lib/datatypes/ExactNumeric.mjs';
import {readFileSync} from 'node:fs';

const date = (value: string, type = 'dateTime') => createConstant(value, P.XSD + type);
const range = (lower: string, upper: string) => P.internDatatypeRestriction(P.XSD + 'dateTime', [
  {facetIRI: P.XSD + 'minInclusive', lexicalValue: lower, datatypeIRI: P.XSD + 'dateTime'},
  {facetIRI: P.XSD + 'maxInclusive', lexicalValue: upper, datatypeIRI: P.XSD + 'dateTime'}
]);

test('The HermiT millisecond regression retains distinct exact XSD seconds and a valid Gregorian date',()=>{
 const first=parseDateTime('2018-11-01T00:44:58.37'),second=parseDateTime('2018-11-01T00:44:58.370101');assert(first&&second);
 assert.equal(compareExact(first.timeline,second.timeline),-1);assert.equal(first.offset,second.offset);assert.equal(formatDateTime(second),'2018-11-01T00:44:58.370101');
 assert.equal(constantsEqual(date('2018-11-01T00:44:58.37'),date('2018-11-01T00:44:58.370101')),false);
 assert.equal(parseDateTime('2018-10-32T00:44:58.370'),null);
});
test('Pinned HermiT midnight resources contain 1681 offset identities and two end-of-day aliases',()=>{
 for(const [file,base]of [['datetime-2.txt','1926-11-26T11:00:00Z'],['datetime-3.txt','-1926-11-26T11:00:00Z']]){
  const rows=readFileSync(new URL('../hermit-source/resources/org/semanticweb/HermiT/reasoner/res/'+file,import.meta.url),'utf8').trim().split(/\r?\n/),point=parseDateTime(base!);assert(point);assert.equal(rows.length,1683);
  const byOffset=new Map<number,string>();for(const lexical of rows){const parsed=parseDateTime(lexical);assert(parsed&&parsed.offset!==null);assert.equal(compareExact(parsed.timeline,point.timeline),0);byOffset.set(parsed.offset,lexical);}
  assert.equal(byOffset.size,1681);for(let offset=-840;offset<=840;offset++)assert(byOffset.has(offset));
  const endpoint={value:point.timeline,inclusive:true},actual=enumerateDateTimes([{zoned:true,lower:endpoint,upper:endpoint}]);assert(actual);assert.equal(actual.length,1681);
  for(const value of actual){const parsed=parseDateTime(value.lexicalValue);assert(parsed&&parsed.offset!==null);const original=byOffset.get(parsed.offset);assert(original);assert(constantsEqual(value,date(original)));}
 }
});
const positive = (predicate: P.PositiveDataRange) => ({predicate, positive: true});

test('OWL date value identity preserves offsets, exact decimal seconds and dateTimeStamp membership', () => {
  assert.equal(constantsEqual(date('1956-06-25T04:00:00-05:00'), date('1956-06-25T10:00:00+01:00')), false);
  assert.equal(constantsEqual(date('2000-01-01T00:00:00.0001Z'), date('2000-01-01T00:00:00.0002Z')), false);
  assert.equal(constantsEqual(date('2000-01-01T00:00:00.1Z'), date('2000-01-01T00:00:00.100+00:00', 'dateTimeStamp')), true);
  const stamp = P.internLiteralDataRange(P.XSD + 'dateTimeStamp');
  assert.equal(constantMembership(date('2000-01-01T00:00:00Z'), stamp), true);
  assert.equal(constantMembership(date('2000-01-01T00:00:00'), stamp), false);
});

test('mixed timezone facets exclude incomparable values and preserve arbitrarily close decimal bounds', () => {
  const local = '1965-04-15T00:00:00';
  for (const upper of ['1965-04-15T00:00:01Z', '1965-04-15T00:00:00-14:00']) {
    assert.equal(checkConstraintsSatisfiable([positive(range(local, upper))]).satisfiable, false);
  }
  const tiny = range(local, '1965-04-15T00:00:00.000000000000000000000000000001-14:00');
  assert.equal(checkConstraintsSatisfiable([positive(tiny)]).satisfiable, true);
  assert.equal(constantMembership(date('1965-04-15T00:00:00-14:00'), range(local, '1965-04-16T00:00:00Z')), false);
  assert.equal(constantMembership(date('1965-04-15T00:00:00.0001-14:00'), range(local, '1965-04-16T00:00:00Z')), true);
});

test('date facets compare timeline values rather than local spellings or host timezone', () => {
  const sameInstant = range('1956-06-25T04:00:00-05:00', '1956-06-25T04:00:00-05:00');
  assert.equal(constantMembership(date('1956-06-25T10:00:00+01:00'), sameInstant), true);
  assert.equal(constantMembership(date('1956-06-25T10:00:00'), sameInstant), false);
  const precise = range('2000-01-01T00:00:00.00015Z', '2000-01-01T00:00:00.00025Z');
  assert.equal(constantMembership(date('2000-01-01T00:00:00.0001Z'), precise), false);
  assert.equal(constantMembership(date('2000-01-01T00:00:00.0002Z'), precise), true);
});

test('functional date properties clash on different offsets at the same instant', () => {
  const p = E.dataProperty('urn:datetime:p'), i = E.namedIndividual('urn:datetime:i');
  const reasoner = createReasoner([
    {axiomType: E.AxiomType.FUNCTIONAL_DATA_PROPERTY, property: p},
    E.dataPropertyAssertion(p, i, E.literal('1956-06-25T04:00:00-05:00', P.XSD + 'dateTime')),
    E.dataPropertyAssertion(p, i, E.literal('1956-06-25T10:00:00+01:00', P.XSD + 'dateTime'))
  ]);
  try { assert.equal(reasoner.isConsistent(), false); } finally { reasoner.dispose(); }
});

test('date literal loading validates Gregorian dates, timezone limits and required stamp offsets', () => {
  const p = E.dataProperty('urn:datetime:p'), i = E.namedIndividual('urn:datetime:i');
  for (const lexical of ['2001-02-29T00:00:00Z', '2000-02-30T00:00:00Z', '2000-01-01T24:00:00.001Z',
    '2000-01-01T00:00:60Z', '2000-01-01T00:00:00+14:01', '00000-01-01T00:00:00Z', '2000-01-01']) {
    assert.throws(() => createReasoner([E.dataPropertyAssertion(p, i, E.literal(lexical, P.XSD + 'dateTime'))]), /date\/time/i);
  }
  assert.throws(() => createReasoner([E.dataPropertyAssertion(p, i, E.literal('2000-01-01T00:00:00', P.XSD + 'dateTimeStamp'))]), /date\/time/i);
  assert.throws(() => createReasoner([{axiomType: E.AxiomType.DATA_PROPERTY_RANGE, property: p,
    range: E.datatypeRestriction(E.datatype(P.XSD + 'dateTime'), [{facet: P.XSD + 'minInclusive', value: E.literal('1', P.XSD + 'integer')}])}]), /date\/time/i);
});

test('Gregorian parsing and formatting round-trip year zero, BCE, large years and decimal precision', () => {
  for (const lexical of ['0000-02-29T00:00:00Z', '-0001-12-31T23:59:59-14:00', '-0400-02-29T03:04:05+01:30',
    '1000000000000-02-29T03:04:05.000000000000000001Z', '2000-02-29T12:34:56.1234567890123456789']) {
    const value = parseDateTime(lexical); assert(value);
    assert.equal(formatDateTime(value), lexical);
    const roundTrip = parseDateTime(formatDateTime(value)); assert(roundTrip);
    assert.equal(compareExact(roundTrip.timeline, value.timeline), 0);
  }
  const before = parseDateTime('-0001-12-31T23:59:59Z'), after = parseDateTime('0000-01-01T00:00:00Z'); assert(before && after);
  assert.equal(after.timeline.numerator / after.timeline.denominator - before.timeline.numerator / before.timeline.denominator, 1n);
  assert.equal(parseDateTime('-0100-02-29T00:00:00Z'), null);
});

test('exact date interval intersection and complement agree with independent bounded witnesses', () => {
  const endpoint = (n: bigint, inclusive: boolean) => ({value: {numerator: n, denominator: 10n}, inclusive});
  const contains = (cells: readonly DateTimeInterval[], n: bigint) => cells.some(cell =>
    (cell.lower === null || n * cell.lower.value.denominator > cell.lower.value.numerator * 10n
      || cell.lower.inclusive && n * cell.lower.value.denominator === cell.lower.value.numerator * 10n)
    && (cell.upper === null || n * cell.upper.value.denominator < cell.upper.value.numerator * 10n
      || cell.upper.inclusive && n * cell.upper.value.denominator === cell.upper.value.numerator * 10n));
  let witnesses = 0;
  for (const lowerInclusive of [false, true]) for (const upperInclusive of [false, true]) {
    const left: DateTimeInterval = {zoned: false, lower: endpoint(-10n, lowerInclusive), upper: endpoint(20n, upperInclusive)};
    const right: DateTimeInterval = {zoned: false, lower: endpoint(0n, upperInclusive), upper: endpoint(30n, lowerInclusive)};
    const intersection = intersectDateTimes([left], [right]), difference = subtractDateTimes([left], [right]);
    for (let n = -20n; n <= 40n; n++) {
      assert.equal(contains(intersection, n), contains([left], n) && contains([right], n));
      assert.equal(contains(difference, n), contains([left], n) && !contains([right], n)); witnesses++;
    }
    assert.deepEqual(intersectDateTimes([left], [{...right, zoned: true}]), []);
  }
  assert.equal(witnesses, 244);
});

test('XSD 1.1 end-of-day aliases share identity across Gregorian boundaries', () => {
  for (const [end, midnight] of [
    ['1965-04-14T24:00:00', '1965-04-15T00:00:00'],
    ['2000-02-29T24:00:00Z', '2000-03-01T00:00:00+00:00'],
    ['1999-12-31T24:00:00+14:00', '2000-01-01T00:00:00+14:00'],
    ['-0001-12-31T24:00:00Z', '0000-01-01T00:00:00Z']
  ] as const) {
    assert.equal(constantsEqual(date(end), date(midnight)), true);
    const p = E.dataProperty('urn:datetime:day-end'), i = E.namedIndividual('urn:datetime:subject');
    const reasoner = createReasoner([
      {axiomType: E.AxiomType.FUNCTIONAL_DATA_PROPERTY, property: p},
      E.dataPropertyAssertion(p, i, E.literal(end, P.XSD + 'dateTime')),
      E.dataPropertyAssertion(p, i, E.literal(midnight, P.XSD + 'dateTime'))
    ]);
    try { assert.equal(reasoner.isConsistent(), true); } finally { reasoner.dispose(); }
  }
});

test('XSD 1.1 midnight finite cardinality excludes a second spelling as a distinct value', () => {
  const p = E.dataProperty('urn:datetime:finite'), i = E.namedIndividual('urn:datetime:subject');
  const point = E.datatypeRestriction(E.datatype(P.XSD + 'dateTime'), ['minInclusive', 'maxInclusive'].map(facet =>
    ({facet: P.XSD + facet, value: E.literal('1965-04-15T00:00:00', P.XSD + 'dateTime')})));
  for (const [count, expected] of [[1, true], [2, false]] as const) {
    const reasoner = createReasoner([E.classAssertion(E.dataMinCardinality(count, p, point), i)]);
    try { assert.equal(reasoner.isConsistent(), expected); } finally { reasoner.dispose(); }
  }
  const pointPredicate = range('1965-04-15T00:00:00', '1965-04-15T00:00:00');
  assert.equal(checkConstraintsSatisfiable([positive(pointPredicate),
    {predicate: P.internConstantEnumeration([date('1965-04-14T24:00:00')]), positive: false}]).satisfiable, false);
});


test('finite date enumeration deduplicates intervals and preserves all 1681 timezone identities', () => {
  const local = dateTimeConjunction([range('1965-04-15T00:00:00', '1965-04-15T00:00:00')]); assert(local);
  assert.deepEqual(enumerateDateTimes([...local, ...local])?.map(value => value.lexicalValue), ['1965-04-15T00:00:00']);
  const zoned = dateTimeConjunction([range('1965-04-15T00:00:00Z', '1965-04-15T00:00:00Z')]); assert(zoned);
  const values = enumerateDateTimes(zoned); assert(values);
  assert.equal(values.length, 1681);
  const offsets = new Set(values.map(value => parseDateTime(value.lexicalValue)?.offset));
  assert.equal(offsets.size, 1681); assert(offsets.has(-840) && offsets.has(840));
  assert(values.every(value => constantMembership(value, range('1965-04-15T00:00:00Z', '1965-04-15T00:00:00Z'))));
  assert.equal(enumerateDateTimes(zoned, 1680), null);
  const interval = dateTimeConjunction([range('1965-04-15T00:00:00', '1965-04-15T00:00:00.000000000001')]); assert(interval);
  assert.equal(enumerateDateTimes(interval), null);
});


test('finite point enumeration deduplicates equal decimal timelines with different retained precision', () => {
  const first = dateTimeConjunction([range('2000-01-01T00:00:00.1', '2000-01-01T00:00:00.1')]);
  const second = dateTimeConjunction([range('2000-01-01T00:00:00.100', '2000-01-01T00:00:00.100')]);
  assert(first && second); assert.equal(enumerateDateTimes([...first, ...second])?.length, 1);
});
