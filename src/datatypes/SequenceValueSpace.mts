import { iriLanguage } from './IRILanguage.mjs';
// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076
// rdfplainliteral/anyuri/binarydata handlers; W3C OWL 2 §4.3, §4.5 and §4.6.
import { XSD, RDF, LiteralDataRange, DatatypeRestriction, ConstantEnumeration } from '../model/DLPredicate.mjs';
import type { PositiveDataRange, FacetRestriction } from '../model/DLPredicate.mjs';
import { createConstant } from '../model/Term.mjs';
import type { Constant } from '../model/Term.mjs';
import { parseExact } from './ExactNumeric.mjs';
import { literalLanguage, characterLanguage, concatenateLanguage, repeatLanguage, patternLanguage, lengthLanguage, intersectLanguage, subtractLanguage, unionLanguage, isEmptyLanguage, enumerateLanguage, acceptsWord } from './CharacterLanguage.mjs';
import type { CharacterLanguage } from './CharacterLanguage.mjs';
export type SequenceKind = 'text' | 'uri' | 'hex' | 'base64';
export interface SequenceValue {
    readonly kind: SequenceKind;
    readonly word: string;
}
export type SequenceSpace = ReadonlyMap<SequenceKind, CharacterLanguage>;
const textTypes = new Set(['string', 'normalizedString', 'token', 'language', 'Name', 'NCName', 'NMTOKEN'].map(name => XSD + name));
const XML: readonly (readonly [
    number,
    number
])[] = [[9, 10], [13, 13], [32, 0xd7ff], [0xe000, 0xfffd], [0x10000, 0x10ffff]];
const OCTETS: readonly (readonly [
    number,
    number
])[] = [[0, 255]];
const SEP = '\0';
const anyText = repeatLanguage(characterLanguage(XML));
const languageTags = patternLanguage('[a-z]{1,8}(-[a-z0-9]{1,8})*');
const maybeTags = unionLanguage(literalLanguage(''), languageTags);
const plain = RDF + 'PlainLiteral', langString = RDF + 'langString';
const cache = new WeakMap<PositiveDataRange, SequenceSpace | null>();
const values = new WeakMap<Constant, SequenceValue | null>();
const baseLanguages = new Map<string, CharacterLanguage>();
export function sequenceKind(iri: string): SequenceKind | null { if (textTypes.has(iri) || iri === plain || iri === langString)
    return 'text'; if (iri === XSD + 'anyURI')
    return 'uri'; if (iri === XSD + 'hexBinary')
    return 'hex'; if (iri === XSD + 'base64Binary')
    return 'base64'; return null; }
function textFrame(body: CharacterLanguage, tags: CharacterLanguage): CharacterLanguage { return concatenateLanguage(body, literalLanguage(SEP), tags); }
function tagsFor(iri: string): CharacterLanguage { return iri === plain ? maybeTags : iri === langString ? languageTags : literalLanguage(''); }
function textParts(word: string): readonly [
    string,
    string
] { const at = word.lastIndexOf(SEP); if (at < 0)
    throw new Error('Missing text language separator'); return [word.slice(0, at), word.slice(at + 1)]; }
function decodeLiteral(constant: Constant): SequenceValue | null {
    const iri = constant.datatypeIRI;
    if (iri === null)
        return null;
    const kind = sequenceKind(iri);
    if (kind === null)
        return null;
    const lexical = constant.lexicalValue;
    if (kind === 'hex') {
        if (lexical.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(lexical))
            return null;
        return { kind, word: Buffer.from(lexical, 'hex').toString('latin1') };
    }
    if (kind === 'base64') {
        const compact = lexical.replace(/[\t\r\n ]/g, '');
        if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(compact))
            return null;
        const bytes = Buffer.from(compact, 'base64');
        if (bytes.toString('base64') !== compact)
            return null;
        return { kind, word: bytes.toString('latin1') };
    }
    if (lexical.includes(SEP))
        return null;
    let text = lexical, language = '';
    if (iri === plain || iri === langString) {
        const at = lexical.lastIndexOf('@');
        if (at < 0)
            return null;
        text = lexical.slice(0, at);
        language = lexical.slice(at + 1).toLowerCase();
    }
    const word = text + SEP + language;
    return { kind, word };
}
export function sequenceValue(constant: Constant): SequenceValue | null { if (values.has(constant))
    return values.get(constant) ?? null; const value = decodeLiteral(constant); values.set(constant, value); return value; }
function base(iri: string): CharacterLanguage | null {
    const cached = baseLanguages.get(iri);
    if (cached !== undefined)
        return cached;
    const kind = sequenceKind(iri);
    if (kind === null)
        return null;
    if (kind === 'hex' || kind === 'base64')
        return repeatLanguage(characterLanguage(OCTETS));
    let body = anyText;
    if (iri === XSD + 'normalizedString')
        body = repeatLanguage(characterLanguage([[32, 0xd7ff], [0xe000, 0xfffd], [0x10000, 0x10ffff]]));
    if (iri === XSD + 'token')
        body = intersectLanguage(body, patternLanguage('([^\u0000-\u0020]+( [^\u0000-\u0020]+)*)?'));
    if (iri === XSD + 'language')
        body = intersectLanguage(body, patternLanguage('[a-zA-Z]{1,8}(-[a-zA-Z0-9]{1,8})*'));
    // XML names use Unicode properties in a separately built character language.
    if (iri === XSD + 'Name' || iri === XSD + 'NCName' || iri === XSD + 'NMTOKEN')
        body = intersectLanguage(body, nameLanguage(iri));
    if (kind === 'uri')
        body = intersectLanguage(body, iriLanguage());
    const framed = textFrame(body, tagsFor(iri));
    baseLanguages.set(iri, framed);
    return framed;
}
let xmlNameStart: CharacterLanguage | null = null, xmlNameRest: CharacterLanguage | null = null;
function nameLanguage(iri: string): CharacterLanguage {
    // XML 1.0 (Fifth Edition), productions NameStartChar/NameChar. NCName omits colon.
    const starts: readonly (readonly [
        number,
        number
    ])[] = [[65, 90], [95, 95], [97, 122], [0xc0, 0xd6], [0xd8, 0xf6], [0xf8, 0x2ff], [0x370, 0x37d], [0x37f, 0x1fff], [0x200c, 0x200d], [0x2070, 0x218f], [0x2c00, 0x2fef], [0x3001, 0xd7ff], [0xf900, 0xfdcf], [0xfdf0, 0xfffd], [0x10000, 0xeffff]];
    xmlNameStart ??= characterLanguage(starts);
    const rest: readonly (readonly [
        number,
        number
    ])[] = [...starts, [45, 46], [48, 57], [0xb7, 0xb7], [0x300, 0x36f], [0x203f, 0x2040]];
    xmlNameRest ??= characterLanguage([...rest].sort((a, b) => a[0] - b[0]));
    let start = xmlNameStart, following = xmlNameRest;
    if (iri !== XSD + 'NCName') {
        start = unionLanguage(start, literalLanguage(':'));
        following = unionLanguage(following, literalLanguage(':'));
    }
    return iri === XSD + 'NMTOKEN' ? concatenateLanguage(following, repeatLanguage(following)) : concatenateLanguage(start, repeatLanguage(following));
}
export function lengthBound(facet: FacetRestriction): bigint | null { const value = parseExact(facet.lexicalValue, facet.datatypeIRI ?? XSD + 'integer'); return value !== null && value.denominator === 1n && value.numerator >= 0n ? value.numerator : null; }
function predicateSpace(predicate: PositiveDataRange): SequenceSpace | null {
    if (predicate instanceof ConstantEnumeration) {
        const space = new Map<SequenceKind, CharacterLanguage>();
        for (const constant of predicate.constants) {
            const value = sequenceValue(constant);
            if (value === null)
                return null;
            const previous = space.get(value.kind), literal = literalLanguage(value.word);
            space.set(value.kind, previous === undefined ? literal : unionLanguage(previous, literal));
        }
        return space;
    }
    const iri = predicate instanceof LiteralDataRange ? predicate.iri : predicate instanceof DatatypeRestriction ? predicate.datatypeIRI : null;
    if (iri === null)
        return null;
    const kind = sequenceKind(iri), initial = base(iri);
    if (kind === null || initial === null)
        return null;
    let result = initial;
    if (predicate instanceof DatatypeRestriction) {
        let min = 0n, max: bigint | null = null;
        for (const facet of predicate.facets) {
            if ([XSD + 'length', XSD + 'minLength', XSD + 'maxLength'].includes(facet.facetIRI)) {
                const value = lengthBound(facet);
                if (value === null)
                    return null;
                if (facet.facetIRI !== XSD + 'maxLength' && value > min)
                    min = value;
                if (facet.facetIRI !== XSD + 'minLength' && (max === null || value < max))
                    max = value;
            }
            else if (facet.facetIRI === XSD + 'pattern' && (kind === 'text' || kind === 'uri'))
                result = intersectLanguage(result, textFrame(patternLanguage(facet.lexicalValue), tagsFor(iri)));
            else if (facet.facetIRI === RDF + 'langRange' && iri === plain) {
                const language = facet.lexicalValue.toLowerCase();
                const tags = language === '*' ? languageTags : concatenateLanguage(literalLanguage(language), unionLanguage(literalLanguage(''), concatenateLanguage(literalLanguage('-'), patternLanguage('[a-z0-9]+(-[a-z0-9]+)*'))));
                result = intersectLanguage(result, textFrame(anyText, tags));
            }
            else
                return null;
        }
        const length = lengthLanguage(min, max, kind === 'text' || kind === 'uri' ? XML : OCTETS);
        result = intersectLanguage(result, kind === 'text' || kind === 'uri' ? textFrame(length, tagsFor(iri)) : length);
    }
    return new Map([[kind, result]]);
}
export function sequencePredicate(predicate: PositiveDataRange): SequenceSpace | null { if (cache.has(predicate))
    return cache.get(predicate) ?? null; const result = predicateSpace(predicate); cache.set(predicate, result); return result; }
export function sequenceMembership(constant: Constant, predicate: PositiveDataRange): boolean | null {
    const space = sequencePredicate(predicate);
    if (space === null)
        return null;
    const value = sequenceValue(constant);
    if (value === null)
        return false;
    const language = space.get(value.kind);
    return language !== undefined && acceptsWord(language, value.word);
}
export function sequenceConjunction(positives: readonly PositiveDataRange[], negatives: readonly PositiveDataRange[] = []): SequenceSpace | null {
    let result: Map<SequenceKind, CharacterLanguage> | null = null;
    for (const predicate of positives) {
        const next = sequencePredicate(predicate);
        if (next === null)
            continue;
        if (result === null)
            result = new Map(next);
        else
            for (const [kind, language] of result) {
                const other = next.get(kind);
                if (other === undefined)
                    result.delete(kind);
                else
                    result.set(kind, intersectLanguage(language, other));
            }
    }
    if (result === null)
        return null;
    for (const predicate of negatives) {
        const next = sequencePredicate(predicate);
        if (next === null)
            continue;
        for (const [kind, language] of result) {
            const other = next.get(kind);
            if (other !== undefined)
                result.set(kind, subtractLanguage(language, other));
        }
    }
    return result;
}
export function emptySequenceSpace(space: SequenceSpace): boolean { return [...space.values()].every(isEmptyLanguage); }
export function sequenceConstant(kind: SequenceKind, word: string): Constant {
    if (kind === 'hex' || kind === 'base64')
        return createConstant(Buffer.from(word, 'latin1').toString(kind === 'hex' ? 'hex' : 'base64'), XSD + (kind === 'hex' ? 'hexBinary' : 'base64Binary'));
    const [text, language] = textParts(word);
    return language === '' ? createConstant(text, XSD + (kind === 'uri' ? 'anyURI' : 'string')) : createConstant(text + '@' + language, plain);
}
export function enumerateSequence(space: SequenceSpace, limit = 1025): Constant[] | null { const result: Constant[] = []; for (const [kind, language] of space) {
    const words = enumerateLanguage(language, limit - result.length);
    if (words === null)
        return null;
    result.push(...words.map(word => sequenceConstant(kind, word)));
} return result; }
export function validateSequenceLiteral(constant: Constant): void {
    const iri = constant.datatypeIRI;
    if (iri === null || sequenceKind(iri) === null)
        return;
    const value = sequenceValue(constant), language = base(iri);
    if (value === null || language === null || !acceptsWord(language, value.word))
        throw new TypeError('Malformed sequence literal');
    if (value.kind === 'uri' && /%(?![0-9a-fA-F]{2})/.test(constant.lexicalValue))
        throw new TypeError('Malformed URI escape');
}
export function validateSequenceFacets(iri: string, facets: readonly FacetRestriction[]): void {
    const kind = sequenceKind(iri);
    if (kind === null)
        return;
    for (const facet of facets) {
        if ([XSD + 'length', XSD + 'minLength', XSD + 'maxLength'].includes(facet.facetIRI)) {
            if (lengthBound(facet) === null)
                throw new TypeError('Sequence length facet requires a nonnegative integer');
        }
        else if (facet.facetIRI === XSD + 'pattern' && (kind === 'text' || kind === 'uri')) {
            const value = sequenceValue(createConstant(facet.lexicalValue, facet.datatypeIRI ?? ''));
            if (value === null || value.kind !== 'text' || textParts(value.word)[1] !== '')
                throw new TypeError('Pattern facet requires an untagged string');
            patternLanguage(textParts(value.word)[0]);
        }
        else if (facet.facetIRI === RDF + 'langRange' && iri === plain) {
            if (!/^(?:\*|[A-Za-z]+(?:-[A-Za-z0-9]+)*)$/.test(facet.lexicalValue))
                throw new TypeError('Invalid basic language range');
        }
        else
            throw new TypeError('Unsupported sequence facet');
    }
}
