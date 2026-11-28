// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, assertDRSatisfiable, DR, OO, HEXB, INT, NOT, Constant, binaryInterval, BinaryDataType, assertEquals, addAllBinaryOfLength, assertBinaryContainsAll, binarySourceRegistry, assertBinaryData} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:19
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testParsing_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":19,"endLine":21,"sha256":"51665ae01d620f84b74b09a2ceff3873366152fea22ff515fc65e1da1efbdd3b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:hexBinary"), OO(HEXB("0AFF")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:23
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testParsing_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":23,"endLine":25,"sha256":"8915fe8987fc55e2cb03734715f6cd00647d61f8ed4edcb85706b5cbdee2ac3e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:base64Binary"), OO(HEXB("0AFF")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:27
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testLength_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":27,"endLine":29,"sha256":"bea513ed47e9fbf3a0b6a6aa00143328ab82228d2723b7bb785b292bb81153b0","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:hexBinary", "xsd:length", INT("2")), OO(HEXB("0AFF")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:31
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testLength_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":31,"endLine":33,"sha256":"89605415b2277543717d0636e0f3f34d9549cc982135b123b6adf58fb91400cc","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:hexBinary", "xsd:length", INT("3")), OO(HEXB("0AFF")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:35
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testLength_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":35,"endLine":38,"sha256":"932275c2b52292b7e46fab67eb451635cb03e53285d9d65d8bdaa62f5d70fb31","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:hexBinary", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:hexBinary", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(HEXB("0AFF")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:40
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testLength_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":40,"endLine":44,"sha256":"1cef8f940eb225f8ce95ddde45c11e5ba7bda2a0e31e22775d6659e2416c9a99","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:hexBinary", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:hexBinary", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))),
                OO(HEXB("0AFF0AFF0AFF")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:46
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testLength_5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":46,"endLine":49,"sha256":"6f031a34f7659db092ed8a49b50b93a7a58fec72101a74b99d2e0702f6a91694","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:hexBinary", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:hexBinary", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(HEXB("0AFF0AFF0A")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:51
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testSize_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":51,"endLine":53,"sha256":"9964fac5127b63137fa03d6e67704f5aea93dece0a992f2544db6c501abc7eb4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:hexBinary", "xsd:length", INT("0")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:55
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testSize_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":55,"endLine":57,"sha256":"84b1b9ac244180b1953c088a658725cfa83442e86785cb07e6ee089aa973b39b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 2, DR("xsd:hexBinary", "xsd:length", INT("0")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:59
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testSize_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":59,"endLine":61,"sha256":"72827c7d4b41e0e67b25e2aad341b94fbd6eb24a7458291e784702bada0de257","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:hexBinary", "xsd:length", INT("0")), NOT(OO(HEXB(""))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:63
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testIntersection_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":63,"endLine":66,"sha256":"a0de1cfc304a0d42fa2b80d1aef5d01b13fcb16ea7a61d74e08e69c0c60e0ec1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:hexBinary", "xsd:minLength", INT("0")),
                NOT(DR("xsd:hexBinary", "xsd:minLength", INT("1"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:68
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testIntersection_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":68,"endLine":71,"sha256":"13bddd73b5bf559acea272e077dafe56bdd18b6c443a23c3ba9bfc8bb32c66cb","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 2, DR("xsd:hexBinary", "xsd:minLength", INT("0")),
                NOT(DR("xsd:hexBinary", "xsd:minLength", INT("1"))));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:73
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testExplicitSize()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":73,"endLine":79,"sha256":"57f7b36c1160780b968841df9a9ad28e22c452e594fac67e8ee5e6d4fc3a71c9","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const imax2 = binaryInterval(BinaryDataType.HEX_BINARY, 0, 2);
        assertEquals(10000000, imax2.subtractSizeFrom(10000000 + 1 + 256 + 256 * 256));

        const imin1max2 = binaryInterval(BinaryDataType.HEX_BINARY, 1, 2);
        assertEquals(10000000, imin1max2.subtractSizeFrom(10000000 + 256 + 256 * 256));

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:81
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testEnumerate1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":81,"endLine":89,"sha256":"f318503076c8e3e4a3ba4e591ff2c45664135f0528b0c1c7a0bec4c03648d285","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const imax1 = binaryInterval(BinaryDataType.HEX_BINARY, 0, 1);
        const values = new Array<Constant>();
        imax1.enumerateValues(values);
        const control = new Array<Constant>();
        addAllBinaryOfLength(control, BinaryDataType.HEX_BINARY, new Uint8Array(0), 0);
        addAllBinaryOfLength(control, BinaryDataType.HEX_BINARY, new Uint8Array(1), 0);
        assertBinaryContainsAll(values, control);

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:91
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testEnumerate2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":91,"endLine":98,"sha256":"ee29ead6a6adcc012c0364515eff4f4d143723d98886badb3b3079971343333c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const iexact1 = binaryInterval(BinaryDataType.HEX_BINARY, 1, 1);
        const values = new Array<Constant>();
        iexact1.enumerateValues(values);
        const control = new Array<Constant>();
        addAllBinaryOfLength(control, BinaryDataType.HEX_BINARY, new Uint8Array(1), 0);
        assertBinaryContainsAll(values, control);

});

// src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java:116
sourceTest({"id":"org.semanticweb.HermiT.reasoner.BinaryDataTest#testBase64Parsing()","file":"src/test/java/org/semanticweb/HermiT/reasoner/BinaryDataTest.java","startLine":116,"endLine":121,"sha256":"3b3cf074af3c2a3f6d53ff8fdd7db61813c34c8657cf2002a6d517e74393880d","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const data1 = binarySourceRegistry.parseBase64Binary("ZXdyZA==");
        assertBinaryData(data1, "ewrd");
        const data2 = binarySourceRegistry.parseBase64Binary(" Z  X d y Z A ==  ");
        assertBinaryData(data2, "ewrd");

});
