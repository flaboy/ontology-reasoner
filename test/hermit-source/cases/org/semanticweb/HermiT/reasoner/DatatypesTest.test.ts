// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadReasonerWithAxioms, NS_C, assertSatisfiable, m_reasoner, assertABoxSatisfiable, assertTrue, assertLoadingRuntimeException, m_dataFactory, IRI, NS, assertFalse} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:14
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testEnumWithIntPlusFloatRestriction()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":14,"endLine":21,"sha256":"8f68405e99f27897b282e2b4cf5ac1f11e15c2049be97911ee03b14507e294bd","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Class(:MeterToCentimeter)) Declaration(DataProperty(:conversionFactor))"
                + "SubClassOf(:MeterToCentimeter DataHasValue(:conversionFactor \"100\"^^xsd:int)) "
                + "DataPropertyRange(:conversionFactor xsd:float)";
        loadReasonerWithAxioms(axioms);
        let mtc = NS_C("MeterToCentimeter");
        assertSatisfiable(mtc, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:23
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testRationalConversion()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":23,"endLine":50,"sha256":"f94521a4066cf8141979d89ec95780789caeeb977a7133c0fed2d85f629267f9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "EquivalentClasses(:Rational_Larger_Or_Equal_Than_10    DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minInclusive \"10\"^^xsd:integer)))"
                + "EquivalentClasses(:Rational_Larger_Than_10      DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minExclusive \"10\"^^xsd:integer)))"
                + "EquivalentClasses(:Rational_Less_Or_Equal_Than10    DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:maxInclusive \"10\"^^xsd:integer)))"
                + "EquivalentClasses(:Rational_LessThan10          DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:maxExclusive \"10\"^^xsd:integer)))"

                + "EquivalentClasses(:Rationals_Between_0_and_10_Ex    DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minExclusive \"0\"^^xsd:integer xsd:maxExclusive \"10\"^^xsd:integer)))"
                + "EquivalentClasses(:Rationals_Between_0_and_10_Inc   DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minInclusive \"0\"^^xsd:integer xsd:maxInclusive \"10\"^^xsd:integer)))"
                + "EquivalentClasses(:Rationals_Between_0_and_10_IncEx     DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minInclusive \"0\"^^xsd:integer xsd:maxExclusive \"10\"^^xsd:integer)))"
                + "EquivalentClasses(:Rationals_Between_0_and_10_ExInc     DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minExclusive \"0\"^^xsd:integer xsd:maxInclusive \"10\"^^xsd:integer)))"

                + "EquivalentClasses(:Rationals_Between_10_and_11_Ex   DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minExclusive \"10/1\"^^owl:rational xsd:maxExclusive \"11/1\"^^owl:rational)))"
                + "EquivalentClasses(:Rationals_Between_10_and_11_Inc  DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minInclusive \"10/1\"^^owl:rational xsd:maxInclusive \"11/1\"^^owl:rational)))"
                + "EquivalentClasses(:Rationals_Between_10_and_11_ExInc    DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minExclusive \"10/1\"^^owl:rational xsd:maxInclusive \"11/1\"^^owl:rational)))"
                + "EquivalentClasses(:Rationals_Between_10_and_11_IncEx    DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minInclusive \"10/1\"^^owl:rational xsd:maxExclusive \"11/1\"^^owl:rational)))"

                + "EquivalentClasses(:InconsistentRational         DataSomeValuesFrom(:dp DatatypeRestriction(owl:rational xsd:minExclusive \"10\"^^xsd:integer xsd:maxExclusive \"0\"^^xsd:integer)))"

                + "EquivalentClasses(DataHasValue(:dp \"10/2\"^^owl:rational)    :_Five)"
                + "EquivalentClasses(DataHasValue(:dp \"-10/2\"^^owl:rational)   :_NegFive)"
                + "EquivalentClasses(DataHasValue(:dp \"+0/1\"^^owl:rational)    :_Zero)"
                + "EquivalentClasses(DataHasValue(:dp \"-0/1\"^^owl:rational)    :_Zero)"
                + "EquivalentClasses(DataHasValue(:dp \"17/3\"^^owl:rational)    :_17div3)"
                + "EquivalentClasses(DataHasValue(:dp \"1/999999\"^^owl:rational)    :_1div999999)";
        loadReasonerWithAxioms(axioms);
        m_reasoner.classifyClasses();
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:52
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testNotXsdString()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":52,"endLine":59,"sha256":"9345f4bd4fba80ee15f70f8fe6b37e4763890237a65105f9e290b2d98fd14894","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) Declaration(Datatype(:dt))"
                + "SubClassOf(:A ObjectIntersectionOf( DataMinCardinality( 2 :dp xsd:string ) DataMaxCardinality( 1 :dp xsd:string ) )) "
                + "ClassAssertion(:A :a)"
                + "DatatypeDefinition(:dt DatatypeRestriction(xsd:string xsd:pattern \"[AB]+\"^^rdf:PlainLiteral)) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:61
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testdateTimeTimezones()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":61,"endLine":68,"sha256":"fd75131e234c6a9d26922c3c7a9ba961f1aa7b20cb5d4e6a5988e647d3f0188e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:birthDate))\n" + "Declaration(NamedIndividual(:Peter))\n"
                + "FunctionalDataProperty(:birthDate)\n"
                + "DataPropertyAssertion(:birthDate :Peter \"1956-06-25T04:00:00-05:00\"^^xsd:dateTime)\n"
                + "DataPropertyAssertion(:birthDate :Peter \"1956-06-25T10:00:00+01:00\"^^xsd:dateTime)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:70
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeDef5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":70,"endLine":77,"sha256":"53ef38bd3d28ef4f8f7dceaddef2c54004ca8af794276bf31221116a0888e9ef","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Datatype(:newDT))"
                + "DatatypeDefinition(:newDT DatatypeRestriction(xsd:integer xsd:minInclusive \"15\"^^xsd:integer))"
                + "DataPropertyRange(:dp DataComplementOf(:newDT))"
                + "DataPropertyAssertion(:dp :a \"16\"^^xsd:integer)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:79
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testNominalsAndDatatypesFromAlan()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":79,"endLine":87,"sha256":"acd40f2a5801cff2df456d346dbe7c4d3fde3497708c8b11be314d4f5163abd7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:dp))\n" + "Declaration(NamedIndividual(:a))\n"
                + "Declaration(NamedIndividual(:b))\n" + "EquivalentClasses(owl:Thing ObjectOneOf(:b :a))\n"
                + "DataPropertyAssertion(:dp :b \"42\"^^xsd:integer)\n"
                + "DataPropertyAssertion(:dp :b \"44\"^^xsd:integer)\n"
                + "DataPropertyAssertion(:dp :b \"43\"^^xsd:integer)";
        loadReasonerWithAxioms(axioms);
        assertTrue(m_reasoner.isConsistent());

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:89
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDifferentLexicalForms()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":89,"endLine":95,"sha256":"227e0ccddb7a0e024bb879364c6d251937d2c1bfe5317fcc1b93708e39e02e26","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(DataProperty(:dp)) Declaration(NamedIndividual(:a))"
                + "DataPropertyAssertion(:dp :a \"1\"^^xsd:integer)" + "DataPropertyAssertion(:dp :a \"1\"^^xsd:short)"
                + "FunctionalDataProperty(:dp)";
        loadReasonerWithAxioms(axioms);
        assertTrue(m_reasoner.isConsistent());

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:97
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testLiteralCustomDatatype()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":97,"endLine":107,"sha256":"b52edac2b31d6220d5ce7854d8a948a5ceefa42e30d98b0b00754f02ed7c383a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Datatype(:MyDatatype))" + "Declaration(NamedIndividual(:a))"
                + "Declaration(DataProperty(:dp))"
                + "DatatypeDefinition(:MyDatatype DataOneOf(\"1\"^^xsd:string \"1\"^^xsd:integer))"
                + "DataPropertyAssertion(:dp :a \"1\"^^:MyDatatype)";
        assertLoadingRuntimeException(axioms);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:109
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testINF()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":109,"endLine":116,"sha256":"35402c4f5de34bccb187007c94676d1e97592961b55c410e6900b7dc4b2fac99","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"Infinity\"^^xsd:double)))"
                + "SubClassOf(:A DataSomeValuesFrom(:dp rdfs:Literal))" + "ClassAssertion(:A :a)"
                + "NegativeDataPropertyAssertion(:dp :a \"Infinity\"^^xsd:double)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:118
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testFreshEntitiesQuery()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":118,"endLine":127,"sha256":"f552ad571d3c411db3afee1f9a56b9d943ed79ae8938e21eacdd8620ef37ddaa","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A))" + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        let dp = m_dataFactory.getOWLDataProperty(IRI.create(NS + "dp"));
        let dp2 = m_dataFactory.getOWLDataProperty(IRI.create(NS + "dp2"));
        assertTrue(m_reasoner.getSubDataProperties(dp, false).containsEntity(m_dataFactory.getOWLBottomDataProperty()));
        assertTrue(m_reasoner.getSuperDataProperties(dp, false).containsEntity(m_dataFactory.getOWLTopDataProperty()));
        assertFalse(m_reasoner.getSuperDataProperties(dp, false).containsEntity(dp2));
        assertFalse(m_reasoner.getSubDataProperties(dp, false).containsEntity(dp2));

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:129
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testParsingError()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":129,"endLine":139,"sha256":"755ee87eca4ad8b9fb31f8b387fe55b503d8682b4678d67c7b468ef743180fb2","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3\"^^xsd:integer \"4a\"^^xsd:int))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"2\"^^xsd:short \"3\"^^xsd:integer)))"
                + "ClassAssertion(:A :a)"
                + "ClassAssertion(DataSomeValuesFrom(:dp DataComplementOf(DataOneOf(\"3\"^^xsd:integer))) :a)";
        assertLoadingRuntimeException(axioms);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:141
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testStringAbbreviation()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":141,"endLine":147,"sha256":"3e43b35cc01badfd5b64b6edc3ee44af6b38fee5748f0b71144ea0fa31a0700f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "DataPropertyAssertion(:dp :a \"abc\"^^xsd:string)" + "DataPropertyAssertion(:dp :a \"abc\")"
                + "ClassAssertion(DataMaxCardinality(1 :dp) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:149
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testLangAbbreviation()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":149,"endLine":154,"sha256":"96d654b66602a85d4e7b5c1ef939c8de38de7bbae36f163a07048eaebcb9ec27","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:dp)) DataPropertyAssertion(:dp :a \"abc@es\"^^rdf:PlainLiteral)"
                + "DataPropertyAssertion(:dp :a \"abc\"@es)" + "ClassAssertion(DataMaxCardinality(1 :dp) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:156
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypesUnsat1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":156,"endLine":161,"sha256":"fd25efac764a0fea141d74339e083ca87210e3aff2485c3c86d9150a77c8b36a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataAllValuesFrom(:dp xsd:string)) "
                + "SubClassOf(:A DataSomeValuesFrom(:dp xsd:integer)) " + "ClassAssertion(:A :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:163
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypesUnsat2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":163,"endLine":170,"sha256":"7f068521fbfcd57b553bb83f72089b000d9f3a4a64aa09a5aba7be19421418f6","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:Eighteen)) Declaration(DataProperty(:hasAge)) "
                + "SubClassOf(DataHasValue(:hasAge \"18\"^^xsd:integer) :Eighteen) "
                + "ClassAssertion(DataHasValue(:hasAge \"18\"^^xsd:integer) :a) "
                + "ClassAssertion(ObjectComplementOf(:Eighteen) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:172
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypesUnsat3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":172,"endLine":177,"sha256":"85f43224e018754285f14c1579d799b1a37c5ae5abfe8eee522f38d22369abd5","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:hasAge)) DataPropertyRange(:hasAge xsd:integer) "
                + "ClassAssertion(DataHasValue(:hasAge \"aString\"^^xsd:string) :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:179
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypesUnsat4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":179,"endLine":185,"sha256":"a74afe3d044c8e331e954e2bab25af1927960e3f22d2216e6182296b99729e36","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:dp)) FunctionalDataProperty(:hasAge) "
                + "ClassAssertion(DataHasValue(:hasAge \"18\"^^xsd:integer) :a) "
                + "ClassAssertion(DataHasValue(:hasAge \"19\"^^xsd:integer) :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:187
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypesSat()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":187,"endLine":192,"sha256":"441a91765960451c38ef98e9116c4bb9bca4120e181617980133e521f19ef042","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataHasValue(:dp \"18\"^^xsd:integer)) "
                + "ClassAssertion(:A :a) " + "ClassAssertion(DataAllValuesFrom(:dp xsd:integer) :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:194
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testMinInclusiveMaxInclusive()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":194,"endLine":200,"sha256":"7a20145f83c6de46e9d38bfdf4f60a9cdbeef3d4bcd3e3db816a139707d24f75","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:minInclusive \"18\"^^xsd:integer))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:maxInclusive \"10\"^^xsd:integer))) "
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:202
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDisjointDPsUnsat()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":202,"endLine":209,"sha256":"73e7bf2f77d2045411c2b3a407b1751f9646b4591d9f03a1e675b2418aa9a27a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp1)) Declaration(DataProperty(:dp2)) "
                + "DisjointDataProperties(:dp1 :dp2) " + "DataPropertyAssertion(:dp1 :a \"10\"^^xsd:integer)"
                + "SubClassOf(:A DataSomeValuesFrom(:dp2 DatatypeRestriction(xsd:integer xsd:minInclusive \"10\"^^xsd:integer xsd:maxInclusive \"10\"^^xsd:integer)))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:211
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDisjointDPsUnsatStrings()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":211,"endLine":219,"sha256":"dc08b4261f1ac08fdb650fdfae3e28d7e3663bb53e1e4501ad83b6a228d21241","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp1)) Declaration(DataProperty(:dp2)) "
                + "DisjointDataProperties(:dp1 :dp2) " + "DataPropertyAssertion(:dp1 :a \"ab\"^^xsd:string)"
                + "DataPropertyAssertion(:dp1 :a \"ac\"^^xsd:string)"
                + "SubClassOf(:A DataSomeValuesFrom(:dp2 DataOneOf(\"ab\"^^xsd:string \"ac\"^^xsd:string)))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:221
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDisjointDPsSatInteger()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":221,"endLine":228,"sha256":"2f53150eff5a3f47aca4aaa989f43ac9dae12eb06c0352241f24d50e1708e2c2","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp1)) Declaration(DataProperty(:dp2)) "
                + "DisjointDataProperties(:dp1 :dp2) " + "DataPropertyAssertion(:dp1 :a \"10\"^^xsd:integer)"
                + "SubClassOf(:A DataSomeValuesFrom(:dp2 DatatypeRestriction(xsd:integer xsd:minInclusive \"18\"^^xsd:integer xsd:maxInclusive \"18\"^^xsd:integer)))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:230
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testAllValuesFromInteger1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":230,"endLine":238,"sha256":"111482aeee94074426b710c19d935d74b7f7abbdc8dfc9e460a7c41da6064582","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3\"^^xsd:integer \"4\"^^xsd:integer))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"2\"^^xsd:integer \"3\"^^xsd:integer)))"
                + "SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:minInclusive \"4\"^^xsd:integer)))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:240
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testAllValuesFromInteger2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":240,"endLine":248,"sha256":"4d15cb3374ec7f1b30b39341327ec249a92c810280b91fcdde1dac8b7717e5f3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3\"^^xsd:integer \"4\"^^xsd:integer))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"2\"^^xsd:integer \"3\"^^xsd:integer)))"
                + "ClassAssertion(:A :a)"
                + "ClassAssertion(DataSomeValuesFrom(:dp DataComplementOf(DataOneOf(\"3\"^^xsd:integer))) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:250
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testAllValuesFromMixed1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":250,"endLine":258,"sha256":"e80db21fa5c7cbb2f6852afc66cae021d3d3776e5630b093ec7900b9ef3db8a9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3.0\"^^xsd:decimal \"4\"^^xsd:integer))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3.0\"^^xsd:decimal)))"
                + "SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:integer xsd:maxInclusive \"3\"^^xsd:short)))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:260
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testAllValuesFromMixed2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":260,"endLine":268,"sha256":"f4dd94bad69ddccff7e8a224ff74c967ee0663f25a229423a3d23cf819292da1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3.0\"^^xsd:double \"4\"^^xsd:integer))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"2\"^^xsd:integer \"3.0\"^^xsd:decimal)))"
                + "ClassAssertion(:A :a)"
                + "ClassAssertion(DataSomeValuesFrom(:dp DataComplementOf(DataOneOf(\"3\"^^xsd:integer))) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:270
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testAllValuesFromDifferentTypes1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":270,"endLine":278,"sha256":"947e422403fc9a315993f7e689b50b938f33a52e5d280abc124bd7b01ef3d15e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3\"^^xsd:integer \"4\"^^xsd:int))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"2\"^^xsd:short \"3\"^^xsd:integer)))"
                + "ClassAssertion(:A :a)"
                + "ClassAssertion(DataSomeValuesFrom(:dp DataComplementOf(DataOneOf(\"3\"^^xsd:integer))) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:280
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testAllValuesFromDifferentTypes2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":280,"endLine":286,"sha256":"f28bd7887bea790c49829e9f2cfc4839f4e65e083230f9bff8ea94770c16c39d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp xsd:byte)) " + "ClassAssertion(:A :a)"
                + "ClassAssertion(DataSomeValuesFrom(:dp DataOneOf(\"6542145\"^^xsd:integer)) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:288
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testAllValuesFromDifferentTypes3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":288,"endLine":295,"sha256":"b60fa241f582d7cd2e4943282e4aaa4ceb163c5cd6a1a116b0a9dd2f7197e331","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3\"^^xsd:integer \"4\"^^xsd:int))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"2\"^^xsd:short \"3\"^^xsd:int)))"
                + "ClassAssertion(:A :a)" + "ClassAssertion(DataSomeValuesFrom(:dp DataOneOf(\"3\"^^xsd:integer)) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:297
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testNegZero1Integer()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":297,"endLine":303,"sha256":"dbe0586cf6d51be8baf8665323f615ef516463fe72c3884bb76afca158ffec0e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"0\"^^xsd:integer))) " + "ClassAssertion(:A :a)"
                + "ClassAssertion(DataSomeValuesFrom(:dp DataOneOf(\"-0\"^^xsd:integer)) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:305
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testNegZero2Integer()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":305,"endLine":311,"sha256":"ccc1cdd7000817d4ce3bab2a77176df814789ba4f733a7b0531039e42e87d519","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp owl:real)) " + "ClassAssertion(:A :a)"
                + "ClassAssertion(DataSomeValuesFrom(:dp DataOneOf(\"-0\"^^xsd:integer)) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:313
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testIntPlusDecimal()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":313,"endLine":322,"sha256":"820b712d5c58bf668a4b3628c651bd730580d1c8d0574b416af9206d20fcaedf","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // forall :dp integer >= 5 <=7
        // forall :dp decimal >=6 <=6.8
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:byte xsd:minInclusive \"4.5\"^^xsd:decimal xsd:maxInclusive \"7\"^^xsd:short))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:decimal xsd:minInclusive \"6.0\"^^xsd:decimal xsd:maxInclusive \"6.8\"^^xsd:decimal))) "
                + "ClassAssertion(:A :a) " + "ClassAssertion(DataSomeValuesFrom(:dp rdfs:Literal) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:324
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testIntPlusDecimal2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":324,"endLine":334,"sha256":"657b5240851831811796b9261e5053f5defe013fe2fcb4ce552146c50b38b341","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // forall :dp integer >= 5 <=7
        // forall :dp decimal >=6.0 <=6.8
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:byte xsd:minInclusive \"4.5\"^^xsd:decimal xsd:maxInclusive \"7\"^^xsd:short))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:decimal xsd:minInclusive \"6.0\"^^xsd:decimal xsd:maxInclusive \"6.8\"^^xsd:decimal))) "
                + "SubClassOf(:A DataSomeValuesFrom(:dp owl:real))" + "ClassAssertion(:A :a) "
                + "NegativeDataPropertyAssertion(:dp :a \"6\"^^xsd:unsignedInt) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:336
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDecimals()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":336,"endLine":346,"sha256":"051b984167061bb9dcac682f4274ff6f346aa6dfae802b28b74a60d75fea916a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // forall :dp decimal >= 5 <=7.2
        // forall :dp decimal >=6.0 <=6.8
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:decimal xsd:minInclusive \"5\"^^xsd:byte xsd:maxInclusive \"7.2\"^^xsd:decimal))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:decimal xsd:minInclusive \"6.0\"^^xsd:decimal xsd:maxInclusive \"6.8\"^^xsd:decimal))) "
                + "SubClassOf(:A DataSomeValuesFrom(:dp owl:real))" + "ClassAssertion(:A :a) "
                + "NegativeDataPropertyAssertion(:dp :a \"6\"^^xsd:unsignedInt) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:348
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDecimalPlusOWLreal()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":348,"endLine":355,"sha256":"c4e9450ad01aafe8a62331c94a45c4a0765beb9b4b2b46414f0095164523d7ea","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp owl:real)) "
                + "SubClassOf(:A DataSomeValuesFrom(:dp DataOneOf(\"-22.5\"^^xsd:decimal \"-0\"^^xsd:integer)))"
                + "ClassAssertion(:A :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:357
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDecimalPlusInteger()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":357,"endLine":364,"sha256":"f8912303d9a7d09ec305fee941da52fa6c4377bdd2f528f2571fd2a0408eac9a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp xsd:integer)) "
                + "SubClassOf(:A DataSomeValuesFrom(:dp DataOneOf(\"-2.2\"^^xsd:decimal \"-0\"^^xsd:integer)))"
                + "ClassAssertion(:A :a) " + "NegativeDataPropertyAssertion(:dp :a \"0\"^^xsd:unsignedInt) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:366
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDifferentOneOfs()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":366,"endLine":372,"sha256":"a0fd82a22b9ba90da5c03a85eaf5b8edb7882193732846003525ec052eed2c4b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"3.0\"^^xsd:decimal \"3\"^^xsd:integer)))"
                + "ClassAssertion(DataMinCardinality(2 :dp) :a) " + "ClassAssertion(:A :a) ";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:374
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testFloatZeros()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":374,"endLine":382,"sha256":"31bc6f953743b304f7b7d44db457706fb217a8f25ecbcf7d15e8fab915e61cf9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // +0 and -0 are not equal
        let axioms = "Declaration(NamedIndividual(:Meg)) Declaration(DataProperty(:numberOfChildren)) "
                + "DataPropertyAssertion(:numberOfChildren :Meg \"+0.0\"^^xsd:float) "
                + "DataPropertyAssertion(:numberOfChildren :Meg \"-0.0\"^^xsd:float) "
                + "FunctionalDataProperty(:numberOfChildren)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:384
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testFloatEnumInconsistent()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":384,"endLine":391,"sha256":"935ebd04f39bbf6313a7fd6c861c82ef920824209cbda707ab84cae3621750d7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:dp)) "
                + "ClassAssertion(DataSomeValuesFrom( :dp DatatypeRestriction( "
                + "xsd:float xsd:minExclusive \"0.0\"^^xsd:float "
                + "xsd:maxExclusive \"1.401298464324817e-45\"^^xsd:float)) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:393
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testRationals1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":393,"endLine":399,"sha256":"c07b1e35ed9b3eb96921096f2e3bbd6d3577f92d8ff0c87061b7afb28d3b4316","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:dp)) "
                + "ClassAssertion(DataAllValuesFrom(:dp " + "owl:rational) :a) "
                + "ClassAssertion(DataMinCardinality(2 :dp) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:401
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testRationals2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":401,"endLine":407,"sha256":"b256edd38ac97120742c8b0c4d2321848c48484c6933fe2562204dc8f904bc8d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:dp)) "
                + "ClassAssertion(DataAllValuesFrom(:dp " + "DataOneOf(\"1/2\"^^owl:rational \"0.5\"^^xsd:decimal)) :a)"
                + "ClassAssertion(DataMinCardinality(2 :dp) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:409
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testRationals3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":409,"endLine":416,"sha256":"55ac687caf3b2f909e406e7f89b279297dc245ff823bf4c7281b95879a3689d8","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:dp)) "
                + "ClassAssertion(DataAllValuesFrom(:dp "
                + "DataOneOf(\"1/3\"^^owl:rational \"0.33333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333\"^^xsd:decimal)) :a)"
                + "ClassAssertion(DataMinCardinality(2 :dp) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:418
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDateTime1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":418,"endLine":424,"sha256":"ba7f0cbca08382fd79635e087fd02d9f38f1ab8f0315e26fca4bbaed08913f46","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A DataSomeValuesFrom(:dp DatatypeRestriction(xsd:dateTime xsd:minInclusive \"2008-10-08T20:44:11.656+01:00\"^^xsd:dateTime))) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:dateTime xsd:maxInclusive \"2008-10-08T20:44:11.656+01:00\"^^xsd:dateTime))) "
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:426
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDateTime2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":426,"endLine":433,"sha256":"d1cdf41ed49ccef195f2f2d3d76b01db1fa54156f3a79ac6647cce6b971b5036","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(DataProperty(:dp)) "
                + "SubClassOf(:A DataHasValue(:dp \"2007-10-08T20:44:11.656+01:00\"^^xsd:dateTime)) "
                + "SubClassOf(:A DataAllValuesFrom(:dp DatatypeRestriction(xsd:dateTime xsd:minInclusive \"2008-07-08T20:44:11.656+01:00\"^^xsd:dateTime xsd:maxInclusive \"2008-10-08T20:44:11.656+01:00\"^^xsd:dateTime))) "
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:435
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testSelfInequality()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":435,"endLine":442,"sha256":"85007262263e0f26d238beae6f777789a20fbaae6b43c9bf014e1a141d97e4a6","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(NamedIndividual(:a)) Declaration(Class(:A)) Declaration(DataProperty(:dp1)) Declaration(DataProperty(:dp2)) Declaration(DataProperty(:dp3)) "
                + "DisjointDataProperties(:dp1 :dp2) " + "SubDataPropertyOf(:dp3 :dp1) "
                + "SubDataPropertyOf(:dp3 :dp2) " + "SubClassOf(:A DataSomeValuesFrom(:dp3 rdfs:Literal))"
                + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:444
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeDef1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":444,"endLine":450,"sha256":"3f54c254fd32264bb5bef988c28686fdc58c099b50fe4c8a5394c083061515ef","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Datatype(:SSN))"
                + "DatatypeDefinition(:SSN DatatypeRestriction(xsd:string xsd:pattern \"[0-9]{3}-[0-9]{2}-[0-9]{4}\"))"
                + "DataPropertyRange(:hasSSN :SSN)" + "DataPropertyAssertion(:hasSSN :Peter \"123-45-6789\")";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:452
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeDef2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":452,"endLine":458,"sha256":"b1f4e97628db2b3a2fdc94e11ee4f1dd4372c82aac1c80e064ec01f60831d475","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Datatype(:SSN))"
                + "DatatypeDefinition(:SSN DatatypeRestriction(xsd:string xsd:pattern \"[0-9]{3}-[0-9]{2}-[0-9]{4}\"))"
                + "DataPropertyRange(:hasSSN :SSN)" + "DataPropertyAssertion(:hasSSN :Peter \"13-42-64\")";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:460
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeDef3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":460,"endLine":466,"sha256":"81df0c8931ae3367287c66e63bba90ba58cb0335a8b37f95a645371160e4a3ea","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Datatype(:newDT))"
                + "DatatypeDefinition(:newDT DatatypeRestriction(xsd:integer xsd:minInclusive \"15\"^^xsd:integer))"
                + "DataPropertyRange(:dp :newDT)" + "DataPropertyAssertion(:dp :a \"13\"^^xsd:integer)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:468
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeDef4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":468,"endLine":475,"sha256":"43d7890436cd372f2b2ead28a2f4790f2255c504b034097eb463285f37e681dd","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Datatype(:newDT))"
                + "DatatypeDefinition(:newDT DatatypeRestriction(xsd:integer xsd:minInclusive \"15\"^^xsd:integer))"
                + "DataPropertyRange(:dp DataComplementOf(:newDT))"
                + "DataPropertyAssertion(:dp :a \"13\"^^xsd:integer)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:477
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeDef6()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":477,"endLine":484,"sha256":"7a497b23987488846c5511836cd923143ac20eba6fed3321233f6c412f1349df","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "Declaration(Datatype(:newDT))"
                + "DatatypeDefinition(:newDT DataComplementOf(DatatypeRestriction(xsd:integer xsd:minInclusive \"15\"^^xsd:integer)))"
                + "DataPropertyRange(:dp DataComplementOf(:newDT))"
                + "DataPropertyAssertion(:dp :a \"16\"^^xsd:integer)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:486
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnion1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":486,"endLine":491,"sha256":"472b1370b51981c53a276f0bd1ba72b1a4f92d168a52a3fb2a6224ae2e6b9f77","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(owl:Thing DataAllValuesFrom(:dp DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger)))"
                + "ClassAssertion(DataMinCardinality(2 :dp rdfs:Literal) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:493
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnion2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":493,"endLine":498,"sha256":"86bf8b0d69f8fdac16147e4850fd44625f4722d0756a9086973537436fc0ba73","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(owl:Thing DataAllValuesFrom(:dp DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger)))"
                + "ClassAssertion(DataMinCardinality(1 :dp rdfs:Literal) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:500
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnion3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":500,"endLine":505,"sha256":"774ccbd3a3dc7e3ac4155a86c23b990f0cf6953db6202dc14b81c0344df3c66e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(owl:Thing DataAllValuesFrom(:dp DataUnionOf(DataOneOf(\"abc\") DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger))))"
                + "ClassAssertion(DataMinCardinality(2 :dp rdfs:Literal) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:507
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnion4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":507,"endLine":512,"sha256":"5eb0b767a06cc4cad47b555032be745e65ee96b84ba84c608d1b79974fd25039","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(owl:Thing DataAllValuesFrom(:dp DataUnionOf(DataOneOf(\"abc\") DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger))))"
                + "ClassAssertion(DataMinCardinality(3 :dp rdfs:Literal) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:514
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnionIntersection1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":514,"endLine":519,"sha256":"506998fc4926cb004ce8cc9c799b141a56edf3e31da568cc31cc4be27924374a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(owl:Thing DataAllValuesFrom(:dp DataComplementOf(DataUnionOf(DataOneOf(\"abc\") DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger)))))"
                + "ClassAssertion(DataMinCardinality(3 :dp rdfs:Literal) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:521
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnionIntersection2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":521,"endLine":526,"sha256":"5dbf96bac1b7c8b2451896fbcacf8b67529a9e30b411bbf8e320d004570cad23","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(DataSomeValuesFrom(:dp DataUnionOf(DataOneOf(\"abc\") DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger))) :A)"
                + "DataPropertyAssertion(:dp :a \"0\"^^xsd:integer)" + "ClassAssertion(ObjectComplementOf(:A) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:528
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnionIntersection3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":528,"endLine":533,"sha256":"4f84b6674866696928270fc8e10dac1f22ab92ef0ada38447de9d50687d5027b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(DataSomeValuesFrom(:dp DataUnionOf(DataOneOf(\"abc\") DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger))) :A)"
                + "DataPropertyAssertion(:dp :a \"abc\"^^xsd:string)" + "ClassAssertion(ObjectComplementOf(:A) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:535
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testDatatypeUnionIntersection4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":535,"endLine":540,"sha256":"1f16ec376e1e3ad8621eb2de10dbcce68938e812e0eb7ac35b38299835f0abef","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(DataSomeValuesFrom(:dp DataUnionOf(DataOneOf(\"abc\") DataIntersectionOf(xsd:nonNegativeInteger xsd:nonPositiveInteger))) :A)"
                + "DataPropertyAssertion(:dp :a \"5\"^^xsd:integer)" + "ClassAssertion(ObjectComplementOf(:A) :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java:542
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DatatypesTest#testNegativeDPAssertions()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DatatypesTest.java","startLine":542,"endLine":547,"sha256":"01d15d9ea48cd941b1773c1b09a242d1861937c586cc38673d89e17001faf763","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A DataSomeValuesFrom(:dp DataOneOf(\"5\"^^xsd:integer)))"
                + "NegativeDataPropertyAssertion(:dp :a \"5\"^^xsd:integer)" + "ClassAssertion(:A :a)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);

});
