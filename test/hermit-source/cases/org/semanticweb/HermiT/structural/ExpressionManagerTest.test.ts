// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, m_dataFactory, assertExpressionEquals, sourceExpressionManager, expressionSourceProperty, expressionSourceClass} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java:24
sourceTest({"id":"org.semanticweb.HermiT.structural.ExpressionManagerTest#testEmptyUnionSimplifiesToNothing()","file":"src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java","startLine":24,"endLine":29,"sha256":"185d11749885b22b6521bad05999c462bcd61630287c95864656292e0efb6645","assertions":1,"configuration":{}}, () => {
        assertExpressionEquals(m_dataFactory.getOWLNothing(),sourceExpressionManager.getSimplified(
            m_dataFactory.getOWLObjectUnionOf(
                m_dataFactory.getOWLNothing(),
                m_dataFactory.getOWLObjectSomeValuesFrom(expressionSourceProperty,m_dataFactory.getOWLNothing()))));

});

// src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java:31
sourceTest({"id":"org.semanticweb.HermiT.structural.ExpressionManagerTest#testSingletonUnionSimplifiesToItsOperand()","file":"src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java","startLine":31,"endLine":34,"sha256":"049d4242d34d82652534b94df00e26773277042a9bf035795213972be03f6bc6","assertions":1,"configuration":{}}, () => {
        assertExpressionEquals(expressionSourceClass,sourceExpressionManager.getSimplified(
            m_dataFactory.getOWLObjectUnionOf(expressionSourceClass,m_dataFactory.getOWLNothing())));

});

// src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java:36
sourceTest({"id":"org.semanticweb.HermiT.structural.ExpressionManagerTest#testEmptyIntersectionSimplifiesToThing()","file":"src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java","startLine":36,"endLine":41,"sha256":"d07671a50c57d69b5018c281b9f1806d5ad875ad4c9921cdd8b1084beb9d72db","assertions":1,"configuration":{}}, () => {
        assertExpressionEquals(m_dataFactory.getOWLThing(),sourceExpressionManager.getSimplified(
            m_dataFactory.getOWLObjectIntersectionOf(
                m_dataFactory.getOWLThing(),
                m_dataFactory.getOWLObjectAllValuesFrom(expressionSourceProperty,m_dataFactory.getOWLThing()))));

});

// src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java:43
sourceTest({"id":"org.semanticweb.HermiT.structural.ExpressionManagerTest#testSingletonIntersectionSimplifiesToItsOperand()","file":"src/test/java/org/semanticweb/HermiT/structural/ExpressionManagerTest.java","startLine":43,"endLine":46,"sha256":"35273316c7bbb0f10fc2d15ac9571b061503ea54afe8aaaf2054c2e36767c8e2","assertions":1,"configuration":{}}, () => {
        assertExpressionEquals(expressionSourceClass,sourceExpressionManager.getSimplified(
            m_dataFactory.getOWLObjectIntersectionOf(expressionSourceClass,m_dataFactory.getOWLThing())));

});
