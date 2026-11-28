// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousObjectPropertyEndpointsPreserveBothAnchors()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":400,"endLine":414,"sha256":"9a5371fa7feacfcd3c512e27719813845835466b7319f0a503a0597adf49d507","assertions":3,"configuration":{}}, [{"name":"two-anonymous-endpoints/syntactic/BOTTOM","kind":"BOTTOM","assertions":2},{"name":"two-anonymous-endpoints/syntactic/STAR","kind":"STAR","assertions":2},{"name":"two-anonymous-endpoints/syntactic/TOP","kind":"TOP","assertions":2},{"name":"two-anonymous-endpoints/semantic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"two-anonymous-endpoints/semantic/STAR","kind":"STAR","assertions":3},{"name":"two-anonymous-endpoints/semantic/TOP","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestRole, df, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("endpoints-i");
        let j = anonymousTestName("endpoints-j");
        let r = anonymousTestRole("endpoints-r");
        let x = df.getOWLAnonymousIndividual("module-endpoints-x");
        let y = df.getOWLAnonymousIndividual("module-endpoints-y");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLObjectPropertyAssertionAxiom(r, x, y),
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(j), y));
        let goal = df.getOWLObjectPropertyAssertionAxiom(r, i, j);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAnonymousConsequencePreserved(extractor, source, goal, r, i, j);
});

});
