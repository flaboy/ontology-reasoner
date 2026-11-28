import test from 'node:test';
import assert from 'node:assert/strict';
import {SequenceValueSpaceSubset, parseSequenceLiteral, MalformedSequenceLiteralError, InfiniteSequenceSpaceError, SequenceEnumerationLimitError} from '../../lib/datatypes/SequenceValueSpaceSubset.mjs';
import {analyzeLanguage, enumerateLanguage, patternLanguage, intersectLanguage, literalLanguage} from '../../lib/datatypes/CharacterLanguage.mjs';
import {XSD, internDatatypeRestriction} from '../../lib/model/DLPredicate.mjs';
import {createConstant} from '../../lib/model/Term.mjs';
import type {Constant} from '../../lib/model/Term.mjs';

const restriction = (iri: string, ...facets: readonly [string, string, string][]) => internDatatypeRestriction(iri,
  facets.map(([name, lexicalValue, datatypeIRI]) => ({facetIRI: XSD + name, lexicalValue, datatypeIRI})));

test('language cardinality distinguishes large finite spaces, infinite spaces and dead cycles without enumeration', () => {
  assert.deepEqual(analyzeLanguage(patternLanguage('[ab]{20}'), 2n ** 20n + 1n), {kind: 'finite', cappedCount: 2n ** 20n});
  assert.deepEqual(analyzeLanguage(patternLanguage('[ab]{20}'), 5000n), {kind: 'finite', cappedCount: 5000n});
  assert.deepEqual(analyzeLanguage(patternLanguage('(a|b)*'), 5000n), {kind: 'infinite'});
  assert.deepEqual(analyzeLanguage(patternLanguage('(a|b)*#'), 1n), {kind: 'finite', cappedCount: 0n});
  assert.deepEqual(analyzeLanguage(intersectLanguage(patternLanguage('a*'), literalLanguage('aaa')), 5n), {kind: 'finite', cappedCount: 1n});
  const deep = 'a'.repeat(6000), singleton = literalLanguage(deep);
  assert.deepEqual(analyzeLanguage(singleton, 2n), {kind: 'finite', cappedCount: 1n});
  assert.deepEqual(enumerateLanguage(singleton, 1), [deep]);
});

test('sequence subsets count binary and text domains algebraically beyond the enumeration budget', () => {
  const binary = SequenceValueSpaceSubset.fromRestriction(restriction(XSD + 'hexBinary', ['maxLength', '2', XSD + 'integer']));
  assert.equal(binary.hasCardinalityAtLeast(1n + 256n + 256n * 256n), true);
  assert.equal(binary.hasCardinalityAtLeast(2n + 256n + 256n * 256n), false);
  assert.throws(() => binary.enumerateDataValues([], 10), SequenceEnumerationLimitError);
  const strings = SequenceValueSpaceSubset.fromRestriction(restriction(XSD + 'string', ['pattern', '[ab]{20}', XSD + 'string']));
  assert.equal(strings.hasCardinalityAtLeast(2n ** 20n), true);
  assert.equal(strings.hasCardinalityAtLeast(2n ** 20n + 1n), false);
  assert.equal(strings.hasCardinalityAtLeast(0), true);
});

test('URI subset negation and enumeration use actual decoded values and do not conflate budget with infinity', () => {
  const uri = (value: string) => parseSequenceLiteral(value, XSD + 'anyURI');
  const source = SequenceValueSpaceSubset.fromRestriction(restriction(XSD + 'anyURI', ['pattern', 'ab(c*)', XSD + 'string']));
  assert.equal(source.hasCardinalityAtLeast(5000), true);
  assert.throws(() => source.enumerateDataValues([]), InfiniteSequenceSpaceError);
  const finite = source.conjoinWithDRNegation(restriction(XSD + 'anyURI', ['minLength', '5', XSD + 'integer']));
  assert.equal(finite.hasCardinalityAtLeast(3), true); assert.equal(finite.hasCardinalityAtLeast(4), false);
  const values = new Set<Constant>(); finite.enumerateDataValues(values);
  assert.deepEqual([...values].map(value => value.lexicalValue).sort(), ['ab', 'abc', 'abcc']);
  assert.equal(finite.containsDataValue(uri('abc')), true);
  assert.equal(finite.containsDataValue(uri('abccc')), false);
  assert.equal(finite.containsDataValue(createConstant('abc', XSD + 'string')), false);
  assert.equal(source.containsDataValue(uri('abccccccccccc')), true);
});

test('sequence parsing exposes a typed malformed-literal error and rejects noninteger cardinalities', () => {
  assert.throws(() => parseSequenceLiteral('abc 123', XSD + 'anyURI'), MalformedSequenceLiteralError);
  const subset = SequenceValueSpaceSubset.fromRestriction(restriction(XSD + 'anyURI'));
  assert.throws(() => subset.hasCardinalityAtLeast(1.5), RangeError);
  assert.throws(() => subset.enumerateDataValues([], -1), RangeError);
});
