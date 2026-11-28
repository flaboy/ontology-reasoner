// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceGraphFixture, loadOntologyWithAxioms, assertTrue, assertSame} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/GraphTest.java:19
sourceTest({"id":"org.semanticweb.HermiT.tableau.GraphTest#testGraphMerging()","file":"src/test/java/org/semanticweb/HermiT/tableau/GraphTest.java","startLine":19,"endLine":68,"sha256":"e53902413d087b35b7f51d3e40cab549086ddab3bc6b30da41432c630be3faa5","assertions":15,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const {G,E,getTableau,AtomicConcept,assertLabel}=sourceGraphFixture();
const graph=G(['A','B','C'],[E('R',0,1),E('R',1,2)],['A','B','C']);
const descriptionGraphs=new Set([graph]);
loadOntologyWithAxioms('');
const tableau=getTableau(descriptionGraphs);tableau.clear();
const extensionManager=tableau.extensionManager,emptySet=tableau.dependencySetFactory.emptySet();
const n1=tableau.createNewNINode(emptySet),n2=tableau.createNewNINode(emptySet),n3=tableau.createNewNINode(emptySet),n4=tableau.createNewNINode(emptySet),n5=tableau.createNewNINode(emptySet),n6=tableau.createNewNINode(emptySet);
const r=AtomicConcept.create('R'),s=AtomicConcept.create('S');
extensionManager.addTuple([graph,n1,n2,n3],emptySet,false);
extensionManager.addTuple([graph,n4,n5,n6],emptySet,false);
extensionManager.addConceptAssertion(r,n1,emptySet,false);
extensionManager.addConceptAssertion(s,n6,emptySet,false);
const n7=tableau.createNewNINode(emptySet);
extensionManager.addTuple([graph,n1,n7,n6],emptySet,false);
assertTrue(extensionManager.containsTuple([graph,n1,n2,n3]));
assertTrue(extensionManager.containsTuple([graph,n4,n5,n6]));
assertTrue(extensionManager.containsTuple([graph,n1,n7,n6]));
assertTrue(tableau.runCalculus());
assertSame(n1,n1.getCanonicalNode());assertSame(n7,n2.getCanonicalNode());assertSame(n6,n3.getCanonicalNode());assertSame(n1,n4.getCanonicalNode());assertSame(n7,n5.getCanonicalNode());assertSame(n6,n6.getCanonicalNode());assertSame(n7,n7.getCanonicalNode());
assertLabel(tableau,n1,r);assertLabel(tableau,n5);assertLabel(tableau,n6,s);
assertTrue(extensionManager.containsTuple([graph,n1,n7,n6]));

});

// src/test/java/org/semanticweb/HermiT/tableau/GraphTest.java:105
sourceTest({"id":"org.semanticweb.HermiT.tableau.GraphTest#testGraph1()","file":"src/test/java/org/semanticweb/HermiT/tableau/GraphTest.java","startLine":105,"endLine":123,"sha256":"ba56ee2674541ebdfd2c5cb7dc70a6646a8398919b441c3cf396b4443fcddbe0","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const {G,E,getReasoner}=sourceGraphFixture();
const graphs=new Set([G(["A", "B", "C", "A"],[E("R",0,1),E("R",3,2)],["A"])]);
loadOntologyWithAxioms("SubClassOf(:A ObjectSomeValuesFrom(:S :A))SubClassOf(:A ObjectSomeValuesFrom(:S :D))SubClassOf(:B ObjectSomeValuesFrom(:T :A))SubClassOf(:C ObjectSomeValuesFrom(:T :A))FunctionalObjectProperty(:S)ClassAssertion(:A :i)");
const reasoner=getReasoner(graphs,{directBlockingType:'PAIR_WISE',blockingStrategyType:'ANYWHERE',existentialStrategyType:'CREATION_ORDER'});
assertTrue(reasoner.isConsistent());

});
