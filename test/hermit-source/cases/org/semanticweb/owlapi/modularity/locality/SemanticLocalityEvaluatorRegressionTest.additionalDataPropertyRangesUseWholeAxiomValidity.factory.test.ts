// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceLocalityFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDataPropertyRangesUseWholeAxiomValidity()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1684,"endLine":1700,"sha256":"47c54c4ee240ce5bf2a983f570622c1f4ee3f9a609a86519f857c080eece26ba","assertions":2,"configuration":{}}, [{"name":"range/absent/empty","kind":"TOP","assertions":2},{"name":"range/retained/empty","kind":"TOP","assertions":1},{"name":"range/bottom/empty","kind":"TOP","assertions":1},{"name":"range/absent/boolean","kind":"TOP","assertions":2},{"name":"range/retained/boolean","kind":"TOP","assertions":1},{"name":"range/bottom/boolean","kind":"TOP","assertions":1},{"name":"range/absent/numeric-value-aliases","kind":"TOP","assertions":2},{"name":"range/retained/numeric-value-aliases","kind":"TOP","assertions":1},{"name":"range/bottom/numeric-value-aliases","kind":"TOP","assertions":1},{"name":"range/absent/integer-interval-1-to-3","kind":"TOP","assertions":2},{"name":"range/retained/integer-interval-1-to-3","kind":"TOP","assertions":1},{"name":"range/bottom/integer-interval-1-to-3","kind":"TOP","assertions":1},{"name":"range/absent/boolean-intersect-string","kind":"TOP","assertions":2},{"name":"range/retained/boolean-intersect-string","kind":"TOP","assertions":1},{"name":"range/bottom/boolean-intersect-string","kind":"TOP","assertions":1},{"name":"range/absent/boolean-without-true","kind":"TOP","assertions":2},{"name":"range/retained/boolean-without-true","kind":"TOP","assertions":1},{"name":"range/bottom/boolean-without-true","kind":"TOP","assertions":1},{"name":"range/absent/double-complement-boolean","kind":"TOP","assertions":2},{"name":"range/retained/double-complement-boolean","kind":"TOP","assertions":1},{"name":"range/bottom/double-complement-boolean","kind":"TOP","assertions":1},{"name":"range/absent/overlapping-union","kind":"TOP","assertions":2},{"name":"range/retained/overlapping-union","kind":"TOP","assertions":1},{"name":"range/bottom/overlapping-union","kind":"TOP","assertions":1},{"name":"range/absent/integer","kind":"TOP","assertions":2},{"name":"range/retained/integer","kind":"TOP","assertions":1},{"name":"range/bottom/integer","kind":"TOP","assertions":1},{"name":"range/absent/complement-boolean","kind":"TOP","assertions":2},{"name":"range/retained/complement-boolean","kind":"TOP","assertions":1},{"name":"range/bottom/complement-boolean","kind":"TOP","assertions":1},{"name":"range/absent/top","kind":"TOP","assertions":2},{"name":"range/retained/top","kind":"TOP","assertions":1},{"name":"range/bottom/top","kind":"TOP","assertions":1},{"name":"range/absent/boolean-or-not-boolean","kind":"TOP","assertions":2},{"name":"range/retained/boolean-or-not-boolean","kind":"TOP","assertions":1},{"name":"range/bottom/boolean-or-not-boolean","kind":"TOP","assertions":1}], (kind:LocalityKind, dynamicIndex:number) => {
void kind;
switch(dynamicIndex){
case 0: {
  const {check, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getTopDatatype())));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getTopDatatype())));
 break;
}
case 1: {
  const {checkBoth, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getTopDatatype())), p);
 break;
}
case 2: {
  const {checkBoth, df} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataComplementOf(df.getTopDatatype())));
 break;
}
case 3: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)));
 break;
}
case 4: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), p);
 break;
}
case 5: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)));
 break;
}
case 6: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))));
 break;
}
case 7: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), p);
 break;
}
case 8: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))));
 break;
}
case 9: {
  const {check, df, p, additionalDatatype, OWL2Datatype, OWLFacet} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))));
 break;
}
case 10: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype, OWLFacet} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), p);
 break;
}
case 11: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype, OWLFacet} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))));
 break;
}
case 12: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))));
 break;
}
case 13: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), p);
 break;
}
case 14: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))));
 break;
}
case 15: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))));
 break;
}
case 16: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), p);
 break;
}
case 17: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))));
 break;
}
case 18: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))));
 break;
}
case 19: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p);
 break;
}
case 20: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))));
 break;
}
case 21: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))));
 break;
}
case 22: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), p);
 break;
}
case 23: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))));
 break;
}
case 24: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)));
 break;
}
case 25: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), p);
 break;
}
case 26: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), additionalDatatype(OWL2Datatype.XSD_INTEGER)));
 break;
}
case 27: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))));
check("TOP", false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))));
 break;
}
case 28: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(false, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), p);
 break;
}
case 29: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))));
 break;
}
case 30: {
  const {check, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getTopDatatype()));
check("TOP", true, df.getOWLDataPropertyRangeAxiom(p, df.getTopDatatype()));
 break;
}
case 31: {
  const {checkBoth, df, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(p, df.getTopDatatype()), p);
 break;
}
case 32: {
  const {checkBoth, df} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getTopDatatype()));
 break;
}
case 33: {
  const {check, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
check("BOTTOM", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))));
check("TOP", true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))));
 break;
}
case 34: {
  const {checkBoth, df, p, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p);
 break;
}
case 35: {
  const {checkBoth, df, additionalDatatype, OWL2Datatype} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkBoth(true, df.getOWLDataPropertyRangeAxiom(df.getOWLBottomDataProperty(), df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))));
 break;
}
default: throw new RangeError('Unknown source dynamic instance');
}

});
