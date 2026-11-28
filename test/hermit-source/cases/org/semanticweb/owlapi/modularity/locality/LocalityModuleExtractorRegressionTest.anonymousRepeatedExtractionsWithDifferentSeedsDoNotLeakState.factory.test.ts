// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, assertEquals, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousRepeatedExtractionsWithDifferentSeedsDoNotLeakState()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":649,"endLine":674,"sha256":"3c79962750e6feb92ff73d099ecf98a9508740260dd3a52bb6f61ac23181f18e","assertions":6,"configuration":{}}, [{"name":"different-seeds-same-extractor/syntactic/BOTTOM","kind":"BOTTOM","assertions":5},{"name":"different-seeds-same-extractor/syntactic/STAR","kind":"STAR","assertions":5},{"name":"different-seeds-same-extractor/syntactic/TOP","kind":"TOP","assertions":5},{"name":"different-seeds-same-extractor/semantic/BOTTOM","kind":"BOTTOM","assertions":6},{"name":"different-seeds-same-extractor/semantic/STAR","kind":"STAR","assertions":6},{"name":"different-seeds-same-extractor/semantic/TOP","kind":"TOP","assertions":6}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("repeat-i");
        let j = anonymousTestName("repeat-j");
        let p = anonymousTestDataRole("repeat-p");
        let q = anonymousTestDataRole("repeat-q");
        let x = df.getOWLAnonymousIndividual("module-repeat-x");
        let y = df.getOWLAnonymousIndividual("module-repeat-y");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1)),
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(j), y),
                df.getOWLDataPropertyAssertionAxiom(q, y, df.getOWLLiteral(2)));
        let firstGoal = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
        let secondGoal = df.getOWLDataPropertyAssertionAxiom(q, j, df.getOWLLiteral(2));

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            let first = assertAnonymousConsequencePreserved(
                    extractor, source, firstGoal, p, i);
            assertAnonymousConsequencePreserved(extractor, source, secondGoal, q, j);
            let again = assertAnonymousConsequencePreserved(
                    extractor, source, firstGoal, p, i);
            assertEquals(first, again, "An intervening seed changed the earlier module");
            // No requirement to omit the other component: BOTTOM can legitimately
            // retain both because positive data assertions are globally non-local.

});

});
