// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, StringBuilder, loadReasonerWithAxioms, OWLManager, IRI, PL, assertInstanceOf, assertABoxSatisfiable, assertSubsumedBy, assertSatisfiable} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:20
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testConceptWithDatatypes()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":20,"endLine":45,"sha256":"7938771504703f987b594bec6d6af41e64fa4636f4b73b2d8776f1388b3a42fc","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:a))");
        buffer.append("Declaration(Class(:A))");
        buffer.append("Declaration(Class(:B))");
        buffer.append("Declaration(Class(:C))");
        buffer.append("Declaration(ObjectProperty(:f))");
        buffer.append("Declaration(DataProperty(:dp))");

        buffer.append("SubClassOf(:A ObjectSomeValuesFrom(:f :B))");
        buffer.append("SubClassOf(:A ObjectSomeValuesFrom(:f :C))");
        buffer.append("SubClassOf(:B DataSomeValuesFrom(:dp DataOneOf( \"abc\"^^xsd:string \"def\"^^xsd:string )))");
        buffer.append("SubClassOf(:C DataHasValue(:dp \"abc@\"^^rdf:PlainLiteral))");
        buffer.append("FunctionalObjectProperty(:f)");
        buffer.append("ClassAssertion(:A :a)");
        loadReasonerWithAxioms(buffer.toString());

        let df = OWLManager.createOWLOntologyManager().getOWLDataFactory();
        let a = df.getOWLNamedIndividual(IRI.create("file:/c/test.owl#a"));
        let f = df.getOWLObjectProperty(IRI.create("file:/c/test.owl#f"));
        let dp = df.getOWLDataProperty(IRI.create("file:/c/test.owl#dp"));

        let desc = df.getOWLObjectSomeValuesFrom(f,
                df.getOWLDataSomeValuesFrom(dp, df.getOWLDataOneOf(PL("abc", ""))));
        assertInstanceOf(desc, a, true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:47
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testConceptWithDatatypes2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":47,"endLine":63,"sha256":"a81728a01b3cd00a8aaafb9441229dee634f3b4d1800c72e0326f70667bf6299","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:a))");
        buffer.append("Declaration(Class(:A))");
        buffer.append("Declaration(DataProperty(:dp))");

        buffer.append("SubClassOf(:A DataAllValuesFrom(:dp DataComplementOf(rdfs:Literal)))");
        buffer.append("ClassAssertion(:A :a)");
        loadReasonerWithAxioms(buffer.toString());

        let df = OWLManager.createOWLOntologyManager().getOWLDataFactory();
        let a = df.getOWLNamedIndividual(IRI.create("file:/c/test.owl#a"));
        let dp = df.getOWLDataProperty(IRI.create("file:/c/test.owl#dp"));

        let desc = df.getOWLDataSomeValuesFrom(dp, df.getTopDatatype());
        assertInstanceOf(desc, a, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:65
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testConceptWithNominals()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":65,"endLine":93,"sha256":"168b06db559db327feba666ee0b9bb011b68203f6c9c0f2f6c7df5ec2ed0bd2a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:a))");
        buffer.append("Declaration(NamedIndividual(:b))");
        buffer.append("Declaration(NamedIndividual(:o))");
        buffer.append("Declaration(Class(:A))");
        buffer.append("Declaration(Class(:B))");
        buffer.append("Declaration(ObjectProperty(:f1))");
        buffer.append("Declaration(ObjectProperty(:f2))");
        buffer.append("Declaration(DataProperty(:dp))");

        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :a)");
        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :b)");
        buffer.append("InverseFunctionalObjectProperty(:f1)");
        buffer.append("InverseFunctionalObjectProperty(:f2)");
        buffer.append("ClassAssertion(ObjectAllValuesFrom(:f1 :A) :a)");
        buffer.append("ClassAssertion(ObjectAllValuesFrom(:f1 :B) :b)");
        loadReasonerWithAxioms(buffer.toString());

        let df = OWLManager.createOWLOntologyManager().getOWLDataFactory();
        let o = df.getOWLNamedIndividual(IRI.create("file:/c/test.owl#o"));
        let f2 = df.getOWLObjectProperty(IRI.create("file:/c/test.owl#f2"));
        let invf2 = df.getOWLObjectInverseOf(f2);
        let A = df.getOWLClass(IRI.create("file:/c/test.owl#A"));
        let B = df.getOWLClass(IRI.create("file:/c/test.owl#B"));

        let desc = df.getOWLObjectAllValuesFrom(invf2, df.getOWLObjectIntersectionOf(A, B));
        assertInstanceOf(desc, o, true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:95
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testConceptWithNominals2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":95,"endLine":120,"sha256":"2774ec10ffd18b755dc68dff39060f4860a388173f3da256003adbd99426d7c2","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:a))");
        buffer.append("Declaration(NamedIndividual(:b))");
        buffer.append("Declaration(NamedIndividual(:o))");
        buffer.append("Declaration(Class(:A))");
        buffer.append("Declaration(Class(:B))");
        buffer.append("Declaration(ObjectProperty(:f1))");
        buffer.append("Declaration(ObjectProperty(:f2))");

        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :a)");
        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f1 ObjectSomeValuesFrom(:f2 ObjectOneOf(:o))) :b)");
        buffer.append("InverseFunctionalObjectProperty(:f1)");
        buffer.append("InverseFunctionalObjectProperty(:f2)");
        buffer.append("ClassAssertion(ObjectAllValuesFrom(:f1 :A) :a)");
        buffer.append("ClassAssertion(ObjectAllValuesFrom(:f1 :B) :b)");
        loadReasonerWithAxioms(buffer.toString());

        let df = OWLManager.createOWLOntologyManager().getOWLDataFactory();
        let a = df.getOWLNamedIndividual(IRI.create("file:/c/test.owl#a"));
        let b = df.getOWLNamedIndividual(IRI.create("file:/c/test.owl#b"));

        let desc = df.getOWLObjectIntersectionOf(df.getOWLObjectOneOf(a), df.getOWLObjectOneOf(b));
        assertInstanceOf(desc, a, true);
        assertInstanceOf(desc, b, true);

});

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

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:162
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testConceptWithNominals5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":162,"endLine":180,"sha256":"a6a94743a63eb9f71318c168a041ba56e24b2d15a3956806390f51f065c54924","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:a))");
        buffer.append("Declaration(NamedIndividual(:b))");
        buffer.append("Declaration(Class(:B))");
        buffer.append("Declaration(ObjectProperty(:f))");
        buffer.append("Declaration(DataProperty(:dp))");

        buffer.append("ClassAssertion(ObjectSomeValuesFrom(:f :B) :a)");
        buffer.append("ObjectPropertyAssertion(:f :a :b)");
        buffer.append("FunctionalObjectProperty(:f)");
        loadReasonerWithAxioms(buffer.toString());

        let df = OWLManager.createOWLOntologyManager().getOWLDataFactory();
        let b = df.getOWLNamedIndividual(IRI.create("file:/c/test.owl#b"));
        let B = df.getOWLClass(IRI.create("file:/c/test.owl#B"));

        assertSubsumedBy(df.getOWLObjectOneOf(b), B, true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java:182
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ComplexConceptTest#testJustifications()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ComplexConceptTest.java","startLine":182,"endLine":208,"sha256":"a0abf221a0c0a02ff3a00564b9147a19a5e901e433ec41a3905f46d514d675c7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // test for Matthew's justifications that HermiT originally didn't
        // answer correctly
        let buffer = new StringBuilder();
        buffer.append("Declaration(NamedIndividual(:Matt))");
        buffer.append("Declaration(NamedIndividual(:Gemma))");
        buffer.append("Declaration(Class(:Person))");
        buffer.append("Declaration(Class(:Sibling))");
        buffer.append("Declaration(ObjectProperty(:hasSibling))");
        buffer.append("Declaration(ObjectProperty(:f2))");
        buffer.append("Declaration(DataProperty(:dp))");

        buffer.append("ClassAssertion(:Person :Matt)");
        buffer.append("ClassAssertion(:Person :Gemma)");
        buffer.append("ObjectPropertyAssertion(:hasSibling :Matt :Gemma)");
        buffer.append("SubClassOf(ObjectIntersectionOf(:Person ObjectSomeValuesFrom(:hasSibling :Person)) :Sibling)");
        buffer.append("SubClassOf(:Sibling ObjectIntersectionOf(:Person ObjectSomeValuesFrom(:hasSibling :Person)))");
        loadReasonerWithAxioms(buffer.toString());

        let df = OWLManager.createOWLOntologyManager().getOWLDataFactory();
        let matt = df.getOWLNamedIndividual(IRI.create("file:/c/test.owl#Matt"));
        let sibling = df.getOWLClass(IRI.create("file:/c/test.owl#Sibling"));
        let desc = df.getOWLObjectIntersectionOf(df.getOWLObjectOneOf(matt),
                df.getOWLObjectComplementOf(sibling));

        assertSatisfiable(desc, false);

});
