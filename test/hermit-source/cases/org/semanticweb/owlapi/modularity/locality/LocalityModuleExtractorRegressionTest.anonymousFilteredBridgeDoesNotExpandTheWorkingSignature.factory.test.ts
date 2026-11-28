// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAxiomEquals, assertEquals, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousFilteredBridgeDoesNotExpandTheWorkingSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":630,"endLine":647,"sha256":"d6943e0bf0c3699fb672dbae43bda160eb88dd8b82ed4d02b1a83802d006b4e8","assertions":4,"configuration":{}}, [{"name":"filtered-bridge-signature/syntactic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"filtered-bridge-signature/syntactic/STAR","kind":"STAR","assertions":3},{"name":"filtered-bridge-signature/syntactic/TOP","kind":"TOP","assertions":3},{"name":"filtered-bridge-signature/semantic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"filtered-bridge-signature/semantic/STAR","kind":"STAR","assertions":4},{"name":"filtered-bridge-signature/semantic/TOP","kind":"TOP","assertions":4}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestDataRole, df, a, b, Arrays, anonymousExtract, Optional, Collections} = sourceAnonymousModuleFixture();

        let p = anonymousTestDataRole("filtered-bridge-p");
        let x = df.getOWLAnonymousIndividual("module-filtered-bridge-x");
        let fact = df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1));
        let bridge = df.getOWLClassAssertionAxiom(a, x);
        let dependent = df.getOWLEquivalentClassesAxiom(a, b);
        let source = Arrays.asList(dependent, bridge, fact);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            // A and B occur only in the filtered bridge and the A=B axiom.
            // A=B is local in either mode while neither class is in the signature.
            // This is an indexed-closure/filter regression, not a minimality claim
            // about all possible sound module extraction algorithms.
            let module = anonymousExtract(extractor,
                    Optional.of(axiom => !sourceAxiomEquals(axiom, bridge)), p);
            assertEquals(Collections.singleton(fact), module);

});

});
