import test from 'node:test';
import assert from 'node:assert/strict';
import {ValidatedSingleDirectBlockingChecker, ValidatedPairwiseDirectBlockingChecker} from '../../lib/blocking/ValidatedDirectBlockingChecker.mjs';
import {BlockingStrategy, PairWiseDirectBlockingChecker} from '../../lib/tableau/BlockingStrategy.mjs';
import {CreationOrderStrategy} from '../../lib/tableau/ExpansionStrategy.mjs';
import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {Node} from '../../lib/tableau/Node.mjs';
import type {ExistentialRestriction} from '../../lib/tableau/Node.mjs';
import {PERMANENT} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';

const A=P.internAtomicConcept('urn:validated:A'),B=P.internAtomicConcept('urn:validated:B'),R=P.internAtomicRole('urn:validated:r');
class CheckerEvents extends BlockingStrategy {
  readonly validated: ValidatedSingleDirectBlockingChecker;
  readonly changes: {kind:string;core:boolean}[]=[];
  constructor(checker: ValidatedSingleDirectBlockingChecker){super(checker);this.validated=checker;}
  override computeBlocking():void {throw new Error('This fixture exercises checker events, not a validated strategy');}
  override nodeInitialized(node:Node):void {this.validated.nodeInitialized(node);}
  override nodeDestroyed(node:Node):void {this.validated.nodeDestroyed(node);}
  override assertionAddedConcept(concept:P.LiteralConcept|ExistentialRestriction,node:Node,core=true):void {
    this.changes.push({kind:'add',core});this.validated.assertionAddedConcept(concept,node,core);
  }
  override assertionRemovedConcept(concept:P.LiteralConcept|ExistentialRestriction,node:Node,core=true):void {
    this.changes.push({kind:'remove',core});this.validated.assertionRemovedConcept(concept,node,core);
  }
  override assertionCoreSet(concept:P.Predicate,node:Node,target?:Node):void {
    this.changes.push({kind:'promote',core:true});
    if(concept instanceof P.AtomicRole&&target){this.validated.setHasChangedSinceValidation(node,true);this.validated.setHasChangedSinceValidation(target,true);}
    else if(concept instanceof P.AtomicConcept||concept instanceof P.AtomicNegationConcept||concept instanceof P.AtLeastConcept||concept instanceof P.AtLeastDataRange)this.validated.assertionAddedConcept(concept,node,true);
  }
  override assertionAddedRole(_role:P.AtomicRole,from:Node,to:Node,core=true):void {
    this.changes.push({kind:'role',core});this.validated.setHasChangedSinceValidation(from,true);this.validated.setHasChangedSinceValidation(to,true);
  }
}
function fixture(pairwise=false,inverses=false){
  const checker=pairwise?new ValidatedPairwiseDirectBlockingChecker(inverses):new ValidatedSingleDirectBlockingChecker(inverses);
  const events=new CheckerEvents(checker),tableau=new Tableau({permanentDLOntology:new DLOntology({}),existentialExpansionStrategy:new CreationOrderStrategy(events)});
  const root=tableau.createNewNamedNode(PERMANENT),parent=tableau.createNewTreeNode(PERMANENT,root);
  return {checker,events,tableau,root,parent,em:tableau.extensionManager,child:()=>tableau.createNewTreeNode(PERMANENT,parent)};
}
test('actual tableau events preserve non-core flags and promote a core label without duplicate assertions',()=>{
  const {checker,events,em,child}=fixture(),left=child(),right=child();
  em.addConceptAssertion(A,left,PERMANENT,true);em.addConceptAssertion(A,right,PERMANENT,true);
  checker.clearBlockingInfoChanged(right);checker.setHasChangedSinceValidation(right,false);
  em.addConceptAssertion(B,right,PERMANENT,false);
  assert.equal(events.changes.at(-1)?.core,false);
  assert.equal(checker.hasBlockingInfoChanged(right),false);assert.equal(checker.hasChangedSinceValidation(right),true);
  assert.equal(checker.isBlockedBy(left,right),true);
  assert.deepEqual(new Set(checker.getBlockingObject(right).getFullAtomicConceptsLabel().elements),new Set([A,B]));
  em.addConceptAssertion(B,right,PERMANENT,true);
  assert.equal(events.changes.at(-1)?.kind,'promote');assert.equal(right.numberOfPositiveAtomicConcepts,2);
  assert.equal(checker.hasBlockingInfoChanged(right),true);assert.equal(checker.isBlockedBy(left,right),false);
});
test('non-atomic assertions dirty validation without changing the atomic core label',()=>{
  const {checker,em,child}=fixture(),node=child();em.addConceptAssertion(A,node,PERMANENT,true);
  const label=checker.getAtomicConceptsLabel(node);checker.clearBlockingInfoChanged(node);checker.setHasChangedSinceValidation(node,false);
  em.addConceptAssertion(B.getNegation(),node,PERMANENT,false);
  assert.equal(checker.getAtomicConceptsLabel(node),label);assert.equal(checker.hasBlockingInfoChanged(node),false);assert.equal(checker.hasChangedSinceValidation(node),true);
});
test('role labels refresh without accumulating references while validation is dirty',()=>{
  const {checker,events,em,parent,child}=fixture(),node=child();
  const object=checker.getBlockingObject(node);object.getFullFromParentLabel();
  em.addRoleAssertion(R,parent,node,PERMANENT,false);assert.equal(events.changes.at(-1)?.core,false);
  for(let i=0;i<10;i++)assert.deepEqual(object.getFullFromParentLabel().elements,[R]);
  assert.equal(checker.atomicRolesSetFactory.sizeInMemory(),1);
  checker.setHasChangedSinceValidation(node,false);const cached=object.getFullFromParentLabel();
  assert.equal(object.getFullFromParentLabel(),cached);assert.equal(cached.referenceCount,1);
});
test('actual rollback removes core/non-core labels and releases destroyed node state before pooling',()=>{
  const {checker,events,em,tableau,parent,child}=fixture(),node=child();
  em.addConceptAssertion(A,node,PERMANENT,true);checker.getAtomicConceptsLabel(node);
  tableau.pushBranchingPoint(new BranchingPoint(tableau));
  em.addConceptAssertion(B,node,PERMANENT,false);checker.getBlockingObject(node).getFullAtomicConceptsLabel();
  const temporary=tableau.createNewTreeNode(PERMANENT,parent);em.addConceptAssertion(B,temporary,PERMANENT,true);
  checker.getAtomicConceptsLabel(temporary);tableau.backtrackTo(0);
  assert(events.changes.some(event=>event.kind==='remove'&&!event.core));
  assert.deepEqual(checker.getBlockingObject(node).getFullAtomicConceptsLabel().elements,[A]);
  assert.equal(temporary.blockingObject,null);
  const pooled=tableau.createNewTreeNode(PERMANENT,parent);
  assert.equal(pooled,temporary);assert.equal(checker.getAtomicConceptsLabel(pooled).isEmpty(),true);
  assert.equal(checker.hasChangedSinceValidation(pooled),true);
});
test('validated pairwise compares parent core labels and leaves edge validation to the validator',()=>{
  const {checker,em,tableau,parent,child}=fixture(true),left=child(),otherParent=tableau.createNewTreeNode(PERMANENT,parent),right=tableau.createNewTreeNode(PERMANENT,otherParent);
  em.addConceptAssertion(A,left,PERMANENT,true);em.addConceptAssertion(A,right,PERMANENT,true);
  em.addConceptAssertion(B,parent,PERMANENT,true);assert.equal(checker.isBlockedBy(left,right),false);
  em.addConceptAssertion(B,otherParent,PERMANENT,true);em.addRoleAssertion(R,parent,left,PERMANENT,false);
  assert.equal(checker.isBlockedBy(left,right),true);
  const exact=new PairWiseDirectBlockingChecker();exact.initialize(tableau);assert.equal(exact.isBlockedBy(left,right),false);
  em.addRoleAssertion(R,otherParent,right,PERMANENT,false);
  em.addConceptAssertion(A,parent,PERMANENT,false);em.addConceptAssertion(A,otherParent,PERMANENT,true);
  const first=checker.getBlockingSignatureFor(left),second=checker.getBlockingSignatureFor(right);
  assert.equal(first.equals(second),false);assert.equal(first.blocksNode(right,checker),false);
});
test('inverse-role eligibility excludes children of named roots and signatures retain full-context identity',()=>{
  const {checker,em,tableau,root,child}=fixture(false,true),left=child(),right=child();
  assert.equal(checker.canBeBlocked(tableau.createNewTreeNode(PERMANENT,root)),false);assert.equal(checker.canBeBlocked(left),true);
  em.addConceptAssertion(A,left,PERMANENT,true);em.addConceptAssertion(A,right,PERMANENT,true);em.addConceptAssertion(B,right,PERMANENT,false);
  const first=checker.getBlockingSignatureFor(left),second=checker.getBlockingSignatureFor(right);
  assert.equal(first.blocksNode(right,checker),true);assert.equal(first.equals(second),false);
  const saved=checker.getBlockingObject(left).getFullAtomicConceptsLabel();checker.clear();
  assert.equal(saved.permanent,true);assert.equal(saved.referenceCount,0);assert.equal(left.blockingObject,null);
});
test('validated inverse-role checkers admit graph-parent tree nodes but exclude NI-parent tree nodes',()=>{
 for(const pairwise of [false,true]){
  const {checker,tableau,root,em}=fixture(pairwise,true),nominal=tableau.createNewNINode(PERMANENT),graph=tableau.createNewGraphNode(root,PERMANENT);
  const left=tableau.createNewTreeNode(PERMANENT,graph),right=tableau.createNewTreeNode(PERMANENT,graph),nominalChild=tableau.createNewTreeNode(PERMANENT,nominal);
  em.addConceptAssertion(A,left,PERMANENT,true);em.addConceptAssertion(A,right,PERMANENT,true);
  assert.equal(checker.canBeBlocker(left),true);assert.equal(checker.canBeBlocked(right),true);assert.equal(checker.isBlockedBy(left,right),true);
  assert.equal(checker.canBeBlocker(nominalChild),false);assert.equal(checker.canBeBlocked(nominalChild),false);
  assert.equal(checker.canBeBlocked(graph),false);
 }
});
