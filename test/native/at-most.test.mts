import {AtMostManager} from '../../lib/tableau/AtMostManager.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {PERMANENT,getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {internAtMostConcept,AtMostConcept} from '../../lib/model/AtMostConcept.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {createIndividual,createVariable} from '../../lib/model/Term.mjs';
import {OWLClausification} from '../../lib/structural/OWLClausification.mjs';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
function pending(tableau:Tableau){return tableau.firstUnprocessedGroundDisjunction;}
const R=P.internAtomicRole('urn:maximum:r'),A=P.internAtomicConcept('urn:maximum:A'),B=P.internAtomicConcept('urn:maximum:B'),X=createVariable('X');
function ontology(maximum:AtMostConcept,distinct:boolean,filler:P.LiteralConcept=P.THING){
 const root=createIndividual('urn:maximum:root'),nodes=Array.from({length:3},(_,i)=>createIndividual('urn:maximum:n'+i));
 const facts=[createAtom(maximum,root)];
 for(const node of nodes){facts.push(maximum.onRole instanceof P.AtomicRole?createAtom(maximum.onRole,root,node):createAtom(maximum.onRole.inverseRole,node,root));if(filler!==P.THING)facts.push(createAtom(filler,node));}
 if(distinct)for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const left=nodes[i],right=nodes[j];assert(left&&right);facts.push(createAtom(P.INEQUALITY,left,right));}
 return {root,nodes,dl:new DLOntology({positiveFacts:facts,hasInverseRoles:true,hasNominals:true})};
}
test('a billion maximum clausifies into a bounded rule with a typed, signature-aware internal label',()=>{
 const property=E.objectProperty(R.iri),cls=E.owlClass(A.iri);
 const result=new OWLClausification().preprocessAndClausify([E.subclassOf(cls,E.objectMaxCardinality(1000000000,property,E.owlThing()))]).dlOntology;
 const labels=result.dlClauses.flatMap(clause=>clause.headAtoms).map(atom=>atom.dlPredicate).filter(p=>p instanceof AtMostConcept);
 assert.equal(labels.length,1);assert.equal(labels[0]?.number,1000000000);assert(result.dlClauses.every(clause=>clause.headAtoms.length+clause.bodyAtoms.length<10));
 assert(result.hasCompactMaximum);assert(result.hasAtMostRestrictions);assert.equal(result.isHorn,false);assert(result.allAtomicObjectRoles.has(R));
 assert.equal(internAtMostConcept(2,R,A),internAtMostConcept(2,R,A));assert.throws(()=>internAtMostConcept(-1,R,A));assert.throws(()=>internAtMostConcept(1,P.internAtomicRole(R.iri,true),A));
});
test('compact maxima merge eligible successors and reject three provably different witnesses, in either role direction',()=>{
 for(const role of [R,R.getInverse()])for(const distinct of [false,true]){
  const {dl}=ontology(internAtMostConcept(2,role,P.THING),distinct);const tableau=new Tableau({permanentDLOntology:dl});assert.equal(tableau.isSatisfiable(),!distinct);
 }
});
test('a positive qualified maximum counts proven filler membership rather than unknown or contrary labels',()=>{
 for(const filler of [P.THING,A,A.getNegation()]){
  const {dl}=ontology(internAtMostConcept(2,R,A),true,filler);const tableau=new Tableau({permanentDLOntology:dl});assert.equal(tableau.isSatisfiable(),filler!==A);
 }
});
test('negative qualified maxima branch on unknown fillers, retaining contrary-label clashes and zero bounds',()=>{
 for(const number of [0,2])for(const filler of [P.THING,A,A.getNegation()]){
  const {dl}=ontology(internAtMostConcept(number,R,A.getNegation()),true,filler);const tableau=new Tableau({permanentDLOntology:dl});assert.equal(tableau.isSatisfiable(),filler!==A.getNegation());
 }
});
test('a compact maximum remains one alternative in a GCI disjunction rather than an unconditional constraint',()=>{
 const maximum=internAtMostConcept(2,R,P.THING);
 for(const forbidB of [false,true]){
  const {root,dl}=ontology(maximum,true),facts=dl.positiveFacts.filter(atom=>atom.dlPredicate!==maximum);if(forbidB)facts.push(createAtom(B.getNegation(),root));facts.push(createAtom(A,root));
  const clause=createDLClause([createAtom(maximum,X),createAtom(B,X)],[createAtom(A,X)]);
  const tableau=new Tableau({permanentDLOntology:new DLOntology({positiveFacts:facts,dlClauses:[clause],hasNominals:true,hasInverseRoles:true})});assert.equal(tableau.isSatisfiable(),!forbidB);
 }
});

test('maximum matching sees late fillers and rolls back actual facts and pending merge choices',()=>{
 const maximum=internAtMostConcept(1,R,A),tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,manager=new AtMostManager(tableau);
 const root=tableau.createNewNamedNode(PERMANENT),left=tableau.createNewNamedNode(PERMANENT),right=tableau.createNewNamedNode(PERMANENT);
 em.addConceptAssertion(maximum,root,PERMANENT);em.addRoleAssertion(R,root,left,PERMANENT);em.addRoleAssertion(R,root,right,PERMANENT);manager.apply();assert.equal(pending(tableau),null);
 const branch=new BranchingPoint(tableau);tableau.pushBranchingPoint(branch);
 em.addConceptAssertion(A,left,getDependencySet([branch.level]));manager.apply();assert.equal(pending(tableau),null);
 em.addConceptAssertion(A,right,getDependencySet([branch.level]));manager.apply();assert.equal(pending(tableau)?.getNumberOfDisjuncts(),1);
 assert.deepEqual(pending(tableau)?.getDependencySet().levels,[branch.level]);
 tableau.backtrackTo(branch.level);manager.apply();assert.equal(pending(tableau),null);assert.equal(em.containsConceptAssertion(A,left),false);
});
test('a maximum violation carries the restriction, every selected edge and positive filler derivation',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,root=tableau.createNewNamedNode(PERMANENT),maximum=internAtMostConcept(2,R,A);
 em.addConceptAssertion(maximum,root,getDependencySet([2]));
 for(let i=0;i<3;i++){const node=tableau.createNewNamedNode(PERMANENT);em.addRoleAssertion(R,root,node,getDependencySet([3+i]));em.addConceptAssertion(A,node,getDependencySet([6+i]));}
 new AtMostManager(tableau).apply();assert.deepEqual(pending(tableau)?.getDependencySet().levels,[2,3,4,5,6,7,8]);assert.equal(pending(tableau)?.getNumberOfDisjuncts(),3);
});

test('the production compact-clause threshold preserves positive and negative OWL consistency answers',()=>{
 for(const count of [33,34]){
  const root=createIndividual('urn:maximum:threshold:root'),maximum=E.objectMaxCardinality(33,E.objectProperty(R.iri),E.owlThing());
  const axioms=[E.classAssertion(maximum,E.namedIndividual(root.iri))];
  const nodes=Array.from({length:count},(_,i)=>createIndividual('urn:maximum:threshold:n'+i));
  const clauses=new OWLClausification().preprocessAndClausify(axioms).dlOntology;
  const facts=[...clauses.positiveFacts,...nodes.map(node=>createAtom(R,root,node))];
  for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const left=nodes[i],right=nodes[j];assert(left&&right);facts.push(createAtom(P.INEQUALITY,left,right));}
  const tableau=new Tableau({permanentDLOntology:new DLOntology({dlClauses:clauses.dlClauses,positiveFacts:facts,hasNominals:true})});
  assert.equal(tableau.isSatisfiable(),count===33);
 }
});

test('compact maximum retains the all-equal NI rule below its bound and schedules the real nominal queue',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,manager=new AtMostManager(tableau);
 const source=tableau.createNewNamedNode(PERMANENT),other=tableau.createNewNamedNode(PERMANENT),target=tableau.createNewTreeNode(PERMANENT,other),maximum=internAtMostConcept(2,R,A);
 em.addConceptAssertion(maximum,source,getDependencySet([2]));em.addRoleAssertion(R,source,target,getDependencySet([4]));em.addConceptAssertion(A,target,getDependencySet([6]));
 assert.equal(manager.apply(),true);assert.equal(tableau.nominalIntroduction.annotatedEqualities.length,1);assert.deepEqual(tableau.nominalIntroduction.annotatedEqualities[0]?.dependencySet.levels,[2,4,6]);
 tableau.nominalIntroduction.processAnnotatedEqualities();assert(target.getCanonicalNode().isRootNode());assert.deepEqual(target.getCanonicalNodeDependencySet().levels,[0,2,4,6]);assert.equal(manager.apply(),false);
});
test('negative-fill all-equal NI remains conditional on the original positive filler alternative',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,source=tableau.createNewNamedNode(PERMANENT),parent=tableau.createNewNamedNode(PERMANENT),target=tableau.createNewTreeNode(PERMANENT,parent);
 em.addConceptAssertion(internAtMostConcept(2,R,A.getNegation()),source,getDependencySet([2]));em.addRoleAssertion(R,source,target,getDependencySet([4]));assert.equal(new AtMostManager(tableau).apply(),false);
 assert.equal(tableau.nominalIntroduction.annotatedEqualities.length,0);assert.equal(pending(tableau)?.getNumberOfDisjuncts(),2);assert.deepEqual(pending(tableau)?.getDependencySet().levels,[2,4]);assert.equal(em.containsConceptAssertion(A,target),false);
});
test('a certified large clique removes impossible equality pairs without allocating them or dropping their dependencies',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,source=tableau.createNewNamedNode(PERMANENT),members=Array.from({length:1000},()=>tableau.createNewNamedNode(PERMANENT)),extra=tableau.createNewNamedNode(PERMANENT);
 em.addConceptAssertion(internAtMostConcept(1000,R,P.THING),source,getDependencySet([2]));for(const node of [...members,extra])em.addRoleAssertion(R,source,node,getDependencySet([4]));em.addObjectInequalityGroup(members,getDependencySet([9]));
 assert.equal(new AtMostManager(tableau).apply(),false);assert.equal(pending(tableau)?.getNumberOfDisjuncts(),1000);assert.deepEqual(pending(tableau)?.getDependencySet().levels,[2,4,9]);assert.equal(em.ternaryTable.size,1001);
});
