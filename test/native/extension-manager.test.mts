import test from 'node:test';
import assert from 'node:assert/strict';
import {ExtensionManager, NOT_RDFS_LITERAL} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';

function fixture() {
  let level=0;let manager:ExtensionManager;const commands:string[]=[];
  const owner:ExtensionManagerOwner={needsThingExtension:false,needsRDFSLiteralExtension:false,getCurrentBranchingPoint:() => ({level}),
    mergingManager:{mergeNodes:(left,right,_dependency) => {commands.push(`merge:${left.nodeID}:${right.nodeID}`);return left !== right;}},
    nominalIntroduction:{canForgetAnnotation:() => true,addAnnotatedEquality:(_predicate,left,right,root,_dependency) => {commands.push(`nominal:${left.nodeID}:${right.nodeID}:${root.nodeID}`);return true;}},
    tupleAdded:(table,tuple,dependency,isCore) => {
      const predicate=tuple[0], node=tuple[1];assert(node);
      if(predicate instanceof P.AtomicConcept)node.numberOfPositiveAtomicConcepts++;
      if(predicate instanceof P.AtomicNegationConcept)node.numberOfNegatedAtomicConcepts++;
      if(predicate instanceof P.NegatedAtomicRole)node.numberOfNegatedRoleAssertions++;
      manager.detectClash(table,tuple,dependency,isCore);
    },
    tupleRemoved:(_table,tuple) => {const node=tuple[1];assert(node);if(tuple[0] instanceof P.AtomicConcept)node.numberOfPositiveAtomicConcepts--;if(tuple[0] instanceof P.AtomicNegationConcept)node.numberOfNegatedAtomicConcepts--;}
  };
  manager=new ExtensionManager(owner);return {manager,owner,commands,setLevel:(next:number) => {level=next;}};
}
const a=P.internAtomicConcept('urn:em:A'),r=P.internAtomicRole('urn:em:r');

test('typed extension manager exposes canonical fixed-arity stores and builtin membership', () => {
  const {manager}=fixture(),object=new Node(1,NODE_TYPE.NAMED_NODE),data=new Node(2,NODE_TYPE.CONCRETE_NODE);
  assert.equal(manager.getExtensionTable(2),manager.binaryTable);assert.equal(manager.getExtensionTable(3),manager.ternaryTable);assert.equal(manager.getExtensionTable(4),manager.quaternaryTable);
  assert.equal(manager.containsConceptAssertion(P.THING,object),true);assert.equal(manager.containsDataRangeAssertion(P.RDFS_LITERAL,data),true);
  assert.equal(manager.getConceptAssertionDependencySet(P.THING,object),PERMANENT);assert.equal(manager.getAllTables().length,3);
});
test('typed assertion dispatch preserves inverse direction, equality and annotated-equality commands', () => {
  const {manager,commands}=fixture(),left=new Node(1,NODE_TYPE.NAMED_NODE),right=new Node(2,NODE_TYPE.TREE_NODE,left);
  manager.addRoleAssertion(r.getInverse(),left,right,PERMANENT);assert.equal(manager.containsRoleAssertion(r,right,left),true);assert.equal(manager.containsRoleAssertion(r,left,right),false);
  manager.addAssertion(P.EQUALITY,left,right,PERMANENT);const annotated=new P.AnnotatedEquality(1,r,P.THING);manager.addTuple([annotated,left,right,left],PERMANENT);
  assert.deepEqual(commands,['merge:1:2','nominal:1:2:1']);assert.equal(manager.containsAssertion(P.EQUALITY,left,left),true);assert.equal(manager.containsTuple([annotated,left,left,right]),true);
  assert.equal(manager.ternaryTable.getTuplesByPredicate(P.EQUALITY).length,0);
});
test('typed clash detection unions the original concept and negation derivations', () => {
  const {manager}=fixture(),node=new Node(1,NODE_TYPE.NAMED_NODE);
  manager.addConceptAssertion(a,node,getDependencySet([1]));manager.addConceptAssertion(a.getNegation(),node,getDependencySet([3]));
  assert.equal(manager.containsClash(),true);assert.deepEqual(manager.getClashDependencySet()?.levels,[1,3]);
  assert.equal(manager.negationOf(a),a.getNegation());manager.clearClash();assert.equal(manager.containsClash(),false);
  manager.addTuple([],getDependencySet([5]));assert.deepEqual(manager.getTupleDependencySet([])?.levels,[5]);
});
test('typed data-range and role-negation clashes retain their separate tuple domains', () => {
  const {manager}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),data=new Node(2,NODE_TYPE.CONCRETE_NODE);
  manager.addDataRangeAssertion(NOT_RDFS_LITERAL,data,getDependencySet([2]));assert.deepEqual(manager.getClashDependencySet()?.levels,[2]);manager.clear();
  manager.addRoleAssertion(r,root,data,getDependencySet([1]));manager.addTuple([P.internNegatedAtomicRole(r),root,data],getDependencySet([4]));
  assert.deepEqual(manager.getClashDependencySet()?.levels,[1,4]);
});
test('typed concrete inequalities are generated reentrantly with both edge dependencies', () => {
  const {manager}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),first=new Node(2,NODE_TYPE.CONCRETE_NODE),second=new Node(3,NODE_TYPE.CONCRETE_NODE);
  manager.addTuple([P.internNegatedAtomicRole(r),root,second],getDependencySet([2]));manager.addRoleAssertion(r,root,first,getDependencySet([1]));
  assert.equal(manager.ternaryTable.containsTuple([P.INEQUALITY,first,second]),true);assert.deepEqual(manager.ternaryTable.getDependencySet([P.INEQUALITY,first,second])?.levels,[1,2]);assert.equal(manager.containsClash(),false);
});
test('typed manager propagates windows and rolls back every fixed-arity table at the selected level', () => {
  const {manager,setLevel}=fixture(),first=new Node(1,NODE_TYPE.TREE_NODE),second=new Node(2,NODE_TYPE.TREE_NODE);
  manager.branchingPointPushed();manager.addAssertion(a,first,PERMANENT,false);manager.addAssertion(r,first,second,getDependencySet([0]),true);
  assert.equal(manager.hasDeltaNew(),true);assert.equal(manager.propagateDeltaNew(),true);assert.equal(manager.propagateDeltaNew(),false);
  setLevel(0);assert.equal(manager.backtrack().length,2);assert.equal(manager.binaryTable.size,0);assert.equal(manager.ternaryTable.size,0);assert.equal(first.numberOfPositiveAtomicConcepts,0);
  manager.setClash(PERMANENT);manager.clear();assert.equal(manager.getClashDependencySet(),null);
});
