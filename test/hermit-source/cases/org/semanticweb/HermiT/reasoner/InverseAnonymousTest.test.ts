// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceCheckInverseAnonymous} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/reasoner/InverseAnonymousTest.java:45
sourceTest({"id":"org.semanticweb.HermiT.reasoner.InverseAnonymousTest#shouldFindBigPartSingletonWithoutTransitiveCharacteristic()","file":"src/test/java/org/semanticweb/HermiT/reasoner/InverseAnonymousTest.java","startLine":45,"endLine":50,"sha256":"97a6656276674c72321b09693c2eb347d09aa313ff749a096072bc6f3f931505","assertions":3,"configuration":{}}, () => {
sourceCheckInverseAnonymous("Prefix: : <http://example.org/>\n        Ontology: <http://asdf>\n        ObjectProperty: hasBigPart\n            SubPropertyOf: hasPart, inverse (partOf)\n        ObjectProperty: hasPart\n            InverseOf:  partOf\n        ObjectProperty: partOf\n            InverseOf: hasPart");

});

// src/test/java/org/semanticweb/HermiT/reasoner/InverseAnonymousTest.java:52
sourceTest({"id":"org.semanticweb.HermiT.reasoner.InverseAnonymousTest#shouldFindBigPartSingletonWithTransitiveCharacteristic()","file":"src/test/java/org/semanticweb/HermiT/reasoner/InverseAnonymousTest.java","startLine":52,"endLine":58,"sha256":"ed9f64c0ad83f94256fe0193386ba71fef50da465058e98275f3ea48db634410","assertions":3,"configuration":{}}, () => {
sourceCheckInverseAnonymous("Prefix: : <http://example.org/>\n        Ontology: <http://asdf>\n        ObjectProperty: hasBigPart\n            SubPropertyOf: hasPart, inverse (partOf)\n        ObjectProperty: hasPart\n            InverseOf:  partOf\n        ObjectProperty: partOf\n            InverseOf: hasPart\n            Characteristics: Transitive");

});
