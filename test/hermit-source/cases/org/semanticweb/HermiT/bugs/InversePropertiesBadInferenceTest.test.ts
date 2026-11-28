// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceCheckBadInverse} from "../../../../../support/harness.ts";

// src/test/java/org/semanticweb/HermiT/bugs/InversePropertiesBadInferenceTest.java:17
sourceTest({"id":"org.semanticweb.HermiT.bugs.InversePropertiesBadInferenceTest#should()","file":"src/test/java/org/semanticweb/HermiT/bugs/InversePropertiesBadInferenceTest.java","startLine":17,"endLine":38,"sha256":"4d6ff45abc5440ca47010b3d6e6668a835a404c414cb583435e7db48ecedc7dc","assertions":1,"configuration":{}}, () => {
sourceCheckBadInverse("Prefix: : <http://example.org/>\nOntology: <http://asdf>\n\nObjectProperty: hasBigPart\n    SubPropertyOf: hasPart, inverse (partOf)\nObjectProperty: hasPart\n    InverseOf: partOf\nObjectProperty: partOf\n    Characteristics: Transitive\n    InverseOf: hasPart");

});
