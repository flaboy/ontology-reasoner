// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; BSD-3-Clause (Arnaud Bailly; see THIRD_PARTY_NOTICES.md).
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, assertTrue, assertAutomataEquals, sourceAutomataFixture, SourceConcurrentModificationError, sourceSequenceFail, SourceNoSuchElementError, SourceAutomataSet, type SourceAutomatonState} from "../../support/harness.ts";

// src/test/java/rationals/StateFactoryTest.java:61
sourceTest({"id":"rationals.StateFactoryTest#testIterator()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":61,"endLine":69,"sha256":"48425abec1237711f2308f908f2ae737b793f7cf859bb9e410fcfb0d5fa65f04","assertions":11,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.initials();
        let i = 0;
        for (let it = s.iterator(); it.hasNext(); i++) {
            let st = it.next();
            assertTrue(st.isInitial());
        }
        assertAutomataEquals(10, i);

});

// src/test/java/rationals/StateFactoryTest.java:71
sourceTest({"id":"rationals.StateFactoryTest#testIteratorConcur()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":71,"endLine":84,"sha256":"b9bcec092e600c10f9b1bf0a0cc55b2a1ba69c75949ced4a6c15d3fd3bfb86f4","assertions":0,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.initials();
        let i = 0;
        for (let it = s.iterator(); it.hasNext(); i++) {
            try {
                it.next();
            } catch (ccm) { if (!(ccm instanceof SourceConcurrentModificationError)) throw ccm;
                return;
            }
            if (i == 5)
                a.addState(true, false);
        }
        sourceSequenceFail("Should have thrown concurrent modification exception");

});

// src/test/java/rationals/StateFactoryTest.java:86
sourceTest({"id":"rationals.StateFactoryTest#testIteratorNoSuchElement()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":86,"endLine":97,"sha256":"650860574949fd8fc7e25a6963daea43d8c77d991e561479ca7867d645d09805","assertions":0,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.initials();
        let it:ReturnType<SourceAutomataSet<SourceAutomatonState>['iterator']>;
        for (it = s.iterator(); it.hasNext();) {
            it.next();
        }
        try {
            it.next();
            sourceSequenceFail("Should have thrown no such element exception");
        } catch (nse) { if (!(nse instanceof SourceNoSuchElementError)) throw nse;
        }

});

// src/test/java/rationals/StateFactoryTest.java:99
sourceTest({"id":"rationals.StateFactoryTest#testSetAdd()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":99,"endLine":106,"sha256":"3a1c9fe5d36d851b19135b393935a75b3b8ef5af951cb0fff27ae6de296bbd35","assertions":2,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.getStateFactory().stateSet();
        let st = a.addState(true, true);
        let s2 = a.addState(false, false);
        s.add(st);
        assertTrue(s.contains(st));
        assertTrue(!s.contains(s2));

});

// src/test/java/rationals/StateFactoryTest.java:108
sourceTest({"id":"rationals.StateFactoryTest#testSetAddAll()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":108,"endLine":114,"sha256":"5f7e2be29a98cc4cfa7ab1174881b1639457fdd5a8e21fe43333a8c880bc56f2","assertions":10,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.getStateFactory().stateSet();
        let i = a.initials();
        s.addAll(i);
        for (let it = i.iterator(); it.hasNext();)
            assertTrue(s.contains(it.next()));

});

// src/test/java/rationals/StateFactoryTest.java:116
sourceTest({"id":"rationals.StateFactoryTest#testClear()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":116,"endLine":120,"sha256":"adf5e5d00bf25f920509d84b51b876263028da65903e61c9eed485c9abd3b2d9","assertions":1,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.terminals();
        s.clear();
        assertTrue(s.isEmpty());

});

// src/test/java/rationals/StateFactoryTest.java:122
sourceTest({"id":"rationals.StateFactoryTest#testContainsAll()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":122,"endLine":128,"sha256":"99a2acc29b4ca96ffebd7c1e15adf7e727a2218909fd487aeafa316c09891204","assertions":1,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.getStateFactory().stateSet();
        let i = a.initials();
        s.addAll(i);
        s.addAll(a.terminals());
        assertTrue(s.containsAll(a.initials()) && s.containsAll(a.terminals()));

});

// src/test/java/rationals/StateFactoryTest.java:130
sourceTest({"id":"rationals.StateFactoryTest#testEquals()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":130,"endLine":135,"sha256":"ed8a09deb0fd6382b9df3083cfecefe7e27dd2d520e843a7b6bfe504e4216463","assertions":1,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.getStateFactory().stateSet();
        let i = a.initials();
        s.addAll(i);
        assertAutomataEquals(s,i);

});

// src/test/java/rationals/StateFactoryTest.java:137
sourceTest({"id":"rationals.StateFactoryTest#testRemove()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":137,"endLine":147,"sha256":"ff1387bc13e6e6920cb07b6ce84986ce3bd63c90564d3f710ec9df8742afa10f","assertions":10,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.getStateFactory().stateSet();
        let i = a.initials();
        s.addAll(i);
        let it = i.iterator();
        let st = it.next();
        s.remove(st);
        while (it.hasNext())
            assertTrue(s.contains(it.next()));
        assertTrue(!s.contains(st));

});

// src/test/java/rationals/StateFactoryTest.java:149
sourceTest({"id":"rationals.StateFactoryTest#testRemoveAll()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":149,"endLine":155,"sha256":"426aa276f86962354b4785fcd71ed32bb9bf22190ee0d43f4cbf8a239735c8b9","assertions":0,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.states();
        s.removeAll(a.initials());
        for (let it = s.iterator(); it.hasNext();)
            if (it.next().isInitial())
                sourceSequenceFail("Not removed all initial states");

});

// src/test/java/rationals/StateFactoryTest.java:157
sourceTest({"id":"rationals.StateFactoryTest#testRetainAll()","file":"src/test/java/rationals/StateFactoryTest.java","startLine":157,"endLine":162,"sha256":"1562969425f083b0b30d24abb580c1d3c685873d207a697dfbab3fb43ef5f464","assertions":1,"configuration":{}}, () => {
 const {a}=sourceAutomataFixture("rationals.StateFactoryTest");

        let s = a.initials();
        s.retainAll(a.terminals());
        /* should contain state 0 and 3000 */
        assertAutomataEquals(2,s.size());

});
