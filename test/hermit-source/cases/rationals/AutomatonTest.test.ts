// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; BSD-3-Clause (Arnaud Bailly; see THIRD_PARTY_NOTICES.md).
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, assertTrue, sourceAutomataFixture, SourceAutomataSet, SourceTransition, sourceAutomataStateAt} from "../../support/harness.ts";

// src/test/java/rationals/AutomatonTest.java:76
sourceTest({"id":"rationals.AutomatonTest#testAddState()","file":"src/test/java/rationals/AutomatonTest.java","startLine":76,"endLine":81,"sha256":"8c4c2f02d3d72ed07ed17d90a9fe43ce3c23e34257900b1864e781687fff5536","assertions":3,"configuration":{}}, () => {
 const {automaton}=sourceAutomataFixture("rationals.AutomatonTest");

        let s = automaton.addState(false, false);
        assertTrue(automaton.states().contains(s));
        assertTrue(!automaton.initials().contains(s));
        assertTrue(!automaton.terminals().contains(s));

});

// src/test/java/rationals/AutomatonTest.java:83
sourceTest({"id":"rationals.AutomatonTest#testAlphabet()","file":"src/test/java/rationals/AutomatonTest.java","startLine":83,"endLine":90,"sha256":"a28ee5630ee9704ef8c02f5cc480b10729b8a15393f8fe0aca76f87445ac74bd","assertions":1,"configuration":{}}, () => {
 const {automaton, ss}=sourceAutomataFixture("rationals.AutomatonTest");

        let alph = SourceAutomataSet.owned<string>();
        alph.add("a");
        alph.add("b");
        alph.add("c");
        automaton.addTransition(new SourceTransition(sourceAutomataStateAt(ss,0), "c", sourceAutomataStateAt(ss,3)), null);
        assertTrue(automaton.alphabet().equals(alph));

});

// src/test/java/rationals/AutomatonTest.java:92
sourceTest({"id":"rationals.AutomatonTest#testStates()","file":"src/test/java/rationals/AutomatonTest.java","startLine":92,"endLine":95,"sha256":"581d622738127233c1f5852eb91efd18331c2012232bb6a559eeacaeda2dc13b","assertions":1,"configuration":{}}, () => {
 const {automaton}=sourceAutomataFixture("rationals.AutomatonTest");

        let s = automaton.addState(false, false);
        assertTrue(automaton.states().contains(s) && automaton.states().size() == 6);

});

// src/test/java/rationals/AutomatonTest.java:97
sourceTest({"id":"rationals.AutomatonTest#testInitials()","file":"src/test/java/rationals/AutomatonTest.java","startLine":97,"endLine":102,"sha256":"4ccfb481d489b12ce78227d603c399f1a20c003f6282aca203aa3ab813c254cd","assertions":3,"configuration":{}}, () => {
 const {automaton}=sourceAutomataFixture("rationals.AutomatonTest");

        let s = automaton.addState(true, false);
        assertTrue(automaton.states().contains(s));
        assertTrue(automaton.initials().contains(s));
        assertTrue(!automaton.terminals().contains(s));

});

// src/test/java/rationals/AutomatonTest.java:104
sourceTest({"id":"rationals.AutomatonTest#testTerminals()","file":"src/test/java/rationals/AutomatonTest.java","startLine":104,"endLine":109,"sha256":"4b58f85951c073a0cf3c332e4203a40ef8aaba7d1502455a4601caf0ac320cd7","assertions":3,"configuration":{}}, () => {
 const {automaton}=sourceAutomataFixture("rationals.AutomatonTest");

        let s = automaton.addState(false, true);
        assertTrue(automaton.states().contains(s));
        assertTrue(!automaton.initials().contains(s));
        assertTrue(automaton.terminals().contains(s));

});

// src/test/java/rationals/AutomatonTest.java:114
sourceTest({"id":"rationals.AutomatonTest#testAccessibleStates()","file":"src/test/java/rationals/AutomatonTest.java","startLine":114,"endLine":122,"sha256":"01597ade81b809c67d480c859c6b647f559d9f280baffa17a1b1bf936f7f4371","assertions":1,"configuration":{}}, () => {
 const {automaton, ss}=sourceAutomataFixture("rationals.AutomatonTest");

        let s5 = automaton.addState(false, false);
        let s6 = automaton.addState(false, false);
        automaton.addTransition(new SourceTransition(sourceAutomataStateAt(ss,0), "c", s5), null);
        automaton.addTransition(new SourceTransition(s5, "c", s6), null);
        automaton.addTransition(new SourceTransition(s6, "a", s5), null);
        let acc = automaton.accessibleStates();
        assertTrue(acc.contains(s5) && acc.contains(s6));

});

// src/test/java/rationals/AutomatonTest.java:127
sourceTest({"id":"rationals.AutomatonTest#testCoAccessibleStates()","file":"src/test/java/rationals/AutomatonTest.java","startLine":127,"endLine":135,"sha256":"a8fbea74fa8f7edc1a89e3f83fe65ddb8f948dafe39ffffcd76339d18ec352b9","assertions":1,"configuration":{}}, () => {
 const {automaton, ss}=sourceAutomataFixture("rationals.AutomatonTest");

        let s5 = automaton.addState(false, false);
        let s6 = automaton.addState(false, false);
        automaton.addTransition(new SourceTransition(s5, "c", sourceAutomataStateAt(ss,4)), null);
        automaton.addTransition(new SourceTransition(s6, "c", s5), null);
        automaton.addTransition(new SourceTransition(s5, "a", s6), null);
        let acc = automaton.coAccessibleStates();
        assertTrue(acc.contains(s5) && acc.contains(s6));

});

// src/test/java/rationals/AutomatonTest.java:137
sourceTest({"id":"rationals.AutomatonTest#testAccessibleAndCoAccessibleStates()","file":"src/test/java/rationals/AutomatonTest.java","startLine":137,"endLine":146,"sha256":"e674b861f9ed4ca3f867120c5756c2f88730fcff2c68053e01f4cae3ecb09da4","assertions":2,"configuration":{}}, () => {
 const {automaton, ss}=sourceAutomataFixture("rationals.AutomatonTest");

        let acc = automaton.accessibleAndCoAccessibleStates();
        let s5 = automaton.addState(false, false);
        let s6 = automaton.addState(false, false);
        automaton.addTransition(new SourceTransition(sourceAutomataStateAt(ss,0), "c", s5), null);
        automaton.addTransition(new SourceTransition(s5, "c", s6), null);
        automaton.addTransition(new SourceTransition(s6, "a", s5), null);
        assertTrue(automaton.states().containsAll(acc));
        assertTrue(!acc.contains(s5) && !acc.contains(s6));

});
