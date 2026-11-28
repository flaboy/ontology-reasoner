// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousInconsistentSharedWitnessIsPreservedForEmptySeed()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":471,"endLine":485,"sha256":"ecc148f86f24dbed6954b54beed56d0d274f6c62db8452c8c9be87cf0c0ee4c9","assertions":5,"configuration":{}}, [{"name":"inconsistent-empty-seed/syntactic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"inconsistent-empty-seed/syntactic/STAR","kind":"STAR","assertions":4},{"name":"inconsistent-empty-seed/syntactic/TOP","kind":"TOP","assertions":4},{"name":"inconsistent-empty-seed/semantic/BOTTOM","kind":"BOTTOM","assertions":5},{"name":"inconsistent-empty-seed/semantic/STAR","kind":"STAR","assertions":5},{"name":"inconsistent-empty-seed/semantic/TOP","kind":"TOP","assertions":5}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, df, Arrays, assertAnonymousConsistency, anonymousExtract, Optional} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("inconsistent-i");
        let x = df.getOWLAnonymousIndividual("module-inconsistent-x");
        let nominal = df.getOWLObjectOneOf(i);
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(nominal, x),
                df.getOWLClassAssertionAxiom(df.getOWLObjectComplementOf(nominal), x));

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            // The SAME witness cannot both equal i and differ from i.
            assertAnonymousConsistency(false, source);
            let module = anonymousExtract(extractor, Optional.empty());
            assertAnonymousConsistency(false, module);

});

});
