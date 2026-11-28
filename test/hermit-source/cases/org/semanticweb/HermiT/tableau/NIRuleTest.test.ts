// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceNIFixture, assertEquals, assertTrue, sourceRequireNode, assertFalse, assertSame, assertNull, assertNotSame} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:91
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testNIRuleDeterministic()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":91,"endLine":129,"sha256":"5480c4fdd96cc532d97b688f5012b60f8bdab0286e2f3a04233df02e5e5a5d90","assertions":11,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, R, A, m_manager, EQ_ONE_R_A, getRootNodeFor, assertDependencySet}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);
        let b11 = m_tableau.createNewTreeNode(emptySet, b1);
        let b111 = m_tableau.createNewTreeNode(emptySet, b11);

        m_extensionManager.addAssertion(S, b, b1, emptySet, false);
        m_extensionManager.addAssertion(S, b1, b11, emptySet, false);
        m_extensionManager.addAssertion(S, b11, b111, emptySet, false);
        m_extensionManager.addAssertion(R, a, b11, emptySet, false);
        m_extensionManager.addAssertion(A, b11, emptySet, false);

        // No action until now is expected
        assertEquals(0, m_manager.annotatedEqualities.length);

        // Now add an annotated equality
        m_manager.addAnnotatedEquality(EQ_ONE_R_A, b11, b11, a, emptySet);

        // The equality is deterministic, so it should be processed straight
        // away
        assertEquals(0, m_manager.annotatedEqualities.length);

        let newRoot = getRootNodeFor(a, EQ_ONE_R_A, 1);
        assertTrue(sourceRequireNode(newRoot).isActive());

        assertFalse(b11.isActive());
        assertSame(newRoot, b11.getCanonicalNode());

        assertFalse(b111.isActive());
        assertFalse(m_extensionManager.containsAssertion(S, b11, b111));

        assertTrue(m_extensionManager.containsAssertion(S, b1, sourceRequireNode(newRoot)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(S, b1, sourceRequireNode(newRoot)));

        assertTrue(m_extensionManager.containsAssertion(R, a, sourceRequireNode(newRoot)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(R, a, sourceRequireNode(newRoot)));

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:131
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testNondeterministicEquality()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":131,"endLine":205,"sha256":"efc782d650bb699d35b2f55438b9efd86c0511e5635b90b4ec0d951025490b90","assertions":27,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, R, A, m_manager, EQ_TWO_R_A, getRootNodeFor, assertDependencySet, NEG_A}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);
        let b11 = m_tableau.createNewTreeNode(emptySet, b1);
        let b111 = m_tableau.createNewTreeNode(emptySet, b11);

        m_extensionManager.addAssertion(S, b, b1, emptySet, false);
        m_extensionManager.addAssertion(S, b1, b11, emptySet, false);
        m_extensionManager.addAssertion(S, b11, b111, emptySet, false);
        m_extensionManager.addAssertion(R, a, b11, emptySet, false);
        m_extensionManager.addAssertion(A, b11, emptySet, false);

        // No action until now is expected
        assertEquals(0, m_manager.annotatedEqualities.length);

        // Now add an annotated equality
        m_manager.addAnnotatedEquality(EQ_TWO_R_A, b11, b11, a, emptySet);

        // The equality is nondeterministic, so it should not be processed
        // straight away
        assertEquals(1, m_manager.annotatedEqualities.length);
        let newRoot1 = getRootNodeFor(a, EQ_TWO_R_A, 1);
        assertNull(newRoot1);
        assertTrue(b11.isActive());
        assertTrue(b111.isActive());

        // This will now start the first possibility
        assertTrue(m_tableau.doIteration());

        newRoot1 = getRootNodeFor(a, EQ_TWO_R_A, 1);
        assertTrue(sourceRequireNode(newRoot1).isActive());

        assertFalse(b11.isActive());
        assertSame(newRoot1, b11.getCanonicalNode());

        assertFalse(b111.isActive());
        assertFalse(m_extensionManager.containsAssertion(S, b11, b111));

        assertTrue(m_extensionManager.containsAssertion(S, b1, sourceRequireNode(newRoot1)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(S, b1, sourceRequireNode(newRoot1)), 0);

        assertTrue(m_extensionManager.containsAssertion(R, a, sourceRequireNode(newRoot1)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(R, a, sourceRequireNode(newRoot1)), 0);

        // The following cause a clash and backtrack it
        m_extensionManager.addConceptAssertion(NEG_A, sourceRequireNode(newRoot1), emptySet, false);
        assertTrue(m_tableau.doIteration());

        // The NI rule should have backtracked newRoot1 and merged b11 into
        // newRoot2
        newRoot1 = getRootNodeFor(a, EQ_TWO_R_A, 1);
        assertNull(newRoot1);

        let newRoot2 = getRootNodeFor(a, EQ_TWO_R_A, 2);
        assertTrue(sourceRequireNode(newRoot2).isActive());

        assertFalse(b11.isActive());
        assertSame(newRoot2, b11.getCanonicalNode());

        assertFalse(b111.isActive());
        assertFalse(m_extensionManager.containsAssertion(S, b11, b111));

        // Dependency sets are empty because this is the last choice
        assertTrue(m_extensionManager.containsAssertion(S, b1, sourceRequireNode(newRoot2)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(S, b1, sourceRequireNode(newRoot2)));

        assertTrue(m_extensionManager.containsAssertion(R, a, sourceRequireNode(newRoot2)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(R, a, sourceRequireNode(newRoot2)));

        // We cause a clash again; this time it cannot be backtracked
        m_extensionManager.addConceptAssertion(NEG_A, sourceRequireNode(newRoot2), emptySet, false);
        assertFalse(m_tableau.doIteration());

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:207
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testNIPrunesOneNode()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":207,"endLine":249,"sha256":"a2a9bb56a6eef1ad536c346d35b2f9b0cb3923424bd68b6e32ff83ef67371744","assertions":10,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, R, A, m_manager, EQ_ONE_R_A, getRootNodeFor}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);
        let b11 = m_tableau.createNewTreeNode(emptySet, b1);
        let b111 = m_tableau.createNewTreeNode(emptySet, b11);

        m_extensionManager.addAssertion(S, b, b1, emptySet, false);
        m_extensionManager.addAssertion(S, b1, b11, emptySet, false);
        m_extensionManager.addAssertion(S, b11, b111, emptySet, false);
        m_extensionManager.addAssertion(R, a, b1, emptySet, false);
        m_extensionManager.addAssertion(R, a, b11, emptySet, false);
        m_extensionManager.addAssertion(A, b11, emptySet, false);

        // No action until now is expected
        assertEquals(0, m_manager.annotatedEqualities.length);

        // Now add an annotated equality
        m_manager.addAnnotatedEquality(EQ_ONE_R_A, b1, b11, a, emptySet);

        // The equality is deterministic, so it should be processed straight
        // away
        assertEquals(0, m_manager.annotatedEqualities.length);

        // The code in the NI manager ensures that b1 is merged into newRoot,
        // which prunes b11.
        // As a consequence, newRoot will *not* contain A.
        let newRoot = getRootNodeFor(a, EQ_ONE_R_A, 1);
        assertTrue(sourceRequireNode(newRoot).isActive());

        assertTrue(b1.isMerged());
        assertSame(newRoot, b1.getCanonicalNode());

        assertTrue(b11.isPruned());
        assertTrue(b111.isPruned());

        assertFalse(m_extensionManager.containsAssertion(A, sourceRequireNode(newRoot)));

        assertTrue(m_extensionManager.containsAssertion(R, a, sourceRequireNode(newRoot)));

        assertTrue(m_extensionManager.containsAssertion(S, b, sourceRequireNode(newRoot)));

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:251
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testNIDoesNotPrune()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":251,"endLine":298,"sha256":"e0072dacf45bc4fd127fa69614e38787babb8440dfd33a2345939bb4180bfb76","assertions":12,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, A, R, T, B, m_manager, EQ_ONE_R_A, getRootNodeFor}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);
        let b11 = m_tableau.createNewTreeNode(emptySet, b1);
        let c = m_tableau.createNewNINode(emptySet);
        let c1 = m_tableau.createNewTreeNode(emptySet, c);
        let c11 = m_tableau.createNewTreeNode(emptySet, c1);

        m_extensionManager.addAssertion(S, b, b1, emptySet, false);
        m_extensionManager.addAssertion(S, b1, b11, emptySet, false);
        m_extensionManager.addAssertion(A, b1, emptySet, false);
        m_extensionManager.addAssertion(R, a, b1, emptySet, false);

        m_extensionManager.addAssertion(T, c, c1, emptySet, false);
        m_extensionManager.addAssertion(T, c1, c11, emptySet, false);
        m_extensionManager.addAssertion(B, c1, emptySet, false);
        m_extensionManager.addAssertion(R, a, c1, emptySet, false);

        // No action until now is expected
        assertEquals(0, m_manager.annotatedEqualities.length);

        // Now add an annotated equality
        m_manager.addAnnotatedEquality(EQ_ONE_R_A, b1, c1, a, emptySet);

        // The equality is deterministic, so it should be processed straight
        // away
        assertEquals(0, m_manager.annotatedEqualities.length);

        // The code in the NI manager ensures that b1 is merged into newRoot,
        // and then c1 is merged into newRoot because of the equality.
        let newRoot = getRootNodeFor(a, EQ_ONE_R_A, 1);
        assertTrue(sourceRequireNode(newRoot).isActive());

        assertTrue(b1.isMerged());
        assertSame(newRoot, b1.getCanonicalNode());

        assertTrue(b11.isPruned());
        assertTrue(c11.isPruned());

        assertTrue(m_extensionManager.containsAssertion(A, sourceRequireNode(newRoot)));
        assertTrue(m_extensionManager.containsAssertion(B, sourceRequireNode(newRoot)));

        assertTrue(m_extensionManager.containsAssertion(R, a, sourceRequireNode(newRoot)));
        assertTrue(m_extensionManager.containsAssertion(S, b, sourceRequireNode(newRoot)));
        assertTrue(m_extensionManager.containsAssertion(T, c, sourceRequireNode(newRoot)));

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:300
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testRepeatedNIApplications()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":300,"endLine":348,"sha256":"4b75e8f52748379e026044c1c3f0a78f9569831ddfdce8c34a8c14269e95f07d","assertions":15,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, R, A, m_manager, EQ_TWO_R_A, getRootNodeFor, assertDependencySet, NEG_A}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);

        // Add an S-successor of b.
        m_extensionManager.addAssertion(S, b, b1, emptySet, false);
        m_extensionManager.addAssertion(R, a, b1, emptySet, false);
        m_extensionManager.addAssertion(A, b1, emptySet, false);

        // This should convert b1 into a root node
        m_manager.addAnnotatedEquality(EQ_TWO_R_A, b1, b1, a, emptySet);
        assertNull(getRootNodeFor(a, EQ_TWO_R_A, 1));
        assertTrue(m_tableau.doIteration());

        let a_n1 = getRootNodeFor(a, EQ_TWO_R_A, 1);
        assertSame(a_n1, b1.getCanonicalNode());
        assertTrue(m_extensionManager.containsAssertion(A, sourceRequireNode(a_n1)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(A, sourceRequireNode(a_n1)), 0);

        // Add an S-successor of b1_n1.
        let b11 = m_tableau.createNewTreeNode(emptySet, sourceRequireNode(a_n1));
        m_extensionManager.addAssertion(S, sourceRequireNode(a_n1), b11, emptySet, false);
        m_extensionManager.addAssertion(R, a, b11, emptySet, false);
        m_extensionManager.addAssertion(A, b11, emptySet, false);

        // This should convert b11 into a root node
        m_manager.addAnnotatedEquality(EQ_TWO_R_A, b11, b11, a, emptySet);
        assertTrue(m_tableau.doIteration());

        assertSame(a_n1, b11.getCanonicalNode());
        assertTrue(m_extensionManager.containsAssertion(S, sourceRequireNode(a_n1), sourceRequireNode(a_n1)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(S, sourceRequireNode(a_n1), sourceRequireNode(a_n1)), 1);

        // Now backtrack the second choice.
        m_extensionManager.addConceptAssertion(NEG_A, sourceRequireNode(a_n1), m_extensionManager.getAssertionDependencySet(S, sourceRequireNode(a_n1), sourceRequireNode(a_n1)),
                false);
        assertTrue(m_tableau.doIteration());

        // b11 was now rerouted to a_n2.
        let a_n2 = getRootNodeFor(a, EQ_TWO_R_A, 2);
        assertNotSame(a_n1, a_n2);

        assertSame(a_n2, b11.getCanonicalNode());
        assertFalse(m_extensionManager.containsAssertion(S, sourceRequireNode(a_n1), sourceRequireNode(a_n1)));
        assertTrue(m_extensionManager.containsAssertion(S, sourceRequireNode(a_n1), sourceRequireNode(a_n2)));
        assertFalse(m_extensionManager.containsAssertion(S, sourceRequireNode(a_n2), sourceRequireNode(a_n2)));

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:350
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testContentingNIs()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":350,"endLine":393,"sha256":"60aaf33c99f1b93766fc11b95da8cf4fd380b7b8a834ec959a6568de95750153","assertions":10,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, T, A, R, S, B, m_manager, EQ_TWO_R_A, EQ_ONE_S_A, getRootNodeFor, assertDependencySet}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let b = m_tableau.createNewNINode(emptySet);
        let c = m_tableau.createNewNINode(emptySet);
        let c1 = m_tableau.createNewTreeNode(emptySet, c);
        let d = m_tableau.createNewNINode(emptySet);
        let d1 = m_tableau.createNewTreeNode(emptySet, d);

        m_extensionManager.addAssertion(T, c, c1, emptySet, false);
        m_extensionManager.addAssertion(A, c1, emptySet, false);
        m_extensionManager.addAssertion(R, c1, a, emptySet, false);
        m_extensionManager.addAssertion(S, c1, b, emptySet, false);

        m_extensionManager.addAssertion(T, d, d1, emptySet, false);
        m_extensionManager.addAssertion(B, d1, emptySet, false);
        m_extensionManager.addAssertion(R, d1, a, emptySet, false);
        m_extensionManager.addAssertion(S, d1, b, emptySet, false);

        // The following equality is nondeterministic, so it is not processed
        // immediately.
        m_manager.addAnnotatedEquality(EQ_TWO_R_A, c1, d1, a, emptySet);
        assertTrue(c1.isActive());
        assertTrue(d1.isActive());

        // The following equality is deterministic, so it is processed
        // immediately.
        m_manager.addAnnotatedEquality(EQ_ONE_S_A, d1, d1, b, emptySet);
        let b_n1 = getRootNodeFor(b, EQ_ONE_S_A, 1);
        assertSame(b_n1, d1.getCanonicalNode());

        // We now apply the nondeterminsitic NI rule.
        assertTrue(m_tableau.doIteration());

        // Since d1 was converted to a root node, no new nominal is introduced;
        // rather, c1 is simply merged (deterministically) into b_n1.
        assertNull(getRootNodeFor(a, EQ_TWO_R_A, 1));
        assertNull(getRootNodeFor(a, EQ_TWO_R_A, 2));
        assertSame(b_n1, c1.getCanonicalNode());
        assertEquals(1, m_manager.annotatedEqualities.length);

        assertTrue(m_extensionManager.containsAssertion(T, c, sourceRequireNode(b_n1)));
        assertDependencySet(m_extensionManager.getAssertionDependencySet(T, c, sourceRequireNode(b_n1)));

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:395
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testNIAndPruning()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":395,"endLine":423,"sha256":"fcab85bbefbd385900ff1be8213a1ee06ace710fe6d6cdd992f02a73f66aa35b","assertions":4,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, R, T, m_manager, EQ_TWO_R_A, Equality}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let a1 = m_tableau.createNewTreeNode(emptySet, a);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);
        let b11 = m_tableau.createNewTreeNode(emptySet, b1);
        let c = m_tableau.createNewNINode(emptySet);

        m_extensionManager.addAssertion(S, a, a1, emptySet, false);
        m_extensionManager.addAssertion(R, c, a1, emptySet, false);
        m_extensionManager.addAssertion(T, b, b1, emptySet, false);
        m_extensionManager.addAssertion(T, b1, b11, emptySet, false);
        m_extensionManager.addAssertion(R, c, b11, emptySet, false);

        // The following disjunction is nondeterministic, so nothing is done
        // yet.
        m_manager.addAnnotatedEquality(EQ_TWO_R_A, a1, b11, c, emptySet);

        // The following merging prunes b11, which is contained in the previous
        // annotated equality.
        m_extensionManager.addAssertion(Equality.INSTANCE, b1, c, emptySet, false);
        assertTrue(b11.isPruned());

        // Since b11 is pruned, applying the NI rule does nothing.
        assertTrue(m_tableau.doIteration());
        assertTrue(a1.isActive());
        assertEquals(1, m_manager.annotatedEqualities.length);

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:425
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testDeterministicRuleApplication()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":425,"endLine":453,"sha256":"90b986e88a480cd40557e5d7f718cb45652df7280aedebf5ae6bfbfe5ba6786d","assertions":6,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, R, A, AT_MOST_ONE_R_A, getRootNodeFor, EQ_ONE_R_A}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let a1 = m_tableau.createNewTreeNode(emptySet, a);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);
        let c = m_tableau.createNewNINode(emptySet);

        m_extensionManager.addAssertion(S, a, a1, emptySet, false);
        m_extensionManager.addAssertion(R, c, a1, emptySet, false);
        m_extensionManager.addAssertion(A, a1, emptySet, false);

        m_extensionManager.addAssertion(S, b, b1, emptySet, false);
        m_extensionManager.addAssertion(R, c, b1, emptySet, false);
        m_extensionManager.addAssertion(A, b1, emptySet, false);

        m_extensionManager.addAssertion(AT_MOST_ONE_R_A, c, emptySet, false);

        // The following should trigger the deterministic NI rule on a1 and b1.
        assertTrue(m_tableau.doIteration());

        let c_n1 = getRootNodeFor(c, EQ_ONE_R_A, 1);
        assertSame(c_n1, a1.getCanonicalNode());
        assertSame(c_n1, b1.getCanonicalNode());

        assertTrue(m_extensionManager.containsAssertion(S, a, sourceRequireNode(c_n1)));
        assertTrue(m_extensionManager.containsAssertion(S, b, sourceRequireNode(c_n1)));
        assertTrue(m_extensionManager.containsAssertion(R, c, sourceRequireNode(c_n1)));

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:455
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testDisjunctionDerivation()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":455,"endLine":519,"sha256":"54eba62fab03fd1baa94d0a3714b03c94c48908aed4a8c9f9a0b0965dfae907b","assertions":18,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, S, R, A, AT_MOST_TWO_R_A, assertUnprocessedDisjunctions, m_manager, getRootNodeFor, EQ_TWO_R_A}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let a1 = m_tableau.createNewTreeNode(emptySet, a);
        let b = m_tableau.createNewNINode(emptySet);
        let b1 = m_tableau.createNewTreeNode(emptySet, b);
        let c = m_tableau.createNewNINode(emptySet);

        m_extensionManager.addAssertion(S, a, a1, emptySet, false);
        m_extensionManager.addAssertion(R, c, a1, emptySet, false);
        m_extensionManager.addAssertion(A, a1, emptySet, false);

        m_extensionManager.addAssertion(S, b, b1, emptySet, false);
        m_extensionManager.addAssertion(R, c, b1, emptySet, false);
        m_extensionManager.addAssertion(A, b1, emptySet, false);

        m_extensionManager.addAssertion(AT_MOST_TWO_R_A, c, emptySet, false);

        // The following should generate disjunctions with annotated equalities.
        assertTrue(m_tableau.doIteration());

        assertUnprocessedDisjunctions(false,
                "[2 == 2]@atMost(2 <R> <A>)(5) v [2 == 2]@atMost(2 <R> <A>)(5) v [2 == 2]@atMost(2 <R> <A>)(5)",
                "[4 == 4]@atMost(2 <R> <A>)(5) v [4 == 4]@atMost(2 <R> <A>)(5) v [4 == 4]@atMost(2 <R> <A>)(5)");

        // The following just derive the first disjunction.
        assertTrue(m_tableau.doIteration());

        // The equality was just stored into the NI manager.
        assertEquals(1, m_manager.annotatedEqualities.length);
        assertTrue(a1.isActive());
        assertTrue(b1.isActive());

        // The following applies the NI rule.
        assertTrue(m_tableau.doIteration());

        // The derivation of this disjunction merged a1 into c_n1.
        let c_n1 = getRootNodeFor(c, EQ_TWO_R_A, 1);
        assertSame(c_n1, a1.getCanonicalNode());
        assertFalse(b1.isMerged());

        // Now only the other disjunction is not satisfied.
        assertUnprocessedDisjunctions(true,
                "[4 == 4]@atMost(2 <R> <A>)(5) v [4 == 4]@atMost(2 <R> <A>)(5) v [4 == 4]@atMost(2 <R> <A>)(5)");

        // The following just derive the first disjunction.
        assertTrue(m_tableau.doIteration());

        // The equality was just stored into the NI manager.
        assertEquals(2, m_manager.annotatedEqualities.length);
        assertTrue(b1.isActive());

        // The following applies the NI rule.
        assertTrue(m_tableau.doIteration());

        // The derivation of this disjunction merged b1 into c_n1.
        assertSame(c_n1, a1.getCanonicalNode());
        assertSame(c_n1, b1.getCanonicalNode());

        // There are no more unsatisfied disjunctions.
        assertUnprocessedDisjunctions(true);

        // Nothing else is left to do.
        assertFalse(m_tableau.doIteration());

});

// src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java:521
sourceTest({"id":"org.semanticweb.HermiT.tableau.NIRuleTest#testDisjunctionsInTreePart()","file":"src/test/java/org/semanticweb/HermiT/tableau/NIRuleTest.java","startLine":521,"endLine":542,"sha256":"8203ba146d2789f981e0dd302a10fd1430f48f43a1bf94f0a7a8e8f352aecfce","assertions":2,"configuration":{"throwInconsistentOntologyException":false}}, () => {
 const {m_tableau, m_extensionManager, R, A, AT_MOST_TWO_R_A, assertUnprocessedDisjunctions}=sourceNIFixture();

        let emptySet = m_tableau.getDependencySetFactory().emptySet();
        let a = m_tableau.createNewNINode(emptySet);
        let a1 = m_tableau.createNewTreeNode(emptySet, a);
        let a11 = m_tableau.createNewTreeNode(emptySet, a1);
        let a12 = m_tableau.createNewTreeNode(emptySet, a1);

        m_extensionManager.addAssertion(R, a1, a11, emptySet, false);
        m_extensionManager.addAssertion(A, a11, emptySet, false);

        m_extensionManager.addAssertion(R, a1, a12, emptySet, false);
        m_extensionManager.addAssertion(A, a12, emptySet, false);

        m_extensionManager.addAssertion(AT_MOST_TWO_R_A, a1, emptySet, false);

        // The following should not generate any disjunctions.
        // In the tree part, all annotations can be thrown away,
        // so all disjunctions are tautologies.
        assertTrue(m_tableau.doIteration());

        assertUnprocessedDisjunctions(false);

});
