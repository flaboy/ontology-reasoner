// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousHasSelfAssertionPreservesItsAnchor()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":437,"endLine":451,"sha256":"694c01579cada1502db8911f8b9918730e6932052fc16c2b868c820c058b5283","assertions":3,"configuration":{}}, [{"name":"has-self/syntactic/BOTTOM","kind":"BOTTOM","assertions":2},{"name":"has-self/syntactic/STAR","kind":"STAR","assertions":2},{"name":"has-self/syntactic/TOP","kind":"TOP","assertions":2},{"name":"has-self/semantic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"has-self/semantic/STAR","kind":"STAR","assertions":3},{"name":"has-self/semantic/TOP","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestRole, df, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("self-i");
        let r = anonymousTestRole("self-r");
        let x = df.getOWLAnonymousIndividual("module-self-x");
        let self = df.getOWLObjectHasSelf(r);
        // Use a class assertion, not an anonymous object-property self-loop:
        // anonymous object-property assertion graphs must be forests in OWL 2 DL.
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLClassAssertionAxiom(self, x));
        let goal = df.getOWLClassAssertionAxiom(self, i);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAnonymousConsequencePreserved(extractor, source, goal, r, i);
});

});
