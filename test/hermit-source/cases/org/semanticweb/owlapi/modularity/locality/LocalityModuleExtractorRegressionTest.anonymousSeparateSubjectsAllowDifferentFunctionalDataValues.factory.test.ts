// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, assertEquals, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousSeparateSubjectsAllowDifferentFunctionalDataValues()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":560,"endLine":576,"sha256":"1453f591f6954eea78f80af4fe304ea0cb65601b48ba84dcd3d7b886cfde444d","assertions":6,"configuration":{}}, [{"name":"functional-data-separate-subjects/syntactic/BOTTOM","kind":"BOTTOM","assertions":5},{"name":"functional-data-separate-subjects/syntactic/STAR","kind":"STAR","assertions":5},{"name":"functional-data-separate-subjects/syntactic/TOP","kind":"TOP","assertions":5},{"name":"functional-data-separate-subjects/semantic/BOTTOM","kind":"BOTTOM","assertions":6},{"name":"functional-data-separate-subjects/semantic/STAR","kind":"STAR","assertions":6},{"name":"functional-data-separate-subjects/semantic/TOP","kind":"TOP","assertions":6}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestDataRole, df, Arrays, assertAnonymousConsistency, anonymousExtract, Optional} = sourceAnonymousModuleFixture();

        let p = anonymousTestDataRole("functional-separate-p");
        let x = df.getOWLAnonymousIndividual("module-functional-separate-x");
        let y = df.getOWLAnonymousIndividual("module-functional-separate-y");
        let source = Arrays.asList(
                df.getOWLFunctionalDataPropertyAxiom(p),
                df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1)),
                df.getOWLDataPropertyAssertionAxiom(p, y, df.getOWLLiteral(2)));

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            assertAnonymousConsistency(true, source);
            let module = anonymousExtract(extractor, Optional.empty(), p);
            // With p retained, all three axioms are non-local in both modes.
            assertEquals(new Set(source), module);
            assertAnonymousConsistency(true, module);

});

});
