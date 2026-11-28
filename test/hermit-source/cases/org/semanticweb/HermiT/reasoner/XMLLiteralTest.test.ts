// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, assertDRSatisfiable, OO, XMLL, NOT, DR} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java:10
sourceTest({"id":"org.semanticweb.HermiT.reasoner.XMLLiteralTest#testCanonicalization_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java","startLine":10,"endLine":12,"sha256":"e6254e062ae93d79290a24f165821828bea034b8670c7ec41eb1178815384827","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, OO(XMLL("abc<a/>")), NOT(OO(XMLL("abc<a></a>"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java:14
sourceTest({"id":"org.semanticweb.HermiT.reasoner.XMLLiteralTest#testCanonicalization_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java","startLine":14,"endLine":16,"sha256":"eed98d2e38541740845e2fa7fb8e807736192cb382c01540af3e0df45d2025f3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, OO(XMLL("abc<a/>d")), NOT(OO(XMLL("abc<a></a>"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java:18
sourceTest({"id":"org.semanticweb.HermiT.reasoner.XMLLiteralTest#testRange_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java","startLine":18,"endLine":20,"sha256":"71346849e2a2d25675306689aef62680bc23b48b221cc51eda2b2cbada273832","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 100, DR("rdf:XMLLiteral"));

});

// src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java:22
sourceTest({"id":"org.semanticweb.HermiT.reasoner.XMLLiteralTest#testRange_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java","startLine":22,"endLine":24,"sha256":"46688eeedb7c54a8babb1b4c671a82bed5380c2db9f1e37d27b3f819fc3c317d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("rdf:XMLLiteral"), NOT(DR("rdf:XMLLiteral")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java:26
sourceTest({"id":"org.semanticweb.HermiT.reasoner.XMLLiteralTest#testRange_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java","startLine":26,"endLine":28,"sha256":"6678259075dd47d5d04108b76363177c86ce44a24a59dd7a4eb7f8540ac3818c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("rdf:XMLLiteral"), DR("xsd:boolean"));

});

// src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java:30
sourceTest({"id":"org.semanticweb.HermiT.reasoner.XMLLiteralTest#testMembership_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java","startLine":30,"endLine":32,"sha256":"7cc1c50f6b4af3fe23c7eba34f3456a65528cd5b9fe2766f432bde35d88d8ba7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("rdf:XMLLiteral"), OO(XMLL("<a>bla</a>")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java:34
sourceTest({"id":"org.semanticweb.HermiT.reasoner.XMLLiteralTest#testMembership_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/XMLLiteralTest.java","startLine":34,"endLine":36,"sha256":"cc267a41a9557fdeb95a1c424d1aca01a35c269077c15c737d8875fcfe38dfd8","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, NOT(DR("rdf:XMLLiteral")), OO(XMLL("<a>bla</a>")));

});
