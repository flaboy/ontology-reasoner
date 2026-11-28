// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadReasonerWithAxioms, assertFalse, m_reasoner, assertRegular} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:12
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testInverseAndChain()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":12,"endLine":23,"sha256":"b545322841f6483f444c8bb14ce70b07dc178d3572d1e1ed44f07ce83b6ddf84","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "ObjectPropertyAssertion(:hasFemalePartner :marriage_of_david_and_margaret :margaret) "
                + "ObjectPropertyAssertion(:hasHusband :marriage_of_david_and_margaret :david) "
                + "SubObjectPropertyOf(ObjectInverseOf(:hasWife) :isWifeOf) " +
                // "SubObjectPropertyOf(:isWifeOf ObjectInverseOf(:hasWife)) " +
                "SubObjectPropertyOf(ObjectInverseOf(:isWifeOf) :hasWife) "
                + "SubObjectPropertyOf(ObjectInverseOf(:hasHusband) :isHusbandOf) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:isHusbandOf :hasFemalePartner) :hasWife) "
                + "NegativeObjectPropertyAssertion(:isWifeOf :margaret :david) ";
        loadReasonerWithAxioms(axioms);
        assertFalse(m_reasoner.isConsistent());

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:25
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity0()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":25,"endLine":32,"sha256":"ca5a0773a02ff78cd5c26432e824b87aec2bee7563f462b3addeecb000ef5b35","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // This is not really regular according to the OWL 2 specification due
        // to the first axiom;
        // however, we simply don't care about it!
        let axioms = "SubObjectPropertyOf(:loves owl:topObjectProperty) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:pHuman owl:topObjectProperty :pCat) :loves) ";
        assertRegular(axioms, true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:34
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity1()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":34,"endLine":38,"sha256":"2c192942abbe8d5a4954736bcb3e2a33c8d1d3d7560c81fa53d88e8c293f1f1d","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(:A :B) " + "SubObjectPropertyOf(:B :C) " + "SubObjectPropertyOf(:C :D) "
                + "SubObjectPropertyOf(:D :A) ";
        assertRegular(axioms, true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:40
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity2()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":40,"endLine":43,"sha256":"e3a24a3658c21a36b3c7a46ed9d0c6c5f040abb58af4f8ba0e90842fe0572859","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R :Q) :P) " + "InverseObjectProperties(:P :Q) ";
        assertRegular(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:45
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity3()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":45,"endLine":50,"sha256":"44cb928d034773abb7ad7ea9fb013abc15bbfdae0fffca4be3ecfde5c9e89a66","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        // The following is in disagreement with FaCT++
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R ObjectInverseOf(:Q)) :P) "
                + "InverseObjectProperties(:P :Q) ";
        assertRegular(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:52
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity4()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":52,"endLine":56,"sha256":"a2246c0546f136e372a1eae5b9fde2cc7ccc7ea5b231a0563afa598daa0f072f","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R :Q :P) :P) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:P :S) :Q) " + "SubObjectPropertyOf(:Q :R) ";
        assertRegular(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:58
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity5()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":58,"endLine":63,"sha256":"e909b1b6fadbc32cd676474fd8387b9da3ca544f7c72492acde411eaba400e41","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R :Q :P) :P) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:P :S) :L) " + "SubObjectPropertyOf(:L :R) "
                + "SubObjectPropertyOf(:R :L) ";
        assertRegular(axioms, true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:65
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity6()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":65,"endLine":68,"sha256":"9cb972249ff761b45541f78146b503a0412b5986f297dbb9fd174a28597f8aca","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:P ObjectInverseOf(:P) :P) :P) ";
        assertRegular(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:70
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity7()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":70,"endLine":74,"sha256":"6aff62e5d8aaf2e0d17ba6cad17536676dc9b3058e20bcf72fe32469d5df5c7c","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "InverseObjectProperties(:P :P-) " + "SubObjectPropertyOf(ObjectPropertyChain(:L :P-) :L) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R :L) :P) ";
        assertRegular(axioms, false);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:76
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity8()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":76,"endLine":84,"sha256":"4f01a7ec8d6e72191c3f579a28327895c9fd790bc02babf082062675560d24ba","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R4 :R1) :R1) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2) :R2) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R2 :R3) :R3) "
                + "SubObjectPropertyOf(ObjectPropertyChain(:R3 :R4) :R4) " + "EquivalentObjectProperties( :R1 :R2 )"
                + "EquivalentObjectProperties( :R2 :R3 )" + "EquivalentObjectProperties( :R3 :R4 )"
                + "EquivalentObjectProperties( :R4 :R1 )";
        assertRegular(axioms, true);

});

// src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java:86
sourceTest({"id":"org.semanticweb.HermiT.reasoner.RIATest#testRIARegularity9()","file":"src/test/java/org/semanticweb/HermiT/reasoner/RIATest.java","startLine":86,"endLine":90,"sha256":"ed2ca5ef33c8b98680ba6b86e62ddccfe7ed8a358f7391f786a7bda18f2c81ff","assertions":1,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(ObjectPropertyChain(:R1 :R2 :R3) :R) "
                + "EquivalentObjectProperties( :R2 :R )";
        assertRegular(axioms, false);

});
