import test from 'node:test';
import assert from 'node:assert/strict';
import {CreationOrderStrategy, IndividualReuseStrategy, SAT} from '../../lib/tableau/ExpansionStrategy.mjs';
import type {ExpansionTableau} from '../../lib/tableau/ExpansionStrategy.mjs';
import {AnywhereBlocking, SingleDirectBlockingChecker} from '../../lib/tableau/BlockingStrategy.mjs';
import {ExistentialExpansionManager} from '../../lib/tableau/ExistentialExpansionManager.mjs';
import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import type {NodeType} from '../../lib/tableau/Node.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import type {DependencySet} from '../../lib/tableau/DependencySet.mjs';
import {isInternalIRI} from '../../lib/model/DLOntology.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const a=P.internAtomicConcept('urn:es:A'),b=P.internAtomicConcept('urn:es:B'),r=P.internAtomicRole('urn:es:r'),s=P.internAtomicRole('urn:es:s');
function fixture(mode:'creation'|'deterministic'|'branching'='creation') {
  let first:Node|null=null,last:Node|null=null,id=1,em:ExtensionManager,manager:ExistentialExpansionManager,interrupts=0;
  const points:BranchingPoint[]=[],created:{node:Node;dependency:DependencySet}[]=[],processedAtPush:number[]=[];
  const blocking=new AnywhereBlocking(new SingleDirectBlockingChecker());
  const strategy=mode==='creation'?new CreationOrderStrategy(blocking):new IndividualReuseStrategy(blocking,mode==='deterministic');
  const tableau:ExpansionTableau & ExtensionManagerOwner={
    get firstTableauNode(){return first;},get extensionManager(){return em;},get existentialExpansionManager(){return manager;},
    get lastTableauNode(){return last;},lastMergedOrPrunedNode:null,firstGroundDisjunction:null,firstUnprocessedGroundDisjunction:null,currentBranchingPoint:-1,
    needsThingExtension:false,needsRDFSLiteralExtension:false,mergingManager:{mergeNodes:()=>false},nominalIntroduction:null,dependencySetFactory:new DependencySetFactory(),
    getCurrentBranchingPoint:()=>points[tableau.currentBranchingPoint],getCurrentBranchingPointLevel:()=>tableau.currentBranchingPoint,getAdditionalHyperresolutionManager:()=>null,
    pushBranchingPoint:(point)=>{points[point.level]=point;tableau.currentBranchingPoint=point.level;processedAtPush.push(manager.expandedExistentials.length);em.branchingPointPushed();manager.branchingPointPushed();strategy.branchingPointPushed();},
    addCanonicalNodeDependencySet:(node,dependency)=>node.addCanonicalNodeDependencySet(dependency),isInternalIRI,checkInterrupt:()=>{interrupts++;},
    createNewTreeNode:(dependency,parent)=>create(NODE_TYPE.TREE_NODE,parent,dependency),createNewConcreteNode:(dependency,parent)=>create(NODE_TYPE.CONCRETE_NODE,parent,dependency),createNewNINode:(dependency)=>create(NODE_TYPE.NI_NODE,null,dependency),
    tupleAdded:(_table,tuple)=>{const predicate=tuple[0],target=tuple[1];assert(target);if(predicate instanceof P.AtLeastConcept||predicate instanceof P.AtLeastDataRange)target.addToUnprocessedExistentials(predicate);},
    tupleRemoved:(_table,tuple)=>{const predicate=tuple[0],target=tuple[1];assert(target);if(predicate instanceof P.AtLeastConcept||predicate instanceof P.AtLeastDataRange)target.removeFromUnprocessedExistentials(predicate);}
  };
  function node(type:NodeType,parent:Node|null=null,concepts:readonly P.LiteralConcept[]=[]):Node {const result=new Node(id++,type,parent);if(last)last.nextTableauNode=result;else first=result;result.previousTableauNode=last;last=result;for(const concept of concepts)em.addConceptAssertion(concept,result,PERMANENT);return result;}
  function create(type:NodeType,parent:Node|null,dependency:DependencySet):Node {const result=node(type,parent);created.push({node:result,dependency});return result;}
  em=new ExtensionManager(tableau);manager=new ExistentialExpansionManager(tableau);strategy.initialize(tableau);
  return {tableau,strategy,manager,em,node,created,points,processedAtPush,interruptCount:()=>interrupts};
}
test('satisfaction distinguishes temporary foreign successors from permanent children and ignores blocked foreign targets',()=>{
  const {strategy,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),foreignParent=node(NODE_TYPE.NAMED_NODE),foreign=node(NODE_TYPE.TREE_NODE,foreignParent,[a]),restriction=P.internAtLeastConcept(1,r,a);
  em.addRoleAssertion(r,root,foreign,PERMANENT);assert.equal(strategy.isSatisfied(restriction,root),SAT.CURRENTLY_SATISFIED);foreign.setBlocked(Node.SIGNATURE_CACHE_BLOCKER,true);assert.equal(strategy.isSatisfied(restriction,root),SAT.NOT_SATISFIED);
  const child=node(NODE_TYPE.TREE_NODE,root,[a]);child.setBlocked(Node.SIGNATURE_CACHE_BLOCKER,true);em.addRoleAssertion(r,root,child,PERMANENT);assert.equal(strategy.isSatisfied(restriction,root),SAT.PERMANENTLY_SATISFIED);assert.equal(strategy.isSatisfied(P.internAtLeastConcept(0,r,a),root),SAT.PERMANENTLY_SATISFIED);
});
test('inverse role and data satisfaction require the actual target labels and pairwise inequality evidence',()=>{
  const {strategy,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),left=node(NODE_TYPE.NAMED_NODE,null,[a]),right=node(NODE_TYPE.NAMED_NODE,null,[a]),restriction=P.internAtLeastConcept(2,r.getInverse(),a);
  em.addRoleAssertion(r,left,root,PERMANENT);em.addRoleAssertion(r,right,root,PERMANENT);assert.equal(strategy.isSatisfied(restriction,root),SAT.NOT_SATISFIED);em.addAssertion(P.INEQUALITY,right,left,PERMANENT);assert.equal(strategy.isSatisfied(restriction,root),SAT.PERMANENTLY_SATISFIED);
  const data=node(NODE_TYPE.CONCRETE_NODE,root),range=P.internInternalDatatype('http://www.w3.org/2001/XMLSchema#integer'),dataRestriction=P.internAtLeastDataRange(1,s,range);em.addRoleAssertion(s,root,data,PERMANENT);assert.equal(strategy.isSatisfied(dataRestriction,root),SAT.NOT_SATISFIED);em.addDataRangeAssertion(range,data,PERMANENT);assert.equal(strategy.isSatisfied(dataRestriction,root),SAT.PERMANENTLY_SATISFIED);
});
test('creation sweeps expand all restrictions on the selected node and mark them processed',()=>{
  const {strategy,em,node,created,manager,interruptCount}=fixture(),root=node(NODE_TYPE.NAMED_NODE),object=P.internAtLeastConcept(1,r,a),data=P.internAtLeastDataRange(1,s,P.RDFS_LITERAL);
  em.addConceptAssertion(object,root,getDependencySet([2]));em.addConceptAssertion(data,root,getDependencySet([3]));assert.equal(strategy.expandExistentials(false),true);assert.deepEqual(created.map(entry=>entry.node.nodeType),[NODE_TYPE.CONCRETE_NODE,NODE_TYPE.TREE_NODE]);assert.equal(root.hasUnprocessedExistentials(),false);assert.equal(manager.expandedExistentials.length,2);assert(interruptCount()>0);
});
test('currently satisfied restrictions remain pending while blocked or inactive source nodes are skipped',()=>{
  const {strategy,em,node,created}=fixture(),root=node(NODE_TYPE.NAMED_NODE),outside=node(NODE_TYPE.NAMED_NODE),foreign=node(NODE_TYPE.TREE_NODE,outside,[a]),restriction=P.internAtLeastConcept(1,r,a);
  em.addRoleAssertion(r,root,foreign,PERMANENT);em.addConceptAssertion(restriction,root,PERMANENT);const blocker=node(NODE_TYPE.TREE_NODE,root,[b]),blocked=node(NODE_TYPE.TREE_NODE,root,[b]),pruned=node(NODE_TYPE.TREE_NODE,root);
  em.addConceptAssertion(P.internAtLeastConcept(1,s,a),blocked,PERMANENT);em.addConceptAssertion(restriction,pruned,PERMANENT);pruned.pruned=true;
  assert.equal(strategy.expandExistentials(false),false);assert.equal(root.unprocessedExistentials.has(restriction),true);assert.equal(blocked.blocker,blocker);assert.equal(blocked.hasUnprocessedExistentials(),true);assert.equal(pruned.hasUnprocessedExistentials(),true);assert.equal(created.length,0);
});
test('deterministic parent reuse adds the existing parent edge without creating a nominal or a branch',()=>{
  const {strategy,em,node,created,points}=fixture('deterministic');assert(strategy instanceof IndividualReuseStrategy);const parent=node(NODE_TYPE.NAMED_NODE,null,[a]),child=node(NODE_TYPE.TREE_NODE,parent),restriction=P.internAtLeastConcept(1,r,a);em.addConceptAssertion(restriction,child,getDependencySet([2]));
  strategy.expandExistential(restriction,child);assert.equal(child.hasUnprocessedExistentials(),false);assert.equal(created.length,0);assert.equal(points.length,0);assert.deepEqual(em.getRoleAssertionDependencySet(r,child,parent)?.levels,[2]);
});
test('parent reuse snapshots processed state before branching and restores a fresh tree alternative without that branch dependency',()=>{
  const {tableau,strategy,em,node,created,points,processedAtPush,manager}=fixture('branching');assert(strategy instanceof IndividualReuseStrategy);const parent=node(NODE_TYPE.NAMED_NODE,null,[a]),child=node(NODE_TYPE.TREE_NODE,parent),restriction=P.internAtLeastConcept(1,r,a);em.addConceptAssertion(restriction,child,getDependencySet([2]));strategy.expandExistential(restriction,child);
  assert.deepEqual(processedAtPush,[1]);assert.deepEqual(em.getRoleAssertionDependencySet(r,child,parent)?.levels,[0,2]);const point=points[0];assert(point);em.backtrack();manager.backtrack();strategy.backtrack();point.startNextChoice(tableau,getDependencySet([0,2]));
  assert.equal(created.length,1);assert.equal(created[0]?.node.parent,child);assert.deepEqual(created[0]?.dependency.levels,[2]);assert.equal(child.hasUnprocessedExistentials(),false);
});
test('deterministic model reuse shares one nominal root and follows its canonical merge dependency',()=>{
  const {strategy,em,node,created}=fixture('deterministic');assert(strategy instanceof IndividualReuseStrategy);const first=node(NODE_TYPE.NAMED_NODE),second=node(NODE_TYPE.NAMED_NODE),canonical=node(NODE_TYPE.NAMED_NODE,null,[a]),restriction=P.internAtLeastConcept(1,r,a);em.addConceptAssertion(restriction,first,getDependencySet([1]));em.addConceptAssertion(restriction,second,getDependencySet([3]));strategy.expandExistential(restriction,first);
  const shared=strategy.reusedNodes.get(a)?.node;assert(shared);shared.mergedInto=canonical;shared.mergedIntoDependencySet=getDependencySet([8]);strategy.expandExistential(restriction,second);assert.equal(created.length,1);assert.equal(created[0]?.node.nodeType,NODE_TYPE.NI_NODE);assert.deepEqual(em.getRoleAssertionDependencySet(r,second,canonical)?.levels,[3,8]);
});
test('a failed model reuse forbids later reuse, creates a tree alternative and survives the model-to-run lifecycle',()=>{
  const {tableau,strategy,em,node,created,points,manager}=fixture('branching');assert(strategy instanceof IndividualReuseStrategy);const root=node(NODE_TYPE.NAMED_NODE),later=node(NODE_TYPE.NAMED_NODE),restriction=P.internAtLeastConcept(1,r,a);em.addConceptAssertion(restriction,root,getDependencySet([4]));em.addConceptAssertion(restriction,later,getDependencySet([4]));strategy.expandExistential(restriction,root);
  const point=points[0];assert(point);em.backtrack();manager.backtrack();strategy.backtrack();assert.equal(strategy.reusedNodes.size,0);point.startNextChoice(tableau,getDependencySet([0,4]));assert(strategy.dontReuseConceptsThisRun.has(a));assert.equal(created[1]?.node.nodeType,NODE_TYPE.TREE_NODE);assert.deepEqual(created[1]?.dependency.levels,[4]);strategy.expandExistential(restriction,later);assert.equal(created[2]?.node.nodeType,NODE_TYPE.TREE_NODE);
  strategy.modelFound();strategy.clear();assert(strategy.dontReuseConceptsThisRun.has(a));assert(strategy.dontReuseConceptsEver.has(a));assert.equal(strategy.reusedNodes.size,0);
});
test('model reuse excludes internal concepts, negative fillers and higher cardinalities',()=>{
  const {strategy,em,node}=fixture('deterministic');assert(strategy instanceof IndividualReuseStrategy);const root=node(NODE_TYPE.NAMED_NODE);
  for(const restriction of [P.internAtLeastConcept(1,r,P.internAtomicConcept('internal:hidden')),P.internAtLeastConcept(1,r,a.getNegation()),P.internAtLeastConcept(2,r,a)]){em.addConceptAssertion(restriction,root,PERMANENT);assert.equal(strategy.expandWithModelReuse(restriction,root),false);}assert.equal(strategy.reusedNodes.size,0);
});
test('parent reuse requires the source restriction assertion before adding an unsupported edge',()=>{
  const {strategy,node,em}=fixture('deterministic');assert(strategy instanceof IndividualReuseStrategy);const parent=node(NODE_TYPE.NAMED_NODE,null,[a]),child=node(NODE_TYPE.TREE_NODE,parent);assert.throws(()=>strategy.tryParentReuse(P.internAtLeastConcept(1,r,a),child),/restriction.*assertion/i);assert.equal(em.ternaryTable.size,0);
});
