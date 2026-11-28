import test from 'node:test';
import assert from 'node:assert/strict';
import {ExistentialExpansionManager} from '../../lib/tableau/ExistentialExpansionManager.mjs';
import type {ExistentialExpansionTableau} from '../../lib/tableau/ExistentialExpansionManager.mjs';
import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import type {DependencySet} from '../../lib/tableau/DependencySet.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createVariable} from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const a=P.internAtomicConcept('urn:ee:A'),b=P.internAtomicConcept('urn:ee:B'),r=P.internAtomicRole('urn:ee:r'),s=P.internAtomicRole('urn:ee:s'),f=P.internAtomicRole('urn:ee:f'),dataRange=P.internInternalDatatype('http://www.w3.org/2001/XMLSchema#integer');
const x=createVariable('eeX'),y=createVariable('eeY'),z=createVariable('eeZ');
function functionality(role:P.AtomicRole,inverse=false) {
  const first=inverse?createAtom(role,y,x):createAtom(role,x,y),second=inverse?createAtom(role,z,x):createAtom(role,x,z);
  return createDLClause([createAtom(new P.AnnotatedEquality(1,inverse?role.getInverse():role,P.THING),y,z,x)],[first,second]);
}
function fixture() {
  let em:ExtensionManager,level=0,nextId=2;
  const created:{node:Node;dependency:DependencySet}[]=[],root=new Node(1,NODE_TYPE.NAMED_NODE);
  const owner:ExtensionManagerOwner={needsThingExtension:false,needsRDFSLiteralExtension:false,getCurrentBranchingPoint:()=>({level}),mergingManager:{mergeNodes:()=>false},nominalIntroduction:null,
    tupleAdded:(table,tuple,dependency,isCore)=>{const predicate=tuple[0],node=tuple[1];assert(node);if(predicate instanceof P.AtLeastConcept||predicate instanceof P.AtLeastDataRange)node.addToUnprocessedExistentials(predicate);if(predicate instanceof P.AtomicConcept)node.numberOfPositiveAtomicConcepts++;if(predicate instanceof P.AtomicNegationConcept)node.numberOfNegatedAtomicConcepts++;em.detectClash(table,tuple,dependency,isCore);}};
  em=new ExtensionManager(owner);
  const tableau:ExistentialExpansionTableau={extensionManager:em,getCurrentBranchingPoint:()=>({level}),
    createNewTreeNode:(dependency,parent)=>{const node=new Node(nextId++,NODE_TYPE.TREE_NODE,parent);created.push({node,dependency});return node;},
    createNewConcreteNode:(dependency,parent)=>{const node=new Node(nextId++,NODE_TYPE.CONCRETE_NODE,parent);created.push({node,dependency});return node;}};
  return {em,root,created,manager:new ExistentialExpansionManager(tableau),setLevel:(next:number)=>{level=next;}};
}
test('normal object expansion creates inverse edges, target labels and every pairwise inequality with original dependencies',()=>{
  const {em,root,created,manager}=fixture(),restriction=P.internAtLeastConcept(3,r.getInverse(),a);em.addConceptAssertion(restriction,root,getDependencySet([4]));manager.doNormalExpansionConcept(restriction,root);
  assert.equal(created.length,3);for(const {node,dependency} of created){assert.equal(node.parent,root);assert.equal(node.nodeType,NODE_TYPE.TREE_NODE);assert.deepEqual(dependency.levels,[4]);assert.equal(em.containsRoleAssertion(r,node,root),true);assert.deepEqual(em.getConceptAssertionDependencySet(a,node)?.levels,[4]);assert.equal(em.binaryTable.isCore([a,node]),true);}
  assert.equal(em.ternaryTable.getTuplesByPredicate(P.INEQUALITY).length,3);for(const entry of em.ternaryTable.getTuplesByPredicate(P.INEQUALITY)){assert.deepEqual(entry.dependencySet.levels,[4]);assert.equal(entry.isCore,true);}assert.equal(manager.auxiliaryNodes.length,0);
});
test('normal data expansion creates concrete successors with range assertions and distinctness',()=>{
  const {em,root,created,manager}=fixture(),restriction=P.internAtLeastDataRange(2,r,dataRange);em.addConceptAssertion(restriction,root,getDependencySet([2]));manager.doNormalExpansionDataRange(restriction,root);
  assert.equal(created.length,2);for(const {node} of created){assert.equal(node.isAbstract(),false);assert.equal(node.parent,root);assert.equal(em.containsRoleAssertion(r,root,node),true);assert.deepEqual(em.getDataRangeAssertionDependencySet(dataRange,node)?.levels,[2]);}assert.equal(em.ternaryTable.getTuplesByPredicate(P.INEQUALITY).length,1);
});
test('functional super-role analysis reuses a sibling-role successor and unions edge and restriction dependencies',()=>{
  const {em,root,created,manager}=fixture(),successor=new Node(20,NODE_TYPE.NAMED_NODE),restriction=P.internAtLeastConcept(1,r,a);
  manager.updateFunctionalRoles(new DLOntology({dlClauses:[createDLClause([createAtom(f,x,y)],[createAtom(r,x,y)]),createDLClause([createAtom(f,x,y)],[createAtom(s,x,y)]),functionality(f)]}));
  em.addConceptAssertion(restriction,root,getDependencySet([1]));em.addRoleAssertion(s,root,successor,getDependencySet([3]));assert.equal(manager.tryFunctionalExpansion(restriction,root),true);assert.equal(created.length,0);
  assert.deepEqual(em.getRoleAssertionDependencySet(r,root,successor)?.levels,[1,3]);assert.deepEqual(em.getConceptAssertionDependencySet(a,successor)?.levels,[1,3]);assert(manager.functionalRoles.get(r)?.includes(s));
});
test('inverse functionality retrieves the opposite endpoint of a stored atomic role',()=>{
  const {em,root,created,manager}=fixture(),successor=new Node(20,NODE_TYPE.NAMED_NODE),restriction=P.internAtLeastConcept(1,r.getInverse(),a);
  manager.updateFunctionalRoles(new DLOntology({dlClauses:[functionality(r,true)]}));em.addConceptAssertion(restriction,root,getDependencySet([1]));em.addRoleAssertion(r,successor,root,getDependencySet([4]));
  assert.equal(manager.tryFunctionalExpansion(restriction,root),true);assert.deepEqual(em.getConceptAssertionDependencySet(a,successor)?.levels,[1,4]);assert.equal(created.length,0);assert(manager.declaredFunctionalRoles.has(r.getInverse()));
});
test('inverse inclusions propagate functionality and ontology replacement clears obsolete role analysis',()=>{
  const {em,root,manager}=fixture(),successor=new Node(20,NODE_TYPE.NAMED_NODE),restriction=P.internAtLeastConcept(1,r.getInverse(),a);
  manager.updateFunctionalRoles(new DLOntology({dlClauses:[createDLClause([createAtom(s,y,x)],[createAtom(r,x,y)]),functionality(s)]}));
  em.addConceptAssertion(restriction,root,getDependencySet([1]));em.addRoleAssertion(s,root,successor,getDependencySet([2]));assert.equal(manager.tryFunctionalExpansion(restriction,root),true);assert.deepEqual(em.getConceptAssertionDependencySet(a,successor)?.levels,[1,2]);
  manager.updateFunctionalRoles(new DLOntology({}));assert.equal(manager.functionalRoles.size,0);assert.equal(manager.declaredFunctionalRoles.size,0);assert.equal(manager.tryFunctionalExpansion(restriction,root),false);
});
test('a functional role clashes with a minimum cardinality above one using the restriction derivation',()=>{
  const {em,root,created,manager}=fixture(),restriction=P.internAtLeastConcept(2,r,a);manager.updateFunctionalRoles(new DLOntology({dlClauses:[functionality(r)]}));em.addConceptAssertion(restriction,root,getDependencySet([5]));
  assert.equal(manager.tryFunctionalExpansion(restriction,root),true);assert.deepEqual(em.getClashDependencySet()?.levels,[5]);assert.equal(created.length,0);
});
test('functional data expansion reuses a concrete successor and adds its range constraint',()=>{
  const {em,root,created,manager}=fixture(),successor=new Node(20,NODE_TYPE.CONCRETE_NODE),restriction=P.internAtLeastDataRange(1,r,dataRange);manager.updateFunctionalRoles(new DLOntology({dlClauses:[functionality(r)]}));
  em.addConceptAssertion(restriction,root,getDependencySet([2]));em.addRoleAssertion(r,root,successor,getDependencySet([6]));manager.expand(restriction,root);assert.equal(created.length,0);assert.deepEqual(em.getDataRangeAssertionDependencySet(dataRange,successor)?.levels,[2,6]);
});
test('absolute expansion checkpoints reopen every rolled-back restriction after skipped levels',()=>{
  const {em,root,manager,setLevel}=fixture(),first=P.internAtLeastConcept(1,r,a),second=P.internAtLeastConcept(1,r,b),third=P.internAtLeastConcept(2,r,a);
  for(const restriction of [first,second,third])em.addConceptAssertion(restriction,root,PERMANENT);
  manager.markExistentialProcessed(first,root);setLevel(1);manager.branchingPointPushed();manager.markExistentialProcessed(second,root);setLevel(4);manager.branchingPointPushed();manager.markExistentialProcessed(third,root);
  setLevel(1);manager.backtrack();assert.equal(manager.expandedExistentials.length,1);assert.equal(root.unprocessedExistentials.has(first),false);assert.equal(root.unprocessedExistentials.has(second),true);assert.equal(root.unprocessedExistentials.has(third),true);manager.clear();assert.equal(manager.expandedExistentials.length,0);assert.equal(manager.auxiliaryNodes.length,0);
});
test('normal expansion requires the source restriction assertion instead of creating dependency-free successors',()=>{
  const {root,created,manager}=fixture();assert.throws(()=>manager.doNormalExpansionConcept(P.internAtLeastConcept(1,r,a),root),/restriction.*assertion/i);assert.equal(created.length,0);
});
test('zero-cardinality expansion creates no successor or inequality',()=>{
  const {em,root,created,manager}=fixture(),restriction=P.internAtLeastConcept(0,r,a);em.addConceptAssertion(restriction,root,PERMANENT);manager.expand(restriction,root);assert.equal(created.length,0);assert.equal(em.ternaryTable.size,0);
});
