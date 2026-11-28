// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceLocalityFixture, sourceLoopIndex, type NormalizationEntity, assertTrue, assertEquals, LocalityOntologyManager, SemanticLocalityEvaluator, LocalityStateError, assertDoesNotThrow, assertLocalityThrows, SourceLocalityFaultFactory, UnsupportedLocalityError, SourceLocalityExecutor, type InputAxiom, sourcePropertyCondition, sourceConditionalWindow, assertFalse} from "../../../../../../support/harness.ts";

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:223
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#classAssertionsKeepIndividualsAndRespectTheClassSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":223,"endLine":230,"sha256":"55e5897bca884488440bd713c2722ea440650d9378081874a1898ae7f3cc707b","assertions":4,"configuration":{}}, () => {
  const {f, a, i, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let assertion = f.getOWLClassAssertionAxiom(a, i);
        check(LocalityClass.BOTTOM, false, assertion);
        check(LocalityClass.TOP, true, assertion);
        both(false, assertion, a);
        both(true, f.getOWLClassAssertionAxiom(f.getOWLObjectOneOf(i), i));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:232
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#individualEqualitiesAndInequalitiesAreNotDropped()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":232,"endLine":238,"sha256":"bcc742c63144db0723d7a4c55069afe62bef39a47bec3c6fab922500ae42198c","assertions":4,"configuration":{}}, () => {
  const {both, f, i, j} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        both(false, f.getOWLSameIndividualAxiom(i, j));
        both(false, f.getOWLDifferentIndividualsAxiom(i, j));
        both(false, f.getOWLSameIndividualAxiom(i, j), i, j);
        both(false, f.getOWLDifferentIndividualsAxiom(i, j), i, j);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:240
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#disjointUnionRetainsBothUnionEqualityAndPairwiseDisjointness()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":240,"endLine":257,"sha256":"8071c954e77345a99505f3b0be44893b71d8527116f3fca4356afe15a31e8ccc","assertions":7,"configuration":{}}, () => {
  const {f, a, Arrays, b, c, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let du = f.getOWLDisjointUnionAxiom(a, new Set(Arrays.asList(b, c)));
        // BOTTOM: Nothing = (Nothing union Nothing), with disjoint operands.
        check(LocalityClass.BOTTOM, true, du);
        // TOP: Thing = (Thing union Thing), but the RHS classes overlap.
        check(LocalityClass.TOP, false, du);
        both(false, du, a);
        both(false, du, a, b, c);
        let valid = f.getOWLDisjointUnionAxiom(a,
            new Set(Arrays.asList(b, f.getOWLObjectComplementOf(b))));
        // With A retained, the equation A = Thing is not a tautology.
        both(false, valid, a, b);
        // If A is absent, TOP makes it Thing and the complementary RHS
        // is a disjoint partition; BOTTOM instead makes A Nothing.
        check(LocalityClass.BOTTOM, false, valid, b);
        check(LocalityClass.TOP, true, valid, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:259
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#objectPropertyDomainAndRangeUseTheCorrectRoleSemantics()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":259,"endLine":273,"sha256":"38ebd7d3bc90713b8023d1a4168381729f73cda5806b7143f98fabd6949649be","assertions":10,"configuration":{}}, () => {
  const {f, r, a, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let domain = f.getOWLObjectPropertyDomainAxiom(r, a);
        let range = f.getOWLObjectPropertyRangeAxiom(r, a);
        check(LocalityClass.BOTTOM, true, domain, a);
        check(LocalityClass.TOP, false, domain, a);
        check(LocalityClass.BOTTOM, true, range, a);
        check(LocalityClass.TOP, false, range, a);
        check(LocalityClass.BOTTOM, false, domain, r);
        check(LocalityClass.TOP, true, domain, r);
        check(LocalityClass.BOTTOM, false, range, r);
        check(LocalityClass.TOP, true, range, r);
        both(false, domain, r, a);
        both(false, range, r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:275
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#dataPropertyDomainAndRangeUseFixedDatatypeSemantics()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":275,"endLine":291,"sha256":"ed6f0a5de386edd24ca2451228ade7ce7fe695b311c1b4ca19336939bf75a2a5","assertions":9,"configuration":{}}, () => {
  const {f, p, a, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let domain = f.getOWLDataPropertyDomainAxiom(p, a);
        check(LocalityClass.BOTTOM, true, domain, a);
        check(LocalityClass.TOP, false, domain, a);
        check(LocalityClass.BOTTOM, false, domain, p);
        check(LocalityClass.TOP, true, domain, p);

        let finite = f.getOWLDataOneOf(f.getOWLLiteral("one"));
        let finiteRange = f.getOWLDataPropertyRangeAxiom(p, finite);
        let topRange = f.getOWLDataPropertyRangeAxiom(p, f.getTopDatatype());
        check(LocalityClass.BOTTOM, true, finiteRange);
        check(LocalityClass.TOP, false, finiteRange);
        both(true, topRange);
        both(false, finiteRange, p);
        both(true, topRange, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:293
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#objectSubpropertyInclusionsDistinguishAntecedentAndConsequent()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":293,"endLine":302,"sha256":"861a540730f10272ee78896f1c3d950bec0d0f1545eef4e4eb86f6e2c9145ffe","assertions":6,"configuration":{}}, () => {
  const {f, r, s, both, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let sub = f.getOWLSubObjectPropertyOfAxiom(r, s);
        both(true, sub);
        check(LocalityClass.BOTTOM, false, sub, r);
        check(LocalityClass.TOP, true, sub, r);
        check(LocalityClass.BOTTOM, true, sub, s);
        check(LocalityClass.TOP, false, sub, s);
        both(false, sub, r, s);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:304
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#dataSubpropertyInclusionsDistinguishAntecedentAndConsequent()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":304,"endLine":314,"sha256":"67dff4b730459d1c7ca73738ed00e5b881a3ea72220097c175b4aa8b83691af8","assertions":6,"configuration":{}}, () => {
  const {f, p, q, both, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let sub = f.getOWLSubDataPropertyOfAxiom(p, q);
        both(true, sub);
        check(LocalityClass.BOTTOM, false, sub, p);
        check(LocalityClass.TOP, true, sub, p);
        check(LocalityClass.BOTTOM, true, sub, q);
        // TOP requires U_data <= q, which fails for any q that is not full.
        check(LocalityClass.TOP, false, sub, q);
        both(false, sub, p, q);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:316
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#inverseObjectPropertiesRetainInverseSemantics()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":316,"endLine":325,"sha256":"d4411af51d4364fc0d98aa3c97c67126ec9f19c6e8975af23904477f3208fc1d","assertions":4,"configuration":{}}, () => {
  const {f, r, s, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let inverse = f.getOWLInverseObjectPropertiesAxiom(r, s);
        both(true, inverse);
        both(false, inverse, r);
        both(false, inverse, r, s);
        let reflexiveInverse = f.getOWLInverseObjectPropertiesAxiom(
                r, f.getOWLObjectInverseOf(r));
        both(true, reflexiveInverse, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:327
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#objectPropertyEquivalenceAndDisjointnessSurviveOperandCollisions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":327,"endLine":339,"sha256":"0a7b276117f6514150dd7416babc2961c3f726cafb6e840688452e790fcaa319","assertions":8,"configuration":{}}, () => {
  const {f, r, s, both, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let equiv = f.getOWLEquivalentObjectPropertiesAxiom(r, s);
        both(true, equiv);
        both(false, equiv, r);
        both(false, equiv, r, s);
        let disjoint = f.getOWLDisjointObjectPropertiesAxiom(r, s);
        check(LocalityClass.BOTTOM, true, disjoint);
        check(LocalityClass.TOP, false, disjoint);
        check(LocalityClass.BOTTOM, true, disjoint, r);
        check(LocalityClass.TOP, false, disjoint, r);
        both(false, disjoint, r, s);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:341
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#dataPropertyEquivalenceAndDisjointnessSurviveOperandCollisions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":341,"endLine":355,"sha256":"58568a7849c74298a4ea47e2cc621fc6346c9087d747c57e7a7d9e0b72432a45","assertions":9,"configuration":{}}, () => {
  const {f, p, q, both, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let equiv = f.getOWLEquivalentDataPropertiesAxiom(p, q);
        both(true, equiv);
        check(LocalityClass.BOTTOM, false, equiv, p);
        // TOP needs U_data <= p, see dataSubpropertyInclusionsDistinguishAntecedentAndConsequent.
        check(LocalityClass.TOP, false, equiv, p);
        both(false, equiv, p, q);
        let disjoint = f.getOWLDisjointDataPropertiesAxiom(p, q);
        check(LocalityClass.BOTTOM, true, disjoint);
        check(LocalityClass.TOP, false, disjoint);
        check(LocalityClass.BOTTOM, true, disjoint, p);
        check(LocalityClass.TOP, false, disjoint, p);
        both(false, disjoint, p, q);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:357
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#positiveAndNegativeObjectPropertyAssertionsAreDual()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":357,"endLine":367,"sha256":"5e9dfc662b77a52f435395b40a5baad2e9c7a83d701cd31ab5ab8d94a15a4b02","assertions":6,"configuration":{}}, () => {
  const {f, r, i, j, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let positive = f.getOWLObjectPropertyAssertionAxiom(r, i, j);
        let negative = f.getOWLNegativeObjectPropertyAssertionAxiom(r, i, j);
        check(LocalityClass.BOTTOM, false, positive);
        check(LocalityClass.TOP, true, positive);
        check(LocalityClass.BOTTOM, true, negative);
        check(LocalityClass.TOP, false, negative);
        both(false, positive, r);
        both(false, negative, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:369
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#positiveAndNegativeDataPropertyAssertionsAreDual()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":369,"endLine":379,"sha256":"784025379450c8025772117468513c53dde720d59ac1dd32091e45a7086cd3e5","assertions":6,"configuration":{}}, () => {
  const {f, p, i, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let positive = f.getOWLDataPropertyAssertionAxiom(p, i, f.getOWLLiteral("x"));
        let negative = f.getOWLNegativeDataPropertyAssertionAxiom(p, i, f.getOWLLiteral("x"));
        check(LocalityClass.BOTTOM, false, positive);
        check(LocalityClass.TOP, true, positive);
        check(LocalityClass.BOTTOM, true, negative);
        check(LocalityClass.TOP, false, negative);
        both(false, positive, p);
        both(false, negative, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:381
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#symmetricAndTransitiveRolesAreLocalWhenAbsentInEitherMode()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":381,"endLine":389,"sha256":"8f5102b133d42878123d415654d41b5bb818ba5ad4bd634c52a7515a9939ee98","assertions":4,"configuration":{}}, () => {
  const {f, r, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let sym = f.getOWLSymmetricObjectPropertyAxiom(r);
        let trans = f.getOWLTransitiveObjectPropertyAxiom(r);
        both(true, sym);
        both(true, trans);
        both(false, sym, r);
        both(false, trans, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:391
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#reflexivityIrreflexivityAndAsymmetryDistinguishUniversalAndEmptyRoles()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":391,"endLine":405,"sha256":"44334566ac2ac4184cafe2b83073b37a908b5792456daac179e8ae4384f2642f","assertions":9,"configuration":{}}, () => {
  const {f, r, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let reflexive = f.getOWLReflexiveObjectPropertyAxiom(r);
        let irreflexive = f.getOWLIrreflexiveObjectPropertyAxiom(r);
        let asymmetric = f.getOWLAsymmetricObjectPropertyAxiom(r);
        check(LocalityClass.BOTTOM, false, reflexive);
        check(LocalityClass.TOP, true, reflexive);
        check(LocalityClass.BOTTOM, true, irreflexive);
        check(LocalityClass.TOP, false, irreflexive);
        check(LocalityClass.BOTTOM, true, asymmetric);
        check(LocalityClass.TOP, false, asymmetric);
        both(false, reflexive, r);
        both(false, irreflexive, r);
        both(false, asymmetric, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:407
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#functionalityAndInverseFunctionalityUseCorrectTopRoleCardinality()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":407,"endLine":421,"sha256":"ff6e12b7611b4b3eedc361a9f1223c465217413bfbd55571821407cd4f817108","assertions":9,"configuration":{}}, () => {
  const {f, r, p, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let functional = f.getOWLFunctionalObjectPropertyAxiom(r);
        let inverse = f.getOWLInverseFunctionalObjectPropertyAxiom(r);
        let data = f.getOWLFunctionalDataPropertyAxiom(p);
        check(LocalityClass.BOTTOM, true, functional);
        check(LocalityClass.TOP, false, functional);
        check(LocalityClass.BOTTOM, true, inverse);
        check(LocalityClass.TOP, false, inverse);
        check(LocalityClass.BOTTOM, true, data);
        check(LocalityClass.TOP, false, data);
        both(false, functional, r);
        both(false, inverse, r);
        both(false, data, p);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:423
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#propertyChainsAreLocalWhenTheAntecedentIsEmptyOrConsequentUniversal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":423,"endLine":441,"sha256":"e0a96c11faccf8a05ff5584ff807dcafba4e6dc3f7b23e4961a6acaaa98f4304","assertions":7,"configuration":{}}, () => {
  const {f, Arrays, r, s, t, check, LocalityClass, undecided, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let chain = f.getOWLSubPropertyChainOfAxiom(Arrays.asList(r, s), t);
        check(LocalityClass.BOTTOM, true, chain, s, t);
        check(LocalityClass.TOP, true, chain, r, s); // t outside Sigma => universal
        // When a top role occurs in a nontrivial chain but t is retained,
        // the implementation intentionally refuses to generate an invalid
        // OWL 2 DL intermediate axiom, so the chain is treated as non-local.
        undecided(LocalityClass.TOP, chain, s, t);
        // BOTTOM with the consequent absent: r o s SubPropertyOf empty.
        check(LocalityClass.BOTTOM, false, chain, r, s);
        both(false, chain, r, s, t);
        // r o inverse(r) relates every r-subject to itself, so it is never
        // empty unless r is: not BOTTOM-local when t is absent.
        let backAndForth = f.getOWLSubPropertyChainOfAxiom(
                Arrays.asList(r, f.getOWLObjectInverseOf(r)), t);
        check(LocalityClass.BOTTOM, false, backAndForth, r);
        check(LocalityClass.TOP, true, backAndForth, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:443
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#naryObjectPropertyAxiomsSurvivePartialCollisions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":443,"endLine":457,"sha256":"10b2ee482aa59f77e2c0ee7e7d8901f8b29e80bd2eb5131ac807237d410e2e5a","assertions":8,"configuration":{}}, () => {
  const {f, r, s, t, both, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let equiv = f.getOWLEquivalentObjectPropertiesAxiom(r, s, t);
        both(true, equiv);
        both(false, equiv, r);       // r = empty or r = U, plus empty = empty
        both(false, equiv, r, s);
        let disjoint = f.getOWLDisjointObjectPropertiesAxiom(r, s, t);
        check(LocalityClass.BOTTOM, true, disjoint);
        check(LocalityClass.TOP, false, disjoint);
        // BOTTOM: Disjoint(r, empty, empty) holds; TOP: Disjoint(r, U, U) does not.
        check(LocalityClass.BOTTOM, true, disjoint, r);
        check(LocalityClass.TOP, false, disjoint, r);
        // BOTTOM: Disjoint(r, s, empty) still requires r and s to be disjoint.
        both(false, disjoint, r, s);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:459
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#naryDifferentIndividualsAreNeverLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":459,"endLine":463,"sha256":"63f24de69a4780689eecccb7c5fda60cb7baba73887050a0a93566412966c157","assertions":2,"configuration":{}}, () => {
  const {both, f, i, j, k} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        both(false, f.getOWLDifferentIndividualsAxiom(i, j, k));
        both(false, f.getOWLDifferentIndividualsAxiom(i, j, k), i, j, k);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:465
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#inverseRolesInsideClassExpressionsRespectTheSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":465,"endLine":478,"sha256":"fdbf6824d996c06c7a266790eac665cfbe116b9678975d292a156874f171c815","assertions":6,"configuration":{}}, () => {
  const {f, r, a, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let inverse = f.getOWLObjectInverseOf(r);
        let someInverseA = f.getOWLObjectSomeValuesFrom(inverse, a);
        // r absent: inverse(empty) = empty and inverse(U) = U.
        check(LocalityClass.BOTTOM, true, f.getOWLDisjointClassesAxiom(someInverseA, a), a);
        check(LocalityClass.TOP, false, f.getOWLDisjointClassesAxiom(someInverseA, a), a);
        check(LocalityClass.BOTTOM, false, f.getOWLSubClassOfAxiom(a, someInverseA), a);
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(a, someInverseA), a);
        // r retained: A SubClassOf all(r, some(inverse r, A)) is a tautology.
        both(true, f.getOWLSubClassOfAxiom(a,
                f.getOWLObjectAllValuesFrom(r, someInverseA)), r, a);
        both(false, f.getOWLDisjointClassesAxiom(someInverseA, a), r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:480
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#domainAndRangeOfInverseRolesSwap()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":480,"endLine":491,"sha256":"568f8e51ea5c79cc3297109539901ebe841c37681aee667f406b32b863b72c81","assertions":6,"configuration":{}}, () => {
  const {f, r, a, check, LocalityClass, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let inverse = f.getOWLObjectInverseOf(r);
        let inverseDomain = f.getOWLObjectPropertyDomainAxiom(inverse, a);
        let inverseRange = f.getOWLObjectPropertyRangeAxiom(inverse, a);
        check(LocalityClass.BOTTOM, true, inverseDomain, a);
        check(LocalityClass.TOP, false, inverseDomain, a);
        check(LocalityClass.BOTTOM, false, inverseRange, r);
        check(LocalityClass.TOP, true, inverseRange, r);
        both(false, inverseDomain, r, a);
        both(false, inverseRange, r, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:493
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#builtInPropertyBoundsAreTautologies()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":493,"endLine":503,"sha256":"553fa437682b2d75224f4f861f438ba05017d0b2d5c8e39a2c7724b9de79a5c5","assertions":5,"configuration":{}}, () => {
  const {both, f, r, p, Arrays, s} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // Trivial bounds that hold for every r and p; they exercise property
        // entailment checks in the reasoner pipeline.
        both(true, f.getOWLSubObjectPropertyOfAxiom(r, f.getOWLTopObjectProperty()), r);
        both(true, f.getOWLSubObjectPropertyOfAxiom(f.getOWLBottomObjectProperty(), r), r);
        both(true, f.getOWLSubDataPropertyOfAxiom(p, f.getOWLTopDataProperty()), p);
        both(true, f.getOWLSubDataPropertyOfAxiom(f.getOWLBottomDataProperty(), p), p);
        both(true, f.getOWLSubPropertyChainOfAxiom(Arrays.asList(r, s),
                f.getOWLTopObjectProperty()), r, s);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:505
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#keysOverAbsentBottomPropertiesAreVacuous()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":505,"endLine":512,"sha256":"59bd4d0faa72755602baf77e6019fc8669d6bc721edaa1697da6b79775cb9fc1","assertions":2,"configuration":{}}, () => {
  const {check, LocalityClass, f, a, Collections, p, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // With an empty key property no two individuals share a key value,
        // so the key's premise never holds. This is true independently of
        // which named individuals the vocabulary contains.
        check(LocalityClass.BOTTOM, true, f.getOWLHasKeyAxiom(a, Collections.singleton(p)), a);
        check(LocalityClass.BOTTOM, true, f.getOWLHasKeyAxiom(a, Collections.singleton(r)), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:514
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#anonymousIndividualsAreExistentialVariables()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":514,"endLine":572,"sha256":"5cfc6b64b3b54c226ed90969e07f67c9ed25557b948f83057bbd596e4333258c","assertions":41,"configuration":{}}, () => {
  const {f, a, check, LocalityClass, both, Arrays, r, i, p, j} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // _:x in an assertion means "some element": C(_:x) holds iff C is
        // nonempty. Individuals, named or not, are never replaced.
        let x = f.getOWLAnonymousIndividual();
        let y = f.getOWLAnonymousIndividual();
        let classAssertion = f.getOWLClassAssertionAxiom(a, x);
        check(LocalityClass.BOTTOM, false, classAssertion);
        check(LocalityClass.TOP, true, classAssertion);
        both(false, classAssertion, a);
        both(true, f.getOWLClassAssertionAxiom(f.getOWLThing(), x));
        both(true, f.getOWLClassAssertionAxiom(
                f.getOWLObjectUnionOf(a, f.getOWLObjectComplementOf(a)), x), a);

        // Positive role assertions in every subject/object position.
        let roleAssertions = Arrays.asList(
                f.getOWLObjectPropertyAssertionAxiom(r, i, x),
                f.getOWLObjectPropertyAssertionAxiom(r, x, i),
                f.getOWLObjectPropertyAssertionAxiom(r, x, y),
                f.getOWLObjectPropertyAssertionAxiom(r, x, x));
        { let assertion = roleAssertions[0];
            check(LocalityClass.BOTTOM, false, assertion);
            check(LocalityClass.TOP, true, assertion);
            both(false, assertion, r);
         }
{ let assertion = roleAssertions[1];
            check(LocalityClass.BOTTOM, false, assertion);
            check(LocalityClass.TOP, true, assertion);
            both(false, assertion, r);
         }
{ let assertion = roleAssertions[2];
            check(LocalityClass.BOTTOM, false, assertion);
            check(LocalityClass.TOP, true, assertion);
            both(false, assertion, r);
         }
{ let assertion = roleAssertions[3];
            check(LocalityClass.BOTTOM, false, assertion);
            check(LocalityClass.TOP, true, assertion);
            both(false, assertion, r);
         }

        both(true, f.getOWLObjectPropertyAssertionAxiom(
                f.getOWLTopObjectProperty(), x, y));

        // Negative role assertions: dual in the modes; never valid for a
        // retained role, which may be universal.
        let negativeAssertions = Arrays.asList(
                f.getOWLNegativeObjectPropertyAssertionAxiom(r, i, x),
                f.getOWLNegativeObjectPropertyAssertionAxiom(r, x, i),
                f.getOWLNegativeObjectPropertyAssertionAxiom(r, x, y),
                f.getOWLNegativeObjectPropertyAssertionAxiom(r, x, x));
        { let assertion = negativeAssertions[0];
            check(LocalityClass.BOTTOM, true, assertion);
            check(LocalityClass.TOP, false, assertion);
            both(false, assertion, r);
         }
{ let assertion = negativeAssertions[1];
            check(LocalityClass.BOTTOM, true, assertion);
            check(LocalityClass.TOP, false, assertion);
            both(false, assertion, r);
         }
{ let assertion = negativeAssertions[2];
            check(LocalityClass.BOTTOM, true, assertion);
            check(LocalityClass.TOP, false, assertion);
            both(false, assertion, r);
         }
{ let assertion = negativeAssertions[3];
            check(LocalityClass.BOTTOM, true, assertion);
            check(LocalityClass.TOP, false, assertion);
            both(false, assertion, r);
         }


        let value = f.getOWLLiteral("x");
        let dataAssertion = f.getOWLDataPropertyAssertionAxiom(p, x, value);
        check(LocalityClass.BOTTOM, false, dataAssertion);
        check(LocalityClass.TOP, true, dataAssertion);
        both(false, dataAssertion, p);
        let negativeData = f.getOWLNegativeDataPropertyAssertionAxiom(p, x, value);
        check(LocalityClass.BOTTOM, true, negativeData);
        check(LocalityClass.TOP, false, negativeData);
        both(false, negativeData, p);

        // An anonymous individual can always be chosen equal to another term,
        // but never forced apart from it in a one-element domain.
        both(true, f.getOWLSameIndividualAxiom(i, x));
        both(true, f.getOWLSameIndividualAxiom(x, y));
        both(false, f.getOWLSameIndividualAxiom(i, j, x));
        both(false, f.getOWLDifferentIndividualsAxiom(i, x));
        both(false, f.getOWLDifferentIndividualsAxiom(x, y));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:574
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#anonymousIndividualsInsideClassExpressionsAreUndecided()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":574,"endLine":584,"sha256":"5d47a06daa2ed347a4f2381149c7a21964c619e8fac6cf3fede893d62382f604","assertions":5,"configuration":{}}, () => {
  const {f, a, r, Arrays, LocalityClass, undecided, assertSharedOntologiesEmpty, manager} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let x = f.getOWLAnonymousIndividual();
        let nominal = f.getOWLSubClassOfAxiom(a, f.getOWLObjectOneOf(x));
        let hasValue = f.getOWLSubClassOfAxiom(a, f.getOWLObjectHasValue(r, x));
        let sourceLoopValues0 = Arrays.asList(LocalityClass.BOTTOM, LocalityClass.TOP);
{ let locality = sourceLoopValues0[0];
            undecided(locality, nominal, a);
            undecided(locality, hasValue, a, r);
         }
{ let locality = sourceLoopValues0[1];
            undecided(locality, nominal, a);
            undecided(locality, hasValue, a, r);
         }

        assertSharedOntologiesEmpty(manager);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:586
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#aboxTautologiesAreLocalWithAndWithoutReplacement()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":586,"endLine":622,"sha256":"509ddf3e13bff054d80b56b54545be073cafc219ba613d982476ef95cadfaa72","assertions":26,"configuration":{}}, () => {
  const {f, a, r, Arrays, i, j, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // Assertions that hold in every interpretation. Reasoners differ in
        // how they check entailment of ABox axioms (e.g. {i}(i) needed a
        // rewrite to i SubClassOf {i}), so check each one with a full
        // signature (no replacement) and with an empty one.
        let x = f.getOWLLiteral("x");
        let aOrNotA = f.getOWLObjectUnionOf(a, f.getOWLObjectComplementOf(a));
        let selfOrNot = f.getOWLObjectUnionOf(f.getOWLObjectHasSelf(r),
                f.getOWLObjectComplementOf(f.getOWLObjectHasSelf(r)));
        let tautologies = Arrays.asList(
                f.getOWLClassAssertionAxiom(f.getOWLThing(), i),
                f.getOWLClassAssertionAxiom(f.getOWLObjectOneOf(i), i),
                f.getOWLClassAssertionAxiom(f.getOWLObjectOneOf(i, j), i),
                f.getOWLClassAssertionAxiom(aOrNotA, i),
                f.getOWLClassAssertionAxiom(selfOrNot, i),
                f.getOWLClassAssertionAxiom(f.getOWLObjectHasValue(
                        f.getOWLTopObjectProperty(), j), i),
                f.getOWLClassAssertionAxiom(f.getOWLObjectSomeValuesFrom(
                        f.getOWLTopObjectProperty(), f.getOWLObjectOneOf(j)), i),
                f.getOWLClassAssertionAxiom(f.getOWLDataHasValue(
                        f.getOWLTopDataProperty(), x), i),
                f.getOWLObjectPropertyAssertionAxiom(f.getOWLTopObjectProperty(), i, j),
                f.getOWLDataPropertyAssertionAxiom(f.getOWLTopDataProperty(), i, x),
                f.getOWLNegativeObjectPropertyAssertionAxiom(
                        f.getOWLBottomObjectProperty(), i, j),
                f.getOWLNegativeDataPropertyAssertionAxiom(
                        f.getOWLBottomDataProperty(), i, x));
        { let axiom = tautologies[0];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[1];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[2];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[3];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[4];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[5];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[6];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[7];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[8];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[9];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[10];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }
{ let axiom = tautologies[11];
            both(true, axiom, a, r, i, j);
            both(true, axiom);
         }

        // Their non-tautological neighbours.
        both(false, f.getOWLClassAssertionAxiom(f.getOWLObjectOneOf(j), i));
        both(false, f.getOWLClassAssertionAxiom(
                f.getOWLObjectComplementOf(f.getOWLObjectOneOf(j)), i));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:624
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#nominalTautologiesInTBoxAxioms()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":624,"endLine":634,"sha256":"0d16454b3b23698d3b8f3c43f1c65ddb24ce217144b1081e548f5e89ed1763ec","assertions":4,"configuration":{}}, () => {
  const {f, i, j, both, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let ij = f.getOWLObjectOneOf(i, j);
        let iOrJ = f.getOWLObjectUnionOf(
                f.getOWLObjectOneOf(i), f.getOWLObjectOneOf(j));
        both(true, f.getOWLSubClassOfAxiom(f.getOWLObjectOneOf(i), ij));
        both(true, f.getOWLEquivalentClassesAxiom(ij, iOrJ));
        both(true, f.getOWLSubClassOfAxiom(
                f.getOWLObjectIntersectionOf(f.getOWLObjectOneOf(i), a), a), a);
        both(false, f.getOWLSubClassOfAxiom(ij, f.getOWLObjectOneOf(i)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:636
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#globalTopObjectMinAndMaxUseTrueGlobalCounting()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":636,"endLine":650,"sha256":"4ff018b89f8170208fe74087ba407f77302aab5fe8b4b1b45e9bd32b288753e8","assertions":6,"configuration":{}}, () => {
  const {min, c, max, exact, check, LocalityClass, f} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let minTwo = min(2, c);
        let maxOne = max(1, c);
        let exactOne = exact(1, c);
        check(LocalityClass.TOP, false, f.getOWLSubClassOfAxiom(f.getOWLThing(), minTwo), c);
        check(LocalityClass.TOP, false, f.getOWLSubClassOfAxiom(f.getOWLThing(), maxOne), c);
        check(LocalityClass.TOP, false, f.getOWLSubClassOfAxiom(f.getOWLThing(), exactOne), c);
        // Every possible |C| is either <= 1 or >= 2.
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(f.getOWLThing(),
                f.getOWLObjectUnionOf(maxOne, minTwo)), c);
        // Cardinality = 1 entails cardinality >= 1, but not conversely.
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(exactOne, min(1, c)), c);
        check(LocalityClass.TOP, false, f.getOWLSubClassOfAxiom(min(1, c), exactOne), c);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:652
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#globalExactIsTheIntersectionOfGlobalMinAndMax()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":652,"endLine":660,"sha256":"15527ed205b0a4d68afeb83c56ae52af17a27e82c5b92f68739e6392cf27ea83","assertions":4,"configuration":{}}, () => {
  const {exact, c, f, min, max, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        { let n = 0; sourceLoopIndex(n);
            let exactN = exact(n, c);
            let conjunction = f.getOWLObjectIntersectionOf(min(n, c), max(n, c));
            check(LocalityClass.TOP, true,
                    f.getOWLEquivalentClassesAxiom(exactN, conjunction), c);
         }
{ let n = 1; sourceLoopIndex(n);
            let exactN = exact(n, c);
            let conjunction = f.getOWLObjectIntersectionOf(min(n, c), max(n, c));
            check(LocalityClass.TOP, true,
                    f.getOWLEquivalentClassesAxiom(exactN, conjunction), c);
         }
{ let n = 2; sourceLoopIndex(n);
            let exactN = exact(n, c);
            let conjunction = f.getOWLObjectIntersectionOf(min(n, c), max(n, c));
            check(LocalityClass.TOP, true,
                    f.getOWLEquivalentClassesAxiom(exactN, conjunction), c);
         }
{ let n = 3; sourceLoopIndex(n);
            let exactN = exact(n, c);
            let conjunction = f.getOWLObjectIntersectionOf(min(n, c), max(n, c));
            check(LocalityClass.TOP, true,
                    f.getOWLEquivalentClassesAxiom(exactN, conjunction), c);
         }


});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:662
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#globalProxiesWorkInsideComplementAndBooleanContexts()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":662,"endLine":678,"sha256":"a81b809c06a0548825be4803defab7e9bde25e4ef09b64c05536131a37e3f1fe","assertions":4,"configuration":{}}, () => {
  const {max, c, min, check, LocalityClass, f, exact} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let maxOne = max(1, c);
        let minTwo = min(2, c);
        check(LocalityClass.TOP, true, f.getOWLEquivalentClassesAxiom(
                f.getOWLObjectComplementOf(maxOne), minTwo), c);
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(
                f.getOWLObjectIntersectionOf(
                        f.getOWLObjectComplementOf(maxOne),
                        f.getOWLObjectComplementOf(minTwo)),
                f.getOWLNothing()), c);
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(f.getOWLThing(),
                f.getOWLObjectUnionOf(exact(0, c), exact(1, c), minTwo)), c);
        // This is NOT a tautology: there may be no C instances.
        check(LocalityClass.TOP, false, f.getOWLEquivalentClassesAxiom(
                exact(1, c), maxOne), c);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:680
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#nestedGlobalCardinalityProxiesRemainConsistent()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":680,"endLine":692,"sha256":"bf3a1d22aa7f405b31a12c277aab02ee1aa1beaa5fb433f1d8faf9fa52a40547","assertions":2,"configuration":{}}, () => {
  const {f, s, c, max, min, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // (<= 1 r.X) or (>= 2 r.X) is Thing for any r and X, so these two
        // checks verify that nested proxies reach the reasoner consistently,
        // not that the inner proxy has the right meaning.
        let inner = f.getOWLObjectMinCardinality(2, s, c);
        let outerAtMost = max(1, inner);
        let outerAtLeast = min(2, inner);
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(f.getOWLThing(),
                f.getOWLObjectUnionOf(outerAtMost, outerAtLeast)), c);
        check(LocalityClass.TOP, true, f.getOWLEquivalentClassesAxiom(
                f.getOWLObjectComplementOf(outerAtMost), outerAtLeast), c);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:694
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#nestedGlobalProxyWithConstantInnerExpression()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":694,"endLine":707,"sha256":"c12bd06de3d4f9d7f1eabc9e87f5d45c56fd53e27c5adacb54cd105db2549182","assertions":3,"configuration":{}}, () => {
  const {f, s, c, check, LocalityClass, min} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // Sigma={C}: s is universal too, so inner = (|C| >= 2) is constant.
        // A constant class is nonempty iff it is Thing, hence
        // (>= 1 U.inner) = inner, and (>= 2 U.inner) = inner as well because
        // |C| >= 2 already implies a domain of at least two elements.
        let inner = f.getOWLObjectMinCardinality(2, s, c);
        check(LocalityClass.TOP, true,
                f.getOWLEquivalentClassesAxiom(min(1, inner), inner), c);
        check(LocalityClass.TOP, true,
                f.getOWLEquivalentClassesAxiom(min(2, inner), inner), c);
        check(LocalityClass.TOP, false,
                f.getOWLSubClassOfAxiom(f.getOWLThing(), min(1, inner)), c);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:709
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#nestedGlobalProxyWithLocalInnerExpression()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":709,"endLine":723,"sha256":"4a8d8f25e58f5dad2c9acd76658c423db56e305f2386664d46814308cbb9f143","assertions":4,"configuration":{}}, () => {
  const {f, s, c, check, LocalityClass, min} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // Sigma={C, s}: inner = (>= 2 s.C) is an ordinary local expression.
        // Any instance of inner witnesses that inner is nonempty.
        let inner = f.getOWLObjectMinCardinality(2, s, c);
        check(LocalityClass.TOP, true,
                f.getOWLSubClassOfAxiom(inner, min(1, inner)), c, s);
        check(LocalityClass.TOP, false,
                f.getOWLSubClassOfAxiom(min(1, inner), inner), c, s);
        // BOTTOM: r is empty, so (>= 1 r.inner) = Nothing.
        check(LocalityClass.BOTTOM, false,
                f.getOWLSubClassOfAxiom(inner, min(1, inner)), c, s);
        check(LocalityClass.BOTTOM, true,
                f.getOWLSubClassOfAxiom(min(1, inner), inner), c, s);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:725
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#globalCountingOverComplexFillers()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":725,"endLine":743,"sha256":"eac3538900e7595d9dfb6572f57e6135492d41c5e5d4a216294d892fcef80064","assertions":4,"configuration":{}}, () => {
  const {f, a, b, min, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // Sigma={A, B}, r universal: min(n, X) means |X| >= n.
        let aOrB = f.getOWLObjectUnionOf(a, b);
        let someA = min(1, a);
        let someB = min(1, b);
        // |A u B| >= 2 implies A or B is nonempty.
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(min(2, aOrB),
                f.getOWLObjectUnionOf(someA, someB)), a, b);
        // A and B nonempty implies |A u B| >= 1 ...
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(
                f.getOWLObjectIntersectionOf(someA, someB), min(1, aOrB)), a, b);
        // ... but not |A u B| >= 2: A = B = {x} is a countermodel.
        check(LocalityClass.TOP, false, f.getOWLSubClassOfAxiom(
                f.getOWLObjectIntersectionOf(someA, someB), min(2, aOrB)), a, b);
        // In BOTTOM all three restrictions are Nothing.
        check(LocalityClass.BOTTOM, true, f.getOWLSubClassOfAxiom(
                f.getOWLObjectIntersectionOf(someA, someB), min(2, aOrB)), a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:745
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#cardinalityBoundsZeroAndOneDoNotAssumeASingletonDomain()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":745,"endLine":755,"sha256":"a04cde8733fcc5b7ba407d2c9237b33f0a235994458c6842c80c7f1e34059ecc","assertions":6,"configuration":{}}, () => {
  const {check, LocalityClass, f, exact, max, constant, min, c} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        check(LocalityClass.TOP, false,
                f.getOWLSubClassOfAxiom(f.getOWLThing(), exact(1, f.getOWLThing())));
        check(LocalityClass.TOP, false,
                f.getOWLSubClassOfAxiom(f.getOWLThing(), max(1, f.getOWLThing())));
        constant(LocalityClass.TOP, min(1, f.getOWLThing()), true);
        constant(LocalityClass.TOP, max(0, f.getOWLThing()), false);
        constant(LocalityClass.TOP, exact(0, f.getOWLNothing()), true);
        constant(LocalityClass.TOP, min(0, c), true, c);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:757
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#cardinalityFillerRewritingIsRecursiveEvenThroughNestedRestrictions()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":757,"endLine":765,"sha256":"099c5910ddb998040d6e2df8c768c77df90b381ed13980bbee601e295692fd17","assertions":1,"configuration":{}}, () => {
  const {f, s, b, check, LocalityClass, min} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let nested = f.getOWLObjectSomeValuesFrom(s, b);
        // s is kept, B is outside signature. TOP substitutes Thing for B.
        // Both sides then have identical semantics under global r.
        let rewritten = f.getOWLObjectSomeValuesFrom(s, f.getOWLThing());
        check(LocalityClass.TOP, true, f.getOWLEquivalentClassesAxiom(
                min(2, nested), min(2, rewritten)), s);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:767
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#finiteTwoElementDataRangeGivesExactTopPropertyCardinality()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":767,"endLine":780,"sha256":"8ccc1190a7b7de0b8fc20848d41c64b6b2e27a21f18c6cb848f2d2122498bb7a","assertions":10,"configuration":{}}, () => {
  const {f, constant, LocalityClass, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let two = f.getOWLDataOneOf(f.getOWLLiteral("first"), f.getOWLLiteral("second"));
        constant(LocalityClass.TOP, f.getOWLDataSomeValuesFrom(p, two), true);
        constant(LocalityClass.TOP, f.getOWLDataMinCardinality(0, p, two), true);
        constant(LocalityClass.TOP, f.getOWLDataMinCardinality(1, p, two), true);
        constant(LocalityClass.TOP, f.getOWLDataMinCardinality(2, p, two), true);
        constant(LocalityClass.TOP, f.getOWLDataMinCardinality(3, p, two), false);
        constant(LocalityClass.TOP, f.getOWLDataMaxCardinality(1, p, two), false);
        constant(LocalityClass.TOP, f.getOWLDataMaxCardinality(2, p, two), true);
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(1, p, two), false);
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(2, p, two), true);
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(3, p, two), false);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:782
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#dataAllValuesFromWithFiniteRangeIsBottomUnderUniversalDataProperty()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":782,"endLine":788,"sha256":"5212de49c3628384f90674ade20d4721522dccca782290435ad647fd21db3850","assertions":3,"configuration":{}}, () => {
  const {f, constant, LocalityClass, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let one = f.getOWLDataOneOf(f.getOWLLiteral("value"));
        constant(LocalityClass.TOP, f.getOWLDataAllValuesFrom(p, one), false);
        constant(LocalityClass.TOP, f.getOWLDataAllValuesFrom(p, f.getTopDatatype()), true);
        constant(LocalityClass.BOTTOM, f.getOWLDataAllValuesFrom(p, one), true);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:790
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#finiteDataRangesWorkUnderNegationAndIntersection()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":790,"endLine":802,"sha256":"00b06ee608d79d927b9eebe08cae0523614195f3b60e3598057890233723ab86","assertions":2,"configuration":{}}, () => {
  const {f, p, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let one = f.getOWLDataOneOf(f.getOWLLiteral("one"));
        let exactlyOne = f.getOWLDataExactCardinality(1, p, one);
        let atLeastTwo = f.getOWLDataMinCardinality(2, p, one);
        let complement = f.getOWLObjectComplementOf(atLeastTwo);
        // Under universal p, the range has exactly one value, so both
        // exactlyOne and not(atLeastTwo) denote owl:Thing.
        check(LocalityClass.TOP, true, f.getOWLEquivalentClassesAxiom(
                exactlyOne, complement));
        check(LocalityClass.TOP, true, f.getOWLSubClassOfAxiom(f.getOWLThing(),
                f.getOWLObjectIntersectionOf(exactlyOne, complement)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:804
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#finiteDatatypeValueSpacesAreCountedExactly()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":804,"endLine":811,"sha256":"83472a654eb948f6de1a45afbab52acd383dd0eab638b5621848ba1902f75ab7","assertions":2,"configuration":{}}, () => {
  const {xsd, constant, LocalityClass, f, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // xsd:boolean has exactly TWO semantic values, even though there are
        // more than two lexical representations ("true", "1", ...).
        let bool = xsd("boolean");
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(2, p, bool), true);
        constant(LocalityClass.TOP, f.getOWLDataMaxCardinality(1, p, bool), false);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:813
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#dataValuesAreNotCountedByLexicalFormAlone()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":813,"endLine":824,"sha256":"4df4f367b5adf85f00258e63d8b4c4b6074937d51d2eaadc8446df9c2064ca93","assertions":3,"configuration":{}}, () => {
  const {f, lit, constant, LocalityClass, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // Two lexical forms, one value: {"true", "1"} as xsd:boolean is a singleton.
        let sameBoolean = f.getOWLDataOneOf(
                lit("true", "boolean"), lit("1", "boolean"));
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(1, p, sameBoolean), true);
        constant(LocalityClass.TOP, f.getOWLDataMinCardinality(2, p, sameBoolean), false);
        // Leading zeros do not create a new integer.
        let sameInteger = f.getOWLDataOneOf(
                lit("1", "integer"), lit("01", "integer"));
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(1, p, sameInteger), true);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:826
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#numericValuesAcrossDatatypesFollowOwl2ValueSpaces()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":826,"endLine":839,"sha256":"c652e778f0b06a26ed9de37efd73cd029b5ca480ef1135664307396cf309f577","assertions":2,"configuration":{}}, () => {
  const {f, lit, constant, LocalityClass, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // In OWL 2, xsd:integer and xsd:decimal share the owl:real value
        // space, so "1"^^integer and "1.0"^^decimal are the same value ...
        let integerAndDecimal = f.getOWLDataOneOf(
                lit("1", "integer"), lit("1.0", "decimal"));
        constant(LocalityClass.TOP,
                f.getOWLDataExactCardinality(1, p, integerAndDecimal), true);
        // ... whereas xsd:float is disjoint from owl:real.
        let integerAndFloat = f.getOWLDataOneOf(
                lit("1", "integer"), lit("1", "float"));
        constant(LocalityClass.TOP,
                f.getOWLDataExactCardinality(2, p, integerAndFloat), true);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:841
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#facetRestrictionsAndDataBooleansAreCounted()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":841,"endLine":861,"sha256":"b756c59f7f1717cbc1357a3a40aa0b899cd099169b27287eddb4a9ccc7afb1f8","assertions":6,"configuration":{}}, () => {
  const {f, constant, LocalityClass, p, both, xsd, lit} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // xsd:integer[>= 1, <= 3] = {1, 2, 3}.
        let oneToThree = f.getOWLDatatypeMinMaxInclusiveRestriction(1, 3);
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(3, p, oneToThree), true);
        constant(LocalityClass.TOP, f.getOWLDataMaxCardinality(2, p, oneToThree), false);
        // An empty facet range: no value, under any interpretation of p.
        let empty = f.getOWLDatatypeMinMaxInclusiveRestriction(5, 3);
        constant(LocalityClass.TOP, f.getOWLDataSomeValuesFrom(p, empty), false);
        both(true, f.getOWLSubClassOfAxiom(
                f.getOWLDataSomeValuesFrom(p, empty), f.getOWLNothing()), p);
        // boolean intersected with {true, "x"} = {true}.
        let justTrue = f.getOWLDataIntersectionOf(xsd("boolean"),
                f.getOWLDataOneOf(lit("true", "boolean"), f.getOWLLiteral("x")));
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(1, p, justTrue), true);
        // {"a"} union {"b"} has two values.
        let ab = f.getOWLDataUnionOf(
                f.getOWLDataOneOf(f.getOWLLiteral("a")),
                f.getOWLDataOneOf(f.getOWLLiteral("b")));
        constant(LocalityClass.TOP, f.getOWLDataExactCardinality(2, p, ab), true);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:863
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#infiniteDataRangesHaveNoUpperBoundUnderUniversalDataProperty()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":863,"endLine":869,"sha256":"1ad5b1960ef7858e06bee34b4ea9af16cd281187786f70ed5333e525db952cdb","assertions":3,"configuration":{}}, () => {
  const {xsd, constant, LocalityClass, f, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let integer = xsd("integer");
        constant(LocalityClass.TOP, f.getOWLDataMaxCardinality(5, p, integer), false);
        constant(LocalityClass.TOP, f.getOWLDataMinCardinality(5, p, integer), true);
        constant(LocalityClass.BOTTOM, f.getOWLDataMaxCardinality(5, p, integer), true);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:871
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#swrlRulesAreUndecidedInsteadOfGuessedLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":871,"endLine":879,"sha256":"73d18fe2862c2e56b32523df0a29c26f4fe851e9068b9fd37e8d11d363443e9a","assertions":2,"configuration":{}}, () => {
  const {f, IRI, Collections, a, b, undecided, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let variable = f.getSWRLVariable(IRI.create("urn:sem-locality:coverage#x"));
        let rule = f.getSWRLRule(
                Collections.singleton(f.getSWRLClassAtom(a, variable)),
                Collections.singleton(f.getSWRLClassAtom(b, variable)));
        undecided(LocalityClass.BOTTOM, rule, a, b);
        undecided(LocalityClass.TOP, rule, a, b);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:881
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#topDataPropertyCanHandleComplementaryFiniteDataRanges()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":881,"endLine":888,"sha256":"ebb0447b46ec679c32ec2353227ef1a7f743627106ebc0696308f7432fa66130","assertions":2,"configuration":{}}, () => {
  const {f, constant, LocalityClass, p} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let singleton = f.getOWLDataOneOf(f.getOWLLiteral("one"));
        let complement = f.getOWLDataComplementOf(singleton);
        // The full data domain is not a singleton; its complement is nonempty.
        constant(LocalityClass.TOP, f.getOWLDataSomeValuesFrom(p, complement), true);
        constant(LocalityClass.TOP, f.getOWLDataAllValuesFrom(p, complement), false);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:890
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#inverseObjectPropertyExpressionsRespectTheSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":890,"endLine":900,"sha256":"b9995a489e870a9083784442c42545b231e05b9e6f910e5015aab2aae4d85617","assertions":5,"configuration":{}}, () => {
  const {f, r, i, j, check, LocalityClass, both, s} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let inverse = f.getOWLObjectInverseOf(r);
        let assertion = f.getOWLObjectPropertyAssertionAxiom(inverse, i, j);
        check(LocalityClass.BOTTOM, false, assertion);
        check(LocalityClass.TOP, true, assertion);
        both(false, assertion, r);
        let invertedSubproperty = f.getOWLSubObjectPropertyOfAxiom(inverse, s);
        check(LocalityClass.BOTTOM, true, invertedSubproperty, s);
        check(LocalityClass.TOP, false, invertedSubproperty, s);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:902
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#unsupportedDatatypeDefinitionsAreUndecidedInsteadOfReportedLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":902,"endLine":909,"sha256":"e497a8bd02700849c33a05c58c4ec676cce1889c03b6aeb84c27452394950df6","assertions":2,"configuration":{}}, () => {
  const {f, IRI, undecided, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let custom = f.getOWLDatatype(IRI.create("urn:sem-locality:coverage#Custom"));
        let definition = f.getOWLDatatypeDefinitionAxiom(custom,
                f.getOWLDataOneOf(f.getOWLLiteral("x")));
        undecided(LocalityClass.BOTTOM, definition);
        undecided(LocalityClass.TOP, definition);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:911
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#undefinedCustomDatatypesInUniversalDataProbesAreUndecided()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":911,"endLine":920,"sha256":"873710a663c3dd762beb5c3d9a3e3d221e1f5974b2a4d9f869a77e1d59dc4100","assertions":2,"configuration":{}}, () => {
  const {f, IRI, p, undecided, LocalityClass, check} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let custom = f.getOWLDatatype(IRI.create("urn:sem-locality:coverage#Undefined"));
        let axiom = f.getOWLSubClassOfAxiom(f.getOWLThing(),
                f.getOWLDataSomeValuesFrom(p, custom));
        undecided(LocalityClass.TOP, axiom);
        // A BOTTOM interpretation of the absent property never needs a
        // datatype probe; it is simply an empty relation.
        check(LocalityClass.BOTTOM, false, axiom);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:922
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#keyWithMissingDataPropertyUsesEmptyOrUniversalKey()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":922,"endLine":930,"sha256":"ee557e11a6ec0f2a1e0135d9277fe337ce0633b91e08cf8b28b39b77df6398b4","assertions":2,"configuration":{}}, () => {
  const {f, a, Collections, p, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let hasKey = f.getOWLHasKeyAxiom(a, Collections.singleton(p));
        // BOTTOM: no two individuals share a value of the empty property.
        check(LocalityClass.BOTTOM, true, hasKey, a);
        // TOP: all named A-individuals share every value of U_data, so the
        // key says that A has at most one named instance, which is not valid.
        check(LocalityClass.TOP, false, hasKey, a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:932
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#excessiveGlobalCardinalityIsUndecidedButDoesNotLeak()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":932,"endLine":940,"sha256":"486df3f4d0e09352430f083d2ca10c9819fee4a58d5ad1011bbc9f3fd35fde6f","assertions":2,"configuration":{}}, () => {
  const {f, min, TOO_LARGE_GLOBAL_CARDINALITY, c, undecided, LocalityClass, check, a} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let axiom = f.getOWLSubClassOfAxiom(f.getOWLThing(),
                min(TOO_LARGE_GLOBAL_CARDINALITY, c));
        undecided(LocalityClass.TOP, axiom, c);
        // A failed query must not poison subsequent calls to the shared reasoner.
        check(LocalityClass.TOP, true,
                f.getOWLSubClassOfAxiom(a, a), a);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:942
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#nonLogicalAnnotationAxiomsAreAlwaysLocal()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":942,"endLine":955,"sha256":"a27945532f44258f5f8b736d83f65ae26dd0e1732b715611cf102f44b25ff9c7","assertions":4,"configuration":{}}, () => {
  const {f, a, IRI, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let declaration = f.getOWLDeclarationAxiom(a);
        let label = f.getOWLAnnotationAssertionAxiom(
                f.getRDFSLabel(), a.getIRI(), f.getOWLLiteral("test"));
        let domain = f.getOWLAnnotationPropertyDomainAxiom(
                f.getRDFSLabel(), IRI.create("urn:sem-locality:coverage#target"));
        let range = f.getOWLAnnotationPropertyRangeAxiom(
                f.getRDFSLabel(), IRI.create("urn:sem-locality:coverage#target"));
        both(true, declaration);
        both(true, label);
        both(true, domain);
        both(true, range);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:957
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#signatureMembershipIsByEntityNotByIri()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":957,"endLine":971,"sha256":"2f5835f4e13fbadef55d94084d033e5c43dc09a5eea78769b542738a63209a28","assertions":5,"configuration":{}}, () => {
  const {f, r, a, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // Punning: a CLASS with r's IRI in Sigma does not retain PROPERTY r.
        let punnedR = f.getOWLClass(r.getIRI());
        let axiom = f.getOWLDisjointClassesAxiom(
                f.getOWLObjectSomeValuesFrom(r, f.getOWLThing()), a);
        check(LocalityClass.BOTTOM, true, axiom, a, punnedR);
        check(LocalityClass.TOP, false, axiom, a, punnedR);
        // Retaining the property itself makes the axiom nonlocal in BOTTOM.
        check(LocalityClass.BOTTOM, false, axiom, a, r);
        // And the reverse: the property r in Sigma does not retain class r.
        let classAxiom = f.getOWLDisjointClassesAxiom(punnedR, a);
        check(LocalityClass.BOTTOM, true, classAxiom, a, r);
        check(LocalityClass.TOP, false, classAxiom, a, r);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:973
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#irrelevantAndBuiltInSignatureMembersDoNotChangeResults()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":973,"endLine":987,"sha256":"e0c129845df1411b62ef80ad1064a1c9de0ea41059f7e1154f4d98bc84ff598f","assertions":8,"configuration":{}}, () => {
  const {f, a, b, r, Arrays, c, s, q, i, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let disjoint = f.getOWLDisjointClassesAxiom(a, b);
        let someR = f.getOWLSubClassOfAxiom(a,
                f.getOWLObjectSomeValuesFrom(r, f.getOWLThing()));
        let extras = Arrays.asList( a, c, s, q, i, f.getOWLThing(), f.getOWLNothing(),
                f.getOWLTopObjectProperty(), f.getOWLBottomDataProperty() );
        let sourceLoopValues0 = Arrays.asList(Arrays.asList( a ), extras);
{ let signature = sourceLoopValues0[0];
            check(LocalityClass.BOTTOM, true, disjoint, signature);
            check(LocalityClass.TOP, false, disjoint, signature);
            // r absent in both signatures: A SubClassOf Nothing vs A SubClassOf Thing.
            check(LocalityClass.BOTTOM, false, someR, signature);
            check(LocalityClass.TOP, true, someR, signature);
         }
{ let signature = sourceLoopValues0[1];
            check(LocalityClass.BOTTOM, true, disjoint, signature);
            check(LocalityClass.TOP, false, disjoint, signature);
            // r absent in both signatures: A SubClassOf Nothing vs A SubClassOf Thing.
            check(LocalityClass.BOTTOM, false, someR, signature);
            check(LocalityClass.TOP, true, someR, signature);
         }


});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:989
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#rewritingDoesNotModifyTheCallersSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":989,"endLine":1000,"sha256":"74b13470aa2ff7a44af19d9e937a1eace6e275633ded486b6d67cbfd9bbee3ef","assertions":4,"configuration":{}}, () => {
  const {Arrays, c, f, max, min, top, Collections, bottom, a, b} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let signature = new Set<NormalizationEntity>(Arrays.asList(c));
        let axiom = f.getOWLSubClassOfAxiom(f.getOWLThing(),
                f.getOWLObjectUnionOf(max(1, c), min(2, c)));
        assertTrue(top.isLocal(axiom, signature));
        assertEquals(Collections.singleton(c), signature);
        // An unmodifiable view also catches transient add-then-remove mutation.
        assertTrue(top.isLocal(axiom, Collections.unmodifiableSet(signature)));
        assertTrue(bottom.isLocal(f.getOWLDisjointClassesAxiom(a, b),
                Collections.unmodifiableSet(signature)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1002
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#oneSharedEmptyOntologyPerEvaluatorAndNoNewOnesForSimpleCalls()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1002,"endLine":1011,"sha256":"828ec2d5c6285a61aaf12a79b17362b4e7d1b4c0d1760d8374a8b8af4ddfc873","assertions":9,"configuration":{}}, () => {
  const {manager, f, a, both} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let count = manager.getOntologies().size;
        let trivial = f.getOWLSubClassOfAxiom(a, a);
        { let repeat = 0; sourceLoopIndex(repeat);
            both(true, trivial, a);
            both(true, f.getOWLDeclarationAxiom(a));
         }
{ let repeat = 1; sourceLoopIndex(repeat);
            both(true, trivial, a);
            both(true, f.getOWLDeclarationAxiom(a));
         }
{ let repeat = 2; sourceLoopIndex(repeat);
            both(true, trivial, a);
            both(true, f.getOWLDeclarationAxiom(a));
         }
{ let repeat = 3; sourceLoopIndex(repeat);
            both(true, trivial, a);
            both(true, f.getOWLDeclarationAxiom(a));
         }

        assertEquals(count, manager.getOntologies().size);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1013
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#repeatedProxyChecksRestoreTheManagerOntologyCount()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1013,"endLine":1022,"sha256":"c38bc5fb82694c421c2fb3de93ded612f891d2197fc22bc50f888f9c0bd06cc9","assertions":6,"configuration":{}}, () => {
  const {manager, f, max, c, min, check, LocalityClass} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        let count = manager.getOntologies().size;
        let axiom = f.getOWLSubClassOfAxiom(f.getOWLThing(),
                f.getOWLObjectUnionOf(max(1, c), min(2, c)));
        { let repeat = 0; sourceLoopIndex(repeat);
            check(LocalityClass.TOP, true, axiom, c);
            assertEquals(count, manager.getOntologies().size);
         }
{ let repeat = 1; sourceLoopIndex(repeat);
            check(LocalityClass.TOP, true, axiom, c);
            assertEquals(count, manager.getOntologies().size);
         }
{ let repeat = 2; sourceLoopIndex(repeat);
            check(LocalityClass.TOP, true, axiom, c);
            assertEquals(count, manager.getOntologies().size);
         }


});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1024
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#disposingOneEvaluatorDoesNotRemoveCallerOntologiesOrOtherEvaluators()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1024,"endLine":1049,"sha256":"1d7d50cddd515eab6fcc6def5f5e797b69b4e92d93c534bf61c8f9cdc0055dec","assertions":8,"configuration":{}}, () => {
const {f, a, sig}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");
const ownedManager=new LocalityOntologyManager();
const callerOntology=ownedManager.createOntology();
const before=ownedManager.getOntologies().size;
const first=new SemanticLocalityEvaluator('BOTTOM',ownedManager);
const second=new SemanticLocalityEvaluator('TOP',ownedManager);
try {
 assertEquals(before+2,ownedManager.getOntologies().size);
 first.dispose();
 assertEquals(before+1,ownedManager.getOntologies().size);
 assertTrue(ownedManager.getOntologies().has(callerOntology));
 assertTrue(second.isLocal(f.getOWLSubClassOfAxiom(a,a),sig(a)));
 assertDoesNotThrow(()=>first.dispose());
 assertLocalityThrows(LocalityStateError,()=>first.isLocal(f.getOWLSubClassOfAxiom(a,a),sig(a)));
} finally {first.dispose();second.dispose();}
assertEquals(before,ownedManager.getOntologies().size);
assertTrue(ownedManager.getOntologies().has(callerOntology));
ownedManager.removeOntology(callerOntology);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1052
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#failingSharedReasonerConstructionRemovesTheEmptyOntology()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1052,"endLine":1071,"sha256":"67de3d381a564d0b6c7b107c90ff015d0bf85384cbb824562a0e09603dbd2209","assertions":2,"configuration":{}}, () => {
const ownManager=new LocalityOntologyManager();
const failsImmediately=new SourceLocalityFaultFactory('construction');
const before=ownManager.getOntologies().size;
assertLocalityThrows(LocalityStateError,()=>new SemanticLocalityEvaluator('TOP',ownManager,failsImmediately));
assertEquals(before,ownManager.getOntologies().size);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1073
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#reasonerWithClosedDataDomainIsRejectedWithoutLeaks()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1073,"endLine":1107,"sha256":"55e4da3f0ec0b13dad5344aab4b8f44b0adc31dbc8be06e6a28ae08c0d45b647","assertions":3,"configuration":{}}, () => {
const ownManager=new LocalityOntologyManager();
const closedDataDomain=new SourceLocalityFaultFactory('closed-domain');
const before=ownManager.getOntologies().size;
assertLocalityThrows(TypeError,()=>new SemanticLocalityEvaluator('TOP',ownManager,closedDataDomain));
assertEquals(before,ownManager.getOntologies().size);
assertEquals(1,closedDataDomain.disposals);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1109
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#failingTemporaryQueryDisposesReasonerAndRemovesOntology()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1109,"endLine":1158,"sha256":"de55d3c1b7a9124ea59482f27186d1bf61aaadd74e7fa410839ccfdfc76cd759","assertions":8,"configuration":{}}, () => {
const {f, a, c, max, sig, assertSharedOntologiesEmpty}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");
const ownManager=new LocalityOntologyManager();
const throwingFactory=new SourceLocalityFaultFactory('temporary-query');
const original=ownManager.getOntologies().size;
const evaluator=new SemanticLocalityEvaluator('TOP',ownManager,throwingFactory);
try {
 const requiresProxy=f.getOWLSubClassOfAxiom(f.getOWLThing(),max(1,c));
 assertLocalityThrows(LocalityStateError,()=>evaluator.isLocal(requiresProxy,sig(c)));
 assertEquals(original+1,ownManager.getOntologies().size);
 assertSharedOntologiesEmpty(ownManager);
 assertEquals(1,throwingFactory.disposals);
 assertTrue(evaluator.isLocal(f.getOWLSubClassOfAxiom(a,a),sig(a)));
} finally {evaluator.dispose();}
assertEquals(original,ownManager.getOntologies().size);
assertEquals(2,throwingFactory.creations);
assertEquals(2,throwingFactory.disposals);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1160
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#failingTemporaryReasonerCreationStillRemovesItsOntology()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1160,"endLine":1191,"sha256":"da57b77a79078229aba9a108a36737e07573d0b216fb419eba82e623dbec555e","assertions":7,"configuration":{}}, () => {
const {f, a, c, max, sig, assertSharedOntologiesEmpty}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");
const ownManager=new LocalityOntologyManager();
const failsOnSecondCreation=new SourceLocalityFaultFactory('second-construction');
const original=ownManager.getOntologies().size;
const evaluator=new SemanticLocalityEvaluator('TOP',ownManager,failsOnSecondCreation);
try {
 assertEquals(original+1,ownManager.getOntologies().size);
 const requiresProxy=f.getOWLSubClassOfAxiom(f.getOWLThing(),max(1,c));
 assertLocalityThrows(LocalityStateError,()=>evaluator.isLocal(requiresProxy,sig(c)));
 assertEquals(original+1,ownManager.getOntologies().size);
 assertSharedOntologiesEmpty(ownManager);
 assertTrue(evaluator.isLocal(f.getOWLSubClassOfAxiom(a,a),sig(a)));
} finally {evaluator.dispose();}
assertEquals(original,ownManager.getOntologies().size);
assertEquals(2,failsOnSecondCreation.creations);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1193
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#failedRewriteLeavesThePersistentEmptyOntologyUntouched()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1193,"endLine":1210,"sha256":"4cbc2f10fa286257f9d1251f2ca89d60ceb00a5c39207e243896ecb31b2ef5ac","assertions":5,"configuration":{}}, () => {
const {manager, top, f, c, min, max, sig, check, LocalityClass, TOO_LARGE_GLOBAL_CARDINALITY, assertSharedOntologiesEmpty}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");
const before=manager.getOntologies().size;
const invalidForRewriter=f.getOWLSubClassOfAxiom(f.getOWLThing(),min(TOO_LARGE_GLOBAL_CARDINALITY,c));
assertLocalityThrows(UnsupportedLocalityError,()=>top.isLocalOrThrow(invalidForRewriter,sig(c)));
assertEquals(before,manager.getOntologies().size);
assertSharedOntologiesEmpty(manager);
check(LocalityClass.TOP,true,f.getOWLSubClassOfAxiom(f.getOWLThing(),f.getOWLObjectUnionOf(max(1,c),min(2,c))),c);
check(LocalityClass.TOP,false,f.getOWLSubClassOfAxiom(f.getOWLThing(),min(2,c)),c);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1212
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#concurrentQueriesOnOneEvaluatorReturnStableAnswers()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1212,"endLine":1247,"sha256":"7f0e7c36114e13a63d84706cdb4e3730e84474f03e489902d4b7f77441dc7e8e","assertions":18,"configuration":{}}, async () => {
const {f, a, b, c, min, max, top, sig, manager, assertSharedOntologiesEmpty}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");
const executor=new SourceLocalityExecutor(4);
try{
 const calls:(()=>boolean)[]=[],local=f.getOWLSubClassOfAxiom(a,a),nonLocal=f.getOWLSubClassOfAxiom(a,b);
 const proxyLocal=f.getOWLSubClassOfAxiom(f.getOWLThing(),f.getOWLObjectUnionOf(max(1,c),min(2,c)));
 const proxyNonLocal=f.getOWLSubClassOfAxiom(f.getOWLThing(),max(1,c));
 for(let index=0;index<16;index++){
  const kind=index%4;
  calls.push(()=>{if(kind===0)return top.isLocal(local,sig(a,b));else if(kind===1)return !top.isLocal(nonLocal,sig(a,b));else if(kind===2)return top.isLocal(proxyLocal,sig(c));return !top.isLocal(proxyNonLocal,sig(c));});
 }
 const results=await executor.invokeAll(calls);
 for(const result of results)assertTrue(result.get(60_000));
 assertEquals(2,manager.getOntologies().size);
 assertSharedOntologiesEmpty(manager);
}finally{executor.shutdownNow();}

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1249
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#concurrentQueriesOnTwoEvaluatorsSharingAManager()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1249,"endLine":1289,"sha256":"2e3fa6006a76b4da58ee03fa922f8309ce2abb9914dd6f0aa6e7cb4f171dc1da","assertions":27,"configuration":{}}, async () => {
const {f, a, b, c, min, max, sig, assertSharedOntologiesEmpty}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");
const shared=new LocalityOntologyManager();
const ownBottom=new SemanticLocalityEvaluator('BOTTOM',shared),ownTop=new SemanticLocalityEvaluator('TOP',shared);
const executor=new SourceLocalityExecutor(4);
try{
 const proxyLocal=f.getOWLSubClassOfAxiom(f.getOWLThing(),f.getOWLObjectUnionOf(max(1,c),min(2,c)));
 const proxyNonLocal=f.getOWLSubClassOfAxiom(f.getOWLThing(),max(1,c));
 const bottomLocal=f.getOWLDisjointClassesAxiom(a,b),calls:(()=>boolean)[]=[];
 for(let index=0;index<24;index++){
  const kind=index%3;
  calls.push(()=>{if(kind===0)return ownTop.isLocal(proxyLocal,sig(c));else if(kind===1)return !ownTop.isLocal(proxyNonLocal,sig(c));return ownBottom.isLocal(bottomLocal,sig(a));});
 }
 for(const result of await executor.invokeAll(calls))assertTrue(result.get(60_000));
 assertEquals(2,shared.getOntologies().size);
 assertSharedOntologiesEmpty(shared);
}finally{executor.shutdownNow();ownBottom.dispose();ownTop.dispose();}
assertEquals(0,shared.getOntologies().size);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1291
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#tautologiesAreLocalForEverySignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1291,"endLine":1309,"sha256":"03f3fb52beab4d1fc4c6655b1557132bcfae0c0c92986d3883edcc3ff92ce1ba","assertions":12,"configuration":{}}, () => {
  const {Arrays, f, a, b, max, c, min, both, r} = sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");

        // A tautology is local for every Sigma in both modes. Checked with
        // full, partial and empty signatures, including one with global TOP
        // proxies; the full signature exercises the reasoner on the
        // unrewritten axiom.
        let tautologies = Arrays.asList(
                f.getOWLSubClassOfAxiom(a, f.getOWLObjectUnionOf(a, b)),
                f.getOWLSubClassOfAxiom(f.getOWLObjectIntersectionOf(a, b), a),
                f.getOWLEquivalentClassesAxiom(a,
                        f.getOWLObjectComplementOf(f.getOWLObjectComplementOf(a))),
                f.getOWLSubClassOfAxiom(f.getOWLThing(),
                        f.getOWLObjectUnionOf(max(1, c), min(2, c))));
        { let axiom = tautologies[0];
            both(true, axiom, a, b, c, r);
            both(true, axiom, a, c);
            both(true, axiom);
         }
{ let axiom = tautologies[1];
            both(true, axiom, a, b, c, r);
            both(true, axiom, a, c);
            both(true, axiom);
         }
{ let axiom = tautologies[2];
            both(true, axiom, a, b, c, r);
            both(true, axiom, a, c);
            both(true, axiom);
         }
{ let axiom = tautologies[3];
            both(true, axiom, a, b, c, r);
            both(true, axiom, a, c);
            both(true, axiom);
         }


});

// src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java:1311
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest#localityIsAntiMonotoneInTheSignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SemanticLocalityEvaluatorCoverageTest.java","startLine":1311,"endLine":1361,"sha256":"65e1e76eee62c29cfb2e6a522d53ce52cfe4cefd9cc2dd4459564a03e9ead86a","assertions":1455,"configuration":{},"conditionalAssertions":true}, () => {
const {f,a,b,r,p,i,max,bottom,top,manager,assertSharedOntologiesEmpty}=sourceLocalityFixture("org.semanticweb.owlapi.modularity.locality.SemanticLocalityEvaluatorCoverageTest");
const universe:NormalizationEntity[]=[a,b,r,p];
const axioms:InputAxiom[]=[
 f.getOWLDisjointClassesAxiom(a,b),f.getOWLSubClassOfAxiom(a,b),
 f.getOWLSubClassOfAxiom(f.getOWLObjectSomeValuesFrom(r,a),b),
 f.getOWLSubClassOfAxiom(a,f.getOWLObjectSomeValuesFrom(r,b)),
 f.getOWLEquivalentClassesAxiom(a,f.getOWLObjectIntersectionOf(b,f.getOWLObjectSomeValuesFrom(r,f.getOWLThing()))),
 f.getOWLDataPropertyDomainAxiom(p,a),
 f.getOWLSubClassOfAxiom(a,f.getOWLDataSomeValuesFrom(p,f.getTopDatatype())),
 f.getOWLObjectPropertyRangeAxiom(r,a),f.getOWLFunctionalObjectPropertyAxiom(r),
 f.getOWLClassAssertionAxiom(a,i),f.getOWLSubClassOfAxiom(a,max(1,b))
];
const subsets=1<<universe.length;
const subset=(mask:number):Set<NormalizationEntity>=>{
 const result=new Set<NormalizationEntity>();
 for(let bit=0;bit<universe.length;bit++)if((mask&(1<<bit))!==0){const entity=universe[bit];if(entity===undefined)throw new RangeError('Missing source signature member');result.add(entity);}
 return result;
};
for(const mode of ['BOTTOM','TOP'] as const){
 const evaluator=mode==='BOTTOM'?bottom:top;let sawLocal=false;
 for(const axiom of axioms){
  const local=new Array<boolean>(subsets).fill(false);
  for(let mask=0;mask<subsets;mask++){const value=evaluator.isLocal(axiom,subset(mask));local[mask]=value;sawLocal=sawLocal||value;}
  assertFalse(local[subsets-1],()=>mode+': non-tautology local for its full signature: '+String(axiom));
  for(let mask=0;mask<subsets;mask++)for(let smaller=0;smaller<subsets;smaller++){
   if(sourcePropertyCondition((smaller&mask)!==smaller||!local[mask]))continue;
   const larger=mask,sub=smaller;
   assertTrue(local[sub],()=>mode+': '+String(axiom)+' is local for '+String(subset(larger))+' but not for its subset '+String(subset(sub)));
  }
 }
 assertTrue(sawLocal,mode+': property checked only vacuously');
}
assertSharedOntologiesEmpty(manager);
sourceConditionalWindow(25,1455,5632);

});
