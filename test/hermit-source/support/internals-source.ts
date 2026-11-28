import assert from 'node:assert/strict';
import {Tableau} from '../../../lib/tableau/Tableau.mjs';
import {DLOntology} from '../../../lib/model/DLOntology.mjs';
import {createDLClause} from '../../../lib/model/DLClause.mjs';
import {createAtom} from '../../../lib/model/Atom.mjs';
import {createVariable} from '../../../lib/model/Term.mjs';
import * as P from '../../../lib/model/DLPredicate.mjs';
import {AnywhereBlocking,PairWiseDirectBlockingChecker} from '../../../lib/tableau/BlockingStrategy.mjs';
import {CreationOrderStrategy} from '../../../lib/tableau/ExpansionStrategy.mjs';
import {BlockingSignatureCache} from '../../../lib/blocking/BlockingSignatureCache.mjs';
import {BranchingPoint} from '../../../lib/tableau/BranchingPoint.mjs';
import {ExtensionTable} from '../../../lib/tableau/ExtensionTable.mjs';
import type {ExtensionView,GroundTuple} from '../../../lib/tableau/ExtensionTable.mjs';
import type {Node} from '../../../lib/tableau/Node.mjs';
type SearchTuple=readonly [P.Predicate|null,...(Node|null)[]];
export const sourceInternalsTuple=(predicate:P.Predicate|null,...nodes:(Node|null)[]):SearchTuple=>[predicate,...nodes];
export function sourceInternalsFixture(classId:string,record:()=>void){
 const A=P.internAtomicConcept('A'),B=P.internAtomicConcept('B'),C=P.internAtomicConcept('C'),D=P.internAtomicConcept('D'),R=P.internAtomicRole('R'),S=P.internAtomicRole('S'),T=P.internAtomicRole('T'),U=P.internAtomicRole('U');
 const NEG_A=P.internAtomicNegationConcept(A),EXISTS_NEG_A=P.internAtLeastConcept(1,R,NEG_A);
 const X=createVariable('X'),Y=createVariable('Y'),Z=createVariable('Z'),W=createVariable('W');
 let clause:ReturnType<typeof createDLClause>;
 if(classId==='org.semanticweb.HermiT.tableau.MergeTest')clause=createDLClause([createAtom(EXISTS_NEG_A,X)],[createAtom(R,X,Y),createAtom(A,Y)]);
 else if(classId==='org.semanticweb.HermiT.tableau.DLClauseEvaluationTest')clause=createDLClause([createAtom(U,Z,W)],[createAtom(R,X,Y),createAtom(S,Y,Z),createAtom(T,W,W)]);
 else throw new TypeError('Unknown source internals fixture');
 const direct=new PairWiseDirectBlockingChecker(),strategy=new AnywhereBlocking(direct,new BlockingSignatureCache(direct));
 const m_tableau=new Tableau({permanentDLOntology:new DLOntology({ontologyIRI:'opaque:test',dlClauses:[clause],hasInverseRoles:true,hasAtMostRestrictions:false,hasNominals:false,hasDatatypes:false}),existentialExpansionStrategy:new CreationOrderStrategy(strategy),useDisjunctionLearning:false}),m_extensionManager=m_tableau.extensionManager;
 const assertRetrieval=<T extends GroundTuple>(table:ExtensionTable<T>,search:SearchTuple,view:ExtensionView,expected:readonly SearchTuple[]):void=>{
  record();const rows=table.retrieveView(view,search[0],search.slice(1).map(value=>{if(value===null)return null;if('nodeID'in value)return value;throw new TypeError('Non-node search argument');})).map(entry=>entry.tuple);
  const consumed=expected.map(()=>false);
  for(const row of rows){const index=expected.findIndex((candidate,index)=>!consumed[index]&&candidate.length===row.length&&candidate.every((value,position)=>value===row[position]));assert(index>=0,'Source retrieval returned an unexpected tuple');consumed[index]=true;}
  assert(consumed.every(Boolean),'Source retrieval omitted an expected tuple');
 };
 const assertLabel=(node:Node,...expected:P.Predicate[]):void=>{
  record();const concepts=new Set<P.Predicate>();
  for(const entry of m_extensionManager.binaryTable.retrieveView('TOTAL',null,[node])){const predicate=entry.tuple[0];if(predicate instanceof P.AtomicConcept||predicate instanceof P.AtomicNegationConcept||predicate instanceof P.AtLeastConcept||predicate instanceof P.AtLeastDataRange)concepts.add(predicate);}
  assert.equal(concepts.size,expected.length);assert.deepEqual(concepts,new Set(expected));
 };
 return {m_tableau,m_extensionManager,A,B,C,D,R,S,T,U,NEG_A,EXISTS_NEG_A,BranchingPoint,ExtensionTable,Equality:{INSTANCE:P.EQUALITY},Inequality:{INSTANCE:P.INEQUALITY},assertRetrieval,assertLabel};
}
