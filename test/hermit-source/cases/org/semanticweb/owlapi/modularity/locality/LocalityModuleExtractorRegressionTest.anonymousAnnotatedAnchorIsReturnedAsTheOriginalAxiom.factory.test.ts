// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, assertTrue, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousAnnotatedAnchorIsReturnedAsTheOriginalAxiom()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":578,"endLine":594,"sha256":"bdfad26ee33df09486fe7361c95f2c81fbc54f14d1a6c1fbee0b4710fa2b958e","assertions":4,"configuration":{}}, [{"name":"annotated-anchor/syntactic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"annotated-anchor/syntactic/STAR","kind":"STAR","assertions":3},{"name":"annotated-anchor/syntactic/TOP","kind":"TOP","assertions":3},{"name":"annotated-anchor/semantic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"annotated-anchor/semantic/STAR","kind":"STAR","assertions":4},{"name":"annotated-anchor/semantic/TOP","kind":"TOP","assertions":4}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Collections, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("annotated-i");
        let p = anonymousTestDataRole("annotated-p");
        let x = df.getOWLAnonymousIndividual("module-annotated-x");
        let anchor = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x)
                .getAnnotatedAxiom(Collections.singleton(df.getOWLAnnotation(
                        df.getRDFSComment(), df.getOWLLiteral("Keep the original witness axiom"))));
        let fact = df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1));
        let goal = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
        let source = Arrays.asList(anchor, fact);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            let module = assertAnonymousConsequencePreserved(
                    extractor, source, goal, p, i);
            assertTrue(module.has(anchor), "Retain the original annotated anchor");

});

});
