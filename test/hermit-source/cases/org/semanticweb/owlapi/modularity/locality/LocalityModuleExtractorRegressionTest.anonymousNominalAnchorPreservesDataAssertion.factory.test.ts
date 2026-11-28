// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousNominalAnchorPreservesDataAssertion()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":356,"endLine":370,"sha256":"9d0905e73fe0c115b870065cd910d563bd30a92c55abebd41e8825282a384288","assertions":4,"configuration":{}}, [{"name":"data-assertion/syntactic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"data-assertion/syntactic/STAR","kind":"STAR","assertions":3},{"name":"data-assertion/syntactic/TOP","kind":"TOP","assertions":3},{"name":"data-assertion/semantic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"data-assertion/semantic/STAR","kind":"STAR","assertions":4},{"name":"data-assertion/semantic/TOP","kind":"TOP","assertions":4}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Arrays, assertAnonymousEntailment, Collections, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("data-i");
        let p = anonymousTestDataRole("data-p");
        let x = df.getOWLAnonymousIndividual("module-data-x");
        let anchor = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x);
        let fact = df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1));
        let goal = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
        let source = Arrays.asList(anchor, fact);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            // Without the anchor, an arbitrary subject can carry the value.
            assertAnonymousEntailment(false, Collections.singleton(fact), goal);
            assertAnonymousConsequencePreserved(extractor, source, goal, p, i);

});

});
