// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadReasonerWithAxioms, assertABoxSatisfiable, StringBuilder} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java:24
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerCoreBlockingTest#testExpansion()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java","startLine":24,"endLine":31,"sha256":"c3e223322f4a2bc3824a6b0f1f41394e0949638941915c9f44b7b7b7016760c9","assertions":1,"configuration":{"throwInconsistentOntologyException":false,"blockingStrategyType":"SIMPLE_CORE","directBlockingType":"SINGLE","blockingSignatureCacheType":"NOT_CACHED"}}, () => {
        let axioms = "SubClassOf(:B ObjectSomeValuesFrom(:r :D)) "
                + "SubClassOf(owl:Thing ObjectMaxCardinality(1 :r :C))" + "SubClassOf(:D :C)"
                + "SubClassOf(:A ObjectSomeValuesFrom(ObjectInverseOf(:r) :B))" + "ClassAssertion(:C :a)"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java:33
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerCoreBlockingTest#testWidmann2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java","startLine":33,"endLine":53,"sha256":"b6fcc8c87a2884c87ff1a9136cca21b06c0b0d3d772b05bfd6d7ce52fcc7c747","assertions":1,"configuration":{"throwInconsistentOntologyException":false,"blockingStrategyType":"SIMPLE_CORE","directBlockingType":"SINGLE","blockingSignatureCacheType":"NOT_CACHED"}}, () => {
        // <r>q;
        // <r->[r-][r][r][r]p
        let axioms = "SubClassOf(owl:Thing ObjectSomeValuesFrom(:r :q)) " + "InverseObjectProperties(:r :r-)"
                + "SubClassOf(owl:Thing ObjectSomeValuesFrom(:r- ObjectAllValuesFrom(:r- ObjectAllValuesFrom(:r ObjectAllValuesFrom(:r ObjectAllValuesFrom(:r :p)))))) "
                + "ClassAssertion(ObjectSomeValuesFrom(:r- ObjectComplementOf(:p)) :a)";
        loadReasonerWithAxioms(axioms);
        //
        // OWLDataFactory df =
        // OWLManager.createOWLOntologyManager().getOWLDataFactory();
        // OWLClassExpression p =
        // df.getOWLClass(IRI.create("file:/c/test.owl#p"));
        // OWLObjectProperty invr =
        // df.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));
        //
        // OWLClassExpression desc = df.getOWLObjectSomeValuesFrom(invr,
        // df.getOWLObjectComplementOf(p));
        // assertSatisfiable(desc,false);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java:55
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerCoreBlockingTest#testDependencyDisjunctionMergingBug()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java","startLine":55,"endLine":58,"sha256":"6052fd7f894ebaa069306a92272cc44af1e457e13c5f0df5085305d231caeed2","assertions":0,"configuration":{"throwInconsistentOntologyException":false,"blockingStrategyType":"SIMPLE_CORE","directBlockingType":"SINGLE","blockingSignatureCacheType":"NOT_CACHED"},"sourceEmpty":true}, () => {
void 0;

});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java:60
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerCoreBlockingTest#testIanT6()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java","startLine":60,"endLine":90,"sha256":"d6451ed89559444d5703a074c9bb8427573654e2edf8e3284eab790b368b9b44","assertions":1,"configuration":{"throwInconsistentOntologyException":false,"blockingStrategyType":"SIMPLE_CORE","directBlockingType":"SINGLE","blockingSignatureCacheType":"NOT_CACHED"}}, () => {
        let buffer = new StringBuilder();
        buffer.append("InverseObjectProperties(:r :r-)");
        buffer.append("InverseObjectProperties(:f :f-)");
        buffer.append("TransitiveObjectProperty(:r)");
        buffer.append("SubObjectPropertyOf(:f :r)");
        buffer.append("FunctionalObjectProperty(:f)");
        buffer.append("EquivalentClasses(:d ObjectIntersectionOf(:c ObjectSomeValuesFrom(:f ObjectComplementOf(:c))))");
        buffer.append(
                "ClassAssertion(ObjectIntersectionOf(ObjectComplementOf(:c) ObjectSomeValuesFrom(:f- :d) ObjectAllValuesFrom(:r- ObjectSomeValuesFrom(:f- :d))) :a)");
        loadReasonerWithAxioms(buffer.toString());

        // OWLClassExpression c =
        // m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));
        // OWLClassExpression d =
        // m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#d"));
        // OWLObjectProperty invr =
        // m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));
        // OWLObjectProperty invf =
        // m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f-"));
        //
        // OWLClassExpression desc = m_dataFactory.getOWLObjectIntersectionOf(
        // m_dataFactory.getOWLObjectComplementOf(c),
        // m_dataFactory.getOWLObjectSomeValuesFrom(invf, d),
        // m_dataFactory.getOWLObjectAllValuesFrom(invr,
        // m_dataFactory.getOWLObjectSomeValuesFrom(invf, d))
        // );
        // assertSatisfiable(desc,false);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java:92
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerCoreBlockingTest#testIanT9()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerCoreBlockingTest.java","startLine":92,"endLine":127,"sha256":"9ee6ffa90afb292b5c6a82eaac88cf1c50d40e59525158918d0f6835ee8caadd","assertions":1,"configuration":{"throwInconsistentOntologyException":false,"blockingStrategyType":"SIMPLE_CORE","directBlockingType":"SINGLE","blockingSignatureCacheType":"NOT_CACHED"}}, () => {
        let buffer = new StringBuilder();
        buffer.append("InverseObjectProperties(:successor :successor-)");
        buffer.append("TransitiveObjectProperty(:descendant)");
        buffer.append("SubObjectPropertyOf(:successor :descendant)");
        buffer.append("InverseFunctionalObjectProperty(:successor)");
        buffer.append("SubClassOf(:root ObjectComplementOf(ObjectSomeValuesFrom(:successor- owl:Thing)))");
        buffer.append(
                "SubClassOf(:Infinite-Tree-Node ObjectIntersectionOf(:node ObjectSomeValuesFrom(:successor :Infinite-Tree-Node)))");
        buffer.append("SubClassOf(:Infinite-Tree-Root ObjectIntersectionOf(:Infinite-Tree-Node :root))");
        buffer.append(
                "ClassAssertion(ObjectIntersectionOf(:Infinite-Tree-Root ObjectAllValuesFrom(:descendant ObjectSomeValuesFrom(:successor- :root))) :a)");
        loadReasonerWithAxioms(buffer.toString());
        // assertSatisfiable("file:/c/test.owl#Infinite-Tree-Root",true);
        //
        // OWLClassExpression itr =
        // m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#Infinite-Tree-Root"));
        // OWLClassExpression root =
        // m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#root"));
        // OWLObjectProperty descendant =
        // m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#descendant"));
        // OWLObjectProperty invsuccessor =
        // m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#successor-"));
        //
        // // [and Infinite-Tree-Root [all descendant [some successor- root]]]
        // OWLClassExpression desc =
        // m_dataFactory.getOWLObjectIntersectionOf(
        // itr,
        // m_dataFactory.getOWLObjectAllValuesFrom(descendant,
        // m_dataFactory.getOWLObjectSomeValuesFrom(invsuccessor, root)
        // )
        // );
        // assertSatisfiable(desc,false);
        assertABoxSatisfiable(false);

});
