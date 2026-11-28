// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, assertDRSatisfiable, DR, NOT, OO, INT, DEC, RAT, assertDRSatisfiableNEQ, S, assertDRSatisfiableUseCliqueOptimization} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:10
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testIntegerRange1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":10,"endLine":12,"sha256":"0e0b2cea9a7abaad910c1e53c286ff5fce9f1602a43268aca37bde7ee96014ac","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:int"), NOT(DR("xsd:integer")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:14
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testIntegerRange2_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":14,"endLine":16,"sha256":"9f80c88627efc9d5b2f81cb7f15319a1d3e33358f575caf5af1cd5c7f771d845","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, NOT(DR("xsd:int")), DR("xsd:integer"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:18
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testIntegerRange2_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":18,"endLine":20,"sha256":"731915a720d51d18a8b2cfcd21ba1019727870a29be4f00bf9bae716f6dabe2e","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, NOT(DR("xsd:int")), DR("xsd:integer"), OO(INT("0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:22
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testIntegerRange2_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":22,"endLine":24,"sha256":"2bc60201a13b265d10011471c3659acd0726940cfbf367378b83b90b911f6c49","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, NOT(DR("xsd:int")), DR("xsd:integer"), OO(INT("2147483647")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:26
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testIntegerRange2_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":26,"endLine":28,"sha256":"715aa17f1c1bec460b4810df58654f524c3723ad22ccd47e179433a6b297d42b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, NOT(DR("xsd:int")), DR("xsd:integer"), OO(INT("2147483648")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:30
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalNotInteger_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":30,"endLine":32,"sha256":"29de5b0f22eb3a1b7ecab28222356e03280953d400a7a8797bcd96a1db7b6bcc","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:decimal"), NOT(DR("xsd:integer")), OO(INT("2147483648")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:34
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalNotInteger_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":34,"endLine":36,"sha256":"992882badc44ccd8c4b67c052ae56d4cfdb640bc89891d560cdb4c906b8531ef","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:decimal"), NOT(DR("xsd:integer")), OO(DEC("2147483648.0")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:38
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalNotInteger_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":38,"endLine":40,"sha256":"fe0054268c028a6216839128ce0996441b63e2fcb6b59404a13f792b7a0ef239","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:decimal"), NOT(DR("xsd:integer")), OO(DEC("2147483648.1")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:42
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testRealNotDecimal()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":42,"endLine":44,"sha256":"0ec1cebd2bebfbae89187a36703a8ec0feda16d133485b282b2a9c52af243e2f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("owl:real"), NOT(DR("xsd:decimal")), OO(RAT("1", "3")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:46
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testRealNotDecimal_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":46,"endLine":48,"sha256":"a06b09a077bd3d19b1f9b197d6164e6265546f9a37b99b774298ecbb7db6a78f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("owl:real"), NOT(DR("xsd:decimal")), OO(RAT("5", "2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:50
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMinInclusiveInt()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":50,"endLine":52,"sha256":"5ec69a7929eec1922a6b1c0329626b5b706e3aff1a44a358bc0ffa928f139b30","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:integer", "xsd:minInclusive", DEC("2.2")), OO(INT("2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:54
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMinInclusiveInt_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":54,"endLine":56,"sha256":"ccd2acea6d2a2215ba0297c25772291d00aa2df50a61c51dfd504b434cddfa7a","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:integer", "xsd:minInclusive", DEC("2.2")), OO(INT("3")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:58
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMinExclusiveDec()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":58,"endLine":60,"sha256":"4e2e0e35ff7d7cdaa1d5e8fc9f01b8c9da59cfc4a5775a97cc98737c98951793","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:decimal", "xsd:minExclusive", DEC("2.2")), OO(DEC("2.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:62
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMaxInclusiveInt()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":62,"endLine":64,"sha256":"8bb56493adc3f2be7f3839c1689b4034b96ed4563c008b592084bfe8b0cba263","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:integer", "xsd:maxInclusive", DEC("2.2")), OO(INT("3")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:66
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMaxInclusiveInt_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":66,"endLine":68,"sha256":"a7d3cc6eb8e8adb0c4116e74ea831fd85692eab48ac3ea04912b6dda1d20dbca","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:integer", "xsd:maxInclusive", DEC("2.2")), OO(INT("2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:70
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMaxExclusiveDec()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":70,"endLine":72,"sha256":"ded3b861c764d961777cdaaf80606002fd1044d7cae3308b282958c53df452b5","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:decimal", "xsd:maxExclusive", DEC("2.2")), OO(DEC("2.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:74
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumInt_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":74,"endLine":77,"sha256":"3f9673c3ecf2cf74d36cfee1ca4c2cb2e97e2d5b4d99523ba334c3871803f345","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2")),
                NOT(OO(INT("3"), INT("4"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:79
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumInt_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":79,"endLine":82,"sha256":"991a1e4559dc75563482df28a6b149c302a8f74e56bf39ebc47f37bc1de401ed","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2")),
                NOT(OO(INT("3"), INT("4"), INT("5"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:84
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumInt_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":84,"endLine":87,"sha256":"02443e70ef65d4773b7089a7a434869b221564603058a8702a2701431d2910d9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:integer", "xsd:minInclusive", DEC("2.2")),
                NOT(OO(INT("3"), INT("4"), INT("5"), INT("6"), INT("7"), INT("8"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:89
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumInt_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":89,"endLine":92,"sha256":"54831bab3f37c47b91c36979c06871216ff03fd93627445ad7814bee204f877d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", INT("10000")),
                NOT(OO(INT("3"), INT("4"), INT("5"), INT("6"), INT("7"), INT("8"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:94
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumInt_5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":94,"endLine":99,"sha256":"0ea8213473f5a56ecd1757e1f23511c4453ee8018434a6daf7d110953b984dea","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true,
                DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive",
                        INT("1000000000000000000000000000000000000000")),
                NOT(OO(INT("3"), INT("4"), INT("5"), INT("6"), INT("7"), INT("8"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:101
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumIntNEQ_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":101,"endLine":104,"sha256":"acd34d11e78a35bea7255db2119e5962f6ec546ab5704f050e12888830bec3d3","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(true, S(INT("3"), INT("4")),
                DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:106
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumIntNEQ_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":106,"endLine":109,"sha256":"0b22dfa192c2ffff5391945e8bb7f4a11ab0bcf5b7bc32f99fa6efd39d4584e4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(false, S(INT("3"), INT("4"), INT("5")),
                DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:111
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumIntNEQ_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":111,"endLine":114,"sha256":"4821647ec8356f4addd313e5f6e3f18fe6b0898420ab0deb5f43a18942ecc0f9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(true, S(INT("3"), INT("4"), INT("5"), INT("6"), INT("7"), INT("8")),
                DR("xsd:integer", "xsd:minInclusive", DEC("2.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:116
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumIntNEQ_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":116,"endLine":119,"sha256":"306e8a6f77a1297d9ba6f985fe8b9d5f95f3c970cbc337f100cf364e35cec7c4","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(true, S(INT("3"), INT("4"), INT("5"), INT("6"), INT("7"), INT("8")),
                DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", INT("10000")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:121
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testEnumIntNEQ_5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":121,"endLine":124,"sha256":"c42d1b45c49cc72d5193115fced1b2e7f4c358fa251a3a0858f4ea4b7c5931da","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(true, S(INT("3"), INT("4"), INT("5"), INT("6"), INT("7"), INT("8")), DR("xsd:integer",
                "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", INT("1000000000000000000000000000000000000000")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:126
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMinMaxEqual_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":126,"endLine":128,"sha256":"d85f9bd1cc8a4b942ff051d257b4fd846b3e3cccf1157b91688f701c3132d990","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("2.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:130
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMinMaxEqual_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":130,"endLine":132,"sha256":"fcf2b9e84c7fe598598c22c409aca089f93a27946dd4baa511f4926ef0d41ef9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:decimal", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("2.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:134
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMinMaxEqual_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":134,"endLine":137,"sha256":"098e36a06d163eb23cdb98fc7c5c9a1400bd3e48a9ca973716a9daa88a6b99a8","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false,
                DR("xsd:decimal", "xsd:minInclusive", RAT("1", "3"), "xsd:maxInclusive", RAT("1", "3")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:139
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testMinMaxEqual_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":139,"endLine":141,"sha256":"e46d3c9f11f7fa206a280457571baec81dcc9c0bcef1ffe0fe874b935b4870e2","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:decimal", "xsd:minExclusive", DEC("2.2"), "xsd:maxInclusive", DEC("2.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:143
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testInvalidMinMax()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":143,"endLine":145,"sha256":"c24039c69ecaa1926f7a01a41bb366c4677a6c9e91c7a72d1706bb2f323146ee","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:integer", "xsd:minInclusive", DEC("5.2"), "xsd:maxInclusive", DEC("2.2")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:147
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalMinusInt_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":147,"endLine":150,"sha256":"80306bc7e6aeda6f54f52f47926ff86eac02dc0d8378131429c701ddd54bac8b","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:decimal", "xsd:minInclusive", DEC("1.2"), "xsd:maxInclusive", DEC("7.2")),
                NOT(DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2"))), OO(INT("4")));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:152
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalMinusInt_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":152,"endLine":155,"sha256":"83eb26745b814743a8ca5bbdd227ad46b624d6420bb07e64d06cdd50470d21af","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:decimal", "xsd:minInclusive", DEC("1.2"), "xsd:maxInclusive", DEC("7.2")),
                NOT(DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2"))), DR("xsd:int"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:157
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalMinusInt_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":157,"endLine":161,"sha256":"cec4055981386a9f083b0afe89ee83d7f541b5135bfeca066f083d9e15ff3f80","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(true, DR("xsd:decimal", "xsd:minInclusive", DEC("1.2"), "xsd:maxInclusive", DEC("7.2")),
                NOT(DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2"))), DR("xsd:int"),
                NOT(OO(DEC("6.0"), DEC("7.0"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:163
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalMinusInt_4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":163,"endLine":167,"sha256":"3319b2b9e9cf78ca677dee7932132ea330dc86be8b991794c107c1196e9f531c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiable(false, DR("xsd:decimal", "xsd:minInclusive", DEC("1.2"), "xsd:maxInclusive", DEC("7.2")),
                NOT(DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2"))), DR("xsd:int"),
                NOT(OO(INT("2"), DEC("6.0"), DEC("7.0"))));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:169
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalMinusIntNEQ_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":169,"endLine":173,"sha256":"ad87e58d303c55967443a4655cc93ec40fb7197fbd5a5d20664abcc2e230bb1f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(true, S(DEC("6.0"), DEC("7.0")),
                DR("xsd:decimal", "xsd:minInclusive", DEC("1.2"), "xsd:maxInclusive", DEC("7.2")),
                NOT(DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2"))), DR("xsd:int"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:175
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalMinusIntNEQ_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":175,"endLine":179,"sha256":"28d9662bbd197b16c5406b08cf2e7a4e82751929781ba152c3b2a7114fc5e2b5","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(true, S(DEC("6.0"), DEC("7.0")),
                DR("xsd:decimal", "xsd:minInclusive", DEC("1.2"), "xsd:maxInclusive", DEC("7.2")),
                NOT(DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2"))), DR("xsd:int"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:181
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testDecimalMinusIntNEQ_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":181,"endLine":185,"sha256":"6df36ed3f944d8070d380676b41bfc96d7fcbfbca2795d4233de7120d92cc424","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableNEQ(false, S(INT("2"), DEC("6.0"), DEC("7.0")),
                DR("xsd:decimal", "xsd:minInclusive", DEC("1.2"), "xsd:maxInclusive", DEC("7.2")),
                NOT(DR("xsd:integer", "xsd:minInclusive", DEC("2.2"), "xsd:maxInclusive", DEC("5.2"))), DR("xsd:int"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:187
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testLargeRange1_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":187,"endLine":189,"sha256":"9760c663ee325ab6a00b2aa94469b4de091a2dfdd9d1ac11b8b1e52121177fb1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableUseCliqueOptimization(true, 255, DR("xsd:byte"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:191
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testLargeRange1_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":191,"endLine":193,"sha256":"795618d868376fa8245222ce20468f9acbbc143b1f0f938e7b88b7184616898d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableUseCliqueOptimization(true, 256, DR("xsd:byte"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:195
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testLargeRange1_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":195,"endLine":197,"sha256":"2420bd4cac422de891c825c2f44d730f30cac6d468e5ea56d07639fc1ed9646f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableUseCliqueOptimization(false, 257, DR("xsd:byte"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:199
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testLargeRange2_1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":199,"endLine":201,"sha256":"5d774242a9859f43e9a9f5af69513cfa30cf9f7ce73de21cb43a77601549dbc9","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableUseCliqueOptimization(true, 127, DR("xsd:byte"), DR("xsd:nonNegativeInteger"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:203
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testLargeRange2_2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":203,"endLine":205,"sha256":"ea3024ef247c27564c73871b90775f098d110bad9ebbe7aa76ac0c8c18f3ba02","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableUseCliqueOptimization(true, 128, DR("xsd:byte"), DR("xsd:nonNegativeInteger"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:207
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testLargeRange2_3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":207,"endLine":209,"sha256":"5cbf5274d588cc686af13dc22a519496ab454d3c022403f8b9149cc456662b9f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableUseCliqueOptimization(false, 129, DR("xsd:byte"), DR("xsd:nonNegativeInteger"));
    
});

// src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java:211
sourceTest({"id":"org.semanticweb.HermiT.reasoner.NumericsTest#testClique()","file":"src/test/java/org/semanticweb/HermiT/reasoner/NumericsTest.java","startLine":211,"endLine":214,"sha256":"afc770ddc3c78c231aa9aa9009dca7b62fa5a5e88879fde71ee6c62008a2114c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        assertDRSatisfiableUseCliqueOptimization(true, 2,
                DR("xsd:integer", "xsd:minInclusive", INT("1"), "xsd:maxInclusive", INT("2")), NOT(OO(INT("3"))));
    
});
