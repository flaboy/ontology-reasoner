// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceAnonymousModuleFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousIndividuallyLocalAnchorsJointlyForceNamedEquality()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":453,"endLine":469,"sha256":"3087bc61d5dba928893565aebfb2236ae4fa1656d97340178c3e742ca3a7b59b","assertions":5,"configuration":{}}, [{"name":"all-members-individually-local/syntactic/BOTTOM","kind":"BOTTOM","assertions":4},{"name":"all-members-individually-local/syntactic/STAR","kind":"STAR","assertions":4},{"name":"all-members-individually-local/syntactic/TOP","kind":"TOP","assertions":4},{"name":"all-members-individually-local/semantic/BOTTOM","kind":"BOTTOM","assertions":5},{"name":"all-members-individually-local/semantic/STAR","kind":"STAR","assertions":5},{"name":"all-members-individually-local/semantic/TOP","kind":"TOP","assertions":5}], (kind:LocalityKind, dynamicIndex:number) => {
  const {runAnonymousExtractor, anonymousTestName, df, Arrays, assertAnonymousEntailment, Collections, assertAnonymousConsequencePreserved} = sourceAnonymousModuleFixture();

        let i = anonymousTestName("equality-i");
        let j = anonymousTestName("equality-j");
        let x = df.getOWLAnonymousIndividual("module-equality-x");
        let left = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x);
        let right = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(j), x);
        let goal = df.getOWLSameIndividualAxiom(i, j);
        let source = Arrays.asList(left, right);

const extractionSource=source;
runAnonymousExtractor(kind,dynamicIndex%6>=3,extractionSource,extractor=>{

            // Each existential assertion alone is valid. Together they imply i=j.
            // A repair triggered ONLY by a non-local member misses this component.
            assertAnonymousEntailment(false, Collections.singleton(left), goal);
            assertAnonymousEntailment(false, Collections.singleton(right), goal);
            assertAnonymousConsequencePreserved(extractor, source, goal, i, j);

});

});
