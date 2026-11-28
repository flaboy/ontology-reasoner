// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, assertSimple} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java:10
sourceTest({"id":"org.semanticweb.HermiT.reasoner.SimpleRolesTest#testSimpleRoles1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java","startLine":10,"endLine":14,"sha256":"4ab8aae14dad6505f982ee50c59ea1cea04c6402bb3fa96941eb0543973d0490","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "TransitiveObjectProperty(:R) " + "SubObjectPropertyOf(:R :P) "
                + "SubClassOf(:C ObjectMinCardinality(2 :P))";
        assertSimple(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java:16
sourceTest({"id":"org.semanticweb.HermiT.reasoner.SimpleRolesTest#testSimpleRoles2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java","startLine":16,"endLine":20,"sha256":"8df2c812b7ef49320415b175e04ef982f831e378e03e75e57d4e749052361652","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R :Q) :R) " + "SubObjectPropertyOf(:R :P) "
                + "SubClassOf(:C ObjectMaxCardinality(2 :P))";
        assertSimple(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java:22
sourceTest({"id":"org.semanticweb.HermiT.reasoner.SimpleRolesTest#testSimpleRoles3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java","startLine":22,"endLine":26,"sha256":"9d40d098b00eefd84dfd64e8b7944e870c05f7f94949d998b46a0bf2568b1065","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R :Q) :R) " + "SubObjectPropertyOf(:R :S) "
                + "InverseObjectProperties(:S :S-) " + "SubClassOf(:C ObjectMaxCardinality(2 :S-))";
        assertSimple(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java:28
sourceTest({"id":"org.semanticweb.HermiT.reasoner.SimpleRolesTest#testSimpleRoles4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/SimpleRolesTest.java","startLine":28,"endLine":33,"sha256":"f0ad245412ed55bab9afe458113748411b1c56483e41d17fa8ceafe0c22d441f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "TransitiveObjectProperty(:R-) " + "SubObjectPropertyOf(:R :P) " + "SubObjectPropertyOf(:P :S) "
                + "InverseObjectProperties(:R :R-) " + "InverseObjectProperties(:S :S-) "
                + "SubClassOf(:C ObjectMaxCardinality(2 :S-))";
        assertSimple(axioms, false);

});
