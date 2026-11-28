# Third-party notices

The package license is LGPL-3.0-or-later. `LICENSE` contains the package license.

## OWLAPI locality implementations

The TypeScript implementations in `src/modularity/` adapt the OWLAPI locality algorithms under their Apache License 2.0 alternative:

- Repository: https://github.com/owlcs/owlapi
- Source commit: `dee53400f3da0fe009bd50af1285b28095fa5178`
- Source files: `tools/src/main/java/org/semanticweb/owlapi/modularity/locality/{SemanticLocalityEvaluator,SyntacticLocalityEvaluator,LocalityModuleExtractor}.java` and `api/src/main/java/org/semanticweb/owlapi/vocab/OWL2Datatype.java`.
- The `ToolsLocalityEvaluator` and `ToolsModuleExtractor` adapt `tools/src/main/java/org/semanticweb/owlapitools/decomposition/{SyntacticLocalityChecker,BotEquivalenceEvaluator,TopEquivalenceEvaluator,Modularizer,SigIndex,Signature,AxiomWrapper}.java`. These files have no individual headers; the pinned repository root `pom.xml` declares Apache-2.0 and LGPL-3.0 alternatives. Attribution: OWLAPI / OWLAPI tools contributors. The adaptations use Apache-2.0, retaining stateful visitor fall-throughs, cardinality decisions, literal-object assertion checks, indexed global checks and restricted extraction queues.
- Additional sources: `tools/src/main/java/org/semanticweb/owlapi/modularity/AtomicDecomposition.java`, `tools/src/main/java/com/clarkparsia/owlapi/modularity/locality/SyntacticLocalityEvaluator.java`, and `tools/src/main/java/uk/ac/manchester/cs/owlapi/modularity/SyntacticLocalityModuleExtractor.java`.
- Copyright 2020 Marc Robin Nolte; OWL2Datatype copyright 2014 The University of Manchester.
- Manchester segmenter copyright 2014 The University of Manchester; legacy locality evaluator copyright 2011 Clark & Parsia, LLC.
- The source offers LGPL-3.0 or Apache-2.0 alternatives. These adaptations use the Apache-2.0 alternative. The license text is included in `LICENSES/Apache-2.0.txt`.
- Modifications: algorithms and lifecycle contracts translated to strict TypeScript; recursive typed visitors replace Java visitors; Java ontology/factory interfaces use the native model and reasoner; synchronous calls serialize within the JavaScript agent. Named scope, extra-data-domain thresholds, global cardinality proxy assumptions, anonymous forest grouping and indexed module worklists are retained.
- The atomic decomposition retains recursive seed-module construction, the isolated tautology atom, transitive dependency directions and owned extractor cleanup. Manchester comparison modules retain their own legacy locality visitors, full-scan worklist, STAR alternation, declaration/annotation/individual enrichment and manager registration. These legacy answers are not delegated to the native reference evaluator. Superclass/subclass signature expansion is outside the comparison adapter's API.

`FactLocalityEvaluator`, `FactCardinalityEvaluators` and `FactModuleExtractor` adapt the pinned `tools/src/main/java/uk/ac/manchester/cs/factplusplusad/` standard/counting visitors, four bound evaluators, signature/index and ontology modularizer. `ManchesterAtomicDecomposition` adapts `org/semanticweb/owlapitools/decomposition/{Decomposer,OntologyAtom,AtomList}.java` and `uk/ac/manchester/cs/atomicdecomposition/{Atom,AtomicDecompositionImpl}.java`. The project Apache-2.0 alternative applies; attribution: OWLAPI, FaCT++ and Manchester contributors. The adaptations retain the separate legacy algorithms, wrapper identity, visitor fields, Java integer bounds, signature references, recursive class-expression overloads and dependency handling, rather than substituting native reference results.

`LegacySemanticLocality` adapts Clark & Parsia's `com/clarkparsia/owlapi/modularity/locality/SemanticLocalityEvaluator.java` (Copyright 2011 Clark & Parsia, LLC; Apache-2.0 alternative) and `org/semanticweb/owlapitools/decomposition/SemanticLocalityChecker.java` (OWLAPI tools contributors; project Apache-2.0 alternative). Their distinct bottom replacement, declaration-only preprocessing, nested-expression loops and original entailment queries call the native TypeScript reasoner. Explicit comparison-session cleanup releases the adapter-owned reasoners and temporary ontologies; no query answers are substituted.

The Java reference files are not runtime dependencies. No JVM, JAR or Java service is required by these modules.

## HermiT source tests and adaptations

Source tests and references use `owlcs/hermit-reasoner` commit `94bdca96647789de51d9f8c47a20f4b0bb22d076`. Their source notices and LGPL/GPL license copies are in `test/hermit-source/` in the source repository. Package modules retain their existing HermiT attribution. Test translation does not change the original Java snapshot or resource hashes; reviewed XSD 1.1 date expectation corrections are listed separately in the source validation artifacts.

## JAutomata source tests

`test/hermit-source/cases/rationals/` adapts the JAutomata tests bundled in the pinned HermiT source. The original notice is retained below. Native role symbols and TypeScript collection/iterator adapters replace the Java runtime.

Copyright 2005 Arnaud Bailly - NORSYS/LIFL

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

(1) Redistributions of source code must retain the above copyright
notice, this list of conditions and the following disclaimer.

(2) Redistributions in binary form must reproduce the above copyright
notice, this list of conditions and the following disclaimer in
the documentation and/or other materials provided with the
distribution.

(3) The name of the author may not be used to endorse or promote
products derived from this software without specific prior
written permission.

THIS SOFTWARE IS PROVIDED BY THE AUTHOR ``AS IS'' AND ANY EXPRESS OR
IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT,
INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT,
STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED
OF THE POSSIBILITY OF SUCH DAMAGE.

## W3C SWRL RDF example

`test/fixtures/swrl-w3c-example6.1-1.owl` retains the unmodified bytes of [SWRL RDF example 6.1-1](https://www.w3.org/submissions/SWRL/example6.1-1.owl). Copyright © 2004 National Research Council of Canada, Network Inference, and Stanford University. All Rights Reserved. This test resource is provided under the [W3C Document License](https://www.w3.org/Consortium/Legal/2002/copyright-documents-20021231); see the [source document](https://www.w3.org/submissions/SWRL/) and the fixture provenance JSON. This notice applies to that test document, not the TypeScript implementation.
