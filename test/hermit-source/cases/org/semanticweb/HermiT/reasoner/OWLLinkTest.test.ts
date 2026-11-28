// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceUseOntology, registerMappingToResource, m_ontologyManager, IRI, createReasoner, m_dataFactory, m_reasoner, assertTrue, type SourceOntologyChange, loadOntologyWithAxioms, createOWLReasoner, AddAxiom, m_ontology, RemoveAxiom, assertHierarchies, NS, getConfiguration, loadReasonerFromResource, sourceFamilyIRI, sourcePrintStackTrace, assertEquals, asSet, OWLObjectPropertyNode, OWLObjectPropertyNodeSet, OWLClassNode, OWLClassNodeSet, loadOntologyFromResource, sourceReadManagedResource, assertSourceNonSimpleResource} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:47
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testBobTestAandB()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":47,"endLine":63,"sha256":"961fcb59ce62f59181e08a934f0ff4a581b42a32454b82df54cc0000b9a173f2","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let ontologies = [ "agent-inst.owl", "test.owl", "situation-inst.owl", "situation.owl",
                "space.owl", "agent.owl", "time.owl" ];
        let base = "http://www.iyouit.eu/";
        let mainOntology = base + "agent.owl";
        for (const ont of ontologies)
            registerMappingToResource(base + ont, "res/OWLLink/" + ont);
        sourceUseOntology( m_ontologyManager.loadOntology(IRI.create(mainOntology)));
        createReasoner();
        let knows = m_dataFactory.getOWLObjectProperty(IRI.create(mainOntology + "#knows"));
        let peers = m_reasoner.getSubObjectProperties(knows, true);
        assertTrue(peers.entities().count() == 20); // Test A from the Bob
                                                       // paper
        peers = m_reasoner.getSubObjectProperties(knows, false);
        assertTrue(peers.entities().count() == 101); // Test B from the Bob
                                                        // paper

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:65
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testUpdatesBuffered()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":65,"endLine":93,"sha256":"16c62cb5f4bed738022278854e01753ce41b5c914b6f7b86cd4d234a19866ad8","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A :B)" + "SubClassOf(:B :C)";
        loadOntologyWithAxioms(axioms);

        let a = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let b = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let d = m_dataFactory.getOWLClass(IRI.create(NS + "D"));
        let e = m_dataFactory.getOWLClass(IRI.create(NS + "E"));
        let f = m_dataFactory.getOWLClass(IRI.create(NS + "F"));
        let g = m_dataFactory.getOWLClass(IRI.create(NS + "G"));

        createOWLReasoner();

        let changes = new Array<SourceOntologyChange>();
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(d, f)));
        changes.push(new RemoveAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(d, f)));
        changes.push(new RemoveAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(a, b)));
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(d, e)));
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(e, f)));
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(e, f)));
        changes.push(new RemoveAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(f, g)));

        // apply changes
        m_ontologyManager.applyChanges(changes);

        assertHierarchies("res/OWLLink/updateHierarchy.txt");
        m_reasoner.flush();
        assertHierarchies("res/OWLLink/updateHierarchyFlushed.txt");

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:95
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testUpdatesNonBuffered()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":95,"endLine":124,"sha256":"56ca8080eb246a78bf4902b90b32c2373df05412039a13ebcf0e5c797820f59d","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A :B)" + "SubClassOf(:B :C)";
        loadOntologyWithAxioms(axioms);

        let a = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let b = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let d = m_dataFactory.getOWLClass(IRI.create(NS + "D"));
        let e = m_dataFactory.getOWLClass(IRI.create(NS + "E"));
        let f = m_dataFactory.getOWLClass(IRI.create(NS + "F"));
        let g = m_dataFactory.getOWLClass(IRI.create(NS + "G"));

        let c = getConfiguration();
        c.bufferChanges = false;
        createOWLReasoner(c);

        assertHierarchies("res/OWLLink/updateHierarchy.txt");

        let changes = new Array<SourceOntologyChange>();
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(d, f)));
        changes.push(new RemoveAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(d, f)));
        changes.push(new RemoveAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(a, b)));
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(d, e)));
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(e, f)));
        changes.push(new AddAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(e, f)));
        changes.push(new RemoveAxiom(m_ontology, m_dataFactory.getOWLSubClassOfAxiom(f, g)));

        // apply changes
        m_ontologyManager.applyChanges(changes);
        assertHierarchies("res/OWLLink/updateHierarchyFlushed.txt");

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:126
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testInverses()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":126,"endLine":131,"sha256":"9f7537db3a33aaa28e46c9a2ec25b8c17709c8d06e92c9d95335421c0bb0317e","assertions":0,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        registerMappingToResource("http://www.owllink.org/ontologies/families", "res/families.owl");
        loadReasonerFromResource("res/primer.owl");
        m_reasoner.getDisjointObjectProperties(
                m_ontologyManager.getOWLDataFactory().getOWLObjectProperty(sourceFamilyIRI("hasParent")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:133
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testObjectProperties()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":133,"endLine":139,"sha256":"76c0a77dd0d903ebc668609c084292a6681b2c376770f5a06fdf1d3201469879","assertions":0,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        sourceUseOntology( m_ontologyManager.createOntology());
        m_ontologyManager.addAxiom(m_ontology,
                m_dataFactory.getOWLDeclarationAxiom(m_dataFactory.getOWLObjectProperty(sourceFamilyIRI("hasParent"))));
        createReasoner();
        m_reasoner.getDisjointObjectProperties(m_dataFactory.getOWLObjectProperty(sourceFamilyIRI("hasParent")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:141
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testSuccessiveCalls()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":141,"endLine":150,"sha256":"1fab40893e11cda0f47c56129761da2e0051a1418b27c49c5bfa3b06bbdf5e68","assertions":0,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        registerMappingToResource("http://www.owllink.org/ontologies/families", "res/families.owl");
        loadReasonerFromResource("res/primer.owl");
        try {
            m_reasoner.getDisjointObjectProperties(m_dataFactory.getOWLObjectProperty(sourceFamilyIRI("hasParent")));
        } catch(e) {
            sourcePrintStackTrace(e);
        }
        m_reasoner.getDisjointObjectProperties(m_dataFactory.getOWLObjectProperty(sourceFamilyIRI("hasParent")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:152
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testBobTestC()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":152,"endLine":172,"sha256":"15ad5aa7a622c504f63b6f917fa0d4c9f948cf5ad7ced5fa0083f7a712092fae","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let ontologies = [ "agent-inst.owl", "test.owl", "situation-inst.owl", "situation.owl",
                "space.owl", "agent.owl", "time.owl" ];
        let base = "http://www.iyouit.eu/";
        let mainOntology = base + "agent-inst.owl";
        for (const ont of ontologies)
            registerMappingToResource(base + ont, "res/OWLLink/" + ont);
        sourceUseOntology( m_ontologyManager.loadOntology(IRI.create(mainOntology)));
        createReasoner();
        m_reasoner.getPrefixes().declareDefaultPrefix("http://www.iyouit.eu/agent-inst.owl#");
        let e1079 = m_dataFactory.getOWLNamedIndividual(IRI.create(mainOntology + "#1079"));
        let colleague = m_dataFactory.getOWLObjectProperty(IRI.create(mainOntology + "#colleague"));
        let expected = [ 1079, 1084, 1086, 1096, 1098, 1126, 1127, 1183 ];
        let expectedValues = new Set<unknown>();
        for (let i = 0; i < expected.length; i++) {
            expectedValues.add(m_dataFactory.getOWLNamedIndividual(IRI.create(mainOntology + "#" + expected[i])));
        }
        // m_reasoner.prepareReasoner();
        let peers = m_reasoner.getObjectPropertyValues(e1079, colleague);
        assertEquals(expectedValues, asSet(peers.entities()));

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:174
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testDisjointProperties()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":174,"endLine":247,"sha256":"9019e61740dc9acfa513d95ada687406635fe1b5625aa4d7b5ea38b7e05a2431","assertions":5,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        registerMappingToResource("http://www.owllink.org/ontologies/families", "res/families.owl");
        loadReasonerFromResource("res/primer.owl");
        let hasParent = m_dataFactory
                .getOWLObjectProperty(IRI.create("http://example.com/owl/families/hasParent"));
        let hasSpouse = m_dataFactory
                .getOWLObjectProperty(IRI.create("http://example.com/owl/families/hasSpouse"));
        assertTrue(m_reasoner.isEntailed(m_dataFactory.getOWLDisjointObjectPropertiesAxiom(hasParent, hasSpouse)));

        let result = m_reasoner.getDisjointObjectProperties(
                m_ontologyManager.getOWLDataFactory().getOWLObjectProperty(sourceFamilyIRI("hasSpouse")));
        let expectedSet = new Set<unknown>();
        let disjoints = [ [ "http://example.com/owl/families/hasFather" ],
                [ "http://example.com/owl/families/hasParent",
                        "InverseOf(http://example.org/otherOntologies/families/child)",
                        "InverseOf(http://example.com/owl/families/hasChild)" ],
                [ "http://example.com/owl/families/hasChild",
                        "http://example.org/otherOntologies/families/child",
                        "InverseOf(http://example.com/owl/families/hasParent)" ],
                [ "InverseOf(http://example.com/owl/families/hasFather)" ] ];
        let ope: unknown;
        let node: OWLObjectPropertyNode;
        for (const disjointStrings of disjoints) {
            let opeSet = new Set<unknown>();
            for (const opeString of disjointStrings) {
                if (opeString.startsWith("InverseOf(")) {
                    let opString = opeString.substring(10, opeString.length - 1);
                    let op = m_dataFactory.getOWLObjectProperty(IRI.create(opString));
                    ope = m_dataFactory.getOWLObjectInverseOf(op);
                } else
                    ope = m_dataFactory.getOWLObjectProperty(IRI.create(opeString));
                opeSet.add(ope);
            }
            node = new OWLObjectPropertyNode(opeSet);
            expectedSet.add(node);
        }
        node = new OWLObjectPropertyNode(m_dataFactory.getOWLBottomObjectProperty());
        expectedSet.add(node);
        let expected = new OWLObjectPropertyNodeSet(expectedSet);
        assertEquals(asSet(expected.entities()), asSet(result.entities()));
        assertEquals(expected.nodes().count(), result.nodes().count());

        result = m_reasoner.getDisjointObjectProperties(
                m_ontologyManager.getOWLDataFactory().getOWLObjectProperty(sourceFamilyIRI("hasParent")));
        expectedSet = new Set<unknown>();
        disjoints = [
                [ "http://example.com/owl/families/hasSpouse",
                        "InverseOf(http://example.com/owl/families/hasSpouse)" ],
                [ "http://example.com/owl/families/hasWife" ],
                [ "InverseOf(http://example.com/owl/families/hasWife)" ],
                [ "http://example.com/owl/families/hasChild",
                        "http://example.org/otherOntologies/families/child",
                        "InverseOf(http://example.com/owl/families/hasParent)" ],
                [ "InverseOf(http://example.com/owl/families/hasFather)" ] ];
        for (const disjointStrings of disjoints) {
            let opeSet = new Set<unknown>();
            for (const opeString of disjointStrings) {
                if (opeString.startsWith("InverseOf(")) {
                    let opString = opeString.substring(10, opeString.length - 1);
                    let op = m_dataFactory.getOWLObjectProperty(IRI.create(opString));
                    ope = m_dataFactory.getOWLObjectInverseOf(op);
                } else
                    ope = m_dataFactory.getOWLObjectProperty(IRI.create(opeString));
                opeSet.add(ope);
            }
            node = new OWLObjectPropertyNode(opeSet);
            expectedSet.add(node);
        }
        node = new OWLObjectPropertyNode(m_dataFactory.getOWLBottomObjectProperty());
        expectedSet.add(node);
        expected = new OWLObjectPropertyNodeSet(expectedSet);
        assertEquals(asSet(expected.entities()), asSet(result.entities()));
        assertEquals(expected.nodes().count(), result.nodes().count());

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:249
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testDisjointClasses()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":249,"endLine":269,"sha256":"2eeb863eda71e28ea32fa918fb44f6cf87ce35340b9e03173b0f0d63614cc5e4","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        registerMappingToResource("http://www.owllink.org/ontologies/families", "res/families.owl");
        loadReasonerFromResource("res/primer.owl");
        let families = m_dataFactory.getOWLClass(IRI.create("http://example.com/owl/families/Father"));
        let expectedSet = new Set<unknown>();
        let disjoints = [ "Mother", "YoungChild", "ChildlessPerson", "Woman" ];
        let cls: unknown;
        let node: OWLClassNode;
        for (const s of disjoints) {
            cls = m_dataFactory.getOWLClass(IRI.create("http://example.com/owl/families/" + s));
            node = new OWLClassNode(cls);
            expectedSet.add(node);
        }
        node = new OWLClassNode(m_dataFactory.getOWLNothing());
        expectedSet.add(node);
        let expected = new OWLClassNodeSet(expectedSet);
        let result = m_reasoner.getDisjointClasses(families);
        assertEquals(asSet(expected.entities()), asSet(result.entities()));
        assertEquals(expected.nodes().count(), result.nodes().count());


});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java:271
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLLinkTest#testBobTests()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLLinkTest.java","startLine":271,"endLine":348,"sha256":"024cb2d99ad5013f2549bf47b715993229429ea6f7c16406bdb202f57293b759","assertions":31,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const tests=["1a","2a","2c","3a","3b","4","5","6","7","8","9","10a","10b","11","13","14","15","16","17","18","20","21","22","23","24","25","26","27","28","29a"];
for(const testName of tests){
 loadOntologyFromResource('res/OWLLink/'+testName+'.owl');createReasoner();
 if(testName!=='17'){const c=sourceReadManagedResource('res/OWLLink/'+testName+'-conclusion.owl');const result=m_reasoner.isEntailed(asSet(c.logicalAxioms()));assertTrue(result,'Test '+testName+' failed! ');}
 else{const result=!m_reasoner.isConsistent();assertTrue(result,'Test '+testName+' failed! ');}
}
assertSourceNonSimpleResource('res/OWLLink/19.owl');

});
