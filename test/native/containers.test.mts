import test from 'node:test';
import assert from 'node:assert/strict';
import {Graph} from '../../lib/graph/Graph.mjs';
import {dependencySetFrom, PERMANENT} from '../../lib/tableau/DependencySet.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
import {SetFactory} from '../../lib/blocking/SetFactory.mjs';

test('typed graph preserves live successors, reachability and independent clones',()=>{
  const graph=new Graph<number>();graph.addEdges(1,[2,3]);graph.addEdge(2,4);
  assert.equal(graph.getSuccessors(1),graph.mutableSuccessors(1));
  graph.mutableSuccessors(1).add(5);
  assert.deepEqual(graph.getReachableSuccessors(1),new Set([1,2,3,5,4]));
  const clone=graph.clone();clone.removeElements([2]);
  assert.equal(graph.getSuccessors(1).has(2),true);assert.equal(clone.getSuccessors(1).has(2),false);
  graph.transitivelyClose();assert.equal(graph.getSuccessors(1).has(4),true);
});
test('typed graph supports null and undefined elements without dropping them',()=>{
  const graph=new Graph<null|undefined>();graph.addEdge(undefined,null);
  assert.deepEqual(graph.getReachableSuccessors(undefined),new Set([undefined,null]));
  assert.equal(graph.isReachableSuccessor(undefined,null),true);
});
test('typed dependency factories preserve canonical identity and the permanent singleton',()=>{
  const factory=new DependencySetFactory(),left=dependencySetFrom([3,1]);
  assert.equal(left,factory.create([1,3]));assert.equal(factory.getPermanent(left),left);
  assert.equal(factory.emptySet(),PERMANENT);assert.equal(factory.unionWith(left,PERMANENT),left);
  assert.equal(factory.removeBranchingPoint(left,3),factory.create([1]));
});
test('typed label factory preserves interning and reference lifecycle',()=>{
  const factory=new SetFactory<string>(),label=factory.getSet(['b','a']);
  assert.equal(label,factory.getSet(['a','b']));factory.addReference(label);factory.removeReference(label);
  assert.notEqual(label,factory.getSet(['a','b']));
  const kept=factory.getSet(['x']);factory.makePermanent(kept);factory.clearNonpermanent();assert.equal(kept,factory.getSet(['x']));
});

test('package deep exports resolve to the same typed implementation', async () => {
  const publicGraph = await import('@flaboy/ontology-reasoner/src/graph/Graph');
  const explicitGraph = await import('@flaboy/ontology-reasoner/src/graph/Graph.js');
  assert.equal(publicGraph.Graph, Graph);
  assert.equal(explicitGraph.Graph, Graph);
});
