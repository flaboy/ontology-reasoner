// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadOntologyWithAxioms, createReasoner, assertABoxSatisfiable, m_dataFactory, IRI, NS, assertTrue, m_reasoner, assertFalse, sourceIndependentReasoner, sourceBooleanAnd, assertRuleSafetyRejection} from "../../../../../support/harness.ts";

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

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:100
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testRuleNonSimple()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":100,"endLine":121,"sha256":"be1c671cb0208b2a1020aa03aeac8870d11f85e9bb546d4d08c4a4025af8257f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a))\n" + "Declaration(NamedIndividual(:b))\n"
                + "Declaration(ObjectProperty(:t))\n" + "Declaration(ObjectProperty(:s))\n"
                + "TransitiveObjectProperty(:t)\n"
                + "ClassAssertion(ObjectSomeValuesFrom(:t ObjectSomeValuesFrom(:t ObjectOneOf(:b))) :a)\n"
                // t(x, y) -> s(x, y)
                + "DLSafeRule(\n" + "  Body(ObjectPropertyAtom(:t Variable(:x) Variable(:y)))\n"
                + "  Head(ObjectPropertyAtom(:s Variable(:x) Variable(:y)))\n" + ")";
        loadOntologyWithAxioms(axioms);
        createReasoner();

        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let t = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "t"));
        // OWLObjectProperty
        // s=m_dataFactory.getOWLObjectProperty(IRI.create(AbstractReasonerTest.NS
        // + "s"));
        assertTrue(m_reasoner.hasObjectPropertyRelationship(a, t, b));
        // The following fails because transitive properties in rules do not
        // work correctly
        // assertTrue(m_reasoner.hasObjectPropertyRelationship(a, s, b));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:123
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testRuleNotAxiom()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":123,"endLine":143,"sha256":"1095cadc07c12c2b9d9f3f7237e12c325d869f5c7d66026b7090be0e2fad15e8","assertions":6,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a))\n" + "Declaration(NamedIndividual(:b))\n"
                + "Declaration(Class(:A))\n" + "Declaration(Class(:B))\n" + "ClassAssertion(:A :a)\n"
                + "ClassAssertion(:A :b)\n"
                // A(x) -> B(x)
                + "DLSafeRule(\n" + "  Body(ClassAtom(:A Variable(:x)))\n" + "  Head(ClassAtom(:B Variable(:x)))"
                + "\n" + ")";
        loadOntologyWithAxioms(axioms);
        createReasoner();

        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let A = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        assertFalse(m_reasoner.isEntailed(m_dataFactory.getOWLSubClassOfAxiom(A, B)));
        assertTrue(m_reasoner.getInstances(A, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(A, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(A, false).containsEntity(a));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:145
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testSimpleRule2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":145,"endLine":170,"sha256":"1503f07fc26ae89b1cb5be4df35810f15ecda4d9a67b9322b9dd864945ac4321","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:sensor))" + "Declaration(NamedIndividual(:kitchen))"
                + "Declaration(NamedIndividual(:pda))" + "Declaration(Class(:BluetoothSensor))"
                + "Declaration(Class(:Location))" + "Declaration(Class(:BluetoothDevice))"
                + "Declaration(ObjectProperty(:hasLocation))" + "Declaration(ObjectProperty(:detects))"
                + "ClassAssertion(:BluetoothDevice :pda)\n" + "ClassAssertion(:BluetoothSensor :sensor)\n"
                + "ClassAssertion(:Location :kitchen)\n" + "ObjectPropertyAssertion(:detects :sensor :pda)\n"
                + "ObjectPropertyAssertion(:hasLocation :sensor :kitchen)\n"
                // BluetoothDevice(vbd) /\ BluetoothSensor(vbs) /\ Location(vl)
                // /\ detects(vbs, vl) /\ hasLocation(vbs, vl) ->
                // hasLocation(vbd, vl)
                + "DLSafeRule(" + "  Body(" + "    ClassAtom(:BluetoothDevice Variable(:vbd)) "
                + "    ClassAtom(:BluetoothSensor Variable(:vbs)) " + "    ClassAtom(:Location Variable(:vl)) "
                + "    ObjectPropertyAtom(:detects Variable(:vbs) Variable(:vbd)) "
                + "    ObjectPropertyAtom(:hasLocation Variable(:vbs) Variable(:vl))" + "  )"
                + "  Head(ObjectPropertyAtom(:hasLocation Variable(:vbd) Variable(:vl)))" + ")";
        loadOntologyWithAxioms(axioms);

        let pda = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "pda"));
        let k = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "kitchen"));
        let hasLocation = m_dataFactory
                .getOWLObjectProperty(IRI.create(NS + "hasLocation"));

        let owlReasoner = sourceIndependentReasoner();
        assertTrue(owlReasoner.getObjectPropertyValues(pda, hasLocation).containsEntity(k));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:172
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testSimpleRule()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":172,"endLine":185,"sha256":"29054ef95576a53666ff76a62e6caa0c19b343dabe6c7b3ae7580f9c0fef07c1","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A :B)\n" + "ClassAssertion(:A :a)\n" + "ClassAssertion(:D :b)\n"
        // B(x) -> C(x)
                + "DLSafeRule(Body(ClassAtom(:B Variable(:x))) Head(ClassAtom(:C Variable(:x))))";
        loadOntologyWithAxioms(axioms);

        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));

        createReasoner();
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(b));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:187
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testRuleWithConstants()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":187,"endLine":199,"sha256":"0296fdb47e4772b926f0bda1b6ef79ad1b8347199246b602155c61c07e2e8ae8","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A :B)" + "ClassAssertion(:A :a)" + "ClassAssertion(:D :b)"
        // B(x) -> C(a)
                + "DLSafeRule(Body(ClassAtom(:B Variable(:x))) Head(ClassAtom(:C :a)))";
        loadOntologyWithAxioms(axioms);

        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));
        createReasoner();
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(b));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:201
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testRuleWithConstants2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":201,"endLine":230,"sha256":"a7a0d2386235656c7c2f81fe901d2b687b6ef53657dd3e041ecf0abd6ff435ad","assertions":5,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(ObjectSomeValuesFrom(:r owl:Thing) :a)" + "ObjectPropertyAssertion(:r :a :b)"
        // r(x, y) -> s(x, y)
                + "DLSafeRule(Body(ObjectPropertyAtom(:r Variable(:x) Variable(:y))) Head(ObjectPropertyAtom(:s Variable(:x) Variable(:y))))"
                // r(x, b) -> sb(x, b)
                + "DLSafeRule(Body(ObjectPropertyAtom(:r Variable(:x) :b)) Head(ObjectPropertyAtom(:sb Variable(:x) :b)))"
                // s(a, x) -> sa(a, b)
                + "DLSafeRule(Body(ObjectPropertyAtom(:s :a Variable(:x))) Head(ObjectPropertyAtom(:sa :a :b)))"
                // r(a, b) -> q(a, b)
                + "DLSafeRule(Body(ObjectPropertyAtom(:r :a :b)) Head(ObjectPropertyAtom(:q :a :b)))";
        loadOntologyWithAxioms(axioms);
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "r"));
        let s = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "s"));
        let sa = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "sa"));
        let sb = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "sb"));
        let q = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "q"));
        createReasoner();
        let result = m_reasoner.getObjectPropertyValues(a, r);
        assertTrue(result.isSingleton() && result.containsEntity(b));
        result = m_reasoner.getObjectPropertyValues(a, s);
        assertTrue(result.isSingleton() && result.containsEntity(b));
        result = m_reasoner.getObjectPropertyValues(a, sa);
        assertTrue(result.isSingleton() && result.containsEntity(b));
        result = m_reasoner.getObjectPropertyValues(a, sb);
        assertTrue(sourceBooleanAnd(result.isSingleton(),result.containsEntity(b)));
        result = m_reasoner.getObjectPropertyValues(a, q);
        assertTrue(result.isSingleton() && result.containsEntity(b));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:232
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testRuleWithDatatypes()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":232,"endLine":244,"sha256":"2233876646a8e65b547d56ba12529f809934845f0936fb9211794af2e60b93aa","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "DataPropertyAssertion(:dp :a \"18\"^^xsd:short)"
                + "DataPropertyAssertion(:dp :b \"17\"^^xsd:short)"
                // dp(x, "18"^^xsd:integer) -> C(x)
                + "DLSafeRule(Body(DataPropertyAtom(:dp Variable(:x) \"18\"^^xsd:integer)) Head(ClassAtom(:C Variable(:x))))";
        loadOntologyWithAxioms(axioms);
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));
        createReasoner();
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(a));
        assertFalse(m_reasoner.getInstances(C, false).containsEntity(b));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:246
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testRuleWithDatatypes2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":246,"endLine":270,"sha256":"7b9216ec2cb9ad0d56546db940d3fa4ace0bdaaf3cc2f0727bb2533e7651dcf5","assertions":6,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(DataSomeValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:minInclusive \"10\"^^xsd:integer)) :a)"
                + "DataPropertyAssertion(:dp :b \"10\"^^xsd:short)"
                + "DataPropertyAssertion(:dp :c \"25\"^^xsd:integer)" + "ClassAssertion(ObjectComplementOf(:C) :a)"
                // dp(x, y) /\ DatatypeRestriction(xsd:int xsd:minInclusive
                // "15"^^xsd:int)(y) -> C(x)
                + "DLSafeRule(Body(DataPropertyAtom(:dp Variable(:x) Variable(:y)) DataRangeAtom(DatatypeRestriction(xsd:int xsd:minInclusive \"15\"^^xsd:int) Variable(:y))) Head(ClassAtom(:C Variable(:x))))"
                // dp(x, y) /\ DataComplementOf(DatatypeRestriction(xsd:int
                // xsd:minInclusive "15"^^xsd:int))(y) -> D(x)
                + "DLSafeRule(Body(DataPropertyAtom(:dp Variable(:x) Variable(:y)) DataRangeAtom(DataComplementOf(DatatypeRestriction(xsd:int xsd:minInclusive \"15\"^^xsd:int)) Variable(:y))) Head(ClassAtom(:D Variable(:x))))";
        loadOntologyWithAxioms(axioms);
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let c = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "c"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));
        let D = m_dataFactory.getOWLClass(IRI.create(NS + "D"));

        createReasoner();
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(c));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(D, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(D, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(D, false).containsEntity(c));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:272
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testRuleWithFreshIndividuals()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":272,"endLine":288,"sha256":"098cebb262ab1f2edef37aefbeb0fbef7dc717139d01325d9422efa03cbbafe7","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a)"
                // A(x) -> B(b)
                + "DLSafeRule(Body(ClassAtom(:A Variable(:x))) Head(ClassAtom(:B :b)))"
                // B(x) -> C(x)
                + "DLSafeRule(Body(ClassAtom(:B Variable(:x))) Head(ClassAtom(:C Variable(:x))))";
        loadOntologyWithAxioms(axioms);
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));
        createReasoner();
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(b));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(B, false).containsEntity(a));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:290
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testAddingFactsByRules()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":290,"endLine":326,"sha256":"bafbd2ce2ce818142360caaa06ec8262cc5593aa92cc359e38cdc0b1ee832df6","assertions":14,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a)"
                // -> B(a)
                + "DLSafeRule(Body() Head(ClassAtom(:B :a)))"
                // -> B(b)
                + "DLSafeRule(Body() Head(ClassAtom(:B :b)))"
                // B(x) -> C(x)
                + "DLSafeRule(Body(ClassAtom(:B Variable(:x))) Head(ClassAtom(:C Variable(:x))))"
                // B(x) /\ A(x) -> D(x)
                + "DLSafeRule(Body(ClassAtom(:B Variable(:x)) ClassAtom(:A Variable(:x))) Head(ClassAtom(:D Variable(:x))))"
                // B(x) /\ D(y) -> E(e)
                + "DLSafeRule(Body(ClassAtom(:B Variable(:x)) ClassAtom(:D Variable(:y))) Head(ClassAtom(:E :e)))";
        loadOntologyWithAxioms(axioms);
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let e = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "e"));
        let A = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));
        let D = m_dataFactory.getOWLClass(IRI.create(NS + "D"));
        let E = m_dataFactory.getOWLClass(IRI.create(NS + "E"));
        createReasoner();
        assertTrue(m_reasoner.getInstances(A, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(A, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(b));
        assertTrue(!m_reasoner.getInstances(B, false).containsEntity(e));
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(b));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(e));
        assertTrue(m_reasoner.getInstances(D, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(D, false).containsEntity(b));
        assertTrue(!m_reasoner.getInstances(D, false).containsEntity(e));
        assertTrue(!m_reasoner.getInstances(E, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(E, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(E, false).containsEntity(e));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:328
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testLloydTopor()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":328,"endLine":346,"sha256":"b9a5d8d22cfca732cf487dc502234badc1e11b0a1524ca60550a9cfcc37df2b9","assertions":6,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a)" + "ClassAssertion(:B :b)"
        // A(x) -> B(x) /\ C(x)
                + "DLSafeRule(Body(ClassAtom(:A Variable(:x))) Head(ClassAtom(:B Variable(:x)) ClassAtom(:C Variable(:x))))";
        loadOntologyWithAxioms(axioms);
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let A = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));

        createReasoner();
        assertTrue(m_reasoner.getInstances(A, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(A, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(b));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(b));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:348
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testDataRangeSafety()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":348,"endLine":358,"sha256":"0d953d6e0961603fd34e00ff8b9961fc4d3917384c9c569d4c121ed7d641051f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a)"
                // A(x) /\ xsd:integer(y) -> dp(x, y)
                + "DLSafeRule(Body(ClassAtom(:A Variable(:x)) DataRangeAtom(xsd:integer Variable(:y))) Head(DataPropertyAtom(:dp Variable(:x) Variable(:y))))";
        loadOntologyWithAxioms(axioms);
        assertRuleSafetyRejection(()=>createReasoner());

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:360
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testSeveralVars()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":360,"endLine":405,"sha256":"74864bf6a651d89bcfefb75e9fd6fc240331f2f436270d85be9c6dc3e454260d","assertions":12,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a) ClassAssertion(:B :b) ClassAssertion(:C :c) ClassAssertion(:D :d) ClassAssertion(:E :e)"
                + "ObjectPropertyAssertion(:rab :a :b) ObjectPropertyAssertion(:rac :a :c) ObjectPropertyAssertion(:rcd :c :d)"
                // A(xa) /\ B(b) /\ rab(xa, xb) /\ rac(xa, xc) /\ rcd(xc, xd) /\
                // E(xe) -> Ap(xa) /\ Bp(xb) /\ Cp(c) /\ Dp(xd) /\ Ep(xe) /\
                // rae(xa, xe)
                + "DLSafeRule(Body(" + "ClassAtom(:A Variable(:xa)) " + "ClassAtom(:B :b) "
                + "ObjectPropertyAtom(:rab Variable(:xa) Variable(:xb))"
                + "ObjectPropertyAtom(:rac Variable(:xa) Variable(:xc))"
                + "ObjectPropertyAtom(:rcd Variable(:xc) Variable(:xd))" + "ClassAtom(:E Variable(:xe)) " + ") Head("
                + "ClassAtom(:Ap Variable(:xa)) " + "ClassAtom(:Bp Variable(:xb)) " + "ClassAtom(:Cp :c) "
                + "ClassAtom(:Dp Variable(:xd)) " + "ClassAtom(:Ep Variable(:xe)) "
                + "ObjectPropertyAtom(:rae Variable(:xa) Variable(:xe))" + "))";
        loadOntologyWithAxioms(axioms);
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));
        let c = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "c"));
        let d = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "d"));
        let e = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "e"));
        let A = m_dataFactory.getOWLClass(IRI.create(NS + "A"));
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let E = m_dataFactory.getOWLClass(IRI.create(NS + "E"));
        let Ap = m_dataFactory.getOWLClass(IRI.create(NS + "Ap"));
        let Bp = m_dataFactory.getOWLClass(IRI.create(NS + "Bp"));
        let Cp = m_dataFactory.getOWLClass(IRI.create(NS + "Cp"));
        let Dp = m_dataFactory.getOWLClass(IRI.create(NS + "Dp"));
        let Ep = m_dataFactory.getOWLClass(IRI.create(NS + "Ep"));
        let rcd = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "rcd"));
        let rae = m_dataFactory.getOWLObjectProperty(IRI.create(NS + "rae"));

        createReasoner();
        assertTrue(m_reasoner.getInstances(Ap, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(Bp, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(Cp, false).containsEntity(c));
        assertTrue(m_reasoner.getInstances(Dp, false).containsEntity(d));
        assertTrue(m_reasoner.getInstances(Ep, false).containsEntity(e));
        assertTrue(m_reasoner.getInstances(A, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(A, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(b));
        assertTrue(m_reasoner.getInstances(E, false).containsEntity(e));
        let result = m_reasoner.getObjectPropertyValues(c, rcd);
        assertTrue(result.containsEntity(d));
        result = m_reasoner.getObjectPropertyValues(a, rae);
        assertTrue(result.containsEntity(e));
        assertTrue(result.isSingleton());

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:407
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testPositiveBodyDataRange()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":407,"endLine":419,"sha256":"def8db256bf123e83277d89fcf66e51faf3ce7f219197ab47457a18f67d20197","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a) SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:minInclusive \"6\"^^xsd:integer xsd:maxInclusive \"9\"^^xsd:integer)))"
                // dp(x, y) /\ ((xsd:integer >= 5) and (xsd:decimal <= 10))(y)
                // /\ (xsd:int <= 9)(y) -> B(x)
                + "DLSafeRule(Body(" + "DataPropertyAtom(:dp Variable(:x) Variable(:y)) "
                + "DataRangeAtom(DataIntersectionOf(DatatypeRestriction(xsd:integer xsd:minInclusive \"5\"^^xsd:int) DatatypeRestriction(xsd:decimal xsd:maxInclusive \"10\"^^xsd:int)) Variable(:y))"
                + ") Head(ClassAtom(:B Variable(:x))))";
        loadOntologyWithAxioms(axioms);
        let B = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        createReasoner();
        assertTrue(m_reasoner.getInstances(B, false).containsEntity(a));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:421
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testNegativeBodyDataRange()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":421,"endLine":438,"sha256":"c93fab3941ae522e4190906210ecb93cd5e446992aa60820a11454037afa03d9","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a) ClassAssertion(:B :b)"
                + "SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:minInclusive \"6\"^^xsd:integer xsd:maxInclusive \"9\"^^xsd:integer)))"
                + "SubClassOf(:B DataHasValue(:dp \"abc\"))"
                // dp(x, y) /\ not((xsd:integer >= 5) and (xsd:decimal <=
                // 10))(y) -> C(x)
                + "DLSafeRule(Body(" + "DataPropertyAtom(:dp Variable(:x) Variable(:y)) "
                + "DataRangeAtom(DataComplementOf(DataIntersectionOf(DatatypeRestriction(xsd:integer xsd:minInclusive \"5\"^^xsd:int) DatatypeRestriction(xsd:decimal xsd:maxInclusive \"10\"^^xsd:int))) Variable(:y))"
                + ") Head(ClassAtom(:C Variable(:x))))";
        loadOntologyWithAxioms(axioms);
        let C = m_dataFactory.getOWLClass(IRI.create(NS + "B"));
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));

        createReasoner();
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(b));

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

// src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java:472
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RulesTest#testDiffrentFrom2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RulesTest.java","startLine":472,"endLine":486,"sha256":"622786bb6813c185f293676ff279c79c3f423fd9c549e5316fdaf42e1c682502","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:A :a) ClassAssertion(:B :b) DisjointClasses(:A :B) ObjectPropertyAssertion(:r :a :b)"
                // r(x, y) /\ DifferentFrom(x, y)-> C(x)
                + "DLSafeRule(Body(" + "ObjectPropertyAtom(:r Variable(:x) Variable(:y)) "
                + "DifferentIndividualsAtom(Variable(:x) Variable(:y))) Head(ClassAtom(:C Variable(:x))))";
        loadOntologyWithAxioms(axioms);

        let C = m_dataFactory.getOWLClass(IRI.create(NS + "C"));
        let a = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "a"));
        let b = m_dataFactory.getOWLNamedIndividual(IRI.create(NS + "b"));

        createReasoner();
        assertTrue(m_reasoner.getInstances(C, false).containsEntity(a));
        assertTrue(!m_reasoner.getInstances(C, false).containsEntity(b));

});
