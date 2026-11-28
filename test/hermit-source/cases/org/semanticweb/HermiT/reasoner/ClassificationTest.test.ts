// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadReasonerFromResource, assertHierarchies} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java:10
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ClassificationTest#testWine()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java","startLine":10,"endLine":13,"sha256":"a50c9de02ea52442ba75503b7b0ff4b4f4747ef4c365de5352981d40fe0305fb","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadReasonerFromResource("res/wine.xml");
        assertHierarchies("res/wine.xml.txt");

});

// src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java:15
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ClassificationTest#testGalenIansFullUndoctored()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java","startLine":15,"endLine":18,"sha256":"1e4e768d629b8592b8aabf95d42243d2237cb7fe7ea1b420c2b21b4c707127d1","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadReasonerFromResource("res/galen-ians-full-undoctored.xml");
        assertHierarchies("res/galen-ians-full-undoctored.xml.txt");

});

// src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java:20
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ClassificationTest#testPizza()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java","startLine":20,"endLine":23,"sha256":"62168f0b2d57341ed0c6c2cd75b77edf682fc3c67a4e3f2a31199dcec4a311e8","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadReasonerFromResource("res/pizza.xml");
        assertHierarchies("res/pizza.xml.txt");

});

// src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java:25
sourceTest({"id":"org.semanticweb.HermiT.reasoner.ClassificationTest#testPropreo()","file":"src/test/java/org/semanticweb/HermiT/reasoner/ClassificationTest.java","startLine":25,"endLine":28,"sha256":"ff3040d1aceb1a810c805ae63e5b08eee9fadbacb4c13ac336d9c58f8389d4ea","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        loadReasonerFromResource("res/propreo.xml");
        assertHierarchies("res/propreo.xml.txt");

});
