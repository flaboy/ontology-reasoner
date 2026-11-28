// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, loadOntologyWithAxioms, createReasoner, assertABoxSatisfiable, assertTrue, m_reasoner} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:19
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testSameAsInBody1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":19,"endLine":36,"sha256":"c7fba8b7a9e2329ec78768a59dde5363779b9baa9d76a4ea4cfb77565a434ed1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(ObjectProperty(:r))\n" + "Declaration(ObjectProperty(:s))\n"
                + "Declaration(ObjectProperty(:t))\n" + "Declaration(Class(:u))\n"
                + "ObjectPropertyAssertion(:r :a :b)\n" + "ObjectPropertyAssertion(:s :a :c)\n"
                + "ObjectPropertyAssertion(:t :a :d)\n" + "ClassAssertion(ObjectComplementOf(:u) :a)\n"
                // r(x1, y1) /\ s(x2, y2) /\ t(x3, y3) x1 = x2 /\ x1 = x3 ->
                // u(x3)
                + "DLSafeRule(\n" + "  Body(\n" + "     ObjectPropertyAtom(:r Variable(:x1) Variable(:y1))\n"
                + "     ObjectPropertyAtom(:s Variable(:x2) Variable(:y2))\n"
                + "     ObjectPropertyAtom(:t Variable(:x3) Variable(:y3))\n"
                + "     SameIndividualAtom(Variable(:x1) Variable(:x2))\n"
                + "     SameIndividualAtom(Variable(:x1) Variable(:x3))\n" + "  )\n"
                + "  Head(ClassAtom(:u Variable(:x3)))\n" + ")";
        loadOntologyWithAxioms(axioms);
        createReasoner();

        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:38
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testSameAsInBody2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":38,"endLine":55,"sha256":"43bcdaeadd30eaa3036ef7449dd2c3fa1a304ca6998603bb2d1f32cfd218678a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(ObjectProperty(:r))\n" + "Declaration(ObjectProperty(:s))\n"
                + "Declaration(ObjectProperty(:t))\n" + "Declaration(Class(:u))\n"
                + "ObjectPropertyAssertion(:r :a1 :b)\n" + "ObjectPropertyAssertion(:s :a2 :c)\n"
                + "ObjectPropertyAssertion(:t :a3 :d)\n" + "ClassAssertion(ObjectComplementOf(:u) :a1)\n"
                // r(x1, y1) /\ s(x2, y2) /\ t(x3, y3) x1 = x2 /\ x1 = x3 ->
                // u(x3)
                + "DLSafeRule(\n" + "  Body(\n" + "     ObjectPropertyAtom(:r Variable(:x1) Variable(:y1))\n"
                + "     ObjectPropertyAtom(:s Variable(:x2) Variable(:y2))\n"
                + "     ObjectPropertyAtom(:t Variable(:x3) Variable(:y3))\n"
                + "     SameIndividualAtom(Variable(:x1) Variable(:x2))\n"
                + "     SameIndividualAtom(Variable(:x1) Variable(:x3))\n" + "  )\n"
                + "  Head(ClassAtom(:u Variable(:x3)))\n" + ")";
        loadOntologyWithAxioms(axioms);
        createReasoner();

        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:57
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testSameAsInBodyWithDataProperties()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":57,"endLine":71,"sha256":"b299084e9fc6d1ae9588390aa9adccd53ed77927018940d8c6fd7cb073f94e14","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:r))\n" + "Declaration(DataProperty(:s))\n"
                + "Declaration(Class(:u))\n" + "DataPropertyAssertion(:r :a \"2\"^^xsd:integer)\n"
                + "ClassAssertion(DataSomeValuesFrom(:s DatatypeRestriction(xsd:integer xsd:minInclusive \"2\"^^xsd:integer xsd:maxInclusive \"2\"^^xsd:integer)) :a)"
                + "\n" + "ClassAssertion(ObjectComplementOf(:u) :a)\n"
                // r(x,y1) /\ s(x,y2) /\ y1==y2 -> u(x)
                + "DLSafeRule(\n" + "  Body(\n" + "     DataPropertyAtom(:r Variable(:x) Variable(:y1))\n"
                + "     DataPropertyAtom(:s Variable(:x) Variable(:y2))\n"
                + "     SameIndividualAtom(Variable(:y1) Variable(:y2))\n" + "  )\n"
                + "  Head(ClassAtom(:u Variable(:x)))\n" + ")";
        loadOntologyWithAxioms(axioms);
        createReasoner();

        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:73
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testDataPropertiesInBody()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":73,"endLine":86,"sha256":"5abc9c947d69b3f37dfbf2c37e8c6c5c026413f47a8ea873fd9ad49f517895c6","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:r))\n" + "Declaration(DataProperty(:s))\n"
                + "Declaration(Class(:u))\n" + "DataPropertyAssertion(:r :a \"2\"^^xsd:integer)\n"
                + "ClassAssertion(DataSomeValuesFrom(:s DatatypeRestriction(xsd:integer xsd:minInclusive \"2\"^^xsd:integer xsd:maxInclusive \"2\"^^xsd:integer)) :a)"
                + "\n" + "ClassAssertion(ObjectComplementOf(:u) :a)\n"
                // r(x,y) /\ s(x,y) -> u(x)
                + "DLSafeRule(\n" + "  Body(\n" + "     DataPropertyAtom(:r Variable(:x) Variable(:y))\n"
                + "     DataPropertyAtom(:s Variable(:x) Variable(:y))\n" + "  )\n"
                + "  Head(ClassAtom(:u Variable(:x)))\n" + ")";
        loadOntologyWithAxioms(axioms);
        createReasoner();

        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:88
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testIndividualsInRules()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":88,"endLine":98,"sha256":"cbc814e1755d07d9e187e96beead2595907b7fc43db4d5047da63eb906a7fd9e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a))\n" + "Declaration(NamedIndividual(:b))\n"
                + "Declaration(Class(:c))\n" + "Declaration(Class(:d))\n" + "ClassAssertion(:c :a)\n"
                + "ClassAssertion(ObjectComplementOf(:d) :b)\n"
                // c(a) -> d(b)
                + "DLSafeRule(\n" + "  Body(ClassAtom(:c :a))\n" + "  Head(ClassAtom(:d :b))\n" + ")";
        loadOntologyWithAxioms(axioms);
        createReasoner();

        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:440
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testNegDRInHead()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":440,"endLine":450,"sha256":"210bf803e6045c5396c81729dea917141e19a77f1189385b764b5ce8303fa7b3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a)"
                + "SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:minInclusive \"6\"^^xsd:integer xsd:maxInclusive \"9\"^^xsd:integer)))"
                // dp(x, y) -> not(xsd:short >= 1)(y)
                + "DLSafeRule(Body(" + "DataPropertyAtom(:dp Variable(:x) Variable(:y)) " + ") Head("
                + "DataRangeAtom(DataComplementOf(DatatypeRestriction(xsd:short xsd:minInclusive \"1\"^^xsd:int)) Variable(:y))"
                + "))";
        loadOntologyWithAxioms(axioms);
        createReasoner();
        assertTrue(!m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:452
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testSameAs()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":452,"endLine":460,"sha256":"0a72554a4d234631ecd3c69b53117b604d8bca0686c994071bc1b05cf9868754","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a) " + "ClassAssertion(:B :b) " + "DisjointClasses(:A :B) "
                + "ObjectPropertyAssertion(:r :a :b)"
                // r(x, y) -> SameAs(x, y)
                + "DLSafeRule(Body(ObjectPropertyAtom(:r Variable(:x) Variable(:y))) Head(SameIndividualAtom(Variable(:x) Variable(:y))))";
        loadOntologyWithAxioms(axioms);
        createReasoner();
        assertTrue(!m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:462
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testDifferentFrom()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":462,"endLine":470,"sha256":"f9bb2136f1d8f4852793564ab19132fb4d3171655e9f01adedcb2ef2cbcaadef","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:f :a :b)" + "ObjectPropertyAssertion(:f :a :c)"
                + "FunctionalObjectProperty(:f)"
                // f(x, y) /\ f(x, z) -> DifferentFrom(y, z)
                + "DLSafeRule(Body(ObjectPropertyAtom(:f Variable(:x) Variable(:y)) ObjectPropertyAtom(:f Variable(:x) Variable(:z))) Head(DifferentIndividualsAtom(Variable(:y) Variable(:z))))";
        loadOntologyWithAxioms(axioms);
        createReasoner();
        assertTrue(!m_reasoner.isConsistent());
    
});
