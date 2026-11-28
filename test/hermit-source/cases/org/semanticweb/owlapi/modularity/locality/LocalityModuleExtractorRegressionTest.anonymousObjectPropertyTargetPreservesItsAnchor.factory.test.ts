// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousObjectPropertyTargetPreservesItsAnchor()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":386,"endLine":398,"sha256":"d4736f5325aba15e65f72b760bf3da6715f3797a1b23b87f65953be457543b86","assertions":3,"configuration":{}}, [{"name":"object-target/syntactic/BOTTOM","kind":"BOTTOM","assertions":2},{"name":"object-target/syntactic/STAR","kind":"STAR","assertions":2},{"name":"object-target/syntactic/TOP","kind":"TOP","assertions":2},{"name":"object-target/semantic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"object-target/semantic/STAR","kind":"STAR","assertions":3},{"name":"object-target/semantic/TOP","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestRole, df, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("target-i");
        let j = anonymousTestName("target-j");
        let r = anonymousTestRole("target-r");
        let x = df.getOWLAnonymousIndividual("module-target-x");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLObjectPropertyAssertionAxiom(r, j, x));
        let goal = df.getOWLObjectPropertyAssertionAxiom(r, j, i);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAnonymousConsequencePreserved(extractor, source, goal, r, i, j);
});

});
