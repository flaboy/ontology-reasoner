// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, DatalogEngine, ConjunctiveQuery, QueryChecker, m_reasoner, loadOntologyWithAxioms, createReasoner, datalogAtoms, datalogAtom, datalogConcept, datalogVariable, datalogTerms, datalogIndividual, assertDatalogContainsAll, datalogRole} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java:25
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatalogEngineTest#testBasic()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java","startLine":25,"endLine":47,"sha256":"02bb5420e7294c2be7cd8b7195ad9f1be9fb7a4e9a986d519bd9b16db8ab029b","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms(
                "SubClassOf( ObjectSomeValuesFrom( :R :A ) :A )\n" + "SubClassOf( ObjectSomeValuesFrom( :R :B ) :B )\n"
                        + "SubClassOf( ObjectIntersectionOf( :A :B ) :C )\n" +

        "ClassAssertion( :A :a )\n" + "ObjectPropertyAssertion( :R :b :a )\n" + "ObjectPropertyAssertion( :R :c :b )\n"
                        + "ObjectPropertyAssertion( :R :d :c )\n" +

        "ClassAssertion( :B :k )\n" + "ObjectPropertyAssertion( :R :l :k )\n" + "ObjectPropertyAssertion( :R :m :l )\n"
                        + "ObjectPropertyAssertion( :R :c :m )\n" + "ObjectPropertyAssertion( :R :n :c )");
        createReasoner();
        const datalogEngine = new DatalogEngine(m_reasoner.getDLOntology());
        const queryChecker = new QueryChecker();

        new ConjunctiveQuery(datalogEngine, datalogAtoms(datalogAtom(datalogConcept("A"), datalogVariable("X"))), datalogTerms(datalogVariable("X"))).evaluate(queryChecker);
        queryChecker.add(datalogIndividual("a")).add(datalogIndividual("b")).add(datalogIndividual("c")).add(datalogIndividual("d")).add(datalogIndividual("n")).assertEquals();

        new ConjunctiveQuery(datalogEngine, datalogAtoms(datalogAtom(datalogConcept("B"), datalogVariable("X"))), datalogTerms(datalogVariable("X"))).evaluate(queryChecker);
        queryChecker.add(datalogIndividual("c")).add(datalogIndividual("d")).add(datalogIndividual("k")).add(datalogIndividual("l")).add(datalogIndividual("m")).add(datalogIndividual("n")).assertEquals();

        new ConjunctiveQuery(datalogEngine, datalogAtoms(datalogAtom(datalogConcept("C"), datalogVariable("X"))), datalogTerms(datalogVariable("X"))).evaluate(queryChecker);
        queryChecker.add(datalogIndividual("c")).add(datalogIndividual("d")).add(datalogIndividual("n")).assertEquals();

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java:49
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatalogEngineTest#testEquality()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java","startLine":49,"endLine":65,"sha256":"cc78d5bee39510d3fd2e1a6dfb31ba763966627bcc294e1819d7323e04ccf595","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("FunctionalObjectProperty( :R )\n" +

        "ObjectPropertyAssertion( :R :b :a )\n" + "ObjectPropertyAssertion( :R :b :c )\n"
                + "ObjectPropertyAssertion( :R :d :c )\n" + "ObjectPropertyAssertion( :R :d :e )\n"
                + "ObjectPropertyAssertion( :R :f :e )\n" + "ObjectPropertyAssertion( :R :f :g )");
        createReasoner();
        const datalogEngine = new DatalogEngine(m_reasoner.getDLOntology());
        datalogEngine.materialize();
        assertDatalogContainsAll(datalogEngine.getEquivalenceClass(datalogIndividual("a")), datalogTerms(datalogIndividual("a"), datalogIndividual("c"), datalogIndividual("e"), datalogIndividual("g")));
        const queryChecker = new QueryChecker();

        new ConjunctiveQuery(datalogEngine, datalogAtoms(datalogAtom(datalogRole("R"), datalogVariable("X"), datalogVariable("Y"))), datalogTerms(datalogVariable("X"), datalogVariable("Y"))).evaluate(queryChecker);
        queryChecker.add(datalogIndividual("b"), datalogEngine.getRepresentative(datalogIndividual("a")))
                .add(datalogIndividual("d"), datalogEngine.getRepresentative(datalogIndividual("a")))
                .add(datalogIndividual("f"), datalogEngine.getRepresentative(datalogIndividual("a"))).assertEquals();

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java:67
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatalogEngineTest#testQueryWithIndividualsAndEquality()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java","startLine":67,"endLine":81,"sha256":"12b5614a8dbe6e58212c5030b032d5f682bac9859e59bc4bd549a65612fe4440","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("ObjectPropertyAssertion( :R :c :b )\n" + "ObjectPropertyAssertion( :S :c :a )\n"
                + "SameIndividual( :a :b )\n" +

        "ObjectPropertyAssertion( :R :d :e )\n" + "ObjectPropertyAssertion( :S :d :f )");
        createReasoner();
        const datalogEngine = new DatalogEngine(m_reasoner.getDLOntology());
        datalogEngine.materialize();
        assertDatalogContainsAll(datalogEngine.getEquivalenceClass(datalogIndividual("a")), datalogTerms(datalogIndividual("a"), datalogIndividual("b")));
        const queryChecker = new QueryChecker();

        new ConjunctiveQuery(datalogEngine, datalogAtoms(datalogAtom(datalogRole("R"), datalogVariable("X"), datalogIndividual("a")), datalogAtom(datalogRole("S"), datalogVariable("X"), datalogIndividual("b"))), datalogTerms(datalogVariable("X")))
                .evaluate(queryChecker);
        queryChecker.add(datalogIndividual("c")).assertEquals();

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java:83
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatalogEngineTest#testQueryWithIndividuals()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatalogEngineTest.java","startLine":83,"endLine":97,"sha256":"5feb1bdf00e77f3d61e4cee0e8daf9f5d1d65d7ef7e292e18ae2edbd031df08d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("DLSafeRule(Body(ClassAtom(:D0 Variable(:X))) Head(ClassAtom(:A Variable(:X))))\n"
                + "DLSafeRule(Body(ClassAtom(:D0 Variable(:X))) Head(ClassAtom(:B Variable(:X))))\n"
                + "DLSafeRule(Body(ClassAtom(:A Variable(:X))ClassAtom(:RD0 Variable(:Z))) Head(ClassAtom(:D0 Variable(:Z))))\n"
                + "DLSafeRule(Body(ClassAtom(:A Variable(:X))ClassAtom(:RD0 Variable(:Z))) Head(ObjectPropertyAtom(:R Variable(:X) Variable(:Z))))\n"
                + "ClassAssertion( owl:Thing :a )\n" + "ClassAssertion( :RD0 :rd0 )\n"
                + "ClassAssertion( :A :a )");
        createReasoner();
        const datalogEngine = new DatalogEngine(m_reasoner.getDLOntology());
        datalogEngine.materialize();
        const queryChecker = new QueryChecker();

        new ConjunctiveQuery(datalogEngine, datalogAtoms(datalogAtom(datalogRole("R"), datalogVariable("X"), datalogIndividual("a"))), datalogTerms(datalogVariable("X"))).evaluate(queryChecker);
        queryChecker.assertEquals();

});
