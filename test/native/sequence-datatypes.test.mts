import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { constantMembership, constantsEqual, checkConstraintsSatisfiable, enumerateFiniteSpace } from '../../lib/datatypes/DatatypeReasoning.mjs';
import { createConstant } from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import { createReasoner, E } from '../../lib/index.mjs';
const text = P.XSD + 'string', uri = P.XSD + 'anyURI', hex = P.XSD + 'hexBinary', base64 = P.XSD + 'base64Binary';
const restriction = (type: string, facets: readonly (readonly [
    string,
    string
])[]) => P.internDatatypeRestriction(type, facets.map(([name, lexical]) => ({ facetIRI: P.XSD + name, lexicalValue: lexical, datatypeIRI: name === 'pattern' ? text : P.XSD + 'integer' })));
const pos = (predicate: P.PositiveDataRange) => ({ predicate, positive: true });
const neg = (predicate: P.PositiveDataRange) => ({ predicate, positive: false });
test('length membership uses typed integer facets, Unicode scalars and decoded octets', () => {
    for (const [lex, type, length] of [['ab', text, '2'], ['😀', text, '1'], ['ab', uri, '2'], ['0aFF', hex, '2'], ['Cv8=', base64, '2']] as const) {
        assert.equal(constantMembership(createConstant(lex, type), restriction(type, [['length', length]])), true);
        assert.equal(constantMembership(createConstant(lex, type), restriction(type, [['length', String(Number(length) + 1)]])), false);
    }
});
test('binary aliases compare decoded values while codec value spaces remain disjoint', () => {
    assert.equal(constantsEqual(createConstant('0aFF', hex), createConstant('0Aff', hex)), true);
    assert.equal(constantsEqual(createConstant('C v 8=\n', base64), createConstant('Cv8=', base64)), true);
    assert.equal(constantsEqual(createConstant('0AFF', hex), createConstant('Cv8=', base64)), false);
    assert.equal(checkConstraintsSatisfiable([pos(P.internLiteralDataRange(hex)), pos(P.internLiteralDataRange(base64))]).satisfiable, false);
});
test('empty string and binary spaces contain one value and support negative length subtraction', () => {
    for (const type of [text, uri, hex, base64]) {
        const zero = restriction(type, [['minLength', '0']]), nonempty = restriction(type, [['minLength', '1']]);
        assert.equal(checkConstraintsSatisfiable([pos(zero), neg(nonempty), neg(P.internConstantEnumeration([createConstant('', type)]))]).satisfiable, false);
        assert.equal(enumerateFiniteSpace([restriction(type, [['length', '0']])])?.length, 1);
    }
});
test('pattern languages match entire strings and enumerate finite alternatives', () => {
    const r = restriction(text, [['pattern', 'ab(c|d|e)']]);
    assert.equal(constantMembership(createConstant('zabc', text), r), false);
    assert.deepEqual(enumerateFiniteSpace([r])?.map(c => c.lexicalValue).sort(), ['abc', 'abd', 'abe']);
    assert.equal(checkConstraintsSatisfiable([pos(r), neg(P.internConstantEnumeration(['abc', 'abd', 'abe'].map(s => createConstant(s, text))))]).satisfiable, false);
});
test('length bounds and complement turn cyclic pattern languages into exact finite sets', () => {
    const r = restriction(text, [['pattern', 'ab(c*)']]);
    const cap = restriction(text, [['minLength', '5']]);
    assert.equal(checkConstraintsSatisfiable([pos(r), neg(cap), neg(P.internConstantEnumeration(['ab', 'abc', 'abcc'].map(s => createConstant(s, text))))]).satisfiable, false);
    assert.deepEqual(enumerateFiniteSpace([restriction(uri, [['pattern', 'ab(c+)'], ['minLength', '4'], ['maxLength', '5']])])?.map(c => c.lexicalValue).sort(), ['abcc', 'abccc']);
});
test('regular language intersection, subtraction, negated classes and counted repetitions agree', () => {
    const letters = restriction(text, [['pattern', '[a-c]{2,3}']]);
    const excluded = restriction(text, [['pattern', '[^b]*']]);
    const allowed = restriction(text, [['pattern', 'bb|bc']]);
    assert.equal(checkConstraintsSatisfiable([pos(letters), neg(excluded), pos(allowed)]).satisfiable, true);
    assert.equal(checkConstraintsSatisfiable([pos(letters), neg(excluded), pos(restriction(text, [['pattern', 'aa|ac']]))]).satisfiable, false);
});
test('sequence facet and literal validation rejects invalid encoding and wrong bound types at ontology input', () => {
    const i = E.namedIndividual('urn:seq:i'), p = E.dataProperty('urn:seq:p');
    for (const [lex, type] of [['ABC', hex], ['XX', hex], ['A===', base64], ['Cv9=', base64]] as const)
        assert.throws(() => createReasoner([E.dataPropertyAssertion(p, i, E.literal(lex, type))]), /Malformed sequence literal/);
    assert.throws(() => createReasoner([{ axiomType: S.DataPropertyRange, property: p, range: E.datatypeRestriction(E.datatype(text), [{ facet: P.XSD + 'length', value: E.literal('2') }]) }]), /requires a nonnegative integer/);
});
test('IRI value-space automata accept RFC references and reject malformed authority and escapes', () => {
    const datatype = P.internLiteralDataRange(uri);
    for (const word of ['', '../abc', 'urn:x:y', 'http://[::1]/a?x=%20#f', 'https://例子.测试/路径', 'a%20b', '//u:p@host:80/x'])
        assert.equal(constantMembership(createConstant(word, uri), datatype), true, word);
    for (const word of ['%', 'a b', ':', '1:x', 'http://[:::]/', 'http://a/%Q0', '\u0001'])
        assert.equal(constantMembership(createConstant(word, uri), datatype), false, JSON.stringify(word));
});

test('text and XML values remain disjoint even when their lexical spellings coincide',()=>{
 const xml=P.RDF+'XMLLiteral';
 assert.equal(constantsEqual(createConstant('<a/>',xml),createConstant('<a/>',text)),false);
 assert.equal(checkConstraintsSatisfiable([pos(P.internLiteralDataRange(xml)),pos(P.internLiteralDataRange(text))]).satisfiable,false);
});
test('zero-length URI restriction is equivalent to minLength zero minus minLength one',()=>{
 const zero=restriction(uri,[['length','0']]);
 const minimum=restriction(uri,[['minLength','0']]),nonempty=restriction(uri,[['minLength','1']]);
 assert.deepEqual(enumerateFiniteSpace([zero])?.map(c=>c.lexicalValue),['']);
 assert.equal(checkConstraintsSatisfiable([pos(minimum),neg(nonempty)]).satisfiable,true);
});
