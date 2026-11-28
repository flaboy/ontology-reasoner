import {XSD, RDF} from '../model/DLPredicate.mjs';

export const GROUP = {
  NUMERIC: 'numeric',
  STRING: 'string',
  BOOLEAN: 'boolean',
  DATETIME: 'datetime',
  BINARY: 'binary',
  ANONYMOUS_CONSTANTS: 'anonymous-constants',
  OTHER: 'other'
} as const;
export type DatatypeGroup = typeof GROUP[keyof typeof GROUP];

/**
 * The opaque datatype HermiT uses for fresh constants (e.g. the witness value
 * in `isSubDataPropertyOf`). Mirrors `DatatypeRegistry.AnonymousConstantsDatatypeHandler`:
 * every lexical form is a distinct value, disjoint from every other datatype.
 */
export const IRI_ANONYMOUS_CONSTANTS = 'internal:anonymous-constants';

const NUMERIC_TYPES = new Set([
  'http://www.w3.org/2002/07/owl#real', 'http://www.w3.org/2002/07/owl#rational',
  XSD + 'integer', XSD + 'decimal', XSD + 'double', XSD + 'float',
  XSD + 'int', XSD + 'long', XSD + 'short', XSD + 'byte',
  XSD + 'nonNegativeInteger', XSD + 'positiveInteger',
  XSD + 'nonPositiveInteger', XSD + 'negativeInteger',
  XSD + 'unsignedInt', XSD + 'unsignedLong', XSD + 'unsignedShort', XSD + 'unsignedByte'
]);

const STRING_TYPES = new Set([
  XSD + 'string', XSD + 'normalizedString', XSD + 'token', XSD + 'language',
  XSD + 'Name', XSD + 'NCName', XSD + 'NMTOKEN', XSD + 'anyURI',
  RDF + 'PlainLiteral', RDF + 'langString', RDF + 'XMLLiteral', XSD + 'anySimpleType'
]);

const DATETIME_TYPES = new Set([
  XSD + 'dateTime', XSD + 'dateTimeStamp', XSD + 'date', XSD + 'time',
  XSD + 'gYear', XSD + 'gYearMonth', XSD + 'gMonth', XSD + 'gMonthDay', XSD + 'gDay'
]);

const BINARY_TYPES = new Set([XSD + 'hexBinary', XSD + 'base64Binary']);

export function groupOf(datatypeIRI: string | null | undefined): DatatypeGroup {
  if (datatypeIRI === null || datatypeIRI === undefined) return GROUP.OTHER;
  if (NUMERIC_TYPES.has(datatypeIRI)) return GROUP.NUMERIC;
  if (STRING_TYPES.has(datatypeIRI)) return GROUP.STRING;
  if (DATETIME_TYPES.has(datatypeIRI)) return GROUP.DATETIME;
  if (BINARY_TYPES.has(datatypeIRI)) return GROUP.BINARY;
  if (datatypeIRI === XSD + 'boolean') return GROUP.BOOLEAN;
  if (datatypeIRI === IRI_ANONYMOUS_CONSTANTS) return GROUP.ANONYMOUS_CONSTANTS;
  return GROUP.OTHER;
}

