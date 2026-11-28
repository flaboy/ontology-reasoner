// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; BSD-3-Clause (Arnaud Bailly; see THIRD_PARTY_NOTICES.md).
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, SourceAutomaton, SourceTransition, SourceEpsilonRemover, assertTrue, assertAutomataNoEpsilon, SourceAutomatonReducer} from "../../support/harness.ts";

// src/test/java/rationals/EpsilonRemoverTest.java:52
sourceTest({"id":"rationals.EpsilonRemoverTest#testEpsilon()","file":"src/test/java/rationals/EpsilonRemoverTest.java","startLine":52,"endLine":69,"sha256":"f1a385ab2f6162e806b14be1d6e3f94e573b1d3b8b4a7a7dabddb00343c013bf","assertions":2,"configuration":{}}, () => {
        let a = new SourceAutomaton();
        let s1 = a.addState(true, false);
        let s2 = a.addState(false, false);
        let s3 = a.addState(false, true);
        a.addTransition(new SourceTransition(s1, null, s1), null);
        a.addTransition(new SourceTransition(s1, "a", s2), null);
        a.addTransition(new SourceTransition(s2, null, s3), null);
        a.addTransition(new SourceTransition(s3, null, s1), null);
        a.addTransition(new SourceTransition(s3, "b", s3), null);
        let b = new SourceEpsilonRemover().transform(a);
        assertTrue(!b.alphabet().contains(null));
        /* check there is no transition with null labels */
        let s = b.delta();
        assertAutomataNoEpsilon(s);

        b = new SourceAutomatonReducer().transform(b);

});

// src/test/java/rationals/EpsilonRemoverTest.java:71
sourceTest({"id":"rationals.EpsilonRemoverTest#testEpsilon2()","file":"src/test/java/rationals/EpsilonRemoverTest.java","startLine":71,"endLine":87,"sha256":"c20cd16100a43c8edc609d8854d8212e499d1aa08cf5d8dce995c7616c076a10","assertions":2,"configuration":{}}, () => {
        let a = new SourceAutomaton();
        let s1 = a.addState(true, false);
        let s2 = a.addState(false, false);
        let s3 = a.addState(false, true);
        a.addTransition(new SourceTransition(s1, null, s2), null);
        a.addTransition(new SourceTransition(s1, "a", s2), null);
        a.addTransition(new SourceTransition(s2, "a", s3), null);
        a.addTransition(new SourceTransition(s3, null, s2), null);
        let b = new SourceEpsilonRemover().transform(a);
        assertTrue(!b.alphabet().contains(null));
        /* check there is no transition with null labels */
        let s = b.delta();
        assertAutomataNoEpsilon(s);

        b = new SourceAutomatonReducer().transform(b);

});

// src/test/java/rationals/EpsilonRemoverTest.java:89
sourceTest({"id":"rationals.EpsilonRemoverTest#testEpsilon3()","file":"src/test/java/rationals/EpsilonRemoverTest.java","startLine":89,"endLine":102,"sha256":"510bb108c1775479436771f47e6ce015d2809b19ee00325dea9ed5ed720e8a5d","assertions":2,"configuration":{}}, () => {
        let a = new SourceAutomaton();
        let s1 = a.addState(true, false);
        let s2 = a.addState(false, false);
        let s3 = a.addState(false, true);
        a.addTransition(new SourceTransition(s1, "a", s2), null);
        a.addTransition(new SourceTransition(s2, null, s3), null);
        let b = new SourceEpsilonRemover().transform(a);
        assertTrue(!b.alphabet().contains(null));
        /* check there is no transition with null labels */
        let s = b.delta();
        assertAutomataNoEpsilon(s);
        b = new SourceAutomatonReducer().transform(b);

});
