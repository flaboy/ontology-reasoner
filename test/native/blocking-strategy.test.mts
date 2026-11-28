import test from 'node:test';
import assert from 'node:assert/strict';
import {AnywhereBlocking,AnywhereValidatedBlocking, AncestorBlocking, SingleDirectBlockingChecker, PairWiseDirectBlockingChecker, createBlockingStrategy, isCoreBlockingStrategy} from '../../lib/tableau/BlockingStrategy.mjs';
import type {BlockingTableau} from '../../lib/tableau/BlockingStrategy.mjs';
import {DIRECT_BLOCKING_TYPE, BLOCKING_STRATEGY_TYPE, BLOCKING_SIGNATURE_CACHE_TYPE} from '../../lib/ConfigurationOptions.mjs';
import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {HyperresolutionManager} from '../../lib/tableau/HyperresolutionManager.mjs';
import type {HyperresolutionTableau} from '../../lib/tableau/HyperresolutionManager.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import type {NodeType} from '../../lib/tableau/Node.mjs';
import {PERMANENT} from '../../lib/tableau/DependencySet.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const a=P.internAtomicConcept('urn:bs:A'),b=P.internAtomicConcept('urn:bs:B'),r=P.internAtomicRole('urn:bs:r'),s=P.internAtomicRole('urn:bs:s');
function fixture(){
  let first:Node|null=null,last:Node|null=null,id=1;
  const owner:ExtensionManagerOwner={needsThingExtension:false,needsRDFSLiteralExtension:false,getCurrentBranchingPoint:()=>({level:0}),mergingManager:{mergeNodes:()=>false},nominalIntroduction:null};
  const em=new ExtensionManager(owner),additional:{value:HyperresolutionManager|null}={value:null};
  const tableau:BlockingTableau & HyperresolutionTableau={extensionManager:em,get firstTableauNode(){return first;},getAdditionalHyperresolutionManager:()=>additional.value,dependencySetFactory:new DependencySetFactory(),addCanonicalNodeDependencySet:(node,dependency)=>node.addCanonicalNodeDependencySet(dependency),addGroundDisjunction:()=>{throw new Error('No rules run in blocking fixtures');}};
  const node=(type:NodeType,parent:Node|null=null,concepts:readonly P.AtomicConcept[]=[])=>{const result=new Node(id++,type,parent);if(last)last.nextTableauNode=result;else first=result;result.previousTableauNode=last;last=result;for(const concept of concepts)em.addConceptAssertion(concept,result,PERMANENT);return result;};
  return{tableau,em,additional,node,reset:()=>{first=null;last=null;}};
}
test('initialized native checkers read canonical labels directly from the real store',()=>{
  const {tableau,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),first=node(NODE_TYPE.TREE_NODE,root,[a,b]),second=node(NODE_TYPE.TREE_NODE,root,[b,a]),checker=new SingleDirectBlockingChecker();
  checker.initialize(tableau);assert.equal(checker.getAtomicConceptsLabel(first),checker.getAtomicConceptsLabel(second));assert.equal(checker.isBlockedBy(first,second),true);
});
test('anywhere blocking uses earlier sibling shapes, propagates indirect blocks and refreshes changed labels',()=>{
  const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),first=node(NODE_TYPE.TREE_NODE,root,[a]),second=node(NODE_TYPE.TREE_NODE,root,[a]),child=node(NODE_TYPE.TREE_NODE,second,[b]);
  const strategy=new AnywhereBlocking(new SingleDirectBlockingChecker());strategy.initialize(tableau);strategy.computeBlocking(false);assert.equal(second.blocker,first);assert.equal(second.isDirectlyBlocked(),true);assert.equal(child.blocker,second);assert.equal(child.isIndirectlyBlocked(),true);
  em.addConceptAssertion(b,second,PERMANENT);strategy.computeBlocking(true);assert.equal(second.isBlocked(),false);assert.equal(child.isBlocked(),false);
});
test('ancestor blocking excludes equal-label siblings and rejects lazy blocking requests',()=>{
  const {tableau,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),first=node(NODE_TYPE.TREE_NODE,root,[a]),second=node(NODE_TYPE.TREE_NODE,root,[a]),child=node(NODE_TYPE.TREE_NODE,first,[a]);
  const strategy=new AncestorBlocking(new SingleDirectBlockingChecker());strategy.initialize(tableau);strategy.computeBlocking(false);assert.equal(second.isBlocked(),false);assert.equal(child.blocker,first);assert.throws(()=>strategy.computeIsBlocked(child),/lazy expansion/);
});
test('pairwise blocking compares both parent labels and both directed edge labels',()=>{
  const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),parent1=node(NODE_TYPE.TREE_NODE,root,[a]),first=node(NODE_TYPE.TREE_NODE,parent1,[b]),parent2=node(NODE_TYPE.TREE_NODE,root,[a]),second=node(NODE_TYPE.TREE_NODE,parent2,[b]);
  em.addRoleAssertion(r,parent1,first,PERMANENT);em.addRoleAssertion(r,parent2,second,PERMANENT);
  const strategy=new AnywhereBlocking(new PairWiseDirectBlockingChecker());strategy.initialize(tableau);strategy.computeBlocking(false);assert.equal(second.blocker,first);
  em.addRoleAssertion(s,second,parent2,PERMANENT);strategy.computeBlocking(false);assert.equal(second.isBlocked(),false);assert.equal(parent2.isBlocked(),false);
});
test('pairwise blocking admits tree successors of graph parents while graph nodes remain unblocked',()=>{
 const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),parent1=node(NODE_TYPE.GRAPH_NODE,root,[a]),parent2=node(NODE_TYPE.GRAPH_NODE,root,[a]),first=node(NODE_TYPE.TREE_NODE,parent1,[b]),second=node(NODE_TYPE.TREE_NODE,parent2,[b]);
 em.addRoleAssertion(r,parent1,first,PERMANENT);em.addRoleAssertion(r,parent2,second,PERMANENT);
 const checker=new PairWiseDirectBlockingChecker(),strategy=new AnywhereBlocking(checker);strategy.initialize(tableau);
 assert.equal(checker.canBeBlocker(first),true);assert.equal(checker.canBeBlocked(second),true);
 assert.equal(checker.canBeBlocked(parent1),false);strategy.computeBlocking(false);
 assert.equal(second.blocker,first);assert.equal(parent1.isBlocked(),false);assert.equal(parent2.isBlocked(),false);
});
test('signature caching reuses model shapes and is disabled while an additional ontology is attached',()=>{
  const {tableau,additional,node,reset}=fixture(),root=node(NODE_TYPE.NAMED_NODE);node(NODE_TYPE.TREE_NODE,root,[a]);
  const strategy=createBlockingStrategy({blockingSignatureCacheType:BLOCKING_SIGNATURE_CACHE_TYPE.CACHED},false);strategy.initialize(tableau);strategy.computeBlocking(false);strategy.modelFound();assert(strategy.blockingSignatureCache&&!strategy.blockingSignatureCache.isEmpty());
  reset();const nextRoot=node(NODE_TYPE.NAMED_NODE),next=node(NODE_TYPE.TREE_NODE,nextRoot,[a]);strategy.clear();strategy.computeBlocking(false);assert.equal(next.blocker,Node.SIGNATURE_CACHE_BLOCKER);
  additional.value=new HyperresolutionManager(tableau,[]);strategy.additionalDLOntologySet(new DLOntology({}));strategy.computeBlocking(false);assert.equal(next.isBlocked(),false);
  additional.value=null;strategy.additionalDLOntologyCleared();strategy.computeBlocking(false);assert.equal(next.blocker,Node.SIGNATURE_CACHE_BLOCKER);
});
test('typed strategy selection installs validated core and excludes nominal caches',()=>{
  const warnings:string[]=[],core=createBlockingStrategy({blockingStrategyType:BLOCKING_STRATEGY_TYPE.SIMPLE_CORE,warningMonitor:message=>warnings.push(message)},false);
  assert(core instanceof AnywhereValidatedBlocking);assert.equal(warnings.length,0);assert.equal(isCoreBlockingStrategy(BLOCKING_STRATEGY_TYPE.SIMPLE_CORE),true);
  assert(createBlockingStrategy({directBlockingType:DIRECT_BLOCKING_TYPE.OPTIMAL},true).checker instanceof PairWiseDirectBlockingChecker);
  assert.equal(createBlockingStrategy({blockingSignatureCacheType:BLOCKING_SIGNATURE_CACHE_TYPE.CACHED},true,true).blockingSignatureCache,null);
});
test('real blocking rejects the confirmed distinct-concept-label collision',()=>{
  const {tableau,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE);node(NODE_TYPE.TREE_NODE,root,[P.internAtomicConcept('urn:a'),P.internAtomicConcept('urn:burn:c')]);const second=node(NODE_TYPE.TREE_NODE,root,[P.internAtomicConcept('urn:aurn:b'),P.internAtomicConcept('urn:c')]);
  const strategy=new AnywhereBlocking(new SingleDirectBlockingChecker());strategy.initialize(tableau);strategy.computeBlocking(false);assert.equal(second.isBlocked(),false);
});
test('checker sweep cleanup releases temporary labels while retaining permanent signature labels',()=>{
  const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),first=node(NODE_TYPE.TREE_NODE,root,[a]),checker=new SingleDirectBlockingChecker();
  checker.initialize(tableau);const kept=checker.getAtomicConceptsLabel(first);checker.getBlockingSignatureFor(first);assert.equal(kept.permanent,true);
  em.addConceptAssertion(b,first,PERMANENT);checker.clear();const temporary=checker.getAtomicConceptsLabel(first);assert.equal(checker._setFactory.sizeInMemory(),2);
  checker.clear();assert.equal(checker._setFactory.sizeInMemory(),1);assert.notEqual(checker.getAtomicConceptsLabel(first),temporary);
});

test('all eight frozen configuration groups share generated deep and package-root exports',async()=>{
  const root=await import('@flaboy/ontology-reasoner'),options=await import('../../lib/ConfigurationOptions.mjs');
  for(const name of ['TABLEAU_MONITOR_TYPE','DIRECT_BLOCKING_TYPE','BLOCKING_STRATEGY_TYPE','BLOCKING_SIGNATURE_CACHE_TYPE','EXISTENTIAL_STRATEGY_TYPE','INDIVIDUAL_NODE_SET_POLICY','FRESH_ENTITY_POLICY','INFERENCE_TYPE'] as const){assert.equal(root[name],options[name]);assert.equal(Object.isFrozen(options[name]),true);}
});
test('distinct blocking labels preserve the inconsistency of a forced existential chain ending in bottom',async()=>{
  const {createReasoner,E}=await import('@flaboy/ontology-reasoner');
  const root=E.owlClass('urn:label:Root'),first=E.owlClass('urn:a'),firstExtra=E.owlClass('urn:burn:c'),second=E.owlClass('urn:aurn:b'),secondExtra=E.owlClass('urn:c'),impossible=E.owlClass('urn:label:E');
  const r=E.objectProperty('urn:label:r'),s=E.objectProperty('urn:label:s'),t=E.objectProperty('urn:label:t');
  const axioms=[E.classAssertion(root,E.namedIndividual('urn:label:i')),E.subclassOf(root,E.objectSomeValuesFrom(r,first)),E.subclassOf(first,firstExtra),E.subclassOf(first,E.objectSomeValuesFrom(s,second)),E.subclassOf(second,secondExtra),E.subclassOf(second,E.objectSomeValuesFrom(t,impossible)),E.subclassOf(impossible,E.owlNothing())];
  const reasoner=createReasoner({getAxioms:()=>axioms},{directBlockingType:'SINGLE',blockingStrategyType:'ANYWHERE',blockingSignatureCacheType:'NOT_CACHED',existentialStrategyType:'CREATION_ORDER',throwInconsistentOntologyException:false});
  try{assert.equal(reasoner.isConsistent(),false);}finally{reasoner.dispose();}
});
