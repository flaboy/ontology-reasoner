import test from 'node:test';
import assert from 'node:assert/strict';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {BlockingSignature, SingleBlockingSignature, PairWiseBlockingSignature, stringHashCode} from '../../lib/blocking/BlockingSignature.mjs';
import type {BlockingLabelElement, BlockingSignatureChecker, PairWiseLabelChecker} from '../../lib/blocking/BlockingSignature.mjs';
import {BlockingSignatureCache} from '../../lib/blocking/BlockingSignatureCache.mjs';
import {SetFactory} from '../../lib/blocking/SetFactory.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';

function checker(factory=new SetFactory<BlockingLabelElement>()):BlockingSignatureChecker {
  const labels=(node:Node) => factory.getSet([...node.concepts].filter(value => value instanceof P.AtomicConcept));
  return {getAtomicConceptsLabel:labels,canBeBlocked:node => node.nodeType === NODE_TYPE.TREE_NODE,blockingHashCode:node => SingleBlockingSignature.labelHash(labels(node)),getBlockingSignatureFor:node => new SingleBlockingSignature(factory,labels(node))};
}
function labelled(id:number,concepts:readonly P.AtomicConcept[]):Node {const node=new Node(id,NODE_TYPE.TREE_NODE);for(const concept of concepts)node.concepts.add(concept);return node;}

test('native signature cache retains interned labels and deduplicates remembered model-node shapes', () => {
  const factory=new SetFactory<BlockingLabelElement>(), direct=checker(factory),cache=new BlockingSignatureCache(direct), a=P.internAtomicConcept('urn:block:a'),b=P.internAtomicConcept('urn:block:b');
  const first=labelled(1,[a,b]),second=labelled(2,[b,a]);assert.equal(cache.addNode(first),true);assert.equal(cache.addNode(second),false);factory.clearNonpermanent();
  assert.equal(cache.containsSignature(second),true);assert.equal(cache.containsSignature(labelled(3,[a])),false);
  const root=new Node(4,NODE_TYPE.NAMED_NODE);root.concepts.add(a);root.concepts.add(b);assert.equal(cache.containsSignature(root),false);
});
test('native signature-cache rehashing preserves all entries after multiple growth thresholds', () => {
  const cache=new BlockingSignatureCache(checker()), nodes:Node[]=[];
  for(let index=0;index<1700;index++){const node=labelled(index,[P.internAtomicConcept('urn:block:c'+index)]);nodes.push(node);assert.equal(cache.addNode(node),true);}
  assert(cache._buckets.length>1024);assert.equal(cache._numberOfElements,1700);for(const node of nodes)assert.equal(cache.containsSignature(node),true);
});
test('pairwise blocking signatures compare node, parent and both directed edge labels by identity', () => {
  const factory=new SetFactory<BlockingLabelElement>(), a=P.internAtomicConcept('urn:block:a'),b=P.internAtomicConcept('urn:block:b'),r=P.internAtomicRole('urn:block:r');
  const parent=labelled(1,[a]),child=labelled(2,[b]);child.parent=parent;
  const concepts=factory.getSet([b]),parents=factory.getSet([a]),from=factory.getSet([r]),to=factory.getSet([]);
  const signature=new PairWiseBlockingSignature(factory,concepts,parents,from,to);
  const direct:PairWiseLabelChecker={getAtomicConceptsLabel:node => factory.getSet([...node.concepts].filter(value => value instanceof P.AtomicConcept)),getFromParentLabel:() => from,getToParentLabel:() => to};
  assert.equal(signature.blocksNode(child,direct),true);assert.equal(signature.blocksNode(parent,direct),false);
  const changed:PairWiseLabelChecker={...direct,getToParentLabel:() => from};
  assert.equal(signature.blocksNode(child,changed),false);
  assert.equal(concepts.permanent,true);assert.equal(parents.permanent,true);assert.equal(from.permanent,true);assert.equal(stringHashCode('abc'),96354);
  assert.throws(() => new BlockingSignature().signatureHashCode(),/must be implemented/);
});
