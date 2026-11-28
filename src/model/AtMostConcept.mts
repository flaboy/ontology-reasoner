import {AtomicConcept,AtomicNegationConcept,AtomicRole,InverseRole} from './DLPredicate.mjs';
import type {LiteralConcept,Role} from './DLPredicate.mjs';

/** Internal positive definitional label: membership entails the stored maximum.
 * Its negation is the negation of the fresh label, not an OWL cardinality negation.
 * OWL negation is normalized to the corresponding minimum before clausification. */
export class AtMostConcept extends AtomicConcept {
  readonly number:number;
  readonly onRole:Role;
  readonly toConcept:LiteralConcept;
  constructor(number:number,onRole:Role,toConcept:LiteralConcept){
    if(!Number.isSafeInteger(number)||number<0)throw new RangeError('Invalid maximum cardinality');
    const atomic=onRole instanceof InverseRole?onRole.inverseRole:onRole;
    if(!(atomic instanceof AtomicRole)||atomic.isDataRole())throw new TypeError('Object maximum requires an object role');
    const key=JSON.stringify([number,atomic.iri,onRole instanceof InverseRole,toConcept instanceof AtomicNegationConcept,toConcept instanceof AtomicNegationConcept?toConcept.atomicConcept.iri:toConcept.iri]);
    super('internal:maximum#'+key);this.number=number;this.onRole=onRole;this.toConcept=toConcept;
  }
}
const maxima=new Map<string,AtMostConcept>();
export function internAtMostConcept(number:number,onRole:Role,toConcept:LiteralConcept):AtMostConcept {
  const candidate=new AtMostConcept(number,onRole,toConcept),existing=maxima.get(candidate.iri);
  if(existing!==undefined)return existing;maxima.set(candidate.iri,candidate);return candidate;
}
