import test from 'node:test';
import assert from 'node:assert/strict';
import {DeterministicClassification, GraphNode} from '../../lib/hierarchy/DeterministicClassification.mjs';
import type {ClassificationNode, DeterministicClassificationTableau} from '../../lib/hierarchy/DeterministicClassification.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {PERMANENT} from '../../lib/tableau/DependencySet.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {ExtensionTable} from '../../lib/tableau/ExtensionTable.mjs';
import type {BinaryTuple} from '../../lib/tableau/ExtensionTable.mjs';

test('deterministic SCC condensation merges equivalences and preserves direct hierarchy edges', async () => {
  const [plain, legacy] = await Promise.all([import('@flaboy/ontology-reasoner/src/hierarchy/DeterministicClassification'),import('@flaboy/ontology-reasoner/src/hierarchy/DeterministicClassification.js')]);
  assert.equal(plain.DeterministicClassification,DeterministicClassification); assert.equal(legacy.GraphNode,GraphNode);
  const graph = new Map<string,GraphNode<string>>();
  for (const [element, successors] of [ ['top',['top']], ['a',['a','alias','top']], ['alias',['a','alias','top']], ['b',['b','a','alias','top']], ['bottom',['bottom','b','a','alias','top']] ] satisfies [string,string[]][]) graph.set(element,new GraphNode(element,new Set(successors)));
  const hierarchy = DeterministicClassification.buildHierarchy('top','bottom',graph);
  const a = hierarchy.getNodeForElement('a'), b = hierarchy.getNodeForElement('b'); assert(a && b);
  assert.equal(hierarchy.getNodeForElement('alias'),a);
  assert.deepEqual(new Set(a.equivalentElements),new Set(['a','alias']));
  assert.deepEqual(new Set(b.parentNodes),new Set([a]));
  assert.deepEqual(new Set(hierarchy.getBottomNode().parentNodes),new Set([b]));
  assert.deepEqual(new Set(a.parentNodes),new Set([hierarchy.getTopNode()]));
  assert.equal(a.childNodes.has(b),true);
  for (const node of graph.values()) assert.equal(node.isAssignedToSCC(),true);
});

test('deterministic transitive reduction retains incomparable parents in a diamond', () => {
  const graph = new Map<string,GraphNode<string>>();
  for (const [element, successors] of [['top',['top']], ['a',['a','top']], ['b',['b','top']], ['c',['c','a','b','top']], ['bottom',['bottom','c','a','b','top']]] satisfies [string,string[]][]) graph.set(element,new GraphNode(element,new Set(successors)));
  const hierarchy = DeterministicClassification.buildHierarchy('top','bottom',graph), c = hierarchy.getNodeForElement('c'); assert(c);
  assert.deepEqual(new Set([...c.parentNodes].map(node => node.representative)),new Set(['a','b']));
  assert.deepEqual(new Set([...hierarchy.getTopNode().childNodes].map(node => node.representative)),new Set(['a','b']));
});

test('iterative deterministic SCC traversal handles a deep cycle without recursive stack growth', () => {
  const size = 12000, top = -1, bottom = -2, graph = new Map<number,GraphNode<number>>();
  graph.set(top,new GraphNode(top,new Set([top]))); graph.set(bottom,new GraphNode(bottom,new Set([0,top])));
  for(let index=0;index<size;index++)graph.set(index,new GraphNode(index,new Set([(index+1)%size,top])));
  const hierarchy = DeterministicClassification.buildHierarchy(top,bottom,graph), cycle = hierarchy.getNodeForElement(0); assert(cycle);
  assert.equal(cycle.equivalentElements.size,size); assert.equal(hierarchy.getAllNodesSet().size,3);
  assert.deepEqual(new Set(cycle.parentNodes),new Set([hierarchy.getTopNode()]));
});

test('deterministic classification reads only registered atomic concepts on the canonical root', () => {
  const a = P.internAtomicConcept('urn:det:a'), b = P.internAtomicConcept('urn:det:b'), ignored = P.internAtomicConcept('urn:det:ignored');
  const elements = new Set([P.THING,P.NOTHING,a,b]), progress:P.AtomicConcept[] = [];
  const canonical:ClassificationNode = new Node(1,NODE_TYPE.NAMED_NODE);
  const merged:ClassificationNode = new Node(2,NODE_TYPE.TREE_NODE);
  merged.mergedInto=canonical;merged.mergedIntoDependencySet=PERMANENT;
  let current = P.THING, calls = 0;
  const tableau:DeterministicClassificationTableau = {
    isDeterministic:() => true,
    isSatisfiable:options => {
      calls++; const atom = options.perTestPositiveFactsNoDependency[0]; assert(atom && atom.dlPredicate instanceof P.AtomicConcept);
      current = atom.dlPredicate;
      if(current === P.NOTHING)return false;
      for(const individual of options.nodesForIndividuals?.keys() ?? [])options.nodesForIndividuals?.set(individual,merged);
      return true;
    },
    getExtensionManager:() => ({getExtensionTable:arity => {
      assert.equal(arity,2);
      return {retrieve:(_predicate,bindings) => {
        assert.equal(bindings[0],canonical);
        const predicates = current === a ? [a,b,ignored,a.getNegation()] : [current];
        const table=new ExtensionTable<BinaryTuple>(null,2);
        for(const predicate of predicates)table.addTuple([predicate,canonical],PERMANENT);
        return table.getAllEntries();
      }};
    }})
  };
  const hierarchy = new DeterministicClassification(tableau,{elementClassified:element => {progress.push(element);}},P.THING,P.NOTHING,elements).classify();
  assert.equal(calls,elements.size+1); assert.deepEqual(progress,[...elements]);
  assert.equal(hierarchy.getNodeForElement(ignored),undefined);
  const nodeA = hierarchy.getNodeForElement(a), nodeB = hierarchy.getNodeForElement(b); assert(nodeA && nodeB);
  assert.deepEqual(new Set(nodeA.parentNodes),new Set([nodeB]));
});

test('deterministic classification rejects branching tableaux and collapses inconsistent ontologies', () => {
  const tableau:DeterministicClassificationTableau = {
    isDeterministic:() => false,isSatisfiable:() => false,
    getExtensionManager:() => {throw new Error('No extension table is needed');}
  };
  const elements = new Set([P.THING,P.NOTHING]);
  assert.throws(() => new DeterministicClassification(tableau,null,P.THING,P.NOTHING,elements).classify(),/deterministic tableau/);
  const hierarchy = new DeterministicClassification({...tableau,isDeterministic:() => true},null,P.THING,P.NOTHING,elements).classify();
  assert.equal(hierarchy.getTopNode(),hierarchy.getBottomNode());
});
