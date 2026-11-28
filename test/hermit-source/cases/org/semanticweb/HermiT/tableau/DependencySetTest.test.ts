// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceDependencyFactory, assertDSEquals, assertTrue, assertFalse, assertNotEquals, assertSame, UnionDependencySet} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/tableau/DependencySetTest.java:13
sourceTest({"id":"org.semanticweb.HermiT.tableau.DependencySetTest#testDependencySet1()","file":"src/test/java/org/semanticweb/HermiT/tableau/DependencySetTest.java","startLine":13,"endLine":36,"sha256":"cf75f35d464d7ea278960eff4e4dba1e4092c85c5c88e6996d5de2be7eb52780","assertions":14,"configuration":{}}, () => {
        let set = sourceDependencyFactory.emptySet();
        assertDSEquals(set);
        assertTrue(set.isEmpty());
        set = sourceDependencyFactory.addBranchingPoint(set, 32);
        assertFalse(set.isEmpty());
        assertDSEquals(set, 32);
        set = sourceDependencyFactory.addBranchingPoint(set, 0);
        assertDSEquals(set, 0, 32);
        let set2 = sourceDependencyFactory.addBranchingPoint(sourceDependencyFactory.emptySet(), 0);
        assertNotEquals(set, set2);
        assertSame(set, sourceDependencyFactory.addBranchingPoint(set2, 32));
        set = sourceDependencyFactory.unionWith(set, sourceDependencyFactory.addBranchingPoint(sourceDependencyFactory.addBranchingPoint(set2, 15), 17));
        assertDSEquals(set, 0, 15, 17, 32);
        assertSame(set, sourceDependencyFactory.unionWith(set, sourceDependencyFactory.emptySet()));
        assertSame(set, sourceDependencyFactory.addBranchingPoint(sourceDependencyFactory.unionWith(set, sourceDependencyFactory.emptySet()), 17));
        assertSame(set, sourceDependencyFactory.removeBranchingPoint(set, 13));
        set = sourceDependencyFactory.removeBranchingPoint(set, 17);
        assertDSEquals(set, 0, 15, 32);
        set = sourceDependencyFactory.removeBranchingPoint(set, 15);
        assertDSEquals(set, 0, 32);
        set = sourceDependencyFactory.removeBranchingPoint(set, 32);
        assertDSEquals(set, 0);

});

// src/test/java/org/semanticweb/HermiT/tableau/DependencySetTest.java:38
sourceTest({"id":"org.semanticweb.HermiT.tableau.DependencySetTest#testDependencySet2()","file":"src/test/java/org/semanticweb/HermiT/tableau/DependencySetTest.java","startLine":38,"endLine":55,"sha256":"573c20647e2fb32ecd5acfcc2d28f5550c1077535701d35b35cc256cf08b6fbf","assertions":3,"configuration":{}}, () => {
        let set1 = sourceDependencyFactory.emptySet();
        set1 = sourceDependencyFactory.addBranchingPoint(set1, 10);
        set1 = sourceDependencyFactory.addBranchingPoint(set1, 3);
        set1 = sourceDependencyFactory.addBranchingPoint(set1, 1);
        set1 = sourceDependencyFactory.addBranchingPoint(set1, 14);
        assertDSEquals(set1, 1, 3, 10, 14);

        let set2 = sourceDependencyFactory.emptySet();
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 15);
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 10);
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 1);
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 17);
        assertDSEquals(set2, 1, 10, 15, 17);

        let set3 = sourceDependencyFactory.unionWith(set1, set2);
        assertDSEquals(set3, 1, 3, 10, 14, 15, 17);

});

// src/test/java/org/semanticweb/HermiT/tableau/DependencySetTest.java:57
sourceTest({"id":"org.semanticweb.HermiT.tableau.DependencySetTest#testDependencySet3()","file":"src/test/java/org/semanticweb/HermiT/tableau/DependencySetTest.java","startLine":57,"endLine":84,"sha256":"0fa763a9263d8db825b86653d2ea931cfed3877a4ff6dab3104a9dd9a4e5009d","assertions":4,"configuration":{}}, () => {
        let set1 = sourceDependencyFactory.emptySet();
        set1 = sourceDependencyFactory.addBranchingPoint(set1, 10);
        set1 = sourceDependencyFactory.addBranchingPoint(set1, 3);
        set1 = sourceDependencyFactory.addBranchingPoint(set1, 1);
        assertDSEquals(set1, 1, 3, 10);

        let set2 = sourceDependencyFactory.emptySet();
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 14);
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 3);
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 1);
        set2 = sourceDependencyFactory.addBranchingPoint(set2, 17);
        assertDSEquals(set2, 1, 3, 14, 17);

        let set3 = sourceDependencyFactory.emptySet();
        set3 = sourceDependencyFactory.addBranchingPoint(set3, 14);
        set3 = sourceDependencyFactory.addBranchingPoint(set3, 3);
        set3 = sourceDependencyFactory.addBranchingPoint(set3, 2);
        set3 = sourceDependencyFactory.addBranchingPoint(set3, 18);
        assertDSEquals(set3, 2, 3, 14, 18);

        const union = new UnionDependencySet(3);
        union.dependencySets[0] = set1;
        union.dependencySets[1] = set2;
        union.dependencySets[2] = set3;
        let set4 = sourceDependencyFactory.getPermanent(union);
        assertDSEquals(set4, 1, 2, 3, 10, 14, 17, 18);

});
