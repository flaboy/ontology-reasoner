// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; BSD-3-Clause (Arnaud Bailly; see THIRD_PARTY_NOTICES.md).
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, SourceAutomatonStar, assertTrue, SourceContainsEpsilon, sourceAutomataFixture} from "../../../support/harness.ts";

// src/test/java/rationals/transformations/StarTest.java:65
sourceTest({"id":"rationals.transformations.StarTest#test()","file":"src/test/java/rationals/transformations/StarTest.java","startLine":65,"endLine":69,"sha256":"ec5cfe85353b8c6beec18f88bfeda8ad5b2a30cf324878c24cca91613d753207","assertions":1,"configuration":{}}, () => {
 const {automaton}=sourceAutomataFixture("rationals.transformations.StarTest");

        let star = new SourceAutomatonStar();
        let b = star.transform(automaton);
        assertTrue(new SourceContainsEpsilon().test(b));

});
