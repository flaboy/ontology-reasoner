// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousSharedSubjectKeepsConflictingFunctionalDataValues()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":545,"endLine":558,"sha256":"46bf31bfc9258002226bee6f2bc076d00565f796a47203fff1aeb97e6e2f38e3","assertions":5,"configuration":{}}, [{"name":"functional-data-shared-subject/syntactic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"functional-data-shared-subject/syntactic/STAR","kind":"STAR","assertions":4},{"name":"functional-data-shared-subject/syntactic/TOP","kind":"TOP","assertions":4},{"name":"functional-data-shared-subject/semantic/BOTTOM","kind":"BOTTOM","assertions":5},{"name":"functional-data-shared-subject/semantic/STAR","kind":"STAR","assertions":5},{"name":"functional-data-shared-subject/semantic/TOP","kind":"TOP","assertions":5}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestDataRole, df, Arrays, assertAnonymousConsistency, anonymousExtract, Optional} = sourceAnonymousModuleFixture();

        let p = anonymousTestDataRole("functional-shared-p");
        let x = df.getOWLAnonymousIndividual("module-functional-shared-x");
        let source = Arrays.asList(
                df.getOWLFunctionalDataPropertyAxiom(p),
                df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1)),
                df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(2)));

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            assertAnonymousConsistency(false, source);
            let module = anonymousExtract(extractor, Optional.empty(), p);
            assertAnonymousConsistency(false, module);

});

});
