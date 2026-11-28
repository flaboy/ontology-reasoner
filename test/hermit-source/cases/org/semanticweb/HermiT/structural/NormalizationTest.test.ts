// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, assertNormalization, NS, getNormalizedAxiomsString, sourceSetEquals, sourceTreeJoin, sourceHashJoin, assertEquals} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:19
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesHasValue1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":19,"endLine":24,"sha256":"8016fbb7c9f4462ea4abbcfab7b1f434b284dbd75498458fc6a3a8aea3dee0f2","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:Eighteen)) Declaration(DataProperty(:hasAge)) SubClassOf(:Eighteen DataHasValue(:hasAge \"18\"^^xsd:integer))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "Eighteen>) DataSomeValuesFrom(<" + NS
                        + "hasAge> DataOneOf(\"18\"^^xsd:integer))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:26
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesHasValue2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":26,"endLine":31,"sha256":"3ff8d9476302c266ae6558372a73bcf484cd87acec7ebdd3c4c64315e2bd697c","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:Eighteen)) Declaration(DataProperty(:hasAge)) SubClassOf(DataHasValue(:hasAge \"18\"^^xsd:integer) :Eighteen)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "Eighteen> DataAllValuesFrom(<" + NS
                        + "hasAge> DataComplementOf(DataOneOf(\"18\"^^xsd:integer)))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:33
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesAll1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":33,"endLine":38,"sha256":"d094103b034f92c94803dd2e944957eb4d612eeda470f8cec05b3535cbc3b978","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataAllValuesFrom(:dp xsd:integer))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataAllValuesFrom(<" + NS
                        + "dp> xsd:integer)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:40
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesAll2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":40,"endLine":45,"sha256":"836ad700c934312f49d36d79559d41dc2ba26ed383f0012abf933fcb36d6896d","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataAllValuesFrom(:dp xsd:integer) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataSomeValuesFrom(<" + NS
                        + "dp> DataComplementOf(xsd:integer))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:47
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesSome1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":47,"endLine":52,"sha256":"d298aa87775fafc268aae37cbedb0dfb60bf2ad37c63d9794786880ebb265072","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataSomeValuesFrom(:dp xsd:string) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataAllValuesFrom(<" + NS
                        + "dp> DataComplementOf(xsd:string))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:54
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesSome2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":54,"endLine":59,"sha256":"415d5ff97c443bc9ecf81debe5a8c065a37ec88c3b4911d0747d4fee6a47f01c","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataSomeValuesFrom(:dp xsd:string))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataSomeValuesFrom(<" + NS
                        + "dp> xsd:string)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:61
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesDataOneOf1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":61,"endLine":66,"sha256":"178805e0dceb22db441623efff8b474feaa073aa1919fee8239fdf62aade5f14","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataAllValuesFrom(:dp DataOneOf(\"Peter\"^^xsd:string \"19\"^^xsd:integer)))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataAllValuesFrom(<" + NS
                        + "dp> DataOneOf(\"19\"^^xsd:integer \"Peter\"^^xsd:string))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:68
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesDataOneOf2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":68,"endLine":73,"sha256":"00aea1f8cc000074e5065da4067d7e5ac0322755e4246058888bedab2b80b92c","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataAllValuesFrom(:dp DataOneOf(\"18\"^^xsd:integer \"19\"^^xsd:integer)) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataSomeValuesFrom(<" + NS
                        + "dp> DataComplementOf(DataOneOf(\"18\"^^xsd:integer \"19\"^^xsd:integer)))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:75
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesDataComplementOf1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":75,"endLine":80,"sha256":"e8cdfeb7a4b6754f0b5315784e646b50546c285a13977912f6e09270d35d6458","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "SubClassOf(:A DataAllValuesFrom(:dp DataComplementOf(DataComplementOf(DataOneOf(\"18\"^^xsd:integer \"19\"^^xsd:integer)))))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataAllValuesFrom(<" + NS
                        + "dp> DataOneOf(\"18\"^^xsd:integer \"19\"^^xsd:integer))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:82
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMax1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":82,"endLine":87,"sha256":"dc63ed7c655f5eab8d185905427af06c9281f9cf9f3eebd843d2ab5d72a6447d","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataMaxCardinality(1 :dp xsd:string))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataMaxCardinality(1 <" + NS
                        + "dp> xsd:string)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:89
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMax2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":89,"endLine":93,"sha256":"b912e54b0795b9802d22825a02e1e48e7296b98a316189476beb2e0c8d4e213d","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataMaxCardinality(1 :dp xsd:string) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataMinCardinality(2 <" + NS + "dp> xsd:string)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:95
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMax3()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":95,"endLine":100,"sha256":"eb45436ca36e7f7706517a5e096dc4da5eb5bfc566a436413294db886cdaae10","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataMaxCardinality(5 :dp xsd:integer))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataMaxCardinality(5 <" + NS
                        + "dp> xsd:integer)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:102
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMax4()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":102,"endLine":106,"sha256":"f4454ff982bbd28ac9dc1be5e46194b1b429f0847b6d584edbbe83ed1d87c978","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataMaxCardinality(5 :dp xsd:integer) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataMinCardinality(6 <" + NS + "dp> xsd:integer)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:108
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMin1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":108,"endLine":113,"sha256":"574cdba8ea6385c2da8e8112bada641c4604c68b4241578852794e35ac032094","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataMinCardinality(1 :dp xsd:string) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataAllValuesFrom(<" + NS
                        + "dp> DataComplementOf(xsd:string))))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:115
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMin2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":115,"endLine":119,"sha256":"c243a966722cb281ad9588d0e24c62d9c7a9707dda2b3092256954b294c2a63c","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataMinCardinality(3 :dp xsd:string) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataMaxCardinality(2 <" + NS + "dp> xsd:string)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:121
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMin3()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":121,"endLine":126,"sha256":"ee1e131d7030ee59bd5285b594e69b180caad56a8925e78bed79685b40fd4239","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataMinCardinality(1 :dp xsd:string))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataSomeValuesFrom(<" + NS
                        + "dp> xsd:string)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:128
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesMin4()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":128,"endLine":133,"sha256":"9b1f21f3de42566a9d2d821ed7bebad7430748b35800c637bcef99e48a612d9f","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataMinCardinality(5 :dp xsd:string))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataMinCardinality(5 <" + NS
                        + "dp> xsd:string)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:135
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesExact1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":135,"endLine":142,"sha256":"9df390f4934c3d847a57e38f52f33b64421d69b4428dcdca9126fad1613546ca","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataExactCardinality(1 :dp xsd:integer))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataMaxCardinality(1 <" + NS
                        + "dp> xsd:integer)))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataSomeValuesFrom(<" + NS
                        + "dp> xsd:integer)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:144
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesExact2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":144,"endLine":151,"sha256":"e19104014486fd4cce9a15b7fe652bf469941abd537b43ef2474fd6c3b28db60","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(:A DataExactCardinality(3 :dp xsd:integer))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataMinCardinality(3 <" + NS
                        + "dp> xsd:integer)))",
                "SubClassOf(owl:Thing ObjectUnionOf(ObjectComplementOf(<" + NS + "A>) DataMaxCardinality(3 <" + NS
                        + "dp> xsd:integer)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:153
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesExact3()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":153,"endLine":158,"sha256":"1a3f4f1057634fe43ddf1af37c13886dfde596e0b06c573ccaff068d55f58854","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataExactCardinality(1 :dp xsd:integer) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataAllValuesFrom(<" + NS
                        + "dp> DataComplementOf(xsd:integer)) DataMinCardinality(2 <" + NS + "dp> xsd:integer)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:160
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testDataPropertiesExact4()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":160,"endLine":165,"sha256":"0e0730439bf8e410ec3b8459623c2eee41ca61ed2a8878d27caf39efdc318ce8","assertions":1,"configuration":{}}, () => {
        assertNormalization(
                "Declaration(Class(:A)) Declaration(DataProperty(:dp)) SubClassOf(DataExactCardinality(3 :dp xsd:integer) :A)",
                "SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> DataMinCardinality(4 <" + NS
                        + "dp> xsd:integer) DataMaxCardinality(2 <" + NS + "dp> xsd:integer)))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:167
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testKeys1()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":167,"endLine":169,"sha256":"c278b0e54e0c102269b5706b7c32188b1f66bbd214c5e77dbaaf8cebbecf2d8e","assertions":1,"configuration":{}}, () => {
        assertNormalization("HasKey(:C (:r) (:dp))", "HasKey(<" + NS + "C> (<" + NS + "r>) (<" + NS + "dp>))");

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:171
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testKeys2()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":171,"endLine":189,"sha256":"0b9032d306de8e206f55d29cf5f742bdd5480ac703ea0af0228387ee2a4caab0","assertions":2,"configuration":{},"conditionalAssertions":true}, () => {
        const normalizedAxiomsStrings = getNormalizedAxiomsString(
                "HasKey(ObjectIntersectionOf(:A :B) (:r) (:dp))");
        const control1 = new Set<string>();
        control1.add("SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> ObjectComplementOf(<internal:def#a0>)))");
        control1.add("SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "B> ObjectComplementOf(<internal:def#a0>)))");
        control1.add("HasKey(<internal:def#a0> (<" + NS + "r> ) (<file:/c/test.owl#dp> ))");
        const control2 = new Set<string>();
        control2.add("SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "B> ObjectComplementOf(<internal:def#a0>)))");
        control2.add("SubClassOf(owl:Thing ObjectUnionOf(<" + NS + "A> ObjectComplementOf(<internal:def#a0>)))");
        control2.add("HasKey(<internal:def#a0> (<" + NS + "r>) (<file:/c/test.owl#dp>))");
        if (!sourceSetEquals(normalizedAxiomsStrings, control1) && !sourceSetEquals(normalizedAxiomsStrings, control2))
            if(!sourceSetEquals(normalizedAxiomsStrings, control1)) {
                assertEquals( sourceTreeJoin(control1, "\n"),sourceTreeJoin(normalizedAxiomsStrings, "\n"));
            }
        if(!sourceSetEquals(normalizedAxiomsStrings, control2)) {
            assertEquals(sourceHashJoin(control2, "\n"),sourceTreeJoin(normalizedAxiomsStrings, "\n"));
        }

});

// src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java:191
sourceTest({"id":"org.semanticweb.HermiT.structural.NormalizationTest#testTopObjectPropertyInSuperPosition()","file":"src/test/java/org/semanticweb/HermiT/structural/NormalizationTest.java","startLine":191,"endLine":193,"sha256":"06cd82342b15197f8a28c6e879fbd5ec745808ebade40e1554375d198899d81f","assertions":1,"configuration":{}}, () => {
        assertNormalization("SubObjectPropertyOf(:A owl:topObjectProperty)");

});
