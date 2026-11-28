// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters. Reviewed expectation corrections are registered in the port index; original snapshots and method hashes remain unchanged.
import {sourceTest, sourceURI, sequenceDatatypeRegistry, anyURISubset, anyURIRestriction, XSD_ANY_URI, INT_C, STR_C, Constant, sourceSequenceFail, sourceIsJavaException, MalformedSequenceLiteralError, assertTrue, assertFalse, assertEquals, assertSequenceContainsAll, assertDRSatisfiable, DR, INT, OO, AURI, NOT, STR} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:23
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testInvalidAnyURILiterals()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":23,"endLine":31,"sha256":"7bf06f9e89462d3db61780ff62b619279df1f958afcd72557d67bc20aa7bdf84","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertEquals(sourceURI.create("http://bla.com/test"),
                sequenceDatatypeRegistry.parseLiteral("http://bla.com/test", XSD_ANY_URI));
        try {
            sequenceDatatypeRegistry.parseLiteral("abc 123", XSD_ANY_URI);
            sourceSequenceFail();
        } catch (expected) { if (!(expected instanceof MalformedSequenceLiteralError)) throw expected;
        }

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:33
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testLength_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":33,"endLine":35,"sha256":"799f552bd9a5d94a425aead0a6cec0bacb5ce86e31caf44ab632f28ff153f668","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:length", INT("2")), OO(AURI("ab")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:37
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testLength_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":37,"endLine":39,"sha256":"0fdf827a41542daf138a40eadf4397f548e05ea6e842712abdf8bb495825fcd0","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:anyURI", "xsd:length", INT("3")), OO(AURI("ab")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:41
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testLength_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":41,"endLine":44,"sha256":"e147610214e85df607fa9746cb9b2bfd249981fb3af019b1d9896f8ec7c423d5","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:anyURI", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(AURI("ab")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:46
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testLength_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":46,"endLine":49,"sha256":"2bbf8d09a5c1e060e2759ebcd0c4c7c2d4e4daaac83fa167a9a1eedf62c6e3a3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:anyURI", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(AURI("abcdef")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:51
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testLength_5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":51,"endLine":54,"sha256":"09838dd02b0e573a87c3edbe375a1371a67cc81b1dbcc1e16c049b87c80b3805","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:anyURI", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:anyURI", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(AURI("abcde")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:56
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testSize_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":56,"endLine":58,"sha256":"9dc2ab8822f921f0547b56d950a9ebf72f8321101a96cd5fd70c8497029a2dcf","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:length", INT("0")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:60
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testSize_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":60,"endLine":62,"sha256":"9844d85ff6ea7a26ad7e5eb1a9ac58179db5e5047c7e891aacf17896f002b581","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 2, DR("xsd:anyURI", "xsd:length", INT("0")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:64
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testSize_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":64,"endLine":66,"sha256":"421c0f04088f0efdb47ac89cdce8d37128e709f12598c55ee006eb457e4338ec","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:anyURI", "xsd:length", INT("0")), NOT(OO(AURI(""))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:68
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testIntersection()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":68,"endLine":71,"sha256":"ca54b08eee363cce3d16807802165aa346728aaea8bc745072f3615f71e6160b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:minLength", INT("0")),
                NOT(DR("xsd:anyURI", "xsd:minLength", INT("1"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:73
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPattern1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":73,"endLine":75,"sha256":"624657f9360bafd15297ab2978e13f5dfffbcbf337f2eb02fc1ee71af5edb25c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:pattern", STR("ab(c+)")), OO(AURI("abc"), AURI("abbb")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:77
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPattern1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":77,"endLine":79,"sha256":"eb09b5ebeb0bef8cda93a9f5ac38aa2df44c395794deef0abf85b806a72bcb1b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 2, DR("xsd:anyURI", "xsd:pattern", STR("ab(c+)")), OO(AURI("abc"), AURI("abbb")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:81
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPattern2_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":81,"endLine":83,"sha256":"5d90be831c2f99ec7a9910ccaa4f0396fdadbd8c7be52b43ffa3ec8fbdd28197","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 3, DR("xsd:anyURI", "xsd:pattern", STR("ab(c|d|e)")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:85
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPattern2_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":85,"endLine":87,"sha256":"1d4f9afbf3f784fca9272c93072c685c624f4a05413f08efebdbc06c0c45334b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 4, DR("xsd:anyURI", "xsd:pattern", STR("ab(c|d|e)")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:89
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPattern3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":89,"endLine":92,"sha256":"2cd47ad994db95c95048d1a10fe12cfd9f81ed12de14d6c535eda19229640b81","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:anyURI", "xsd:pattern", STR("ab(c|d|e)")),
                NOT(OO(AURI("abc"), AURI("abd"), AURI("abe"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:94
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternAndLength1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":94,"endLine":96,"sha256":"2fc81b4b543e1b317ef3eca55163621c89bcdcc3c7fc502c1c71970213fdd681","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:pattern", STR("ab(c+)"), "xsd:length", INT("5")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:98
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternAndLength1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":98,"endLine":102,"sha256":"db34ee46567af30cce7b53a37c3fc008222556a977174a96f6580f38714abed1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false,
                DR("xsd:anyURI", "xsd:pattern", STR("ab(c+)"), "xsd:minLength", INT("4"), "xsd:maxLength", INT("5")),
                NOT(OO(AURI("abcc"), AURI("abccc"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:104
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternAndLength1_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":104,"endLine":107,"sha256":"14a6567a1d6bfdbb2040849b37a76dde2f9479004e71709b8f5da51dfed2e220","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:anyURI", "xsd:pattern", STR("ab(c+)"), "xsd:minLength", INT("4")),
                NOT(OO(AURI("abcc"), AURI("abccc"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:109
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternAndLength2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":109,"endLine":119,"sha256":"899d87f10603dedc92fc41a27aa3b36f6821712a4807a42786e143fadb94d586","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const subset = anyURISubset("xsd:pattern", STR_C("ab(c+)"), "xsd:minLength", INT_C("5"));
        assertTrue(subset.hasCardinalityAtLeast(5000));
        try {
            subset.enumerateDataValues(new Array<Constant>());
            sourceSequenceFail();
        } catch (expected) { if (!sourceIsJavaException(expected)) throw expected;
        }
        assertFalse(subset.containsDataValue(sourceURI.create("ab")));
        assertTrue(subset.containsDataValue(sourceURI.create("abccccccccccc")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:121
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternAndLength3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":121,"endLine":130,"sha256":"aa252e19306b7dc4f101254d5d403030594b55e03a824ea9c34d671ddc398e78","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const subset = anyURISubset("xsd:pattern", STR_C("ab(c+)"), "xsd:minLength", INT_C("5"), "xsd:maxLength",
                INT_C("10"));
        assertTrue(subset.hasCardinalityAtLeast(6));
        assertFalse(subset.hasCardinalityAtLeast(7));
        const values = new Set<Constant>();
        subset.enumerateDataValues(values);
        assertSequenceContainsAll(values, sourceURI.create("abccc"), sourceURI.create("abcccc"), sourceURI.create("abccccc"),
                sourceURI.create("abcccccc"), sourceURI.create("abccccccc"), sourceURI.create("abcccccccc"));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:132
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternComplement1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":132,"endLine":135,"sha256":"6561b2198e9577e5bc5a89bd73ac4bf1376b0230748bea2c03fa1d5b534adb62","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 3, DR("xsd:anyURI", "xsd:pattern", STR("ab(c*)")),
                NOT(DR("xsd:anyURI", "xsd:minLength", INT("5"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:137
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternComplement1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":137,"endLine":140,"sha256":"ff05d8a3f08d358c2edc1586c3860a778c2dc42a79500a9f254417acf8336401","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 4, DR("xsd:anyURI", "xsd:pattern", STR("ab(c*)")),
                NOT(DR("xsd:anyURI", "xsd:minLength", INT("5"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:142
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testPatternComplement1_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":142,"endLine":145,"sha256":"2d809ab7d1297ffbbc002497b27b7f3cea13605007364f886b867a1eddb9b9c9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:anyURI", "xsd:pattern", STR("ab(c*)")),
                NOT(DR("xsd:anyURI", "xsd:minLength", INT("5"))), NOT(OO(AURI("ab"), AURI("abc"), AURI("abcc"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:147
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testComplement2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":147,"endLine":156,"sha256":"c9232012e558d9edfdd31c2db62969da69e8f42cd5c56bceb2ca399ece6f795b","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = anyURISubset("xsd:pattern", STR_C("ab(c*)"));
        const restriction = anyURIRestriction("xsd:minLength", INT_C("5"));
        const intersection = sequenceDatatypeRegistry.conjoinWithDRNegation(main, restriction);
        assertTrue(intersection.hasCardinalityAtLeast(3));
        assertFalse(intersection.hasCardinalityAtLeast(4));
        const values = new Set<Constant>();
        intersection.enumerateDataValues(values);
        assertSequenceContainsAll(values, sourceURI.create("ab"), sourceURI.create("abc"), sourceURI.create("abcc"));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:158
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testComplement3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":158,"endLine":164,"sha256":"2e1278927003f658e29b6495ab2680cc06f3ce8786756572aad7ffb59ca6a85f","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = anyURISubset();
        const restriction = anyURIRestriction("xsd:minLength", INT_C("5"));
        const intersection = sequenceDatatypeRegistry.conjoinWithDRNegation(main, restriction);
        assertFalse(intersection.containsDataValue(sourceURI.create("abcde")));
        assertTrue(intersection.containsDataValue(sourceURI.create("abcd")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java:166
sourceTest({"id":"org.semanticweb.HermiT.reasoner.AnyURITest#testComplement4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/AnyURITest.java","startLine":166,"endLine":172,"sha256":"961e479a3d51c5a9a0c7c5b9c2a7ddd73a8358588155c4e876399a93d181d6b6","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = anyURISubset("xsd:pattern", STR_C("a+"));
        const restriction = anyURIRestriction("xsd:minLength", INT_C("5"));
        const intersection = sequenceDatatypeRegistry.conjoinWithDRNegation(main, restriction);
        assertFalse(intersection.containsDataValue(sourceURI.create("aaaaa")));
        assertTrue(intersection.containsDataValue(sourceURI.create("aaaa")));

});
