// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, StringBuilder, loadReasonerWithAxioms, assertABoxSatisfiable} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:122
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testConceptWithNominals3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":122,"endLine":142,"sha256":"20c6b2c54ef78eecc0c0859443aa79bae7e7ffbb75ac5f4973151d07976a05e5","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:a))");
        buffer.append("Declaration(NamedIndividual(:b))");
        buffer.append("Declaration(NamedIndividual(:o))");
        buffer.append("Declaration(Class(:A))");
        buffer.append("Declaration(Class(:B))");
        buffer.append("Declaration(ObjectProperty(:f1))");
        buffer.append("Declaration(ObjectProperty(:f2))");

        buffer.append("DisjointClasses(:A :B)");
        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :a)");
        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :b)");
        buffer.append("InverseFunctionalObjectProperty(:f1)");
        buffer.append("InverseFunctionalObjectProperty(:f2)");
        buffer.append("ClassAssertion(ObjectAllValuesFrom(:f1 :A) :a)");
        buffer.append("ClassAssertion(ObjectAllValuesFrom(:f1 :B) :b)");
        loadReasonerWithAxioms(buffer.toString());

        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:144
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testConceptWithNominals4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":144,"endLine":160,"sha256":"36fa73fa21ef8be4be3f8b6c4d8f9a915de560bf10e152f114910f335df7e03d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:a))");
        buffer.append("Declaration(NamedIndividual(:b))");
        buffer.append("Declaration(NamedIndividual(:o))");
        buffer.append("Declaration(ObjectProperty(:f1))");
        buffer.append("Declaration(ObjectProperty(:f2))");

        buffer.append("DisjointClasses(ObjectOneOf(:a) ObjectOneOf(:b))");
        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :a)");
        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :b)");
        buffer.append("InverseFunctionalObjectProperty(:f1)");
        buffer.append("InverseFunctionalObjectProperty(:f2)");
        loadReasonerWithAxioms(buffer.toString());

        assertABoxSatisfiable(false);
    
});
