// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceModuleFeatureFixture, assertEquals, assertTrue, assertFalse} from "../../../../../../support/harness.ts";

// src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java:118
sourceTest({"id":"org.semanticweb.owlapi.modularity.comparison.ModuleExtractorFeatureHermitTest#modularitySyntacticReturnsExactlyTheNonLocalAxioms()","file":"src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java","startLine":118,"endLine":127,"sha256":"0c67557f72b85c80987fda15842bc5ccf195f6ecf0d1886d4a5a47e110c8fd3a","assertions":1,"configuration":{}}, () => {
const {LOGICAL,ASSERT_I,DIFFERENT,probe}=sourceModuleFeatureFixture();
const module=probe(false);
assertEquals(new Set([LOGICAL,ASSERT_I,DIFFERENT]),module);

});

// src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java:129
sourceTest({"id":"org.semanticweb.owlapi.modularity.comparison.ModuleExtractorFeatureHermitTest#modularitySemanticReturnsExactlyTheNonLocalAxioms()","file":"src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java","startLine":129,"endLine":141,"sha256":"0a5d45708fe1dde60d4cbe267fbf7af6deb98dc56e6b8ae12245dafc1b20cc65","assertions":1,"configuration":{}}, () => {
const {LOGICAL,ASSERT_I,DIFFERENT,probe}=sourceModuleFeatureFixture();
const module=probe(true);
assertEquals(new Set([LOGICAL,ASSERT_I,DIFFERENT]),module);

});

// src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java:143
sourceTest({"id":"org.semanticweb.owlapi.modularity.comparison.ModuleExtractorFeatureHermitTest#manchesterSegmenterEnrichesWithDeclarationsAndAnnotations()","file":"src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java","startLine":143,"endLine":153,"sha256":"da1375e39032abf23487345263de7880bc709c5d1e39534d463034019597c37d","assertions":3,"configuration":{}}, () => {
const {DECL_A,LABEL_A,LABEL_C,probeManchester}=sourceModuleFeatureFixture();
const module=probeManchester();
assertTrue(module.has(DECL_A));
assertTrue(module.has(LABEL_A));
assertFalse(module.has(LABEL_C));

});

// src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java:155
sourceTest({"id":"org.semanticweb.owlapi.modularity.comparison.ModuleExtractorFeatureHermitTest#manchesterSegmenterWithoutEnrichment()","file":"src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java","startLine":155,"endLine":162,"sha256":"bc5b6a9e6acba2499e5900de514799fa1e294a9ccad4e27961cf88d6df6f6ef8","assertions":0,"configuration":{},"sourceObservation":"manchester-segmenter (skip annotations)"}, () => {
const {probeManchester}=sourceModuleFeatureFixture();
probeManchester(true);

});

// src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java:164
sourceTest({"id":"org.semanticweb.owlapi.modularity.comparison.ModuleExtractorFeatureHermitTest#owlapitoolsDecomposer()","file":"src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java","startLine":164,"endLine":173,"sha256":"f5b8dbbb905a4ee4415d267dde1629302f4bc46aebc0d9afeb40d0bf1adfdfba","assertions":0,"configuration":{},"sourceObservation":"owlapitools-decomposer"}, () => {
const {probeTools}=sourceModuleFeatureFixture();
probeTools();

});

// src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java:175
sourceTest({"id":"org.semanticweb.owlapi.modularity.comparison.ModuleExtractorFeatureHermitTest#factPlusPlusModularizer()","file":"src/test/java/org/semanticweb/owlapi/modularity/comparison/ModuleExtractorFeatureHermitTest.java","startLine":175,"endLine":191,"sha256":"8aff2a0dddeadd36b99e1ae67946e30e8e81e1794aeec9cd9c82e483acce5c76","assertions":0,"configuration":{},"sourceObservation":"factplusplusad-modularizer"}, () => {
const {probeFact}=sourceModuleFeatureFixture();
probeFact();

});
