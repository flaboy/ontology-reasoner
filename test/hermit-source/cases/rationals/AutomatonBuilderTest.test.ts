// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; BSD-3-Clause (Arnaud Bailly; see THIRD_PARTY_NOTICES.md).
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, SourceAutomaton, assertAutomataSame, assertAutomataEquals} from "../../support/harness.ts";

// src/test/java/rationals/AutomatonBuilderTest.java:8
sourceTest({"id":"rationals.AutomatonBuilderTest#testStateLabellingYieldUniqueStates()","file":"src/test/java/rationals/AutomatonBuilderTest.java","startLine":8,"endLine":15,"sha256":"d0ac17b0fd8b8ae5d44a482b947baa9cdd7c9f531f8917eaf6f02a126c0873f4","assertions":2,"configuration":{}}, () => {
        let a = new SourceAutomaton();
        let s = a.state("init");
        let s2 = a.state("init");
        assertAutomataSame(s, s2, "should be same object");
        assertAutomataEquals(s, s2, "objects should be equals");

});
