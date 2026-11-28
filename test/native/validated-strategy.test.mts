import test from 'node:test';
import assert from 'node:assert/strict';
import {AnywhereValidatedBlocking,createBlockingStrategy} from '../../lib/tableau/BlockingStrategy.mjs';
import {CreationOrderStrategy} from '../../lib/tableau/ExpansionStrategy.mjs';
import {ValidatedSingleDirectBlockingChecker} from '../../lib/blocking/ValidatedDirectBlockingChecker.mjs';
import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {X,createVariable} from '../../lib/model/Term.mjs';
import {PERMANENT} from '../../lib/tableau/DependencySet.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {UnionDependencySet} from '../../lib/tableau/UnionDependencySet.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const A=P.internAtomicConcept('urn:core-live:A'),B=P.internAtomicConcept('urn:core-live:B'),C=P.internAtomicConcept('urn:core-live:C'),R=P.internAtomicRole('urn:core-live:r');
const Y=createVariable('Y1');
function fixture(clauses:readonly ReturnType<typeof createDLClause>[]=[],simple=true){
  const strategy=new AnywhereValidatedBlocking(new ValidatedSingleDirectBlockingChecker(false),simple);
  const events:number[]=[];
  const tableau=new Tableau({permanentDLOntology:new DLOntology({dlClauses:clauses}),existentialExpansionStrategy:new CreationOrderStrategy(strategy),tableauMonitor:{blockingValidationStarted:()=>events.push(-1),blockingValidationFinished:invalid=>events.push(invalid)}});
  const root=tableau.createNewNamedNode(PERMANENT),parent1=tableau.createNewTreeNode(PERMANENT,root),parent2=tableau.createNewTreeNode(PERMANENT,root),em=tableau.extensionManager;
  em.addConceptAssertion(A,parent1,PERMANENT,true);em.addConceptAssertion(B,parent2,PERMANENT,true);
  const blocker=tableau.createNewTreeNode(PERMANENT,parent1),blocked=tableau.createNewTreeNode(PERMANENT,parent2);
  em.addConceptAssertion(C,blocker,PERMANENT,true);em.addConceptAssertion(C,blocked,PERMANENT,true);
  return {strategy,tableau,em,parent1,parent2,blocker,blocked,events};
}
test('final validation retracts an invalid core block and unchanged preblocking does not recreate it',()=>{
  const clause=createDLClause([createAtom(A,X)],[createAtom(R,Y,X),createAtom(B,Y)]),f=fixture([clause]);
  f.em.addRoleAssertion(R,f.parent2,f.blocked,PERMANENT,false);
  f.em.addConceptAssertion(P.internAtLeastConcept(1,R,C),f.blocked,PERMANENT,false);
  f.strategy.computeBlocking(false);assert.equal(f.blocked.blocker,f.blocker);
  f.strategy.computeBlocking(true);assert.equal(f.blocked.isBlocked(),false);assert.deepEqual(f.events,[-1,1]);
  f.strategy.computeBlocking(false);assert.equal(f.blocked.isBlocked(),false);
  // Non-core additions invalidate validation, but the source checker does not dirty preblocking.
  f.em.addConceptAssertion(A,f.blocker,PERMANENT,false);f.strategy.computeBlocking(false);assert.equal(f.blocked.isBlocked(),false);
  const D=P.internAtomicConcept('urn:core-live:D');
  f.em.addConceptAssertion(D,f.blocker,PERMANENT,true);f.em.addConceptAssertion(D,f.blocked,PERMANENT,true);
  f.strategy.computeBlocking(false);assert.equal(f.blocked.blocker,f.blocker);
  f.strategy.computeBlocking(true);assert.equal(f.blocked.blocker,f.blocker);
});
test('permanent and additional parent constraints share one complete validation pass',()=>{
  const permanent=createDLClause([createAtom(A,X)],[createAtom(R,X,Y),createAtom(B,Y)]),additional=createDLClause([createAtom(B,X)],[createAtom(R,X,Y),createAtom(A,Y)]);
  const f=fixture([permanent]);
  // Every earlier C candidate must introduce A into the copied child label.
  // Otherwise a different candidate without A legitimately satisfies the additional clause.
  f.em.addConceptAssertion(A,f.blocker,PERMANENT,false);f.em.addConceptAssertion(A,f.blocked,PERMANENT,false);
  // The new parent has a distinct core label and lacks B.
  const parent=f.tableau.createNewTreeNode(PERMANENT,f.parent2);f.em.addConceptAssertion(P.internAtomicConcept('urn:core-live:parent-only'),parent,PERMANENT,true);
  const child=f.tableau.createNewTreeNode(PERMANENT,parent);f.em.addConceptAssertion(C,child,PERMANENT,true);f.em.addRoleAssertion(R,parent,child,PERMANENT,false);
  f.tableau.setAdditionalDLOntology(new DLOntology({dlClauses:[additional]}));
  f.strategy.computeBlocking(false);f.strategy.computeBlocking(true);
  assert.equal(child.isBlocked(),false);
  f.tableau.clearAdditionalDLOntology();f.strategy.computeBlocking(false);f.strategy.computeBlocking(true);
  assert.equal(f.tableau.additionalDLOntology,null);assert.equal(child.isBlocked(),true);
});
test('simple and complex cores reach real unary derivations and disjunction flags',()=>{
  const deterministic=createDLClause([createAtom(B,X)],[createAtom(A,X)]),disjunction=createDLClause([createAtom(B,X),createAtom(C,X)],[createAtom(A,X)]);
  for(const simple of [true,false]){
    const f=fixture([deterministic],simple);f.tableau.runCalculus();
    assert.equal(f.em.binaryTable.isCore([B,f.parent1]),false);
    const d=fixture([disjunction],simple);d.tableau.runCalculus();
    const tuple=d.em.binaryTable.containsTuple([B,d.parent1])?[B,d.parent1] as const:[C,d.parent1] as const;
    assert.equal(d.em.binaryTable.isCore(tuple),!simple);
  }
});
test('rollback destroys validated objects and pooled nodes receive fresh state',()=>{
  const f=fixture();f.tableau.pushBranchingPoint(new BranchingPoint(f.tableau));
  const temporary=f.tableau.createNewTreeNode(PERMANENT,f.parent2);f.em.addConceptAssertion(A,temporary,PERMANENT,false);
  f.strategy.computeBlocking(false);f.tableau.backtrackTo(0);assert.equal(temporary.blockingObject,null);
  const pooled=f.tableau.createNewTreeNode(PERMANENT,f.parent2);assert.equal(pooled,temporary);assert.equal(f.strategy.validated.getBlockingObject(pooled).getFullAtomicConceptsLabel().contains(A),false);
});
test('OPTIMAL with nominals selects validated blocking and disables signatures',()=>{
  const strategy=createBlockingStrategy({blockingSignatureCacheType:'CACHED'},true,true);
  assert(strategy instanceof AnywhereValidatedBlocking);assert.equal(strategy.useSimpleCore,true);assert.equal(strategy.blockingSignatureCache,null);
});
test('union dependencies expose live constituents and freeze their current union through the factory',()=>{
  const factory=new DependencySetFactory(),union=new UnionDependencySet(2);
  union.dependencySets[0]=factory.addBranchingPoint(PERMANENT,1);union.dependencySets[1]=factory.addBranchingPoint(PERMANENT,4);
  const frozen=factory.getPermanent(union);assert.deepEqual(frozen.levels,[1,4]);assert.equal(union.maximum(),4);
  union.clearConstituents();assert.equal(union.isEmpty(),true);union.addConstituent(factory.addBranchingPoint(PERMANENT,3));
  assert.deepEqual(factory.getPermanent(union).levels,[3]);assert.deepEqual(frozen.levels,[1,4]);
});
