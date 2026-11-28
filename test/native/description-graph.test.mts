import assert from 'node:assert/strict';
import test from 'node:test';
import {DescriptionGraph,DescriptionGraphEdge,ExistsDescriptionGraph} from '../../lib/model/DescriptionGraph.mjs';
import {internAtomicConcept,internAtomicRole} from '../../lib/model/DLPredicate.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import type {DLClause} from '../../lib/model/DLClause.mjs';
import {createVariable,createIndividual} from '../../lib/model/Term.mjs';
import type {ModelTerm} from '../../lib/model/Term.mjs';
import type {Node} from '../../lib/tableau/Node.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
const a=internAtomicConcept('urn:graph:A'),b=internAtomicConcept('urn:graph:B'),r=internAtomicRole('urn:graph:r');
test('Ground graph facts reuse term nodes and retain their assertion dependency and core flag',async()=>{
 const {Tableau}=await import('../../lib/tableau/Tableau.mjs');
 const graph=new DescriptionGraph('urn:graph:ground',[a,b],[],new Set()),left=createIndividual('urn:graph:left'),right=createIndividual('urn:graph:right');
 const tableau=new Tableau({permanentDLOntology:new DLOntology({positiveFacts:[createAtom(graph,left,right)]})});
 const terms=new Map<ModelTerm,Node>(),ds=tableau.dependencySetFactory.create([2]);
 tableau.loadPositiveFact(terms,createAtom(graph,left,right),ds);
 const entries=tableau.extensionManager.getExtensionTable(3).getTuplesByPredicate(graph);
 assert.equal(entries.length,1);assert.deepEqual(entries[0]!.tuple,[graph,terms.get(left),terms.get(right)]);
 assert.deepEqual(entries[0]!.dependencySet.levels,[2]);assert.equal(entries[0]!.isCore,true);
 tableau.loadPositiveFact(terms,createAtom(graph,left,right),ds);assert.equal(terms.size,2);
 assert.equal(tableau.extensionManager.getExtensionTable(3).getTuplesByPredicate(graph).length,1);
});
test('Description graph start clauses retain every matching vertex in a disjunctive head',()=>{
 const graph=new DescriptionGraph('urn:graph:G',[a,b,a],[new DescriptionGraphEdge(r,0,1)],new Set([a,b])),clauses:DLClause[]=[];graph.produceStartDLClauses(clauses);
 assert.equal(clauses.length,2);const first=clauses[0]!,x=createVariable('X');assert.equal(first.getHeadLength(),2);assert.equal(first.bodyAtoms[0],createAtom(a,x));assert.equal(first.headAtoms[0]?.dlPredicate,ExistsDescriptionGraph.create(graph,0));assert.equal(first.headAtoms[1]?.dlPredicate,ExistsDescriptionGraph.create(graph,2));assert.equal(graph.getEdge(0).getAtomicRole(),r);
});
test('Graph predicates with the same name retain distinct identities in atoms, clauses and ontology registration',()=>{
 const first=new DescriptionGraph('urn:graph:G',[a,b],[],new Set([a])),second=new DescriptionGraph('urn:graph:G',[a,b],[],new Set([a])),x=createVariable('X'),y=createVariable('Y'),left=createAtom(first,x,y),right=createAtom(second,x,y);
 assert.notEqual(left,right);assert.notEqual(createDLClause([left],[]),createDLClause([right],[]));assert.equal(createAtom(first,x,y),left);
 const exists=ExistsDescriptionGraph.create(first,0);assert.equal(ExistsDescriptionGraph.create(first,0),exists);assert.notEqual(ExistsDescriptionGraph.create(second,0),exists);
 const ontology=new DLOntology({dlClauses:[createDLClause([createAtom(exists,x)],[]),createDLClause([right],[])]});assert.deepEqual(ontology.getAllDescriptionGraphs(),new Set([first,second]));
});
test('Description graph vertices, edge endpoints and existential positions are validated',()=>{
 assert.throws(()=>new DescriptionGraph('urn:graph:G',[a],[new DescriptionGraphEdge(r,0,1)],new Set([a])),RangeError);
 const graph=new DescriptionGraph('urn:graph:G',[a],[],new Set([a]));assert.throws(()=>ExistsDescriptionGraph.create(graph,1),RangeError);assert.throws(()=>graph.getAtomicConceptForVertex(-1),RangeError);assert.throws(()=>graph.getEdge(0),RangeError);
});

test('Graph tuple constraints merge matching positions using the real tableau saturation loop',async()=>{
 const {Tableau}=await import('../../lib/tableau/Tableau.mjs');
 const graph=new DescriptionGraph('urn:graph:merge',[a,b,a],[new DescriptionGraphEdge(r,0,1)],new Set([a])),clauses:DLClause[]=[];graph.produceStartDLClauses(clauses);
 const tableau=new Tableau({permanentDLOntology:new DLOntology({dlClauses:clauses})}),em=tableau.extensionManager,ds=tableau.dependencySetFactory.emptySet(),nodes=Array.from({length:7},()=>tableau.createNewNINode(ds)),[n1,n2,n3,n4,n5,n6,n7]=nodes;
 if(!n1||!n2||!n3||!n4||!n5||!n6||!n7)throw new Error('Missing graph fixture node');
 em.addTuple([graph,n1,n2,n3],ds,false);em.addTuple([graph,n4,n5,n6],ds,false);em.addTuple([graph,n1,n7,n6],ds,false);
 assert(em.containsTuple([graph,n1,n2,n3]));assert(em.containsTuple([graph,n4,n5,n6]));assert(tableau.runCalculus());
 assert.equal(n1.getCanonicalNode(),n4.getCanonicalNode());assert.equal(n2.getCanonicalNode(),n5.getCanonicalNode());assert.equal(n2.getCanonicalNode(),n7.getCanonicalNode());assert.equal(n3.getCanonicalNode(),n6.getCanonicalNode());
});
test('A graph node occupying two different vertex positions creates a clash with the source dependencies',async()=>{
 const {Tableau}=await import('../../lib/tableau/Tableau.mjs');
 const graph=new DescriptionGraph('urn:graph:clash',[a,b],[],new Set([a])),clauses:DLClause[]=[];graph.produceStartDLClauses(clauses);
 const tableau=new Tableau({permanentDLOntology:new DLOntology({dlClauses:clauses})}),ds=tableau.dependencySetFactory.create([2]),n=tableau.createNewNINode(ds);tableau.extensionManager.addTuple([graph,n,n],ds,true);
 tableau.extensionManager.propagateDeltaNew();assert(tableau.descriptionGraphManager.checkGraphConstraints());assert(tableau.extensionManager.containsClash());assert.deepEqual(tableau.extensionManager.getClashDependencySet()?.levels,[2]);
});

test('Graph start restrictions expand through CreationOrder into graph nodes, vertex concepts and role edges',async()=>{
 const {Tableau}=await import('../../lib/tableau/Tableau.mjs'),{CreationOrderStrategy}=await import('../../lib/tableau/ExpansionStrategy.mjs'),{AnywhereBlocking,PairWiseDirectBlockingChecker}=await import('../../lib/tableau/BlockingStrategy.mjs');
 const graph=new DescriptionGraph('urn:graph:expand',[a,b],[new DescriptionGraphEdge(r,0,1)],new Set([a])),clauses:DLClause[]=[];graph.produceStartDLClauses(clauses);
 const tableau=new Tableau({permanentDLOntology:new DLOntology({dlClauses:clauses}),existentialExpansionStrategy:new CreationOrderStrategy(new AnywhereBlocking(new PairWiseDirectBlockingChecker()))}),ds=tableau.dependencySetFactory.emptySet(),root=tableau.createNewNINode(ds);
 tableau.extensionManager.addConceptAssertion(a,root,ds,true);assert(tableau.runCalculus());
 const tuples=tableau.extensionManager.getExtensionTable(3).getTuplesByPredicate(graph);assert.equal(tuples.length,1);const tuple=tuples[0]!.tuple;assert.equal(tuple[1],root);const successor=tuple[2];if(successor===undefined)throw new Error('Missing graph successor');
 assert.equal(successor.nodeType,'GraphNode');assert(tableau.extensionManager.containsConceptAssertion(b,successor));assert(tableau.extensionManager.containsRoleAssertion(r,root,successor));assert(tableau.descriptionGraphManager.isSatisfied(ExistsDescriptionGraph.create(graph,0),root));assert.equal(root.hasUnprocessedExistentials(),false);
});
