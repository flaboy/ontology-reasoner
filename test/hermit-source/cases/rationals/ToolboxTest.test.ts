// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; BSD-3-Clause (Arnaud Bailly; see THIRD_PARTY_NOTICES.md).
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, SourceAutomaton, SourceTransition, sourceEpsilonToolBox, assertTrue} from "../../support/harness.ts";

// src/test/java/rationals/ToolboxTest.java:50
sourceTest({"id":"rationals.ToolboxTest#testClosure1()","file":"src/test/java/rationals/ToolboxTest.java","startLine":50,"endLine":66,"sha256":"dc09a31100ee40e762c66e6bbbd8dd5783b8c8a8c18c6f26873068601e122416","assertions":3,"configuration":{}}, () => {
        let a = new SourceAutomaton();
        let s1 = a.addState(true, false);
        let s2 = a.addState(false, false);
        let s3 = a.addState(false, true);
        a.addTransition(new SourceTransition(s1, null, s1), null);
        a.addTransition(new SourceTransition(s1, "a", s2), null);
        a.addTransition(new SourceTransition(s2, null, s3), null);
        a.addTransition(new SourceTransition(s3, null, s1), null);
        a.addTransition(new SourceTransition(s3, "b", s3), null);
        let st = a.getStateFactory().stateSet();
        st.add(s2);
        let r = sourceEpsilonToolBox.epsilonClosure(st, a);
        assertTrue(r.contains(s1));
        assertTrue(r.contains(s3));
        assertTrue(r.contains(s2));

});
