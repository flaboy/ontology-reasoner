// RFC 3987 §2.2 IRI-reference ABNF, using RFC 3986 IPv6 productions.
import { patternLanguage } from './CharacterLanguage.mjs';
import type { CharacterLanguage } from './CharacterLanguage.mjs';
let cached: CharacterLanguage | null = null;
export function iriLanguage(): CharacterLanguage {
    if (cached !== null)
        return cached;
    const ranges: readonly (readonly [
        number,
        number
    ])[] = [[0xa0, 0xd7ff], [0xf900, 0xfdcf], [0xfdf0, 0xffef], ...Array.from({ length: 13 }, (_, index) => [(index + 1) * 0x10000, (index + 2) * 0x10000 - 3] as const), [0xe1000, 0xefffd]];
    const ucs = '[' + ranges.map(([lo, hi]) => String.fromCodePoint(lo) + '-' + String.fromCodePoint(hi)).join('') + ']';
    const privateChars = '[' + String.fromCodePoint(0xe000) + '-' + String.fromCodePoint(0xf8ff) + String.fromCodePoint(0xf0000) + '-' + String.fromCodePoint(0xffffd) + String.fromCodePoint(0x100000) + '-' + String.fromCodePoint(0x10fffd) + ']';
    const unreserved = '([A-Za-z0-9._~-]|' + ucs + ')', percent = '%[0-9A-Fa-f]{2}', subdelims = "[!$&'()*+,;=]";
    const pchar = '(' + unreserved + '|' + percent + '|' + subdelims + '|[:@])';
    const segment = pchar + '*', segmentNZ = pchar + '+', segmentNC = '(' + unreserved + '|' + percent + '|' + subdelims + '|\\@)+';
    const octet = '([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])';
    const ipv4 = octet + '\\.' + octet + '\\.' + octet + '\\.' + octet;
    const h16 = '[0-9A-Fa-f]{1,4}', ls32 = '(' + h16 + ':' + h16 + '|' + ipv4 + ')';
    const ipv6 = '(' + [
        '(' + h16 + ':){6}' + ls32,
        '::(' + h16 + ':){5}' + ls32,
        '(' + h16 + ')?::(' + h16 + ':){4}' + ls32,
        '((' + h16 + ':){0,1}' + h16 + ')?::(' + h16 + ':){3}' + ls32,
        '((' + h16 + ':){0,2}' + h16 + ')?::(' + h16 + ':){2}' + ls32,
        '((' + h16 + ':){0,3}' + h16 + ')?::' + h16 + ':' + ls32,
        '((' + h16 + ':){0,4}' + h16 + ')?::' + ls32,
        '((' + h16 + ':){0,5}' + h16 + ')?::' + h16,
        '((' + h16 + ':){0,6}' + h16 + ')?::'
    ].join('|') + ')';
    const ipvFuture = '[vV][0-9A-Fa-f]+\\.(' + unreserved + '|' + subdelims + '|:)+';
    const host = '(\\[(' + ipv6 + '|' + ipvFuture + ')\\]|' + ipv4 + '|(' + unreserved + '|' + percent + '|' + subdelims + ')*)';
    const user = '(' + unreserved + '|' + percent + '|' + subdelims + '|:)*';
    const authority = '(' + user + '\\@)?' + host + '(:[0-9]*)?';
    const abempty = '(/' + segment + ')*', absolute = '/(' + segmentNZ + '(/' + segment + ')*)?', rootless = segmentNZ + '(/' + segment + ')*', noscheme = segmentNC + '(/' + segment + ')*';
    const hierarchy = '(//' + authority + abempty + '|' + absolute + '|' + rootless + '|"")';
    const relative = '(//' + authority + abempty + '|' + absolute + '|' + noscheme + '|"")';
    const scheme = '[A-Za-z][A-Za-z0-9+.-]*', query = '(' + pchar + '|' + privateChars + '|/|\\?)*', fragment = '(' + pchar + '|/|\\?)*';
    cached = patternLanguage('(' + scheme + ':' + hierarchy + '|' + relative + ')(\\?' + query + ')?(\\#' + fragment + ')?');
    return cached;
}
