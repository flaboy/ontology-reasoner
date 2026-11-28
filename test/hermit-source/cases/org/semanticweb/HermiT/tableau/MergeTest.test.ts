// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceInternalsFixture, assertTrue, assertSame, assertFalse, sourceInternalsTuple} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/MergeTest.java:64
sourceTest({"id":"org.semanticweb.HermiT.tableau.MergeTest#testMergeAndBacktrack()","file":"src/test/java/org/semanticweb/HermiT/tableau/MergeTest.java","startLine":64,"endLine":138,"sha256":"19ccd0e4e3dc9a81788aee76eaba57cd5f741f6a0e4e9c1d47ac610a08b04bab","assertions":20,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, R, A, EXISTS_NEG_A, NEG_A, B, C, D, BranchingPoint, Equality, assertLabel, assertRetrieval, ExtensionTable, Inequality}=sourceInternalsFixture("org.semanticweb.HermiT.tableau.MergeTest");

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let a1 = m_tableau.createNewTreeNode(emptySet, a);
        let a2 = m_tableau.createNewTreeNode(emptySet, a);
        let a11 = m_tableau.createNewTreeNode(emptySet, a1);
        let a12 = m_tableau.createNewTreeNode(emptySet, a1);

        m_extensionManager.addAssertion(R, a, a1, emptySet, false);
        m_extensionManager.addAssertion(R, a, a2, emptySet, false);

        m_extensionManager.addConceptAssertion(A, a1, emptySet, false);
        m_extensionManager.addConceptAssertion(EXISTS_NEG_A, a1, emptySet, false);

        m_extensionManager.addConceptAssertion(NEG_A, a2, emptySet, false);
        m_extensionManager.addConceptAssertion(B, a2, emptySet, false);
        m_extensionManager.addConceptAssertion(C, a2, emptySet, false);
        m_extensionManager.addConceptAssertion(D, a2, emptySet, false);

        m_extensionManager.addAssertion(R, a1, a11, emptySet, false);
        m_extensionManager.addAssertion(R, a1, a12, emptySet, false);

        m_extensionManager.addConceptAssertion(A, a11, emptySet, false);
        m_extensionManager.addConceptAssertion(A, a12, emptySet, false);

        m_extensionManager.addAssertion(R, a1, b, emptySet, false);

        let bp = new BranchingPoint(m_tableau);
        m_tableau.pushBranchingPoint(bp);

        // The label of a2 is larger, so a1 is merged into a2
        m_extensionManager.addAssertion(Equality.INSTANCE, a1, a2, emptySet, false);

        assertTrue(m_extensionManager.containsClash());
        assertLabel(a2, A, B, C, D, NEG_A, EXISTS_NEG_A);

        assertTrue(a1.isMerged());
        assertSame(a1.getCanonicalNode(), a2);
        assertFalse(a11.isActive());
        assertFalse(a12.isActive());

        assertRetrieval(m_extensionManager.getTernaryExtensionTable(), sourceInternalsTuple(R, null, null), ExtensionTable.View.TOTAL,
                [ sourceInternalsTuple(R, a, a2), sourceInternalsTuple(R, a2, b) ]);
        assertRetrieval(m_extensionManager.getBinaryExtensionTable(), sourceInternalsTuple(A, null), ExtensionTable.View.TOTAL,
                [ sourceInternalsTuple(A, a2) ]);

        m_tableau.backtrackTo(bp.getLevel());

        assertFalse(m_extensionManager.containsClash());
        assertLabel(a2, B, C, D, NEG_A);

        assertFalse(a1.isMerged());
        assertSame(a1.getCanonicalNode(), a1);
        assertTrue(a11.isActive());
        assertTrue(a12.isActive());

        assertRetrieval(m_extensionManager.getTernaryExtensionTable(), sourceInternalsTuple(R, null, null), ExtensionTable.View.TOTAL,
                [ sourceInternalsTuple(R, a, a1), sourceInternalsTuple(R, a1, a11), sourceInternalsTuple(R, a1, a12), sourceInternalsTuple(R, a1, b), sourceInternalsTuple(R, a, a2) ]);
        assertRetrieval(m_extensionManager.getBinaryExtensionTable(), sourceInternalsTuple(A, null), ExtensionTable.View.TOTAL,
                [ sourceInternalsTuple(A, a1), sourceInternalsTuple(A, a11), sourceInternalsTuple(A, a12) ]);

        m_extensionManager.addAssertion(Inequality.INSTANCE, a11, a12, emptySet, false);
        assertRetrieval(m_extensionManager.getTernaryExtensionTable(), sourceInternalsTuple(Inequality.INSTANCE, null, null),
                ExtensionTable.View.TOTAL, [ sourceInternalsTuple(Inequality.INSTANCE, a11, a12) ]);

        m_extensionManager.addAssertion(Equality.INSTANCE, a11, a12, emptySet, false);
        assertTrue(m_extensionManager.containsClash());

        m_tableau.backtrackTo(bp.getLevel());

        assertFalse(m_extensionManager.containsClash());
        assertRetrieval(m_extensionManager.getTernaryExtensionTable(), sourceInternalsTuple(Inequality.INSTANCE, null, null),
                ExtensionTable.View.TOTAL, []);

});
