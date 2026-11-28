// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, loadOntologyWithAxioms, assertStructuralContainsAll, getDLClauses, readSourceStructuralControl, sourceKeyClausifier, sourceKeyFactory, IRI, assertTrue} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/structural/ClausificationTest.java:33
sourceTest({"id":"org.semanticweb.HermiT.structural.ClausificationTest#testAsymmetry()","file":"src/test/java/org/semanticweb/HermiT/structural/ClausificationTest.java","startLine":33,"endLine":45,"sha256":"1d0e8718000e0cc048cd79787203c8727c558d3a4e8653ae84fe9c339791d462","assertions":1,"configuration":{}}, () => {
        let axioms = "Declaration(ObjectProperty(:as))"
                + "Declaration(ObjectProperty(:as))"
                + "Declaration(NamedIndividual(:a))"
                + "Declaration(NamedIndividual(:b))"
                + "AsymmetricObjectProperty(:as)"
                + "SubObjectPropertyOf(:r :as)"
                + "ObjectPropertyAssertion(:r :a :b)"
                + "ObjectPropertyAssertion(:as :b :a)";
        loadOntologyWithAxioms(axioms);
        assertStructuralContainsAll("testAsymmetry",getDLClauses(),readSourceStructuralControl("res/asymmetry-control.txt"));

});

// src/test/java/org/semanticweb/HermiT/structural/ClausificationTest.java:47
sourceTest({"id":"org.semanticweb.HermiT.structural.ClausificationTest#testHasKeys()","file":"src/test/java/org/semanticweb/HermiT/structural/ClausificationTest.java","startLine":47,"endLine":76,"sha256":"438cc9f6b5f42e7429b6b4ac448f645eff08ca25bd291e1d4722e61f97e00093","assertions":13,"configuration":{}}, () => {
        let clausifier = sourceKeyClausifier;
        let key = sourceKeyFactory.getOWLHasKeyAxiom(sourceKeyFactory.getOWLClass(IRI.create("int:C_test")),
                sourceKeyFactory.getOWLObjectProperty(IRI.create("int:r_test")),
                sourceKeyFactory.getOWLDataProperty(IRI.create("int:dp_test")));
        let clause = clausifier.clausifyKey(key);
        let bAtoms = new Set<string>();
        bAtoms.add("<internal:nam#Named>(X1)");
        bAtoms.add("<internal:nam#Named>(X2)");
        bAtoms.add("<int:C_test>(X1)");
        bAtoms.add("<int:C_test>(X2)");
        bAtoms.add("<int:r_test>(X1,Y1)");
        bAtoms.add("<int:r_test>(X2,Y1)");
        bAtoms.add("<internal:nam#Named>(Y1)");
        bAtoms.add("<int:dp_test>(X1,Y2)");
        bAtoms.add("<int:dp_test>(X2,Y3)");
        assertTrue(bAtoms.size == clause.getBodyLength());
        for (let i = 0; i < clause.getBodyLength(); i++) {
            let string = clause.getBodyAtom(i).toString();
            assertTrue(bAtoms.has(string), string);
        }
        let hAtoms = new Set<string>();
        hAtoms.add("X1 == X2");
        hAtoms.add("Y2 != Y3");
        assertTrue(hAtoms.size == clause.getHeadLength());
        for (let i = 0; i < clause.getHeadLength(); i++) {
            assertTrue(hAtoms.has(clause.getHeadAtom(i).toString()));
        }

});
