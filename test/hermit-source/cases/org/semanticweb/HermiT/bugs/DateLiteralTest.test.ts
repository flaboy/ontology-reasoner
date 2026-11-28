// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters. Reviewed expectation corrections are registered in the port index; original snapshots and method hashes remain unchanged.
import {sourceTest, getEmptyOntology, sourceIndependentModelReasoner, m_dataFactory, sourceDateTime, datesShareTimeline, assertTrue, assertEquals} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/bugs/DateLiteralTest.java:14
sourceTest({"id":"org.semanticweb.HermiT.bugs.DateLiteralTest#shouldTruncateToMillisecondsButAccebtArbitraryPrecision()","file":"src/test/java/org/semanticweb/HermiT/bugs/DateLiteralTest.java","startLine":14,"endLine":33,"sha256":"0f34f0a1e64d5c9d3724216a0d040605cbddfdf4b2a0133a3364d0f76966248d","assertions":3,"configuration":{}}, () => {
const ont=getEmptyOntology('urn:test:date');
const lexicalValue='2018-11-01T00:44:58.37';
ont.add(m_dataFactory.getOWLDataPropertyAssertionAxiom(m_dataFactory.getOWLDataProperty('urn:test:p'),m_dataFactory.getOWLNamedIndividual('urn:test:i'),m_dataFactory.getOWLLiteral(lexicalValue+'0000',m_dataFactory.getOWLDatatype('http://www.w3.org/2001/XMLSchema#dateTime'))));
const reasoner=sourceIndependentModelReasoner(ont);
assertTrue(reasoner.isConsistent());
const dateTime1=sourceDateTime(lexicalValue),dateTime2=sourceDateTime(lexicalValue+'0101');
assertTrue(!datesShareTimeline(dateTime1,dateTime2)&&dateTime1.value.offset===dateTime2.value.offset);
assertEquals('2018-11-01T00:44:58.370101',dateTime2.toString());

});
