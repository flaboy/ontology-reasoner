import test from 'node:test';
import assert from 'node:assert/strict';
import {GroundDisjunction, GroundDisjunctionHeader, getHeader} from '../../lib/tableau/GroundDisjunction.mjs';
import type {GroundDisjunctionTableau} from '../../lib/tableau/GroundDisjunction.mjs';
import {BranchingPoint, DisjunctionBranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import type {BranchingPointTableau} from '../../lib/tableau/BranchingPoint.mjs';
import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import type {DependencySet} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {DescriptionGraph,ExistsDescriptionGraph} from '../../lib/model/DescriptionGraph.mjs';

const a=P.internAtomicConcept('urn:disj:A'),b=P.internAtomicConcept('urn:disj:B'),r=P.internAtomicRole('urn:disj:r');
function fixture() {
  const nominal:{nodes:readonly Node[];dependency:DependencySet}[]=[];
  const owner:ExtensionManagerOwner={needsThingExtension:false,needsRDFSLiteralExtension:false,getCurrentBranchingPoint:()=>({level:2}),
    mergingManager:{mergeNodes:()=>false},nominalIntroduction:{canForgetAnnotation:()=>true,
      addAnnotatedEquality:(_predicate,left,right,root,dependency)=>{nominal.push({nodes:[left,right,root],dependency});return true;}}};
  const extensionManager=new ExtensionManager(owner),dependencySetFactory=new DependencySetFactory();
  const tableau:BranchingPointTableau & {extensionManager:ExtensionManager}={extensionManager,dependencySetFactory,currentBranchingPoint:1,lastTableauNode:null,lastMergedOrPrunedNode:null,
    firstGroundDisjunction:null,firstUnprocessedGroundDisjunction:null,
    addCanonicalNodeDependencySet:(node,dependency)=>node.addCanonicalNodeDependencySet(dependency)};
  return {tableau,nominal};
}
function merged(id:number,canonical:Node,level:number) {
  const node=new Node(id,NODE_TYPE.TREE_NODE);node.mergedInto=canonical;node.mergedIntoDependencySet=getDependencySet([level]);return node;
}

test('ground disjunction headers retain fixed predicate layouts and canonical ordinary cache identity',()=>{
  const annotated=new P.AnnotatedEquality(1,r,P.THING);
  const shape=[{dlPredicate:a,arity:1},{dlPredicate:r,arity:2},{dlPredicate:annotated,arity:3}];
  const header=getHeader(shape);assert.equal(getHeader(shape.map(d=>({...d}))),header);
  assert.deepEqual(header.disjunctStart,[0,1,3]);assert.equal(header.numberOfArguments,6);assert.equal(header.numberOfDisjuncts,3);
  assert.deepEqual(header.getSortedDisjunctIndexes(),[0,1,2]);assert(new GroundDisjunctionHeader(shape));
});
test('disjunction learning stays within atomic, negative existential and positive existential partitions',()=>{
  const negative=P.internAtLeastConcept(1,r,a.getNegation()),positive=P.internAtLeastConcept(1,r,a);
  const header=new GroundDisjunctionHeader([positive,a,negative,b].map(dlPredicate=>({dlPredicate,arity:dlPredicate.getArity()})));
  const original=header.getSortedDisjunctIndexes();assert.deepEqual(original,[1,3,2,0]);
  header.increaseNumberOfBacktrackings(1);assert.deepEqual(header.getSortedDisjunctIndexes(),[3,1,2,0]);
  assert.deepEqual(original,[1,3,2,0],'An active branch keeps its original choice snapshot');
  header.increaseNumberOfBacktrackings(3);assert.deepEqual(header.getSortedDisjunctIndexes(),[3,1,2,0],'Ties preserve the existing order');
  header.increaseNumberOfBacktrackings(3);assert.deepEqual(header.getSortedDisjunctIndexes(),[1,3,2,0]);
  for(let i=0;i<3;i++)header.increaseNumberOfBacktrackings(2);
  assert.deepEqual(header.getSortedDisjunctIndexes(),[1,3,2,0]);
});
test('same-name description graphs retain separate disjunction header identities',()=>{
 const first=new DescriptionGraph('urn:disj:same-name',[a],[],new Set([a])),second=new DescriptionGraph('urn:disj:same-name',[a],[],new Set([a]));
 const left=getHeader([{dlPredicate:ExistsDescriptionGraph.create(first,0),arity:1}]),right=getHeader([{dlPredicate:ExistsDescriptionGraph.create(second,0),arity:1}]);assert.notEqual(left,right);
});
test('header identity does not depend on predicate display text and rejects an invalid argument layout',()=>{
 class DisplayConcept extends P.AtomicConcept {override toString():string{return 'display-only';}}
 const first=new DisplayConcept('urn:disj:identity:first'),second=new DisplayConcept('urn:disj:identity:second');
 const left=getHeader([{dlPredicate:first,arity:1}]),right=getHeader([{dlPredicate:second,arity:1}]);assert.notEqual(left,right);
 assert.throws(()=>getHeader([{dlPredicate:first,arity:2}]),/arity/i);
});
test('branch retries report the selected disjunct while keeping the active choice snapshot',()=>{
 const {tableau}=fixture(),node=new Node(1,NODE_TYPE.NAMED_NODE),third=P.internAtomicConcept('urn:disj:retry:C'),events:string[]=[];
 const monitored={...tableau,useDisjunctionLearning:true,tableauMonitor:{disjunctProcessingStarted:(_value:GroundDisjunction,index:number)=>events.push('start:'+index),disjunctProcessingFinished:(_value:GroundDisjunction,index:number)=>events.push('finish:'+index)}};
 const header=new GroundDisjunctionHeader([a,b,third].map(dlPredicate=>({dlPredicate,arity:1}))),disjunction=new GroundDisjunction(header,[node,node,node],PERMANENT),point=new DisjunctionBranchingPoint(monitored,disjunction,header.getSortedDisjunctIndexes());
 point.startNextChoice(monitored,getDependencySet([2]));point.startNextChoice(monitored,getDependencySet([2]));
 assert.deepEqual(header.getSortedDisjunctIndexes(),[2,1,0]);assert.deepEqual(events,['start:1','finish:1','start:2','finish:2']);
});
test('ground disjunction satisfaction follows canonical model nodes rather than stale assertion locations',()=>{
  const {tableau}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),original=merged(2,root,4);
  const disjunction=new GroundDisjunction(getHeader([{dlPredicate:a,arity:1}]),[original],PERMANENT);
  assert.equal(disjunction.isSatisfied(tableau),false);tableau.extensionManager.addConceptAssertion(a,root,PERMANENT);
  assert.equal(disjunction.isSatisfied(tableau),true);assert.equal(disjunction.getArgument(0,0),original);
});
test('ground disjunction unary additions preserve core flags and canonical merge dependencies',()=>{
  const {tableau}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),original=merged(2,root,4);
  const disjunction=new GroundDisjunction(getHeader([{dlPredicate:a,arity:1}]),[original],getDependencySet([1]),[false]);
  assert.equal(disjunction.addDisjunctToTableau(tableau,0,disjunction.getDependencySet()),true);
  assert.deepEqual(tableau.extensionManager.getConceptAssertionDependencySet(a,root)?.levels,[1,4]);assert.equal(tableau.extensionManager.binaryTable.isCore([a,root]),false);
  assert.equal(disjunction.getDLPredicate(0),a);assert.equal(disjunction.toString(),'<urn:disj:A>(2)');
});
test('ground disjunction normalized binary additions accumulate both original endpoint derivations',()=>{
  const {tableau}=fixture(),left=new Node(1,NODE_TYPE.NAMED_NODE),right=new Node(2,NODE_TYPE.NAMED_NODE);
  const originalLeft=merged(3,left,4),originalRight=merged(4,right,5);
  const disjunction=new GroundDisjunction(getHeader([{dlPredicate:r,arity:2}]),[originalLeft,originalRight],getDependencySet([1]));
  disjunction.addDisjunctToTableau(tableau,0,disjunction.getDependencySet());
  assert.deepEqual(tableau.extensionManager.getRoleAssertionDependencySet(r,left,right)?.levels,[1,4,5]);assert.equal(disjunction.isSatisfied(tableau),true);
});
test('ground annotated equality sends three canonical endpoints and all merge dependencies to nominal introduction',()=>{
  const {tableau,nominal}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),left=new Node(2,NODE_TYPE.NAMED_NODE),right=new Node(3,NODE_TYPE.NAMED_NODE);
  const annotated=new P.AnnotatedEquality(1,r,P.THING),disjunction=new GroundDisjunction(getHeader([{dlPredicate:annotated,arity:3}]),[merged(4,left,4),merged(5,right,5),merged(6,root,6)],getDependencySet([1]));
  assert.equal(disjunction.addDisjunctToTableau(tableau,0,disjunction.getDependencySet()),true);
  assert.deepEqual(nominal[0]?.nodes,[left,right,root]);assert.deepEqual(nominal[0]?.dependency.levels,[1,4,5,6]);
});
test('ground disjunction pruning and destruction retain rollback traversal links',()=>{
  const {tableau}=fixture(),node=new Node(1,NODE_TYPE.TREE_NODE),header=getHeader([{dlPredicate:a,arity:1}]);
  const first=new GroundDisjunction(header,[node],PERMANENT),next=new GroundDisjunction(header,[node],PERMANENT);
  first.next=next;next.previous=first;assert.equal(first.isPruned(),false);node.pruned=true;assert.equal(first.isPruned(),true);
  first.destroy(tableau);assert.equal(first.next,next);assert.equal(next.previous,first);assert.equal(first.dependencySet,null);
  assert.throws(()=>first.getDependencySet(),/destroyed/i);
});
test('branching points snapshot all rollback anchors without changing the owner state',()=>{
  const {tableau}=fixture(),node=new Node(1,NODE_TYPE.TREE_NODE),disjunction=new GroundDisjunction(getHeader([{dlPredicate:a,arity:1}]),[node],PERMANENT);
  tableau.lastTableauNode=node;tableau.lastMergedOrPrunedNode=node;tableau.firstGroundDisjunction=disjunction;tableau.firstUnprocessedGroundDisjunction=disjunction;
  const point=new BranchingPoint(tableau);assert.equal(point.getLevel(),2);tableau.lastTableauNode=null;tableau.firstGroundDisjunction=null;
  assert.equal(point.lastTableauNode,node);assert.equal(point.lastMergedOrPrunedNode,node);assert.equal(point.firstGroundDisjunction,disjunction);assert.equal(point.firstUnprocessedGroundDisjunction,disjunction);
  point.startNextChoice(tableau,PERMANENT);assert.equal(tableau.currentBranchingPoint,1);
});
test('disjunction choices follow their supplied order, negate previous choices and drop only the final branch level',()=>{
  const {tableau}=fixture(),left=new Node(1,NODE_TYPE.NAMED_NODE),right=new Node(2,NODE_TYPE.NAMED_NODE);
  const disjunction=new GroundDisjunction(getHeader([{dlPredicate:a,arity:1},{dlPredicate:b,arity:1},{dlPredicate:P.EQUALITY,arity:2}]),[left,left,left,right],PERMANENT);
  const point=new DisjunctionBranchingPoint(tableau,disjunction,[2,0,1]);
  point.startNextChoice(tableau,getDependencySet([2,9]));
  assert.deepEqual(tableau.extensionManager.getConceptAssertionDependencySet(a,left)?.levels,[2,9]);assert.deepEqual(tableau.extensionManager.getAssertionDependencySet(P.INEQUALITY,left,right)?.levels,[2,9]);
  point.startNextChoice(tableau,getDependencySet([2,9]));
  assert.deepEqual(tableau.extensionManager.getConceptAssertionDependencySet(b,left)?.levels,[9]);assert.deepEqual(tableau.extensionManager.getConceptAssertionDependencySet(a.getNegation(),left)?.levels,[9]);
  assert.equal(tableau.extensionManager.ternaryTable.isCore([P.INEQUALITY,left,right]),false);assert.equal(tableau.extensionManager.binaryTable.isCore([a.getNegation(),left]),false);
  assert.equal(point.currentIndex,2);assert.throws(()=>point.startNextChoice(tableau,getDependencySet([2,9])),/choice|exhaust/i);
});

// The execution port is derived from the real extension manager, not a declaration-only substitute.
const checkGroundTableau=(tableau:GroundDisjunctionTableau)=>tableau;
void checkGroundTableau;
