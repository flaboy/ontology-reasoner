// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadReasonerFromResource, assertHierarchies} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/ClassificationIndividualReuseTest.java:10
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ClassificationIndividualReuseTest#testDolce()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ClassificationIndividualReuseTest.java","startLine":10,"endLine":13,"sha256":"557f32f456cde5329b847e3283b4dd306c4d62668dafa71859cd1747b6eee8aa","assertions":1,"configuration":{"throwInconsistentOntologyException":false,"existentialStrategyType":"INDIVIDUAL_REUSE"}}, () => {
        loadReasonerFromResource("res/dolce_all.xml");
        assertHierarchies("res/dolce_all.xml.txt");

});
