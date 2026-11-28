// ---------------------------------------------------------------------------
// model/Atom.mts — predicate applied to terms.
//
// Mirrors org.semanticweb.HermiT.model.Atom. An Atom is interned: identical
// predicate + argument tuples are the same object, so extension tables can use
// object identity for deduplication.
// ---------------------------------------------------------------------------

import {Variable} from './Term.mjs';
import type {ModelTerm} from './Term.mjs';
import type {Predicate} from './DLPredicate.mjs';

export class Atom {
  readonly dlPredicate: Predicate;
  readonly arguments: readonly ModelTerm[];
  constructor(dlPredicate: Predicate, args: readonly ModelTerm[]) {
    this.dlPredicate = dlPredicate;
    this.arguments = args;
    if (args.length !== dlPredicate.getArity()) {
      throw new Error(
        `Atom arity mismatch: predicate ${dlPredicate} has arity ${dlPredicate.getArity()}, got ${args.length} arguments`
      );
    }
  }

  getArity() { return this.arguments.length; }
  getArgument(index: number) { return this.arguments[index]; }
  /** The argument at index if it is a Variable, else null. */
  getArgumentVariable(index: number) {
    const t = this.arguments[index];
    return t instanceof Variable ? t : null;
  }
  getDLPredicate() { return this.dlPredicate; }

  toString() {
    return `${this.dlPredicate}(${this.arguments.map(String).join(', ')})`;
  }
}

// ---- interning --------------------------------------------------------------

const _atoms = new Map<string, Atom>();

/**
 * Interned Atom factory (mirrors Atom.create).
 */
export function createAtom(predicate: Predicate, ...args: ModelTerm[]): Atom {
  const key = `${predKey(predicate)}(${args.map(termKey).join(',')})`;
  let a = _atoms.get(key);
  if (!a) {
    a = new Atom(predicate, args);
    _atoms.set(key, a);
  }
  return a;
}

function predKey(p: Predicate): string {
  // Predicates are interned themselves; their toString() is a canonical key.
  return `${p.kind}:${p.toString()}`;
}

function termKey(t: ModelTerm): string {
  return `${t.kind}:${t.toString()}`;
}
