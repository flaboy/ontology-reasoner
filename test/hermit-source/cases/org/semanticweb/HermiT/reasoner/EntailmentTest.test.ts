// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadReasonerWithAxioms, getOntologyWithAxioms, assertEntails, asSet, m_ontologyManager, m_ontology, assertNativeConclusionException} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:18
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testIntegerEntailment()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":18,"endLine":25,"sha256":"c2d063a8c43c580f47c0885f627ab9f90539e4016640b593474d2b679910a44f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:dp))" + "Declaration(NamedIndividual(:a))"
                + "DataPropertyAssertion(:dp :a \"010\"^^xsd:integer)";
        loadReasonerWithAxioms(axioms);
        axioms = "DataPropertyAssertion(:dp :a \"0010\"^^xsd:integer)";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:27
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testHasKey()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":27,"endLine":34,"sha256":"919c9d72f6f7aca1646f00056aa91fb7016d9054cc4ff687055b7a11a0d96ea4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:dp))" + "ClassAssertion(owl:Thing :a)"
                + "SubClassOf(owl:Thing ObjectIntersectionOf(DataAllValuesFrom(:dp xsd:string) DataAllValuesFrom(:dp xsd:integer)))";
        loadReasonerWithAxioms(axioms);
        axioms = "HasKey(owl:Thing () (:dp))";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:36
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testBlankNodes1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":36,"endLine":44,"sha256":"20ffcbe82db67d782ef1b3263e713eb1a765999c515d290fcbe29fedfd9649fb","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(ObjectProperty(:p))" + "ClassAssertion(owl:Thing :a )"
                + "ObjectPropertyAssertion(:p :a _:anon)";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "ClassAssertion(ObjectSomeValuesFrom(:p owl:Thing) :a)";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:46
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testInvalidBlankNodes()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":46,"endLine":57,"sha256":"02534fca0429aab3c20d8a50030f965a28b223d6c367152f2e23cccba2f65b58","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(ObjectSomeValuesFrom(:p ObjectSomeValuesFrom(:s owl:Thing)) :a)"
                + "SubObjectPropertyOf( :s :r- )" + "InverseObjectProperties( :r- :r ) ";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "ObjectPropertyAssertion(:p :a _:anon1)" + "ObjectPropertyAssertion(:s _:anon1 _:anon2)"
                + "ObjectPropertyAssertion(:r _:anon2 _:anon1)";
        let conlusions = getOntologyWithAxioms(axioms);
        assertNativeConclusionException(asSet(conlusions.logicalAxioms()));
});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:59
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testValidBlankNodesWithNominals()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":59,"endLine":67,"sha256":"208979e4b436ad088df35c2a5a7c94b7877ea98a992a7a44ecaee168b6750610","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(ObjectSomeValuesFrom(:p ObjectSomeValuesFrom(:s ObjectOneOf(:b))) :a)"
                + "SubObjectPropertyOf( :s :r )";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "ObjectPropertyAssertion(:p :a _:anon1)" + "ObjectPropertyAssertion(:r _:anon1 :b)";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:69
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testValidBlankNodesInPremise()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":69,"endLine":76,"sha256":"c45e3d5912b98bb0a93d0cbf8ad9b379c2ba34629f28ad3de18efa1097bd88a1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:r :a _:anon1)" + "ObjectPropertyAssertion(:s _:anon1 _:anon2)";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "ObjectPropertyAssertion(:r _:anon1 _:anon2)";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:78
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testValidBlankNodes()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":78,"endLine":85,"sha256":"a3a553ab1d5d1e085a93ac4f1b991e1f36e5e4213c626a48190d401ae151bfe4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:r :a :b)" + "ObjectPropertyAssertion(:s :b :c)";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "ObjectPropertyAssertion(:r _:anon1 _:anon2)";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:87
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testBlankWithDTs()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":87,"endLine":94,"sha256":"9e24aec39836fd2468987266b767e318cf6c612bc451df9d6fc27bc0bf26984e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:r :a :b)" + "ObjectPropertyAssertion(:s :b :c)";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "DataPropertyAssertion(:dp _:anon1 \"test\")";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:96
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testBlankWithDTs2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":96,"endLine":103,"sha256":"f1a0d40efdaff3e2064cffcb10fe195bafa98c5133934d85df25804ad5a5b492","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "DataPropertyAssertion(:dp :a \"test\")" + "ObjectPropertyAssertion(:s :b :c)";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "DataPropertyAssertion(:dp _:anon1 \"test\")";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java:105
sourceTest({"id":"org.semanticweb.HermiT.reasoner.EntailmentTest#testBlankWithDTs3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/EntailmentTest.java","startLine":105,"endLine":112,"sha256":"0d406b39e8b1957f0726f2a14384326a407603bef817d021defce45ee2cc8712","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "DataPropertyAssertion(:dp :a \"test\")" + "ObjectPropertyAssertion(:s :b :c)";
        loadReasonerWithAxioms(axioms);
        m_ontologyManager.removeOntology(m_ontology);
        axioms = "DataPropertyAssertion(:dp _:anon1 \"test\"^^xsd:string)";
        let conlusions = getOntologyWithAxioms(axioms);
        assertEntails(asSet(conlusions.logicalAxioms()), true);

});
