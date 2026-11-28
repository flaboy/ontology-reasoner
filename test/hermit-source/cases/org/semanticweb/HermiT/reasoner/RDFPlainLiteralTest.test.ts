// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, assertDRSatisfiable, DR, INT, OO, STR, NOT} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:52
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testLength_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":52,"endLine":54,"sha256":"a6dd87f870bacec486e0477b02ce808f5ee78598a4414363d50e54da05478839","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:length", INT("2")), OO(STR("ab")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:56
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testLength_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":56,"endLine":58,"sha256":"daa68036e4bd47b4b90069eba413b17b49d0970e2d149648b4af47d22b07d34a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:string", "xsd:length", INT("3")), OO(STR("ab")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:60
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testLength_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":60,"endLine":63,"sha256":"25565dec90c4705a98c6ba212de9d462a217480f7ee5500612816a250f53dd08","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:string", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(STR("ab")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:65
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testLength_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":65,"endLine":68,"sha256":"6f3d31b48e8114d9c80917ab26bf89b7cf133a8330b99827fa611b93e26f0586","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:string", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(STR("abcdef")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:70
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testLength_5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":70,"endLine":73,"sha256":"4c02299a63a36706b007ba466bf5dd51b633f7bf0e112fed9e0ff6e200bf5991","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:string", "xsd:minLength", INT("2"), "xsd:maxLength", INT("6")),
                NOT(DR("xsd:string", "xsd:minLength", INT("3"), "xsd:maxLength", INT("5"))), OO(STR("abcde")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:75
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testSize_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":75,"endLine":77,"sha256":"3fa56df4fa6e3831e46f80389c088597e769ab47ffa8baffc820ae7a74197ea2","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:length", INT("0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:79
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testSize_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":79,"endLine":81,"sha256":"7db0d01075d94be5776a1eb7e0d20b3bfe1a387ab1bb1f069fbe5c98f52f3986","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 2, DR("xsd:string", "xsd:length", INT("0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:83
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testSize_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":83,"endLine":85,"sha256":"a7ff42f7ffc1a0120806d9ce80efbc1030da5169ecd68132357b2bc2890bdf88","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:string", "xsd:length", INT("0")), NOT(OO(STR(""))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:87
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testIntersection_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":87,"endLine":90,"sha256":"65e762ce09f243e83051c436040bef5550603d665b28aa1c3eb6db45b92b137c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:minLength", INT("0")),
                NOT(DR("xsd:string", "xsd:minLength", INT("1"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:92
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testIntersection_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":92,"endLine":95,"sha256":"018a8165d8df62e0a2918301209a7e2bfcdf1563a0b81f994e8c265d55b3e5a0","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 2, DR("xsd:string", "xsd:minLength", INT("0")),
                NOT(DR("xsd:string", "xsd:minLength", INT("1"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:118
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPattern1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":118,"endLine":120,"sha256":"078af89b2bc89305d8b311fcb0755a6c704e7199a38c08d184a4141fc04cb8cc","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:pattern", STR("ab(c+)")), OO(STR("abc"), STR("abbb")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:122
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPattern1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":122,"endLine":124,"sha256":"3261deeea5ce2bc7faa629d0dc5585bcfd6f008022199c0f289d1a186ccb20f8","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 2, DR("xsd:string", "xsd:pattern", STR("ab(c+)")), OO(STR("abc"), STR("abbb")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:126
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPattern2_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":126,"endLine":128,"sha256":"fa0d4eab6bea15f98b0ea63c098943a0fb69a9647b1366f3ce01e7b2fe1f442b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 3, DR("xsd:string", "xsd:pattern", STR("ab(c|d|e)")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:130
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPattern2_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":130,"endLine":132,"sha256":"74832983642399834fc57cd853a65b5322fdbb9939b1ab9f79e4d6dbecfe3411","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 4, DR("xsd:string", "xsd:pattern", STR("ab(c|d|e)")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:134
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPattern3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":134,"endLine":137,"sha256":"9e21149978a76760922bbe08e986564fb90a79662608b7605853fec5b868f10c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:string", "xsd:pattern", STR("ab(c|d|e)")),
                NOT(OO(STR("abc"), STR("abd"), STR("abe"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:139
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternAndLength1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":139,"endLine":141,"sha256":"311a5f70a376b36c3e74c944c0be1a162d15a1a81c701b330647066796c3b318","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:pattern", STR("ab(c+)"), "xsd:length", INT("5")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:143
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternAndLength1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":143,"endLine":147,"sha256":"c34157a463cf94e9e64d3f8591b958c4caf54343f068966e92e34577ed109f77","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false,
                DR("xsd:string", "xsd:pattern", STR("ab(c+)"), "xsd:minLength", INT("4"), "xsd:maxLength", INT("5")),
                NOT(OO(STR("abcc"), STR("abccc"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:149
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternAndLength1_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":149,"endLine":152,"sha256":"64c19c1cd54e0eb3a698ee70de6f40bc1730de1f8e94cb5c190fd761c669a332","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:string", "xsd:pattern", STR("ab(c+)"), "xsd:minLength", INT("4")),
                NOT(OO(STR("abcc"), STR("abccc"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:176
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternComplement1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":176,"endLine":179,"sha256":"6c447023df3662d694173eaca1c5bcdc5cf789ecefbab5d527f704495ea1f7ee","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 3, DR("xsd:string", "xsd:pattern", STR("ab(c*)")),
                NOT(DR("xsd:string", "xsd:minLength", INT("5"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:181
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternComplement1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":181,"endLine":184,"sha256":"84b27262c00cc48050b96ef12565e1264845d42b86d7018516d3b11aea77e182","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 4, DR("xsd:string", "xsd:pattern", STR("ab(c*)")),
                NOT(DR("xsd:string", "xsd:minLength", INT("5"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:186
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternComplement1_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":186,"endLine":189,"sha256":"1ca78776f9ae3e0c0754abd362eca6137d0f6cee7942beb187046e3e501c8fcb","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:string", "xsd:pattern", STR("ab(c*)")),
                NOT(DR("xsd:string", "xsd:minLength", INT("5"))), NOT(OO(STR("ab"), STR("abc"), STR("abcc"))));
    
});
