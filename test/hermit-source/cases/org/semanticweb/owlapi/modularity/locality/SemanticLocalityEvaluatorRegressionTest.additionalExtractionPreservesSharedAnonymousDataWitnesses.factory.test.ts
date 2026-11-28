// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceLocalityFixture, type InputAxiom} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalExtractionPreservesSharedAnonymousDataWitnesses()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":2031,"endLine":2047,"sha256":"87e380224f2078e8fea244499cb8671fc8d83665defa12d3436fc25a2db739b0","assertions":3,"configuration":{}}, [{"name":"BOTTOM/shared-anonymous-data-witness","kind":"BOTTOM","assertions":3},{"name":"TOP/shared-anonymous-data-witness","kind":"TOP","assertions":3}], (kind:LocalityKind, dynamicIndex:number) => {
void dynamicIndex;

  const {df, i, p, Arrays, checkAdditionalEntailment, additionalExtract} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");

                    let x = df.getOWLAnonymousIndividual("additional-shared-witness");
                    let anchor = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x);
                    let edge = df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1));
                    let goal = df.getOWLDataPropertyAssertionAxiom(p, i, df.getOWLLiteral(1));
                    let source = new Set<InputAxiom>(Arrays.asList(anchor, edge));
                    checkAdditionalEntailment(true, source, goal);
                    checkAdditionalEntailment(false, new Set(Arrays.asList(edge)), goal);
                    let module = additionalExtract(kind, source, i, p);
                    checkAdditionalEntailment(true, module, goal);

});
