// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceTupleFixture, assertEquals, sourceStringRows, sourceRowAt} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/TupleTableFullIndexTest.java:13
sourceTest({"id":"org.semanticweb.HermiT.tableau.TupleTableFullIndexTest#testIndex()","file":"src/test/java/org/semanticweb/HermiT/tableau/TupleTableFullIndexTest.java","startLine":13,"endLine":40,"sha256":"fb70afcf99e387b7a897f184d7d517586beee9adeb8a7fe34bd472d37c212275","assertions":21,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_index, T, assertAdd}=sourceTupleFixture("org.semanticweb.HermiT.tableau.TupleTableFullIndexTest");

        assertAdd(0, "a", "b");
        assertAdd(1, "b", "c");
        assertAdd(2, "c", "d");
        assertAdd(0, "a", "b");

        assertEquals(0, m_index.getTupleIndex(T("a", "b")));
        assertEquals(1, m_index.getTupleIndex(T("b", "c")));
        assertEquals(2, m_index.getTupleIndex(T("c", "d")));

        m_index.removeTuple(1);
        assertEquals(0, m_index.getTupleIndex(T("a", "b")));
        assertEquals(-1, m_index.getTupleIndex(T("b", "c")));
        assertEquals(2, m_index.getTupleIndex(T("c", "d")));

        assertAdd(3, "e", "f");
        assertEquals(0, m_index.getTupleIndex(T("a", "b")));
        assertEquals(-1, m_index.getTupleIndex(T("b", "c")));
        assertEquals(2, m_index.getTupleIndex(T("c", "d")));
        assertEquals(3, m_index.getTupleIndex(T("e", "f")));

        assertAdd(4, "g", "h");
        assertEquals(0, m_index.getTupleIndex(T("a", "b")));
        assertEquals(-1, m_index.getTupleIndex(T("b", "c")));
        assertEquals(2, m_index.getTupleIndex(T("c", "d")));
        assertEquals(3, m_index.getTupleIndex(T("e", "f")));
        assertEquals(4, m_index.getTupleIndex(T("g", "h")));

});

// src/test/java/org/semanticweb/HermiT/tableau/TupleTableFullIndexTest.java:42
sourceTest({"id":"org.semanticweb.HermiT.tableau.TupleTableFullIndexTest#testLotsOfData()","file":"src/test/java/org/semanticweb/HermiT/tableau/TupleTableFullIndexTest.java","startLine":42,"endLine":54,"sha256":"713105495ac8390ecd47aeb0fbbef4b2905610bdd00a278252886abe102e30c4","assertions":80001,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_index, T, assertAdd}=sourceTupleFixture("org.semanticweb.HermiT.tableau.TupleTableFullIndexTest");

        let tuples=sourceStringRows(40000);
        for (let index= 0; index < tuples.length; index++)
            tuples[index] = [ "a" + index, "b" + index ];

        for (let tupleIndex= 0; tupleIndex < tuples.length; tupleIndex++)
            assertAdd(tupleIndex, sourceRowAt(tuples,tupleIndex));

        for (let tupleIndex= 0; tupleIndex < tuples.length; tupleIndex++)
            assertEquals(tupleIndex, m_index.getTupleIndex(sourceRowAt(tuples,tupleIndex)));

        assertEquals(-1, m_index.getTupleIndex(T("e", "f")));

});
