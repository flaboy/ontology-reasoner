// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousNominalAnchorPreservesClassAssertion()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":344,"endLine":354,"sha256":"bda9d32afea0d63fdcea90fb95a77a5bfede2ca08d4039db439a32764e78f259","assertions":3,"configuration":{}}, [{"name":"class-assertion/syntactic/BOTTOM","kind":"BOTTOM","assertions":2},{"name":"class-assertion/syntactic/STAR","kind":"STAR","assertions":2},{"name":"class-assertion/syntactic/TOP","kind":"TOP","assertions":2},{"name":"class-assertion/semantic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"class-assertion/semantic/STAR","kind":"STAR","assertions":3},{"name":"class-assertion/semantic/TOP","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, df, a, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("class-i");
        let x = df.getOWLAnonymousIndividual("module-class-x");
        let anchor = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x);
        let fact = df.getOWLClassAssertionAxiom(a, x);
        let goal = df.getOWLClassAssertionAxiom(a, i);
        let source = Arrays.asList(anchor, fact);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAnonymousConsequencePreserved(extractor, source, goal, a, i);
});

});
