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
test('anywhere blocking compares only candidates in the same signature hash bucket',()=>{
  const {tableau,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE);
  const nodes=Array.from({length:120},(_,index)=>node(NODE_TYPE.TREE_NODE,root,[P.internAtomicConcept('urn:blocking-bucket:'+index)]));
  const duplicate=node(NODE_TYPE.TREE_NODE,root,[P.internAtomicConcept('urn:blocking-bucket:0')]);
  class CountingChecker extends SingleDirectBlockingChecker {
    comparisons=0;
    override isBlockedBy(blocker:Node,blocked:Node):boolean{this.comparisons++;return super.isBlockedBy(blocker,blocked);}
  }
  const checker=new CountingChecker(),strategy=new AnywhereBlocking(checker);strategy.initialize(tableau);strategy.computeBlocking(false);
  assert.equal(duplicate.blocker,nodes[0]);assert(nodes.every(value=>!value.isBlocked()));
  assert(checker.comparisons<=2,'distinct signature buckets must not scan all earlier blockers');
  strategy.clear();assert.equal(strategy.blockers.length,0);assert.equal(strategy.getBlocker(duplicate),null);
});
test('anywhere blocking hash collisions retain full label checks and first eligible blocker after changes',()=>{
  const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE);
  const different=node(NODE_TYPE.TREE_NODE,root,[b]),first=node(NODE_TYPE.TREE_NODE,root,[a]),second=node(NODE_TYPE.TREE_NODE,root,[a]);
  class CollidingChecker extends SingleDirectBlockingChecker {override blockingHashCode(_node:Node):number{return 7;}}
  const strategy=new AnywhereBlocking(new CollidingChecker());strategy.initialize(tableau);strategy.computeBlocking(false);
  assert.equal(first.isBlocked(),false);assert.equal(second.blocker,first);assert.equal(different.isBlocked(),false);
  em.addConceptAssertion(b,first,PERMANENT);strategy.computeBlocking(false);assert.equal(second.isBlocked(),false);
  const third=node(NODE_TYPE.TREE_NODE,root,[a]);strategy.computeBlocking(false);assert.equal(third.blocker,second);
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
test('pairwise edge labels are fetched once per direction and refresh after the next sweep',()=>{
  const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),parent=node(NODE_TYPE.TREE_NODE,root,[a]),child=node(NODE_TYPE.TREE_NODE,parent,[b]);
  em.addRoleAssertion(r,parent,child,PERMANENT);
  class CountingChecker extends PairWiseDirectBlockingChecker {
    reads=0;
    override fetchEdgeLabel(from:Node,to:Node){this.reads++;return super.fetchEdgeLabel(from,to);}
  }
  const checker=new CountingChecker();checker.initialize(tableau);
  const from=checker.getFromParentLabel(child),to=checker.getToParentLabel(child);
  for(let repeat=0;repeat<8;repeat++){assert.equal(checker.getFromParentLabel(child),from);assert.equal(checker.getToParentLabel(child),to);checker.blockingHashCode(child);}
  assert.equal(checker.reads,2);
  em.addRoleAssertion(s,child,parent,PERMANENT);checker.clear();
  assert(checker.getFromParentLabel(child).contains(r));assert(checker.getToParentLabel(child).contains(s));assert.equal(checker.reads,4);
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
test('exact sweeps reuse unchanged node labels and refresh changed, rolled back and cleared facts',()=>{
 const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),first=node(NODE_TYPE.TREE_NODE,root,[a]),second=node(NODE_TYPE.TREE_NODE,root,[a]);
 class CountingChecker extends SingleDirectBlockingChecker {reads=0;override fetchAtomicConceptsLabel(target:Node){this.reads++;return super.fetchAtomicConceptsLabel(target);}}
 const checker=new CountingChecker(),strategy=new AnywhereBlocking(checker);strategy.initialize(tableau);strategy.computeBlocking(false);assert.equal(checker.reads,2);
 for(let repeat=0;repeat<8;repeat++)strategy.computeBlocking(false);assert.equal(checker.reads,2);assert.equal(second.blocker,first);
 const other=node(NODE_TYPE.TREE_NODE,root,[b]);strategy.computeBlocking(false);assert.equal(checker.reads,3);assert.equal(other.isBlocked(),false);
 em.binaryTable.branchingPointPushed();em.addConceptAssertion(b,second,PERMANENT);strategy.computeBlocking(false);assert.equal(checker.reads,4);assert.equal(second.isBlocked(),false);
 em.binaryTable.backtrack();strategy.computeBlocking(false);assert.equal(checker.reads,5);assert.equal(second.blocker,first);
 em.clear();strategy.computeBlocking(false);assert.equal(checker.getAtomicConceptsLabel(first).isEmpty(),true);assert.equal(checker.reads,8);
});
test('exact label caches account for node activity and release destroyed nodes without removing permanent signatures',()=>{
 const {tableau,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),first=node(NODE_TYPE.TREE_NODE,root,[a]),second=node(NODE_TYPE.TREE_NODE,root,[a]);
 const checker=new SingleDirectBlockingChecker(),strategy=new AnywhereBlocking(checker);strategy.initialize(tableau);
 const label=checker.getAtomicConceptsLabel(first);assert.equal(checker.getAtomicConceptsLabel(second),label);assert.equal(label.referenceCount,2);
 strategy.nodeDestroyed(first);assert.equal(label.referenceCount,1);assert.equal(checker._labelCache.has(first),false);
 first.pruned=true;assert(checker.getAtomicConceptsLabel(first).isEmpty());first.pruned=false;assert(checker.getAtomicConceptsLabel(first).contains(a));
 checker.getBlockingSignatureFor(second);strategy.nodeDestroyed(first);strategy.nodeDestroyed(second);assert.equal(label.referenceCount,0);assert.equal(checker._setFactory.sizeInMemory(),1);
 checker.clear();assert.equal(checker._setFactory.sizeInMemory(),1);
});
test('pairwise edge cache survives unchanged sweeps but refreshes role membership, parent and endpoint activity',()=>{
 const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),parent=node(NODE_TYPE.TREE_NODE,root,[a]),child=node(NODE_TYPE.TREE_NODE,parent,[b]);em.addRoleAssertion(r,parent,child,PERMANENT);
 class CountingChecker extends PairWiseDirectBlockingChecker {reads=0;override fetchEdgeLabel(from:Node,to:Node){this.reads++;return super.fetchEdgeLabel(from,to);}}
 const checker=new CountingChecker(),strategy=new AnywhereBlocking(checker);strategy.initialize(tableau);strategy.computeBlocking(false);
 for(let repeat=0;repeat<8;repeat++)strategy.computeBlocking(false);assert.equal(checker.reads,2);
 em.ternaryTable.branchingPointPushed();em.addRoleAssertion(s,child,parent,PERMANENT);assert(checker.getToParentLabel(child).contains(s));em.ternaryTable.backtrack();assert(checker.getToParentLabel(child).isEmpty());
 parent.pruned=true;assert(checker.getFromParentLabel(child).isEmpty());parent.pruned=false;assert(checker.getFromParentLabel(child).contains(r));
 const replacement=node(NODE_TYPE.TREE_NODE,root,[a]);child.parent=replacement;assert(checker.getFromParentLabel(child).isEmpty());em.addRoleAssertion(s,replacement,child,PERMANENT);assert(checker.getFromParentLabel(child).contains(s));
 strategy.nodeDestroyed(child);assert.equal(checker._labelCache.has(child),false);checker.clear();assert.equal(checker._setFactory.sizeInMemory(),0);
});
test('exact anywhere sweeps skip unchanged prefixes and recheck the changed suffix only',()=>{
 const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),nodes=Array.from({length:120},(_,index)=>node(NODE_TYPE.TREE_NODE,root,[P.internAtomicConcept('urn:blocking-suffix:'+index)]));
 class CountingChecker extends SingleDirectBlockingChecker {hashes=0;override blockingHashCode(target:Node):number{this.hashes++;return super.blockingHashCode(target);}}
 const checker=new CountingChecker(),strategy=new AnywhereBlocking(checker);strategy.initialize(tableau);strategy.computeBlocking(false);checker.hashes=0;
 for(let repeat=0;repeat<8;repeat++)strategy.computeBlocking(false);assert.equal(checker.hashes,0);
 em.addConceptAssertion(a,nodes.at(-1)!,PERMANENT);strategy.computeBlocking(false);assert(checker.hashes<=2,'an unchanged earlier node must not rebuild its blocker bucket');
});
test('incremental exact blocking matches full recomputation after fact, parent, activity and manual blocking changes',()=>{
 for(const pairwise of [false,true]){
  const {tableau,em,node}=fixture(),root=node(NODE_TYPE.NAMED_NODE),firstParent=node(NODE_TYPE.TREE_NODE,root,[a]),first=node(NODE_TYPE.TREE_NODE,firstParent,[b]),secondParent=node(NODE_TYPE.TREE_NODE,root,[a]),second=node(NODE_TYPE.TREE_NODE,secondParent,[b]),descendant=node(NODE_TYPE.TREE_NODE,second,[a]);
  const nodes=[root,firstParent,first,secondParent,second,descendant];em.addRoleAssertion(r,firstParent,first,PERMANENT);em.addRoleAssertion(r,secondParent,second,PERMANENT);
  const checker=()=>pairwise?new PairWiseDirectBlockingChecker():new SingleDirectBlockingChecker();const incremental=new AnywhereBlocking(checker());incremental.initialize(tableau);
  const snapshot=()=>nodes.map(value=>[value.isBlocked(),value.blocker?.nodeID??null,value.isDirectlyBlocked()]);
  const compare=()=>{incremental.computeBlocking(false);const actual=snapshot(),reference=new AnywhereBlocking(checker());reference.initialize(tableau);reference.computeBlocking(false);assert.deepEqual(actual,snapshot());reference.clear();};
  compare();compare();em.branchingPointPushed();em.addConceptAssertion(b,firstParent,PERMANENT);compare();em.addRoleAssertion(s,second,secondParent,PERMANENT);compare();
  secondParent.pruned=true;compare();secondParent.pruned=false;compare();em.backtrack();compare();
  second.parent=firstParent;compare();second.setBlocked(descendant,true);compare();em.clear();compare();incremental.clear();
 }
});
test('real exact blocking rollback releases cached labels before a destroyed node is pooled and reused',async()=>{
 const {Tableau}=await import('../../lib/tableau/Tableau.mjs'),{CreationOrderStrategy}=await import('../../lib/tableau/ExpansionStrategy.mjs'),{BranchingPoint}=await import('../../lib/tableau/BranchingPoint.mjs');
 for(const pairwise of [false,true]){
  const checker=pairwise?new PairWiseDirectBlockingChecker():new SingleDirectBlockingChecker(),strategy=new AnywhereBlocking(checker);
  const tableau=new Tableau({permanentDLOntology:new DLOntology({}),existentialExpansionStrategy:new CreationOrderStrategy(strategy)});
  const root=tableau.createNewNINode(PERMANENT),parent=tableau.createNewTreeNode(PERMANENT,root),first=tableau.createNewTreeNode(PERMANENT,parent),em=tableau.extensionManager;
  em.addConceptAssertion(a,parent,PERMANENT);em.addConceptAssertion(b,first,PERMANENT);em.addRoleAssertion(r,parent,first,PERMANENT);strategy.computeBlocking(false);
  tableau.pushBranchingPoint(new BranchingPoint(tableau));const temporary=tableau.createNewTreeNode(PERMANENT,parent);
  em.addConceptAssertion(b,temporary,PERMANENT);em.addRoleAssertion(r,parent,temporary,PERMANENT);strategy.computeBlocking(false);assert.equal(temporary.blocker,first);
  const old=checker.getAtomicConceptsLabel(temporary);tableau.backtrackTo(0);assert.equal(checker._labelCache.has(temporary),false);assert.equal(old.referenceCount,1);
  const pooled=tableau.createNewTreeNode(PERMANENT,parent);assert.equal(pooled,temporary);assert(checker.getAtomicConceptsLabel(pooled).isEmpty());strategy.computeBlocking(false);assert.equal(pooled.isBlocked(),false);
  em.addConceptAssertion(b,pooled,PERMANENT);em.addRoleAssertion(r,parent,pooled,PERMANENT);strategy.computeBlocking(false);assert.equal(pooled.blocker,first);strategy.clear();assert.equal(checker._setFactory.sizeInMemory(),0);
 }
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
