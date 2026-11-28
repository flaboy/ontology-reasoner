// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceInternalsFixture, assertTrue, sourceInternalsTuple} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/DLClauseEvaluationTest.java:60
sourceTest({"id":"org.semanticweb.HermiT.tableau.DLClauseEvaluationTest#testEvaluator()","file":"src/test/java/org/semanticweb/HermiT/tableau/DLClauseEvaluationTest.java","startLine":60,"endLine":81,"sha256":"98093bdc0700da5a3562397ffd279d12e897c305be69bb3a001336c0452e4f75","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, R, S, T, assertRetrieval, U, ExtensionTable}=sourceInternalsFixture("org.semanticweb.HermiT.tableau.DLClauseEvaluationTest");

        let emptySet = m_tableau.getDependencySetFactory().emptySet();

        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let c = m_tableau.createNewNINode(emptySet);
        let d = m_tableau.createNewNINode(emptySet);
        let e = m_tableau.createNewNINode(emptySet);

        m_extensionManager.addRoleAssertion(R, a, b, emptySet, false);
        m_extensionManager.addRoleAssertion(R, a, c, emptySet, false);

        m_extensionManager.addRoleAssertion(S, b, d, emptySet, false);

        m_extensionManager.addRoleAssertion(T, e, e, emptySet, false);
        m_extensionManager.addRoleAssertion(T, c, d, emptySet, false);

        assertTrue(m_tableau.runCalculus());

        assertRetrieval(m_extensionManager.getTernaryExtensionTable(), sourceInternalsTuple(U, null, null),
                ExtensionTable.View.EXTENSION_THIS, [ sourceInternalsTuple(U, d, e) ]);

});
