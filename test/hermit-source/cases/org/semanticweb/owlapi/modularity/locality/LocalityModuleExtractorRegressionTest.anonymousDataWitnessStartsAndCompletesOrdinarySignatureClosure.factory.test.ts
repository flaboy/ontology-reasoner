// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousDataWitnessStartsAndCompletesOrdinarySignatureClosure()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":491,"endLine":506,"sha256":"e588767c182bd19ff713babdc95e16c8b0b22287b26d952beb8673b30013ee09","assertions":3,"configuration":{}}, [{"name":"data-domain-signature-closure/syntactic/BOTTOM","kind":"BOTTOM","assertions":2},{"name":"data-domain-signature-closure/syntactic/STAR","kind":"STAR","assertions":2},{"name":"data-domain-signature-closure/syntactic/TOP","kind":"TOP","assertions":2},{"name":"data-domain-signature-closure/semantic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"data-domain-signature-closure/semantic/STAR","kind":"STAR","assertions":3},{"name":"data-domain-signature-closure/semantic/TOP","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Arrays, a, sub, b, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("closure-i");
        let p = anonymousTestDataRole("closure-p");
        let x = df.getOWLAnonymousIndividual("module-closure-x");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1)),
                df.getOWLDataPropertyDomainAxiom(p, a),
                sub(a, b));
        let goal = df.getOWLClassAssertionAxiom(b, i);
        // Neither p nor A is in the seed. Keeping a witness-related axiom must
        // still trigger the ordinary class/data-property signature fixed point.

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAnonymousConsequencePreserved(extractor, source, goal, b, i);
});

});
