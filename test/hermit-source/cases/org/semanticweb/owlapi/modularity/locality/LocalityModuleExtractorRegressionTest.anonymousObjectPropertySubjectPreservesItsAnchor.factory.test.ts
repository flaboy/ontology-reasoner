// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousObjectPropertySubjectPreservesItsAnchor()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":372,"endLine":384,"sha256":"0a0a48c02633bbfb8f784ce57b6a1ba31c425d376edcfcb9c4669ca5a864ab70","assertions":3,"configuration":{}}, [{"name":"object-subject/syntactic/BOTTOM","kind":"BOTTOM","assertions":2},{"name":"object-subject/syntactic/STAR","kind":"STAR","assertions":2},{"name":"object-subject/syntactic/TOP","kind":"TOP","assertions":2},{"name":"object-subject/semantic/BOTTOM","kind":"BOTTOM","assertions":3},{"name":"object-subject/semantic/STAR","kind":"STAR","assertions":3},{"name":"object-subject/semantic/TOP","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, anonymousTestRole, df, Arrays, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("subject-i");
        let j = anonymousTestName("subject-j");
        let r = anonymousTestRole("subject-r");
        let x = df.getOWLAnonymousIndividual("module-subject-x");
        let source = Arrays.asList(
                df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x),
                df.getOWLObjectPropertyAssertionAxiom(r, x, j));
        let goal = df.getOWLObjectPropertyAssertionAxiom(r, i, j);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{
        assertAnonymousConsequencePreserved(extractor, source, goal, r, i, j);
});

});
