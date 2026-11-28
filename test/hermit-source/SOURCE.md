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
