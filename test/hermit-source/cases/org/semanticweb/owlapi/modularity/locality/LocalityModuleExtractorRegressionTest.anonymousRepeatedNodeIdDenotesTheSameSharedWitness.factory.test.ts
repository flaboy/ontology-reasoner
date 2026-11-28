// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, assertEquals, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousRepeatedNodeIdDenotesTheSameSharedWitness()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":508,"endLine":524,"sha256":"c13439e25d4c32efbb6a6c2aaeaaac09aea03789b79b44bd1a653aecbb2529cc","assertions":4,"configuration":{}}, [{"name":"same-node-id/syntactic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"same-node-id/syntactic/STAR","kind":"STAR","assertions":3},{"name":"same-node-id/syntactic/TOP","kind":"TOP","assertions":3},{"name":"same-node-id/semantic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"same-node-id/semantic/STAR","kind":"STAR","assertions":4},{"name":"same-node-id/semantic/TOP","kind":"TOP","assertions":4}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("node-id-i");
        let p = anonymousTestDataRole("node-id-p");
        let x1 = df.getOWLAnonymousIndividual("module-repeated-id");
        let x2 = df.getOWLAnonymousIndividual("module-repeated-id");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x1),
                df.getOWLDataPropertyAssertionAxiom(p, x2, df.getOWLLiteral(1)));
        let goal = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            // This concerns a SINGLE axiom base, not equal IDs across imports.
            // Do not assume the factory returns different Java object instances.
            assertEquals(x1, x2);
            assertAnonymousConsequencePreserved(extractor, source, goal, p, i);

});

});
