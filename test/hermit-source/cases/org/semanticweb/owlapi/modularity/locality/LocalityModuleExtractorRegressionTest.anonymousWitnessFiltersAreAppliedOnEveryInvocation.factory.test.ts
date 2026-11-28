// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, assertAll, sourceAxiomEquals, assertEquals, assertTrue, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousWitnessFiltersAreAppliedOnEveryInvocation()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":600,"endLine":628,"sha256":"e5ae30a20e6e1ffba8c103e563820aa4ef6c8c434830cdd9259b7cb0fb5d63be","assertions":12,"configuration":{}}, [{"name":"per-call-witness-filters/syntactic/BOTTOM","kind":"BOTTOM","assertions":11},{"name":"per-call-witness-filters/syntactic/STAR","kind":"STAR","assertions":11},{"name":"per-call-witness-filters/syntactic/TOP","kind":"TOP","assertions":11},{"name":"per-call-witness-filters/semantic/BOTTOM","kind":"BOTTOM","assertions":12},{"name":"per-call-witness-filters/semantic/STAR","kind":"STAR","assertions":12},{"name":"per-call-witness-filters/semantic/TOP","kind":"TOP","assertions":12}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Arrays, assertAnonymousConsequencePreserved, anonymousExtract, Optional, Collections, assertAnonymousEntailment} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("filter-i");
        let p = anonymousTestDataRole("filter-p");
        let x = df.getOWLAnonymousIndividual("module-filter-x");
        let anchor = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x);
        let fact = df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1));
        let goal = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
        let source = Arrays.asList(anchor, fact);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAll(
                        () => assertAnonymousConsequencePreserved(extractor, source, goal, p, i),
                        () => {
                            let module = anonymousExtract(extractor,
                                    Optional.of(axiom => !sourceAxiomEquals(axiom, anchor)), p, i);
                            assertEquals(Collections.singleton(fact), module);
                            assertAnonymousEntailment(false, module, goal);
                        },
                        () => {
                            let module = anonymousExtract(extractor,
                                    Optional.of(axiom => !sourceAxiomEquals(axiom, fact)), p, i);
                            // The isolated anchor may be retained conservatively
                            // or omitted. Neither outcome may entail the data fact.
                            assertAnonymousEntailment(false, module, goal);
                        },
                        () => assertTrue(anonymousExtract(extractor,
                                Optional.of(axiom => {void axiom; return false;}), p, i).size === 0),
                        () => assertAnonymousConsequencePreserved(extractor, source, goal, p, i));
});

});
