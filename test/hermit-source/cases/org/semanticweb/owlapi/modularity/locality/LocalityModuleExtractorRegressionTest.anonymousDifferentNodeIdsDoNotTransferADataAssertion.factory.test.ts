// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousDifferentNodeIdsDoNotTransferADataAssertion()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":526,"endLine":543,"sha256":"9adf747d4395bfdb6e995ec9abcce575f699e5ed0598f547766d13a8b8980a11","assertions":5,"configuration":{}}, [{"name":"different-node-ids/syntactic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"different-node-ids/syntactic/STAR","kind":"STAR","assertions":4},{"name":"different-node-ids/syntactic/TOP","kind":"TOP","assertions":4},{"name":"different-node-ids/semantic/BOTTOM","kind":"BOTTOM","assertions":5},{"name":"different-node-ids/semantic/STAR","kind":"STAR","assertions":5},{"name":"different-node-ids/semantic/TOP","kind":"TOP","assertions":5}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestDataRole, df, Arrays, assertAnonymousEntailment, anonymousExtract, Optional} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("different-ids-i");
        let p = anonymousTestDataRole("different-ids-p");
        let x = df.getOWLAnonymousIndividual("module-different-x");
        let y = df.getOWLAnonymousIndividual("module-different-y");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLDataPropertyAssertionAxiom(p, y, df.getOWLLiteral(1)));
        let notEntailed = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            // Different IDs do not force different domain elements, but neither
            // do they force equality. This is NON-entailment, not an inequality.
            assertAnonymousEntailment(false, source, notEntailed);
            let module = anonymousExtract(extractor, Optional.empty(), p, i);
            assertAnonymousEntailment(false, module, notEntailed);

});

});
