// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, SourcePlainInterval, SourcePlainLiteralValue, type SourcePlainValue, plainDatatypeRegistry, plainSubset, plainRestriction, plainInterval, sourceSequenceFail, sourceIsJavaException, MalformedSequenceLiteralError, assertPlainContainsAll, assertPlainEquals, assertTrue, assertFalse, RDF_PLAIN_LITERAL, XSD_NS, INT_C, STR_C, assertDRSatisfiable, DR, INT, OO, STR, NOT} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:25
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testInvalidStringLiterals()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":25,"endLine":50,"sha256":"642e39b0cba537e1275f55cb892e80b7ed118fb9b46bd898ec6fa139cb7e8b54","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertPlainEquals("blah", plainDatatypeRegistry.parseLiteral("blah@", RDF_PLAIN_LITERAL));
        assertPlainEquals(new SourcePlainLiteralValue("blah", "en"),
                plainDatatypeRegistry.parseLiteral("blah@en", RDF_PLAIN_LITERAL));
        assertPlainEquals("blah blah", plainDatatypeRegistry.parseLiteral("blah blah", XSD_NS + "token"));
        try {
            plainDatatypeRegistry.parseLiteral("abc@123", RDF_PLAIN_LITERAL);
            sourceSequenceFail();
        } catch (expected) { if (!(expected instanceof MalformedSequenceLiteralError)) throw expected;
        }
        try {
            plainDatatypeRegistry.parseLiteral("\u0002blah@en", RDF_PLAIN_LITERAL);
            sourceSequenceFail();
        } catch (expected) { if (!(expected instanceof MalformedSequenceLiteralError)) throw expected;
        }
        try {
            plainDatatypeRegistry.parseLiteral(" blah@en", XSD_NS + "token");
            sourceSequenceFail();
        } catch (expected) { if (!(expected instanceof MalformedSequenceLiteralError)) throw expected;
        }
        try {
            plainDatatypeRegistry.parseLiteral("blah  blah@en", XSD_NS + "token");
            sourceSequenceFail();
        } catch (expected) { if (!(expected instanceof MalformedSequenceLiteralError)) throw expected;
        }

});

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

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:97
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testExplicitSize()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":97,"endLine":102,"sha256":"55fec109ac74d9262d84f4ac669ed708ee5fe9d8bbecba1fe8d386c576d32878","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const imax2 = plainInterval(0, 1);
        assertPlainEquals(10000000, imax2.subtractSizeFrom(10000000 + 1 + SourcePlainInterval.CHARACTER_COUNT));
        const imin1max2 = plainInterval(1, 1);
        assertPlainEquals(10000000, imin1max2.subtractSizeFrom(10000000 + SourcePlainInterval.CHARACTER_COUNT));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:104
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testEnumerate()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":104,"endLine":111,"sha256":"ec451e3bd7c7011cdb600848804b20c740a68cefc3b4b32d55177fa24b230760","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const imax1 = plainInterval(0, 0);
        const values = new Array<SourcePlainValue>();
        imax1.enumerateValues(values);
        const control = new Array<SourcePlainValue>();
        control.push("");
        assertPlainContainsAll(values, control);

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

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:154
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternAndLength2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":154,"endLine":164,"sha256":"313efcfdd70429151b48b8c500512491587760f38dc6a90fca953f147334aaff","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const subset = plainSubset("xsd:string", "xsd:pattern", STR_C("ab(c+)"), "xsd:minLength", INT_C("5"));
        assertTrue(subset.hasCardinalityAtLeast(5000));
        try {
            subset.enumerateDataValues(new Array<SourcePlainValue>());
            sourceSequenceFail();
        } catch (expected) { if (!sourceIsJavaException(expected)) throw expected;
        }
        assertFalse(subset.containsDataValue("ab"));
        assertTrue(subset.containsDataValue("abccccccccccc"));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:166
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testPatternAndLength3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":166,"endLine":174,"sha256":"00242f8eeb7238e1c8418fb5c12c743fa3f5b3b418a43f7f8f9b91a9ee635963","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const subset = plainSubset("xsd:string", "xsd:pattern", STR_C("ab(c+)"), "xsd:minLength", INT_C("5"),
                "xsd:maxLength", INT_C("10"));
        assertTrue(subset.hasCardinalityAtLeast(6));
        assertFalse(subset.hasCardinalityAtLeast(7));
        const values = new Set<SourcePlainValue>();
        subset.enumerateDataValues(values);
        assertPlainContainsAll(values, "abccc", "abcccc", "abccccc", "abcccccc", "abccccccc", "abcccccccc");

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

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:191
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testComplement2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":191,"endLine":200,"sha256":"0cfb3a04f9ab1fc1f1eb5c347c6974c403570a051ea0683174ec42dc722f7ae7","assertions":3,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = plainSubset("xsd:string", "xsd:pattern", STR_C("ab(c*)"));
        const restriction = plainRestriction("xsd:string", "xsd:minLength", INT_C("5"));
        const intersection = plainDatatypeRegistry.conjoinWithDRNegation(main, restriction);
        assertTrue(intersection.hasCardinalityAtLeast(3));
        assertFalse(intersection.hasCardinalityAtLeast(4));
        const values = new Set<SourcePlainValue>();
        intersection.enumerateDataValues(values);
        assertPlainContainsAll(values, "ab", "abc", "abcc");

});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:202
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testComplement3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":202,"endLine":210,"sha256":"ba59578042f349c9e9b070bc7fcb52c0e5f5401040902919c933690d6a8e6d66","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = plainSubset("rdf:PlainLiteral");
        const restriction = plainRestriction("xsd:string", "xsd:minLength", INT_C("5"));
        const intersection = plainDatatypeRegistry.conjoinWithDRNegation(main, restriction);
        assertFalse(intersection.containsDataValue("abcde"));
        assertTrue(intersection.containsDataValue("abcd"));
        assertTrue(intersection.containsDataValue(new SourcePlainLiteralValue("abcdefgh", "en")));
        assertFalse(intersection.containsDataValue(new SourcePlainLiteralValue("abcdefgh", "123")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:212
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testComplement4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":212,"endLine":220,"sha256":"bf89d308251635a5dc6a972495bdc2ce5e922eb986b5a8e4de72efcbd026ffee","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = plainSubset("rdf:PlainLiteral", "xsd:pattern", STR_C("a+"));
        const restriction = plainRestriction("xsd:string", "xsd:minLength", INT_C("5"));
        const intersection = plainDatatypeRegistry.conjoinWithDRNegation(main, restriction);
        assertFalse(intersection.containsDataValue("aaaaa"));
        assertTrue(intersection.containsDataValue("aaaa"));
        assertTrue(intersection.containsDataValue(new SourcePlainLiteralValue("aaaaaaaa", "en")));
        assertFalse(intersection.containsDataValue(new SourcePlainLiteralValue("aaaaaaaa", "123")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:222
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testLangRange1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":222,"endLine":229,"sha256":"4a7bf5267852ba8232ad9345a632634ee5a02047faa02c98735306f9c41f2837","assertions":5,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = plainSubset("rdf:PlainLiteral", "rdf:langRange", STR_C("en"));
        assertFalse(main.containsDataValue("abc"));
        assertFalse(main.containsDataValue(new SourcePlainLiteralValue("abc", "de")));
        assertTrue(main.containsDataValue(new SourcePlainLiteralValue("abc", "en")));
        assertFalse(main.containsDataValue(new SourcePlainLiteralValue("abc", "enn")));
        assertTrue(main.containsDataValue(new SourcePlainLiteralValue("abc", "en-us")));

});

// src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java:231
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RDFPlainLiteralTest#testLangRange2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RDFPlainLiteralTest.java","startLine":231,"endLine":238,"sha256":"cb617c07a42395805afc06d85e2ee5723f37a88d49cc07104ee883cc0e734f07","assertions":5,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        const main = plainSubset("rdf:PlainLiteral", "rdf:langRange", STR_C("*"));
        assertFalse(main.containsDataValue("abc"));
        assertTrue(main.containsDataValue(new SourcePlainLiteralValue("abc", "de")));
        assertTrue(main.containsDataValue(new SourcePlainLiteralValue("abc", "en")));
        assertTrue(main.containsDataValue(new SourcePlainLiteralValue("abc", "enn")));
        assertTrue(main.containsDataValue(new SourcePlainLiteralValue("abc", "en-us")));

});
