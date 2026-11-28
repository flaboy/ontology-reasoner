import assert from 'node:assert/strict';
import {Tableau} from '../../../lib/tableau/Tableau.mjs';
import {Node} from '../../../lib/tableau/Node.mjs';
import {DLOntology} from '../../../lib/model/DLOntology.mjs';
import {createDLClause} from '../../../lib/model/DLClause.mjs';
import {createAtom} from '../../../lib/model/Atom.mjs';
import {createVariable} from '../../../lib/model/Term.mjs';
import * as P from '../../../lib/model/DLPredicate.mjs';
import {AnywhereBlocking,PairWiseDirectBlockingChecker} from '../../../lib/tableau/BlockingStrategy.mjs';
import {BlockingSignatureCache} from '../../../lib/blocking/BlockingSignatureCache.mjs';
import {CreationOrderStrategy} from '../../../lib/tableau/ExpansionStrategy.mjs';
import type {DependencySet} from '../../../lib/tableau/DependencySet.mjs';
const A=P.internAtomicConcept('A'),B=P.internAtomicConcept('B'),NEG_A=P.internAtomicNegationConcept(A),R=P.internAtomicRole('R'),S=P.internAtomicRole('S'),T=P.internAtomicRole('T');
const AT_MOST_ONE_R_A=P.internAtomicConcept('AT_MOST_ONE_R_A'),AT_MOST_TWO_R_A=P.internAtomicConcept('AT_MOST_TWO_R_A');
const EQ_ONE_R_A=P.internAnnotatedEquality(1,R,A),EQ_TWO_R_A=P.internAnnotatedEquality(2,R,A),EQ_ONE_S_A=P.internAnnotatedEquality(1,S,A);
const X=createVariable('X'),Y1=createVariable('Y1'),Y2=createVariable('Y2'),Y3=createVariable('Y3');
const clauses=[
 createDLClause([createAtom(A,X),createAtom(B,X)],[createAtom(B,X)]),
 createDLClause([createAtom(EQ_ONE_R_A,Y1,Y2,X)],[createAtom(AT_MOST_ONE_R_A,X),createAtom(R,X,Y1),createAtom(A,Y1),createAtom(R,X,Y2),createAtom(A,Y2)]),
 createDLClause([createAtom(EQ_TWO_R_A,Y1,Y2,X),createAtom(EQ_TWO_R_A,Y2,Y3,X),createAtom(EQ_TWO_R_A,Y1,Y3,X)],[createAtom(AT_MOST_TWO_R_A,X),createAtom(R,X,Y1),createAtom(A,Y1),createAtom(R,X,Y2),createAtom(A,Y2),createAtom(R,X,Y3),createAtom(A,Y3),createAtom(P.NODE_ID_LESS_EQUAL_THAN,Y1,Y2),createAtom(P.NODE_ID_LESS_EQUAL_THAN,Y2,Y3),createAtom(P.internNodeIDsAscendingOrEqual(3),Y1,Y2,Y3)])
];
export function sourceRequireNode(value:Node|null):Node{if(value===null)throw new TypeError('The source dereferenced a null NI root');return value;}
export function sourceNIFixture(record:()=>void){
 const direct=new PairWiseDirectBlockingChecker(),strategy=new AnywhereBlocking(direct,new BlockingSignatureCache(direct));
 const m_tableau=new Tableau({permanentDLOntology:new DLOntology({ontologyIRI:'opaque:test',dlClauses:clauses,hasInverseRoles:true,hasAtMostRestrictions:false,hasNominals:false,hasDatatypes:false}),existentialExpansionStrategy:new CreationOrderStrategy(strategy),useDisjunctionLearning:false});
 const m_extensionManager=m_tableau.extensionManager,m_manager=m_tableau.nominalIntroduction;
 const getRootNodeFor=(root:Node,equality:P.AnnotatedEquality,index:number)=>m_manager.getExistingNIRoot(root,equality,index);
 const assertDependencySet=(actual:DependencySet|null|undefined,...levels:number[])=>{record();let control=m_tableau.dependencySetFactory.emptySet();for(const level of levels)control=m_tableau.dependencySetFactory.addBranchingPoint(control,level);assert.equal(actual,control);};
 const assertUnprocessedDisjunctions=(onlyNotSatisfied:boolean,...expected:string[])=>{
  record();const actual=new Set<string>();let disjunction=m_tableau.getFirstUnprocessedGroundDisjunction();
  while(disjunction!==null){if(!onlyNotSatisfied||!disjunction.isSatisfied(m_tableau))actual.add(disjunction.toString());disjunction=disjunction.previous;}
  assert.equal(actual.size,expected.length);assert.deepEqual(actual,new Set(expected));
 };
 return {m_tableau,m_extensionManager,m_manager,getRootNodeFor,assertDependencySet,assertUnprocessedDisjunctions,A,B,NEG_A,R,S,T,AT_MOST_ONE_R_A,AT_MOST_TWO_R_A,EQ_ONE_R_A,EQ_TWO_R_A,EQ_ONE_S_A,Equality:{INSTANCE:P.EQUALITY}};
}
