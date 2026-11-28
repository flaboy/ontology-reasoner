import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { constantMembership, constantsEqual, enumerateFiniteSpace, checkConstraintsSatisfiable, numericSubsumes } from '../../lib/datatypes/DatatypeReasoning.mjs';
import { Constant } from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import { createReasoner, E } from '../../lib/index.mjs';
const integer = P.XSD + 'integer', decimal = P.XSD + 'decimal', rational = 'http://www.w3.org/2002/07/owl#rational', real = 'http://www.w3.org/2002/07/owl#real';
const named = (iri: string) => P.internLiteralDataRange(iri);
const range = (iri: string, lo: string, hi: string, exclusive = false) => P.internDatatypeRestriction(iri, [
    { facetIRI: P.XSD + (exclusive ? 'minExclusive' : 'minInclusive'), lexicalValue: lo, datatypeIRI: decimal },
    { facetIRI: P.XSD + (exclusive ? 'maxExclusive' : 'maxInclusive'), lexicalValue: hi, datatypeIRI: decimal }
]);
const positive = (predicate: P.PositiveDataRange) => ({ predicate, positive: true });
const negative = (predicate: P.PositiveDataRange) => ({ predicate, positive: false });
// Sources: HermiT Numbers / NumberInterval / OWLRealDatatypeHandler, fixed reference commit;
// NumericsTest.testMinInclusiveInt, testIntMinusInt, testRealNotDecimal and W3C OWL 2 §4.1.
test('integer value membership uses exact derived-type bounds and integral decimal values', () => {
    assert.equal(constantMembership(new Constant('9223372036854775807', integer), named(P.XSD + 'long')), true);
    assert.equal(constantMembership(new Constant('9223372036854775808', integer), named(P.XSD + 'long')), false);
    assert.equal(constantMembership(new Constant('18446744073709551615', integer), named(P.XSD + 'unsignedLong')), true);
    assert.equal(constantMembership(new Constant('18446744073709551616', integer), named(P.XSD + 'unsignedLong')), false);
    assert.equal(constantMembership(new Constant('3.0', decimal), named(integer)), true);
    assert.equal(constantMembership(new Constant('3.1', decimal), named(integer)), false);
});
test('integer projection rounds fractional and negative open bounds in the correct direction', () => {
    assert.deepEqual(enumerateFiniteSpace([range(integer, '2.2', '4.2', true)])?.map(v => v.lexicalValue), ['3', '4']);
    assert.deepEqual(enumerateFiniteSpace([range(integer, '-4.2', '-2.2', true)])?.map(v => v.lexicalValue), ['-4', '-3']);
    assert.deepEqual(enumerateFiniteSpace([range(integer, '2.2', '2.8')]), []);
    assert.deepEqual(enumerateFiniteSpace([range(integer, '3', '3', true)]), []);
});
test('intersection retains every integer base bound and is independent of restriction order', () => {
    const byte = named(P.XSD + 'byte'), bound = range(decimal, '126.2', '300');
    for (const ps of [[byte, bound], [bound, byte]])
        assert.deepEqual(enumerateFiniteSpace(ps)?.map(v => v.lexicalValue), ['127']);
});
test('arbitrary precision bounded enumeration terminates and retains every adjacent integer', () => {
    const url = new URL('../../lib/datatypes/DatatypeReasoning.mjs', import.meta.url).href;
    const predicates = new URL('../../lib/model/DLPredicate.mjs', import.meta.url).href;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `import {enumerateFiniteSpace} from ${JSON.stringify(url)};import * as P from ${JSON.stringify(predicates)}; const range=P.internDatatypeRestriction(P.XSD+'integer',[{facetIRI:P.XSD+'minInclusive',lexicalValue:'9007199254740992',datatypeIRI:P.XSD+'integer'},{facetIRI:P.XSD+'maxInclusive',lexicalValue:'9007199254740994',datatypeIRI:P.XSD+'integer'}]);console.log(JSON.stringify(enumerateFiniteSpace([range])?.map(v=>v.lexicalValue)));`], { timeout: 2000, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr || result.error?.message);
    assert.deepEqual(JSON.parse(result.stdout), ['9007199254740992', '9007199254740993', '9007199254740994']);
});
test('interval subtraction proves coverage across huge finite and unbounded integer domains', () => {
    assert.equal(checkConstraintsSatisfiable([positive(range(integer, '-100000000000000000000', '100000000000000000000')), negative(range(decimal, '-100000000000000000000', '0')), negative(range(integer, '1', '100000000000000000000'))]).satisfiable, false);
    assert.equal(checkConstraintsSatisfiable([positive(named(integer)), negative(P.internDatatypeRestriction(integer, [{ facetIRI: P.XSD + 'maxInclusive', lexicalValue: '0', datatypeIRI: integer }])), negative(P.internDatatypeRestriction(integer, [{ facetIRI: P.XSD + 'minInclusive', lexicalValue: '1', datatypeIRI: integer }]))]).satisfiable, false);
});
test('numeric tower separates exact value strata and normalizes rational literal identity', () => {
    assert.equal(constantsEqual(new Constant('2/6', rational), new Constant('1/3', rational)), true);
    assert.equal(constantsEqual(new Constant('10/4', rational), new Constant('2.50', decimal)), true);
    assert.equal(constantMembership(new Constant('1/3', rational), named(real)), true);
    assert.equal(constantMembership(new Constant('1/3', rational), named(decimal)), false);
    assert.equal(constantMembership(new Constant('5/2', rational), named(decimal)), true);
    assert.equal(numericSubsumes(real, rational), true);
    assert.equal(numericSubsumes(rational, decimal), true);
    assert.equal(checkConstraintsSatisfiable([positive(named(decimal)), negative(named(integer)), positive(range(decimal, '2', '2'))]).satisfiable, false);
    assert.equal(checkConstraintsSatisfiable([positive(named(real)), negative(named(rational))]).satisfiable, true);
    assert.equal(checkConstraintsSatisfiable([positive(named(rational)), negative(named(decimal)), positive(range(rational, '2', '2'))]).satisfiable, false);
});
test('rational literals reach actual ontology execution and malformed exact numerics are rejected', () => {
    const individual = E.namedIndividual('urn:numeric:i'), property = E.dataProperty('urn:numeric:p');
    const r = createReasoner([E.dataPropertyAssertion(property, individual, E.literal('1/3', rational))]);
    try {
        assert.equal(r.isConsistent(), true);
    }
    finally {
        r.dispose();
    }
    for (const [lexical, type] of [['1/0', rational], ['1/-3', rational], ['1.2', integer], ['2e3', decimal]] as const) {
        assert.throws(() => createReasoner([E.dataPropertyAssertion(property, individual, E.literal(lexical, type))]));
    }
});
test('IEEE floating datatypes are disjoint from each other and from exact numeric families', () => {
    for (const [left, right] of [[P.XSD + 'float', P.XSD + 'double'], [integer, P.XSD + 'double'], [rational, P.XSD + 'float']] as const) {
        assert.equal(numericSubsumes(left, right), false);
        assert.equal(numericSubsumes(right, left), false);
        assert.equal(checkConstraintsSatisfiable([positive(named(left)), positive(named(right))]).satisfiable, false);
    }
});
test('integer interval difference agrees with an independent bounded witness enumeration', () => {
    for (const lower of [-3, -2.5, 0, 1.5])
        for (const upper of [0, 2.5, 4])
            for (const open of [false, true]) {
                const restriction = range(integer, String(lower), String(upper), open);
                for (const negativeLower of [-2, 0, 2])
                    for (const negativeUpper of [0, 2, 3]) {
                        const exclusion = range(decimal, String(negativeLower), String(negativeUpper));
                        const witnesses = Array.from({ length: 17 }, (_, index) => index - 8).filter(n => (open ? n > lower && n < upper : n >= lower && n <= upper) && !(n >= negativeLower && n <= negativeUpper));
                        assert.equal(checkConstraintsSatisfiable([positive(restriction), negative(exclusion)]).satisfiable, witnesses.length !== 0, JSON.stringify({ lower, upper, open, negativeLower, negativeUpper }));
                    }
            }
});
