# HermiT source test translation

Source: https://github.com/owlcs/hermit-reasoner

Pinned commit: `94bdca96647789de51d9f8c47a20f4b0bb22d076`.

Original HermiT copyright belongs to the University of Oxford and its contributors. Derived tests/helpers retain LGPL-3.0-or-later; COPYING and COPYING.LESSER are included.

The bundled `rationals` test sources have their own BSD-style notice, preserved in THIRD_PARTY_NOTICES. Original resource files are copied byte-for-byte under `resources/`, retaining their original paths and any notices. `source-manifest.json` pins every resource hash.

`source-manifest.json` inventories all Java source tests, helpers, classes, inherited execution entries and resource hashes. This is provenance, not a claim that each method has been translated. `port-index.json` lists actual translated TypeScript method bodies and every still-pending source method. Parameterized and dynamic entry points require their instances to be expanded before completion.

`support/harness.ts` ports the datatype helpers from `AbstractReasonerTest.java` (`assertDRSatisfiable`, its cardinality overload, `assertDRSatisfiableUseCliqueOptimization`, `assertDRSatisfiableNEQ`, DR/NOT/OO/S and literal helpers). The original ontology expansion is reproduced as typed model factory calls: the same namespace `file:/c/test.owl#`, three declarations, one minimum-cardinality subclass restriction, one universal restriction per part, the class assertion, and one disjoint-property/forbidden-value assertion pair per forbidden literal. The explicit-cardinality overload preserves the `$internal$` dummy value; the clique variant omits it. Reasoner configuration preserves `throwInconsistentOntologyException: false`, and each task is disposed in `finally`.

Generated case bodies retain the exact original helper calls, argument values, statement order and assertions. Java string literals are decoded into the same Unicode values and encoded as TypeScript string literals. The importer only translates a whitelisted, fully parsed Java helper-call subset; unknown syntax remains pending, never silently removed.

`HERMIT_SOURCE_CASE` selects one source method without registering other tests. The external controller uses this to isolate synchronous hangs and memory failures in separate processes. A controller timeout is reported as inconclusive, not a logical failure or pass. Direct execution without this selector registers all methods in a generated file.

Configurations are translated from the actual `getConfiguration` method bodies, including inheritance and explicit enum/boolean assignments. `translatedExecutions` maps the same source body to each concrete test class with that class's configuration. The controller supplies it through `HERMIT_SOURCE_CONFIGURATION`; generated default metadata and all execution overrides are checked against the source. Unsupported configuration statements stop generation instead of falling back to defaults.

With Node 24 and npm: `npm run type-check:hermit-source` checks all TS tests, and `npm run test:hermit-source` runs the mapped executions. The latter intentionally exits nonzero while source assertions, runtime failures or adapter gaps remain. Reports default to ignored `test/hermit-source/results/`. Source completeness is a separate strict gate in the parent project's `tools/owl-audit/hermit-source-check.ts`; a successful subset does not mean the complete test suite has been ported.

Do not edit expected results to match the fork, declare unported methods passed, or treat the existing `hermit-oracles*.test.js` suite as full equivalence: those files contain explicitly documented divergences that need reconciliation.


The extended helpers port property taxonomy assertions without flattening equivalence groups: named and inverse property IRIs retain the source spelling and the original `assertContainsAll` size/membership checks. `IRIs` and vararg array calls preserve source expansion rules.

`FixtureOntology` reproduces test-side OWLAPI mutation/listener ordering. It changes the actual ontology model and queues the actual reasoner change; it does not flush, rebuild, substitute answers or fix the engine. Assertions before and after the source's explicit `flush()` remain in their original order. Query wrappers expose the real Node/NodeSet result containers under the source's stream spelling and preserve one-use stream counts.

A result with the wrong public shape raises `EngineContractMismatchError` and is reported as `engine-api-mismatch`, not an adapter success. For example, the current fork returns NodeSet from `getSameIndividuals`, while the HermiT source expects Node; this is kept as a failure. The TypeScript application declaration reflects the current runtime shape until a separately verified engine fix changes it. No reasoning implementation has been repaired as part of this source-port stage.

Node strip-only execution is checked with `erasableSyntaxOnly`; Java long literals outside the safe numeric range remain pending instead of being rounded. Generated whitespace outside string tokens is normalized, while source snapshots and resource bytes remain unchanged.


`ClausificationDatatypesTest` is expanded from its actual `@MethodSource("tests")` body into all 32 argument rows. The provider is interpreted under a closed string/`Arguments.of` grammar, with its ID and SHA retained; no Java code executes. Each row runs the same translated test body in its own process, with its original name, ontology input and expected strings. The source helper's prefix setup, atom ordering, equality notation and sorted string comparison are ported over the real clausifier output. Fresh internal identifiers are not renamed to force a match.

Source methods and expanded instances are counted separately: a parameterized method is one translated source method and may have many executions. Coverage also records the number of original concrete source entries represented, so expanded row counts cannot incorrectly subtract from the remaining source-entry count. Parameter rows, callback signatures, provider bodies, configurations and execution IDs are all checked. The source gate re-parses the 82 pinned Java files to reconnect each stored method/body to its original source, rather than trusting a disconnected body snapshot.

`try { loadReasonerWithAxioms(...); fail(); } catch (RuntimeException ...) {}` keeps the original assertion semantics. Only a tagged error originating from engine loading can satisfy the expectation. Missing exceptions fail; source assertion failures, fixture parsing errors and failing fixture callbacks propagate instead of producing a false pass.


`NormalizationTest` now ports all 24 source methods and its actual intermediate-axiom reconstruction: concept inclusions, simple object/data property inclusions, HasKey axioms and facts. It reads the real `OWLNormalization` state. A test-only OWLAPI spelling adapter reproduces the inspected SimpleRenderer type/component ordering and the applicable IRI/NCName rules; unknown model types still raise explicit adapter errors. This is not a production OWLAPI replacement or a claim that Java/Maven was executed.

The rendering/comparison reference is the upstream OWLAPI version5 source pinned at `dee53400f3da0fe009bd50af1285b28095fa5178`, with per-file hashes recorded in the parent validation artifacts. These derived test helpers retain the University of Manchester/OWLAPI contributors' LGPL-3.0-or-later attribution. HermiT declares a 5.5.2-SNAPSHOT coordinate; inspecting a pinned renderer source is not a reproduced Maven snapshot.

`NormalizationTest.testKeys2` is a reviewed, source-SHA-pinned conditional translation. Its three ifs, two candidate sets, spacing and two potential assertions are retained verbatim in control-flow meaning. In particular, it rejects the first candidate alone and passes the second with zero executed JUnit assertions. A successful conditional test must report evaluated set conditions and no more than the original potential assertion count; ordinary methods retain exact assertion-count checks. Only this verified source translation receives that policy. Branch guards exercise both rejection paths and the zero-assertion success path using the actual TS helper functions. HashSet traversal is unspecified; its join is used only on an already-unequal rejection path in this fixed source test, so diagnostic iteration order does not change the decision.
