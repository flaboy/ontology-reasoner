import test from 'node:test';
import assert from 'node:assert/strict';
import {AtMostManager} from '../../lib/tableau/AtMostManager.mjs';
import {internAtMostConcept} from '../../lib/model/AtMostConcept.mjs';
import {internAtMostDataRange} from '../../lib/model/AtMostDataRange.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {PERMANENT,getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createIndividual} from '../../lib/model/Term.mjs';
import type {BinaryTuple} from '../../lib/tableau/ExtensionTable.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const A=P.internAtomicConcept('urn:max-index:A'),B=P.internAtomicConcept('urn:max-index:B'),R=P.internAtomicRole('urn:max-index:r'),D=P.internAtomicRole('urn:max-index:data',true);
function fixture(){const tableau=new Tableau({permanentDLOntology:new DLOntology({})});return {tableau,em:tableau.extensionManager,manager:new AtMostManager(tableau)};}

test('maximum label indexing reads only appended facts after warmup and detects late data restrictions without global copies',()=>{
 const {tableau,em,manager}=fixture(),source=tableau.createNewNamedNode(PERMANENT);let oldReads=0,newReads=0;
 function append(count:number,newBatch:boolean):void{
  for(let i=0;i<count;i++){
   const node=tableau.createNewNamedNode(PERMANENT),tuple:BinaryTuple=[A,node];
   em.binaryTable.addTuple(new Proxy(tuple,{get(target,key,receiver):unknown{if(key==='0'){if(newBatch)newReads++;else oldReads++;}return Reflect.get(target,key,receiver);}}),PERMANENT);
  }
 }
 append(10000,false);em.addConceptAssertion(internAtMostConcept(0,R,P.THING),source,PERMANENT);
 em.binaryTable.getAllEntries=()=>{throw new Error('AtMost must not copy the complete binary extension');};
 assert.equal(manager.apply(),false);oldReads=0;assert.equal(manager.apply(),false);assert.equal(oldReads,0);
 append(100,true);oldReads=0;newReads=0;assert.equal(manager.apply(),false);assert.equal(oldReads,0);assert(newReads<=100);
 const concrete=tableau.createNewConcreteNode(PERMANENT,source);em.addConceptAssertion(internAtMostDataRange(0,D,P.RDFS_LITERAL),source,getDependencySet([2]));em.addRoleAssertion(D,source,concrete,getDependencySet([3]));
 assert.equal(manager.apply(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[2,3]);assert.equal(oldReads,0);
});

test('maximum indexing rejects stale slots after rollback and equal-length refill with a real pooled node',()=>{
 const {tableau,em,manager}=fixture(),anchor=tableau.createNewNamedNode(PERMANENT);em.addConceptAssertion(A,anchor,PERMANENT);
 const branch=new BranchingPoint(tableau);tableau.pushBranchingPoint(branch);const old=tableau.createNewNamedNode(PERMANENT),oldID=old.nodeID;
 em.addConceptAssertion(internAtMostConcept(1,R,P.THING),old,getDependencySet([branch.level]));em.addConceptAssertion(A,old,PERMANENT);assert.equal(manager.apply(),false);const length=em.binaryTable.size;
 tableau.backtrackTo(branch.level);const replacement=tableau.createNewNamedNode(PERMANENT);assert.equal(replacement,old);assert.notEqual(replacement.nodeID,oldID);
 em.addConceptAssertion(internAtMostConcept(0,R,P.THING),replacement,getDependencySet([6]));em.addConceptAssertion(B,replacement,PERMANENT);assert.equal(em.binaryTable.size,length);
 em.addRoleAssertion(R,replacement,anchor,getDependencySet([8]));assert.equal(manager.apply(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[6,8]);
});

test('maximum label indexing rechecks live source and target activity without retaining a witness count',()=>{
 const {tableau,em,manager}=fixture(),source=tableau.createNewNamedNode(PERMANENT),target=tableau.createNewNamedNode(PERMANENT);
 em.addConceptAssertion(internAtMostConcept(0,R,P.THING),source,getDependencySet([2]));em.addRoleAssertion(R,source,target,getDependencySet([3]));
 target.pruned=true;assert.equal(manager.apply(),false);target.pruned=false;assert.equal(manager.apply(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[2,3]);
 em.clearClash();source.pruned=true;assert.equal(manager.apply(),false);source.pruned=false;assert.equal(manager.apply(),true);
});

test('maximum indexing preserves object/data insertion order and handles an ordinary concept sharing a marker IRI',()=>{
 for(const dataFirst of [false,true]){
  const {tableau,em,manager}=fixture(),source=tableau.createNewNamedNode(PERMANENT),other=tableau.createNewNamedNode(PERMANENT),concrete=tableau.createNewConcreteNode(PERMANENT,source),objectMaximum=internAtMostConcept(0,R,P.THING),dataMaximum=internAtMostDataRange(0,D,P.RDFS_LITERAL);
  em.addConceptAssertion(new P.AtomicConcept(objectMaximum.iri),other,PERMANENT);
  const restrictions=dataFirst?[dataMaximum,objectMaximum]:[objectMaximum,dataMaximum];
  for(const maximum of restrictions)em.addConceptAssertion(maximum,source,getDependencySet([maximum===objectMaximum?3:4]));
  em.addRoleAssertion(R,source,other,getDependencySet([5]));em.addRoleAssertion(D,source,concrete,getDependencySet([6]));
  assert.equal(manager.apply(),true);assert.deepEqual(em.getClashDependencySet()?.levels,dataFirst?[4,6]:[3,5]);
 }
});

test('Tableau model clear and backtracking promptly clear the live maximum index',()=>{
 const original=AtMostManager.prototype.clear;assert.equal(typeof original,'function');let clears=0;
 AtMostManager.prototype.clear=function(){clears++;original.call(this);};
 try{
  const maximum=internAtMostConcept(0,R,P.THING),tableau=new Tableau({permanentDLOntology:new DLOntology({positiveFacts:[createAtom(maximum,createIndividual('urn:max-index:root'))]})});assert.equal(tableau.isSatisfiable(),true);
  const before=clears,branch=new BranchingPoint(tableau);tableau.pushBranchingPoint(branch);tableau.backtrackTo(branch.level);assert.equal(clears,before+1);
  tableau.clear();assert.equal(clears,before+2);
 }finally{AtMostManager.prototype.clear=original;}
});
