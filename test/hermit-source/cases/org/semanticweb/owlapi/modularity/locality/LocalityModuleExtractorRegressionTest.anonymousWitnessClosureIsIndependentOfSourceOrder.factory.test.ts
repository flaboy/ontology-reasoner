// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, assertEquals, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousWitnessClosureIsIndependentOfSourceOrder()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":676,"endLine":700,"sha256":"babfd1afe54b9724c417f027d367f545b21b724bf7eaac27420cce32bfd76459","assertions":4,"configuration":{}}, [{"name":"source-order-forward/syntactic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"source-order-forward/syntactic/STAR","kind":"STAR","assertions":3},{"name":"source-order-forward/syntactic/TOP","kind":"TOP","assertions":3},{"name":"source-order-forward/semantic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"source-order-forward/semantic/STAR","kind":"STAR","assertions":4},{"name":"source-order-forward/semantic/TOP","kind":"TOP","assertions":4},{"name":"source-order-reverse/syntactic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"source-order-reverse/syntactic/STAR","kind":"STAR","assertions":3},{"name":"source-order-reverse/syntactic/TOP","kind":"TOP","assertions":3},{"name":"source-order-reverse/semantic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"source-order-reverse/semantic/STAR","kind":"STAR","assertions":4},{"name":"source-order-reverse/semantic/TOP","kind":"TOP","assertions":4},{"name":"source-order-rotate/syntactic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"source-order-rotate/syntactic/STAR","kind":"STAR","assertions":3},{"name":"source-order-rotate/syntactic/TOP","kind":"TOP","assertions":3},{"name":"source-order-rotate/semantic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"source-order-rotate/semantic/STAR","kind":"STAR","assertions":4},{"name":"source-order-rotate/semantic/TOP","kind":"TOP","assertions":4}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Arrays, a, sub, b, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("order-i");
        let p = anonymousTestDataRole("order-p");
        let x = df.getOWLAnonymousIndividual("module-order-x");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1)),
                df.getOWLDataPropertyDomainAxiom(p, a),
                sub(a, b));
        let goal = df.getOWLClassAssertionAxiom(b, i);

const orderIndex=Math.floor(dynamicIndex/6); const extractionSource=orderIndex===0?source:orderIndex===1?[...source].reverse():[source[source.length-1]!,...source.slice(0,-1)];
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

                let module = assertAnonymousConsequencePreserved(
                        extractor, source, goal, b, i);
                // All four original axioms are necessary for B(i) in this fixture.
                assertEquals(new Set(source), module);

});

});
