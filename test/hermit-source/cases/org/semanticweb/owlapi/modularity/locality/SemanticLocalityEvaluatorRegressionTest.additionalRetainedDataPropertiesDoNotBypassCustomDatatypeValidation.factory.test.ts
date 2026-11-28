// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceLocalityFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalRetainedDataPropertiesDoNotBypassCustomDatatypeValidation()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1903,"endLine":1938,"sha256":"839b863e487b8db2a438d39ec40ccc22656ce56cc7410d787bde8bfe73786747","assertions":1,"configuration":{}}, [{"name":"BOTTOM/SubClassOf(owl:Thing DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyRange(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyRange(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/SubClassOf(owl:Thing DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ClassAssertion(DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/ObjectPropertyRange(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyDomain(<urn:semantic-locality:additional#q> DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/HasKey(DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/DataPropertyRange(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>))","kind":"BOTTOM","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataSomeValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataAllValuesFrom(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataMinCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataMaxCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataExactCardinality(1 <urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyRange(<urn:semantic-locality:test#p> <urn:semantic-locality:additional#Custom>)","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataAllValuesFrom(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataMinCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataExactCardinality(1 <urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyRange(<urn:semantic-locality:test#p> DataComplementOf(<urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataSomeValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataAllValuesFrom(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataMinCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataMaxCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/SubClassOf(owl:Thing DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ClassAssertion(DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) <urn:semantic-locality:test#i>)","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyDomain(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/ObjectPropertyRange(<urn:semantic-locality:test#r> DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyDomain(<urn:semantic-locality:additional#q> DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)))","kind":"TOP","assertions":1},{"name":"TOP/HasKey(DataExactCardinality(1 <urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>)) () (<urn:semantic-locality:additional#q>))","kind":"TOP","assertions":1},{"name":"TOP/DataPropertyRange(<urn:semantic-locality:test#p> DataIntersectionOf(xsd:boolean <urn:semantic-locality:additional#Custom>))","kind":"TOP","assertions":1}], (kind:LocalityKind, dynamicIndex:number) => {
void kind;
switch(dynamicIndex){
case 0: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 1: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 2: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 3: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 4: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 5: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 6: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 7: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 8: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 9: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 10: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 11: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 12: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 13: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 14: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 15: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 16: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 17: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 18: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 19: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 20: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 21: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 22: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 23: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 24: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 25: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 26: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 27: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 28: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 29: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 30: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyRangeAxiom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 31: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 32: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 33: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 34: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 35: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 36: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 37: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 38: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 39: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 40: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 41: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 42: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 43: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 44: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 45: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 46: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 47: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 48: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 49: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 50: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 51: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 52: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 53: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 54: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 55: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 56: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 57: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 58: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 59: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 60: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 61: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 62: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 63: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 64: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 65: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 66: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 67: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 68: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 69: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 70: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 71: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 72: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 73: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 74: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 75: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 76: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 77: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 78: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 79: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 80: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 81: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 82: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 83: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 84: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 85: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 86: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 87: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLClassAssertionAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 88: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 89: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 90: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 91: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLHasKeyAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 92: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("BOTTOM", df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 93: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 94: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 95: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 96: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 97: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 98: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 99: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 100: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 101: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 102: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 103: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 104: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 105: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 106: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 107: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 108: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 109: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 110: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 111: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 112: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 113: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 114: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 115: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 116: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 117: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 118: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 119: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 120: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 121: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 122: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 123: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyRangeAxiom(p, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 124: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 125: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 126: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 127: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 128: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 129: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 130: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 131: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 132: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 133: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 134: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 135: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 136: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 137: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 138: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 139: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 140: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 141: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 142: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 143: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 144: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 145: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 146: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 147: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 148: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 149: {
  const {checkAdditionalUnsupported, df, p, IRI, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 150: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 151: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 152: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom"))))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 153: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 154: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataComplementOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 155: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 156: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 157: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 158: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 159: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 160: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 161: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 162: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 163: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 164: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 165: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 166: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 167: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 168: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 169: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 170: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 171: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 172: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 173: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 174: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 175: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 176: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 177: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 178: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 179: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLSubClassOfAxiom(df.getOWLThing(), df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 180: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, i, additionalDataProperty, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLClassAssertionAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), i), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 181: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyDomainAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 182: {
  const {checkAdditionalUnsupported, df, r, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLObjectPropertyRangeAxiom(r, df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 183: {
  const {checkAdditionalUnsupported, df, additionalDataProperty, p, IRI, additionalDatatype, OWL2Datatype, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyDomainAxiom(additionalDataProperty("q"), df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 184: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLHasKeyAxiom(df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), additionalDataProperty("q")), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
case 185: {
  const {checkAdditionalUnsupported, df, p, IRI, additionalDatatype, OWL2Datatype, additionalDataProperty, r, i} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkAdditionalUnsupported("TOP", df.getOWLDataPropertyRangeAxiom(p, df.getOWLDataIntersectionOf(df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")), additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), p, additionalDataProperty("q"), r, i, df.getOWLDatatype(IRI.create("urn:semantic-locality:additional#Custom")));
 break;
}
default: throw new RangeError('Unknown source dynamic instance');
}

});
