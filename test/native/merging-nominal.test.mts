import test from 'node:test';
import assert from 'node:assert/strict';
import {MergingManager, isDescendantOfAtMostThreeLevels} from '../../lib/tableau/MergingManager.mjs';
import type {MergingTableau} from '../../lib/tableau/MergingManager.mjs';
import {NominalIntroductionManager, NominalIntroductionBranchingPoint} from '../../lib/tableau/NominalIntroductionManager.mjs';
import type {NominalIntroductionTableau} from '../../lib/tableau/NominalIntroductionManager.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import type {NodeType} from '../../lib/tableau/Node.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import type {DependencySet} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const a=P.internAtomicConcept('urn:mn:A'),b=P.internAtomicConcept('urn:mn:B'),r=P.internAtomicRole('urn:mn:r');
function fixture() {
  let em:ExtensionManager,merging:MergingManager,nominal:NominalIntroductionManager,nextId=1,interrupts=0;
  const points:BranchingPoint[]=[],createdDependencies:DependencySet[]=[],pruned:Node[]=[];
  const tableau:NominalIntroductionTableau & MergingTableau & ExtensionManagerOwner={
    get extensionManager(){return em;},get mergingManager(){return merging;},get nominalIntroduction(){return nominal;},
    needsThingExtension:false,needsRDFSLiteralExtension:false,dependencySetFactory:new DependencySetFactory(),currentBranchingPoint:-1,
    lastTableauNode:null,lastMergedOrPrunedNode:null,firstGroundDisjunction:null,firstUnprocessedGroundDisjunction:null,
    getCurrentBranchingPoint:()=>points[tableau.currentBranchingPoint],
    pushBranchingPoint:(point)=>{points[point.level]=point;tableau.currentBranchingPoint=point.level;nominal.branchingPointPushed();em.branchingPointPushed();},
    addCanonicalNodeDependencySet:(node,dependency)=>node.addCanonicalNodeDependencySet(dependency),
    createNewNINode:(dependency)=>{createdDependencies.push(dependency);return createNode(NODE_TYPE.NI_NODE);},
    checkInterrupt:()=>{interrupts++;},
    pruneNode:(node)=>{node.pruned=true;node.previousMergedOrPrunedNode=tableau.lastMergedOrPrunedNode;tableau.lastMergedOrPrunedNode=node;pruned.push(node);},
    mergeNode:(node,target,dependency)=>{node.mergedInto=target;node.mergedIntoDependencySet=dependency;node.previousMergedOrPrunedNode=tableau.lastMergedOrPrunedNode;tableau.lastMergedOrPrunedNode=node;},
    tupleAdded:(table,tuple,dependency,isCore)=>{const node=tuple[1];assert(node);if(tuple[0] instanceof P.AtomicConcept)node.numberOfPositiveAtomicConcepts++;if(tuple[0] instanceof P.AtomicNegationConcept)node.numberOfNegatedAtomicConcepts++;em.detectClash(table,tuple,dependency,isCore);}
  };
  function createNode(type:NodeType,parent:Node|null=null):Node {
    const node=new Node(nextId++,type,parent),previous=tableau.lastTableauNode;
    if(previous)previous.nextTableauNode=node;node.previousTableauNode=previous;tableau.lastTableauNode=node;return node;
  }
  em=new ExtensionManager(tableau);merging=new MergingManager(tableau);nominal=new NominalIntroductionManager(tableau);
  const checkpoint=(level:number)=>{tableau.currentBranchingPoint=level-1;tableau.pushBranchingPoint(new BranchingPoint(tableau));};
  const dummy=(level:number)=>{tableau.currentBranchingPoint=level-1;points[level]=new BranchingPoint(tableau);tableau.currentBranchingPoint=level;};
  const situation=()=>{const root=createNode(NODE_TYPE.NAMED_NODE),outside=createNode(NODE_TYPE.NAMED_NODE);return {root,target:createNode(NODE_TYPE.TREE_NODE,outside),other:createNode(NODE_TYPE.TREE_NODE,root)};};
  return {tableau,em,merging,nominal,points,createdDependencies,pruned,createNode,checkpoint,dummy,situation,interruptCount:()=>interrupts};
}
test('merging ignores identical or inactive nodes without redirecting them',()=>{
  const {merging,createNode}=fixture(),left=createNode(NODE_TYPE.NAMED_NODE),right=createNode(NODE_TYPE.TREE_NODE);
  assert.equal(merging.mergeNodes(left,left,PERMANENT),false);right.pruned=true;assert.equal(merging.mergeNodes(left,right,PERMANENT),false);assert.equal(left.mergedInto,null);merging.clear();
});
test('merging preserves source core flags, unions copied derivations, prunes descendants and exposes inequality clashes',()=>{
  const {merging,em,createNode,pruned}=fixture(),into=createNode(NODE_TYPE.NAMED_NODE),from=createNode(NODE_TYPE.TREE_NODE),child=createNode(NODE_TYPE.TREE_NODE,from),grandchild=createNode(NODE_TYPE.TREE_NODE,child),external=createNode(NODE_TYPE.NAMED_NODE);
  em.addConceptAssertion(a,from,getDependencySet([2]),false);em.addRoleAssertion(r,from,from,getDependencySet([3]),false);em.addRoleAssertion(r,external,from,getDependencySet([4]),false);em.addTuple([P.INEQUALITY,from,into],getDependencySet([5]),false);
  assert.equal(merging.mergeNodes(from,into,getDependencySet([7])),true);assert.equal(from.getCanonicalNode(),into);assert.deepEqual(pruned,[child,grandchild]);assert.equal(external.pruned,false);
  assert.deepEqual(em.getConceptAssertionDependencySet(a,into)?.levels,[2,7]);assert.deepEqual(em.getRoleAssertionDependencySet(r,into,into)?.levels,[3,7]);assert.deepEqual(em.getRoleAssertionDependencySet(r,external,into)?.levels,[4,7]);
  assert.equal(em.binaryTable.isCore([a,into]),false);assert.equal(em.ternaryTable.isCore([r,into,into]),false);assert.deepEqual(em.getClashDependencySet()?.levels,[5,7]);
});
test('equal-precedence sibling merging retains the richer positive concept label',()=>{
  const {merging,em,createNode}=fixture(),parent=createNode(NODE_TYPE.NAMED_NODE),rich=createNode(NODE_TYPE.TREE_NODE,parent),other=createNode(NODE_TYPE.TREE_NODE,parent);
  em.addConceptAssertion(a,rich,PERMANENT);em.addConceptAssertion(b,rich,PERMANENT);em.addConceptAssertion(a,other,PERMANENT);
  merging.mergeNodes(rich,other,getDependencySet([1]));assert.equal(other.mergedInto,rich);assert.equal(rich.mergedInto,null);
});
test('merge ancestry follows the HermiT three-hop boundary including the null anchor',()=>{
  const {createNode}=fixture(),root=createNode(NODE_TYPE.NAMED_NODE),one=createNode(NODE_TYPE.TREE_NODE,root),two=createNode(NODE_TYPE.TREE_NODE,one),three=createNode(NODE_TYPE.TREE_NODE,two),four=createNode(NODE_TYPE.TREE_NODE,three);
  assert.equal(isDescendantOfAtMostThreeLevels(one,root),true);assert.equal(isDescendantOfAtMostThreeLevels(three,root),true);assert.equal(isDescendantOfAtMostThreeLevels(four,root),false);assert.equal(isDescendantOfAtMostThreeLevels(null,root),false);assert.equal(isDescendantOfAtMostThreeLevels(root,null),true);
});
test('unrelated tree clusters reject unsupported equal-precedence merges',()=>{
  const {merging,createNode}=fixture(),root0=createNode(NODE_TYPE.NAMED_NODE),root1=createNode(NODE_TYPE.NAMED_NODE),left=createNode(NODE_TYPE.TREE_NODE,root0),right=createNode(NODE_TYPE.TREE_NODE,root1);
  assert.throws(()=>merging.mergeNodes(left,right,PERMANENT),/unsupported merge/);assert.equal(left.mergedInto,null);assert.equal(right.mergedInto,null);
});
test('nominal introduction forgets annotations for root merges and rejects inactive endpoints',()=>{
  const {nominal,createNode}=fixture(),root=createNode(NODE_TYPE.NAMED_NODE),tree=createNode(NODE_TYPE.TREE_NODE,root),ae=new P.AnnotatedEquality(2,r,a);
  assert.equal(nominal.canForgetAnnotation(ae,root,tree,root),true);assert.equal(nominal.addAnnotatedEquality(ae,tree,root,root,PERMANENT),true);assert.equal(tree.getCanonicalNode(),root);assert.equal(nominal.newRootNodes.size,0);
  tree.pruned=true;assert.equal(nominal.addAnnotatedEquality(ae,tree,root,root,PERMANENT),false);
});
test('cardinality-one annotated equality traverses the real extension, NI and merging chain without branching',()=>{
  const {em,nominal,points,situation}=fixture(),{root,target,other}=situation(),ae=new P.AnnotatedEquality(1,r,a);
  assert.equal(em.addTuple([ae,target,other,root],getDependencySet([5])),true);assert.equal(points.length,0);assert.equal(nominal.newRootNodes.size,1);
  const canonical=target.getCanonicalNode();assert.equal(canonical.nodeType,NODE_TYPE.NI_NODE);assert.equal(other.getCanonicalNode(),canonical);assert.deepEqual(target.mergedIntoDependencySet?.levels,[5]);
});
test('queued annotated equality branches only on processing and the final NI choice removes its own dependency',()=>{
  const {tableau,em,nominal,points,createdDependencies,situation,interruptCount}=fixture(),{root,target,other}=situation(),ae=new P.AnnotatedEquality(2,r,a);
  em.addTuple([ae,target,other,root],getDependencySet([6]));assert.equal(points.length,0);assert.equal(nominal.annotatedEqualities.length,1);assert.equal(nominal.processAnnotatedEqualities(),true);assert.equal(interruptCount(),1);
  const point=points[0];assert(point instanceof NominalIntroductionBranchingPoint);assert.deepEqual(createdDependencies[0]?.levels,[0,6]);
  target.mergedInto=null;target.mergedIntoDependencySet=null;other.mergedInto=null;other.mergedIntoDependencySet=null;nominal.backtrack();
  point.startNextChoice(tableau,getDependencySet([0,6]));assert.deepEqual(createdDependencies[1]?.levels,[6]);assert.deepEqual(target.getCanonicalNodeDependencySet().levels,[6]);assert.equal(target.getCanonicalNode(),other.getCanonicalNode());
});
test('NI cache reuse carries a merged nominal root dependency into both successor merges',()=>{
  const {nominal,merging,createNode,situation}=fixture(),{root,target,other}=situation(),ae=new P.AnnotatedEquality(1,r,a),cached=nominal.getNIRootFor(PERMANENT,root,ae,1),named=createNode(NODE_TYPE.NAMED_NODE);
  assert.equal(nominal.getNIRootFor(PERMANENT,root,ae,1),cached);merging.mergeNodes(cached,named,getDependencySet([8]));nominal.applyNIRule(ae,target,other,root,getDependencySet([2]));
  assert.equal(target.getCanonicalNode(),named);assert.equal(other.getCanonicalNode(),named);assert.deepEqual(target.mergedIntoDependencySet?.levels,[2,8]);assert.deepEqual(other.mergedIntoDependencySet?.levels,[2,8]);
});
test('NI absolute checkpoints restore queue cursors and exact root keep-sets after skipped levels',()=>{
  const {tableau,nominal,checkpoint,dummy,situation}=fixture(),{root,target,other}=situation(),ae=new P.AnnotatedEquality(3,r,a);
  nominal.addAnnotatedEquality(ae,target,other,root,PERMANENT);const retained=nominal.getNIRootFor(PERMANENT,root,ae,1);checkpoint(1);
  nominal.addAnnotatedEquality(ae,target,other,root,PERMANENT);nominal.getNIRootFor(PERMANENT,root,ae,2);checkpoint(4);nominal.getNIRootFor(PERMANENT,root,ae,3);
  tableau.currentBranchingPoint=1;nominal.backtrack();assert.equal(nominal.annotatedEqualities.length,1);assert.equal(nominal.firstUnprocessedAnnotatedEquality,0);assert.deepEqual([...nominal.newRootNodes.values()],[retained]);
  dummy(0);nominal.backtrack();assert.equal(nominal.annotatedEqualities.length,1);nominal.clear();assert.equal(nominal.newRootNodes.size,0);assert.equal(nominal.annotatedEqualities.length,0);
});


test('NI checkpoints and rollback never enumerate the retained root map',()=>{
  const {tableau,nominal,checkpoint,createNode}=fixture(),retained=createNode(NODE_TYPE.NI_NODE);
  for(let i=0;i<20000;i++)nominal.newRootNodes.set(`old:${i}`,retained);
  nominal.newRootNodes.keys=()=>{throw new Error('NI root enumeration');};
  for(let level=1;level<=200;level++){
    checkpoint(level);
    nominal.newRootNodes.set(`branch:${level}`,createNode(NODE_TYPE.NI_NODE));
    const snapshot=nominal.indicesByBranchingPoint[level];assert(snapshot);
    assert.equal(Object.values(snapshot).every(value=>typeof value==='number'),true);
  }
  tableau.currentBranchingPoint=1;nominal.backtrack();
  assert.equal(nominal.newRootNodes.size,20000);
  assert.equal(nominal.newRootNodes.get('old:19999'),retained);
  checkpoint(2);const replacement=createNode(NODE_TYPE.NI_NODE);
  nominal.newRootNodes.set('branch:2',replacement);nominal.backtrack();
  assert.equal(nominal.newRootNodes.has('branch:2'),false);
});
test('NI root map restores replacements and deletions across nested branch checkpoints',()=>{
  const {tableau,nominal,checkpoint,createNode}=fixture(),old=createNode(NODE_TYPE.NI_NODE),other=createNode(NODE_TYPE.NI_NODE);
  nominal.newRootNodes.set('root',old);checkpoint(1);
  nominal.newRootNodes.set('root',other);nominal.newRootNodes.set('added',other);checkpoint(4);
  nominal.newRootNodes.delete('root');nominal.newRootNodes.clear();
  nominal.backtrack();assert.equal(nominal.newRootNodes.get('root'),other);assert.equal(nominal.newRootNodes.get('added'),other);
  tableau.currentBranchingPoint=1;nominal.backtrack();
  assert.equal(nominal.newRootNodes.get('root'),old);assert.equal(nominal.newRootNodes.has('added'),false);
  nominal.backtrack();assert.equal(nominal.newRootNodes.get('root'),old);
});
test('NI clear resets checkpoint storage and root slots before a fresh reasoning task',()=>{
  const {nominal,checkpoint,situation,createdDependencies}=fixture(),{root}=situation(),ae=new P.AnnotatedEquality(2,r,a);
  const before=nominal.getNIRootFor(PERMANENT,root,ae,1);checkpoint(1);
  nominal.getNIRootFor(PERMANENT,root,ae,2);nominal.clear();
  assert.equal(nominal.indicesByBranchingPoint.length,0);assert.equal(nominal.newRootNodes.size,0);
  checkpoint(1);const after=nominal.getNIRootFor(getDependencySet([7]),root,ae,1);
  assert.notEqual(after,before);assert.equal(nominal.getNIRootFor(PERMANENT,root,ae,1),after);
  assert.deepEqual(createdDependencies.at(-1)?.levels,[7]);nominal.backtrack();
  assert.equal(nominal.getExistingNIRoot(root,ae,1),null);
});
