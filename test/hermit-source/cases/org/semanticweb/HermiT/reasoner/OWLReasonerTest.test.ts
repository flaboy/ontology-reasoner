// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadOntologyWithAxioms, createOWLReasoner, m_reasoner, OP, IRI, m_dataFactory, assertEquals, asSet, assertTrue, NS, m_ontologyManager, m_ontology, assertFalse, NS_NI, NS_DP, PL, TL, assertLiteralValues, sourceFreshConfiguration, sourceIndividualNodeSetPolicy, sourceLoadSameAsTest} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:26
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testgetInverseObjectPropertyExpressions()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":26,"endLine":44,"sha256":"3a2052dd0c4820d6cd5afe7ae15a07ee91415cb37e9ae64ed13991f10f5fb995","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(:r ObjectInverseOf(:s))" + "SubObjectPropertyOf(:s ObjectInverseOf(:t))"
                + "SubObjectPropertyOf(:t :r)";
        loadOntologyWithAxioms(axioms);
        createOWLReasoner();
        let r_inverses = m_reasoner.getInverseObjectProperties(OP(IRI("r")));
        let invr_inverses = m_reasoner
                .getInverseObjectProperties(m_dataFactory.getOWLObjectInverseOf(OP(IRI("r"))));
        let r_inverses_expected = new Set<unknown>();
        r_inverses_expected.add(m_dataFactory.getOWLObjectInverseOf(OP(IRI("r"))));
        r_inverses_expected.add(OP(IRI("s")));
        r_inverses_expected.add(m_dataFactory.getOWLObjectInverseOf(OP(IRI("t"))));
        let invr_inverses_expected = new Set<unknown>();
        invr_inverses_expected.add(m_dataFactory.getOWLObjectInverseOf(OP(IRI("s"))));
        invr_inverses_expected.add(OP(IRI("r")));
        invr_inverses_expected.add(OP(IRI("t")));
        assertEquals(asSet(r_inverses.entities()), r_inverses_expected);
        assertEquals(asSet(invr_inverses.entities()), invr_inverses_expected);

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:46
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testBottomObjectPropertySubs()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":46,"endLine":52,"sha256":"25837f699cebf4ab513e985ae4616de3825318a935d67d77b96c9daf7ba58f90","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(:r :s)";
        loadOntologyWithAxioms(axioms);
        createOWLReasoner();
        assertTrue(m_reasoner.getSubObjectProperties(m_dataFactory.getOWLBottomObjectProperty(), false).isEmpty());
        assertTrue(m_reasoner.getSubObjectProperties(m_dataFactory.getOWLBottomObjectProperty(), true).isEmpty());

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:54
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testTopObjectPropertySupers()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":54,"endLine":60,"sha256":"ffc2ad261a193ae534784a9d780cab9d549333359be33f8ea18caa8e0bf08718","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(:r :s)";
        loadOntologyWithAxioms(axioms);
        createOWLReasoner();
        assertTrue(m_reasoner.getSuperObjectProperties(m_dataFactory.getOWLTopObjectProperty(), false).isEmpty());
        assertTrue(m_reasoner.getSuperObjectProperties(m_dataFactory.getOWLTopObjectProperty(), true).isEmpty());

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:62
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testIncrementalAddition()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":62,"endLine":169,"sha256":"441bdd53edbe08bbf4f5677ff5d64b1c4600545905cdeaa9b7fa2cda52e1c354","assertions":70,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A :B)";
        loadOntologyWithAxioms(axioms);

        let a = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let b = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        createOWLReasoner();
        let aSuper = m_reasoner.getSuperClasses(a, false);
        let bSuper = m_reasoner.getSuperClasses(b, false);
        let aDirect = m_reasoner.getSuperClasses(a, true);
        let bDirect = m_reasoner.getSuperClasses(b, true);
        assertTrue(!aSuper.containsEntity(a));
        assertTrue(aSuper.containsEntity(b));
        assertTrue(aSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(aSuper.entities().count() == 2);
        assertTrue(!bSuper.containsEntity(b));
        assertTrue(bSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(bSuper.entities().count() == 1);

        assertTrue(aDirect.containsEntity(b));
        assertTrue(!aDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(aDirect.entities().count() == 1);
        assertTrue(bDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(bDirect.entities().count() == 1);

        let c = m_dataFactory.getOWLClass(IRI.create(NS + "C"));
        let bImpliesC = m_dataFactory.getOWLSubClassOfAxiom(b, c);
        m_ontologyManager.addAxiom(m_ontology, bImpliesC);
        m_reasoner.flush();

        aSuper = m_reasoner.getSuperClasses(a, false);
        bSuper = m_reasoner.getSuperClasses(b, false);
        let cSuper = m_reasoner.getSuperClasses(c, false);
        aDirect = m_reasoner.getSuperClasses(a, true);
        bDirect = m_reasoner.getSuperClasses(b, true);
        let cDirect = m_reasoner.getSuperClasses(c, false);

        assertTrue(!aSuper.containsEntity(a));
        assertTrue(aSuper.containsEntity(b));
        assertTrue(aSuper.containsEntity(c));
        assertTrue(aSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(aSuper.entities().count() == 3);
        assertTrue(!bSuper.containsEntity(b));
        assertTrue(bSuper.containsEntity(c));
        assertTrue(bSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(bSuper.entities().count() == 2);
        assertTrue(!cSuper.containsEntity(a));
        assertTrue(!cSuper.containsEntity(b));
        assertTrue(!cSuper.containsEntity(c));
        assertTrue(cSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(cSuper.entities().count() == 1);

        assertTrue(!aDirect.containsEntity(a));
        assertTrue(aDirect.containsEntity(b));
        assertTrue(!aDirect.containsEntity(c));
        assertTrue(!aDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(aDirect.entities().count() == 1);
        assertTrue(!bDirect.containsEntity(a));
        assertTrue(!bDirect.containsEntity(b));
        assertTrue(bDirect.containsEntity(c));
        assertTrue(!bDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(bDirect.entities().count() == 1);
        assertTrue(!cDirect.containsEntity(a));
        assertTrue(!cDirect.containsEntity(b));
        assertTrue(!cDirect.containsEntity(c));
        assertTrue(cDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(cDirect.entities().count() == 1);

        m_ontology.remove(bImpliesC);
        m_reasoner.flush();
        aSuper = m_reasoner.getSuperClasses(a, false);
        bSuper = m_reasoner.getSuperClasses(b, false);
        cSuper = m_reasoner.getSuperClasses(c, false);
        aDirect = m_reasoner.getSuperClasses(a, true);
        bDirect = m_reasoner.getSuperClasses(b, true);
        cDirect = m_reasoner.getSuperClasses(c, false);

        assertTrue(!aSuper.containsEntity(a));
        assertTrue(aSuper.containsEntity(b));
        assertTrue(!aSuper.containsEntity(c));
        assertTrue(aSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(aSuper.entities().count() == 2);
        assertTrue(!bSuper.containsEntity(b));
        assertTrue(!bSuper.containsEntity(c));
        assertTrue(bSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(bSuper.entities().count() == 1);
        assertTrue(!cSuper.containsEntity(a));
        assertTrue(!cSuper.containsEntity(b));
        assertTrue(!cSuper.containsEntity(c));
        assertTrue(cSuper.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(cSuper.entities().count() == 1);

        assertTrue(!aDirect.containsEntity(a));
        assertTrue(aDirect.containsEntity(b));
        assertTrue(!aDirect.containsEntity(c));
        assertTrue(!aDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(aDirect.entities().count() == 1);
        assertTrue(!bDirect.containsEntity(a));
        assertTrue(!bDirect.containsEntity(b));
        assertTrue(!bDirect.containsEntity(c));
        assertTrue(bDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(bDirect.entities().count() == 1);
        assertTrue(!cDirect.containsEntity(a));
        assertTrue(!cDirect.containsEntity(b));
        assertTrue(!cDirect.containsEntity(c));
        assertTrue(cDirect.containsEntity(m_dataFactory.getOWLThing()));
        assertTrue(cDirect.entities().count() == 1);

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:171
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testIncrementalAddition2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":171,"endLine":195,"sha256":"001f9de5bf6b291269e62f4aa0fcbf6b94a80586bd6a94fd0b1b5cf466af7f51","assertions":6,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:f :a :b) FunctionalObjectProperty(:f)";
        loadOntologyWithAxioms(axioms);

        createOWLReasoner();
        assertTrue(m_reasoner.isConsistent());

        let f = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "f"));
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let c = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "c"));
        let fac = m_dataFactory.getOWLObjectPropertyAssertionAxiom(f, a, c);
        m_ontologyManager.addAxiom(m_ontology, fac);
        m_reasoner.flush();
        assertTrue(m_reasoner.isConsistent());
        let bneqc = m_dataFactory.getOWLDifferentIndividualsAxiom(b, c);
        m_ontologyManager.addAxiom(m_ontology, bneqc);
        assertTrue(m_reasoner.isConsistent());
        m_reasoner.flush();
        assertFalse(m_reasoner.isConsistent());
        m_ontology.remove(fac);
        assertFalse(m_reasoner.isConsistent());
        m_reasoner.flush();
        assertTrue(m_reasoner.isConsistent());

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:197
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testGetDataPropertyValues()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":197,"endLine":218,"sha256":"e915090a595e8f947f765b2ad83ca25efb08ab74daeb109ab114a89012ee39be","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("DataPropertyAssertion(:dp :a \"RDFPlainLiteralwithEmptyLangTag@\"^^rdf:PlainLiteral) "
                + "DataPropertyAssertion(:dp :a \"RDFPlainLiteralwithEmptyLangTag\") "
                + "DataPropertyAssertion(:dp :a \"RDFPlainLiteralWithLangTag@en-gb\"^^rdf:PlainLiteral) "
                + "DataPropertyAssertion(:dp :a \"RDFPlainLiteralWithLangTag\"@en-gb) " +

        "DataPropertyAssertion(:dp :b \"abc\") " + "DataPropertyAssertion(:dp :b \"abc@\"^^rdf:PlainLiteral) " +

        "DataPropertyAssertion(:dp :c \"1\"^^xsd:integer) " + "DataPropertyAssertion(:dp :c \"01\"^^xsd:integer) "
                + "DataPropertyAssertion(:dp :c \"1\"^^xsd:short)");

        createOWLReasoner();
        assertTrue(m_reasoner.isConsistent());

        assertLiteralValues(m_reasoner.getDataPropertyValues(NS_NI("a"), NS_DP("dp")),
                PL("RDFPlainLiteralwithEmptyLangTag", ""), PL("RDFPlainLiteralWithLangTag", "en-gb"));

        assertLiteralValues(m_reasoner.getDataPropertyValues(NS_NI("b"), NS_DP("dp")), PL("abc", ""));

        assertLiteralValues(m_reasoner.getDataPropertyValues(NS_NI("c"), NS_DP("dp")), TL("1", "xsd:integer"),
                TL("01", "xsd:integer"), TL("1", "xsd:short"));

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:220
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testEquivalenceClasses()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":220,"endLine":278,"sha256":"2a5d31268a03b2e875d7e76a8c3a600e9d8fa3d521853be637e8685ba554fb64","assertions":17,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let c = sourceFreshConfiguration();
        c.individualNodeSetPolicy = sourceIndividualNodeSetPolicy.BY_SAME_AS;
        sourceLoadSameAsTest(c);

        let a1 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a1"));
        let a2_1 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a2_1"));
        let a2_2 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a2_2"));
        let b1_1 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b1_1"));
        let b1_2 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b1_2"));
        let b2 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b2"));
        let A = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));

        let As = m_reasoner.getInstances(A, false);
        let Bs = m_reasoner.getInstances(B, false);
        let directBs = m_reasoner.getInstances(B, true);
        let Cs = m_reasoner.getInstances(C, false);
        assertTrue(As.nodes().count() == 2);
        assertTrue(As.entities().count() == 3);
        assertTrue(Bs.nodes().count() == 2);
        assertTrue(Bs.entities().count() == 3);
        assertTrue(directBs.nodes().count() == 1);
        assertTrue(directBs.entities().count() == 1);
        assertTrue(Cs.nodes().count() == 1);
        assertTrue(Cs.entities().count() == 2);
        As.nodes().forEach(ANode=> {
            if (ANode.getSize() == 1)
                assertTrue(ANode.contains(a1));
            else if (ANode.getSize() == 2) {
                assertTrue(ANode.contains(a2_1));
                assertTrue(ANode.contains(a2_2));
            } else
                assertTrue(false);
        });
        Bs.nodes().forEach(BNode=> {
            if (BNode.getSize() == 1)
                assertTrue(BNode.contains(b2));
            else if (BNode.getSize() == 2) {
                assertTrue(BNode.contains(b1_1));
                assertTrue(BNode.contains(b1_2));
            } else
                assertTrue(false);
        });
        directBs.nodes().forEach(directBNode=> {
            if (directBNode.getSize() == 1)
                assertTrue(directBNode.contains(b2));
            else
                assertTrue(false);
        });
        Cs.nodes().forEach(CNode=> {
            if (CNode.getSize() == 2) {
                assertTrue(CNode.contains(b1_1));
                assertTrue(CNode.contains(b1_2));
            } else
                assertTrue(false);
        });

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:280
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testNonEquivalenceClasses()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":280,"endLine":320,"sha256":"93798633a24d2506abe0f2b4988f18e6a4fd2ff8a5ebea5e4f6f0646cc6eaaea","assertions":26,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let c = sourceFreshConfiguration();
        c.individualNodeSetPolicy = sourceIndividualNodeSetPolicy.BY_NAME;
        sourceLoadSameAsTest(c);

        let a1 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a1"));
        let a2_1 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a2_1"));
        let a2_2 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a2_2"));
        let b1_1 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b1_1"));
        let b1_2 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b1_2"));
        let b2 = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b2"));
        let A = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));

        let As = m_reasoner.getInstances(A, false);
        let Bs = m_reasoner.getInstances(B, false);
        let directBs = m_reasoner.getInstances(B, true);
        let Cs = m_reasoner.getInstances(C, false);
        assertTrue(As.nodes().count() == 3);
        assertTrue(As.entities().count() == 3);
        assertTrue(Bs.nodes().count() == 3);
        assertTrue(Bs.entities().count() == 3);
        assertTrue(directBs.nodes().count() == 1);
        assertTrue(directBs.entities().count() == 1);
        assertTrue(Cs.nodes().count() == 2);
        assertTrue(Cs.entities().count() == 2);
        As.nodes().forEach(ANode=>assertTrue(ANode.getSize() == 1));
        Bs.nodes().forEach(BNode=>assertTrue(BNode.getSize() == 1));
        directBs.nodes().forEach(directBNode=>assertTrue(directBNode.getSize() == 1));
        Cs.nodes().forEach(CNode=>assertTrue(CNode.getSize() == 1));
        assertTrue(As.containsEntity(a1));
        assertTrue(As.containsEntity(a2_1));
        assertTrue(As.containsEntity(a2_2));
        assertTrue(Bs.containsEntity(b1_1));
        assertTrue(Bs.containsEntity(b1_2));
        assertTrue(Bs.containsEntity(b2));
        assertTrue(Cs.containsEntity(b1_1));
        assertTrue(Cs.containsEntity(b1_2));
        assertTrue(directBs.containsEntity(b2));

});
