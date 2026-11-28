// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Each body preserves the source helper calls, values, statement order and assertions.
import {sourceTest, loadOntologyWithAxioms, createOWLReasoner, assertTrue, m_reasoner, m_dataFactory} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:46
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testBottomObjectPropertySubs()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":46,"endLine":52,"sha256":"25837f699cebf4ab513e985ae4616de3825318a935d67d77b96c9daf7ba58f90","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(:r :s)";
        loadOntologyWithAxioms(axioms);
        createOWLReasoner();
        assertTrue(m_reasoner.getSubObjectProperties(m_dataFactory.getOWLBottomObjectProperty(), false).isEmpty());
        assertTrue(m_reasoner.getSubObjectProperties(m_dataFactory.getOWLBottomObjectProperty(), true).isEmpty());

});

// src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java:54
sourceTest({"id":"org.semanticweb.HermiT.reasoner.OWLReasonerTest#testTopObjectPropertySupers()","file":"src/test/java/org/semanticweb/HermiT/reasoner/OWLReasonerTest.java","startLine":54,"endLine":60,"sha256":"ffc2ad261a193ae534784a9d780cab9d549333359be33f8ea18caa8e0bf08718","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
        let axioms = "SubObjectPropertyOf(:r :s)";
        loadOntologyWithAxioms(axioms);
        createOWLReasoner();
        assertTrue(m_reasoner.getSuperObjectProperties(m_dataFactory.getOWLTopObjectProperty(), false).isEmpty());
        assertTrue(m_reasoner.getSuperObjectProperties(m_dataFactory.getOWLTopObjectProperty(), true).isEmpty());

});
