// Source helper adaptation only: concrete operations execute the actual engine domain.
import assert from 'node:assert/strict';
import {SequenceValueSpaceSubset, parseSequenceLiteral} from '../../../lib/datatypes/SequenceValueSpaceSubset.mjs';
import {parseExact} from '../../../lib/datatypes/ExactNumeric.mjs';
import {XSD, internDatatypeRestriction} from '../../../lib/model/DLPredicate.mjs';
import {createConstant} from '../../../lib/model/Term.mjs';
import type {Constant} from '../../../lib/model/Term.mjs';
export {Constant} from '../../../lib/model/Term.mjs';
export {MalformedSequenceLiteralError} from '../../../lib/datatypes/SequenceValueSpaceSubset.mjs';
export const XSD_ANY_URI = XSD + 'anyURI';
export const STR_C = (value: string) => parseSequenceLiteral(value, XSD + 'string');
export function INT_C(value: string): Constant {
  if (parseExact(value, XSD + 'integer') === null) throw new TypeError('Malformed integer fixture');
  return createConstant(value, XSD + 'integer');
}
export const sourceURI = {create: (lexical: string) => parseSequenceLiteral(lexical, XSD_ANY_URI)};
export function anyURIRestriction(...arguments_: (string | Constant)[]) {
  assert.equal(arguments_.length % 2, 0);
  const facets = [];
  for (let index = 0; index < arguments_.length; index += 2) {
    const name = arguments_[index], value = arguments_[index + 1];
    assert(typeof name === 'string'); assert(value !== undefined && typeof value !== 'string');
    const facetIRI = name.replace(/^xsd:/, XSD);
    facets.push({facetIRI, lexicalValue: value.lexicalValue, datatypeIRI: value.datatypeIRI});
  }
  return internDatatypeRestriction(XSD_ANY_URI, facets);
}
export const anyURISubset = (...arguments_: (string | Constant)[]) => SequenceValueSpaceSubset.fromRestriction(anyURIRestriction(...arguments_));
export const sequenceDatatypeRegistry = {
  parseLiteral: parseSequenceLiteral,
  conjoinWithDRNegation: (space: SequenceValueSpaceSubset, restriction: ReturnType<typeof anyURIRestriction>) => space.conjoinWithDRNegation(restriction)
};
export function sourceSequenceFail(message='source fail() reached'): never { assert.fail(message); }
export function sourceIsJavaException(value: unknown): boolean { return value instanceof Error && !(value instanceof assert.AssertionError); }
