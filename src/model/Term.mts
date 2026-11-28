// ---------------------------------------------------------------------------
// model/Term.mts — the terms that atoms are built from.
//
// Mirrors org.semanticweb.HermiT.model.{Term,Variable,Individual,Constant}.
// A Term is one of:
//   • Variable   — a placeholder bound during clause matching (X, Y, Z, ...)
//   • Individual — a ground nominal (a named individual or an anonymous tree node)
//   • Constant   — a ground data value (a literal: lexical form + datatype)
//
// Terms are interned so that identity (===) can be used for comparison, which
// is the same performance trick HermiT uses throughout model/.
// ---------------------------------------------------------------------------

export const TERM_KIND = Object.freeze({
  VARIABLE: 'Variable',
  INDIVIDUAL: 'Individual',
  CONSTANT: 'Constant'
} as const);
export type TermKind = typeof TERM_KIND[keyof typeof TERM_KIND];
export type LiteralLexicalValue = string | number | boolean | bigint;
export type ModelTerm = Variable | Individual | Constant;

/** Abstract base. */
export abstract class Term<K extends TermKind = TermKind> {
  readonly kind: K;
  constructor(kind: K) {
    this.kind = kind;
  }
  isVariable(): this is this & Variable { return this.kind === TERM_KIND.VARIABLE; }
  isIndividual(): this is this & Individual { return this.kind === TERM_KIND.INDIVIDUAL; }
  isConstant(): this is this & Constant { return this.kind === TERM_KIND.CONSTANT; }
  /** The argument as a Variable, or null. Mirrors Atom.getArgumentVariable. */
  getArgumentVariable(): Variable | null { return this.isVariable() ? this : null; }
}

// ---- Variable ---------------------------------------------------------------

export class Variable extends Term<typeof TERM_KIND.VARIABLE> {
  readonly name: string;
  constructor(name: string) {
    super(TERM_KIND.VARIABLE);
    this.name = name;
  }
  override toString() { return this.name; }
}

const _variables = new Map<string, Variable>();
/** Interned Variable factory (mirrors Variable.create). */
export function createVariable(name: string): Variable {
  let v = _variables.get(name);
  if (!v) {
    v = new Variable(name);
    _variables.set(name, v);
  }
  return v;
}

// Standard variables used by the clausifier.
export const X = createVariable('X');
export const Y = createVariable('Y');
export const Z = createVariable('Z');

// ---- Individual -------------------------------------------------------------

export class Individual extends Term<typeof TERM_KIND.INDIVIDUAL> {
  readonly iri: string;
  constructor(iri: string) {
    super(TERM_KIND.INDIVIDUAL);
    this.iri = iri; // string IRI (or internal node id for anonymous individuals)
  }
  /**
   * Anonymous individuals (OWLAnonymousIndividual) get an internal IRI and
   * become NI nodes rather than named nodes — keys must not apply to them.
   * Mirrors Individual.isAnonymous.
   */
  isAnonymous() { return this.iri.startsWith(ANONYMOUS_INDIVIDUAL_PREFIX); }
  override toString() { return `<${this.iri}>`; }
}

export const ANONYMOUS_INDIVIDUAL_PREFIX = 'internal:anonymous#';
export const ANONYMOUS_CONSTANT_DATATYPE = 'internal:anonymous-constants';

const _individuals = new Map<string, Individual>();
export function createIndividual(iri: string): Individual {
  let i = _individuals.get(iri);
  if (!i) {
    i = new Individual(iri);
    _individuals.set(iri, i);
  }
  return i;
}

/** Interned anonymous individual (mirrors Individual.createAnonymous). */
export function createAnonymousIndividual(id: string | number): Individual {
  return createIndividual(ANONYMOUS_INDIVIDUAL_PREFIX + id);
}

// ---- Constant ---------------------------------------------------------------

export class Constant extends Term<typeof TERM_KIND.CONSTANT> {
  readonly lexicalValue: string;
  readonly datatypeIRI: string | null;
  constructor(lexicalValue: LiteralLexicalValue, datatypeIRI?: string | null) {
    super(TERM_KIND.CONSTANT);
    this.lexicalValue = String(lexicalValue);
    this.datatypeIRI = datatypeIRI || null;
  }
  /**
   * Anonymous constants carry no concrete value (HermiT uses them for
   * ObjectHasValue/DataHasValue fillers whose value is unknown); they are not
   * given a ConstantEnumeration assertion.
   */
  isAnonymous() { return this.datatypeIRI === ANONYMOUS_CONSTANT_DATATYPE; }
  override toString() {
    return this.datatypeIRI
      ? `"${this.lexicalValue}"^^<${this.datatypeIRI}>`
      : `"${this.lexicalValue}"`;
  }
}

const _constants = new Map<string, Constant>();
export function createConstant(lexicalValue: LiteralLexicalValue, datatypeIRI?: string | null): Constant {
  const key = `${lexicalValue}\u0000${datatypeIRI || ''}`;
  let c = _constants.get(key);
  if (!c) {
    c = new Constant(lexicalValue, datatypeIRI);
    _constants.set(key, c);
  }
  return c;
}

/** Interned anonymous constant (mirrors Constant.createAnonymous). */
export function createAnonymousConstant(id: string | number): Constant {
  return createConstant(id, ANONYMOUS_CONSTANT_DATATYPE);
}
