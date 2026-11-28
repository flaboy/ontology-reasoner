// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceTupleFixture, assertEquals, sourceStringRows, sourceRowAt} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/TupleIndexTest.java:14
sourceTest({"id":"org.semanticweb.HermiT.tableau.TupleIndexTest#testIndex1()","file":"src/test/java/org/semanticweb/HermiT/tableau/TupleIndexTest.java","startLine":14,"endLine":45,"sha256":"5cf16f2ba77b25ba2085abca90556f6b546c59597b63421e40fb8fa15c31f2e4","assertions":16,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {S, I, addTuple, removeTuple, assertRetrieval}=sourceTupleFixture("org.semanticweb.HermiT.tableau.TupleIndexTest");

        assertRetrieval(S(), I());

        addTuple(1, S("a", "b", "c"));
        assertRetrieval(S("a"), I(1));
        assertRetrieval(S("a", "b"), I(1));

        addTuple(2, S("a", "b", "d"));
        assertRetrieval(S("a"), I(1, 2));
        assertRetrieval(S("a", "b"), I(1, 2));

        addTuple(3, S("a", "b", "c"));
        assertRetrieval(S("a"), I(2, 1));
        assertRetrieval(S("a", "b"), I(2, 1));
        assertRetrieval(S("a", "b", "c"), I(1));

        addTuple(4, S("c", "b", "d"));
        assertRetrieval(S(), I(2, 1, 4));
        assertRetrieval(S("a"), I(2, 1));
        assertRetrieval(S("a", "b"), I(2, 1));
        assertRetrieval(S("a", "b", "c"), I(1));
        assertRetrieval(S("f"), I());

        removeTuple(S("a", "b", "d"));
        assertRetrieval(S(), I(1, 4));

        removeTuple(S("a", "b", "c"));
        assertRetrieval(S(), I(4));

        removeTuple(S("c", "b", "d"));
        assertRetrieval(S(), I());

});

// src/test/java/org/semanticweb/HermiT/tableau/TupleIndexTest.java:47
sourceTest({"id":"org.semanticweb.HermiT.tableau.TupleIndexTest#testIndex2()","file":"src/test/java/org/semanticweb/HermiT/tableau/TupleIndexTest.java","startLine":47,"endLine":62,"sha256":"9c28f2d883671793a6c0582663eb7f15fa7054a97d474131b1ad3f7e101accad","assertions":10002,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {S, I, addTuple, removeTuple, assertRetrieval}=sourceTupleFixture("org.semanticweb.HermiT.tableau.TupleIndexTest");

        let tuples=sourceStringRows(10000,3);
        let tupleIndexes=new Array<number>(tuples.length).fill(0);
        for (let index= 0; index < tuples.length; index++) {
            sourceRowAt(tuples,index)[0] = String(index % 300);
            sourceRowAt(tuples,index)[1] = String(index % 3000);
            sourceRowAt(tuples,index)[2] = String(index);
            tupleIndexes[index] = index;
        }
        for (let index= 0; index < tuples.length; index++)
            addTuple(index, sourceRowAt(tuples,index));
        assertRetrieval(S(), tupleIndexes);
        for (let index= 0; index < tuples.length; index++)
            assertEquals(index, removeTuple(sourceRowAt(tuples,index)));
        assertRetrieval(S(), I());

});
