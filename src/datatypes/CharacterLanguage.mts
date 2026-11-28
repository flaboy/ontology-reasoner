// Symbolic character automata. Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076
// rdfplainliteral/anyuri use dk.brics regular languages, intersection and difference.
export interface CharacterEdge {
    readonly min: number;
    readonly max: number;
    readonly to: number;
}
export interface CharacterState {
    readonly accepting: boolean;
    readonly edges: readonly CharacterEdge[];
}
export interface CharacterLanguage {
    readonly states: readonly CharacterState[];
}
type Range = readonly [
    number,
    number
];
const MAX = 0x10ffff, STATE_LIMIT = 50000;
export class UnsupportedPatternError extends Error {
}
function state(language: CharacterLanguage, index: number): CharacterState { const found = language.states[index]; if (found === undefined)
    throw new Error('Missing character state'); return found; }
function compact(edges: CharacterEdge[]): CharacterEdge[] { const result: CharacterEdge[] = []; for (const edge of edges) {
    const previous = result.at(-1);
    if (previous && previous.to === edge.to && previous.max + 1 === edge.min)
        result[result.length - 1] = { min: previous.min, max: edge.max, to: edge.to };
    else
        result.push(edge);
} return result; }
/** Moore refinement with an explicit rejecting sink; equivalent residual languages share one state. */
export function minimizeLanguage(language: CharacterLanguage): CharacterLanguage {
    const sink = language.states.length, total = sink + 1;
    let groups: number[] = Array.from({ length: total }, (_, index) => index < sink && state(language, index).accepting ? 1 : 0);
    function transitions(index: number, partition: readonly number[]): CharacterEdge[] {
        const missing = partition[sink];
        if (missing === undefined)
            throw new Error('Missing sink partition');
        if (index === sink)
            return [{ min: 0, max: MAX, to: missing }];
        const edges: CharacterEdge[] = [];
        let next = 0;
        for (const edge of state(language, index).edges) {
            if (next < edge.min)
                edges.push({ min: next, max: edge.min - 1, to: missing });
            const to = partition[edge.to];
            if (to === undefined)
                throw new Error('Missing target partition');
            edges.push({ min: edge.min, max: edge.max, to });
            next = edge.max + 1;
        }
        if (next <= MAX)
            edges.push({ min: next, max: MAX, to: missing });
        return compact(edges);
    }
    for (;;) {
        const ids = new Map<string, number>(), next: number[] = [];
        for (let index = 0; index < total; index++) {
            const key = (index < sink && state(language, index).accepting ? '1' : '0') + '|' + transitions(index, groups).map(e => e.min + ':' + e.max + ':' + e.to).join(',');
            let group = ids.get(key);
            if (group === undefined) {
                group = ids.size;
                ids.set(key, group);
            }
            next.push(group);
        }
        const stable = next.every((group, index) => group === groups[index]);
        groups = next;
        if (stable)
            break;
    }
    const root = groups[0], dead = groups[sink];
    if (root === undefined || dead === undefined)
        throw new Error('Missing character root partition');
    if (root === dead)
        return { states: [{ accepting: false, edges: [] }] };
    const representatives = new Map<number, number>();
    groups.forEach((group, index) => { if (!representatives.has(group))
        representatives.set(group, index); });
    const reachable = [root], ids = new Map([[root, 0]]), states: CharacterState[] = [];
    for (let at = 0; at < reachable.length; at++) {
        const group = reachable[at], index = group === undefined ? undefined : representatives.get(group);
        if (index === undefined)
            throw new Error('Missing quotient state');
        const edges = transitions(index, groups).filter(e => e.to !== dead).map(edge => { let to = ids.get(edge.to); if (to === undefined) {
            to = reachable.length;
            ids.set(edge.to, to);
            reachable.push(edge.to);
        } return { min: edge.min, max: edge.max, to }; });
        states.push({ accepting: index < sink && state(language, index).accepting, edges });
    }
    return { states };
}
export function emptyLanguage(): CharacterLanguage { return { states: [{ accepting: false, edges: [] }] }; }
export function emptyWordLanguage(): CharacterLanguage { return { states: [{ accepting: true, edges: [] }] }; }
export function characterLanguage(ranges: readonly Range[]): CharacterLanguage { return { states: [{ accepting: false, edges: ranges.map(([min, max]) => ({ min, max, to: 1 })) }, { accepting: true, edges: [] }] }; }
export function literalLanguage(text: string): CharacterLanguage {
    const points = [...text].map(c => { const p = c.codePointAt(0); if (p === undefined)
        throw new Error('Missing character'); return p; });
    return { states: [...points.map((point, index) => ({ accepting: false, edges: [{ min: point, max: point, to: index + 1 }] })), { accepting: true, edges: [] }] };
}
function target(language: CharacterLanguage, index: number, point: number): number { if (index < 0)
    return -1; return state(language, index).edges.find(e => e.min <= point && point <= e.max)?.to ?? -1; }
export function combineLanguage(left: CharacterLanguage, right: CharacterLanguage, accept: (left: boolean, right: boolean) => boolean): CharacterLanguage {
    const pairs: [
        number,
        number
    ][] = [[0, 0]], ids = new Map([['0,0', 0]]), states: CharacterState[] = [];
    for (let cursor = 0; cursor < pairs.length; cursor++) {
        const pair = pairs[cursor];
        if (!pair)
            throw new Error('Missing character product');
        const [a, b] = pair;
        const boundaries = new Set([0, MAX + 1]);
        for (const [language, index] of [[left, a], [right, b]] as const)
            if (index >= 0)
                for (const e of state(language, index).edges) {
                    boundaries.add(e.min);
                    boundaries.add(e.max + 1);
                }
        const sorted = [...boundaries].sort((a, b) => a - b), edges: CharacterEdge[] = [];
        for (let j = 0; j < sorted.length - 1; j++) {
            const min = sorted[j], next = sorted[j + 1];
            if (min === undefined || next === undefined)
                throw new Error('Missing character partition');
            const x = target(left, a, min), y = target(right, b, min), key = x + ',' + y;
            let to = ids.get(key);
            if (to === undefined) {
                to = pairs.length;
                if (to >= STATE_LIMIT)
                    throw new UnsupportedPatternError('Regular language product exceeds state budget');
                ids.set(key, to);
                pairs.push([x, y]);
            }
            edges.push({ min, max: next - 1, to });
        }
        states.push({ accepting: accept(a >= 0 && state(left, a).accepting, b >= 0 && state(right, b).accepting), edges: compact(edges) });
    }
    return minimizeLanguage({ states });
}
export const intersectLanguage = (a: CharacterLanguage, b: CharacterLanguage): CharacterLanguage => combineLanguage(a, b, (x, y) => x && y);
export const subtractLanguage = (a: CharacterLanguage, b: CharacterLanguage): CharacterLanguage => combineLanguage(a, b, (x, y) => x && !y);
export const unionLanguage = (a: CharacterLanguage, b: CharacterLanguage): CharacterLanguage => combineLanguage(a, b, (x, y) => x || y);
export function acceptsWord(language: CharacterLanguage, word: string): boolean { let current = 0; for (const char of word) {
    const point = char.codePointAt(0);
    if (point === undefined)
        return false;
    current = target(language, current, point);
    if (current < 0)
        return false;
} return state(language, current).accepting; }
function productiveStates(language: CharacterLanguage): Set<number> {
    const predecessors = language.states.map(() => new Set<number>()), work: number[] = [];
    language.states.forEach((s, index) => { if (s.accepting)
        work.push(index); for (const e of s.edges) {
        const p = predecessors[e.to];
        if (p === undefined)
            throw new Error('Missing character target');
        p.add(index);
    } });
    const productive = new Set(work);
    for (let at = 0; at < work.length; at++) {
        const id = work[at];
        if (id === undefined)
            throw new Error('Missing character work item');
        for (const p of predecessors[id] ?? []) {
            if (!productive.has(p)) {
                productive.add(p);
                work.push(p);
            }
        }
    }
    return productive;
}
export function isEmptyLanguage(language: CharacterLanguage): boolean { return !productiveStates(language).has(0); }
export type LanguageCardinality = {readonly kind: 'infinite'} | {readonly kind: 'finite'; readonly cappedCount: bigint};
/** Finiteness is exact; finite counts are min(actual cardinality, cap). No word allocation. */
export function analyzeLanguage(language: CharacterLanguage, cap: bigint): LanguageCardinality {
    if (cap < 0n) throw new RangeError('Cardinality cap must be nonnegative');
    const productive = productiveStates(language);
    if (!productive.has(0)) return {kind: 'finite', cappedCount: 0n};
    const reachable = [0], seen = new Set(reachable);
    for (let cursor = 0; cursor < reachable.length; cursor++) {
        const id = reachable[cursor]; if (id === undefined) throw new Error('Missing reachable state');
        for (const edge of state(language, id).edges) if (productive.has(edge.to) && !seen.has(edge.to)) { seen.add(edge.to); reachable.push(edge.to); }
    }
    const indegrees = new Map(reachable.map(id => [id, 0]));
    for (const id of reachable) for (const edge of state(language, id).edges) if (productive.has(edge.to)) indegrees.set(edge.to, (indegrees.get(edge.to) ?? 0) + 1);
    const order = reachable.filter(id => indegrees.get(id) === 0);
    for (let cursor = 0; cursor < order.length; cursor++) {
        const id = order[cursor]; if (id === undefined) throw new Error('Missing cardinality state');
        for (const edge of state(language, id).edges) if (productive.has(edge.to)) {
            const degree = (indegrees.get(edge.to) ?? 0) - 1; indegrees.set(edge.to, degree); if (degree === 0) order.push(edge.to);
        }
    }
    if (order.length !== reachable.length) return {kind: 'infinite'};
    const counts = new Map<number, bigint>();
    for (let cursor = order.length - 1; cursor >= 0; cursor--) {
        const id = order[cursor]; if (id === undefined) throw new Error('Missing count state');
        const current = state(language, id); let total = current.accepting ? 1n : 0n;
        for (const edge of current.edges) if (productive.has(edge.to)) {
            const child = counts.get(edge.to); if (child === undefined) throw new Error('Count order is not acyclic');
            total += BigInt(edge.max - edge.min + 1) * child;
            if (total > cap) total = cap;
        }
        counts.set(id, total > cap ? cap : total);
    }
    return {kind: 'finite', cappedCount: counts.get(0) ?? 0n};
}
/** Infinite or over-budget languages return null; dead cycles are ignored. */
export function enumerateLanguage(language: CharacterLanguage, limit = 1025): string[] | null {
    if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError('Enumeration limit must be a nonnegative safe integer');
    const productive = productiveStates(language);
    if (!productive.has(0))
        return [];
    const cardinality = analyzeLanguage(language, BigInt(limit) + 1n);
    if (cardinality.kind === 'infinite' || cardinality.cappedCount > BigInt(limit))
        return null;
    const words: string[] = [], work: {
        state: number;
        prefix: string;
    }[] = [{ state: 0, prefix: '' }];
    while (work.length) {
        const item = work.pop();
        if (!item)
            throw new Error('Missing enumeration item');
        const current = state(language, item.state);
        if (current.accepting)
            words.push(item.prefix);
        for (const e of current.edges)
            if (productive.has(e.to))
                for (let point = e.min; point <= e.max; point++)
                    work.push({ state: e.to, prefix: item.prefix + String.fromCodePoint(point) });
    }
    return words;
}
type NFAEdge = {
    readonly kind: 'epsilon';
    readonly to: number;
} | ({
    readonly kind: 'range';
} & CharacterEdge);
interface NFAState {
    accepting: boolean;
    edges: NFAEdge[];
}
function nfaOperation(languages: readonly CharacterLanguage[], star: boolean): CharacterLanguage {
    const states: NFAState[] = [{ accepting: languages.length === 0, edges: [] }];
    let previous = [0];
    for (const language of languages) {
        const offset = states.length;
        for (const s of language.states)
            states.push({ accepting: false, edges: s.edges.map(e => ({ kind: 'range', min: e.min, max: e.max, to: e.to + offset })) });
        for (const id of previous) {
            const s = states[id];
            if (!s)
                throw new Error('Missing concat state');
            s.edges.push({ kind: 'epsilon', to: offset });
        }
        previous = language.states.flatMap((s, index) => s.accepting ? [index + offset] : []);
    }
    const final = states.length;
    states.push({ accepting: true, edges: [] });
    for (const id of previous) {
        const s = states[id];
        if (!s)
            throw new Error('Missing concat accept');
        s.edges.push({ kind: 'epsilon', to: final });
    }
    if (star) {
        states[0]?.edges.push({ kind: 'epsilon', to: final });
        states[final]?.edges.push({ kind: 'epsilon', to: 0 });
    }
    function closure(seed: Iterable<number>): number[] { const found = new Set(seed), work = [...found]; for (let i = 0; i < work.length; i++) {
        const id = work[i];
        if (id === undefined)
            throw new Error('Missing epsilon item');
        for (const edge of states[id]?.edges ?? [])
            if (edge.kind === 'epsilon' && !found.has(edge.to)) {
                found.add(edge.to);
                work.push(edge.to);
            }
    } return [...found].sort((a, b) => a - b); }
    const initial = closure([0]), subsets = [initial], ids = new Map([[initial.join(','), 0]]), result: CharacterState[] = [];
    for (let at = 0; at < subsets.length; at++) {
        const subset = subsets[at];
        if (!subset)
            throw new Error('Missing character subset');
        const all = subset.flatMap(id => states[id]?.edges.filter((e): e is Extract<NFAEdge, {
            kind: 'range';
        }> => e.kind === 'range') ?? []);
        const boundaries = [...new Set(all.flatMap(e => [e.min, e.max + 1]))].sort((a, b) => a - b), edges: CharacterEdge[] = [];
        for (let i = 0; i < boundaries.length - 1; i++) {
            const min = boundaries[i], next = boundaries[i + 1];
            if (min === undefined || next === undefined)
                throw new Error('Missing NFA partition');
            const nextSet = closure(all.filter(e => e.min <= min && min <= e.max).map(e => e.to));
            if (!nextSet.length)
                continue;
            const key = nextSet.join(',');
            let to = ids.get(key);
            if (to === undefined) {
                to = subsets.length;
                if (to >= STATE_LIMIT)
                    throw new UnsupportedPatternError('Regular language subset exceeds state budget');
                ids.set(key, to);
                subsets.push(nextSet);
            }
            edges.push({ min, max: next - 1, to });
        }
        result.push({ accepting: subset.some(id => states[id]?.accepting), edges: compact(edges) });
    }
    return minimizeLanguage({ states: result });
}
export function concatenateLanguage(...languages: CharacterLanguage[]): CharacterLanguage { return nfaOperation(languages, false); }
export function repeatLanguage(language: CharacterLanguage): CharacterLanguage { return nfaOperation([language], true); }
export function lengthLanguage(min: bigint, max: bigint | null, ranges: readonly Range[]): CharacterLanguage {
    if (min < 0n || max !== null && max < min)
        return emptyLanguage();
    if (min > 4096n || max !== null && max > 4096n)
        throw new UnsupportedPatternError('Sequence length exceeds automaton state budget');
    const lower = Number(min), upper = max === null ? lower : Number(max), states: CharacterState[] = [];
    for (let i = 0; i <= upper; i++)
        states.push({ accepting: i >= lower, edges: i < upper ? ranges.map(([min, max]) => ({ min, max, to: i + 1 })) : max === null ? ranges.map(([min, max]) => ({ min, max, to: i })) : [] });
    return { states };
}
const ALL: readonly Range[] = [[0, MAX]];
/** dk.brics-style whole-language operators, as used by the fixed HermiT implementation. */
export function patternLanguage(pattern: string): CharacterLanguage {
    const chars = [...pattern];
    let at = 0;
    const peek = () => chars[at];
    const take = (): string => { const value = chars[at++]; if (value === undefined)
        throw new UnsupportedPatternError('Unexpected end of pattern'); return value; };
    const point = (c: string): number => { const p = c.codePointAt(0); if (p === undefined)
        throw new Error('Empty regex character'); return p; };
    function atom(): CharacterLanguage {
        const token = take();
        if (token === '(') {
            const inner = union();
            if (take() !== ')')
                throw new UnsupportedPatternError('Unclosed pattern group');
            return inner;
        }
        if (token === '[') {
            const negate = peek() === '^';
            if (negate)
                take();
            const ranges: Range[] = [];
            while (peek() !== ']') {
                if (peek() === undefined)
                    throw new UnsupportedPatternError('Unclosed character class');
                const char = take(), first = point(char === '\\' ? take() : char);
                let last = first;
                if (peek() === '-' && chars[at + 1] !== ']') {
                    take();
                    const end = take();
                    last = point(end === '\\' ? take() : end);
                    if (last < first)
                        throw new UnsupportedPatternError('Reversed character range');
                }
                ranges.push([first, last]);
            }
            take();
            const sorted = ranges.sort((a, b) => a[0] - b[0]), merged: Range[] = [];
            for (const [min, max] of sorted) {
                const previous = merged.at(-1);
                if (previous && previous[1] + 1 >= min)
                    merged[merged.length - 1] = [previous[0], Math.max(previous[1], max)];
                else
                    merged.push([min, max]);
            }
            if (!negate)
                return characterLanguage(merged);
            const complement: Range[] = [];
            let next = 0;
            for (const [min, max] of merged) {
                if (next < min)
                    complement.push([next, min - 1]);
                next = max + 1;
            }
            if (next <= MAX)
                complement.push([next, MAX]);
            return characterLanguage(complement);
        }
        if (token === '.')
            return characterLanguage(ALL);
        if (token === '@')
            return repeatLanguage(characterLanguage(ALL));
        if (token === '#')
            return emptyLanguage();
        if (token === '"') {
            let text = '';
            while (peek() !== '"') {
                if (peek() === undefined)
                    throw new UnsupportedPatternError('Unclosed quoted pattern');
                text += take();
            }
            take();
            return literalLanguage(text);
        }
        if (token === '\\')
            return literalLanguage(take());
        if ([')', ']', '*', '+', '?', '{', '}', '|', '&', '<', '>'].includes(token))
            throw new UnsupportedPatternError('Unsupported or misplaced pattern operator: ' + token);
        return literalLanguage(token);
    }
    function unary(): CharacterLanguage { if (peek() === '~') {
        take();
        return subtractLanguage(repeatLanguage(characterLanguage(ALL)), unary());
    } return atom(); }
    function repeated(): CharacterLanguage {
        let result = unary();
        while (peek() === '*' || peek() === '+' || peek() === '?' || peek() === '{') {
            const token = take();
            if (token === '*')
                result = repeatLanguage(result);
            else if (token === '+')
                result = concatenateLanguage(result, repeatLanguage(result));
            else if (token === '?')
                result = unionLanguage(emptyWordLanguage(), result);
            else {
                let first = '';
                while (peek() !== undefined && /\d/.test(peek() ?? ''))
                    first += take();
                if (first === '')
                    throw new UnsupportedPatternError('Missing repetition count');
                let last: string | null = first;
                if (peek() === ',') {
                    take();
                    last = '';
                    while (peek() !== undefined && /\d/.test(peek() ?? ''))
                        last += take();
                    if (last === '')
                        last = null;
                }
                if (take() !== '}')
                    throw new UnsupportedPatternError('Unclosed repetition');
                const min = Number(first), max = last === null ? null : Number(last);
                if (min > 4096 || max !== null && (max < min || max > 4096))
                    throw new UnsupportedPatternError('Repetition exceeds pattern budget');
                let prefix = emptyWordLanguage();
                for (let i = 0; i < min; i++)
                    prefix = concatenateLanguage(prefix, result);
                if (max === null)
                    prefix = concatenateLanguage(prefix, repeatLanguage(result));
                else
                    for (let i = min; i < max; i++)
                        prefix = concatenateLanguage(prefix, unionLanguage(emptyWordLanguage(), result));
                result = prefix;
            }
        }
        return result;
    }
    function concat(): CharacterLanguage { const parts: CharacterLanguage[] = []; while (peek() !== undefined && !['|', '&', ')'].includes(peek() ?? ''))
        parts.push(repeated()); return concatenateLanguage(...parts); }
    function intersection(): CharacterLanguage { let result = concat(); while (peek() === '&') {
        take();
        result = intersectLanguage(result, concat());
    } return result; }
    function union(): CharacterLanguage { let result = intersection(); while (peek() === '|') {
        take();
        result = unionLanguage(result, intersection());
    } return result; }
    const result = union();
    if (at !== chars.length)
        throw new UnsupportedPatternError('Unexpected pattern suffix');
    return result;
}
