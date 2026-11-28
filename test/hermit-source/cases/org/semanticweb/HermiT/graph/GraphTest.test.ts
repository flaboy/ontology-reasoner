// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceGraphFixture, loadOntologyWithAxioms, assertFalse, assertTrue} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/graph/GraphTest.java:103
sourceTest({"id":"org.semanticweb.HermiT.graph.GraphTest#testContradictionOnGraph()","file":"src/test/java/org/semanticweb/HermiT/graph/GraphTest.java","startLine":103,"endLine":123,"sha256":"d2f9e287168bddc83aaf996050182e387713108e472fa2ea5fd3d56ccbbc1e05","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const {G,E,getReasonerTableau,Individual,AtomicRole,Atom}=sourceGraphFixture();
const graph=G(["file:/c/test.owl#A","file:/c/test.owl#B"],[E("file:/c/test.owl#R",0,1)],["file:/c/test.owl#A","file:/c/test.owl#B"]);
const graphs=new Set([graph]);loadOntologyWithAxioms("ClassAssertion(:A :a) ClassAssertion(:B :b) DisjointClasses(:A :B) ObjectPropertyAssertion(:r :a :b)DLSafeRule(Body(ObjectPropertyAtom(:R Variable(:x) Variable(:y))) Head(SameIndividualAtom(Variable(:x) Variable(:y))))");
const tableau=getReasonerTableau(graphs),i1=Individual.create('i1'),i2=Individual.create('i2'),r=AtomicRole.create("file:/c/test.owl#R");
const positiveFacts=new Set([Atom.create(graph,i1,i2),Atom.create(r,i1,i2)]);
assertFalse(tableau.isSatisfiable({loadPermanentABox:false,loadAdditionalABox:false,perTestPositiveFactsNoDependency:positiveFacts,reasoningTaskDescription:'isABoxSatisfiable()'}));

});

// src/test/java/org/semanticweb/HermiT/graph/GraphTest.java:125
sourceTest({"id":"org.semanticweb.HermiT.graph.GraphTest#testGraph1()","file":"src/test/java/org/semanticweb/HermiT/graph/GraphTest.java","startLine":125,"endLine":140,"sha256":"812c4e2ec47a5aa522351c1fc49d1eefd00e3ee3e5774a8ea89a8e7ad14988d6","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const {G,E,getReasonerTableau}=sourceGraphFixture();
const graphs=new Set([G(["file:/c/test.owl#A", "file:/c/test.owl#B", "file:/c/test.owl#C", "file:/c/test.owl#A"],[E("file:/c/test.owl#R",0,1),E("file:/c/test.owl#R",3,2)],["file:/c/test.owl#A"])]);
loadOntologyWithAxioms("SubClassOf(:A ObjectSomeValuesFrom(:S :A))SubClassOf(:A ObjectSomeValuesFrom(:S :D))SubClassOf(:B ObjectSomeValuesFrom(:T :A))SubClassOf(:C ObjectSomeValuesFrom(:T :A))FunctionalObjectProperty(:S)ClassAssertion(:A :i)");
assertTrue(getReasonerTableau(graphs).isSatisfiable({loadPermanentABox:true,loadAdditionalABox:true,reasoningTaskDescription:'isABoxSatisfiable()'}));

});

// src/test/java/org/semanticweb/HermiT/graph/GraphTest.java:142
sourceTest({"id":"org.semanticweb.HermiT.graph.GraphTest#testGraph2()","file":"src/test/java/org/semanticweb/HermiT/graph/GraphTest.java","startLine":142,"endLine":172,"sha256":"03b62127ca0812675dbf37a3fff670f07b5cfd97f7df3612dc3d91a3f4939248","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const {G,E,getReasonerTableau,Individual,AtomicConcept,Atom}=sourceGraphFixture();
const graphs=new Set([G(["file:/c/test.owl#LP", "file:/c/test.owl#RP", "file:/c/test.owl#P", "file:/c/test.owl#P"],[E("file:/c/test.owl#S",0,1),E("file:/c/test.owl#R",0,2),E("file:/c/test.owl#R",1,3)],["file:/c/test.owl#P"])]);
loadOntologyWithAxioms("SubClassOf(:A ObjectSomeValuesFrom(:T :P))SubClassOf(ObjectSomeValuesFrom(:T :D) :B)DLSafeRule(Body(ClassAtom(:P Variable(:v)) ObjectPropertyAtom(:R Variable(:x) Variable(:v))ClassAtom(:LP Variable(:x)) ObjectPropertyAtom(:S Variable(:x) Variable(:y))ClassAtom(:RP Variable(:y)) ObjectPropertyAtom(:R Variable(:y) Variable(:w))ClassAtom(:P Variable(:w)) ) Head(ObjectPropertyAtom(:conn Variable(:v) Variable(:w))))DLSafeRule(Body(ObjectPropertyAtom(:conn Variable(:x) Variable(:y))) Head(ClassAtom(:D Variable(:x))))DLSafeRule(Body(ObjectPropertyAtom(:conn Variable(:x) Variable(:y))) Head(ClassAtom(:D Variable(:y))))");const t=getReasonerTableau(graphs),freshNode=Individual.create('ind');
assertTrue(!t.isSatisfiable({loadPermanentABox:false,loadAdditionalABox:false,perTestPositiveFactsNoDependency:new Set([Atom.create(AtomicConcept.create("file:/c/test.owl#A"),freshNode)]),perTestNegativeFactsDummyDependency:new Set([Atom.create(AtomicConcept.create("file:/c/test.owl#B"),freshNode)]),reasoningTaskDescription:'isABoxSatisfiable()'}));

});
