import test from 'node:test';
import assert from 'node:assert/strict';
import {InequalityGroups} from '../../lib/tableau/InequalityGroups.mjs';
import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {Node,NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {PERMANENT,getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {DatalogEngine,ConjunctiveQuery} from '../../lib/index.mjs';
import {createIndividual,createVariable} from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const nodes=(count:number)=>Array.from({length:count},(_,index)=>new Node(index+1,NODE_TYPE.NAMED_NODE));
const required=(values:readonly Node[],index:number)=>{const node=values[index];assert(node);return node;};
test('60,000 object witnesses store one linear group and retain original ordered pair derivations',()=>{
 const members=nodes(60000),groups=new InequalityGroups(),first=required(members,0),last=required(members,59999);groups.add(members,getDependencySet([2]));
 assert.equal(groups.groupCount,1);assert.equal(groups.membershipCount,60000);assert.deepEqual(groups.pair(first,last)?.dependency.levels,[2]);assert.equal(groups.pair(last,first),null);
 assert.equal([...groups.iterate([first,last])].length,1);assert.equal([...groups.iterate([first,first])].length,0);assert.throws(()=>groups.add([first,first],PERMANENT));groups.clear();assert.equal(groups.membershipCount,0);
});
test('overlapping groups enumerate each fact once and deltas retain the first available derivation',()=>{
 const [a,b,c]=nodes(3);assert(a&&b&&c);const groups=new InequalityGroups();groups.add([a,b],getDependencySet([2]));groups.propagate();assert.equal([...groups.iterate([],'DELTA_OLD')].length,1);
 groups.add([a,b,c],getDependencySet([4]));groups.propagate();assert.equal([...groups.iterate()].length,3);assert.deepEqual(groups.pair(a,b)?.dependency.levels,[2]);assert.equal([...groups.iterate([],'DELTA_OLD')].length,2);
 groups.propagate();assert.equal([...groups.iterate([],'DELTA_OLD')].length,0);
});
test('renaming clique members preserves dependencies and absolute rollback removes aliases and later groups',()=>{
 const [a,b,c,external]=nodes(4);assert(a&&b&&c&&external);const groups=new InequalityGroups();groups.add([a,b],getDependencySet([1]));groups.propagate();groups.checkpoint(0);
 assert.equal(groups.transfer(a,external,getDependencySet([3])),null);assert.deepEqual(groups.pair(external,b)?.dependency.levels,[1,3]);
 assert.deepEqual(groups.transfer(external,b,getDependencySet([5]))?.levels,[1,3,5]);
 groups.checkpoint(4);groups.add([b,c],getDependencySet([4]));groups.backtrack(0);assert.equal(groups.pair(external,b),null);assert.equal(groups.pair(b,c),null);assert.deepEqual(groups.pair(a,b)?.dependency.levels,[1]);assert.equal(groups.membershipCount,2);assert.throws(()=>groups.transfer(a,new Node(10,NODE_TYPE.CONCRETE_NODE),PERMANENT),/concrete node/);
});
test('actual large expansion creates compact inequalities and an attempted member merge clashes without forgetting distinctness',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,root=tableau.createNewNamedNode(PERMANENT),r=P.internAtomicRole('urn:clique:r'),restriction=P.internAtLeastConcept(100,r,P.THING);
 em.addConceptAssertion(restriction,root,getDependencySet([2]));tableau.existentialExpansionManager.expand(restriction,root);
 const edges=em.ternaryTable.retrieve(r,[root,null]),left=edges[0]?.tuple[2],right=edges[99]?.tuple[2];assert(left&&right);assert.equal(edges.length,100);assert.equal(em.ternaryTable.groups.membershipCount,100);assert.equal(em.ternaryTable.size,100);
 assert(em.containsAssertion(P.INEQUALITY,left,right));assert.deepEqual(em.getAssertionDependencySet(P.INEQUALITY,left,right)?.levels,[2]);assert.equal(em.ternaryTable.retrieve(P.INEQUALITY,[left,right]).length,1);
 tableau.mergingManager.mergeNodes(left,right,getDependencySet([5]));assert.deepEqual(em.getClashDependencySet()?.levels,[2,5]);assert(left.isActive()&&right.isActive());
});
test('tableau merging transfers group constraints, rollback restores them before node reuse, and views include late aliases',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,a=tableau.createNewNamedNode(PERMANENT),b=tableau.createNewNamedNode(PERMANENT),external=tableau.createNewNamedNode(PERMANENT);
 em.addObjectInequalityGroup([a,b],getDependencySet([1]));em.propagateDeltaNew();const branch=new BranchingPoint(tableau);tableau.pushBranchingPoint(branch);
 tableau.mergingManager.mergeNodes(a,external,getDependencySet([3]));const canonical=a.getCanonicalNode();assert.equal(canonical,external);assert(em.containsAssertion(P.INEQUALITY,external,b));assert.deepEqual(em.getAssertionDependencySet(P.INEQUALITY,external,b)?.levels,[1,3]);
 em.propagateDeltaNew();assert.equal(em.ternaryTable.retrieveView('DELTA_OLD',P.INEQUALITY,[external,b]).length,1);
 tableau.backtrackTo(branch.level);assert(a.isActive());assert.equal(em.containsAssertion(P.INEQUALITY,external,b),false);assert(em.containsAssertion(P.INEQUALITY,a,b));
 const later=new BranchingPoint(tableau);tableau.pushBranchingPoint(later);const fresh=tableau.createNewNamedNode(PERMANENT);em.addObjectInequalityGroup([a,fresh],PERMANENT);tableau.backtrackTo(later.level);const reused=tableau.createNewNamedNode(PERMANENT);assert.equal(reused,fresh);assert.equal(em.containsAssertion(P.INEQUALITY,a,reused),false);
});
test('inequality delta consumers and a concept arriving later both match compact facts through ordinary hyperresolution',()=>{
 const x=createVariable('cliqueX'),y=createVariable('cliqueY'),A=P.internAtomicConcept('urn:clique:A'),B=P.internAtomicConcept('urn:clique:B');
 const clause=createDLClause([createAtom(B,x)],[createAtom(P.INEQUALITY,x,y),createAtom(A,y)]),tableau=new Tableau({permanentDLOntology:new DLOntology({dlClauses:[clause]})}),em=tableau.extensionManager,a=tableau.createNewNamedNode(PERMANENT),b=tableau.createNewNamedNode(PERMANENT);
 em.addObjectInequalityGroup([a,b],getDependencySet([2]));em.propagateDeltaNew();tableau.permanentHyperresolutionManager.applyDLClauses();assert.equal(em.containsConceptAssertion(B,a),false);
 em.addConceptAssertion(A,b,getDependencySet([4]));em.propagateDeltaNew();tableau.permanentHyperresolutionManager.applyDLClauses();assert.deepEqual(em.getConceptAssertionDependencySet(B,a)?.levels,[2,4]);
});

test('adding an already compact inequality preserves its first derivation and does not create a physical duplicate',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,a=tableau.createNewNamedNode(PERMANENT),b=tableau.createNewNamedNode(PERMANENT);
 em.addObjectInequalityGroup([a,b],getDependencySet([1]));assert.equal(em.addAssertion(P.INEQUALITY,a,b,getDependencySet([5])),false);
 assert.deepEqual(em.getTupleDependencySet([P.INEQUALITY,a,b])?.levels,[1]);assert.equal(em.ternaryTable.size,0);assert.equal(em.ternaryTable.getEntry([P.INEQUALITY,a,b])?.index,-1);assert(em.ternaryTable.isCore([P.INEQUALITY,a,b]));
});

test('conjunctive queries retrieve the ordered compact inequality relation, including ground bindings',()=>{
 const A=P.internAtomicConcept('urn:clique:query:A'),a=createIndividual('urn:clique:query:a'),b=createIndividual('urn:clique:query:b'),c=createIndividual('urn:clique:query:c');
 const engine=new DatalogEngine(new DLOntology({positiveFacts:[a,b,c].map(term=>createAtom(A,term)),hasNominals:true}));assert(engine.materialize());assert(engine.extensionManager);
 const members=[a,b,c].map(term=>{const node=engine.termsToNodes.get(term);assert(node);return node;});engine.extensionManager.addObjectInequalityGroup(members,PERMANENT);
 const x=createVariable('cliqueQueryX'),y=createVariable('cliqueQueryY');
 const all=new ConjunctiveQuery(engine,[createAtom(P.INEQUALITY,x,y)],[x,y]);assert.deepEqual(all.getAnswers().map(row=>row.map(String)),[[String(a),String(b)],[String(a),String(c)],[String(b),String(c)]]);
 assert.deepEqual(new ConjunctiveQuery(engine,[createAtom(P.INEQUALITY,x,c)],[x]).getAnswers().map(row=>row.map(String)),[[String(a)],[String(b)]]);
 assert.deepEqual(new ConjunctiveQuery(engine,[createAtom(P.INEQUALITY,c,x)],[x]).getAnswers(),[]);
});

test('rule saturation uses the live consumer membership view without enumerating or copying the compiled key set',()=>{
 const x=createVariable('consumerX'),A=P.internAtomicConcept('urn:clique:consumerA'),B=P.internAtomicConcept('urn:clique:consumerB');
 const tableau=new Tableau({permanentDLOntology:new DLOntology({dlClauses:[createDLClause([createAtom(B,x)],[createAtom(A,x)])]})}),em=tableau.extensionManager,node=tableau.createNewNamedNode(PERMANENT);
 tableau.permanentHyperresolutionManager.tupleConsumersByDeltaPredicate.keys=()=>{throw new Error('Consumer keys must not be copied per saturation step');};
 em.addConceptAssertion(A,node,getDependencySet([3]));em.propagateDeltaNew();tableau.permanentHyperresolutionManager.applyDLClauses();assert.deepEqual(em.getConceptAssertionDependencySet(B,node)?.levels,[3]);
});
