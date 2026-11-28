import {Tableau} from '../../../lib/tableau/Tableau.mjs';
import {DLOntology} from '../../../lib/model/DLOntology.mjs';
import type {DLClause as NativeDLClause} from '../../../lib/model/DLClause.mjs';
import {createDLClause} from '../../../lib/model/DLClause.mjs';
import {createAtom} from '../../../lib/model/Atom.mjs';
import {createVariable} from '../../../lib/model/Term.mjs';
import * as P from '../../../lib/model/DLPredicate.mjs';
import {ValidatedSingleDirectBlockingChecker} from '../../../lib/blocking/ValidatedDirectBlockingChecker.mjs';
import {BlockingValidator} from '../../../lib/blocking/BlockingValidator.mjs';
import {AnywhereValidatedBlocking} from '../../../lib/tableau/BlockingStrategy.mjs';
import {CreationOrderStrategy} from '../../../lib/tableau/ExpansionStrategy.mjs';
export function sourceBlockingValidatorFixture(){
 const A=P.internAtomicConcept('A'),B=P.internAtomicConcept('B'),C=P.internAtomicConcept('C'),D=P.internAtomicConcept('D'),E=P.internAtomicConcept('E'),R=P.internAtomicRole('R'),S=P.internAtomicRole('S'),T=P.internAtomicRole('T'),INVR=P.internInverseRole(R);
 const getTestDLOntology=(clauses:Iterable<NativeDLClause>)=>new DLOntology({ontologyIRI:'opaque:test',dlClauses:clauses,hasInverseRoles:true,hasAtMostRestrictions:false,hasNominals:false,hasDatatypes:false});
 const createTableau=(ontology:DLOntology)=>{const checker=new ValidatedSingleDirectBlockingChecker(ontology.hasInverseRoles),m_blockingStrategy=new AnywhereValidatedBlocking(checker,true),m_tableau=new Tableau({permanentDLOntology:ontology,existentialExpansionStrategy:new CreationOrderStrategy(m_blockingStrategy),useDisjunctionLearning:false});return {m_tableau,m_blockingStrategy,m_extensionManager:m_tableau.extensionManager};};
 return {A,B,C,D,E,R,S,T,INVR,X:createVariable('X'),Y:createVariable('Y'),Y1:createVariable('Y1'),Y2:createVariable('Y2'),ATLEAST2RA:P.internAtLeastConcept(2,R,A),ATLEAST2TA:P.internAtLeastConcept(2,T,A),ATLEAST2TD:P.internAtLeastConcept(2,T,D),ATLEAST2INVRB:P.internAtLeastConcept(2,INVR,B),ATLEAST1INVRE:P.internAtLeastConcept(1,INVR,E),ATLEAST1SA:P.internAtLeastConcept(1,S,A),ATLEAST1SB:P.internAtLeastConcept(1,S,B),ATLEAST1RC:P.internAtLeastConcept(1,R,C),ATLEAST1TD:P.internAtLeastConcept(1,T,D),ATLEAST1INVRB:P.internAtLeastConcept(1,INVR,B),getTestDLOntology,createTableau,Atom:{create:createAtom},DLClause:{create:createDLClause},AnnotatedEquality:{create:P.internAnnotatedEquality},BlockingValidator};
}
