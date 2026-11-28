// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, assertDRSatisfiable, DR, DATE, NOT, OO} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:104
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testFinite1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":104,"endLine":107,"sha256":"6d87dde4dfb934677f3328e93f9b64d12fc86b88c41a816eed87e097ae468fa8","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 2, DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"),
                "xsd:maxInclusive", DATE("1965-04-15T00:00:00")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:109
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testFinite1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":109,"endLine":112,"sha256":"b3158ecdf43f395ceb6f03888304f6b3f181bb44b204dd34ef4a05a79d8a87f7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 3, DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"),
                "xsd:maxInclusive", DATE("1965-04-15T00:00:00")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:114
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testFinite2_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":114,"endLine":120,"sha256":"e0b39000bb59da71f293716c658e565a3d6c78c0e75a253f6cd29e59e3fb0ef4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 4,
                DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"), "xsd:maxInclusive",
                        DATE("1965-05-01T00:00:00")),
                NOT(DR("xsd:dateTime", "xsd:minExclusive", DATE("1965-04-15T00:00:00"), "xsd:maxExclusive",
                        DATE("1965-05-01T00:00:00"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:122
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testFinite2_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":122,"endLine":128,"sha256":"3346ba3efb3c20205401e7317795f89b88340b826d69893c68e194b0f1e23337","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 5,
                DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"), "xsd:maxInclusive",
                        DATE("1965-05-01T00:00:00")),
                NOT(DR("xsd:dateTime", "xsd:minExclusive", DATE("1965-04-15T00:00:00"), "xsd:maxExclusive",
                        DATE("1965-05-01T00:00:00"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:130
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testInfinite_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":130,"endLine":133,"sha256":"a548485f3dd9e404f927f8b60ff689b065c8c24ba5a5a01718fb64c510cb3c28","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 100, DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"),
                "xsd:maxInclusive", DATE("1965-05-01T00:00:00.001")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:135
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testInfinite_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":135,"endLine":138,"sha256":"72b9a694d3cd0c489ae637a0eec15919dc111cc3a2e5f951b73a9c0e341ab77a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 100, DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00Z"),
                "xsd:maxInclusive", DATE("1965-05-01T00:00:00.001Z")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:140
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testMizedTZs_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":140,"endLine":143,"sha256":"b7dce2fa1b6939551da107abbd9bc648361e114068f65820eb7ea869b7af642d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"),
                "xsd:maxInclusive", DATE("1965-04-15T00:00:01Z")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:145
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testMizedTZs_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":145,"endLine":148,"sha256":"2c8f146272d61f7c520cb6e7342cdb3d383348889edafe334edd356e2df9e87f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"),
                "xsd:maxInclusive", DATE("1965-04-15T00:00:00-14:00")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:150
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testMizedTZs_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":150,"endLine":153,"sha256":"e6981f8f35fbf57f8a6387f60d6f59eff6bcb147c6bd795696119dcc45d70993","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 100, DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00"),
                "xsd:maxInclusive", DATE("1965-04-15T00:00:00.001-14:00")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java:155
sourceTest({"id":"org.semanticweb.HermiT.reasoner.DateTimeTest#testMember()","file":"src/test/java/org/semanticweb/HermiT/reasoner/DateTimeTest.java","startLine":155,"endLine":162,"sha256":"0dd987d3ab33c8bdfc25feec87fcf299b98ae7d75d6a28a1c7b172226d51db83","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true,
                DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-15T00:00:00Z"), "xsd:maxInclusive",
                        DATE("1965-05-01T00:00:00Z")),
                NOT(DR("xsd:dateTime", "xsd:minInclusive", DATE("1965-04-17T00:00:00"), "xsd:maxInclusive",
                        DATE("1965-04-18T00:00:00Z"))),
                OO(DATE("1965-04-15T00:00:00Z")), NOT(OO(DATE("1965-04-15T00:00:00+00:01"))));
    
});
