// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, loadReasonerWithAxioms, assertABoxSatisfiable, assertDRSatisfiable, DR, NOT, FLT, OO, assertDRSatisfiableNEQ, S, DBL} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:10
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testINF()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":10,"endLine":16,"sha256":"6194868f6d6a2e30077bff8790cf60eab18b9656168e124c0d1b15a49a45593c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubClassOf(:A DataAllValuesFrom(:dp owl:real))"
                + "SubClassOf(:A DataSomeValuesFrom(:dp DataOneOf(\"-INF\"^^xsd:float \"-0\"^^xsd:integer)))"
                + "ClassAssertion(:A :a)" + "NegativeDataPropertyAssertion(:dp :a \"0\"^^xsd:unsignedInt)";
        loadReasonerWithAxioms(axioms);
        assertABoxSatisfiable(false);
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:18
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatRange()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":18,"endLine":20,"sha256":"192b01b8957034bd5c6fb1175b5ff695eb4b573fb3dffa707ab03cbc4a77e712","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:float"), NOT(DR("xsd:float")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:22
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatZeroRange_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":22,"endLine":25,"sha256":"d7bb07ba1d3c87724e8d0c41bbf6fab73b9a16b82605b72723ba7f4d7298885d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:float", "xsd:minInclusive", FLT("+0"), "xsd:maxInclusive", FLT("+0")),
                OO(FLT("-0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:27
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatZeroRange_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":27,"endLine":29,"sha256":"48890f145e96deef83528a4b3d5b4b163da0516166a14642d3724c60efa4c65e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 2, DR("xsd:float", "xsd:minInclusive", FLT("+0"), "xsd:maxInclusive", FLT("+0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:31
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatZeroRange_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":31,"endLine":33,"sha256":"f7fad447e05778143e6b0382b1a023939dbfb0e5fb27fb70b3bc6b812f57b4de","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 3, DR("xsd:float", "xsd:minInclusive", FLT("+0"), "xsd:maxInclusive", FLT("+0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:35
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatRangeEnum()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":35,"endLine":38,"sha256":"dc2d36c5c761170972f790c348e6f3350345c0ccdd390ac35fb911e0ba34d718","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(false, S(FLT("-0"), FLT("+0")),
                DR("xsd:float", "xsd:minInclusive", FLT("+0"), "xsd:maxInclusive", FLT("+0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:40
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatNaN_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":40,"endLine":42,"sha256":"278ffe26f3eff9c8ebc49928c3bc9531ba9956ee235c932dd42ab9cc3652d6a4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:float"), OO(FLT("NaN")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:44
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatNaN_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":44,"endLine":46,"sha256":"1775eae4d10074e5751e452a272e5684b93c07343f33743bd3fa1e26a68fab3a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:float", "xsd:minInclusive", FLT("2.0")), OO(FLT("NaN")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:48
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatNaN_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":48,"endLine":50,"sha256":"c2a7d33b83376b6ed85d0fef7f8d6bb3ba955ab57dab7352c01439f79f1fb9c3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, NOT(DR("xsd:float", "xsd:minInclusive", FLT("2.0"))), OO(FLT("NaN")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:52
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testNumberOfFloats_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":52,"endLine":54,"sha256":"db95cd28b99b30c66e31bc4b4bbd110d23aa2ae33e080ce860bfa5f93e296522","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 5, DR("xsd:float"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:56
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testNumberOfFloats_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":56,"endLine":59,"sha256":"0cea5ad29be9d3d4a82d427d15d50d10fca60b6f9a50b6845f687dc7d6c088d4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 5,
                DR("xsd:float", "xsd:minInclusive", FLT("1.0"), "xsd:maxInclusive", FLT("1.0000005")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:61
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testNumberOfFloats_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":61,"endLine":64,"sha256":"ec1b46cefa03a0a396601490a303ab12dbe6e0196b2ed1adf09d84fd01895230","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 6,
                DR("xsd:float", "xsd:minInclusive", FLT("1.0"), "xsd:maxInclusive", FLT("1.0000005")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:66
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testFloatAndDouble()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":66,"endLine":68,"sha256":"cc9cb5363b8c37a37fecfd33babce8d603744f1db516fa85acf050a671855e8d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:float"), DR("xsd:double"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:70
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleRange()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":70,"endLine":72,"sha256":"79b971161e0e5b0748ba7d8c40c7080390afaf2ca1d361f2fc0d2e4c4e01bf3c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:double"), NOT(DR("xsd:double")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:74
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleZeroRange_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":74,"endLine":77,"sha256":"d36b5726d52ca320ac1fa7c6d9bbf7a346949e218c1601987d3552d6c4c60824","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:double", "xsd:minInclusive", DBL("+0"), "xsd:maxInclusive", DBL("+0")),
                OO(DBL("-0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:79
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleZeroRange_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":79,"endLine":81,"sha256":"972b43f70dee162255a634f538ae92c19b5921441ab8a15d7f33e308650930a9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 2, DR("xsd:double", "xsd:minInclusive", DBL("+0"), "xsd:maxInclusive", DBL("+0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:83
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleZeroRange_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":83,"endLine":85,"sha256":"fa14a5d76dab7b71f27393e4d1ea1123ed62722181620617ee233f10bf67412d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 3, DR("xsd:double", "xsd:minInclusive", DBL("+0"), "xsd:maxInclusive", DBL("+0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:87
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleRangeEnum()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":87,"endLine":90,"sha256":"2b841f6a9485da805b84d5343cb9865f6eef2f319f05669d3f559756386bdc38","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(false, S(DBL("-0"), DBL("+0")),
                DR("xsd:double", "xsd:minInclusive", DBL("+0"), "xsd:maxInclusive", DBL("+0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:92
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleNaN_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":92,"endLine":94,"sha256":"a1956248baef13d682034c6e32174cfed58b1876c3e52dc95727c3c5adb908b7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:double"), OO(DBL("NaN")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:96
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleNaN_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":96,"endLine":98,"sha256":"ede839cfd1aef54ff2d3cb66d9bae4161f2357593617e82659c1fa95ad5f8637","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:double", "xsd:minInclusive", DBL("2.0")), OO(DBL("NaN")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:100
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testDoubleNaN_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":100,"endLine":102,"sha256":"181c9b237a05e11c51d0d1e4dcb9a5fcdcac73e8dc0a1e3c08dcc852fb3fbcc7","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, NOT(DR("xsd:double", "xsd:minInclusive", DBL("2.0"))), OO(DBL("NaN")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:104
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testNumberOfDoubles_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":104,"endLine":106,"sha256":"4b73a8e8125178080f78d8a6c6d0d32ba2b5f5c78737370603b17367a28bfb66","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 5, DR("xsd:double"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:108
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testNumberOfDoubles_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":108,"endLine":111,"sha256":"73f3193e9ce715d233807aab4cea2a0568c264df6ee31fff07cb57edafeb028b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, 5,
                DR("xsd:double", "xsd:minInclusive", DBL("1.0"), "xsd:maxInclusive", DBL("1.0000000000000009")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java:113
sourceTest({"id":"org.semanticweb.HermiT.reasoner.FloatDoubleTest#testNumberOfDoubles_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/FloatDoubleTest.java","startLine":113,"endLine":116,"sha256":"a8fe00ac48be7c3042fedcd39efb09f72af626766dcd0073727452f93b3870b5","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, 6,
                DR("xsd:double", "xsd:minInclusive", DBL("1.0"), "xsd:maxInclusive", DBL("1.0000000000000009")));
    
});
