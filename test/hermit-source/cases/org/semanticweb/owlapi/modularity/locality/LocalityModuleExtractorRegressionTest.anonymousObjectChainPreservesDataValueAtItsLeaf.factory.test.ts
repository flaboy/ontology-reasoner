// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousObjectChainPreservesDataValueAtItsLeaf()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":416,"endLine":435,"sha256":"fb122c72c30a2aec41e9edf64615471331b79ee0910781bc6bc6d3e9731147ba","assertions":3,"configuration":{}}, [{"name":"object-chain-with-data-leaf/syntactic/BOTTOM","kind":"BOTTOM","assertions":2},{"name":"object-chain-with-data-leaf/syntactic/STAR","kind":"STAR","assertions":2},{"name":"object-chain-with-data-leaf/syntactic/TOP","kind":"TOP","assertions":2},{"name":"object-chain-with-data-leaf/semantic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"object-chain-with-data-leaf/semantic/STAR","kind":"STAR","assertions":3},{"name":"object-chain-with-data-leaf/semantic/TOP","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestRole, anonymousTestDataRole, df, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("chain-i");
        let r = anonymousTestRole("chain-r");
        let s = anonymousTestRole("chain-s");
        let p = anonymousTestDataRole("chain-p");
        let x = df.getOWLAnonymousIndividual("module-chain-x");
        let y = df.getOWLAnonymousIndividual("module-chain-y");
        let z = df.getOWLAnonymousIndividual("module-chain-z");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLObjectPropertyAssertionAxiom(r, x, y),
                df.getOWLObjectPropertyAssertionAxiom(s, y, z),
                df.getOWLDataPropertyAssertionAxiom(p, z, df.getOWLLiteral(1)));
        let path = df.getOWLObjectSomeValuesFrom(r,
                df.getOWLObjectSomeValuesFrom(s, df.getOWLDataHasValue(p, df.getOWLLiteral(1))));
        let goal = df.getOWLClassAssertionAxiom(path, i);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAnonymousConsequencePreserved(extractor, source, goal, r, s, p, i);
});

});
