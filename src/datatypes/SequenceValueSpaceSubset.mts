// Concrete sequence-domain counterpart of HermiT's ValueSpaceSubset contract.
import {analyzeLanguage, acceptsWord, intersectLanguage, subtractLanguage} from './CharacterLanguage.mjs';
import {sequencePredicate, sequenceValue, enumerateSequence, validateSequenceLiteral, validateSequenceFacets, sequenceKind} from './SequenceValueSpace.mjs';
import type {SequenceSpace} from './SequenceValueSpace.mjs';
import {DatatypeRestriction} from '../model/DLPredicate.mjs';
import {Constant, createConstant} from '../model/Term.mjs';
export class MalformedSequenceLiteralError extends TypeError {}
export class InfiniteSequenceSpaceError extends Error {}
export class SequenceEnumerationLimitError extends RangeError {}

export function parseSequenceLiteral(lexical: string, datatypeIRI: string): Constant {
  if (sequenceKind(datatypeIRI) === null) throw new RangeError('Unsupported sequence datatype');
  const constant = createConstant(lexical, datatypeIRI);
  try { validateSequenceLiteral(constant); }
  catch (error) { if (error instanceof TypeError) throw new MalformedSequenceLiteralError(error.message, {cause: error}); throw error; }
  return constant;
}

export class SequenceValueSpaceSubset {
  readonly #space: SequenceSpace;
  constructor(space: SequenceSpace) { this.#space = new Map(space); }
  static fromRestriction(restriction: DatatypeRestriction): SequenceValueSpaceSubset {
    validateSequenceFacets(restriction.datatypeIRI, restriction.facets);
    const space = sequencePredicate(restriction);
    if (space === null) throw new RangeError('Unsupported sequence restriction');
    return new SequenceValueSpaceSubset(space);
  }
  hasCardinalityAtLeast(minimum: number | bigint): boolean {
    if (typeof minimum === 'number' && !Number.isSafeInteger(minimum)) throw new RangeError('Cardinality must be an integer');
    let remaining = BigInt(minimum); if (remaining <= 0n) return true;
    for (const language of this.#space.values()) {
      const result = analyzeLanguage(language, remaining);
      if (result.kind === 'infinite') return true;
      remaining -= result.cappedCount; if (remaining <= 0n) return true;
    }
    return false;
  }
  containsDataValue(value: Constant): boolean {
    const decoded = sequenceValue(value); if (decoded === null) return false;
    const language = this.#space.get(decoded.kind);
    return language !== undefined && acceptsWord(language, decoded.word);
  }
  enumerateDataValues(target: Set<Constant> | Constant[], limit = 100_000): void {
    if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError('Enumeration limit must be a nonnegative safe integer');
    let total = 0n;
    for (const language of this.#space.values()) {
      const count = analyzeLanguage(language, BigInt(limit) + 1n);
      if (count.kind === 'infinite') throw new InfiniteSequenceSpaceError('The data range is infinite');
      total += count.cappedCount;
    }
    if (total > BigInt(limit)) throw new SequenceEnumerationLimitError('Finite sequence enumeration exceeds the requested limit');
    const values = enumerateSequence(this.#space, limit);
    if (values === null) throw new Error('Finite sequence count and enumeration disagree');
    for (const value of values) { if (target instanceof Set) target.add(value); else target.push(value); }
  }
  conjoinWithDR(restriction: DatatypeRestriction): SequenceValueSpaceSubset { return this.#conjoin(restriction, false); }
  conjoinWithDRNegation(restriction: DatatypeRestriction): SequenceValueSpaceSubset { return this.#conjoin(restriction, true); }
  #conjoin(restriction: DatatypeRestriction, negative: boolean): SequenceValueSpaceSubset {
    const next = SequenceValueSpaceSubset.fromRestriction(restriction), result = new Map(this.#space);
    for (const [kind, language] of result) {
      const other = next.#space.get(kind);
      if (other === undefined) { if (!negative) result.delete(kind); }
      else result.set(kind, negative ? subtractLanguage(language, other) : intersectLanguage(language, other));
    }
    return new SequenceValueSpaceSubset(result);
  }
}
