import test from 'node:test';
import assert from 'node:assert/strict';
import {HyperresolutionManager, DLClauseEvaluator, BodyAtomsSwapper, isPredicateWithExtension, normalizeAtom} from '../../lib/tableau/HyperresolutionManager.mjs';
import type {HyperresolutionTableau} from '../../lib/tableau/HyperresolutionManager.mjs';
import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {createVariable, createIndividual} from '../../lib/model/Term.mjs';
import type {ModelTerm} from '../../lib/model/Term.mjs';
import {GroundDisjunction,getHeader} from '../../lib/tableau/GroundDisjunction.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {DescriptionGraph,ExistsDescriptionGraph} from '../../lib/model/DescriptionGraph.mjs';
const a=P.internAtomicConcept('urn:hr:A'),b=P.internAtomicConcept('urn:hr:B'),c=P.internAtomicConcept('urn:hr:C'),d=P.internAtomicConcept('urn:hr:D'),r=P.internAtomicRole('urn:hr:r');
const x=createVariable('hrX'),y=createVariable('hrY'),z=createVariable('hrZ');
function fixture() {
  const owner:ExtensionManagerOwner={needsThingExtension:false,needsRDFSLiteralExtension:false,getCurrentBranchingPoint:()=>({level:0}),mergingManager:{mergeNodes:()=>false},nominalIntroduction:null};
  const extensionManager=new ExtensionManager(owner),termsToNodes=new Map<ModelTerm,Node>(),disjunctions:GroundDisjunction[]=[];
  const tableau:HyperresolutionTableau={extensionManager,termsToNodes,dependencySetFactory:new DependencySetFactory(),
    addCanonicalNodeDependencySet:(node,dependency)=>node.addCanonicalNodeDependencySet(dependency),addGroundDisjunction:(disjunction)=>{disjunctions.push(disjunction);}};
  return {tableau,extensionManager,termsToNodes,disjunctions};
}
test('native clause atom normalization swaps inverse endpoints exactly once and preserves ordinary identity',()=>{
  const inverse=createAtom(r.getInverse(),x,y),normalized=normalizeAtom(inverse);
  assert.equal(normalized,createAtom(r,y,x));assert.equal(normalizeAtom(normalized),normalized);
  assert.equal(isPredicateWithExtension(P.NODE_ID_LESS_EQUAL_THAN),false);assert.equal(isPredicateWithExtension(new P.NodeIDsAscendingOrEqual(3)),false);assert.equal(isPredicateWithExtension(a),true);
});
test('native body swapping keeps heads and schedules bound comparison atoms before regular joins',()=>{
  const role=createAtom(r,x,y),comparison=createAtom(P.NODE_ID_LESS_EQUAL_THAN,x,y),unary=createAtom(a,x);
  const clause=createDLClause([createAtom(b,y)],[unary,role,comparison]),swapper=new BodyAtomsSwapper(clause),swapped=swapper.getSwappedDLClause(1);
  assert.deepEqual(swapped.bodyAtoms,[role,comparison,unary]);assert.deepEqual(swapped.headAtoms,clause.headAtoms);
  assert.equal(swapper.getSwappedDLClause(0).bodyAtoms[0],unary);
});
test('native delta consumers join real extension tables and union both derivations',()=>{
  const {tableau,extensionManager:em}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),target=new Node(2,NODE_TYPE.NAMED_NODE);
  const manager=new HyperresolutionManager(tableau,[createDLClause([createAtom(b,y)],[createAtom(a,x),createAtom(r,x,y)])]);
  em.addConceptAssertion(a,root,getDependencySet([2]));em.addRoleAssertion(r,root,target,getDependencySet([4]));
  manager.applyDLClauses();assert.equal(em.containsConceptAssertion(b,target),false);em.propagateDeltaNew();manager.applyDLClauses();
  assert.deepEqual(em.getConceptAssertionDependencySet(b,target)?.levels,[2,4]);assert.equal(manager.numberOfEvaluators,2);assert.equal(manager.hasConsumersFor(a),true);assert.equal(manager.hasConsumersFor(c),false);
  em.propagateDeltaNew();manager.applyDLClauses();assert.equal(em.binaryTable.getTuplesByPredicate(b).length,1);manager.clear();
});
test('role delta dispatch skips absent endpoint concept guards and retains unguarded consumers',()=>{
 const {tableau,extensionManager:em}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),target=new Node(2,NODE_TYPE.NAMED_NODE);
 const clauses=Array.from({length:80},(_,index)=>createDLClause([createAtom(c,x)],[createAtom(r,x,y),createAtom(P.internAtomicConcept('urn:hr:missing:'+index),index%2===0?x:y)]));
 clauses.push(createDLClause([createAtom(b,x)],[createAtom(r,x,y),createAtom(a,y)]),createDLClause([createAtom(d,y)],[createAtom(r,x,y)]));
 const manager=new HyperresolutionManager(tableau,clauses);let roleEvaluations=0;
 for(const evaluator of manager.tupleConsumersByDeltaPredicate.get(r)??[]){const evaluate=evaluator.evaluate.bind(evaluator);evaluator.evaluate=(...args)=>{roleEvaluations++;evaluate(...args);};}
 em.addConceptAssertion(a,target,getDependencySet([2]));em.addRoleAssertion(r,root,target,getDependencySet([4]));em.propagateDeltaNew();manager.applyDLClauses();
 assert(em.containsConceptAssertion(b,root));assert(em.containsConceptAssertion(d,target));assert.equal(em.containsConceptAssertion(c,root),false);
 assert.deepEqual(em.getConceptAssertionDependencySet(b,root)?.levels,[2,4]);assert.equal(roleEvaluations,2);
});
test('a guard added after the role window still triggers the complete rule with its dependencies',()=>{
 const {tableau,extensionManager:em}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),target=new Node(2,NODE_TYPE.NAMED_NODE),manager=new HyperresolutionManager(tableau,[createDLClause([createAtom(b,x)],[createAtom(r,x,y),createAtom(a,y)])]);
 em.addRoleAssertion(r,root,target,getDependencySet([2]));em.propagateDeltaNew();manager.applyDLClauses();assert.equal(em.containsConceptAssertion(b,root),false);
 em.addConceptAssertion(a,target,getDependencySet([3]));em.propagateDeltaNew();manager.applyDLClauses();assert.deepEqual(em.getConceptAssertionDependencySet(b,root)?.levels,[2,3]);
});
test('a guard derived by a role consumer is picked up by the next concept-delta window',()=>{
 const {tableau,extensionManager:em}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),target=new Node(2,NODE_TYPE.NAMED_NODE),manager=new HyperresolutionManager(tableau,[createDLClause([createAtom(a,y)],[createAtom(r,x,y)]),createDLClause([createAtom(b,x)],[createAtom(r,x,y),createAtom(a,y)])]);
 em.addRoleAssertion(r,root,target,getDependencySet([2]));em.propagateDeltaNew();manager.applyDLClauses();assert(em.containsConceptAssertion(a,target));
 assert(em.hasDeltaNew());em.propagateDeltaNew();manager.applyDLClauses();assert.deepEqual(em.getConceptAssertionDependencySet(b,root)?.levels,[2]);
});
test('role guard dispatch preserves ground endpoints and repeated-variable matching',()=>{
 const {tableau,extensionManager:em,termsToNodes}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),target=new Node(2,NODE_TYPE.NAMED_NODE),individual=createIndividual('urn:hr:guard-ground');termsToNodes.set(individual,root);
 const manager=new HyperresolutionManager(tableau,[createDLClause([createAtom(b,y)],[createAtom(r,individual,y),createAtom(a,y)]),createDLClause([createAtom(c,x)],[createAtom(r,x,x),createAtom(a,x)])]);
 em.addConceptAssertion(a,target,getDependencySet([1]));em.addRoleAssertion(r,root,target,getDependencySet([2]));em.addRoleAssertion(r,target,target,getDependencySet([3]));em.propagateDeltaNew();manager.applyDLClauses();
 assert.deepEqual(em.getConceptAssertionDependencySet(b,target)?.levels,[1,2]);assert.deepEqual(em.getConceptAssertionDependencySet(c,target)?.levels,[1,3]);assert.equal(em.containsConceptAssertion(c,root),false);
});
test('native recursive matching unwinds bindings after rejected repeated-variable candidates',()=>{
  const {tableau,extensionManager:em}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),first=new Node(2,NODE_TYPE.NAMED_NODE),second=new Node(3,NODE_TYPE.NAMED_NODE);
  em.addRoleAssertion(r,root,first,getDependencySet([2]));em.addRoleAssertion(r,root,second,getDependencySet([3]));em.addRoleAssertion(r,second,second,getDependencySet([4]));
  const clause=createDLClause([createAtom(b,y)],[createAtom(a,x),createAtom(r,x,y),createAtom(r,y,y)]);
  const evaluator=new DLClauseEvaluator(tableau,clause,[clause]);evaluator.evaluate([a,root],getDependencySet([1]));
  assert.equal(em.containsConceptAssertion(b,first),false);assert.deepEqual(em.getConceptAssertionDependencySet(b,second)?.levels,[1,3,4]);
});
test('native ground-term matching resolves canonical nodes and ignores unknown or unbound arguments',()=>{
  const {tableau,extensionManager:em,termsToNodes}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),original=new Node(2,NODE_TYPE.TREE_NODE),target=new Node(3,NODE_TYPE.NAMED_NODE),term=createIndividual('urn:hr:individual');
  original.mergedInto=root;original.mergedIntoDependencySet=getDependencySet([7]);termsToNodes.set(term,original);
  const clause=createDLClause([createAtom(b,y)],[createAtom(r,term,y)]),evaluator=new DLClauseEvaluator(tableau,clause,[clause]);
  evaluator.evaluate([r,root,target],getDependencySet([1]));assert.equal(em.containsConceptAssertion(b,target),true);
  const unknown=createIndividual('urn:hr:missing'),missing=createDLClause([createAtom(c,y)],[createAtom(r,unknown,y)]);
  new DLClauseEvaluator(tableau,missing,[missing]).evaluate([r,root,target],PERMANENT);assert.equal(em.containsConceptAssertion(c,target),false);
  const unsafe=createDLClause([createAtom(d,z)],[createAtom(a,x)]);new DLClauseEvaluator(tableau,unsafe,[unsafe]).evaluate([a,root],PERMANENT);assert.equal(em.binaryTable.getTuplesByPredicate(d).length,0);
});
test('native node-id pseudo atoms admit strict ascending or all equal bindings without adding dependencies',()=>{
  for(const [ids,expected] of [[[1,2,3],true],[[2,2,2],true],[[1,1,2],false],[[3,2,1],false]] satisfies [number[],boolean][]) {
    const {tableau,extensionManager:em}=fixture(),byId=new Map<number,Node>(),nodes=ids.map(id=>{let node=byId.get(id);if(!node){node=new Node(id,NODE_TYPE.NAMED_NODE);byId.set(id,node);}return node;});const n0=nodes[0],n1=nodes[1],n2=nodes[2];assert(n0&&n1&&n2);
    em.addRoleAssertion(r,n1,n2,getDependencySet([2]));
    const clause=createDLClause([createAtom(b,z)],[createAtom(r,x,y),createAtom(r,y,z),createAtom(new P.NodeIDsAscendingOrEqual(3),x,y,z),createAtom(P.NODE_ID_LESS_EQUAL_THAN,x,z)]);
    new DLClauseEvaluator(tableau,clause,[clause]).evaluate([r,n0,n1],getDependencySet([1]));assert.equal(em.containsConceptAssertion(b,n2),expected);
    if(expected)assert.deepEqual(em.getConceptAssertionDependencySet(b,n2)?.levels,[1,2]);
  }
});
test('native shared-body compilation derives Horn heads and unsatisfied ground disjunctions from one evaluator',()=>{
  const {tableau,extensionManager:em,disjunctions}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),body=[createAtom(a,x)];
  const manager=new HyperresolutionManager(tableau,new Set([createDLClause([createAtom(b,x)],body),createDLClause([createAtom(c,x),createAtom(d,x)],body)]));
  em.addConceptAssertion(a,root,getDependencySet([3]));em.propagateDeltaNew();manager.applyDLClauses();assert.equal(manager.numberOfEvaluators,1);
  assert.equal(em.containsConceptAssertion(b,root),true);assert.equal(disjunctions.length,1);assert.deepEqual(disjunctions[0]?.getDependencySet().levels,[3]);
  assert.equal(disjunctions[0]?.getArgument(0,0),root);assert.equal(disjunctions[0]?.getDLPredicate(1),d);
  em.addConceptAssertion(c,root,PERMANENT);manager.applyDLClauses();assert.equal(disjunctions.length,1);
});
test('learned disjunction headers are shared within one manager and isolated between managers',()=>{
 const clause=createDLClause([createAtom(b,x),createAtom(c,x)],[createAtom(a,x)]),first=fixture(),second=fixture(),one=new Node(1,NODE_TYPE.NAMED_NODE),two=new Node(2,NODE_TYPE.NAMED_NODE);
 const manager=new HyperresolutionManager(first.tableau,[clause]);first.extensionManager.addConceptAssertion(a,one,PERMANENT);first.extensionManager.addConceptAssertion(a,two,PERMANENT);first.extensionManager.propagateDeltaNew();manager.applyDLClauses();
 const header=first.disjunctions[0]!.getHeader();assert.equal(first.disjunctions[1]!.getHeader(),header);header.increaseNumberOfBacktrackings(0);assert.deepEqual(header.getSortedDisjunctIndexes(),[1,0]);manager.clear();assert.deepEqual(header.getSortedDisjunctIndexes(),[1,0]);
 const other=new HyperresolutionManager(second.tableau,[clause]);second.extensionManager.addConceptAssertion(a,one,PERMANENT);second.extensionManager.propagateDeltaNew();other.applyDLClauses();
 assert.notEqual(second.disjunctions[0]!.getHeader(),header);assert.deepEqual(second.disjunctions[0]!.getHeader().getSortedDisjunctIndexes(),[0,1]);
});
test('same-name graph predicates do not merge different clause bodies or derive unrelated heads',()=>{
 const first=new DescriptionGraph('urn:hr:same-graph',[a],[],new Set([a])),second=new DescriptionGraph('urn:hr:same-graph',[a],[],new Set([a])),left=ExistsDescriptionGraph.create(first,0),right=ExistsDescriptionGraph.create(second,0),{tableau,extensionManager:em}=fixture(),node=new Node(1,NODE_TYPE.NAMED_NODE);
 const manager=new HyperresolutionManager(tableau,[createDLClause([createAtom(b,x)],[createAtom(left,x)]),createDLClause([createAtom(c,x)],[createAtom(right,x)])]);
 em.addAssertion(left,node,PERMANENT);em.propagateDeltaNew();manager.applyDLClauses();assert(em.containsConceptAssertion(b,node));assert.equal(em.containsConceptAssertion(c,node),false);
});
test('native empty-head consequences produce the original dependency clash and stop later heads',()=>{
  const {tableau,extensionManager:em}=fixture(),root=new Node(1,NODE_TYPE.NAMED_NODE),clause=createDLClause([],[createAtom(a,x)]);
  const evaluator=new DLClauseEvaluator(tableau,clause,[clause,createDLClause([createAtom(b,x)],clause.bodyAtoms)]);
  evaluator.evaluate([a,root],getDependencySet([5]));assert.deepEqual(em.getClashDependencySet()?.levels,[5]);assert.equal(em.containsConceptAssertion(b,root),false);
});
test('native delta application skips inactive tuple nodes and accepts later active windows',()=>{
  const {tableau,extensionManager:em}=fixture(),pruned=new Node(1,NODE_TYPE.TREE_NODE),live=new Node(2,NODE_TYPE.NAMED_NODE);
  const manager=new HyperresolutionManager(tableau,[createDLClause([createAtom(b,x)],[createAtom(a,x)])]);
  em.addConceptAssertion(a,pruned,PERMANENT);em.propagateDeltaNew();pruned.pruned=true;manager.applyDLClauses();assert.equal(em.binaryTable.getTuplesByPredicate(b).length,0);
  em.addConceptAssertion(a,live,PERMANENT);em.propagateDeltaNew();manager.applyDLClauses();assert.equal(em.containsConceptAssertion(b,live),true);
});
test('native extension-demand flags reflect builtin delta consumers',()=>{
  const {tableau}=fixture(),manager=new HyperresolutionManager(tableau,[P.THING,P.INTERNAL_NAMED,P.RDFS_LITERAL].map(predicate=>createDLClause([createAtom(a,x)],[createAtom(predicate,x)])));
  assert.equal(manager.needsThingExtension,true);assert.equal(manager.needsNamedExtension,true);assert.equal(manager.needsRDFSLiteralExtension,true);assert.deepEqual(manager.deltaArities,[2]);
});

test('grounded Horn tuples preserve every graph arity, canonical constants and independent stored arguments through rollback',()=>{
 const {tableau,extensionManager:em,termsToNodes}=fixture(),first=new Node(1,NODE_TYPE.NAMED_NODE),second=new Node(2,NODE_TYPE.NAMED_NODE),alias=new Node(3,NODE_TYPE.TREE_NODE),constant=createIndividual('urn:hr:tuple-constant');
 alias.mergedInto=second;alias.mergedIntoDependencySet=getDependencySet([7]);termsToNodes.set(constant,alias);
 tableau.coreVariables=(_clause,variables)=>variables.map(()=>false);
 // DescriptionGraphManager prepares each graph table before model branching.
 for(let arity=0;arity<=7;arity++)em.getExtensionTable(arity+1);
 em.branchingPointPushed();
 for(let arity=0;arity<=7;arity++){
  const graph=new DescriptionGraph('urn:hr:ground-tuple:'+arity,Array.from({length:arity},()=>a),[],new Set());
  const terms=Array.from({length:arity},(_,index)=>index%2===0?x:constant),clause=createDLClause([createAtom(graph,...terms)],[createAtom(a,x)]),evaluator=new DLClauseEvaluator(tableau,clause,[clause]);
  evaluator.evaluate([a,first],getDependencySet([2]));
  const table=em.getExtensionTable(arity+1),stored=table.getTuplesByPredicate(graph)[0];assert(stored);
  const expected=[graph,...terms.map(term=>term===x?first:second)];assert.deepEqual(stored.tuple,expected);assert.deepEqual(stored.dependencySet.levels,[2]);assert.equal(stored.isCore,arity!==1);
  evaluator.evaluate([a,second],getDependencySet([4]));
  assert.deepEqual(stored.tuple,expected,'A later match must not overwrite a previously stored grounding buffer');
  assert.equal(table.getTuplesByPredicate(graph).length,arity===0?1:2);
  if(arity>0){const later=table.getTuplesByPredicate(graph)[1];assert(later);assert.deepEqual(later.tuple,[graph,...terms.map(()=>second)]);assert.deepEqual(later.dependencySet.levels,[4]);}
 }
 em.backtrack();for(const table of em.tables.values())assert.equal(table.size,0);
});

test('stored disjunction buffers preserve mixed arities, canonical constants, per-match core flags and argument order',()=>{
 const {tableau,extensionManager:em,termsToNodes,disjunctions}=fixture(),first=new Node(1,NODE_TYPE.NAMED_NODE),second=new Node(2,NODE_TYPE.NAMED_NODE),third=new Node(3,NODE_TYPE.NAMED_NODE),alias=new Node(4,NODE_TYPE.TREE_NODE),constant=createIndividual('urn:hr:disjunction-constant');
 alias.mergedInto=second;alias.mergedIntoDependencySet=PERMANENT;termsToNodes.set(constant,alias);
 tableau.coreVariables=(_clause,_variables,values)=>values.map(value=>value===third);
 const equality=new P.AnnotatedEquality(2,r,a);
 const clause=createDLClause([createAtom(b,x),createAtom(r,x,constant),createAtom(equality,x,constant,x),createAtom(d,x)],[createAtom(a,x)]),evaluator=new DLClauseEvaluator(tableau,clause,[clause]);
 em.addConceptAssertion(a,first,getDependencySet([2]));evaluator.evaluate([a,first],getDependencySet([2]));const one=disjunctions[0];assert(one);
 const arguments1=[first,first,second,first,second,first,first];
 assert.deepEqual(one.arguments,arguments1);assert.deepEqual(one.isCoreFlags,[false,true,true,false]);assert.deepEqual(one.getDependencySet().levels,[2]);assert.equal(one.getNumberOfDisjuncts(),4);
 em.addConceptAssertion(a,third,getDependencySet([4]));evaluator.evaluate([a,third],getDependencySet([4]));const two=disjunctions[1];assert(two);
 assert.equal(one.header,two.header);assert.deepEqual(one.arguments,arguments1);assert.deepEqual(one.isCoreFlags,[false,true,true,false]);
 assert.deepEqual(two.arguments,[third,third,second,third,second,third,third]);assert.deepEqual(two.isCoreFlags,[true,true,true,true]);assert.deepEqual(two.getDependencySet().levels,[4]);
 assert.equal(one.isSatisfied(tableau),false);one.addDisjunctToTableau(tableau,1,getDependencySet([6]));assert(em.containsRoleAssertion(r,first,second));assert.equal(one.isSatisfied(tableau),true);
 one.addDisjunctToTableau(tableau,0,getDependencySet([8]));assert.equal(two.isSatisfied(tableau),false);assert.equal(em.binaryTable.isCore([b,first]),false);
});

test('unsupported disjunct layouts are rejected by satisfaction and branch assertion rather than silently remaining unsatisfied',()=>{
 const {tableau}=fixture(),node=new Node(1,NODE_TYPE.NAMED_NODE);
 for(const arity of [0,3,5]){
  const graph=new DescriptionGraph('urn:hr:unsupported-disjunct:'+arity,Array.from({length:arity},()=>a),[],new Set());
  const disjunction=new GroundDisjunction(getHeader([{dlPredicate:graph,arity}]),Array.from({length:arity},()=>node),PERMANENT);
  assert.throws(()=>disjunction.isSatisfied(tableau),/Unsupported disjunct arity/);
  assert.throws(()=>disjunction.addDisjunctToTableau(tableau,0,PERMANENT),/Unsupported disjunct arity/);
 }
});
