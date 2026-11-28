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
  const key = JSON.stringify([predKey(predicate),args.map(termKey)]);
  let a = _atoms.get(key);
  if (!a) {
    a = new Atom(predicate, args);
    _atoms.set(key, a);
  }
  return a;
}

const graphPredicateIDs=new WeakMap<object,number>();let nextGraphPredicateID=0;
export function predicateInterningKey(p:Predicate):string {
  if(p.kind==='DescriptionGraph'||p.kind==='ExistsDescriptionGraph'){let id=graphPredicateIDs.get(p);if(id===undefined){id=++nextGraphPredicateID;graphPredicateIDs.set(p,id);}return 'graph-predicate:'+id;}
  if(p.kind==='AtomicRole')return JSON.stringify([p.kind,p.iri,p.isData]);
  return `${p.kind}:${p.toString()}`;
}
export function atomInterningKey(atom:Atom):string{return JSON.stringify([predicateInterningKey(atom.dlPredicate),atom.arguments.map(termKey)]);}
function predKey(p: Predicate): string {
  // Preserve graph identity and role category as well as ordinary predicate structure.
  return predicateInterningKey(p);
}

function termKey(t: ModelTerm): string {
  return `${t.kind}:${t.toString()}`;
}
