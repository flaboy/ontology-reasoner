import test from 'node:test';
import assert from 'node:assert/strict';
import {Node, NODE_TYPE, nextNodeID} from '../../lib/tableau/Node.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';

test('model node kinds retain merge precedence, domain and nominal-target flags', () => {
  const root=new Node(nextNodeID(),NODE_TYPE.NAMED_NODE), tree=new Node(nextNodeID(),NODE_TYPE.TREE_NODE,root), data=new Node(nextNodeID(),NODE_TYPE.CONCRETE_NODE,tree);
  assert.equal(root.getMergePrecedence(),0);assert.equal(tree.getMergePrecedence(),2);
  assert.equal(root.isAbstract(),true);assert.equal(data.isConcrete(),true);assert.equal(tree.isNITarget(),true);assert.equal(data.isNITarget(),false);
  assert.equal(tree.getTreeDepth(),1);assert.equal(tree.getClusterAnchor(),tree);assert.equal(data.getClusterAnchor(),tree);
  assert.equal(root.isAncestorOf(data),true);assert.equal(tree.isParentOf(data),true);assert.deepEqual([...data.ancestors()],[tree,root]);
});
test('canonical model nodes accumulate merge dependencies and guard cyclic traversals', () => {
  const first=new Node(1,NODE_TYPE.TREE_NODE), second=new Node(2,NODE_TYPE.NI_NODE), root=new Node(3,NODE_TYPE.NAMED_NODE);
  first.mergedInto=second;first.mergedIntoDependencySet=getDependencySet([1]);second.mergedInto=root;second.mergedIntoDependencySet=getDependencySet([3]);
  assert.equal(first.getCanonicalNode(),root);assert.deepEqual(first.getCanonicalNodeDependencySet().levels,[1,3]);assert.deepEqual(first.addCanonicalNodeDependencySet(getDependencySet([2])).levels,[1,2,3]);
  root.mergedInto=first;root.mergedIntoDependencySet=PERMANENT;assert.equal(first.getCanonicalNode(),first);assert.deepEqual(first.getCanonicalNodeDependencySet().levels,[1,3]);
});
test('model-node blocking distinguishes the cache sentinel and ancestor propagation', () => {
  const parent=new Node(1,NODE_TYPE.TREE_NODE), child=new Node(2,NODE_TYPE.TREE_NODE,parent);
  parent.setBlocked(Node.SIGNATURE_CACHE_BLOCKER,true);assert.equal(parent.isDirectlyBlocked(),true);assert.equal(parent.getBlocker(),Node.SIGNATURE_CACHE_BLOCKER);assert.equal(child.isEffectivelyBlocked(),true);
  child.setBlocked(parent,false);assert.equal(child.isIndirectlyBlocked(),true);assert.equal(Node.SIGNATURE_CACHE_BLOCKER instanceof Node,false);
  parent.setBlocked(null,false);child.setBlocked(null,false);assert.equal(child.isEffectivelyBlocked(),false);
  parent.parent=child;assert.deepEqual([...child.ancestors()],[parent,child]);
});
test('recycled model nodes clear labels, restrictions, graph edges and list links before reuse', () => {
  const parent=new Node(1,NODE_TYPE.NAMED_NODE), node=new Node(2,NODE_TYPE.TREE_NODE,parent);
  const concept=P.internAtomicConcept('urn:node:A'), role=P.internAtomicRole('urn:node:r'), restriction=P.internAtLeastConcept(1,role,concept);
  node.concepts.add(concept);node.addToUnprocessedExistentials(restriction);node.children.push(new Node(3,NODE_TYPE.TREE_NODE,node));node.nextTableauNode=parent;
  node.outgoingEdges.push({role,to:parent,dependencySet:PERMANENT});node.setBlocked(Node.SIGNATURE_CACHE_BLOCKER,true);
  node.destroy();assert.equal(node.isActive(),false);assert.equal(node.nodeType,null);assert.equal(node.concepts.size,0);assert.equal(node.hasUnprocessedExistentials(),false);assert.equal(node.children.length,0);assert.equal(node.outgoingEdges.length,0);assert.equal(node.nextTableauNode,null);assert.equal(node.blocker,null);assert.throws(() => node.isAbstract(),TypeError);
  node.initialize(4,parent,NODE_TYPE.TREE_NODE,7);assert.equal(node.isActive(),true);assert.equal(node.getTreeDepth(),7);assert.equal(node.nodeID,4);assert.equal(node.parent,parent);
});
test('model-node existential restrictions and lifecycle misuse have explicit boundaries', () => {
  const node=new Node(1,NODE_TYPE.TREE_NODE), restriction=P.internAtLeastConcept(1,P.internAtomicRole('urn:node:r'),P.THING);
  node.addToUnprocessedExistentials(restriction);node.addToUnprocessedExistentials(restriction);assert.equal(node.unprocessedExistentials.size,1);node.removeFromUnprocessedExistentials(restriction);assert.equal(node.hasUnprocessedExistentials(),false);
  node.mergedInto=new Node(2,NODE_TYPE.NAMED_NODE);assert.throws(() => node.getCanonicalNodeDependencySet(),TypeError);
});
