// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceLocalityFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalVariableDataDomainRestrictionsAreNotConstants()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1457,"endLine":1479,"sha256":"051ae819662fa0b8bd648b44c488d2dfc4d5e6ab89731ce3093c83a400f3e89b","assertions":1,"configuration":{}}, [{"name":"variable-domain/some","kind":"TOP","assertions":1},{"name":"variable-domain/all","kind":"TOP","assertions":1},{"name":"variable-domain/min-1","kind":"TOP","assertions":1},{"name":"variable-domain/min-2","kind":"TOP","assertions":1},{"name":"variable-domain/min-3","kind":"TOP","assertions":1},{"name":"variable-domain/max-0","kind":"TOP","assertions":1},{"name":"variable-domain/exact-0","kind":"TOP","assertions":1},{"name":"variable-domain/max-1","kind":"TOP","assertions":1},{"name":"variable-domain/exact-1","kind":"TOP","assertions":1},{"name":"variable-domain/max-2","kind":"TOP","assertions":1},{"name":"variable-domain/exact-2","kind":"TOP","assertions":1}], (kind:LocalityKind, dynamicIndex:number) => {
void kind;
switch(dynamicIndex){
case 0: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, additionalExtraDataValues()), false, false);
 break;
}
case 1: {
  const {checkExtension, df, p, additionalBuiltInValueUnion} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, additionalBuiltInValueUnion()), false, false);
 break;
}
case 2: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, additionalExtraDataValues()), false, false);
 break;
}
case 3: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, additionalExtraDataValues()), false, false);
 break;
}
case 4: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, additionalExtraDataValues()), false, false);
 break;
}
case 5: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, additionalExtraDataValues()), false, false);
 break;
}
case 6: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, additionalExtraDataValues()), false, false);
 break;
}
case 7: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, additionalExtraDataValues()), false, false);
 break;
}
case 8: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, additionalExtraDataValues()), false, false);
 break;
}
case 9: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, additionalExtraDataValues()), false, false);
 break;
}
case 10: {
  const {checkExtension, df, p, additionalExtraDataValues} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, additionalExtraDataValues()), false, false);
 break;
}
default: throw new RangeError('Unknown source dynamic instance');
}

});
