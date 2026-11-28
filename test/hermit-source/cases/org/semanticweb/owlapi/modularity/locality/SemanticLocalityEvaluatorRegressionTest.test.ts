// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceLocalityFixture, LocalityOntologyManager, SemanticLocalityEvaluator, LocalityStateError, assertDoesNotThrow, assertEquals, assertLocalityThrows, type InputAxiom} from "../../../../../../support/harness.ts";

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:106
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#subClassOfMustNotReverseItsOperands()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":106,"endLine":116,"sha256":"ab7e48b6aeafb6264502154d15999a1c0969a5113d938d722cccc98c3e985ca0","assertions":4,"configuration":{}}, () => {
  const {df, a, b, checkBoth, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let aOrB = df.getOWLObjectUnionOf(a, b);
        // A subset-of (A union B) is valid; the converse is not.
        checkBoth(true, df.getOWLSubClassOfAxiom(a, aOrB), a, b);
        checkBoth(false, df.getOWLSubClassOfAxiom(aOrB, a), a, b);
        // For Sigma={A}, B is Bottom in one mode and Top in the other.
        check(LocalityClass.BOTTOM, false, df.getOWLSubClassOfAxiom(a, b), a);
        check(LocalityClass.TOP, true, df.getOWLSubClassOfAxiom(a, b), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:118
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#trivialDisjointnessAndEquivalenceRemainLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":118,"endLine":125,"sha256":"304588d0c745545e9f4d0b250e4f7e1f8c806e204dfc970c2f849bb2751133a6","assertions":3,"configuration":{}}, () => {
  const {checkBoth, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        checkBoth(true, df.getOWLDisjointClassesAxiom(a, df.getOWLNothing()), a);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                a, df.getOWLObjectComplementOf(df.getOWLObjectComplementOf(a))), a);
        checkBoth(false, df.getOWLDisjointClassesAxiom(a, b), a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:127
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesOutsideSignatureAreLocalInBothModes()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":127,"endLine":133,"sha256":"ebd9d6cac7ff4075dad8dc9606d1362c5e746846d3f6e6436608b46cfcc8e0a6","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Equivalence of two missing names becomes Nothing=Nothing or Thing=Thing.
        // This also checks that the implementation handles merged operands.
        checkBoth(true, df.getOWLEquivalentClassesAxiom(a, b));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:135
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesOutsideSignatureDifferBetweenModes()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":135,"endLine":141,"sha256":"772f3f60b7dd4e48830be506d064d6e8ca37c80301da6f2c11d4c6f542da4415","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Disjoint(Nothing, Nothing) is true; Disjoint(Thing, Thing) is false.
        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(a, b));
        check(LocalityClass.TOP, false, df.getOWLDisjointClassesAxiom(a, b));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:143
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#nonLogicalAxiomsAreLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":143,"endLine":147,"sha256":"ee19dc906ba6d47cbb66dd55d91e3ef3b4c481c04d8ab52a4bed29525b4d838e","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        checkBoth(true, df.getOWLDeclarationAxiom(a));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:151
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomPreservesOwlThing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":151,"endLine":157,"sha256":"0a1d7a5a633da4c4d4b98c25f676d5b153638ad75ef352bcbdb97312f61ed371","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Disjoint(Thing, A) is not universally true even if Thing is not in Sigma.
        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLThing(), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:159
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topPreservesOwlNothing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":159,"endLine":165,"sha256":"dc99e0b60e3f8972c17f19c3cfa5f2fedeef4ce0ed66027cef5aa74cfe0c808d","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Disjoint(Nothing, A) is always true even if Nothing is not in Sigma.
        check(LocalityClass.TOP, true,
                df.getOWLDisjointClassesAxiom(df.getOWLNothing(), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:169
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomPreservesObjectHasSelfWhenRoleIsInSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":169,"endLine":174,"sha256":"764bbbe8583a815b31d168963e2687a7e8cd2f0d6638d6261900a1c8e4689a3f","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLObjectHasSelf(r), a), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:176
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topPreservesObjectHasSelfWhenRoleIsInSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":176,"endLine":181,"sha256":"8b7fe3db362f6c01cdb1526fce10d5fbac8c1eaf45d9eb99c01341a7949b6096","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, false,
                df.getOWLEquivalentClassesAxiom(df.getOWLObjectHasSelf(r), df.getOWLThing()), r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:183
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomPreservesObjectHasValueWhenRoleIsInSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":183,"endLine":188,"sha256":"af481d3a7fdcdf5e9b2c8f5d7d65b2801dd985354e14253fb31b7c651d36d5f0","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, i, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLObjectHasValue(r, i), a), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:190
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topPreservesObjectHasValueWhenRoleIsInSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":190,"endLine":195,"sha256":"0f7dc86acb0a1665884227f1ea791305e516a11b43e8be3366eaced435163ab4","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, false,
                df.getOWLEquivalentClassesAxiom(df.getOWLObjectHasValue(r, i), df.getOWLThing()), r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:197
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomPreservesDataHasValueWhenPropertyIsInSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":197,"endLine":203,"sha256":"f277a431c1dbf56e40d3a2c3699934b10e62f02553a878ec5abe3fe9b9b590cd","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, p, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLDataHasValue(p, df.getOWLLiteral("x")), a), p, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:205
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topPreservesDataHasValueWhenPropertyIsInSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":205,"endLine":211,"sha256":"654bab82de8124aded7e1d2d795b68b9457067c0ea0281f1654902b5495ad719","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, false,
                df.getOWLEquivalentClassesAxiom(
                        df.getOWLDataHasValue(p, df.getOWLLiteral("x")), df.getOWLThing()), p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:215
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomDoesNotReplaceNominalsWithNothing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":215,"endLine":220,"sha256":"a0c37be7abf6f034222a2b1542bdfcb402a8d02f44758c78cf8e13b721cb3c8a","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, i, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLObjectOneOf(i), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:222
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topDoesNotReplaceNominalsWithThing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":222,"endLine":227,"sha256":"957c1e1acb56f3b42081107a8b24246b803fe6a2db446702f86e4b097a38fdd9","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, false,
                df.getOWLEquivalentClassesAxiom(df.getOWLObjectOneOf(i), df.getOWLThing()));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:231
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomHandlesZeroObjectCardinalities()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":231,"endLine":238,"sha256":"3e408dcc36aadc80f774e3d560fb14caeb34a629c12628105f56ea7a55d679b1","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLObjectMinCardinality(0, r), a), a);
        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLObjectExactCardinality(0, r), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:240
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomHandlesZeroDataCardinalities()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":240,"endLine":247,"sha256":"3696cd203ea3a92e3f2bcaef339c31828f1270de135d1c9823afcc4c8a6a85a0","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, p, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLDataMinCardinality(0, p), a), a);
        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(df.getOWLDataExactCardinality(0, p), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:251
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomReplacesFillersInsideObjectCardinalities()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":251,"endLine":257,"sha256":"8a203611f672a3d5812c7b1b4202aa01805af7a81fff76e1dd8237113784bd37","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, b, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // r in Sigma, B not in Sigma: (>= 1 r.B) becomes (>= 1 r.Nothing) = Nothing.
        check(LocalityClass.BOTTOM, true,
                df.getOWLDisjointClassesAxiom(df.getOWLObjectMinCardinality(1, r, b), a), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:259
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topReplacesFillersInsideObjectCardinalities()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":259,"endLine":267,"sha256":"4837f757ee365c774348831f0dfd5d0cc615a3eb584460a720d9d10e1c0ba3cf","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // r in Sigma, B not in Sigma: (>= 1 r.B) becomes (>= 1 r.Thing).
        check(LocalityClass.TOP, true,
                df.getOWLEquivalentClassesAxiom(
                        df.getOWLObjectMinCardinality(1, r, b),
                        df.getOWLObjectMinCardinality(1, r, df.getOWLThing())), r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:269
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomReplacesFillersInsideMaxAndExactCardinalities()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":269,"endLine":281,"sha256":"f6ffbeb4382d9641cb883b2aab4c27b5e3aba38fe9603374a69f6fe92454ce6e","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // For B outside Sigma, both restrictions with B become restrictions with Nothing.
        check(LocalityClass.BOTTOM, true,
                df.getOWLEquivalentClassesAxiom(
                        df.getOWLObjectMaxCardinality(0, r, b),
                        df.getOWLObjectMaxCardinality(0, r, df.getOWLNothing())), r);
        check(LocalityClass.BOTTOM, true,
                df.getOWLEquivalentClassesAxiom(
                        df.getOWLObjectExactCardinality(1, r, b),
                        df.getOWLObjectExactCardinality(1, r, df.getOWLNothing())), r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:285
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topReplacesFillersInsideMaxAndExactCardinalities()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":285,"endLine":297,"sha256":"9362e3a14e466a2326b40344880c895e48aeccb51ebbd6564cd6bd793a5eb66e","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // For B outside Sigma, both restrictions with B become restrictions with Thing.
        check(LocalityClass.TOP, true,
                df.getOWLEquivalentClassesAxiom(
                        df.getOWLObjectMaxCardinality(0, r, b),
                        df.getOWLObjectMaxCardinality(0, r, df.getOWLThing())), r);
        check(LocalityClass.TOP, true,
                df.getOWLEquivalentClassesAxiom(
                        df.getOWLObjectExactCardinality(1, r, b),
                        df.getOWLObjectExactCardinality(1, r, df.getOWLThing())), r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:307
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topAllValuesFromWithThingFillerIsThing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":307,"endLine":314,"sha256":"496a65277ff4028ccff798ef97c62a054220c9ac9dead0f6e2cabc77d253419f","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // With r outside Sigma, all(U, Thing) = Thing, not Nothing.
        check(LocalityClass.TOP, false,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLObjectAllValuesFrom(r, df.getOWLThing()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:316
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topSomeValuesFromWithNothingFillerIsNothing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":316,"endLine":323,"sha256":"13e5670aac71e7fad113af0090617622ecfdb2ad5355af835ffe8615166dfc12","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // With r outside Sigma, some(U, Nothing) = Nothing, not Thing.
        check(LocalityClass.TOP, true,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLObjectSomeValuesFrom(r, df.getOWLNothing()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:325
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topObjectMaxCardinalityDependsOnFiller()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":325,"endLine":332,"sha256":"297fd32937f39325708ee749c09accb2d77098de9ea6cd6adc1c1bc70858bb83","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // At most one universal-role successor in Nothing is always satisfied.
        check(LocalityClass.TOP, false,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLObjectMaxCardinality(1, r, df.getOWLNothing()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:334
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topObjectExactCardinalityDependsOnFiller()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":334,"endLine":341,"sha256":"8c56c39f5f94b867aa3f3a8cb45af6bdd5e7c6abfe0de2d58e8505d6fdb236cb","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Exactly one universal-role successor in Nothing is impossible.
        check(LocalityClass.TOP, true,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLObjectExactCardinality(1, r, df.getOWLNothing()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:343
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topDataAllValuesFromTopDatatypeIsThing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":343,"endLine":350,"sha256":"e0840024503778e608a19a5ac13963171c5924bb2d8e3ae551da948d50d7dbf3","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, p, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Every data-property value is an instance of rdfs:Literal.
        check(LocalityClass.TOP, false,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLDataAllValuesFrom(p, df.getTopDatatype()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:352
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topUniversalRoleIsGlobalForExistentialRestrictions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":352,"endLine":367,"sha256":"991680d47c48042a2c640f48721af8bb6eb3833f6cf4b69625a07c96b76a3563","assertions":4,"configuration":{}}, () => {
  const {check, LocalityClass, df, a, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Sigma={A}, r absent. some(U, A) is Thing iff A is nonempty.
        // A SubClassOf some(U, A): every A-instance is its own U-witness.
        check(LocalityClass.TOP, true,
                df.getOWLSubClassOfAxiom(a, df.getOWLObjectSomeValuesFrom(r, a)), a);
        // some(U, A) SubClassOf A would require A = Thing whenever A is nonempty.
        check(LocalityClass.TOP, false,
                df.getOWLSubClassOfAxiom(df.getOWLObjectSomeValuesFrom(r, a), a), a);
        // BOTTOM is the mirror image: some(empty, A) = Nothing.
        check(LocalityClass.BOTTOM, false,
                df.getOWLSubClassOfAxiom(a, df.getOWLObjectSomeValuesFrom(r, a)), a);
        check(LocalityClass.BOTTOM, true,
                df.getOWLSubClassOfAxiom(df.getOWLObjectSomeValuesFrom(r, a), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:369
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topUniversalRoleIsGlobalForUniversalRestrictions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":369,"endLine":389,"sha256":"4117745a42ff500c92a905891ddd2cfc1a09fded0fbda2a79f8486b8193b286a","assertions":6,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Sigma={A}, r absent. all(U, A) is Thing iff A = Thing, else Nothing.
        check(LocalityClass.TOP, true,
                df.getOWLSubClassOfAxiom(df.getOWLObjectAllValuesFrom(r, a), a), a);
        // all(U, A) nonempty forces A = Thing, so some(U, A) = Thing.
        check(LocalityClass.TOP, true, df.getOWLSubClassOfAxiom(
                df.getOWLObjectAllValuesFrom(r, a),
                df.getOWLObjectSomeValuesFrom(r, a)), a);
        check(LocalityClass.TOP, false,
                df.getOWLSubClassOfAxiom(a, df.getOWLObjectAllValuesFrom(r, a)), a);
        // BOTTOM: all(empty, A) = Thing and some(empty, A) = Nothing.
        check(LocalityClass.BOTTOM, false,
                df.getOWLSubClassOfAxiom(df.getOWLObjectAllValuesFrom(r, a), a), a);
        check(LocalityClass.BOTTOM, false, df.getOWLSubClassOfAxiom(
                df.getOWLObjectAllValuesFrom(r, a),
                df.getOWLObjectSomeValuesFrom(r, a)), a);
        check(LocalityClass.BOTTOM, true,
                df.getOWLSubClassOfAxiom(a, df.getOWLObjectAllValuesFrom(r, a)), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:393
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomDoesNotTreatTopObjectPropertyAsEmpty()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":393,"endLine":400,"sha256":"1bfd2aaf59ee3ce03a5adac8233362044eb510c0f5c79035851708246fa55716","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLObjectSomeValuesFrom(
                                df.getOWLTopObjectProperty(), df.getOWLThing()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:402
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topDoesNotTreatBottomObjectPropertyAsUniversal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":402,"endLine":409,"sha256":"c83c131ddab57f5f78809d492c750e458c33269c5f7deab82c68ddf8ce0da9f9","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, true,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLObjectSomeValuesFrom(
                                df.getOWLBottomObjectProperty(), df.getOWLThing()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:411
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#bottomDoesNotTreatTopDataPropertyAsEmpty()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":411,"endLine":419,"sha256":"93255d1e9d08ba357d92869972dcd925adde25dd4add7d51fca2616abcef993d","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Every individual has every data value under owl:topDataProperty.
        check(LocalityClass.BOTTOM, false,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLDataSomeValuesFrom(
                                df.getOWLTopDataProperty(), df.getTopDatatype()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:421
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topDoesNotTreatBottomDataPropertyAsUniversal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":421,"endLine":428,"sha256":"d0538aa5b69c454aee6d906d862721b434482851d16e6de1a8982475c878efe0","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, true,
                df.getOWLDisjointClassesAxiom(
                        df.getOWLDataSomeValuesFrom(
                                df.getOWLBottomDataProperty(), df.getTopDatatype()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:448
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#replacementDoesNotRejectTernaryEquivalentClassesCollapsedToOne()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":448,"endLine":453,"sha256":"36a5c0fbea66a028c760e6b2a76f0ddcdfd111e1d697b0ae56fef5a7e0926abd","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b, c} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        checkBoth(true, df.getOWLEquivalentClassesAxiom(a, b, c));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:455
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#replacementDoesNotRejectQuaternaryEquivalentClassesCollapsedToOne()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":455,"endLine":460,"sha256":"98b7d82bd75c1c6701a6469e57a30bbfa53e5cb6b24a8032f3c6c501aa74900d","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b, c, d} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        checkBoth(true, df.getOWLEquivalentClassesAxiom(a, b, c, d));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:462
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesWithTwoCollapsedAndOneRetainedClassAreNonLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":462,"endLine":469,"sha256":"832505146c982bb9f7d7ce211bf267e57fd4009b79f2fdb0165b63024e006b68","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b, c} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Equivalent(A, Nothing, Nothing)
        // Top:    Equivalent(A, Thing, Thing)
        checkBoth(false, df.getOWLEquivalentClassesAxiom(a, b, c), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:471
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesWithSomeRetainedAndSomeCollapsedOperandsStayNonLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":471,"endLine":478,"sha256":"7bdccbd70e7e7e46bd72d350d9b0cb45717f404f6e444247e1c0ede13fa02060","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b, c, d} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Equivalent(A, B, Nothing, Nothing)
        // Top:    Equivalent(A, B, Thing, Thing)
        checkBoth(false, df.getOWLEquivalentClassesAxiom(a, b, c, d), a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:480
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesMayCollapseToOwlBuiltInClasses()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":480,"endLine":493,"sha256":"5728266be9fbccab4f5e4ab9d7b3a3fcbc18fae5a6208eb8f3bd19814861e637","assertions":4,"configuration":{}}, () => {
  const {df, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Explicit built-ins do not change meaning merely because Sigma is empty.
        let equivalentToNothing = df.getOWLEquivalentClassesAxiom(a,
                df.getOWLNothing());
        let equivalentToThing = df.getOWLEquivalentClassesAxiom(a,
                df.getOWLThing());
        check(LocalityClass.BOTTOM, true, equivalentToNothing);
        check(LocalityClass.TOP, false, equivalentToNothing);
        check(LocalityClass.BOTTOM, false, equivalentToThing);
        check(LocalityClass.TOP, true, equivalentToThing);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:495
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesWithCollapsedComplementsRemainLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":495,"endLine":503,"sha256":"ba8de00c4b5ab99e866501b6b5b3e6247564c8225a2e673942660b32a0e4e7df","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Equivalent(not Nothing, not Nothing)
        // Top:    Equivalent(not Thing, not Thing)
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectComplementOf(a), df.getOWLObjectComplementOf(b)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:505
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesCanCollapseToAnUnchangedNamedClass()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":505,"endLine":516,"sha256":"0401d629401b3a9b39cb9a0f45f949b625c88fd973941b5e516110e23eafea05","assertions":2,"configuration":{}}, () => {
  const {df, a, b, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Sigma={A}. Bottom: A = (A or Nothing) = (A and not Nothing).
        // In Top, the latter two become Thing and Nothing, so not local.
        let axiom = df.getOWLEquivalentClassesAxiom(a,
                df.getOWLObjectUnionOf(a, b),
                df.getOWLObjectIntersectionOf(a, df.getOWLObjectComplementOf(b)));
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:518
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesPreserveConstraintsWhenOnlySomeComplexOperandsMerge()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":518,"endLine":527,"sha256":"ffd44c455710fab26df81c848fbc73387eeef7896f055da2513e04c048ee16ec","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Sigma={A}. Bottom: Equivalent(A, Nothing, A).
        // Top: Equivalent(A, A, Thing). Neither is a tautology.
        checkBoth(false, df.getOWLEquivalentClassesAxiom(a,
                df.getOWLObjectIntersectionOf(a, b),
                df.getOWLObjectUnionOf(a, b)), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:529
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesCanMergeAfterRecursiveRestrictionReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":529,"endLine":537,"sha256":"51ff1ee83fc1cd97bc11791f22e3bf0e5ddf8b186a0ea94a6fd4144ce2b9c8d5","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, r, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // r in Sigma, fillers outside: two distinct expressions become identical.
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectSomeValuesFrom(r, a),
                df.getOWLObjectSomeValuesFrom(r, b)), r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:539
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#equivalentClassesCanMergeAfterDataPropertyReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":539,"endLine":550,"sha256":"3c46c97737694caf721ca3cf91349368d9534c91ff44878db2551d529e3deec4","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // For a missing data property, these two distinct expressions both
        // denote Nothing (Bottom) or Thing (Top). They are equivalent for
        // every p, so this checks collision handling, not the replacement;
        // disjointClassesCanMergeAfterDataPropertyReplacement covers that.
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()),
                df.getOWLDataMinCardinality(1, p)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:555
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#replacementDoesNotRejectTernaryDisjointClassesCollapsedToOne()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":555,"endLine":562,"sha256":"e86d2333d5d44a28a45aaea2bbed89894635c713de6b2ad699ae1a694506f359","assertions":2,"configuration":{}}, () => {
  const {df, a, b, c, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(a, b, c);
        check(LocalityClass.BOTTOM, true, axiom);
        check(LocalityClass.TOP, false, axiom);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:564
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#replacementDoesNotRejectQuaternaryDisjointClassesCollapsedToOne()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":564,"endLine":571,"sha256":"9cf567cc59ca28c82baf89765c19cb058806a91a0339a9c1fde87a475e294b25","assertions":2,"configuration":{}}, () => {
  const {df, a, b, c, d, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(a, b, c, d);
        check(LocalityClass.BOTTOM, true, axiom);
        check(LocalityClass.TOP, false, axiom);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:573
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesWithTwoCollapsedAndOneRetainedClassHaveCorrectLocality()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":573,"endLine":582,"sha256":"46b8336823d703ae397a66bbda91106c065ab06ece8c1a7fbec9edd3f9502d7b","assertions":2,"configuration":{}}, () => {
  const {df, a, b, c, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Disjoint(A, Nothing, Nothing) is valid.
        // Top:    Disjoint(A, Thing, Thing) is not valid.
        let axiom = df.getOWLDisjointClassesAxiom(a, b, c);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:584
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesKeepOtherPairsWhenOnlySomeOperandsMerge()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":584,"endLine":592,"sha256":"8dad8c9e01f8fb256789f0b930087ae40993a5f98fe11dfa062258e50c1f59f3","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b, c, d} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Disjoint(A, B, Nothing, Nothing) still requires
        // A and B to be disjoint! Discarding the entire axiom would be wrong.
        // Top: Disjoint(A, B, Thing, Thing) is also not valid.
        checkBoth(false, df.getOWLDisjointClassesAxiom(a, b, c, d), a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:594
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesWithCollapsedComplementsHaveOppositeResults()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":594,"endLine":604,"sha256":"4534e39b5f37a5eb26c8c1fbfb8b265722a9ffab480946a1a6105b6ab8579c4a","assertions":2,"configuration":{}}, () => {
  const {df, a, b, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Disjoint(Thing, Thing) is false.
        // Top:    Disjoint(Nothing, Nothing) is true.
        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectComplementOf(a), df.getOWLObjectComplementOf(b));
        check(LocalityClass.BOTTOM, false, axiom);
        check(LocalityClass.TOP, true, axiom);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:606
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesCollapsingOntoRetainedClassAreNotAutomaticallyLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":606,"endLine":615,"sha256":"65f76aa7a3844877635fea9b070a8907e0c2a0173910ae042eaeb1abf86f3a95","assertions":1,"configuration":{}}, () => {
  const {df, a, b, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Disjoint(A, A or Nothing) -> Disjoint(A, A).
        // Its meaning is A SubClassOf Nothing, not a tautology.
        let axiom = df.getOWLDisjointClassesAxiom(a,
                df.getOWLObjectUnionOf(a, b));
        checkBoth(false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:617
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#topDisjointClassesCollapsingOntoRetainedClassAreNotLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":617,"endLine":627,"sha256":"84020132c157a159a17d99e166e49d991d185f0fa86fafc91e48d2802ef374d5","assertions":2,"configuration":{}}, () => {
  const {df, a, b, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Disjoint(A, A and Nothing), tautological.
        // Top:    Disjoint(A, A and Thing) -> Disjoint(A, A), nonlocal.
        let axiom = df.getOWLDisjointClassesAxiom(a,
                df.getOWLObjectIntersectionOf(a, b));
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:629
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#ternaryDisjointClassesDoNotDropDuplicatePairConstraints()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":629,"endLine":640,"sha256":"afc994fe2e1721d305ce43eacd228255f9f3225097399f3a62c9170baecb1f3e","assertions":2,"configuration":{}}, () => {
  const {df, a, b, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Top: Disjoint(A, A, not A) is still nonlocal even though
        // Disjoint(A, not A) alone is a tautology.
        let axiom = df.getOWLDisjointClassesAxiom(a,
                df.getOWLObjectIntersectionOf(a, b),
                df.getOWLObjectComplementOf(a));
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:642
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesPreserveUnmergedConstraintsAlongsideCollapsedPair()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":642,"endLine":652,"sha256":"dcbc2e1d2bbfad308753c72836bf238606e6957856c8258c9113d358d9502a1d","assertions":2,"configuration":{}}, () => {
  const {df, a, b, c, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Bottom: Disjoint(A, not A, Nothing, Nothing) is local.
        // Top: Disjoint(A, not A, Thing, Thing) is not local.
        let axiom = df.getOWLDisjointClassesAxiom(
                a, df.getOWLObjectComplementOf(a), b, c);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:654
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesCanMergeAfterRecursiveRestrictionReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":654,"endLine":664,"sha256":"bd189918d122bdb7cf75312ac61169c20b9cabb49052f0bfa1103fc524287f92","assertions":2,"configuration":{}}, () => {
  const {df, r, a, b, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectSomeValuesFrom(r, a),
                df.getOWLObjectSomeValuesFrom(r, b));
        // r is retained; missing fillers become Nothing or Thing.
        check(LocalityClass.BOTTOM, true, axiom, r);
        check(LocalityClass.TOP, false, axiom, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:666
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disjointClassesCanMergeAfterDataPropertyReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":666,"endLine":675,"sha256":"71bd0076c6a38f7e4deb47be6039123953df4f16325cdd3877ed497ceaae58c2","assertions":2,"configuration":{}}, () => {
  const {df, p, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()),
                df.getOWLDataMinCardinality(1, p));
        check(LocalityClass.BOTTOM, true, axiom);
        check(LocalityClass.TOP, false, axiom);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:679
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#intersectionOfTwoMissingClassesMayCollapseToSingleOperand()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":679,"endLine":687,"sha256":"31f7f7857e3c78dab315cf56b814231ec69f65d3a485b472d6490502589c26c5","assertions":2,"configuration":{}}, () => {
  const {df, b, c, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(b, c), a);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:689
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#intersectionOfThreeMissingClassesMayCollapseToSingleOperand()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":689,"endLine":697,"sha256":"ab48cd3ecb851d83a521cc99b09f4986318c9176969475c0a4610baa4e35cf91","assertions":2,"configuration":{}}, () => {
  const {df, b, c, d, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(b, c, d), a);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:699
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#intersectionOfThreeClassesMayPartiallyCollapse()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":699,"endLine":707,"sha256":"0ea2914cb68dcd788ddb391facdb9b193607ac7a8bd8c4ed15ce1ac8a59f32b1","assertions":2,"configuration":{}}, () => {
  const {df, a, b, c, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(a, b, c), a);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:709
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#intersectionOfMissingComplementsMayCollapse()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":709,"endLine":719,"sha256":"a93d58584c0365541788e583f0d0eb250e72f181ed67c46d8350c098c2e43ce4","assertions":2,"configuration":{}}, () => {
  const {df, b, c, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(
                        df.getOWLObjectComplementOf(b),
                        df.getOWLObjectComplementOf(c)), a);
        check(LocalityClass.BOTTOM, false, axiom, a);
        check(LocalityClass.TOP, true, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:721
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#intersectionMayCollapseOntoRetainedClassExpression()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":721,"endLine":729,"sha256":"57ead2f0dc7ef892e79c4640e7a338adb69e015464a42906b0078b3b555e0041","assertions":1,"configuration":{}}, () => {
  const {df, a, b, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // In Bottom, A and (A or B) both become A.
        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(a, df.getOWLObjectUnionOf(a, b)), a);
        checkBoth(false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:731
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#intersectionMayCollapseAfterRecursiveFillerReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":731,"endLine":741,"sha256":"02e82d7a28019648681b8cca4fcf9fe1064511b5b188aa738d64a510964e525d","assertions":2,"configuration":{}}, () => {
  const {df, r, b, c, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(
                        df.getOWLObjectSomeValuesFrom(r, b),
                        df.getOWLObjectSomeValuesFrom(r, c)), a);
        check(LocalityClass.BOTTOM, true, axiom, a, r);
        check(LocalityClass.TOP, false, axiom, a, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:745
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#unionOfTwoMissingClassesMayCollapseToSingleOperand()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":745,"endLine":753,"sha256":"005b698c1331af3ec7ad6cffe8f48534ec2dc4ef36293bdb03cbb8c157bac1aa","assertions":2,"configuration":{}}, () => {
  const {df, b, c, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectUnionOf(b, c), a);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:755
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#unionOfThreeMissingClassesMayCollapseToSingleOperand()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":755,"endLine":763,"sha256":"e2a57544bcd649e11c2ab7a406dd1aa0fd89b2b109e630723dd439c6f6e9423d","assertions":2,"configuration":{}}, () => {
  const {df, b, c, d, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectUnionOf(b, c, d), a);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:765
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#unionOfThreeClassesMayPartiallyCollapse()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":765,"endLine":772,"sha256":"cb09b3814a2d1e4d7b2e6efc1539ed3ba6d98db9146379a57de1e44bccb5cc01","assertions":1,"configuration":{}}, () => {
  const {df, a, b, c, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectUnionOf(a, b, c), a);
        checkBoth(false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:774
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#unionOfMissingComplementsMayCollapse()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":774,"endLine":784,"sha256":"f143cb972239ff4d53453c57e6b2af644c8ab6a98559eb95ab19c20843135437","assertions":2,"configuration":{}}, () => {
  const {df, b, c, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectUnionOf(
                        df.getOWLObjectComplementOf(b),
                        df.getOWLObjectComplementOf(c)), a);
        check(LocalityClass.BOTTOM, false, axiom, a);
        check(LocalityClass.TOP, true, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:786
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#unionMayCollapseOntoRetainedClassExpression()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":786,"endLine":795,"sha256":"b8e9bfd07d3ee38b605405914a1840898e5d53b839ad258888d28b11b554533f","assertions":1,"configuration":{}}, () => {
  const {df, a, b, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // In Bottom, A and (A and not B) both become A.
        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectUnionOf(a,
                        df.getOWLObjectIntersectionOf(a, df.getOWLObjectComplementOf(b))), a);
        checkBoth(false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:797
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#unionMayCollapseAfterRecursiveFillerReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":797,"endLine":807,"sha256":"786d92bd8315e0f4e55f46d8c84f066ced46a59270057300c773134d516a20a2","assertions":2,"configuration":{}}, () => {
  const {df, r, b, c, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectUnionOf(
                        df.getOWLObjectSomeValuesFrom(r, b),
                        df.getOWLObjectSomeValuesFrom(r, c)), a);
        check(LocalityClass.BOTTOM, true, axiom, a, r);
        check(LocalityClass.TOP, false, axiom, a, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:811
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#nestedUnionAndIntersectionCanEachCollapse()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":811,"endLine":822,"sha256":"922ef4c9a6cb684a5bf40de48fcac4978459c548c029a4378cb4ed09792b8dc7","assertions":2,"configuration":{}}, () => {
  const {df, b, c, d, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Both inner unions collapse, then their intersection collapses.
        let left = df.getOWLObjectUnionOf(b, c);
        let right = df.getOWLObjectUnionOf(c, d);
        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(left, right), a);
        check(LocalityClass.BOTTOM, true, axiom, a);
        check(LocalityClass.TOP, false, axiom, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:824
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#nestedCollisionsCanAlsoMergeEquivalentClassesAxiomOperands()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":824,"endLine":834,"sha256":"bdef91c58e31601119e3a2e91907cae2e13a789f33d795e196cf5c10bacd702e","assertions":1,"configuration":{}}, () => {
  const {df, b, c, d, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Inner intersection and union both become Nothing (Bottom) or
        // Thing (Top), so the enclosing EquivalentClasses also collapses.
        let axiom = df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectIntersectionOf(b, c),
                df.getOWLObjectUnionOf(c, d));
        checkBoth(true, axiom);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:836
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#nestedCollisionsCanAlsoMergeDisjointClassesAxiomOperands()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":836,"endLine":845,"sha256":"32afe075f4ae485f885e94d30ebe67853d3129abf49f1969b82bf361bcc6c37c","assertions":2,"configuration":{}}, () => {
  const {df, b, c, d, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let axiom = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectIntersectionOf(b, c),
                df.getOWLObjectUnionOf(c, d));
        check(LocalityClass.BOTTOM, true, axiom);
        check(LocalityClass.TOP, false, axiom);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:847
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#subclassAxiomCanHaveIdenticalOperandsAfterReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":847,"endLine":854,"sha256":"6e342ce36ac0bf63e426da9af34d4cb3763ca959f13b2e59aac338b580c0cce0","assertions":1,"configuration":{}}, () => {
  const {checkBoth, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Unlike EquivalentClasses/DisjointClasses, SubClassOf is binary
        // with named roles for its operands; identical operands are fine.
        checkBoth(true, df.getOWLSubClassOfAxiom(a, b));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:856
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#consecutiveCollapsingAndNonCollapsingAxiomsDoNotLeaveVisitorState()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":856,"endLine":876,"sha256":"b08a4ca971e4ecc3bdbc1664dcfe41a4fb5d729991ebd1ff0e63f99599857d35","assertions":10,"configuration":{}}, () => {
  const {df, b, c, d, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let collapsing = df.getOWLDisjointClassesAxiom(b, c, d);
        let nonCollapsing = df.getOWLDisjointClassesAxiom(a, b);
        // Collapses to Disjoint(Nothing, Nothing) in TOP: a TOP-local axiom,
        // so that the TOP sequence alternates between true and false.
        let topLocalCollapsing = df.getOWLDisjointClassesAxiom(
                df.getOWLObjectComplementOf(b), df.getOWLObjectComplementOf(c));
        check(LocalityClass.BOTTOM, true, collapsing);
        check(LocalityClass.BOTTOM, false, nonCollapsing, a, b);
        check(LocalityClass.BOTTOM, true, collapsing);
        check(LocalityClass.BOTTOM, false, topLocalCollapsing);
        check(LocalityClass.BOTTOM, true, collapsing);
        check(LocalityClass.TOP, true, topLocalCollapsing);
        check(LocalityClass.TOP, false, collapsing);
        check(LocalityClass.TOP, true, topLocalCollapsing);
        check(LocalityClass.TOP, false, nonCollapsing, a, b);
        check(LocalityClass.TOP, true, topLocalCollapsing);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:885
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesNamedClassesWithinSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":885,"endLine":893,"sha256":"bb4295d51e5518a1d9bc3fbf1dc16bb9d6c62d600a1484516856efbca698d4b7","assertions":3,"configuration":{}}, () => {
  const {checkBoth, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Neither A nor B may be substituted, in either locality mode.
        checkBoth(false, df.getOWLEquivalentClassesAxiom(a, b), a, b);
        checkBoth(false, df.getOWLDisjointClassesAxiom(a, b), a, b);
        checkBoth(true, df.getOWLDisjointClassesAxiom(a,
                df.getOWLObjectComplementOf(a)), a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:895
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourHandlesBasicSubclassTautologiesAndNonTautologies()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":895,"endLine":909,"sha256":"f6717b909ae07c45d6245e6523db7dd51a047f1f92bcd0a146b1a3d6569dad74","assertions":3,"configuration":{}}, () => {
  const {checkBoth, df, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // These are deliberately invariant under reversing the arguments;
        // the dedicated regression test above detects the reversal bug.
        checkBoth(true, df.getOWLSubClassOfAxiom(a, a), a);
        checkBoth(false, df.getOWLSubClassOfAxiom(a, b), a, b);
        // OWL API stores n-ary operands sorted, so (A and B) and (B and A)
        // are the same object. Use a structurally different equivalent RHS.
        checkBoth(true, df.getOWLSubClassOfAxiom(
                df.getOWLObjectIntersectionOf(a, b),
                df.getOWLObjectComplementOf(df.getOWLObjectUnionOf(
                        df.getOWLObjectComplementOf(b),
                        df.getOWLObjectComplementOf(a)))), a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:911
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourRespectsPartialClassSignatures()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":911,"endLine":921,"sha256":"e2e023b27247e792e39afae074f656dd70603010c151eab19dcfe281042d9050","assertions":4,"configuration":{}}, () => {
  const {df, a, b, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let disjoint = df.getOWLDisjointClassesAxiom(a, b);
        let equivalent = df.getOWLEquivalentClassesAxiom(a, b);
        // B outside Sigma: Bottom gives Nothing; Top gives Thing.
        check(LocalityClass.BOTTOM, true, disjoint, a);
        check(LocalityClass.TOP, false, disjoint, a);
        check(LocalityClass.BOTTOM, false, equivalent, a);
        check(LocalityClass.TOP, false, equivalent, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:923
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesComplements()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":923,"endLine":933,"sha256":"efe64324631e88dd2209666e4e815234fd4a11118b8ebe57b71baa1811ca3781","assertions":3,"configuration":{}}, () => {
  const {df, a, checkBoth, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let notA = df.getOWLObjectComplementOf(a);
        checkBoth(true, df.getOWLDisjointClassesAxiom(a, notA), a);
        checkBoth(false, df.getOWLEquivalentClassesAxiom(a, notA), a);
        // When B is outside Sigma: Bottom has B=Nothing, Top has B=Thing.
        // In either case, B and its complement are disjoint.
        checkBoth(true, df.getOWLDisjointClassesAxiom(
                b, df.getOWLObjectComplementOf(b)), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:935
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesIntersections()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":935,"endLine":947,"sha256":"5beb0e2433c18ade2672f8ee8875531fa4a18349c47fbf35fedd47e745bb1162","assertions":4,"configuration":{}}, () => {
  const {df, a, b, checkBoth, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let both = df.getOWLObjectIntersectionOf(a, b);
        checkBoth(true, df.getOWLDisjointClassesAxiom(
                both, df.getOWLObjectComplementOf(a)), a, b);
        checkBoth(false, df.getOWLEquivalentClassesAxiom(both, a), a, b);
        // B=Nothing gives an empty intersection; B=Thing gives A.
        check(LocalityClass.BOTTOM, true,
                df.getOWLDisjointClassesAxiom(both, a), a);
        check(LocalityClass.TOP, false,
                df.getOWLDisjointClassesAxiom(both, a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:949
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesUnions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":949,"endLine":962,"sha256":"403d341d654ec6280e8ab109f95d4297064a273db8364fc4302e274fe897d64a","assertions":4,"configuration":{}}, () => {
  const {df, a, b, checkBoth, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let either = df.getOWLObjectUnionOf(a, b);
        checkBoth(false, df.getOWLDisjointClassesAxiom(either, a), a, b);
        checkBoth(false, df.getOWLEquivalentClassesAxiom(either, a), a, b);
        // B=Nothing gives A; B=Thing gives Thing. Use disjointness
        // to avoid an equivalence with two syntactically equal operands.
        let notA = df.getOWLObjectComplementOf(a);
        check(LocalityClass.BOTTOM, true,
                df.getOWLDisjointClassesAxiom(either, notA), a);
        check(LocalityClass.TOP, false,
                df.getOWLDisjointClassesAxiom(either, notA), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:964
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesNestedBooleanConstructors()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":964,"endLine":974,"sha256":"e90a9909d20d71f684cfe03c644308b70fbc74e908532c4a4fcf13463a3c77b3","assertions":1,"configuration":{}}, () => {
  const {df, a, b, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let lhs = df.getOWLObjectUnionOf(a, b);
        let rhs = df.getOWLObjectComplementOf(
                df.getOWLObjectIntersectionOf(
                        df.getOWLObjectComplementOf(a),
                        df.getOWLObjectComplementOf(b)));
        // De Morgan's law is true for every interpretation of A and B.
        checkBoth(true, df.getOWLEquivalentClassesAxiom(lhs, rhs), a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:976
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourReplacesMissingObjectPropertyWithBottom()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":976,"endLine":984,"sha256":"2d125efb97744aa8a40b90e7b19d5256b04f819c4c152d5258d416f3a8289286","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // With r empty: exists r.A = Nothing, and forall r.A = Thing.
        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectSomeValuesFrom(r, a), a), a);
        check(LocalityClass.BOTTOM, false, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectAllValuesFrom(r, a), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:986
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourReplacesMissingObjectPropertyWithTopInSafeCases()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":986,"endLine":997,"sha256":"20c71c201ec70b6693a82ebf9476c9a377f47a0d2da2d14db99c821990f28886","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, b, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // B is outside Sigma as well. Consequently B=Thing and not B=Nothing.
        // Under the universal role U: exists U.Thing=Thing,
        // and forall U.Nothing=Nothing (nonempty interpretation domain).
        check(LocalityClass.TOP, false, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectSomeValuesFrom(r, b), a), a);
        check(LocalityClass.TOP, true, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectAllValuesFrom(r,
                        df.getOWLObjectComplementOf(b)), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:999
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourRebuildsSomeValuesFromFillers()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":999,"endLine":1011,"sha256":"523f25b0002b0d47200cf04bb451982b3db4c2f4da00ed7dbbfc6c6249d6cb59","assertions":2,"configuration":{}}, () => {
  const {df, r, a, b, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Existential restrictions distribute over unions.
        let lhs = df.getOWLObjectSomeValuesFrom(r,
                df.getOWLObjectUnionOf(a, b));
        let rhs = df.getOWLObjectUnionOf(
                df.getOWLObjectSomeValuesFrom(r, a),
                df.getOWLObjectSomeValuesFrom(r, b));
        checkBoth(true, df.getOWLEquivalentClassesAxiom(lhs, rhs), r, a, b);
        checkBoth(false, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectSomeValuesFrom(r, a), a), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1013
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourRebuildsAllValuesFromFillers()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1013,"endLine":1025,"sha256":"598e0cb5b4df8e7a6b524c6cb7f575c0b65c0520a1e91f567db4fcdbac9c3bab","assertions":2,"configuration":{}}, () => {
  const {df, r, a, b, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Universal restrictions distribute over intersections.
        let lhs = df.getOWLObjectAllValuesFrom(r,
                df.getOWLObjectIntersectionOf(a, b));
        let rhs = df.getOWLObjectIntersectionOf(
                df.getOWLObjectAllValuesFrom(r, a),
                df.getOWLObjectAllValuesFrom(r, b));
        checkBoth(true, df.getOWLEquivalentClassesAxiom(lhs, rhs), r, a, b);
        checkBoth(false, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectAllValuesFrom(r, a), a), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1027
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourRebuildsFillersWhenTheirClassIsMissing()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1027,"endLine":1052,"sha256":"85bc8dda61e8c0f7b2dd001cd6955de503aa3528820640813037594649606533","assertions":6,"configuration":{}}, () => {
  const {checkBoth, df, r, b, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // r is in Sigma but B is not. Quantifier dualities remain true
        // after B becomes Nothing (Bottom) or Thing (Top). The two sides
        // remain structurally different, avoiding degenerate equivalences.
        // These dualities hold for EVERY value of B: they check that rebuilt
        // expressions reach the reasoner intact, not which value B received.
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectSomeValuesFrom(r, b),
                df.getOWLObjectComplementOf(df.getOWLObjectAllValuesFrom(r,
                        df.getOWLObjectComplementOf(b)))), r);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectAllValuesFrom(r, b),
                df.getOWLObjectComplementOf(df.getOWLObjectSomeValuesFrom(r,
                        df.getOWLObjectComplementOf(b)))), r);
        // These depend on the replacement: B=Nothing in Bottom, Thing in Top.
        let everythingAllB = df.getOWLSubClassOfAxiom(df.getOWLThing(),
                df.getOWLObjectAllValuesFrom(r, b));
        let someBIsEmpty = df.getOWLSubClassOfAxiom(
                df.getOWLObjectSomeValuesFrom(r, b), df.getOWLNothing());
        check(LocalityClass.BOTTOM, false, everythingAllB, r);
        check(LocalityClass.TOP, true, everythingAllB, r);
        check(LocalityClass.BOTTOM, true, someBIsEmpty, r);
        check(LocalityClass.TOP, false, someBIsEmpty, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1054
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesDataRestrictionsWithinSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1054,"endLine":1066,"sha256":"95ca41e3b910c7a60ef9727a3952c75efa292215c6c46de5340af8def397790e","assertions":3,"configuration":{}}, () => {
  const {df, p, checkBoth, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let some = df.getOWLDataSomeValuesFrom(p, df.getTopDatatype());
        let minOne = df.getOWLDataMinCardinality(1, p);
        // DataSomeValuesFrom(p, rdfs:Literal) = DataMinCardinality(1,p).
        checkBoth(true, df.getOWLEquivalentClassesAxiom(some, minOne), p);
        checkBoth(false, df.getOWLDisjointClassesAxiom(some, a), p, a);
        // Every data value belongs to rdfs:Literal, so DataAllValuesFrom
        // with the top datatype denotes Thing regardless of p.
        checkBoth(false, df.getOWLDisjointClassesAxiom(
                df.getOWLDataAllValuesFrom(p, df.getTopDatatype()), a), p, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1068
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourReplacesMissingDataPropertyInBottom()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1068,"endLine":1075,"sha256":"c37c8feb812c82e63b6578dd925439bd44ffb6307d5a44c73d5386a6014ab5a4","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, df, p, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(
                df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()), a), a);
        check(LocalityClass.BOTTOM, false, df.getOWLDisjointClassesAxiom(
                df.getOWLDataAllValuesFrom(p, df.getTopDatatype()), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1077
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourReplacesMissingDataPropertyInSafeTopCases()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1077,"endLine":1087,"sha256":"7cdbd9c55b4872ffd4b7243365b509ac9d8ca07ff24022807fcd9f9aebb5688c","assertions":2,"configuration":{}}, () => {
  const {df, p, IRI, check, LocalityClass, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // The universal data property has a nonempty range: some p.Literal=Thing.
        // It is NOT true that all its values are xsd:string, so all p.string=Nothing.
        let allStrings = df.getOWLDataAllValuesFrom(p,
                df.getOWLDatatype(IRI.create("http://www.w3.org/2001/XMLSchema#string")));
        check(LocalityClass.TOP, false, df.getOWLDisjointClassesAxiom(
                df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()), a), a);
        check(LocalityClass.TOP, true, df.getOWLDisjointClassesAxiom(allStrings, a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1089
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourReplacesHasSelfAndHasValueForMissingProperties()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1089,"endLine":1106,"sha256":"a3b10dd625bb8d02387288e4958a68dae021ffc09758d8e4d3104de979cf058f","assertions":6,"configuration":{}}, () => {
  const {df, r, i, p, check, LocalityClass, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let self = df.getOWLObjectHasSelf(r);
        let objectValue = df.getOWLObjectHasValue(r, i);
        let dataValue = df.getOWLDataHasValue(p, df.getOWLLiteral("x"));
        // Missing properties are empty in Bottom and universal in Top.
        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(self, a), a);
        check(LocalityClass.TOP, false, df.getOWLDisjointClassesAxiom(self, a), a);
        check(LocalityClass.BOTTOM, true,
                df.getOWLDisjointClassesAxiom(objectValue, a), a);
        check(LocalityClass.TOP, false,
                df.getOWLDisjointClassesAxiom(objectValue, a), a);
        check(LocalityClass.BOTTOM, true,
                df.getOWLDisjointClassesAxiom(dataValue, a), a);
        check(LocalityClass.TOP, false,
                df.getOWLDisjointClassesAxiom(dataValue, a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1108
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesObjectCardinalitiesWithinSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1108,"endLine":1123,"sha256":"7cefc934a1a56577f1dabd21f697051ea4be7229d83340d39c9508aea406f016","assertions":4,"configuration":{}}, () => {
  const {df, r, a, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let minOne = df.getOWLObjectMinCardinality(1, r, a);
        let maxOne = df.getOWLObjectMaxCardinality(1, r, a);
        let exactOne = df.getOWLObjectExactCardinality(1, r, a);
        let maxZero = df.getOWLObjectMaxCardinality(0, r, a);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                minOne, df.getOWLObjectSomeValuesFrom(r, a)), r, a);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                maxZero, df.getOWLObjectAllValuesFrom(r,
                        df.getOWLObjectComplementOf(a))), r, a);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                exactOne, df.getOWLObjectIntersectionOf(minOne, maxOne)), r, a);
        checkBoth(false, df.getOWLDisjointClassesAxiom(exactOne, a), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1125
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesZeroObjectCardinalityWhenRoleIsKept()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1125,"endLine":1134,"sha256":"a4b95947b188960224506292a93b41ac6f1cb5cb89acbf79494078b24e80891c","assertions":2,"configuration":{}}, () => {
  const {df, r, a, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let minZero = df.getOWLObjectMinCardinality(0, r, a);
        let exactZero = df.getOWLObjectExactCardinality(0, r, a);
        let maxZero = df.getOWLObjectMaxCardinality(0, r, a);
        // >= 0 is always Thing; = 0 is equivalent to <= 0.
        checkBoth(false, df.getOWLDisjointClassesAxiom(minZero, a), r, a);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(exactZero, maxZero), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1136
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesDataCardinalitiesWithinSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1136,"endLine":1151,"sha256":"c5415ada24e407d97d570dea5d85e93ff44bfc3960736fc6487d643912b1987f","assertions":4,"configuration":{}}, () => {
  const {df, p, checkBoth, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let minOne = df.getOWLDataMinCardinality(1, p);
        let maxOne = df.getOWLDataMaxCardinality(1, p);
        let exactOne = df.getOWLDataExactCardinality(1, p);
        let maxZero = df.getOWLDataMaxCardinality(0, p);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                minOne, df.getOWLDataSomeValuesFrom(p, df.getTopDatatype())), p);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                maxZero, df.getOWLObjectComplementOf(
                        df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()))), p);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(
                exactOne, df.getOWLObjectIntersectionOf(minOne, maxOne)), p);
        checkBoth(false, df.getOWLDisjointClassesAxiom(exactOne, a), p, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1153
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourPreservesZeroDataCardinalityWhenPropertyIsKept()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1153,"endLine":1161,"sha256":"2ee545d66eee85f793d9bec67db18292e8da818729f5d92b5a6ea0e3f59c533c","assertions":2,"configuration":{}}, () => {
  const {df, p, checkBoth, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let minZero = df.getOWLDataMinCardinality(0, p);
        let exactZero = df.getOWLDataExactCardinality(0, p);
        let maxZero = df.getOWLDataMaxCardinality(0, p);
        checkBoth(false, df.getOWLDisjointClassesAxiom(minZero, a), p, a);
        checkBoth(true, df.getOWLEquivalentClassesAxiom(exactZero, maxZero), p, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1163
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourHandlesPositiveCardinalitiesOfMissingBottomProperties()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1163,"endLine":1180,"sha256":"62a46f2cbb90c2d473c2c28773cdf717f3d09d2ab39316440a17f67d9947492f","assertions":6,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, a, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // With an empty relation, positive min/exact denote Nothing;
        // every max-cardinality restriction denotes Thing.
        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectMinCardinality(1, r, a), a), a);
        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectExactCardinality(1, r, a), a), a);
        check(LocalityClass.BOTTOM, false, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectMaxCardinality(1, r, a), a), a);
        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(
                df.getOWLDataMinCardinality(1, p), a), a);
        check(LocalityClass.BOTTOM, true, df.getOWLDisjointClassesAxiom(
                df.getOWLDataExactCardinality(1, p), a), a);
        check(LocalityClass.BOTTOM, false, df.getOWLDisjointClassesAxiom(
                df.getOWLDataMaxCardinality(1, p), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1182
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourHandlesSafeCardinalitiesOfMissingTopProperties()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1182,"endLine":1196,"sha256":"748673d65cca087a06436dc0de8b2db4c0fc56ced276816c500ca6738645dbb5","assertions":4,"configuration":{}}, () => {
  const {check, LocalityClass, df, r, b, a, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // Here B is also outside Sigma, so the filler becomes Thing.
        // For nonempty domains: >=1 U.Thing=Thing, <=0 U.Thing=Nothing.
        check(LocalityClass.TOP, false, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectMinCardinality(1, r, b), a), a);
        check(LocalityClass.TOP, true, df.getOWLDisjointClassesAxiom(
                df.getOWLObjectMaxCardinality(0, r, b), a), a);
        // Every OWL 2 datatype map has at least one data value.
        check(LocalityClass.TOP, false, df.getOWLDisjointClassesAxiom(
                df.getOWLDataMinCardinality(1, p), a), a);
        check(LocalityClass.TOP, true, df.getOWLDisjointClassesAxiom(
                df.getOWLDataMaxCardinality(0, p), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1198
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourTreatsNonLogicalAxiomsAsLocalRegardlessOfSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1198,"endLine":1208,"sha256":"769bbafd4d23e8df5ec772fe0abdcc29d341fa09ef4977aa18964fc7e130c0f2","assertions":4,"configuration":{}}, () => {
  const {checkBoth, df, a, b, r, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // All nonlogical axioms are handled before either replacer is invoked.
        checkBoth(true, df.getOWLDeclarationAxiom(a));
        checkBoth(true, df.getOWLDeclarationAxiom(a), a, b, r, p);
        checkBoth(true, df.getOWLAnnotationAssertionAxiom(
                df.getRDFSLabel(), a.getIRI(), df.getOWLLiteral("A class")));
        checkBoth(true, df.getOWLAnnotationAssertionAxiom(
                df.getRDFSComment(), a.getIRI(), df.getOWLLiteral("description")), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1210
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#existingBehaviourDoesNotRetainStateBetweenEvaluations()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1210,"endLine":1222,"sha256":"9c4bc9a052ca54c32018b4ee4888ba06dc4a10c67c975eaa520c498050f5ffac","assertions":6,"configuration":{}}, () => {
  const {df, a, b, checkBoth, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let local = df.getOWLDisjointClassesAxiom(
                a, df.getOWLObjectComplementOf(a));
        let nonLocal = df.getOWLDisjointClassesAxiom(a, b);
        checkBoth(false, nonLocal, a, b);
        checkBoth(true, local, a);
        checkBoth(false, nonLocal, a, b);
        check(LocalityClass.BOTTOM, true, nonLocal);
        check(LocalityClass.TOP, false, nonLocal);
        checkBoth(true, local, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1224
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#disposingEvaluatorShouldNotThrow()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1224,"endLine":1241,"sha256":"6e849fdf17ec5292e71bcacdb81866bb2cd38d51a121e815346cc82f67c3dfdf","assertions":4,"configuration":{}}, () => {
const {f, a, sig}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
const ownManager=new LocalityOntologyManager();
const evaluator=new SemanticLocalityEvaluator('BOTTOM',ownManager);
assertDoesNotThrow(()=>evaluator.dispose());
assertDoesNotThrow(()=>evaluator.dispose());
assertEquals(0,ownManager.getOntologies().size);
assertLocalityThrows(LocalityStateError,()=>evaluator.isLocal(f.getOWLSubClassOfAxiom(a,a),sig(a)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1401
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalBuiltinDatatypesAreIndependentOfSignatureMembership()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1401,"endLine":1413,"sha256":"505a42889c506b374e0e88ecbfcf6a8487d523567daf4c73a842accf4bdb6553","assertions":6,"configuration":{}}, () => {
  const {additionalDatatype, OWL2Datatype, df, p, check, LocalityClass, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let bool = additionalDatatype(OWL2Datatype.XSD_BOOLEAN);
        let axiom = df.getOWLSubClassOfAxiom(df.getOWLThing(),
                df.getOWLDataExactCardinality(2, p, bool));
        check(LocalityClass.TOP, true, axiom);
        check(LocalityClass.TOP, true, axiom, bool);
        check(LocalityClass.BOTTOM, false, axiom);
        check(LocalityClass.BOTTOM, false, axiom, bool);
        checkBoth(false, axiom, p);
        checkBoth(false, axiom, p, bool);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1415
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalExplicitBottomDataRestrictionsStayEmptyOrVacuousInBothModes()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1415,"endLine":1430,"sha256":"d7f35980da7cafa15b4a810ee746b212d8fd52313ab0a605eff82986ec9b2e22","assertions":24,"configuration":{}}, () => {
  const {df, additionalDatatype, OWL2Datatype, Arrays, LocalityClass, checkExtension} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let zero = df.getOWLBottomDataProperty();
        let bool = additionalDatatype(OWL2Datatype.XSD_BOOLEAN);
        let sourceLoopValues1 = Arrays.asList(LocalityClass.BOTTOM, LocalityClass.TOP);
{ let kind = sourceLoopValues1[0];
            checkExtension(kind, df.getOWLDataSomeValuesFrom(zero, bool), false, true);
            checkExtension(kind, df.getOWLDataAllValuesFrom(zero, bool), true, false);
            checkExtension(kind, df.getOWLDataHasValue(zero, df.getOWLLiteral(true)), false, true);
            let sourceLoopValues0 = Arrays.asList(0, 1, 2);
{ let n = sourceLoopValues0[0];
                checkExtension(kind, df.getOWLDataMinCardinality(n, zero, bool), n == 0, n != 0);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, zero, bool), true, false);
                checkExtension(kind, df.getOWLDataExactCardinality(n, zero, bool), n == 0, n != 0);
             }
{ let n = sourceLoopValues0[1];
                checkExtension(kind, df.getOWLDataMinCardinality(n, zero, bool), n == 0, n != 0);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, zero, bool), true, false);
                checkExtension(kind, df.getOWLDataExactCardinality(n, zero, bool), n == 0, n != 0);
             }
{ let n = sourceLoopValues0[2];
                checkExtension(kind, df.getOWLDataMinCardinality(n, zero, bool), n == 0, n != 0);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, zero, bool), true, false);
                checkExtension(kind, df.getOWLDataExactCardinality(n, zero, bool), n == 0, n != 0);
             }

         }
{ let kind = sourceLoopValues1[1];
            checkExtension(kind, df.getOWLDataSomeValuesFrom(zero, bool), false, true);
            checkExtension(kind, df.getOWLDataAllValuesFrom(zero, bool), true, false);
            checkExtension(kind, df.getOWLDataHasValue(zero, df.getOWLLiteral(true)), false, true);
            let sourceLoopValues0 = Arrays.asList(0, 1, 2);
{ let n = sourceLoopValues0[0];
                checkExtension(kind, df.getOWLDataMinCardinality(n, zero, bool), n == 0, n != 0);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, zero, bool), true, false);
                checkExtension(kind, df.getOWLDataExactCardinality(n, zero, bool), n == 0, n != 0);
             }
{ let n = sourceLoopValues0[1];
                checkExtension(kind, df.getOWLDataMinCardinality(n, zero, bool), n == 0, n != 0);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, zero, bool), true, false);
                checkExtension(kind, df.getOWLDataExactCardinality(n, zero, bool), n == 0, n != 0);
             }
{ let n = sourceLoopValues0[2];
                checkExtension(kind, df.getOWLDataMinCardinality(n, zero, bool), n == 0, n != 0);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, zero, bool), true, false);
                checkExtension(kind, df.getOWLDataExactCardinality(n, zero, bool), n == 0, n != 0);
             }

         }


});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1432
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalExplicitTopDataRestrictionsHaveFixedPropertySemanticsInBothModes()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1432,"endLine":1450,"sha256":"b5a34a4d5e195bc8e29455704ecdfcbd9b749337df9f80b758c07167bdfade97","assertions":30,"configuration":{}}, () => {
  const {df, additionalDatatype, OWL2Datatype, Arrays, LocalityClass, checkExtension} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // As in the existing explicit-top tests: this tests the evaluator's
        // extension to such input expressions, not OWL 2 DL profile conformance.
        let full = df.getOWLTopDataProperty();
        let bool = additionalDatatype(OWL2Datatype.XSD_BOOLEAN);
        let sourceLoopValues1 = Arrays.asList(LocalityClass.BOTTOM, LocalityClass.TOP);
{ let kind = sourceLoopValues1[0];
            checkExtension(kind, df.getOWLDataSomeValuesFrom(full, bool), true, false);
            checkExtension(kind, df.getOWLDataAllValuesFrom(full, bool), false, true);
            checkExtension(kind, df.getOWLDataHasValue(full, df.getOWLLiteral(true)), true, false);
            let sourceLoopValues0 = Arrays.asList(0, 1, 2, 3);
{ let n = sourceLoopValues0[0];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }
{ let n = sourceLoopValues0[1];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }
{ let n = sourceLoopValues0[2];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }
{ let n = sourceLoopValues0[3];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }

         }
{ let kind = sourceLoopValues1[1];
            checkExtension(kind, df.getOWLDataSomeValuesFrom(full, bool), true, false);
            checkExtension(kind, df.getOWLDataAllValuesFrom(full, bool), false, true);
            checkExtension(kind, df.getOWLDataHasValue(full, df.getOWLLiteral(true)), true, false);
            let sourceLoopValues0 = Arrays.asList(0, 1, 2, 3);
{ let n = sourceLoopValues0[0];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }
{ let n = sourceLoopValues0[1];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }
{ let n = sourceLoopValues0[2];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }
{ let n = sourceLoopValues0[3];
                checkExtension(kind, df.getOWLDataMinCardinality(n, full, bool), n <= 2, n > 2);
                checkExtension(kind, df.getOWLDataMaxCardinality(n, full, bool), n >= 2, n < 2);
                checkExtension(kind, df.getOWLDataExactCardinality(n, full, bool), n == 2, n != 2);
             }

         }


});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1481
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalVariableDataRestrictionsPreserveCorrelations()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1481,"endLine":1500,"sha256":"70d48a84b87880888095222968573c64240718c8a84c4e565d0f4bf5f4c68d85","assertions":5,"configuration":{}}, () => {
  const {additionalExtraDataValues, df, p, additionalBuiltInValueUnion, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let extra = additionalExtraDataValues();
        let some = df.getOWLDataSomeValuesFrom(p, extra);
        let allBuiltIns = df.getOWLDataAllValuesFrom(p, additionalBuiltInValueUnion());
        let minTwo = df.getOWLDataMinCardinality(2, p, extra);
        let maxOne = df.getOWLDataMaxCardinality(1, p, extra);
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                some, df.getOWLObjectComplementOf(allBuiltIns)));
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                minTwo, df.getOWLObjectComplementOf(maxOne)));
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                df.getOWLDataExactCardinality(1, p, extra),
                df.getOWLObjectIntersectionOf(some, maxOne)));
        check(LocalityClass.TOP, true, df.getOWLSubClassOfAxiom(minTwo, some));
        // One extra value suffices for 'some', but not for 'minTwo'.
        check(LocalityClass.TOP, false, df.getOWLSubClassOfAxiom(some, minTwo));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1502
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalVariableDataRestrictionsWithRetainedDataPropertiesAreConservative()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1502,"endLine":1521,"sha256":"ccbbaa8543683cdf4d5aea49918df016248aa0a8065a0180e959e3d58c338b3f","assertions":3,"configuration":{}}, () => {
  const {additionalDataProperty, additionalExtraDataValues, df, p, check, LocalityClass, additionalBuiltInValueUnion} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let q = additionalDataProperty("q");
        let extra = additionalExtraDataValues();
        let localSome = df.getOWLDataSomeValuesFrom(q, extra);
        let globalSome = df.getOWLDataSomeValuesFrom(p, extra);
        // Exactly, the first and third axioms are local: if q has an extra value,
        // the data domain has one. The evaluator fixes the number of extra values
        // only for the absent p and leaves q to the reasoner, which may choose a
        // different number. OWL 2 cannot tell the reasoner "exactly k extra values",
        // so these correlations are lost. That direction is sound: the axioms are
        // reported non-local and kept in modules, never wrongly dropped.
        check(LocalityClass.TOP, false, df.getOWLSubClassOfAxiom(localSome, globalSome), q);
        check(LocalityClass.TOP, false, df.getOWLSubClassOfAxiom(globalSome, localSome), q);
        check(LocalityClass.TOP, false, df.getOWLSubClassOfAxiom(
                df.getOWLDataMaxCardinality(0, p, extra),
                df.getOWLDataAllValuesFrom(q, additionalBuiltInValueUnion())), q);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1523
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalExactDataCardinalityChecksEveryDomainSize()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1523,"endLine":1539,"sha256":"1e52cf1e861f85e587ba8735803e49ee2265ab4fdcb79d8b6604ade747591183","assertions":2,"configuration":{}}, () => {
  const {additionalExtraDataValues, check, LocalityClass, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let extra = additionalExtraDataValues();
        // "At most one extra value" holds for 0 and 1 extra values but not for 2.
        // Regression: the threshold of the upper bound of '=1' was never
        // discovered when its lower bound already failed, so 2 was not tested.
        check(LocalityClass.TOP, false, df.getOWLSubClassOfAxiom(df.getOWLThing(),
                df.getOWLObjectUnionOf(df.getOWLDataExactCardinality(1, p, extra),
                        df.getOWLDataMaxCardinality(0, p, extra))));
        // Control: 0, exactly 1, or at least 2 extra values covers every domain.
        check(LocalityClass.TOP, true, df.getOWLSubClassOfAxiom(df.getOWLThing(),
                df.getOWLObjectUnionOf(df.getOWLDataMaxCardinality(0, p, extra),
                        df.getOWLDataExactCardinality(1, p, extra),
                        df.getOWLDataMinCardinality(2, p, extra))));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1602
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDataSubpropertyInclusionsRespectDirectionAndSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1602,"endLine":1620,"sha256":"1a8237d1a82a2806eb027ae67fc83ad8b515ebfd3ab449ebc859e535e54d7696","assertions":12,"configuration":{}}, () => {
  const {additionalDataProperty, df, p, checkBoth, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let q = additionalDataProperty("q");
        let inclusion = df.getOWLSubDataPropertyOfAxiom(p, q);
        checkBoth(true, inclusion);
        check(LocalityClass.BOTTOM, false, inclusion, p);
        check(LocalityClass.TOP, true, inclusion, p);
        check(LocalityClass.BOTTOM, true, inclusion, q);
        check(LocalityClass.TOP, false, inclusion, q); // U_D <= q is not valid.
        checkBoth(false, inclusion, p, q);
        checkBoth(true, df.getOWLSubDataPropertyOfAxiom(p, p), p);
        checkBoth(true, df.getOWLSubDataPropertyOfAxiom(df.getOWLBottomDataProperty(), p), p);
        checkBoth(true, df.getOWLSubDataPropertyOfAxiom(p, df.getOWLTopDataProperty()), p);
        let toBottom = df.getOWLSubDataPropertyOfAxiom(p, df.getOWLBottomDataProperty());
        check(LocalityClass.BOTTOM, true, toBottom);
        check(LocalityClass.TOP, false, toBottom); // U_D <= empty is false, not unsupported.
        checkBoth(false, toBottom, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1622
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalEquivalentDataPropertiesKeepEveryInclusionAfterCollisions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1622,"endLine":1641,"sha256":"ff5cc882a33220817a1a738ee62df3a4a340fe00d6a9228a848ad49c0a46a428","assertions":10,"configuration":{}}, () => {
  const {additionalDataProperty, df, p, checkBoth, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let q = additionalDataProperty("q");
        let s = additionalDataProperty("s");
        let pair = df.getOWLEquivalentDataPropertiesAxiom(p, q);
        let triple = df.getOWLEquivalentDataPropertiesAxiom(p, q, s);
        checkBoth(true, pair);
        checkBoth(true, triple);
        checkBoth(false, pair, p);
        checkBoth(false, pair, q);
        checkBoth(false, pair, p, q);
        checkBoth(false, triple, p);
        checkBoth(false, triple, p, q);
        let withBottom = df.getOWLEquivalentDataPropertiesAxiom(
                p, df.getOWLBottomDataProperty());
        check(LocalityClass.BOTTOM, true, withBottom);
        check(LocalityClass.TOP, false, withBottom);
        checkBoth(false, withBottom, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1643
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDisjointDataPropertiesDoNotDropOtherPairsOrCollapsedPairs()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1643,"endLine":1664,"sha256":"58f0f2cca76211945622b52f48fd390384afe75d782de613633970d1dc143fe5","assertions":12,"configuration":{}}, () => {
  const {additionalDataProperty, df, p, check, LocalityClass, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let q = additionalDataProperty("q");
        let s = additionalDataProperty("s");
        let pair = df.getOWLDisjointDataPropertiesAxiom(p, q);
        check(LocalityClass.BOTTOM, true, pair);
        check(LocalityClass.TOP, false, pair);
        check(LocalityClass.BOTTOM, true, pair, p);
        check(LocalityClass.TOP, false, pair, p);
        check(LocalityClass.BOTTOM, true, pair, q);
        check(LocalityClass.TOP, false, pair, q);
        checkBoth(false, pair, p, q);
        let triple = df.getOWLDisjointDataPropertiesAxiom(p, q, s);
        check(LocalityClass.BOTTOM, true, triple);
        check(LocalityClass.TOP, false, triple);
        checkBoth(false, triple, p, q); // Empty s does not remove Disjoint(p,q).
        checkBoth(true, df.getOWLDisjointDataPropertiesAxiom(
                p, df.getOWLBottomDataProperty()), p);
        checkBoth(false, df.getOWLDisjointDataPropertiesAxiom(
                p, q, df.getOWLBottomDataProperty()), p, q);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1666
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDataPropertyDomainsRespectBothPropertyAndClassSubstitution()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1666,"endLine":1682,"sha256":"465b30488e4a0a4ecd38322bd6f5f15de98197c87bbb3b33f74cc8ef96aeee13","assertions":11,"configuration":{}}, () => {
  const {df, p, a, checkBoth, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let domain = df.getOWLDataPropertyDomainAxiom(p, a);
        checkBoth(true, domain);
        check(LocalityClass.BOTTOM, true, domain, a);
        check(LocalityClass.TOP, false, domain, a);
        check(LocalityClass.BOTTOM, false, domain, p);
        check(LocalityClass.TOP, true, domain, p);
        checkBoth(false, domain, p, a);
        checkBoth(true, df.getOWLDataPropertyDomainAxiom(p, df.getOWLThing()), p);
        checkBoth(true, df.getOWLDataPropertyDomainAxiom(df.getOWLBottomDataProperty(), a), a);
        let impossibleDomain = df.getOWLDataPropertyDomainAxiom(p, df.getOWLNothing());
        check(LocalityClass.BOTTOM, true, impossibleDomain);
        check(LocalityClass.TOP, false, impossibleDomain);
        checkBoth(false, impossibleDomain, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1702
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalVariableBuiltinUnionIsNotAValidUniversalPropertyRange()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1702,"endLine":1711,"sha256":"17c7cf0e5220af7bfa3f0f2b49b9e84382b5ec3f591379d97f97434f0e945f4c","assertions":3,"configuration":{}}, () => {
  const {df, p, additionalBuiltInValueUnion, check, LocalityClass, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        // This whole-axiom decision is false even though B covers some data domains.
        let axiom = df.getOWLDataPropertyRangeAxiom(p, additionalBuiltInValueUnion());
        check(LocalityClass.TOP, false, axiom);
        check(LocalityClass.BOTTOM, true, axiom);
        checkBoth(false, axiom, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1713
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDataAssertionsAndTheirNegationsHaveOppositeAbsentPropertyResults()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1713,"endLine":1728,"sha256":"e60da1c138e01007daf00fe59bc8c139b464749e9767a3fbd1ea46005d6933df","assertions":8,"configuration":{}}, () => {
  const {df, p, i, check, LocalityClass, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let positive = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
        let negative = df.getOWLNegativeDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
        check(LocalityClass.BOTTOM, false, positive);
        check(LocalityClass.TOP, true, positive);
        check(LocalityClass.BOTTOM, true, negative);
        check(LocalityClass.TOP, false, negative);
        checkBoth(false, positive, p, i);
        checkBoth(false, negative, p, i);
        checkBoth(false, df.getOWLDataPropertyAssertionAxiom(
                df.getOWLBottomDataProperty(), i, df.getOWLLiteral(1)));
        checkBoth(true, df.getOWLNegativeDataPropertyAssertionAxiom(
                df.getOWLBottomDataProperty(), i, df.getOWLLiteral(1)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1730
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalPositiveAnonymousDataAssertionIsNotAutomaticallyLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1730,"endLine":1740,"sha256":"478692a01237dfddb18d6468b6ca01169e602ab262eeb9e6214854142c909f28","assertions":3,"configuration":{}}, () => {
  const {df, p, check, LocalityClass, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let x = df.getOWLAnonymousIndividual("additional-data-subject");
        let assertion = df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1));
        check(LocalityClass.BOTTOM, false, assertion);
        check(LocalityClass.TOP, true, assertion);
        checkBoth(false, assertion, p);
        // Deliberately no negative assertion with an anonymous subject: that is
        // outside OWL 2 DL and is not a valid-input semantic regression.

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1742
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalFunctionalDataPropertiesDistinguishEmptyFullAndRetainedProperties()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1742,"endLine":1750,"sha256":"f9426581e60d97b6a8909f5dc88ee8584e42a9e2a20be6bcaa40e4156d80c314","assertions":4,"configuration":{}}, () => {
  const {df, p, check, LocalityClass, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let functionality = df.getOWLFunctionalDataPropertyAxiom(p);
        check(LocalityClass.BOTTOM, true, functionality);
        check(LocalityClass.TOP, false, functionality);
        checkBoth(false, functionality, p);
        checkBoth(true, df.getOWLFunctionalDataPropertyAxiom(df.getOWLBottomDataProperty()));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1757
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalTopDataKeyOnNothingIsVacuous()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1757,"endLine":1761,"sha256":"c38a048c89c25fd0a32473478b88d4f47a7ecfc2148bad9204ed5b597278306d","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, true, df.getOWLHasKeyAxiom(df.getOWLNothing(), p));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1763
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalTopDataKeyOnSingletonIsLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1763,"endLine":1767,"sha256":"2326d08b4610e16b9e26236a361b0abd229b91ed34526c31ce89ad08d9ac239d","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, i, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, true, df.getOWLHasKeyAxiom(df.getOWLObjectOneOf(i), p), i);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1769
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalTopDataKeyOnThingIsNotLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1769,"endLine":1773,"sha256":"c49d61e387bd5594a1ebe30f3514ff2e7db4a3be89459b4b0e42e25687463703","assertions":1,"configuration":{}}, () => {
  const {check, LocalityClass, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, false, df.getOWLHasKeyAxiom(df.getOWLThing(), p));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1775
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalTopDataKeyOnTwoNominalsIsNotLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1775,"endLine":1781,"sha256":"9eec5e07ffd96b93a5296f48ed431a99df545b51fb32d689b8923cce6498a152","assertions":1,"configuration":{}}, () => {
  const {df, IRI, check, LocalityClass, i, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let j = df.getOWLNamedIndividual(IRI.create("urn:semantic-locality:additional#j"));
        check(LocalityClass.TOP, false,
                df.getOWLHasKeyAxiom(df.getOWLObjectOneOf(i, j), p), i, j);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1783
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalRemovingAllUniversalDataKeyComponentsMustNotEraseTheKey()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1783,"endLine":1792,"sha256":"33ca5914080d8c6670ce66c0014a5bbae13029162a574979219cbfddd1b218db","assertions":5,"configuration":{}}, () => {
  const {additionalDataProperty, check, LocalityClass, df, p, i, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let q = additionalDataProperty("q");
        check(LocalityClass.TOP, false, df.getOWLHasKeyAxiom(df.getOWLThing(), p, q));
        check(LocalityClass.TOP, true, df.getOWLHasKeyAxiom(df.getOWLObjectOneOf(i), p, q), i);
        check(LocalityClass.TOP, false, df.getOWLHasKeyAxiom(a, p), a);
        check(LocalityClass.TOP, false, df.getOWLHasKeyAxiom(a, p));
        check(LocalityClass.BOTTOM, true, df.getOWLHasKeyAxiom(a, p));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1794
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalEmptyKeyComponentMakesEvenAMixedTopDataKeyVacuous()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1794,"endLine":1803,"sha256":"1fa9901ee0dd7717d2138b6dfc3cc008b565246e9b508e58a3221460eff76862","assertions":4,"configuration":{}}, () => {
  const {check, LocalityClass, df, p, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        check(LocalityClass.TOP, true, df.getOWLHasKeyAxiom(
                df.getOWLThing(), df.getOWLBottomDataProperty(), p));
        check(LocalityClass.TOP, true, df.getOWLHasKeyAxiom(
                df.getOWLThing(), df.getOWLBottomObjectProperty(), p));
        check(LocalityClass.BOTTOM, true, df.getOWLHasKeyAxiom(df.getOWLThing(), r, p), p);
        check(LocalityClass.BOTTOM, true, df.getOWLHasKeyAxiom(df.getOWLThing(), r, p), r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1805
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalRetainedKeyComponentsRemainSignificantBesideUniversalDataComponents()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1805,"endLine":1817,"sha256":"c87c280c327085519f6c6f52755bac22ed67ef2df305e31e9685036a060fcf46","assertions":5,"configuration":{}}, () => {
  const {additionalDataProperty, df, check, LocalityClass, p, r, i, checkBoth} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let q = additionalDataProperty("q");
        let noQValues = df.getOWLDataMaxCardinality(0, q);
        let someQValue = df.getOWLDataSomeValuesFrom(q, df.getTopDatatype());
        // A q-key cannot match two individuals with zero q-values.
        check(LocalityClass.TOP, true, df.getOWLHasKeyAxiom(noQValues, q, p), q);
        check(LocalityClass.TOP, false, df.getOWLHasKeyAxiom(someQValue, q, p), q);
        check(LocalityClass.TOP, false, df.getOWLHasKeyAxiom(df.getOWLThing(), r, p), r);
        check(LocalityClass.TOP, true, df.getOWLHasKeyAxiom(df.getOWLObjectOneOf(i), r, p), r, i);
        checkBoth(false, df.getOWLHasKeyAxiom(df.getOWLThing(), r, p), r, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1823
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalGlobalObjectCountsRespectNominalsWithoutUniqueNames()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1823,"endLine":1833,"sha256":"a0b618b64d0da475df5ae25532090964503a39b718ed8d8b6221413560c59fd3","assertions":5,"configuration":{}}, () => {
  const {df, IRI, i, checkExtension, LocalityClass, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let j = df.getOWLNamedIndividual(IRI.create("urn:semantic-locality:additional#j"));
        let oneOrTwo = df.getOWLObjectOneOf(i, j);
        checkExtension(LocalityClass.TOP, df.getOWLObjectMaxCardinality(2, r, oneOrTwo), true, false, i, j);
        checkExtension(LocalityClass.TOP, df.getOWLObjectMinCardinality(3, r, oneOrTwo), false, true, i, j);
        checkExtension(LocalityClass.TOP, df.getOWLObjectMinCardinality(2, r, oneOrTwo), false, false, i, j);
        checkExtension(LocalityClass.TOP, df.getOWLObjectExactCardinality(1, r, oneOrTwo), false, false, i, j);
        checkExtension(LocalityClass.TOP, df.getOWLObjectExactCardinality(2, r, oneOrTwo), false, false, i, j);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1835
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalGlobalObjectCountProxiesKeepTheirComplementAndExactRelationships()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1835,"endLine":1849,"sha256":"23746336be3e9389030c207b0a325072b0b939bc01ea9533741f50e19eeb48a0","assertions":5,"configuration":{}}, () => {
  const {df, r, a, checkExtension, LocalityClass, check} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let minTwo = df.getOWLObjectMinCardinality(2, r, a);
        let maxOne = df.getOWLObjectMaxCardinality(1, r, a);
        checkExtension(LocalityClass.TOP, minTwo, false, false, a);
        checkExtension(LocalityClass.TOP, maxOne, false, false, a);
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                maxOne, df.getOWLObjectComplementOf(minTwo)), a);
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectExactCardinality(2, r, a),
                df.getOWLObjectIntersectionOf(minTwo, df.getOWLObjectMaxCardinality(2, r, a))), a);
        check(LocalityClass.TOP, false, df.getOWLSubClassOfAxiom(
                df.getOWLObjectMinCardinality(1, r, a), minTwo), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1851
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalNestedGlobalObjectCountsDoNotTreatProxiesAsIndependent()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1851,"endLine":1862,"sha256":"17374132b99d49d84af2bd5478caeb007ed9d25f5922407d5631de2325fe3135","assertions":2,"configuration":{}}, () => {
  const {df, r, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let atLeastTwoA = df.getOWLObjectMinCardinality(2, r, a);
        // The inner expression is empty or the whole domain. If true, the domain
        // already has at least two elements, since A has at least two elements.
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectMinCardinality(2, r, atLeastTwoA), atLeastTwoA), a);
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectMaxCardinality(1, r, atLeastTwoA),
                df.getOWLObjectComplementOf(atLeastTwoA)), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1864
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDataRestrictionsCanOccurInsideGlobalObjectCardinalityProxies()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1864,"endLine":1879,"sha256":"13fd2f46610071d6448b4c576f53fb66d29190e6f8ffda5bc47039886586b906","assertions":4,"configuration":{}}, () => {
  const {additionalDatatype, OWL2Datatype, df, p, check, LocalityClass, r, checkExtension} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let bool = additionalDatatype(OWL2Datatype.XSD_BOOLEAN);
        let allObjects = df.getOWLDataExactCardinality(2, p, bool);
        let noObjects = df.getOWLDataExactCardinality(3, p, bool);
        check(LocalityClass.TOP, true, df.getOWLEquivalentClassesAxiom(
                df.getOWLObjectMinCardinality(2, r, allObjects),
                df.getOWLObjectMinCardinality(2, r, df.getOWLThing())));
        checkExtension(LocalityClass.TOP,
                df.getOWLObjectMinCardinality(2, r, noObjects), false, true);
        checkExtension(LocalityClass.TOP,
                df.getOWLObjectMaxCardinality(2, r, noObjects), true, false);
        checkExtension(LocalityClass.TOP,
                df.getOWLObjectExactCardinality(2, r, noObjects), false, true);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1940
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalUndecidableAxiomsAreKeptInModules()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1940,"endLine":1959,"sha256":"4627ae969a2ab727bd54be8da40960500e71b1516105b3d573926660ef86dc71","assertions":3,"configuration":{}}, () => {
  const {df, IRI, additionalDatatype, OWL2Datatype, a, b, c, d, Arrays, additionalExtract, LocalityClass, Collections} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let custom = df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"));
        let definition = df.getOWLDatatypeDefinitionAxiom(custom,
                additionalDatatype(OWL2Datatype.XSD_BOOLEAN));
        let ordinary = df.getOWLSubClassOfAxiom(a, b);
        let unrelated = df.getOWLSubClassOfAxiom(c, d);
        let source = new Set<InputAxiom>(Arrays.asList(definition, ordinary, unrelated));
        // The definition cannot be decided, so it counts as non-local for every
        // signature: extraction keeps it instead of failing. A SubClassOf B is
        // only BOTTOM-non-local for {A}; under TOP, B becomes Thing.
        assertEquals(new Set(Arrays.asList(definition, ordinary)),
                additionalExtract(LocalityClass.BOTTOM, source, a));
        assertEquals(Collections.singleton(definition),
                additionalExtract(LocalityClass.TOP, source, a));
        assertEquals(Collections.singleton(definition),
                additionalExtract(LocalityClass.STAR, source, a));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:1961
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDatatypeDefinitionsAreExplicitlyRejectedInBothModes()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1961,"endLine":1972,"sha256":"3bffd346eba9c0c48e4e904efb62c42287dc0d4c21d9b051aff89ac1d9756a17","assertions":4,"configuration":{}}, () => {
  const {df, IRI, additionalDatatype, OWL2Datatype, checkAdditionalUnsupported, LocalityClass, checkBoth, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let custom = df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"));
        let definition = df.getOWLDatatypeDefinitionAxiom(custom,
                additionalDatatype(OWL2Datatype.XSD_BOOLEAN));
        checkAdditionalUnsupported(LocalityClass.BOTTOM, definition, custom);
        checkAdditionalUnsupported(LocalityClass.TOP, definition, custom);
        checkBoth(true, df.getOWLSubClassOfAxiom(a, a), a);
        checkBoth(false, df.getOWLSubClassOfAxiom(df.getOWLThing(), a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:2024
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalIsolatedAnonymousNominalAssertionIsExistentiallyValid()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":2024,"endLine":2029,"sha256":"c4090ea9d8f1d548ba51a221ba8803ff4ee4d4bfaf441eaf8a38324d146d1fb1","assertions":1,"configuration":{}}, () => {
  const {df, checkBoth, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let x = df.getOWLAnonymousIndividual("additional-isolated-witness");
        checkBoth(true, df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x), i);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java:2049
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDifferentAnonymousDataWitnessesAreNotAccidentallyIdentified()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":2049,"endLine":2060,"sha256":"958ed5931455519a2262e440c68939ada06ab8083f8e8e071d1f8dcfa46fae2f","assertions":1,"configuration":{}}, () => {
  const {df, i, p, checkAdditionalEntailment, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

        let x = df.getOWLAnonymousIndividual("additional-witness-x");
        let y = df.getOWLAnonymousIndividual("additional-witness-y");
        let anchor = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x);
        let edge = df.getOWLDataPropertyAssertionAxiom(p, y, df.getOWLLiteral(1));
        let goal = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
        checkAdditionalEntailment(false, new Set(Arrays.asList(anchor, edge)), goal);

});
