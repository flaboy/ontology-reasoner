// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {sourceDynamicTest, type LocalityKind, sourceLocalityFixture} from "../../../../../../support/harness.ts";
sourceDynamicTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest#additionalDataRestrictionMatrix()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorRegressionTest.java","startLine":1351,"endLine":1399,"sha256":"d109e92d88ce21ebdc1dfec44483c27b1df616d3191ba9926b6377205cf27d72","assertions":1,"configuration":{}}, [{"name":"BOTTOM/absent/hasValue","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/empty/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/numeric-value-aliases/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer-interval-1-to-3/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-intersect-string/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-without-true/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/double-complement-boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/overlapping-union/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/integer/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/complement-boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/top/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/absent/boolean-or-not-boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/hasValue","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/empty/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/numeric-value-aliases/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer-interval-1-to-3/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-intersect-string/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-without-true/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/double-complement-boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/overlapping-union/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/integer/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/complement-boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/top/exact-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/some","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/all","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/min-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/max-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/exact-0","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/min-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/max-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/exact-1","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/min-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/max-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/exact-2","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/min-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/max-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/exact-3","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/min-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/max-4","kind":"BOTTOM","assertions":1},{"name":"BOTTOM/retained/boolean-or-not-boolean/exact-4","kind":"BOTTOM","assertions":1},{"name":"TOP/absent/hasValue","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/some","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/all","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/empty/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/some","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/all","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/some","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/all","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/numeric-value-aliases/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/some","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/all","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/integer-interval-1-to-3/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/some","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/all","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-intersect-string/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/some","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/all","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-without-true/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/some","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/all","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/double-complement-boolean/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/some","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/all","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/overlapping-union/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/some","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/all","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/integer/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/some","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/all","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/complement-boolean/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/top/some","kind":"TOP","assertions":1},{"name":"TOP/absent/top/all","kind":"TOP","assertions":1},{"name":"TOP/absent/top/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/top/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/top/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/top/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/top/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/top/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/top/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/top/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/top/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/top/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/top/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/top/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/top/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/top/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/top/exact-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/some","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/all","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/absent/boolean-or-not-boolean/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/hasValue","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/some","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/all","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/empty/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/some","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/all","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/some","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/all","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/numeric-value-aliases/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/some","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/all","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/integer-interval-1-to-3/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/some","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/all","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-intersect-string/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/some","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/all","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-without-true/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/some","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/all","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/double-complement-boolean/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/some","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/all","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/overlapping-union/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/some","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/all","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/integer/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/some","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/all","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/complement-boolean/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/top/some","kind":"TOP","assertions":1},{"name":"TOP/retained/top/all","kind":"TOP","assertions":1},{"name":"TOP/retained/top/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/top/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/top/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/top/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/top/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/top/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/top/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/top/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/top/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/top/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/top/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/top/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/top/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/top/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/top/exact-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/some","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/all","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/min-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/max-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/exact-0","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/min-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/max-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/exact-1","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/min-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/max-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/exact-2","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/min-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/max-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/exact-3","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/min-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/max-4","kind":"TOP","assertions":1},{"name":"TOP/retained/boolean-or-not-boolean/exact-4","kind":"TOP","assertions":1}], (kind:LocalityKind, dynamicIndex:number) => {
void kind;
switch(dynamicIndex){
case 0: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataHasValue(p, df.getOWLLiteral("x")), false, true, Arrays.asList());
 break;
}
case 1: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 2: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 3: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 4: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 5: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 6: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 7: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 8: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 9: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 10: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 11: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 12: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 13: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 14: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 15: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 16: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 17: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 18: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 19: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 20: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 21: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 22: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 23: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 24: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 25: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 26: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 27: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 28: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 29: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 30: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 31: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 32: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 33: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 34: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 35: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 36: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 37: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 38: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 39: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 40: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 41: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 42: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 43: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 44: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 45: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 46: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 47: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 48: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 49: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 50: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 51: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 52: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 53: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 54: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 55: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 56: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 57: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 58: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 59: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 60: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 61: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 62: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 63: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 64: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 65: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 66: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 67: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 68: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 69: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 70: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 71: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 72: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 73: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 74: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 75: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 76: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 77: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 78: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 79: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 80: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 81: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 82: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 83: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 84: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 85: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 86: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 87: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 88: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 89: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 90: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 91: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 92: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 93: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 94: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 95: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 96: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 97: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 98: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 99: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 100: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 101: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 102: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 103: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 104: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 105: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 106: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 107: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 108: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 109: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 110: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 111: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 112: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 113: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 114: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 115: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 116: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 117: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 118: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 119: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 120: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 121: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 122: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 123: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 124: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 125: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 126: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 127: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 128: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 129: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 130: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 131: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 132: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 133: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 134: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 135: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 136: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 137: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 138: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 139: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 140: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 141: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 142: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 143: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 144: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 145: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 146: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 147: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 148: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 149: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 150: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 151: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 152: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 153: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 154: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 155: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 156: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 157: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 158: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 159: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 160: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 161: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 162: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 163: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 164: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 165: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 166: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 167: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 168: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 169: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 170: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 171: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 172: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 173: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 174: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 175: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 176: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 177: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 178: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 179: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 180: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 181: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 182: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 183: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 184: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 185: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 186: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 187: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 188: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 189: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 190: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 191: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 192: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 193: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 194: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 195: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 196: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 197: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 198: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 199: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 200: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 201: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 202: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 203: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 204: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 205: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataHasValue(p, df.getOWLLiteral("x")), false, false, Arrays.asList(p));
 break;
}
case 206: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 207: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), false, false, Arrays.asList(p));
 break;
}
case 208: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 209: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 210: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 211: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 212: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 213: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 214: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 215: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 216: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 217: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 218: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 219: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 220: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 221: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 222: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 223: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 224: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 225: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 226: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 227: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 228: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 229: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 230: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 231: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 232: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 233: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 234: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 235: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 236: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 237: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 238: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 239: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 240: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 241: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 242: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 243: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 244: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 245: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 246: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 247: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 248: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 249: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 250: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 251: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 252: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 253: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 254: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 255: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 256: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 257: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 258: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 259: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList(p));
 break;
}
case 260: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 261: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 262: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 263: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 264: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 265: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 266: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 267: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 268: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 269: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList(p));
 break;
}
case 270: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 271: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList(p));
 break;
}
case 272: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList(p));
 break;
}
case 273: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList(p));
 break;
}
case 274: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 275: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, false, Arrays.asList(p));
 break;
}
case 276: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 277: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 278: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 279: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 280: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 281: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 282: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 283: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 284: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 285: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 286: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 287: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 288: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 289: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 290: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 291: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 292: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 293: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 294: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 295: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 296: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 297: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 298: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 299: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 300: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 301: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 302: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 303: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 304: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 305: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 306: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 307: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 308: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 309: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 310: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 311: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 312: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 313: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 314: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 315: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 316: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 317: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 318: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 319: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 320: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 321: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 322: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 323: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 324: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 325: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 326: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 327: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 328: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 329: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 330: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 331: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 332: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 333: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 334: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 335: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 336: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 337: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 338: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 339: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 340: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 341: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 342: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 343: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 344: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList(p));
 break;
}
case 345: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 346: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 347: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 348: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 349: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 350: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 351: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 352: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 353: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 354: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 355: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 356: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 357: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 358: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 359: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 360: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 361: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList(p));
 break;
}
case 362: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 363: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 364: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 365: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 366: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 367: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 368: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 369: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 370: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 371: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 372: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 373: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 374: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 375: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 376: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 377: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getTopDatatype()), true, false, Arrays.asList(p));
 break;
}
case 378: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getTopDatatype()), true, false, Arrays.asList(p));
 break;
}
case 379: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 380: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 381: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 382: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 383: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 384: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 385: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 386: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 387: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 388: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 389: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 390: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 391: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 392: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 393: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 394: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 395: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 396: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 397: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 398: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 399: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 400: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 401: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 402: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 403: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 404: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 405: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 406: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 407: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 408: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 409: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("BOTTOM", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 410: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataHasValue(p, df.getOWLLiteral("x")), true, false, Arrays.asList());
 break;
}
case 411: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 412: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 413: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 414: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 415: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 416: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 417: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 418: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 419: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 420: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 421: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 422: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 423: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 424: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 425: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 426: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList());
 break;
}
case 427: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList());
 break;
}
case 428: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 429: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 430: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 431: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 432: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 433: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 434: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 435: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 436: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 437: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 438: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 439: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 440: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 441: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 442: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 443: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList());
 break;
}
case 444: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList());
 break;
}
case 445: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 446: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 447: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 448: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 449: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 450: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 451: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 452: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 453: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 454: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 455: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 456: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 457: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 458: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 459: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 460: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList());
 break;
}
case 461: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList());
 break;
}
case 462: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 463: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 464: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 465: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 466: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 467: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 468: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 469: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 470: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 471: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 472: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 473: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 474: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 475: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 476: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 477: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList());
 break;
}
case 478: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList());
 break;
}
case 479: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 480: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 481: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 482: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 483: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 484: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 485: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 486: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 487: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 488: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 489: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 490: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 491: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 492: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 493: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 494: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList());
 break;
}
case 495: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList());
 break;
}
case 496: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 497: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 498: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 499: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 500: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 501: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 502: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 503: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 504: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 505: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 506: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 507: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 508: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 509: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 510: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 511: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList());
 break;
}
case 512: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList());
 break;
}
case 513: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 514: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 515: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 516: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 517: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 518: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 519: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 520: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 521: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 522: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 523: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 524: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 525: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 526: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 527: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 528: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 529: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 530: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 531: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 532: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 533: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 534: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 535: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 536: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 537: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 538: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 539: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 540: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 541: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 542: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 543: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 544: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 545: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList());
 break;
}
case 546: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList());
 break;
}
case 547: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 548: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 549: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 550: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 551: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 552: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 553: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 554: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 555: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 556: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 557: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 558: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 559: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 560: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 561: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList());
 break;
}
case 562: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 563: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, true, Arrays.asList());
 break;
}
case 564: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 565: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 566: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 567: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 568: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 569: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 570: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 571: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 572: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 573: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 574: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 575: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 576: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 577: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 578: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList());
 break;
}
case 579: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 580: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, true, Arrays.asList());
 break;
}
case 581: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 582: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 583: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 584: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 585: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 586: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 587: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 588: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 589: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 590: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 591: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 592: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 593: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 594: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 595: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getTopDatatype()), true, false, Arrays.asList());
 break;
}
case 596: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 597: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getTopDatatype()), false, true, Arrays.asList());
 break;
}
case 598: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 599: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 600: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 601: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 602: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 603: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 604: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 605: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 606: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 607: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 608: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 609: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 610: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 611: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 612: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList());
 break;
}
case 613: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 614: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList());
 break;
}
case 615: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataHasValue(p, df.getOWLLiteral("x")), false, false, Arrays.asList(p));
 break;
}
case 616: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 617: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getTopDatatype())), false, false, Arrays.asList(p));
 break;
}
case 618: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 619: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 620: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 621: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 622: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 623: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 624: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 625: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 626: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 627: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 628: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 629: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 630: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 631: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), true, false, Arrays.asList(p));
 break;
}
case 632: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getTopDatatype())), false, true, Arrays.asList(p));
 break;
}
case 633: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 634: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 635: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 636: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 637: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 638: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 639: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 640: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 641: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 642: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 643: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, false, Arrays.asList(p));
 break;
}
case 644: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 645: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 646: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 647: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 648: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), true, false, Arrays.asList(p));
 break;
}
case 649: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_BOOLEAN)), false, true, Arrays.asList(p));
 break;
}
case 650: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 651: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 652: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 653: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 654: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 655: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 656: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 657: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, false, Arrays.asList(p));
 break;
}
case 658: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 659: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 660: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 661: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 662: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 663: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 664: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 665: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), true, false, Arrays.asList(p));
 break;
}
case 666: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataOneOf(df.getOWLLiteral("1", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("01", additionalDatatype(OWL2Datatype.XSD_INTEGER)), df.getOWLLiteral("1.0", additionalDatatype(OWL2Datatype.XSD_DECIMAL)))), false, true, Arrays.asList(p));
 break;
}
case 667: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 668: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 669: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList(p));
 break;
}
case 670: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 671: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 672: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 673: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 674: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 675: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 676: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 677: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 678: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 679: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList(p));
 break;
}
case 680: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, false, Arrays.asList(p));
 break;
}
case 681: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList(p));
 break;
}
case 682: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), true, false, Arrays.asList(p));
 break;
}
case 683: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, OWLFacet, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDatatypeRestriction(additionalDatatype(OWL2Datatype.XSD_INTEGER), df.getOWLFacetRestriction(OWLFacet.MIN_INCLUSIVE, df.getOWLLiteral(1)), df.getOWLFacetRestriction(OWLFacet.MAX_INCLUSIVE, df.getOWLLiteral(3)))), false, true, Arrays.asList(p));
 break;
}
case 684: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 685: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, false, Arrays.asList(p));
 break;
}
case 686: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 687: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 688: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 689: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 690: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 691: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 692: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 693: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 694: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 695: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 696: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 697: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 698: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 699: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), true, false, Arrays.asList(p));
 break;
}
case 700: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), additionalDatatype(OWL2Datatype.XSD_STRING))), false, true, Arrays.asList(p));
 break;
}
case 701: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 702: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 703: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 704: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 705: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 706: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 707: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 708: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, false, Arrays.asList(p));
 break;
}
case 709: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 710: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 711: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 712: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 713: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 714: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 715: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 716: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), true, false, Arrays.asList(p));
 break;
}
case 717: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataIntersectionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(df.getOWLDataOneOf(df.getOWLLiteral(true))))), false, true, Arrays.asList(p));
 break;
}
case 718: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 719: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 720: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 721: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 722: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 723: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 724: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 725: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 726: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 727: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 728: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 729: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 730: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 731: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 732: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 733: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 734: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, true, Arrays.asList(p));
 break;
}
case 735: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 736: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 737: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 738: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 739: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 740: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 741: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 742: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 743: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 744: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 745: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, false, Arrays.asList(p));
 break;
}
case 746: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 747: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 748: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 749: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 750: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), true, false, Arrays.asList(p));
 break;
}
case 751: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataOneOf(df.getOWLLiteral(true)))), false, true, Arrays.asList(p));
 break;
}
case 752: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 753: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 754: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), true, false, Arrays.asList(p));
 break;
}
case 755: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 756: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 757: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 758: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 759: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 760: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 761: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 762: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 763: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 764: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 765: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 766: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 767: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 768: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, additionalDatatype(OWL2Datatype.XSD_INTEGER)), false, false, Arrays.asList(p));
 break;
}
case 769: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 770: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 771: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), true, false, Arrays.asList(p));
 break;
}
case 772: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 773: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 774: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 775: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 776: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 777: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 778: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 779: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 780: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 781: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 782: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 783: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 784: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 785: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN))), false, false, Arrays.asList(p));
 break;
}
case 786: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 787: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getTopDatatype()), true, false, Arrays.asList(p));
 break;
}
case 788: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getTopDatatype()), true, false, Arrays.asList(p));
 break;
}
case 789: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 790: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 791: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 792: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 793: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 794: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 795: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 796: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 797: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 798: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 799: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 800: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 801: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 802: {
  const {checkExtension, df, p, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getTopDatatype()), false, false, Arrays.asList(p));
 break;
}
case 803: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataSomeValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 804: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataAllValuesFrom(p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 805: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), true, false, Arrays.asList(p));
 break;
}
case 806: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 807: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(0, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 808: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 809: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 810: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(1, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 811: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 812: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 813: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(2, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 814: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 815: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 816: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(3, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 817: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMinCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 818: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataMaxCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
case 819: {
  const {checkExtension, df, p, additionalDatatype, OWL2Datatype, Arrays} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorRegressionTest");
checkExtension("TOP", df.getOWLDataExactCardinality(4, p, df.getOWLDataUnionOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN), df.getOWLDataComplementOf(additionalDatatype(OWL2Datatype.XSD_BOOLEAN)))), false, false, Arrays.asList(p));
 break;
}
default: throw new RangeError('Unknown source dynamic instance');
}

});
