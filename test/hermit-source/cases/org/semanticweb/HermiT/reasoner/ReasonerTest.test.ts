// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, loadOntologyWithAxioms, createReasoner, NS_C, m_dataFactory, assertFalse, m_reasoner, NS_OP, assertSubsumedBy, NS_NI, assertTrue, loadReasonerWithAxioms, assertABoxSatisfiable, assertSatisfiable, IRI} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:80
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIsEntailed()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":80,"endLine":95,"sha256":"34c053d1996f2cc340e7bac76d2051f049a648d3ce1847ddc8b597428546e8da","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("Declaration( Class( :Infection ) )" + "Declaration( Class( :DomainCategory ) )"
                + "Declaration( ObjectProperty( :attribute ) )" + "\n"
                + "SubClassOf( :Infection ObjectSomeValuesFrom( :attribute :DomainCategory ) )");
        createReasoner();
        let infection = NS_C("Infection");
        let notDomainCategory = m_dataFactory.getOWLObjectComplementOf(NS_C("DomainCategory"));
        let topOP = m_dataFactory.getOWLTopObjectProperty();
        let and = m_dataFactory.getOWLObjectIntersectionOf(infection,
                m_dataFactory.getOWLObjectAllValuesFrom(topOP, notDomainCategory));
        assertFalse(m_reasoner.isSatisfiable(and));
        let attribute = NS_OP("attribute");
        and = m_dataFactory.getOWLObjectIntersectionOf(infection,
                m_dataFactory.getOWLObjectAllValuesFrom(attribute, notDomainCategory));
        assertFalse(m_reasoner.isSatisfiable(and));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:97
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testUniversalRolePartitionedABox()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":97,"endLine":104,"sha256":"f888b926eb04d5ea095e4034eee0c4a586af43d410d9c241ae2e5c446564eebd","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("Declaration( Class( :A ) )" + "Declaration( Class( :B ) )"
                + "Declaration( NamedIndividual( :a ) )" + "\n" + "Declaration( NamedIndividual( :nb ) )" + "\n"
                + "SubClassOf( :A ObjectAllValuesFrom( owl:topObjectProperty :B ) )" + "\n"
                + "ClassAssertion( ObjectComplementOf( :B ) :nb )" + "\n" + "ClassAssertion( :A :a )");
        createReasoner();
        assertFalse(m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:468
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testUniversalRoleSubsumption()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":468,"endLine":476,"sha256":"8cc54a3fb35d4fc0f6b549cba82ff2d4f425976210611586157360c5bbc8cbbf","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("Declaration( Class( :C ) )" + "Declaration( Class( :D ) )"
                + "Declaration( Class( :E ) )" + "Declaration( Class( :Ax2 ) )" + "Declaration( Class( :Ax3 ) )"
                + "SubClassOf( :C :D )"
                + "EquivalentClasses( :Ax2 ObjectAllValuesFrom( owl:topObjectProperty ObjectUnionOf( ObjectComplementOf( :D ) :E ) ) )"
                + "EquivalentClasses( :Ax3 ObjectAllValuesFrom( owl:topObjectProperty ObjectUnionOf( ObjectComplementOf( :C ) :E ) ) )");
        createReasoner();
        assertSubsumedBy(NS_C(":Ax2"), NS_C(":Ax3"), false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:536
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testKeys3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":536,"endLine":547,"sha256":"00d18d888e4f48e2c2911981a113d0eff000fa52896e8001c3949904a1ac0b81","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("Declaration( Class( :GriffinFamilyMember ) )"
                + "Declaration( DataProperty( :hasName ) )" + "HasKey( :GriffinFamilyMember () ( :hasName ) )"
                + "DataPropertyAssertion( :hasName :Peter \"Peter\" )" + "ClassAssertion( :GriffinFamilyMember :Peter )"
                + "DataPropertyAssertion( :hasName :Peter_Griffin \"Peter\" )"
                + "ClassAssertion( :GriffinFamilyMember :Peter_Griffin )"
                + "DataPropertyAssertion( :hasName :StPeter \"Peter\" )");
        createReasoner();
        let peter = NS_NI("Peter");
        let stpeter = NS_NI("StPeter");
        assertTrue(!m_reasoner.isEntailed(m_dataFactory.getOWLSameIndividualAxiom(peter, stpeter)));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:549
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testEquivalentClassInstances()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":549,"endLine":557,"sha256":"41854bdf731f81543faa17a610d01d6da5eaa24e67276bc3d93882a492af7a47","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms(
                "Declaration(Class(:Car))" + "Declaration(Class(:Automobile))" + "Declaration(NamedIndividual(:car))"
                        + "Declaration(NamedIndividual(:auto))" + "EquivalentClasses(:Car :Automobile)"
                        + "ClassAssertion(:Car :car)" + "ClassAssertion(:Automobile :auto)");
        createReasoner();
        assertTrue(m_reasoner.hasType(NS_NI("car"), NS_C("Automobile"), false));
        assertTrue(m_reasoner.hasType(NS_NI("auto"), NS_C("Car"), false));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:580
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testBottomObjectPropertyAssertion()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":580,"endLine":588,"sha256":"a04a8b73c02e2684c9f45a0c3157efcac76fb6166315daddbd9e99fec2022468","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("Declaration(NamedIndividual(:a))" + "Declaration(NamedIndividual(:b))"
                + "Declaration(NamedIndividual(:c))" + "Declaration(ObjectProperty(:r))"
                + "Declaration(ObjectProperty(:s))"
                + "SubObjectPropertyOf(ObjectPropertyChain(:r :s) owl:bottomObjectProperty)"
                + "ObjectPropertyAssertion(:r :a :b)" + "ObjectPropertyAssertion(:s :b :c)");
        createReasoner();
        assertFalse(m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:672
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNegativeObjectPropertyAssertionWithNonSimple()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":672,"endLine":681,"sha256":"bdacb061436a90993fbeb7494c2ba4ef7c25e8203be6d8984650fbd96cc68cc4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms(
                "Declaration(Class(:A))" + "Declaration(NamedIndividual(:a))" + "Declaration(NamedIndividual(:b))"
                        + "Declaration(ObjectProperty(:r))" + "Declaration(ObjectProperty(:t))"
                        + "SubClassOf(:A ObjectSomeValuesFrom(:t ObjectSomeValuesFrom(:t ObjectOneOf(:b))))"
                        + "TransitiveObjectProperty(:t)" + "SubObjectPropertyOf(:t ObjectInverseOf(:r))"
                        + "ClassAssertion(:A :a)" + "NegativeObjectPropertyAssertion(:r :b :a)");
        createReasoner();
        assertFalse(m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:773
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testUnknownDatatypes()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":773,"endLine":784,"sha256":"de37551c0b175f46bcccaf51e73bdb164e15feaafefb423c346a3eb3aae0f39d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("Declaration(DataProperty(:dp1))" + "Declaration(DataProperty(:dp2))"
                + "Declaration(Datatype(<internal:unknown-datatype#A>))" + "Declaration(Class(:A))"
                + "DataPropertyRange(:dp1 DataOneOf( \"1\"^^xsd:integer ) )"
                + "DataPropertyRange(:dp2 DataOneOf( \"1\"^^xsd:integer ) )"
                + "SubClassOf(:A DataSomeValuesFrom(:dp1 <internal:unknown-datatype#A>))"
                + "SubClassOf(:A DataSomeValuesFrom(:dp2 DataComplementOf(<internal:unknown-datatype#A>)))"
                + "ClassAssertion(:A :i)");

        createReasoner();
        assertFalse(m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:798
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testRoleChainsWithTransitiveSymmetric()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":798,"endLine":811,"sha256":"2230b58aafde5e85ed1f1f7f403c0d6590db9822df9d85f1a8e359513d6eb8d2","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadOntologyWithAxioms("Declaration(ObjectProperty(:r))" + "Declaration(ObjectProperty(:p))"
                + "Declaration(ObjectProperty(:s))" + "Declaration(ObjectProperty(:t))"

                + "SubClassOf(ObjectSomeValuesFrom(:r owl:Thing) ObjectSomeValuesFrom(:s owl:Thing))"
                + "SubObjectPropertyOf(ObjectPropertyChain(ObjectInverseOf(:r) :s) :s)" + "SubObjectPropertyOf(:s :t)"
                + "SubObjectPropertyOf(:r :p)" + "TransitiveObjectProperty(:t)" + "SymmetricObjectProperty(:t)"

                + "ObjectPropertyDomain(:r :A)" + "ObjectPropertyRange(:r :B)"
                + "SubClassOf(:A ObjectAllValuesFrom(:t ObjectComplementOf(:B)))"
                + "ObjectPropertyAssertion(:r :a :b)");
        createReasoner();
        assertFalse(m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1099
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testDataTypeRestriction()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1099,"endLine":1106,"sha256":"e1e33a26ae5a62051c00d6c796b5dac6ec0fd043c1523c9b14cb18562cacb5d6","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:byte xsd:minInclusive \"4.5\"^^xsd:decimal xsd:maxInclusive \"7\"^^xsd:short)))"
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:decimal xsd:minInclusive \"6.0\"^^xsd:decimal xsd:maxInclusive \"6.8\"^^xsd:decimal)))"
                + "SubClassOf(:A DataSomeValuesFrom(:dp owl:real))" + "ClassAssertion(:A :a)"
                + "NegativeDataPropertyAssertion(:dp :a \"6\"^^xsd:unsignedInt)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1144
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testTransitivity()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1144,"endLine":1150,"sha256":"b2f8bb3d97f04eccd6e20e7681e1342b26547f5ad01b266e91a2a7c4da464345","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyRange(:isSiblingOf :Person)" + "DisjointClasses(:Person :Sex)"
                + "SubClassOf(:Person ObjectSomeValuesFrom(:hasGender :Sex))" + "TransitiveObjectProperty(:isSiblingOf)"
                + "SymmetricObjectProperty(:isSiblingOf)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1253
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testDomainRange()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1253,"endLine":1263,"sha256":"ccc5d341be25f14ca0284096588d752db9a133756f42f9994009e71264049b0c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:p1))" + "Declaration(DataProperty(:p2))"
                + "Declaration(DataProperty(:p3))" + "Declaration(DataProperty(:p4))" + "Declaration(DataProperty(:p5))"
                + "Declaration(DataProperty(:p6))" + "Declaration(Class(:c2))" + "Declaration(Class(:c3))"
                + "Declaration(Class(:c4))" + "Declaration(Class(:c5))" + "Declaration(Class(:c6))"
                + "DataPropertyRange(:p1 rdf:PlainLiteral)" + "DataPropertyDomain(:p2 :c2)"
                + "ObjectPropertyRange(:p3 :c3)" + "ObjectPropertyDomain(:p4 :c4)" + "AnnotationPropertyDomain(:p5 :c5)"
                + "AnnotationPropertyRange(:p6 rdf:PlainLiteral)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1265
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testDateTime2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1265,"endLine":1271,"sha256":"f88137aa5f86121da8f96fa2dc9099ad40a5b99f106aa85d1e262c6731fd77ad","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:dateTime xsd:minInclusive \"2008-10-08T20:44:11.656+01:00\"^^xsd:dateTime)))"
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:dateTime xsd:maxInclusive \"2008-10-08T20:44:11.656+01:00\"^^xsd:dateTime)))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1290
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testChains2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1290,"endLine":1296,"sha256":"0799893b463779746e54e16355dc4262b90d94ce69434af226313c8848a8ca16","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:p :a :b)" + "ObjectPropertyAssertion(:q :b :c)"
                + "SubObjectPropertyOf(ObjectPropertyChain(:p :q) :p)" + "ObjectPropertyAssertion(:p :a :b)"
                + "ObjectPropertyAssertion(:q :b :c)" + "NegativeObjectPropertyAssertion(:p :a :c)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1310
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testChains4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1310,"endLine":1316,"sha256":"49cf50fb8e2f92af723ec1ba52a1aa11c3d489bcf4af2c12e76002531e6004d3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf( ObjectPropertyChain( :t :t ) :t )" + "ObjectPropertyAssertion(:t :a :b)"
                + "ObjectPropertyAssertion(:t :b :c)" + "ClassAssertion(ObjectAllValuesFrom(:t :A) :a)"
                + "ClassAssertion(ObjectComplementOf(:A) :c)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1318
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testAnonymousIndiviuals1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1318,"endLine":1323,"sha256":"fd8ead2072c3ec49535489b388470edb0db23f549447f3d90d4e3b239602a936","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:r ObjectAllValuesFrom(:p :c))" + "ClassAssertion(:r :i)"
                + "ClassAssertion(ObjectComplementOf(:c) _:o)" + "ObjectPropertyAssertion( :p :i _:o )";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1325
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testDateTime()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1325,"endLine":1331,"sha256":"e6dc0316d181194530095b8eb9dbdb813801714e220fd7021af4787d9867e1d3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A DataHasValue(:dp \"2007-10-08T20:44:11.656+01:00\"^^xsd:dateTime))"
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:dateTime xsd:minInclusive \"2008-07-08T20:44:11.656+01:00\"^^xsd:dateTime xsd:maxInclusive \"2008-10-08T20:44:11.656+01:00\"^^xsd:dateTime)))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1333
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testDataRanges()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1333,"endLine":1339,"sha256":"c008e02bb4773ab027ca918246a05d242489e1ed0a3771c94ef9a2b71989d6f1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A DataAllValuesFrom(:dp owl:real))"
                + "SubClassOf(:A DataSomeValuesFrom(:dp DataOneOf(\"-INF\"^^xsd:float \"-0\"^^xsd:integer)) )"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1342
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testBottomDataProperty()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1342,"endLine":1346,"sha256":"16d6f4e392edd48c9db3349edda800117c42e851a595a75e4a64baa93b136959","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion( DataSomeValuesFrom( owl:bottomDataProperty rdfs:Literal ) :i )";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1348
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testChains()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1348,"endLine":1355,"sha256":"76111e30d73fa43eac5c058164f37db3b97d030d9370ef62a3285eb774247119","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf( ObjectPropertyChain( :hasMother :hasSister ) :hasAunt )"
                + "ObjectPropertyAssertion( :hasMother :Stewie :Lois )"
                + "ObjectPropertyAssertion( :hasSister :Lois :Carol )"
                + "NegativeObjectPropertyAssertion( :hasAunt :Stewie :Carol ) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1357
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testHasKeysOnlyNamed()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1357,"endLine":1366,"sha256":"ebc51473197567ce7c244bda7828a059363463ed07903983a60934f8ade3a401","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration( Class( :Person ) )" + "Declaration( Class( :Man ) )"
                + "Declaration( DataProperty( :hasSSN ) )" + "Declaration( ObjectProperty( :marriedTo ) )"
                + "HasKey( :Person () ( :hasSSN ) )" + "DataPropertyAssertion( :hasSSN :Peter \"123-45-6789\" )"
                + "ClassAssertion( :Person :Peter )"
                + "ClassAssertion( ObjectSomeValuesFrom( :marriedTo ObjectIntersectionOf( :Man DataHasValue( :hasSSN \"123-45-6789\"^^xsd:string ) ) ) :Lois )"
                + "SubClassOf( :Man :Person )" + "ClassAssertion( ObjectComplementOf( :Man ) :Peter )";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1368
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNegativeDataPropertyAssertion()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1368,"endLine":1374,"sha256":"b21ffa0322afc8a6c1f1b7bf9af2380d659e3da149ea4d3176b91bf68ba6d78f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration( DataProperty( :hasAge ) )"
                + "NegativeDataPropertyAssertion( :hasAge :Meg \"5\"^^xsd:integer )"
                + "DataPropertyAssertion( :hasAge :Meg \"5\"^^xsd:integer )";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1376
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testKeys()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1376,"endLine":1387,"sha256":"f0d60e98c007d80c864a6f74ef6d60f6970739a656742353525fcf9e5b4dfd9f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Class(:RegisteredPatient))" + "Declaration(DataProperty(:hasWaitingListN))"
                + "SubDataPropertyOf(:hasWaitingListN owl:topDataProperty)"
                + "Declaration(NamedIndividual(:TestPatient1))" + "ClassAssertion(:RegisteredPatient :TestPatient1)"
                + "DataPropertyAssertion(:hasWaitingListN :TestPatient1 \"123-45-6789\")"
                + "DataPropertyAssertion(:hasWaitingListN :TestPatient2 \"123-45-6789\")"
                + "Declaration(NamedIndividual(:TestPatient2))" + "ClassAssertion(:RegisteredPatient :TestPatient2)"
                + "HasKey(:RegisteredPatient () (:hasWaitingListN))"
                + "DifferentIndividuals(:TestPatient1 :TestPatient2)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1389
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testKeysNegatedClass()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1389,"endLine":1402,"sha256":"2b6f72b10b42660f14fc7fbaf5ee8ced87c6404433c5637fe0b33a1775bcd244","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Class(:RegisteredPatient))" + "Declaration(Class(:Staff))"
                + "Declaration(DataProperty(:hasWaitingListN))" + "Declaration(NamedIndividual(:TestPatient1))"
                + "Declaration(NamedIndividual(:TestPatient2))" + "DisjointClasses(:Staff :RegisteredPatient)"
                + "SubDataPropertyOf(:hasWaitingListN owl:topDataProperty)"
                + "ClassAssertion(:RegisteredPatient :TestPatient1)"
                + "ClassAssertion(:RegisteredPatient :TestPatient2)"
                + "DataPropertyAssertion(:hasWaitingListN :TestPatient1 \"123-45-6789\")"
                + "DataPropertyAssertion(:hasWaitingListN :TestPatient2 \"123-45-6789\")"
                + "HasKey(ObjectComplementOf(:Staff) () (:hasWaitingListN))"
                + "DifferentIndividuals(:TestPatient1 :TestPatient2)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1404
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNonUnaryKeys()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1404,"endLine":1415,"sha256":"77c1b8960dcac3df0096ab3cc24517e32e3372a6c7832819ba6731f526549254","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "HasKey(:Car () (:licensePlate :nationality))" + "ClassAssertion(:Car :myCar1)"
                + "ClassAssertion(:Car :myCar2)" + "ClassAssertion(:Car :myCar3)"
                + "DataPropertyAssertion(:licensePlate :myCar1 \"OD-SG-101\")"
                + "DataPropertyAssertion(:nationality :myCar1 \"German\")"
                + "DataPropertyAssertion(:licensePlate :myCar2 \"OD-SG-101\")"
                + "DataPropertyAssertion(:nationality :myCar2 \"German\")"
                + "DataPropertyAssertion(:licensePlate :myCar3 \"OD-SG-101\")"
                + "DataPropertyAssertion(:nationality :myCar3 \"British\")" + "DifferentIndividuals(:myCar1 :myCar2)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1417
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNonUnaryKeys2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1417,"endLine":1429,"sha256":"39ec25a26ee73e07734833d6b36b5666e1dff38dfa29170fafb329e5d723e30d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "HasKey(:Car () (:licensePlate :nationality))" + "ClassAssertion(:Car :myCar1)"
                + "ClassAssertion(:Car :myCar2)" + "ClassAssertion(:Car :myCar3)"
                + "DataPropertyAssertion(:licensePlate :myCar1 \"OD-SG-101\")"
                + "DataPropertyAssertion(:nationality :myCar1 \"German\")"
                + "DataPropertyAssertion(:licensePlate :myCar2 \"OD-SG-101\")"
                + "DataPropertyAssertion(:nationality :myCar2 \"German\")"
                + "DataPropertyAssertion(:licensePlate :myCar3 \"OD-SG-101\")"
                + "DataPropertyAssertion(:nationality :myCar3 \"British\")" + "DifferentIndividuals(:myCar1 :myCar3)"
                + "DifferentIndividuals(:myCar2 :myCar3)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1532
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testDataPropertySemantics()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1532,"endLine":1541,"sha256":"7fc415497939fd72e3a088082d34a0d3a800d19322c059fd2c0c2284a04a2d21","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "DataPropertyRange( :r xsd:nonNegativeInteger ) "
                + "DataPropertyRange( :r xsd:nonPositiveInteger ) " + "DataPropertyRange( :s xsd:nonNegativeInteger ) "
                + "DataPropertyRange( :s xsd:nonPositiveInteger ) "
                + "SubClassOf( :A DataSomeValuesFrom( :r DataOneOf(\"true\"^^xsd:boolean) )) "
                + "SubClassOf( :A DataSomeValuesFrom( :s DataOneOf(\"false\"^^xsd:boolean) )) "
                + "ClassAssertion( :A :a )";
        loadReasonerWithAxioms(axioms);
        assertFalse(m_reasoner.isConsistent());
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1572
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testWidmann1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1572,"endLine":1579,"sha256":"a6cdeb0af1ee918dc1dac3fee34e78ce168c57e60f849a36e590845c9609ac69","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(owl:Thing ObjectSomeValuesFrom(:a :p)) "
                + "SubClassOf(owl:Thing ObjectSomeValuesFrom(:b ObjectAllValuesFrom(:a ObjectSomeValuesFrom(:a ObjectComplementOf(:p))))) "
                + "InverseObjectProperties(:a :a-)" + "InverseObjectProperties(:b :b-)"
                + "SubClassOf(owl:Thing ObjectAllValuesFrom(:a- ObjectAllValuesFrom(:a- ObjectAllValuesFrom(:b ObjectAllValuesFrom(:b- :p))))) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1614
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testReflexivity()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1614,"endLine":1619,"sha256":"ec31d4c44d24b589c5bba3a4c93704154d97e27eaea56ff5c0ce518a95a1b223","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ReflexiveObjectProperty(:r) " + "ClassAssertion(ObjectAllValuesFrom(:r " + "owl:Nothing) :a) "
                + "ClassAssertion(owl:Thing :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1621
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNegProperties()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1621,"endLine":1626,"sha256":"ff49e3ff2b8b93a7fc41dcf98723716fd3f11a51883fd811f98980893add959d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:r :a :b) " + "ObjectPropertyAssertion(:r :b :c) "
                + "TransitiveObjectProperty(:r) " + "NegativeObjectPropertyAssertion(:r :a :c)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1628
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIrreflexivity()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1628,"endLine":1632,"sha256":"60f37335d8764a16326534bfb4fecbc79ad640c3a44d95eb00b992375e616478","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "IrreflexiveObjectProperty(:r) " + "ObjectPropertyAssertion(:r :a :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1634
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testRoleDisjointness_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1634,"endLine":1639,"sha256":"2cae9686558cc9a0a4b0e9c06160030c3e5587885bae1215c7beb8d4fbd30b0e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "DisjointObjectProperties(:r :s :t) " + "ObjectPropertyAssertion(:r :a :b) "
                + "ObjectPropertyAssertion(:s :a :b)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1641
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testRoleDisjointness_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1641,"endLine":1646,"sha256":"312965c13d627951de72874a330118ecf754975f9ca56d178ceaaf424fab03ce","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "DisjointObjectProperties(:r :s :t) " + "ObjectPropertyAssertion(:r :a :b) "
                + "ObjectPropertyAssertion(:t :a :b)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1648
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testRoleDisjointness2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1648,"endLine":1655,"sha256":"bdadc02e326beae51978873d0cee2a5d43d948af346f6ec175767191c76c3c8c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "DisjointObjectProperties(:r :s) " + "ClassAssertion(ObjectSomeValuesFrom(:r owl:Thing) :a) "
                + "ClassAssertion(ObjectSomeValuesFrom(:s owl:Thing) :a) " + "ClassAssertion(:C :a) "
                + "SubClassOf(:C ObjectMaxCardinality(1 :f)) " + "SubObjectPropertyOf(:r :f) "
                + "SubObjectPropertyOf(:s :f)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1657
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testExistsSelf1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1657,"endLine":1662,"sha256":"b8509fca4c1a214ca11543cb9c1e1a986ca1bc8eee00b3812aa19d3ba017da9c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(ObjectAllValuesFrom(:r " + "owl:Nothing) :a) "
                + "ClassAssertion(ObjectHasSelf(:r) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1664
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testExistsSelf2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1664,"endLine":1671,"sha256":"0ebcfdea125bd2588555d41d5101c60a9b57f5236cd203d7ba60f9a05bacdf19","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:B1 ObjectSomeValuesFrom(:r :C2)) "
                + "SubClassOf(:C2 ObjectSomeValuesFrom(:r :B2)) " + "SubClassOf(:B2 ObjectSomeValuesFrom(:r :C1)) "
                + "SubClassOf(:C1 ObjectSomeValuesFrom(:r :B1)) " + "ClassAssertion(:C1 :a) "
                + "ClassAssertion(ObjectAllValuesFrom(:r " + "ObjectHasSelf(:r)) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1673
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testAsymmetry()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1673,"endLine":1678,"sha256":"f64e35c983f7e0631a2be53daf37b584f8933c3d171d7b7a6fa9a9fe87051fe9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "AsymmetricObjectProperty(:as) " + "SubObjectPropertyOf(:r :as) "
                + "ObjectPropertyAssertion(:as :b :a) " + "ObjectPropertyAssertion(:r :a :b)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1680
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiability1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1680,"endLine":1684,"sha256":"96eee4835b4b95b5977c58fdb3f340853fe0de1c44d45cca642cc53f0d00e2b5","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ClassAssertion(:C :a) " + "ClassAssertion(ObjectComplementOf(:C) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1686
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiability2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1686,"endLine":1690,"sha256":"eb168aefcecfa36d110c0a886848cb1448897febe1767ff5eb127fce2da98feb","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(owl:Thing :C) " + "SubClassOf(owl:Thing " + "ObjectComplementOf(:C))";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1692
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiability3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1692,"endLine":1699,"sha256":"bb6c4c0669724453e0fc4754668ecd7ff3c468c54bc3c90914c808a30bb9cebd","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:Person " + "ObjectSomeValuesFrom(:hasParent :Person)) "
                + "SubClassOf(ObjectSomeValuesFrom(:hasParent " + "ObjectSomeValuesFrom(:hasParent :Person)) "
                + " :Grandchild) " + "ClassAssertion(:Person :peter) " + "ClassAssertion("
                + "ObjectComplementOf(:Grandchild) :peter)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1701
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiability4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1701,"endLine":1706,"sha256":"71d81bd4898fb016f61d5e536c19d06efb4f4c2fd4c806fab47ab3e9ca88c8c9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "FunctionalObjectProperty(:R) " + "ObjectPropertyAssertion(:R :a :b) "
                + "SubClassOf(owl:Thing ObjectSomeValuesFrom(:R :C)) " + "ClassAssertion(ObjectComplementOf(:C) :b)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1722
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSubsumption1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1722,"endLine":1729,"sha256":"6101cac3fb1b559c649d746a6da32e18f9c2f96a585edc6d8ceaed83642a097c","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:Person :Animal) " + "SubClassOf(:Student :Person) " + "SubClassOf(:Dog :Animal)";
        loadReasonerWithAxioms(axioms);
        assertSubsumedBy("Student", "Animal", true);
        assertSubsumedBy("Animal", "Student", false);
        assertSubsumedBy("Student", "Dog", false);
        assertSubsumedBy("Dog", "Student", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1731
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSubsumption2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1731,"endLine":1737,"sha256":"64033229afed3f5de9713312a4073c717999fa2f76f1c1289bb784584c1eeb11","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(:R :S) " + "EquivalentClasses(:A ObjectSomeValuesFrom(:R :C)) "
                + "EquivalentClasses(:B ObjectSomeValuesFrom(:S :C))";
        loadReasonerWithAxioms(axioms);
        assertSubsumedBy("A", "B", true);
        assertSubsumedBy("B", "A", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1739
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSubsumption3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1739,"endLine":1745,"sha256":"1b415d3b35e443370dc01c9e0d6e07adeb5cac3fa3034c61490c65c688b78957","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "EquivalentObjectProperties(:R :S) " + "EquivalentClasses(:A ObjectSomeValuesFrom(:R :C)) "
                + "EquivalentClasses(:B ObjectSomeValuesFrom(:S :C))";
        loadReasonerWithAxioms(axioms);
        assertSubsumedBy("A", "B", true);
        assertSubsumedBy("B", "A", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1747
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testHeinsohnTBox1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1747,"endLine":1760,"sha256":"ca8b6eb914a49eeab6c89fe017cc4ab3b6cbfb1de2c3308a88c60f8d532bdf15","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // Tests incoherency caused by disjoint concepts
        let axioms = "DisjointClasses(:c :d) SubClassOf(:e3 :c) " + "SubClassOf(:f :d) SubClassOf(:c1 :d1) "
                + "DisjointClasses(:c1 :d1) EquivalentClasses(:complex1 "
                + "ObjectIntersectionOf(:c :d)) EquivalentClasses(:complex2 "
                + "ObjectIntersectionOf(ObjectAllValuesFrom(:r "
                + "ObjectIntersectionOf(:c :d)) ObjectSomeValuesFrom(:r " + "owl:Thing))) EquivalentClasses(:complex3 "
                + "ObjectIntersectionOf(:e3 :f))";
        loadReasonerWithAxioms(axioms);
        assertSatisfiable("complex1", false);
        assertSatisfiable("complex2", false);
        assertSatisfiable("complex3", false);
        assertSatisfiable("c1", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1762
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testHeinsohnTBox2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1762,"endLine":1771,"sha256":"bf45268ad931cdf255e7ce650a4d342f4415786a21b4d223c1aff2a74d8a9397","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // Tests incoherency caused by number restrictions
        let axioms = "DisjointClasses(:c :d)" + "EquivalentClasses(:complex1 "
                + "ObjectIntersectionOf(ObjectMinCardinality(2 :r) " + "ObjectMaxCardinality(1 :r)))"
                + "EquivalentClasses(:complex2 " + "ObjectIntersectionOf(ObjectMaxCardinality(1 :r) "
                + "ObjectSomeValuesFrom(:r :c) ObjectSomeValuesFrom(:r :d)))";
        loadReasonerWithAxioms(axioms);
        assertSatisfiable("complex1", false);
        assertSatisfiable("complex2", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1773
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testHeinsohnTBox3c()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1773,"endLine":1785,"sha256":"b1670e5623e47956e1bd125c38e7ca6e10c773d9c3aad1e5f2525269c7508a17","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // Tests incoherency caused by the role hierarchy and number
        // restrictions
        let axioms = "DisjointClasses(:c :d)" + "SubClassOf(:a ObjectIntersectionOf(:c :d))"
                + "SubObjectPropertyOf(:t1 :tc)" + "SubObjectPropertyOf(:t1 :td)"
                + "SubClassOf(owl:Thing ObjectAllValuesFrom(:tc :c))"
                + "SubClassOf(owl:Thing ObjectAllValuesFrom(:td :d))" + "SubObjectPropertyOf(:tc :r)"
                + "SubObjectPropertyOf(:td :s)" + "EquivalentClasses(:complex1 "
                + "ObjectIntersectionOf(ObjectAllValuesFrom(:t1 :a) " + "ObjectMinCardinality(3 :t1) "
                + "ObjectMaxCardinality(1 :r) " + "ObjectMaxCardinality(1 :s)))";
        loadReasonerWithAxioms(axioms);
        assertSatisfiable("complex1", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1787
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testHeinsohnTBox3cIrh()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1787,"endLine":1795,"sha256":"44cceb87484491f3ada5c5cfcd95b8c7f9642017851b937abd75158e666f0068","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // Tests incoherency caused by number restrictions
        let axioms = "DisjointClasses(:c :d) " + "EquivalentClasses(:a ObjectUnionOf(:c :d))"
                + "EquivalentClasses(:complex1 ObjectIntersectionOf(" + "ObjectAllValuesFrom(:tt :a)"
                + "ObjectMinCardinality(3 :tt)" + "ObjectMaxCardinality(1 :tt :c)" + "ObjectMaxCardinality(1 :tt :d)"
                + "))";
        loadReasonerWithAxioms(axioms);
        assertSatisfiable("complex1", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1797
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testHeinsohnTBox3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1797,"endLine":1850,"sha256":"50919ccdc8f29d211998c3221ff5af8907a09b0354512066e41763bcd947c1a3","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // Tests incoherency caused by number restrictions and role hierarchy
        let buffer = "DisjointClasses(:c :d :e)"
        +"SubClassOf(:a ObjectUnionOf(:c :d))"
        +"SubObjectPropertyOf(:r1 :r)"
        +"SubObjectPropertyOf(:r2 :r)"
        +"SubObjectPropertyOf(:r3 :r)"
        +"SubObjectPropertyOf(:t1 :tt)"
        +"SubObjectPropertyOf(:t2 :tt)"
        +"SubObjectPropertyOf(:t3 :tt)"
        +"EquivalentClasses(:complex1a ObjectIntersectionOf("
        +"ObjectMinCardinality(1 :r)"
        +"ObjectSomeValuesFrom(:r :c)"
        +"ObjectSomeValuesFrom(:r :d)))"
        +"EquivalentClasses(:complex1b "
        +"ObjectMinCardinality(2 :r))"
        +"EquivalentClasses(:complex2a ObjectIntersectionOf("
        +"ObjectMaxCardinality(2 :r)"
        +"ObjectSomeValuesFrom(:r :c)"
        +"ObjectSomeValuesFrom(:r :d)"
        +"))"
        +"EquivalentClasses(:complex2b ObjectIntersectionOf("
        +"ObjectMaxCardinality(1 :r :c)"
        +"ObjectMaxCardinality(1 :r :d)"
        +"))"
        +"EquivalentClasses(:complex3a ObjectIntersectionOf("
        +"ObjectAllValuesFrom(:r :a)"
        +"ObjectMinCardinality(3 :r)"
        +"ObjectMaxCardinality(1 :r :c)"
        +"))"
        +"EquivalentClasses(:complex3b "
        +"ObjectMinCardinality(2 :r :d))"
        +"EquivalentClasses(:complex4a ObjectIntersectionOf("
        +"ObjectSomeValuesFrom(:r1 "
        +"ObjectIntersectionOf(ObjectMaxCardinality(1 :tt) "
        +"ObjectSomeValuesFrom(:t1 :c)))"
        +"ObjectSomeValuesFrom(:r2 "
        +"ObjectIntersectionOf(ObjectMaxCardinality(1 :tt) "
        +"ObjectSomeValuesFrom(:t2 :d)))"
        +"ObjectSomeValuesFrom(:r2 "
        +"ObjectIntersectionOf(ObjectMaxCardinality(1 :tt) "
        +"ObjectSomeValuesFrom(:t2 :d)))"
        +"ObjectSomeValuesFrom(:r3 "
        +"ObjectIntersectionOf(ObjectMaxCardinality(1 :tt) "
        +"ObjectSomeValuesFrom(:t3 :e)))"
        +"))"
        +"EquivalentClasses(:complex4b "
        +"ObjectMinCardinality(2 :r))";
        loadReasonerWithAxioms(buffer);
        assertSubsumedBy("complex1a", "complex1b", true);
        assertSubsumedBy("complex2a", "complex2b", true);
        assertSubsumedBy("complex3a", "complex3b", true);
        assertSubsumedBy("complex4a", "complex4b", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:1852
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testHeinsohnTBox3Modified()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":1852,"endLine":1860,"sha256":"63a30349a1071bb3f5fc82f48123d3925d8793f2f3dcb8b7d171267ae2198cb2","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "DisjointClasses(:C :D)"
        +"SubClassOf(:A ObjectMaxCardinality(2 :r))"
        +"SubClassOf(:A ObjectSomeValuesFrom(:r :C))"
        +"SubClassOf(:A ObjectSomeValuesFrom(:r :D))"
        + "SubClassOf(owl:Thing ObjectUnionOf(ObjectMinCardinality(2 :r :C) ObjectMinCardinality(2 :r :D) :B))";
        loadReasonerWithAxioms(buffer);
        assertSubsumedBy("A", "B", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2096
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT6()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2096,"endLine":2114,"sha256":"7c9613d242bad96a0a4d036c9ae3b8f0daf31769bc4999467c1c99a36d7b2181","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)"
        +"InverseObjectProperties(:f :f-)"
        +"TransitiveObjectProperty(:r)"
        +"SubObjectPropertyOf(:f :r)"
        +"FunctionalObjectProperty(:f)"
        +"EquivalentClasses(:d ObjectIntersectionOf(:c ObjectSomeValuesFrom(:f ObjectComplementOf(:c))))";
        loadReasonerWithAxioms(buffer);

        let c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));
        let d = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#d"));
        let invr = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));
        let invf = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f-"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectComplementOf(c),
                m_dataFactory.getOWLObjectSomeValuesFrom(invf, d),
                m_dataFactory.getOWLObjectAllValuesFrom(invr, m_dataFactory.getOWLObjectSomeValuesFrom(invf, d)));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2116
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT7a()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2116,"endLine":2132,"sha256":"8d48e576463f463044f3e38d0b13b7f419bf3d497ccec01328fddfe68d05c366","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)"
        +"InverseObjectProperties(:f :f-)"
        +"TransitiveObjectProperty(:r)"
        +"FunctionalObjectProperty(:f)";
        loadReasonerWithAxioms(buffer);

        let p1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p1"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));
        let invr = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(p1, m_dataFactory.getOWLObjectSomeValuesFrom(
                r, m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(p1,
                        m_dataFactory.getOWLObjectAllValuesFrom(invr, m_dataFactory.getOWLObjectComplementOf(p1))))));
        // [and p1 [some r [some r [and p1 [all r- [not p1]]]]]]
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2134
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT7b()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2134,"endLine":2158,"sha256":"67a531eb629800ff0bd3ad2cca638c213cd852ca4d6a010c0e4d60241a59143c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)"
        +"InverseObjectProperties(:f :f-)"
        +"TransitiveObjectProperty(:r)"
        +"FunctionalObjectProperty(:f)";
        loadReasonerWithAxioms(buffer);

        let p1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p1"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));
        let invr = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));

        let desc;
        desc = m_dataFactory
                .getOWLObjectIntersectionOf(p1,
                        m_dataFactory
                                .getOWLObjectSomeValuesFrom(r,
                                        m_dataFactory.getOWLObjectSomeValuesFrom(r,
                                                m_dataFactory.getOWLObjectIntersectionOf(p1,
                                                        m_dataFactory.getOWLObjectAllValuesFrom(invr,
                                                                m_dataFactory.getOWLObjectUnionOf(m_dataFactory
                                                                        .getOWLObjectComplementOf(p1),
                                                                m_dataFactory.getOWLObjectAllValuesFrom(r, p1)))))));

        assertSatisfiable(desc, true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2160
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT7c()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2160,"endLine":2176,"sha256":"557b3bf56b9314ccaec850adf4f19e1bf4972e65b2a53e08dea73924f64a06e0","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)"
        +"InverseObjectProperties(:f :f-)"
        +"TransitiveObjectProperty(:r)"
        +"FunctionalObjectProperty(:f)";
        loadReasonerWithAxioms(buffer);

        let p1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p1"));
        let f = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f"));
        let invf = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f-"));

        let desc;
        desc = m_dataFactory.getOWLObjectSomeValuesFrom(f,
                m_dataFactory.getOWLObjectIntersectionOf(p1, m_dataFactory.getOWLObjectAllValuesFrom(invf,
                        m_dataFactory.getOWLObjectSomeValuesFrom(f, m_dataFactory.getOWLObjectComplementOf(p1)))));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2178
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT8a()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2178,"endLine":2197,"sha256":"74c17f77da5c29fd1cb7ad00d6ed3a01585e4f9ca7cf3f6a4c7ab34267424968","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)";
        loadReasonerWithAxioms(buffer);

        let p = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));
        let invr = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));
        let r1 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r1"));

        let desc;
        desc = m_dataFactory
                .getOWLObjectIntersectionOf(
                        m_dataFactory.getOWLObjectSomeValuesFrom(r,
                                m_dataFactory.getOWLObjectAllValuesFrom(invr,
                                        m_dataFactory.getOWLObjectAllValuesFrom(r1, p))),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectAllValuesFrom(invr,
                        m_dataFactory.getOWLObjectAllValuesFrom(r1, m_dataFactory.getOWLObjectComplementOf(p)))));

        assertSatisfiable(desc, true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2199
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT8()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2199,"endLine":2217,"sha256":"b07ff0a72450974a219db79cfa11b600d444f91782e7e4583bf2a1a2e5a5f3d3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)";
        loadReasonerWithAxioms(buffer);

        let p = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));
        let invr = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));
        let r1 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r1"));

        let desc;
        desc = m_dataFactory
                .getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectSomeValuesFrom(r1, m_dataFactory.getOWLThing()),
                        m_dataFactory.getOWLObjectSomeValuesFrom(r,
                                m_dataFactory.getOWLObjectAllValuesFrom(invr,
                                        m_dataFactory.getOWLObjectAllValuesFrom(r1, p))),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectAllValuesFrom(invr,
                        m_dataFactory.getOWLObjectAllValuesFrom(r1, m_dataFactory.getOWLObjectComplementOf(p)))));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2219
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT9()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2219,"endLine":2240,"sha256":"e15176974872ac1c09236d4e0ded5c5402617a042784efcf9e6f28060b63eb23","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:successor :successor-)"
        +"TransitiveObjectProperty(:descendant)"
        +"SubObjectPropertyOf(:successor :descendant)"
        +"InverseFunctionalObjectProperty(:successor)"
        +"SubClassOf(:root ObjectComplementOf(ObjectSomeValuesFrom(:successor- owl:Thing)))"
        +"SubClassOf(:Infinite-Tree-Node ObjectIntersectionOf(:node ObjectSomeValuesFrom(:successor :Infinite-Tree-Node)))"
        +"SubClassOf(:Infinite-Tree-Root ObjectIntersectionOf(:Infinite-Tree-Node :root))";

        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#Infinite-Tree-Root", true);

        let itr = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#Infinite-Tree-Root"));
        let root = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#root"));
        let descendant = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#descendant"));
        let invsuccessor = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#successor-"));

        // [and Infinite-Tree-Root [all descendant [some successor- root]]]
        let desc = m_dataFactory.getOWLObjectIntersectionOf(itr, m_dataFactory
                .getOWLObjectAllValuesFrom(descendant, m_dataFactory.getOWLObjectSomeValuesFrom(invsuccessor, root)));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2242
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT10()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2242,"endLine":2290,"sha256":"d971ab2717099061effbc4a86ff95d8aeccd7d614e9e4d36ae89292f39fc5460","assertions":5,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:s :s-)"
        +"InverseObjectProperties(:f :f-)"
        +"InverseObjectProperties(:f1 :f1-)"
        +"FunctionalObjectProperty(:f)"
        +"FunctionalObjectProperty(:f1)"
        +"SubObjectPropertyOf(:s :f)"
        +"SubObjectPropertyOf(:s :f1)";
        loadReasonerWithAxioms(buffer);

        let p = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p"));
        let f = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f"));
        let invf = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f-"));
        let f1 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f1"));
        let invf1 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f1-"));
        let s = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#s"));
        let invs = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#s-"));

        let desc;
        desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectComplementOf(p),
                m_dataFactory.getOWLObjectSomeValuesFrom(f,
                        m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectAllValuesFrom(invs, p),
                                m_dataFactory.getOWLObjectAllValuesFrom(invf,
                                        m_dataFactory.getOWLObjectSomeValuesFrom(s, p)))));

        assertSatisfiable(desc, false);

        desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectAllValuesFrom(s, m_dataFactory.getOWLObjectComplementOf(p)),
                m_dataFactory.getOWLObjectSomeValuesFrom(s, m_dataFactory.getOWLObjectIntersectionOf(p,
                        m_dataFactory.getOWLObjectSomeValuesFrom(invs, p))));
        assertSatisfiable(desc, false);

        desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectSomeValuesFrom(f, p),
                m_dataFactory.getOWLObjectSomeValuesFrom(f1, m_dataFactory.getOWLObjectComplementOf(p)));
        assertSatisfiable(desc, true);

        desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectSomeValuesFrom(f, p),
                m_dataFactory.getOWLObjectSomeValuesFrom(s, m_dataFactory.getOWLThing()),
                m_dataFactory.getOWLObjectSomeValuesFrom(f1, m_dataFactory.getOWLObjectComplementOf(p)));
        assertSatisfiable(desc, false);

        desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectSomeValuesFrom(f1, p),
                m_dataFactory.getOWLObjectSomeValuesFrom(f1,
                        m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectComplementOf(p),
                                m_dataFactory.getOWLObjectAllValuesFrom(invf1,
                                        m_dataFactory.getOWLObjectSomeValuesFrom(s, m_dataFactory.getOWLThing())))));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2292
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT11()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2292,"endLine":2309,"sha256":"fd41bbd8b06294d09f2033efaf6fe552889bd8c5c455aecd18a063bc07547b6e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:s :s-)"
        +"SubObjectPropertyOf(:s :r)";
        loadReasonerWithAxioms(buffer);

        let p = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p"));
        let s = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#s"));
        let invs = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#s-"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));

        let desc;
        desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectComplementOf(p),
                m_dataFactory.getOWLObjectMaxCardinality(1, r),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectAllValuesFrom(invs, p)),
                m_dataFactory.getOWLObjectSomeValuesFrom(s, p));

        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2311
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT12()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2311,"endLine":2332,"sha256":"49e90c690d24d0da73b978c18d01982a6991c7b90a7aef6ffb57df799fd10e28","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)";
        loadReasonerWithAxioms(buffer);

        let p = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p"));
        let q = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#q"));
        let s = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#s"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));
        let invr = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r-"));

        let desc;
        desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectSomeValuesFrom(s,
                        m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectComplementOf(p),
                                m_dataFactory.getOWLObjectComplementOf(q))),
                m_dataFactory.getOWLObjectSomeValuesFrom(r,
                        m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectMaxCardinality(1, invr),
                                m_dataFactory.getOWLObjectSomeValuesFrom(invr,
                                        m_dataFactory.getOWLObjectAllValuesFrom(s, p)))));

        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2334
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanT13()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2334,"endLine":2372,"sha256":"fa3db3a1d6b2a75e8845f1162a6a8da693f1d196826b5fd4c847d5afca0df44e","assertions":8,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:s :s-)"
        +"EquivalentClasses(:a1 ObjectSomeValuesFrom(:s ObjectAllValuesFrom(:s- ObjectAllValuesFrom(:r :c))))"
        +"EquivalentClasses(:a2 ObjectSomeValuesFrom(:s ObjectAllValuesFrom(:s- ObjectAllValuesFrom(:r ObjectComplementOf(:c)))))"
        +"EquivalentClasses(:a3a ObjectSomeValuesFrom(:s ObjectAllValuesFrom(:s- ObjectUnionOf(ObjectSomeValuesFrom(:r :d) ObjectSomeValuesFrom(:s :d)))))"
        +"EquivalentClasses(:a3b ObjectUnionOf(ObjectSomeValuesFrom(:r :d) ObjectSomeValuesFrom(:s :d)))"
        +"EquivalentClasses(:a3c ObjectUnionOf(ObjectSomeValuesFrom(:r :d) :d))"
        +"EquivalentClasses(:a3e ObjectSomeValuesFrom(:r :d))";
        loadReasonerWithAxioms(buffer);

        let a = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a"));
        let a1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a1"));
        let a2 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a2"));
        let a3a = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a3a"));
        let a3b = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a3b"));
        let a3c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a3c"));
        let a3e = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a3e"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(a3a, a2, a1);
        assertSatisfiable(desc, true);
        desc = m_dataFactory.getOWLObjectIntersectionOf(a3b, a2, a1);
        assertSatisfiable(desc, true);
        desc = m_dataFactory.getOWLObjectIntersectionOf(a3c, a2, a1);
        assertSatisfiable(desc, true);
        desc = m_dataFactory.getOWLObjectIntersectionOf(a3e, a2, a1);
        assertSatisfiable(desc, false);
        desc = m_dataFactory.getOWLObjectIntersectionOf(a, a2, a1);
        assertSatisfiable(desc, true);
        desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectIntersectionOf(a3a, a2, a1),
                m_dataFactory.getOWLObjectComplementOf(m_dataFactory.getOWLObjectIntersectionOf(a3b, a2, a1)));
        assertSatisfiable(desc, false);
        desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectComplementOf(m_dataFactory.getOWLObjectIntersectionOf(a3a, a2, a1)),
                m_dataFactory.getOWLObjectIntersectionOf(a3b, a2, a1));
        assertSatisfiable(desc, false);
        desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectIntersectionOf(a3c, a2, a1),
                m_dataFactory.getOWLObjectComplementOf(m_dataFactory.getOWLObjectIntersectionOf(a3c, a2, a1)));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2374
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanFact1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2374,"endLine":2385,"sha256":"4db394fbe6ddc34545886767e7d54b6e88cdfbc051208de825e9a37fcaa64c05","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "DisjointClasses(:a :b :c)";
        loadReasonerWithAxioms(buffer);

        let a = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a"));
        let b = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#b"));
        let c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));

        let desc = m_dataFactory.getOWLObjectUnionOf(m_dataFactory.getOWLObjectIntersectionOf(a, b),
                m_dataFactory.getOWLObjectIntersectionOf(a, c), m_dataFactory.getOWLObjectIntersectionOf(b, c));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2387
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanFact2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2387,"endLine":2393,"sha256":"fcb37ed6a6c9036231527538ccf66420cf442f05815565ff006d6895471340f4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubClassOf(:c ObjectAllValuesFrom(:r :c))"
        +"SubClassOf(ObjectAllValuesFrom(:r :c) :d)";
        loadReasonerWithAxioms(buffer);

        assertSubsumedBy("c", "d", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2395
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanFact3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2395,"endLine":2414,"sha256":"db9dc9dac85d1a6db18bc4a359ec08ced50d0fc135a02ad386862f3b46382af9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "FunctionalObjectProperty(:f1)"
        +"FunctionalObjectProperty(:f2)"
        +"FunctionalObjectProperty(:f3)"
        +"SubObjectPropertyOf(:f3 :f1)"
        +"SubObjectPropertyOf(:f3 :f2)";
        loadReasonerWithAxioms(buffer);

        let p1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p1"));
        let p2 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p2"));
        let f1 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f1"));
        let f2 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f2"));
        let f3 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#f3"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectSomeValuesFrom(f1, p1),
                m_dataFactory.getOWLObjectSomeValuesFrom(f2, m_dataFactory.getOWLObjectComplementOf(p1)),
                m_dataFactory.getOWLObjectSomeValuesFrom(f3, p2));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2416
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanFact4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2416,"endLine":2449,"sha256":"3860ec23c736564b5252e53334338c098d3eb601742ee14a6691bae570ead596","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "FunctionalObjectProperty(:rx)"
        +"FunctionalObjectProperty(:rx3)"
        +"SubObjectPropertyOf(:rx3 :rx)"
        +"SubObjectPropertyOf(:rx3 :rx1)"
        +"FunctionalObjectProperty(:rx4)"
        +"SubObjectPropertyOf(:rx4 :rx)"
        +"SubObjectPropertyOf(:rx4 :rx2)"
        +"FunctionalObjectProperty(:rx3a)"
        +"SubObjectPropertyOf(:rx3a :rxa)"
        +"SubObjectPropertyOf(:rx3a :rx1a)"
        +"FunctionalObjectProperty(:rx4a)"
        +"SubObjectPropertyOf(:rx4a :rxa)"
        +"SubObjectPropertyOf(:rx4a :rx2a)";

        loadReasonerWithAxioms(buffer);

        let c1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c1"));
        let c2 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c2"));
        let rx3 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#rx3"));
        let rx4 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#rx4"));
        let rx3a = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#rx3a"));
        let rx4a = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#rx4a"));

        let desc1 = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectSomeValuesFrom(rx3, c1), m_dataFactory.getOWLObjectSomeValuesFrom(rx4, c2));
        let desc2 = m_dataFactory.getOWLObjectSomeValuesFrom(rx3,
                m_dataFactory.getOWLObjectIntersectionOf(c1, c2));
        assertSubsumedBy(desc1, desc2, true);
        desc1 = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectSomeValuesFrom(rx3a, c1),
                m_dataFactory.getOWLObjectSomeValuesFrom(rx4a, c2));
        desc2 = m_dataFactory.getOWLObjectSomeValuesFrom(rx3a, m_dataFactory.getOWLObjectIntersectionOf(c1, c2));
        assertSubsumedBy(desc1, desc2, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2451
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBug1b()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2451,"endLine":2464,"sha256":"ad485388374ea171d0a99eda12625148c92b6d4fcbdf6ac3dd5fb67a89bdfcc4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "EquivalentClasses(:c ObjectIntersectionOf(:a ObjectComplementOf(:b)))"
        +"SubClassOf(:a ObjectIntersectionOf(:d ObjectComplementOf(:c)))";
        loadReasonerWithAxioms(buffer);

        let a = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a"));
        let b = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#b"));
        let c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));
        let d = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#d"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(m_dataFactory.getOWLObjectComplementOf(c), a,
                m_dataFactory.getOWLObjectComplementOf(b), d);
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2466
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBug3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2466,"endLine":2486,"sha256":"ea79496bf64d395696ca084a38dfc01b6f03c890d4d81ffc7445a58dd56d5f55","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // slow, but works!
        loadReasonerWithAxioms("");

        let a = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#a"));
        let c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));
        let d = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#d"));
        let e = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#e"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectSomeValuesFrom(r, a), m_dataFactory.getOWLObjectMinCardinality(3, r, c),
                m_dataFactory.getOWLObjectMinCardinality(3, r, d),
                m_dataFactory.getOWLObjectMinCardinality(2, r,
                        m_dataFactory.getOWLObjectIntersectionOf(e,
                                m_dataFactory
                                        .getOWLObjectComplementOf(m_dataFactory.getOWLObjectIntersectionOf(c, d)))),
                m_dataFactory.getOWLObjectMaxCardinality(4, r),
                m_dataFactory.getOWLObjectMaxCardinality(2, r, m_dataFactory.getOWLObjectIntersectionOf(c, d)));
        assertSatisfiable(desc, true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2488
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBug4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2488,"endLine":2508,"sha256":"d34d019fc953e344f780506c38b8a8247b38d0176651b454b9d7578f474859d7","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)"
        +"SubObjectPropertyOf(:r :r-)"
        +"TransitiveObjectProperty(:r)";
        loadReasonerWithAxioms(buffer);

        let c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));

        // [and c [some r owl:Thing] [all r [not c]]]
        let desc = m_dataFactory.getOWLObjectIntersectionOf(c,
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLThing()),
                m_dataFactory.getOWLObjectAllValuesFrom(r, m_dataFactory.getOWLObjectComplementOf(c)));
        assertSatisfiable(desc, false);

        // [and c [some r [some r c]] [all r [not c]]]
        desc = m_dataFactory.getOWLObjectIntersectionOf(c,
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectSomeValuesFrom(r, c)),
                m_dataFactory.getOWLObjectAllValuesFrom(r, m_dataFactory.getOWLObjectComplementOf(c)));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2510
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBug5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2510,"endLine":2525,"sha256":"c9d5908f796d63eae0d516788179b0792ddab219b77e604d0cd0483c062037bf","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "TransitiveObjectProperty(:r1)"
        +"SubObjectPropertyOf(:r2 :r1)"
        +"TransitiveObjectProperty(:r2)";
        loadReasonerWithAxioms(buffer);

        let p = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#p"));
        let r1 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r1"));
        let r2 = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r2"));

        // [and [all r1 p] [some r2 [some r1 [not p]]]]
        let desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectAllValuesFrom(r1, p), m_dataFactory.getOWLObjectSomeValuesFrom(r2,
                        m_dataFactory.getOWLObjectSomeValuesFrom(r1, m_dataFactory.getOWLObjectComplementOf(p))));
        assertSatisfiable(desc, false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2555
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBug7()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2555,"endLine":2568,"sha256":"ff618036cb8c1ec1a1261731aae7b31ac3958db138a1c0f8b12435fc786f5074","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubClassOf(:A ObjectComplementOf(:B))";
        loadReasonerWithAxioms(buffer);

        let A = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#A"));
        let B = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#B"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));

        // [and [some r A] [atMost 1 r A] [some r B] [atMost 1 r B]]
        let desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectSomeValuesFrom(r, A), m_dataFactory.getOWLObjectMaxCardinality(1, r, A),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, B), m_dataFactory.getOWLObjectMaxCardinality(1, r, B));
        assertSatisfiable(desc, true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2570
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBug8()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2570,"endLine":2576,"sha256":"de6620a3680f105c54599c84ba037c9ac22a520071d9127ff9e72e9feccd6610","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubClassOf(:X ObjectComplementOf(:Y))"
        +"SubClassOf(:A ObjectIntersectionOf(ObjectMinCardinality(1 :r :X) ObjectMaxCardinality(1 :r :X)))"
        +"SubClassOf(:A ObjectIntersectionOf(ObjectMinCardinality(1 :r :Y) ObjectMaxCardinality(1 :r :Y)))";
        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#A", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2578
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanMergeTest1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2578,"endLine":2625,"sha256":"73ca3c51e3e0900ea4ad9f8bbc62bb84e0b5942923e709bc3557af7325ea5f53","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)"
        +"SubClassOf(:c ObjectSomeValuesFrom(:r ObjectAllValuesFrom(:r- ObjectComplementOf(:d))))";
        loadReasonerWithAxioms(buffer);

        let c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));
        let c1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c1"));
        let c2 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c2"));
        let c3 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c3"));
        let c4 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c4"));
        let c5 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c5"));
        let c6 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c6"));
        let c7 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c7"));
        let c8 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c8"));
        let c9 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c9"));
        let c10 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c10"));
        let c11 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c11"));
        let c12 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c12"));
        let c13 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c13"));
        let c14 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c14"));
        let c15 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c15"));
        let c16 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c16"));
        let c17 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c17"));
        let c18 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c18"));
        let d = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#d"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectSomeValuesFrom(r, c1),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c2)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c3)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c4)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c5)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c6)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c7)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c8)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c9)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c10)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c11)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c12)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c13)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c14)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c15)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c16)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c17)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, c18), m_dataFactory.getOWLObjectMaxCardinality(1, r, d));
        assertSatisfiable(desc, true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2627
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanMergeTest2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2627,"endLine":2675,"sha256":"6ef867b7e7a7b9c8ed6cf21cb912bb34d77c3e901aea136cb9dea980fc01cf41","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties(:r :r-)"
        +"SubClassOf(:c ObjectSomeValuesFrom(:r ObjectAllValuesFrom(:r- :d)))";
        loadReasonerWithAxioms(buffer);

        let c = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c"));
        let c1 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c1"));
        let c2 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c2"));
        let c3 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c3"));
        let c4 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c4"));
        let c5 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c5"));
        let c6 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c6"));
        let c7 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c7"));
        let c8 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c8"));
        let c9 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c9"));
        let c10 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c10"));
        let c11 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c11"));
        let c12 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c12"));
        let c13 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c13"));
        let c14 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c14"));
        let c15 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c15"));
        let c16 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c16"));
        let c17 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c17"));
        let c18 = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#c18"));
        let d = m_dataFactory.getOWLClass(IRI.create("file:/c/test.owl#d"));
        let r = m_dataFactory.getOWLObjectProperty(IRI.create("file:/c/test.owl#r"));

        let desc = m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLObjectSomeValuesFrom(r, c1),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c2)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c3)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c4)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c5)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c6)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c7)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c8)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c9)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c10)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c11)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c12)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c13)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c14)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c15)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c16)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, m_dataFactory.getOWLObjectIntersectionOf(c, c17)),
                m_dataFactory.getOWLObjectSomeValuesFrom(r, c18), m_dataFactory.getOWLObjectMaxCardinality(1, r, d));

        assertSatisfiable(desc, true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2677
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanQNRTest()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2677,"endLine":2684,"sha256":"f7887b734ee52953fcf9767067c2ddad8fbf4831228d04980bd7242c77406919","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubObjectPropertyOf(:son :child)"
        +"SubObjectPropertyOf(:daughter :child)"
        +"EquivalentClasses(:A ObjectIntersectionOf(ObjectMinCardinality(2 :son :male) ObjectMinCardinality(2 :daughter ObjectComplementOf(:male))))"
        +"EquivalentClasses(:B ObjectMinCardinality(4 :child))";
        loadReasonerWithAxioms(buffer);
        assertSubsumedBy("file:/c/test.owl#A", "file:/c/test.owl#B", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2686
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanRecursiveDefinitionTest1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2686,"endLine":2692,"sha256":"e2cce6f3c3c61cc296b2309d260fea43d909bee945ded2d3914827017d06f28c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = 
        "SubClassOf(:A ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :B) ObjectSomeValuesFrom(:R1 :B) ObjectSomeValuesFrom(:R2 :B) ObjectSomeValuesFrom(:R3 :B) ObjectSomeValuesFrom(:R4 :B) ObjectSomeValuesFrom(:R5 :B) ObjectSomeValuesFrom(:R6 :B) ObjectSomeValuesFrom(:R7 :B) ObjectSomeValuesFrom(:R8 :B) ObjectSomeValuesFrom(:R9 :B)))"
        +"SubClassOf(:B ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :A) ObjectSomeValuesFrom(:R1 :A) ObjectSomeValuesFrom(:R2 :A) ObjectSomeValuesFrom(:R3 :A) ObjectSomeValuesFrom(:R4 :A) ObjectSomeValuesFrom(:R5 :A) ObjectSomeValuesFrom(:R6 :A) ObjectSomeValuesFrom(:R7 :A) ObjectSomeValuesFrom(:R8 :A) ObjectSomeValuesFrom(:R9 :A)))";
        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#A", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2694
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanRecursiveDefinitionTest2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2694,"endLine":2701,"sha256":"9dc42e3550bd4a579b35c74cdc93a57928f67b3ea59e99f588ce05edf2050262","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = 
        "SubClassOf(:A ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :B) ObjectSomeValuesFrom(:R1 :B) ObjectSomeValuesFrom(:R2 :B) ObjectSomeValuesFrom(:R3 :B) ObjectSomeValuesFrom(:R4 :B) ObjectSomeValuesFrom(:R5 :B) ObjectSomeValuesFrom(:R6 :B) ObjectSomeValuesFrom(:R7 :B) ObjectSomeValuesFrom(:R8 :B) ObjectSomeValuesFrom(:R9 :B)))"
        +"SubClassOf(:B ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :C) ObjectSomeValuesFrom(:R1 :C) ObjectSomeValuesFrom(:R2 :C) ObjectSomeValuesFrom(:R3 :C) ObjectSomeValuesFrom(:R4 :C) ObjectSomeValuesFrom(:R5 :C) ObjectSomeValuesFrom(:R6 :C) ObjectSomeValuesFrom(:R7 :C) ObjectSomeValuesFrom(:R8 :C) ObjectSomeValuesFrom(:R9 :C)))"
        +"SubClassOf(:C ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :A) ObjectSomeValuesFrom(:R1 :A) ObjectSomeValuesFrom(:R2 :A) ObjectSomeValuesFrom(:R3 :A) ObjectSomeValuesFrom(:R4 :A) ObjectSomeValuesFrom(:R5 :A) ObjectSomeValuesFrom(:R6 :A) ObjectSomeValuesFrom(:R7 :A) ObjectSomeValuesFrom(:R8 :A) ObjectSomeValuesFrom(:R9 :A)))";
        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#A", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2703
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanRecursiveDefinitionTest3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2703,"endLine":2710,"sha256":"17291dc831362207c1ac7d7bc7cba08efbeadc092af7824143033c902b55fcc9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubClassOf(:A ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :B) ObjectSomeValuesFrom(:R1 :B) ObjectSomeValuesFrom(:R2 :B) ObjectSomeValuesFrom(:R3 :B) ObjectSomeValuesFrom(:R4 :B) ObjectSomeValuesFrom(:R5 :B) ObjectSomeValuesFrom(:R6 :B) ObjectSomeValuesFrom(:R7 :B) ObjectSomeValuesFrom(:R8 :B) ObjectSomeValuesFrom(:R9 :B)))"
        +"SubClassOf(:B ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :C) ObjectSomeValuesFrom(:R1 :C) ObjectSomeValuesFrom(:R2 :C) ObjectSomeValuesFrom(:R3 :C) ObjectSomeValuesFrom(:R4 :C) ObjectSomeValuesFrom(:R5 :C) ObjectSomeValuesFrom(:R6 :C) ObjectSomeValuesFrom(:R7 :C) ObjectSomeValuesFrom(:R8 :C) ObjectSomeValuesFrom(:R9 :C)))"
        +"SubClassOf(:C ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :D) ObjectSomeValuesFrom(:R1 :D) ObjectSomeValuesFrom(:R2 :D) ObjectSomeValuesFrom(:R3 :D) ObjectSomeValuesFrom(:R4 :D) ObjectSomeValuesFrom(:R5 :D) ObjectSomeValuesFrom(:R6 :D) ObjectSomeValuesFrom(:R7 :D) ObjectSomeValuesFrom(:R8 :D) ObjectSomeValuesFrom(:R9 :D)))"
        +"SubClassOf(:D ObjectIntersectionOf(ObjectSomeValuesFrom(:R0 :A) ObjectSomeValuesFrom(:R1 :A) ObjectSomeValuesFrom(:R2 :A) ObjectSomeValuesFrom(:R3 :A) ObjectSomeValuesFrom(:R4 :A) ObjectSomeValuesFrom(:R5 :A) ObjectSomeValuesFrom(:R6 :A) ObjectSomeValuesFrom(:R7 :A) ObjectSomeValuesFrom(:R8 :A) ObjectSomeValuesFrom(:R9 :A)))";
        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#A", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2712
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBackjumping1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2712,"endLine":2731,"sha256":"721eda7a5f0a9b3c40131201801f3c86e59bea4ee3b268e6521a6b0076c93724","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubClassOf(:C1 ObjectIntersectionOf(" + "ObjectUnionOf(:A0 :B0) " + "ObjectUnionOf(:A1 :B1)"
                + "ObjectUnionOf(:A2 :B2)" + "ObjectUnionOf(:A3 :B3)" + "ObjectUnionOf(:A4 :B4)"
                + "ObjectUnionOf(:A5 :B5)" + "ObjectUnionOf(:A6 :B6)" + "ObjectUnionOf(:A7 :B7)"
                + "ObjectUnionOf(:A8 :B8)" + "ObjectUnionOf(:A9 :B9)" + "ObjectUnionOf(:A10 :B10)"
                + "ObjectUnionOf(:A11 :B11)" + "ObjectUnionOf(:A12 :B12)" + "ObjectUnionOf(:A13 :B13)"
                + "ObjectUnionOf(:A14 :B14)" + "ObjectUnionOf(:A15 :B15)" + "ObjectUnionOf(:A16 :B16)"
                + "ObjectUnionOf(:A17 :B17)" + "ObjectUnionOf(:A18 :B18)" + "ObjectUnionOf(:A19 :B19)"
                + "ObjectUnionOf(:A20 :B20)" + "ObjectUnionOf(:A21 :B21)" + "ObjectUnionOf(:A22 :B22)"
                + "ObjectUnionOf(:A23 :B23)" + "ObjectUnionOf(:A24 :B24)" + "ObjectUnionOf(:A25 :B25)"
                + "ObjectUnionOf(:A26 :B26)" + "ObjectUnionOf(:A27 :B27)" + "ObjectUnionOf(:A28 :B28)"
                + "ObjectUnionOf(:A29 :B29)" + "ObjectUnionOf(:A30 :B30)" + "ObjectUnionOf(:A31 :B31)" + "))"
        +"SubClassOf(:C2 ObjectIntersectionOf(ObjectUnionOf(:A :B) ObjectUnionOf(:A ObjectComplementOf(:B))))"
        +"SubClassOf(:C3 ObjectIntersectionOf(ObjectUnionOf(ObjectComplementOf(:A) :B) ObjectUnionOf(ObjectComplementOf(:A) ObjectComplementOf(:B))))"
        +"SubClassOf(:C4 ObjectSomeValuesFrom(:R :C2))"
        +"SubClassOf(:C5 ObjectAllValuesFrom(:R :C3))"
        +"SubClassOf(:test ObjectIntersectionOf(:C1 :C4 :C5))";
        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#test", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2733
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBackjumping2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2733,"endLine":2753,"sha256":"92e1aa1b11205f1d978584cf77198b0709f5becb1c89b4fb635152d072fdc5cb","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubClassOf(:C2 ObjectIntersectionOf(ObjectUnionOf(:A :B) ObjectUnionOf(:A ObjectComplementOf(:B))))"
        +"SubClassOf(:C3 ObjectIntersectionOf(ObjectUnionOf(ObjectComplementOf(:A) :B) ObjectUnionOf(ObjectComplementOf(:A) ObjectComplementOf(:B))))"
        +"SubClassOf(:C4 ObjectSomeValuesFrom(:R ObjectIntersectionOf(:C2 :C8)))"
        +"SubClassOf(:C5 ObjectAllValuesFrom(:R ObjectIntersectionOf(:C3 :C9)))"
        +"SubClassOf(:C6 ObjectSomeValuesFrom(:R ObjectIntersectionOf(:C2 :C10)))"
        +"SubClassOf(:C7 ObjectAllValuesFrom(:R ObjectIntersectionOf(:C3 :C11)))"
        +"SubClassOf(:test ObjectIntersectionOf(" + "ObjectUnionOf(:A0 :B0) " + "ObjectUnionOf(:A1 :B1)"
                + "ObjectUnionOf(:A2 :B2)" + "ObjectUnionOf(:A3 :B3)" + "ObjectUnionOf(:A4 :B4)"
                + "ObjectUnionOf(:A5 :B5)" + "ObjectUnionOf(:A6 :B6)" + "ObjectUnionOf(:A7 :B7)"
                + "ObjectUnionOf(:A8 :B8)" + "ObjectUnionOf(:A9 :B9)" + "ObjectUnionOf(:A10 :B10)"
                + "ObjectUnionOf(:A11 :B11)" + "ObjectUnionOf(:A12 :B12)" + "ObjectUnionOf(:A13 :B13)"
                + "ObjectUnionOf(:A14 :B14)" + "ObjectUnionOf(:A15 :B15)" + "ObjectUnionOf(:A16 :B16)"
                + "ObjectUnionOf(:A17 :B17)" + "ObjectUnionOf(:A18 :B18)" + "ObjectUnionOf(:A19 :B19)"
                + "ObjectUnionOf(:A20 :B20)" + "ObjectUnionOf(:A21 :B21)" + "ObjectUnionOf(:A22 :B22)"
                + "ObjectUnionOf(:A23 :B23)" + "ObjectUnionOf(:A24 :B24)" + "ObjectUnionOf(:A25 :B25)"
                + "ObjectUnionOf(:A26 :B26)" + "ObjectUnionOf(:A27 :B27)" + "ObjectUnionOf(:A28 :B28)"
                + "ObjectUnionOf(:A29 :B29)" + "ObjectUnionOf(:A30 :B30)" + "ObjectUnionOf(:A31 :B31)" + "))";
        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#test", true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2755
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testIanBackjumping3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2755,"endLine":2776,"sha256":"3c3986bf8228a34e99a308ddd5de6ec6d848b9c11fe2df8d7ee06f3528679c03","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "SubClassOf(:C2 ObjectIntersectionOf(ObjectUnionOf(:A :B) ObjectUnionOf(:A ObjectComplementOf(:B))))"
        +"SubClassOf(:C3 ObjectIntersectionOf(ObjectUnionOf(ObjectComplementOf(:A) :B) ObjectUnionOf(ObjectComplementOf(:A) ObjectComplementOf(:B))))"
        +"SubClassOf(:C4 ObjectSomeValuesFrom(:R ObjectIntersectionOf(:C2 :C8)))"
        +"SubClassOf(:C5 ObjectAllValuesFrom(:R ObjectIntersectionOf(:C3 :C9)))"
        +"SubClassOf(:C6 ObjectSomeValuesFrom(:R ObjectIntersectionOf(:C2 :C10)))"
        +"SubClassOf(:C7 ObjectAllValuesFrom(:R ObjectIntersectionOf(:C3 :C11)))"
        +"SubClassOf(:test ObjectIntersectionOf(" + "ObjectUnionOf(:A0 :B0) " + "ObjectUnionOf(:A1 :B1)"
                + "ObjectUnionOf(:A2 :B2)" + "ObjectUnionOf(:A3 :B3)" + "ObjectUnionOf(:A4 :B4)"
                + "ObjectUnionOf(:A5 :B5)" + "ObjectUnionOf(:A6 :B6)" + "ObjectUnionOf(:A7 :B7)"
                + "ObjectUnionOf(:A8 :B8)" + "ObjectUnionOf(:A9 :B9)" + "ObjectUnionOf(:A10 :B10)"
                + "ObjectUnionOf(:A11 :B11)" + "ObjectUnionOf(:A12 :B12)" + "ObjectUnionOf(:A13 :B13)"
                + "ObjectUnionOf(:A14 :B14)" + "ObjectUnionOf(:A15 :B15)" + "ObjectUnionOf(:A16 :B16)"
                + "ObjectUnionOf(:A17 :B17)" + "ObjectUnionOf(:A18 :B18)" + "ObjectUnionOf(:A19 :B19)"
                + "ObjectUnionOf(:A20 :B20)" + "ObjectUnionOf(:A21 :B21)" + "ObjectUnionOf(:A22 :B22)"
                + "ObjectUnionOf(:A23 :B23)" + "ObjectUnionOf(:A24 :B24)" + "ObjectUnionOf(:A25 :B25)"
                + "ObjectUnionOf(:A26 :B26)" + "ObjectUnionOf(:A27 :B27)" + "ObjectUnionOf(:A28 :B28)"
                + "ObjectUnionOf(:A29 :B29)" + "ObjectUnionOf(:A30 :B30)" + "ObjectUnionOf(:A31 :B31)"
                + "ObjectUnionOf(:C4 :C6)" + "ObjectUnionOf(:C5 :C7)" + "))";
        loadReasonerWithAxioms(buffer);
        assertSatisfiable("file:/c/test.owl#test", false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2778
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNominals1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2778,"endLine":2785,"sha256":"dd48d8e25aa8f205545b4e3b7aca6ff00fbe4922e508d77b864a984b6d43d2bd","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "ClassAssertion(:A :a) "
        +"ClassAssertion(:A :b) "
        +"SubClassOf(:A ObjectSomeValuesFrom(:R :A)) "
        +"SubClassOf(:A ObjectSomeValuesFrom(:S ObjectOneOf(:n))) ";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2787
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNominals2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2787,"endLine":2798,"sha256":"9db14ff05a23d2d856e52b67d3558901bc0c71790d1d8a487e88f6525b8bb6b1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "ClassAssertion(:A :a) "
        +"SubClassOf(:A ObjectSomeValuesFrom(:R :A)) "
        +"SubClassOf(:A ObjectSomeValuesFrom(:S ObjectOneOf(:n))) "
        +"ClassAssertion(:B :b) "
        +"SubClassOf(:B ObjectSomeValuesFrom(:R :B)) "
        +"SubClassOf(:B ObjectSomeValuesFrom(:S ObjectOneOf(:n))) "
        +"DisjointClasses(:A :B) "
        +"ClassAssertion(ObjectMaxCardinality(5 ObjectInverseOf(:S)) :n) ";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2971
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNominalMerging()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2971,"endLine":2981,"sha256":"f339edfabad85c08116c4f882091ab06e05cdf685092572692d79662ee0e6112","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // This is the example from Section 3.2.5 from the SHOIQ+ paper.
        let buffer = "ObjectPropertyAssertion(:S :a :a)"
        +"ClassAssertion(ObjectSomeValuesFrom(:R :B) :a)"
        +"SubClassOf(:B ObjectSomeValuesFrom(:R :C))"
        +"SubClassOf(:C ObjectSomeValuesFrom(:S :D))"
        +"SubClassOf(:D ObjectOneOf(:a))"
        +"InverseFunctionalObjectProperty(:S)";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2983
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testNIRuleBlockingWithUnraveling()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2983,"endLine":2995,"sha256":"2e009cdc2eb03af648d131f7cfc8607e0599fb4d9094e5f31c7f57a9d754d786","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // This is the example from Section 3.2.6 of the SHOIQ+ paper.
        let buffer = "ClassAssertion(:A :a)"
        +"ClassAssertion(ObjectSomeValuesFrom(:R :B) :a)"
        +"SubClassOf(ObjectSomeValuesFrom(:R :A) owl:Nothing)"
        +"SubClassOf(:B ObjectSomeValuesFrom(:R :B))"
        +"SubClassOf(:B ObjectHasValue(:S :a))"
        +"InverseFunctionalObjectProperty(:R)"
        +"InverseObjectProperties(:S :Si)"
        +"SubClassOf( owl:Thing ObjectMaxCardinality(3 :Si owl:Thing))";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:2997
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testPunning()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":2997,"endLine":3003,"sha256":"3d42953ae46528044c00d2eb645383f4a15d1dad1543bb1f38781caa066a9676","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "Declaration(Class(:Person))"
        +"ClassAssertion(:Service :s1)"
        +"ObjectPropertyAssertion(:hasInput :s1 :Person)";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3005
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testPunning2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3005,"endLine":3011,"sha256":"ad16db9af3ea4dddc4382ed2392e38c9177d7f76b1e215fe744c571b2b0c794a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "Declaration( Class( :Deprecated_Properties ) )"
        +"Declaration( ObjectProperty( :is_located_in ) )"
        +"ClassAssertion( :Deprecated_Properties :is_located_in )";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3013
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testPunning3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3013,"endLine":3019,"sha256":"25ad9257794c051703d42ca1e27e30da56ccfbf1892cdc84c9aa48c41aa861ef","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "Declaration( Class( :Person ) ) Declaration( Class( :Company ) )"
        +"SubClassOf( :PersonCompany :Association )"
        +"ObjectPropertyDomain( :PersonCompany :Person ) ObjectPropertyRange( :PersonCompany :Company )";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3021
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testInverses2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3021,"endLine":3025,"sha256":"0a5663466d607c5939918adac182113e9cfd1359fc9d29974932726ef6e7ccc3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "InverseObjectProperties( :hasPart :partOf ) ObjectPropertyAssertion(:hasPart :a :b) NegativeObjectPropertyAssertion(:partOf :b :a)";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3043
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testInverses()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3043,"endLine":3047,"sha256":"ff53eb1ff0aff0130078f648ccc122f46ca201b4ec9343fe4b23d06e3b3b583b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let buffer = "EquivalentObjectProperties( :hasPart ObjectInverseOf( :partOf ) ) ObjectPropertyAssertion(:hasPart :a :b) NegativeObjectPropertyAssertion(:partOf :b :a)";
        loadReasonerWithAxioms(buffer);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3049
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testAnonymousIndiviuals2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3049,"endLine":3053,"sha256":"7bca93825bf2d9eeb5a451da2d5723094c2ee6783fdfb042a024377516248f74","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :city _:a1 :Paris )";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3055
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testAnonymousIndiviuals3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3055,"endLine":3060,"sha256":"0b9d47efa93a7a6028b1ed4e4d0f162dab160c71774286ef7656f5ac9d5793c7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( a:livesAt a:Peter _:a1 )"
                + "ObjectPropertyAssertion( a:city _:a1 a:Quahog )" + "ObjectPropertyAssertion( a:state _:a1 a:RI )";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3062
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3062,"endLine":3073,"sha256":"b8110c190fb7d2844f0a4a4a1c0ba4a415c8dd539f36f9f53fa60a04d9685d32","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R1 :b :c )"
                + "ObjectPropertyAssertion( :R2 :c :d )" + "ObjectPropertyAssertion( :R2 :d :e )"
                + "ObjectPropertyAssertion( :R3 :e :f )" + "SubObjectPropertyOf(:R1 :dumm) "
                + "SubObjectPropertyOf(:R2 :dumm) " + "SubObjectPropertyOf(:dumm :R) "
                + "ClassAssertion(ObjectAllValuesFrom(:R :C) :f) " + "ClassAssertion(ObjectComplementOf(:C) :a) "
                + "TransitiveObjectProperty(:R1) " + "TransitiveObjectProperty(:R2) "
                + "TransitiveObjectProperty(:dumm) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:dumm :R3) ObjectInverseOf(:R)) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3075
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3075,"endLine":3086,"sha256":"ae0498b458e65ac97e0a7bfd8e5268173086643eb3eb04c1e9c5f61177a960a9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :S3- :b :c )"
                + "ObjectPropertyAssertion( :S2- :c :d )" + "ObjectPropertyAssertion( :S1- :d :e )"
                + "ObjectPropertyAssertion( :R2 :e :f )" + "InverseObjectProperties(:S :S-) "
                + "InverseObjectProperties(:S1 :S1-) " + "InverseObjectProperties(:S2 :S2-) "
                + "InverseObjectProperties(:S3 :S3-) " + "ClassAssertion(ObjectComplementOf(:C) :a) "
                + "ClassAssertion(ObjectAllValuesFrom(:R :C) :f) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:S1 :S2 :S3) :S) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :S- :R2) ObjectInverseOf(:R)) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3092
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3092,"endLine":3100,"sha256":"1432adf0f846b1b65c6010c1ce87b146b9393496d1a9c0fd54c8f5c537ca323b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "InverseObjectProperties(:R :R-) " + "ClassAssertion(ObjectComplementOf(:C) :a) "
                + "ClassAssertion(ObjectAllValuesFrom(:R :C) :c) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) :R-) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R3 :R4) :R)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3102
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3102,"endLine":3109,"sha256":"a3f57dafbe145e3317d976eb0e668f3773460a39e64acad290bd3e4875a40d69","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R2 :R3) :R) " + "EquivalentObjectProperties( :R :R2 )"
                + "EquivalentObjectProperties( :R :R3 )" + "ObjectPropertyAssertion( :R2 :a :b )"
                + "ObjectPropertyAssertion( :R3 :b :c )" + "ClassAssertion(ObjectComplementOf(:C) :c) "
                + "ClassAssertion(ObjectAllValuesFrom(:R :C) :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3111
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3111,"endLine":3118,"sha256":"7c8e7e84d65a27b0a1f1882da4487b2a9cace632977b1166ac1a7dcb8db091c6","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "ClassAssertion(ObjectComplementOf(:C) :a) "
                + "ClassAssertion(ObjectAllValuesFrom(ObjectInverseOf(:R) :C) :c) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) :R) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3120
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs6()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3120,"endLine":3126,"sha256":"b9f039ce990513a0e7a26240634086e5d8ad7d3e86617e2f9898c9ef3a2e32c4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "ClassAssertion(ObjectComplementOf(:C) :a) " + "ClassAssertion(ObjectAllValuesFrom(:R :C) :c) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) ObjectInverseOf(:R)) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3128
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs7()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3128,"endLine":3134,"sha256":"7cd307337b718a8f747c8996a32068c1c583610146f6818ba22a13076db9d814","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "ClassAssertion(ObjectComplementOf(:C) :a) " + "ClassAssertion(ObjectAllValuesFrom(:R :C) :c) "
                + "SubObjectPropertyOf(ObjectPropertyChain(ObjectInverseOf(:R2) ObjectInverseOf(:R1)) :R) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3136
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs8()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3136,"endLine":3145,"sha256":"680125f7033d44819eb17b8f0ee7bf0947b9f1c0aa7e2d37845c6f1c673dd787","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :S1 :b :c )"
                + "ObjectPropertyAssertion( :S2 :c :d )" + "ObjectPropertyAssertion( :S1 :d :e )"
                + "ObjectPropertyAssertion( :S2 :e :f )" + "TransitiveObjectProperty(:S)"
                + "ClassAssertion(ObjectComplementOf(:C) :a) " + "ClassAssertion(ObjectAllValuesFrom(:R :C) :f) "
                + "SubObjectPropertyOf(ObjectPropertyChain(ObjectInverseOf(:S2) ObjectInverseOf(:S1)) :S) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:S ObjectInverseOf(:R1)) :R) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3147
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs9()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3147,"endLine":3153,"sha256":"56f1bf1d3128666e2df2df7c18842f473427a9173c3ade8499522f7c1af1df4c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R :a :b )" + "TransitiveObjectProperty(:R)"
                + "SymmetricObjectProperty(:R)" + "ClassAssertion(ObjectComplementOf(:C) :a) "
                + "ClassAssertion(ObjectAllValuesFrom(:R :C) :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3155
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs10()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3155,"endLine":3163,"sha256":"1030339823be950702e46e84e446752e9df5ec1684b150a1da94e665023b1cfc","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "ObjectPropertyAssertion( :R1 :c :d )" + "ObjectPropertyAssertion( :R2 :d :e )"
                + "SymmetricObjectProperty(:R)" + "TransitiveObjectProperty(ObjectInverseOf(:R))"
                + "ClassAssertion(ObjectComplementOf(:C) :e) " + "ClassAssertion(ObjectAllValuesFrom(:R :C) :a) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) ObjectInverseOf(:R)) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3165
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs11()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3165,"endLine":3174,"sha256":"cd12a59a7c1216843b9e075f907cd38b993af0a6216d0946d92d079fe526e1cd","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "ObjectPropertyAssertion( :R1 :c :d )" + "ObjectPropertyAssertion( :R2 :d :e )"
                + "SymmetricObjectProperty(:R)" + "TransitiveObjectProperty(:R)"
                + "ClassAssertion(ObjectComplementOf(:C) :e) "
                + "ClassAssertion(ObjectAllValuesFrom(ObjectInverseOf(:R) :C) :a) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) :R) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3176
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs11b()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3176,"endLine":3184,"sha256":"0c68ece83ce9e7c612fd6788c73b92956d7b93e8dcdaa941836b3379974282f4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "ObjectPropertyAssertion( :R1 :c :d )" + "ObjectPropertyAssertion( :R2 :d :e )"
                + "SymmetricObjectProperty(ObjectInverseOf(:R))" + "TransitiveObjectProperty(ObjectInverseOf(:R))"
                + "ClassAssertion(ObjectComplementOf(:C) :a) " + "ClassAssertion(ObjectAllValuesFrom(:R :C) :e) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) :R) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3186
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs12()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3186,"endLine":3194,"sha256":"bf5b6c5bb1c64b6056a52ae5def5131c4f9ff4e9f5a88ed02298fa2a5f0556e9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R1 :a :b )" + "ObjectPropertyAssertion( :R2 :b :c )"
                + "ObjectPropertyAssertion( :R1 :c :d )" + "ObjectPropertyAssertion( :R2 :d :e )"
                + "TransitiveObjectProperty(:R)" + "ClassAssertion(ObjectComplementOf(:C) :e) "
                + "ClassAssertion(ObjectAllValuesFrom(ObjectInverseOf(:R) :C) :a) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) ObjectInverseOf(:R)) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3196
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs13()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3196,"endLine":3205,"sha256":"b4412016bbef84d93896721c43ad37a752075cda7d8746e879cedcb607804360","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion( :R2 :b :a )" + "ObjectPropertyAssertion( :P1 :b :c )"
                + "ObjectPropertyAssertion( :P2 :c :d )" + "InverseObjectProperties(:R1 :S)"
                + "ClassAssertion(ObjectComplementOf(:C) :a) " + "ClassAssertion(ObjectAllValuesFrom(:R :C) :d) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:P1 :P2) :S) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:dumm :dumm) :R1) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) :R) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java:3207
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ReasonerTest#testSatisfiabilityWithRIAs14()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ReasonerTest.java","startLine":3207,"endLine":3212,"sha256":"6070d0c3c736d34e3b9ed4e260cb54852ea9418c659d846983432ea32adb15db","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration( Class( :CT ) )" + "EquivalentObjectProperties( :P owl:topObjectProperty )"
                + "EquivalentClasses( :CP ObjectSomeValuesFrom( :P :Cf ) )" + "ClassAssertion(:Cf :a) ";
        loadReasonerWithAxioms(axioms);
        assertSubsumedBy("CT", "CP", true);
    
});
