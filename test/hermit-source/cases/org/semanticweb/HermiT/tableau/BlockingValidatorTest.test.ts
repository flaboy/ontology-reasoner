// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceBlockingValidatorFixture, type SourceDLClause, assertTrue, assertFalse} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/BlockingValidatorTest.java:59
sourceTest({"id":"org.semanticweb.HermiT.tableau.BlockingValidatorTest#testOneInvalidBlock()","file":"src/test/java/org/semanticweb/HermiT/tableau/BlockingValidatorTest.java","startLine":59,"endLine":177,"sha256":"f4558aa4d056ae23bcc7e87c6b3be337103606d705ea23ecf883ee488b70878a","assertions":17,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const {createTableau, DLClause, Atom, ATLEAST2RA, X, B, ATLEAST2INVRB, A, ATLEAST1SA, C, ATLEAST1INVRE, D, E, R, Y, AnnotatedEquality, Y1, Y2, getTestDLOntology, S, BlockingValidator}=sourceBlockingValidatorFixture();

        let dlClauses = new Set<SourceDLClause>();
        let cl = DLClause.create([ Atom.create(ATLEAST2RA, X) ], [ Atom.create(B, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST2INVRB, X) ], [ Atom.create(A, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST1SA, X) ], [ Atom.create(C, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST2RA, X) ], [ Atom.create(C, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST1INVRE, X) ], [ Atom.create(D, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(B, X) ], [ Atom.create(E, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(D, X) ], [ Atom.create(R, Y, X), Atom.create(B, Y) ]);
        dlClauses.add(cl);
        // [Y1 == Y2]@atMost(1 <r> <D>)(X) :- <r>(X,Y1), <D>(Y1), <r>(X,Y2),
        // <D>(Y2), <C>(X)
        cl = DLClause.create([ Atom.create(AnnotatedEquality.create(1, R, D), Y1, Y2, X) ],
                [ Atom.create(C, X), Atom.create(R, X, Y1), Atom.create(D, Y1), Atom.create(R, X, Y2),
                        Atom.create(D, Y2) ]);
        dlClauses.add(cl);
        let TEST_DL_ONTOLOGY = getTestDLOntology(dlClauses);

        const {m_tableau,m_blockingStrategy,m_extensionManager}=createTableau(TEST_DL_ONTOLOGY);

        let emptySet = m_tableau.dependencySetFactory.emptySet();
        let a = m_tableau.createNewNINode(emptySet); // 1
        let b = m_tableau.createNewNINode(emptySet); // 2
        let a1 = m_tableau.createNewTreeNode(emptySet, a); // 3
        let a2 = m_tableau.createNewTreeNode(emptySet, a); // 4
        let a11 = m_tableau.createNewTreeNode(emptySet, a1); // 5
        let a111 = m_tableau.createNewTreeNode(emptySet, a11); // 6
        let b1 = m_tableau.createNewTreeNode(emptySet, b); // 7
        let b2 = m_tableau.createNewTreeNode(emptySet, b); // 8
        let b3 = m_tableau.createNewTreeNode(emptySet, b); // 9
        let a12 = m_tableau.createNewTreeNode(emptySet, a1); // 10
        let a121 = m_tableau.createNewTreeNode(emptySet, a12); // 11

        m_extensionManager.addAssertion(R, a, a1, emptySet, true);
        m_extensionManager.addAssertion(R, a, a2, emptySet, true);
        m_extensionManager.addAssertion(R, a11, a1, emptySet, true);
        m_extensionManager.addAssertion(R, a11, a111, emptySet, true);
        m_extensionManager.addAssertion(S, b, b1, emptySet, true);
        m_extensionManager.addAssertion(R, b, b2, emptySet, true);
        m_extensionManager.addAssertion(R, b, b3, emptySet, true);
        m_extensionManager.addAssertion(R, a12, a1, emptySet, true);
        m_extensionManager.addAssertion(R, a12, a121, emptySet, true);

        m_extensionManager.addConceptAssertion(B, a, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2RA, a, emptySet, false);

        m_extensionManager.addConceptAssertion(C, b, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST1SA, b, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST2RA, b, emptySet, false);

        m_extensionManager.addConceptAssertion(A, a1, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2INVRB, a1, emptySet, false);
        m_extensionManager.addConceptAssertion(D, a1, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST1INVRE, a1, emptySet, false);

        m_extensionManager.addConceptAssertion(A, a2, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2INVRB, a2, emptySet, false);
        m_extensionManager.addConceptAssertion(D, a2, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST1INVRE, a2, emptySet, false);

        m_extensionManager.addConceptAssertion(B, a11, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2RA, a11, emptySet, false);

        m_extensionManager.addConceptAssertion(A, a111, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2INVRB, a111, emptySet, false);
        m_extensionManager.addConceptAssertion(D, a111, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST1INVRE, a111, emptySet, false);

        m_extensionManager.addConceptAssertion(A, b1, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2INVRB, b1, emptySet, false);

        m_extensionManager.addConceptAssertion(A, b2, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2INVRB, b2, emptySet, false);

        m_extensionManager.addConceptAssertion(A, b3, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2INVRB, b3, emptySet, false);

        m_extensionManager.addConceptAssertion(E, a12, emptySet, true);
        m_extensionManager.addConceptAssertion(B, a12, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST2RA, a12, emptySet, false);

        m_extensionManager.addConceptAssertion(A, a121, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST2INVRB, a121, emptySet, false);
        m_extensionManager.addConceptAssertion(D, a121, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST1INVRE, a121, emptySet, false);

        assertFalse(m_extensionManager.containsClash());
        m_blockingStrategy.computeBlocking(false);
        assertTrue(a111.isDirectlyBlocked() && a111.getBlocker() === a1);
        assertTrue(a2.isDirectlyBlocked() && a2.getBlocker() === a1);
        assertTrue(b1.isDirectlyBlocked() && b1.getBlocker() === a1);
        assertTrue(b2.isDirectlyBlocked() && b2.getBlocker() === a1);
        assertTrue(b3.isDirectlyBlocked() && b3.getBlocker() === a1);
        assertTrue(a121.isDirectlyBlocked() && a121.getBlocker() === a1);
        assertFalse(a.isBlocked());
        assertFalse(b.isBlocked());
        assertFalse(a1.isBlocked());
        assertFalse(a11.isBlocked());
        assertFalse(a12.isBlocked());
        let validator = new BlockingValidator(m_tableau,
                m_tableau.permanentDLOntology.dlClauses);
        assertTrue(validator.isBlockValid(a2));
        assertTrue(validator.isBlockValid(a111));
        assertTrue(validator.isBlockValid(b1));
        assertTrue(validator.isBlockValid(b2) !== validator.isBlockValid(b3));
        assertTrue(validator.isBlockValid(a121));

});

// src/test/java/org/semanticweb/HermiT/tableau/BlockingValidatorTest.java:179
sourceTest({"id":"org.semanticweb.HermiT.tableau.BlockingValidatorTest#testInvalidBlockWithAnnotatedEqualities()","file":"src/test/java/org/semanticweb/HermiT/tableau/BlockingValidatorTest.java","startLine":179,"endLine":248,"sha256":"abc81920c7dd7318f6fea4f64d1d7682b435afdc5bbaf1e056c1a43e5fce6320","assertions":7,"configuration":{"throwInconsistentOntologyException":false}}, () => {
const {createTableau, DLClause, Atom, ATLEAST1SB, X, A, ATLEAST1INVRB, ATLEAST1RC, S, Y, ATLEAST1TD, B, E, C, AnnotatedEquality, R, Y1, Y2, getTestDLOntology, T, D, BlockingValidator}=sourceBlockingValidatorFixture();

        let dlClauses = new Set<SourceDLClause>();
        let cl = DLClause.create([ Atom.create(ATLEAST1SB, X) ], [ Atom.create(A, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST1INVRB, X) ], [ Atom.create(A, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST1RC, X) ],
                [ Atom.create(S, Y, X), Atom.create(A, Y) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST1TD, X) ], [ Atom.create(B, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(ATLEAST1INVRB, X) ], [ Atom.create(E, X) ]);
        dlClauses.add(cl);
        cl = DLClause.create([ Atom.create(C, X) ], [ Atom.create(E, X) ]);
        dlClauses.add(cl);
        // B -> <= 1 r.C
        // [Y1 == Y2]@atMost(1 <r> <C>)(X) :- <r>(X,Y1), <C>(Y1), <r>(X,Y2),
        // <C>(Y2), <B>(X)
        cl = DLClause.create([ Atom.create(AnnotatedEquality.create(1, R, C), Y1, Y2, X) ],
                [ Atom.create(B, X), Atom.create(R, X, Y1), Atom.create(C, Y1), Atom.create(R, X, Y2),
                        Atom.create(C, Y2) ]);
        dlClauses.add(cl);
        let TEST_DL_ONTOLOGY = getTestDLOntology(dlClauses);

        const {m_tableau,m_blockingStrategy,m_extensionManager}=createTableau(TEST_DL_ONTOLOGY);

        let emptySet = m_tableau.dependencySetFactory.emptySet();
        let a = m_tableau.createNewNINode(emptySet); // 1
        let a1 = m_tableau.createNewTreeNode(emptySet, a); // 2
        let a2 = m_tableau.createNewTreeNode(emptySet, a); // 3
        let a11 = m_tableau.createNewTreeNode(emptySet, a1); // 4
        let a12 = m_tableau.createNewTreeNode(emptySet, a1); // 5

        m_extensionManager.addAssertion(S, a, a1, emptySet, true);
        m_extensionManager.addAssertion(R, a2, a, emptySet, true);
        m_extensionManager.addAssertion(R, a1, a11, emptySet, true);
        m_extensionManager.addAssertion(T, a1, a12, emptySet, true);

        m_extensionManager.addConceptAssertion(A, a, emptySet, true);
        m_extensionManager.addConceptAssertion(C, a, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST1SB, a, emptySet, false);
        m_extensionManager.addConceptAssertion(ATLEAST1INVRB, a, emptySet, false);

        m_extensionManager.addConceptAssertion(B, a1, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST1TD, a1, emptySet, false);

        m_extensionManager.addConceptAssertion(B, a2, emptySet, true);
        m_extensionManager.addConceptAssertion(ATLEAST1TD, a2, emptySet, false);

        m_extensionManager.addConceptAssertion(C, a11, emptySet, true);

        m_extensionManager.addConceptAssertion(D, a12, emptySet, true);

        assertFalse(m_extensionManager.containsClash());
        m_blockingStrategy.computeBlocking(false);
        assertTrue(a2.isDirectlyBlocked() && a2.getBlocker() === a1);
        assertFalse(a.isBlocked());
        assertFalse(a1.isBlocked());
        assertFalse(a11.isBlocked());
        assertFalse(a12.isBlocked());
        let validator = new BlockingValidator(m_tableau,
                m_tableau.permanentDLOntology.dlClauses);
        assertFalse(validator.isBlockValid(a2));

});
