import type {ModelTerm} from '../../../lib/model/Term.mjs';
import {createVariable,createIndividual} from '../../../lib/model/Term.mjs';
import type {Predicate} from '../../../lib/model/DLPredicate.mjs';
import {internAtomicConcept,internAtomicRole} from '../../../lib/model/DLPredicate.mjs';
import {createAtom} from '../../../lib/model/Atom.mjs';
import type {Atom} from '../../../lib/model/Atom.mjs';
import {QueryResultCollector} from '../../../lib/datalog/ConjunctiveQuery.mjs';
import type {ConjunctiveQuery} from '../../../lib/datalog/ConjunctiveQuery.mjs';
export {DatalogEngine} from '../../../lib/datalog/DatalogEngine.mjs';
export {ConjunctiveQuery} from '../../../lib/datalog/ConjunctiveQuery.mjs';
const NS='file:/c/test.owl#';
export const datalogVariable=createVariable;
export const datalogIndividual=(name:string)=>createIndividual(NS+name);
export const datalogConcept=(name:string)=>internAtomicConcept(NS+name);
export const datalogRole=(name:string)=>internAtomicRole(NS+name);
export const datalogAtom=(predicate:Predicate,...terms:ModelTerm[])=>createAtom(predicate,...terms);
export const datalogTerms=(...terms:ModelTerm[])=>terms;
export const datalogAtoms=(...atoms:Atom[])=>atoms;
export type DatalogAnswerAssertion=(actual:readonly (readonly ModelTerm[])[],expected:readonly (readonly ModelTerm[])[])=>void;
export class SourceQueryChecker extends QueryResultCollector {
  readonly #answers=new Map<string,readonly ModelTerm[]>();
  readonly #control:ModelTerm[][]=[];
  readonly #assert:DatalogAnswerAssertion;
  constructor(assertAnswers:DatalogAnswerAssertion){super();this.#assert=assertAnswers;}
  override processResult(_query:ConjunctiveQuery|null,result:ModelTerm[]):void {const copy=result.slice();this.#answers.set(tupleKey(copy),copy);}
  add(...terms:(ModelTerm|null)[]):this {this.#control.push(terms.map(term=>{if(term===null)throw new TypeError('Source expected a materialized representative');return term;}));return this;}
  assertEquals():void {this.#assert([...this.#answers.values()],this.#control);this.#answers.clear();this.#control.length=0;}
}
export function tupleKey(terms:readonly ModelTerm[]):string{return JSON.stringify(terms.map(term=>[term.kind,term.toString()]));}
