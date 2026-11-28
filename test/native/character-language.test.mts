import test from 'node:test';
import assert from 'node:assert/strict';
import { patternLanguage, acceptsWord, intersectLanguage, subtractLanguage, enumerateLanguage, repeatLanguage, emptyLanguage, literalLanguage, isEmptyLanguage } from '../../lib/datatypes/CharacterLanguage.mjs';
function words(alphabet: readonly string[], max: number): string[] { const values = ['']; let level = ['']; for (let length = 1; length <= max; length++) {
    level = level.flatMap(prefix => alphabet.map(char => prefix + char));
    values.push(...level);
} return values; }
test('symbolic regex automata agree with an independent engine over 726 bounded witnesses', () => {
    for (const pattern of ['[ab]*', '(ab|c)+', 'a?b{1,2}', '[^c]{0,3}', '(a|b)c?', 'a(b|c)*']) {
        const language = patternLanguage(pattern), oracle = new RegExp('^(?:' + pattern + ')$', 'u');
        for (const word of words(['a', 'b', 'c'], 4))
            assert.equal(acceptsWord(language, word), oracle.test(word), JSON.stringify({ pattern, word }));
    }
});
test('product intersection and difference retain exact membership and productive-cycle behavior', () => {
    const left = patternLanguage('[ab]*'), right = patternLanguage('a*b+'), both = intersectLanguage(left, right), minus = subtractLanguage(left, right);
    for (const word of words(['a', 'b', 'c'], 4)) {
        const a = /^[ab]*$/.test(word), b = /^a*b+$/.test(word);
        assert.equal(acceptsWord(both, word), a && b);
        assert.equal(acceptsWord(minus, word), a && !b);
    }
    const empty = intersectLanguage(patternLanguage('a*'), patternLanguage('b+'));
    assert.equal(isEmptyLanguage(empty), true);
    assert.deepEqual(enumerateLanguage(empty), []);
    assert.equal(enumerateLanguage(patternLanguage('(a|b)*')), null);
});
test('finite language enumeration preserves Unicode code points and nullable cycles', () => {
    assert.deepEqual(enumerateLanguage(patternLanguage('[😀-😃]'))?.sort(), ['😀', '😁', '😂', '😃'].sort());
    assert.equal(enumerateLanguage(patternLanguage('[ab]{0,3}'))?.length, 15);
    assert.deepEqual(enumerateLanguage(repeatLanguage(emptyLanguage())), ['']);
    assert.deepEqual(enumerateLanguage(repeatLanguage(literalLanguage(''))), ['']);
    assert.deepEqual(enumerateLanguage(patternLanguage('(a|b)*#')), []);
});
test('equivalent residual languages share states without changing accepted words', () => {
    const language = patternLanguage('(ab|ac)'), equivalent = patternLanguage('a(b|c)');
    assert.equal(language.states.length, 3);
    for (const word of words(['a', 'b', 'c'], 4))
        assert.equal(acceptsWord(language, word), acceptsWord(equivalent, word));
});
