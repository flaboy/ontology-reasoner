// Generated from the pinned HermiT LocalityCases source; LGPL-3.0-or-later.
// Regenerate with tools/owl-audit/hermit-comparison-fixtures.ts; no reasoner is invoked.
import type * as N from '../../../lib/owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import type {SWRLAtom} from '../../../lib/owl/SWRLModel.mjs';
import {ComparisonCaseBuilder,SOUNDNESS,CALCULUS,NON_LOGICAL,SIGNATURE,BEYOND} from './comparison-case-builder.ts';
import {F,A,B,C,D,I,J,K,P,Q,R,S,T,X,BOT,TOP,iri,thing,nothing,sub,equivalent,disjoint,and,or,not,some,all,min,max,exact,set,Arrays,Collections} from './comparison-vocabulary.ts';
const U=F.getOWLDataProperty(iri("u"));
const CUSTOM=F.getOWLDatatype(iri("DT"));
const NOTE=F.getOWLAnnotationProperty(iri("note"));
const NOTE2=F.getOWLAnnotationProperty(iri("note2"));
export class SourceLocalityCases extends ComparisonCaseBuilder {
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#shared() / a32f7f1491909730845b2d5b3845b222dc716f99480de6b35310ca3698989d84
static shared() {
        const t:SourceLocalityCases = new SourceLocalityCases();
        t.nonLogical();
        t.bottomCalculus();
        t.topCalculus();
        t.soundness();
        t.signatureHandling();
        t.regressions();
        t.legacyOwlapitools();
        return Collections.unmodifiableList(t.cases);

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#beyondCalculus() / 45dc0ed59cd1cd456c57a631b6345d36d2e46439b26ffe47e8d6b4189ebd602a
static beyondCalculus() {
        const t:SourceLocalityCases = new SourceLocalityCases();
        t.source = "beyond";
        for (const mode of [BOT, TOP]) {
            t.local(BEYOND, mode, sub(A, A), A);
            t.local(BEYOND, mode, sub(and(A, B), A), A, B);
            t.local(BEYOND, mode, sub(A, or(A, B)), A, B);
            t.local(BEYOND, mode, sub(and(A, not(A)), B), A, B);
            t.local(BEYOND, mode, sub(B, or(A, not(A))), A, B);
            t.local(BEYOND, mode, disjoint(A, not(A)), A);
            t.local(BEYOND, mode, sub(some(R, A), some(R, thing())), R, A);
            t.local(BEYOND, mode, sub(all(R, A), all(R, or(A, B))), R, A, B);
            t.local(BEYOND, mode, sub(A, min(0, R, B)), A, R, B);
            t.local(BEYOND, mode, F.getOWLClassAssertionAxiom(or(A, not(A)), I), A);
            t.local(BEYOND, mode, equivalent(A), A);
            t.local(BEYOND, mode, F.getOWLEquivalentObjectPropertiesAxiom(R), R);
            t.local(BEYOND, mode, F.getOWLEquivalentDataPropertiesAxiom(P), P);
            t.local(BEYOND, mode, F.getOWLSubObjectPropertyOfAxiom(R, R), R);
            t.local(BEYOND, mode,
                F.getOWLSubObjectPropertyOfAxiom(R.getInverseProperty(), R.getInverseProperty()),
                R);
            t.local(BEYOND, mode, F.getOWLSubDataPropertyOfAxiom(P, P), P);
            t.local(BEYOND, mode, F.getOWLInverseObjectPropertiesAxiom(R, R.getInverseProperty()),
                R);
            t.local(BEYOND, mode,
                F.getOWLObjectPropertyAssertionAxiom(F.getOWLTopObjectProperty(), I, J));
            t.local(BEYOND, mode, F.getOWLSubObjectPropertyOfAxiom(R, F.getOWLTopObjectProperty()),
                R);
        }
        // Keys over empty properties can never fire.
        t.local(BEYOND, BOT, F.getOWLHasKeyAxiom(A, set(R, P)), A);
        // A SWRL rule with an empty body atom can never fire.
        const head:Set<SWRLAtom>  = set(F.getSWRLClassAtom(A, F.getSWRLIndividualArgument(I)));
        const body:Set<SWRLAtom>  = set(F.getSWRLClassAtom(B, F.getSWRLIndividualArgument(J)));
        t.local(BEYOND, BOT, F.getSWRLRule(body, head), A);
        t.local(BEYOND, BOT, F.getSWRLRule(body, head), D);
        return Collections.unmodifiableList(t.cases);

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#nonLogical() / cbca8d6230b6ea80268db614f0dd131d643b5b60565c1de994237665c43f61ec
private nonLogical():void {
        this.source = "coverage";
        const axioms:InputAxiom[] = Arrays.asList(F.getOWLDeclarationAxiom(A),
            F.getOWLDeclarationAxiom(R),
            F.getOWLAnnotationAssertionAxiom(F.getRDFSLabel(), A.getIRI(), F.getOWLLiteral("A")),
            F.getOWLSubAnnotationPropertyOfAxiom(NOTE, F.getRDFSLabel()),
            F.getOWLAnnotationPropertyDomainAxiom(NOTE, iri("target")),
            F.getOWLAnnotationPropertyRangeAxiom(NOTE, iri("target")));
        for (const axiom of axioms) {
            this.both(NON_LOGICAL, true, axiom);
            this.both(NON_LOGICAL, true, axiom, A, B, R, P, I);
        }

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#bottomCalculus() / bc20c6a83fe320e61980b3fba45687ea831bb620c673b34be099a3af3640bb77
private bottomCalculus():void {
        this.source = "coverage";
        // Sigma = {A}: B, C, r, p are absent, hence empty.
        for (const e of Arrays.asList(B, nothing(), not(thing()), not(not(B)),
            and(A, B), or(B, C), some(R, A), some(R.getInverseProperty(), A), min(1, R, A),
            min(2, R, A), exact(1, R, A), F.getOWLObjectHasSelf(R), F.getOWLObjectHasValue(R, I),
            F.getOWLDataSomeValuesFrom(P, F.getTopDatatype()), F.getOWLDataMinCardinality(1, P),
            F.getOWLDataExactCardinality(1, P), F.getOWLDataHasValue(P, X))) {
            this.local(CALCULUS, BOT, sub(e, A), A);
            this.local(CALCULUS, BOT, disjoint(e, A), A);
        }
        for (const e of Arrays.asList(thing(), not(B), not(nothing()), or(A, not(B)),
            and(not(B), not(C)), not(some(R, A)), all(R, A), max(1, R, A),
            F.getOWLDataAllValuesFrom(P, F.getStringOWLDatatype()),
            F.getOWLDataMaxCardinality(1, P))) {
            this.local(CALCULUS, BOT, sub(A, e), A);
        }
        for (const e of Arrays.asList(min(0, R, A), exact(0, R, A), max(0, R, A),
            F.getOWLDataMinCardinality(0, P), F.getOWLDataExactCardinality(0, P),
            F.getOWLDataMaxCardinality(0, P))) {
            this.local(CALCULUS, BOT, sub(A, e), A);
        }
        // Sigma = {A, r}: the role is kept, but B is empty.
        for (const e of Arrays.asList(some(R, B), min(1, R, B), min(2, R, B),
            exact(1, R, B))) {
            this.local(CALCULUS, BOT, sub(e, A), A, R);
        }
        for (const e of Arrays.asList(all(R, not(B)), max(0, R, B), max(1, R, B))) {
            this.local(CALCULUS, BOT, sub(A, e), A, R);
        }
        this.local(CALCULUS, BOT, equivalent(B, and(C, A)), A);
        this.local(CALCULUS, BOT, equivalent(B, C, D));
        this.local(CALCULUS, BOT, disjoint(B, C, A), A);
        this.local(CALCULUS, BOT, F.getOWLDisjointUnionAxiom(B, set(C, D)));
        this.local(CALCULUS, BOT, F.getOWLClassAssertionAxiom(not(B), I));
        this.local(CALCULUS, BOT, F.getOWLHasKeyAxiom(B, set(R)));
        this.local(CALCULUS, BOT, F.getOWLSubObjectPropertyOfAxiom(R, S), S);
        this.local(CALCULUS, BOT, F.getOWLSubObjectPropertyOfAxiom(R.getInverseProperty(), S), S);
        this.local(CALCULUS, BOT, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S), T), S, T);
        this.local(CALCULUS, BOT, F.getOWLSubDataPropertyOfAxiom(P, Q), Q);
        this.local(CALCULUS, BOT, F.getOWLEquivalentObjectPropertiesAxiom(R, S));
        this.local(CALCULUS, BOT, F.getOWLEquivalentDataPropertiesAxiom(P, Q));
        this.local(CALCULUS, BOT, F.getOWLDisjointObjectPropertiesAxiom(R, S), S);
        this.local(CALCULUS, BOT, F.getOWLDisjointDataPropertiesAxiom(P, Q), Q);
        this.local(CALCULUS, BOT, F.getOWLInverseObjectPropertiesAxiom(R, S));
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyDomainAxiom(R, A), A);
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyRangeAxiom(R, A), A);
        this.local(CALCULUS, BOT, F.getOWLDataPropertyDomainAxiom(P, A), A);
        this.local(CALCULUS, BOT, F.getOWLDataPropertyRangeAxiom(P, F.getStringOWLDatatype()));
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyDomainAxiom(R, not(B)), R);
        for (const c of Arrays.asList(F.getOWLFunctionalObjectPropertyAxiom(R),
            F.getOWLInverseFunctionalObjectPropertyAxiom(R),
            F.getOWLSymmetricObjectPropertyAxiom(R), F.getOWLTransitiveObjectPropertyAxiom(R),
            F.getOWLIrreflexiveObjectPropertyAxiom(R), F.getOWLAsymmetricObjectPropertyAxiom(R),
            F.getOWLFunctionalDataPropertyAxiom(P))) {
            this.local(CALCULUS, BOT, c);
        }
        this.local(CALCULUS, BOT, F.getOWLNegativeObjectPropertyAssertionAxiom(R, I, J));
        this.local(CALCULUS, BOT, F.getOWLNegativeDataPropertyAssertionAxiom(P, I, X));
        // Only built-in constants make these local.
        this.both(CALCULUS, true, sub(A, thing()), A);
        this.both(CALCULUS, true, sub(nothing(), A), A);
        this.both(CALCULUS, true, disjoint(A, nothing()), A);
        this.both(CALCULUS, true, F.getOWLClassAssertionAxiom(thing(), I));

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#topCalculus() / 8fda79da96caeeac27f0c67146653c54c146bb01fa6b4d5304186414c56ffe3f
private topCalculus():void {
        this.source = "coverage";
        // Sigma = {A}: B, C are Thing; r, p are universal.
        for (const e of Arrays.asList(B, thing(), not(nothing()), not(not(B)),
            or(A, B), and(B, C), some(R, B), some(R, thing()), some(R.getInverseProperty(), B),
            min(1, R, B), F.getOWLObjectHasSelf(R), F.getOWLObjectHasValue(R, I),
            F.getOWLDataSomeValuesFrom(P, F.getTopDatatype()), F.getOWLDataMinCardinality(1, P),
            F.getOWLDataHasValue(P, X))) {
            this.local(CALCULUS, TOP, sub(A, e), A);
        }
        for (const e of Arrays.asList(nothing(), not(B), not(thing()), and(A, not(B)),
            or(not(B), not(C)), all(R, not(B)), max(0, R, B), F.getOWLDataMaxCardinality(0, P))) {
            this.local(CALCULUS, TOP, sub(e, A), A);
            this.local(CALCULUS, TOP, disjoint(e, A), A);
        }
        // Sigma = {A, r}: the role is kept, but B is Thing.
        for (const e of Arrays.asList(all(R, B), max(1, R, not(B)),
            max(0, R, not(B)))) {
            this.local(CALCULUS, TOP, sub(A, e), A, R);
        }
        for (const e of Arrays.asList(some(R, not(B)), min(1, R, not(B)),
            exact(1, R, not(B)))) {
            this.local(CALCULUS, TOP, sub(e, A), A, R);
        }
        this.local(CALCULUS, TOP, equivalent(B, or(C, A)), A);
        this.local(CALCULUS, TOP, equivalent(B, C, D));
        this.local(CALCULUS, TOP, disjoint(not(B), not(C), A), A);
        this.local(CALCULUS, TOP, F.getOWLClassAssertionAxiom(B, I));
        this.local(CALCULUS, TOP, F.getOWLClassAssertionAxiom(some(R, B), I));
        this.local(CALCULUS, TOP, F.getOWLSubObjectPropertyOfAxiom(R, S), R);
        this.local(CALCULUS, TOP, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S), T), R, S);
        this.local(CALCULUS, TOP, F.getOWLSubDataPropertyOfAxiom(P, Q), P);
        this.local(CALCULUS, TOP, F.getOWLEquivalentObjectPropertiesAxiom(R, S));
        this.local(CALCULUS, TOP, F.getOWLEquivalentDataPropertiesAxiom(P, Q));
        this.local(CALCULUS, TOP, F.getOWLInverseObjectPropertiesAxiom(R, S));
        this.local(CALCULUS, TOP, F.getOWLObjectPropertyDomainAxiom(R, B), R);
        this.local(CALCULUS, TOP, F.getOWLObjectPropertyRangeAxiom(R, B), R);
        this.local(CALCULUS, TOP, F.getOWLDataPropertyDomainAxiom(P, B), P);
        this.local(CALCULUS, TOP, F.getOWLDataPropertyRangeAxiom(P, F.getTopDatatype()), P);
        for (const c of Arrays.asList(F.getOWLReflexiveObjectPropertyAxiom(R),
            F.getOWLSymmetricObjectPropertyAxiom(R), F.getOWLTransitiveObjectPropertyAxiom(R))) {
            this.local(CALCULUS, TOP, c);
        }
        this.local(CALCULUS, TOP, F.getOWLObjectPropertyAssertionAxiom(R, I, J));
        this.local(CALCULUS, TOP, F.getOWLDataPropertyAssertionAxiom(P, I, X));

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#soundness() / b12e4a09ab82121eb0531b763ef330cc8829eb2f967fb44bb1f41b748173bfaa
private soundness():void {
        this.source = "coverage";
        this.nonLocal(BOT, disjoint(thing(), A), A);
        this.nonLocal(BOT, sub(thing(), A), A);
        this.nonLocal(TOP, equivalent(nothing(), A), A);
        this.nonLocal(TOP, sub(A, nothing()), A);
        this.nonLocal(BOT, sub(some(F.getOWLTopObjectProperty(), thing()), A), A);
        this.nonLocal(BOT, sub(F.getOWLDataSomeValuesFrom(F.getOWLTopDataProperty(), F.getTopDatatype()),
            A), A);
        this.nonLocal(TOP, sub(A, some(F.getOWLBottomObjectProperty(), thing())), A);
        this.nonLocal(TOP, sub(A, F.getOWLDataSomeValuesFrom(F.getOWLBottomDataProperty(),
            F.getTopDatatype())), A);
        this.nonLocal(TOP, F.getOWLObjectPropertyAssertionAxiom(F.getOWLBottomObjectProperty(), I, J));
        this.nonLocal(BOT,
            F.getOWLNegativeObjectPropertyAssertionAxiom(F.getOWLTopObjectProperty(), I, J));
        // Nominals are neither empty nor full.
        this.nonLocal(BOT, sub(F.getOWLObjectOneOf(I), A), A);
        this.nonLocal(BOT, disjoint(F.getOWLObjectOneOf(I), A), A);
        this.nonLocal(TOP, sub(thing(), F.getOWLObjectOneOf(I)));
        this.nonLocal(TOP, equivalent(F.getOWLObjectOneOf(I), thing()));
        this.both(SOUNDNESS, false, disjoint(F.getOWLObjectOneOf(I), F.getOWLObjectOneOf(J)));
        // Restrictions on retained roles are not constants.
        this.nonLocal(BOT, disjoint(F.getOWLObjectHasSelf(R), A), R, A);
        this.nonLocal(BOT, disjoint(F.getOWLObjectHasValue(R, I), A), R, A);
        this.nonLocal(BOT, disjoint(F.getOWLDataHasValue(P, X), A), P, A);
        this.nonLocal(TOP, equivalent(F.getOWLObjectHasSelf(R), thing()), R);
        this.nonLocal(TOP, equivalent(F.getOWLObjectHasValue(R, I), thing()), R);
        this.nonLocal(TOP, equivalent(F.getOWLDataHasValue(P, X), thing()), P);
        // Over an empty role these denote Thing, so "X SubClassOf A" fails.
        for (const e of Arrays.asList(min(0, R, B), exact(0, R, B), max(1, R, B),
            all(R, A), F.getOWLDataMinCardinality(0, P), F.getOWLDataExactCardinality(0, P),
            F.getOWLDataMaxCardinality(1, P),
            F.getOWLDataAllValuesFrom(P, F.getTopDatatype()))) {
            this.nonLocal(BOT, sub(e, A), A);
        }
        // Counting over the universal role depends on the domain size.
        for (const e of Arrays.asList(min(2, R, B), max(1, R, B), exact(1, R, B),
            max(0, R, B), F.getOWLDataMaxCardinality(0, P))) {
            this.nonLocal(TOP, sub(A, e), A);
        }
        this.nonLocal(TOP, sub(min(2, R, B), A), A);
        this.nonLocal(TOP, sub(A, all(R, A)), A);
        this.nonLocal(TOP, sub(some(R, A), A), A);
        this.nonLocal(TOP, sub(some(R.getInverseProperty(), A), A), A);
        this.nonLocal(BOT, sub(all(R, A), A), A);
        this.nonLocal(BOT, sub(A, some(R.getInverseProperty(), A)), A);
        // The data domain is fixed.
        const single:N.DataRange = F.getOWLDataOneOf(F.getOWLLiteral("a"));
        const empty:N.DataRange = F.getOWLDatatypeMinMaxInclusiveRestriction(5, 3);
        this.nonLocal(TOP, sub(thing(), F.getOWLDataMinCardinality(2, P, single)));
        this.nonLocal(TOP, sub(thing(), F.getOWLDataSomeValuesFrom(P, empty)));
        this.nonLocal(TOP, sub(A, F.getOWLDataAllValuesFrom(P, F.getStringOWLDatatype())), A);
        this.nonLocal(TOP, F.getOWLDataPropertyRangeAxiom(P, F.getStringOWLDatatype()));
        this.nonLocal(TOP, F.getOWLDataPropertyRangeAxiom(P, single));
        this.nonLocal(TOP, F.getOWLFunctionalDataPropertyAxiom(P));
        // Operands that collapse onto each other keep their constraint.
        this.nonLocal(TOP, disjoint(B, C));
        this.nonLocal(BOT, disjoint(not(B), not(C)));
        this.both(SOUNDNESS, false, disjoint(A, or(A, B)), A);
        this.nonLocal(TOP, disjoint(A, and(A, B)), A);
        this.nonLocal(TOP, disjoint(A, and(A, B), not(A)), A);
        this.both(SOUNDNESS, false, disjoint(A, B, C, D), A, B);
        this.nonLocal(TOP, disjoint(A, B), A);
        this.both(SOUNDNESS, false, equivalent(A, B), A);
        this.both(SOUNDNESS, false, equivalent(A, B, C), A);
        this.both(SOUNDNESS, false, equivalent(A, B, C, D), A, B);
        this.both(SOUNDNESS, false, equivalent(A, and(A, B), or(A, B)), A);
        this.nonLocal(TOP, equivalent(A, or(A, B), and(A, not(B))), A);
        this.nonLocal(TOP, F.getOWLDisjointUnionAxiom(A, set(B, C)));
        this.nonLocal(BOT, F.getOWLDisjointUnionAxiom(A, set(B, C)), A);
        this.nonLocal(BOT, F.getOWLSubObjectPropertyOfAxiom(R, S), R);
        this.nonLocal(TOP, F.getOWLSubObjectPropertyOfAxiom(R, S), S);
        this.nonLocal(BOT, F.getOWLSubDataPropertyOfAxiom(P, Q), P);
        this.nonLocal(TOP, F.getOWLSubDataPropertyOfAxiom(P, Q), Q);
        this.nonLocal(BOT, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S), T), R, S);
        this.nonLocal(TOP, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S), T), S, T);
        this.both(SOUNDNESS, false, F.getOWLEquivalentObjectPropertiesAxiom(R, S), R);
        this.both(SOUNDNESS, false, F.getOWLInverseObjectPropertiesAxiom(R, S), R);
        this.nonLocal(TOP, F.getOWLDisjointObjectPropertiesAxiom(R, S));
        this.nonLocal(TOP, F.getOWLDisjointObjectPropertiesAxiom(R, S), R);
        this.nonLocal(TOP, F.getOWLDisjointDataPropertiesAxiom(P, Q));
        this.both(SOUNDNESS, false, F.getOWLDisjointObjectPropertiesAxiom(R, S), R, S);
        this.nonLocal(TOP, F.getOWLObjectPropertyDomainAxiom(R, A), A);
        this.nonLocal(TOP, F.getOWLObjectPropertyRangeAxiom(R, A), A);
        this.nonLocal(TOP, F.getOWLDataPropertyDomainAxiom(P, A), A);
        this.nonLocal(BOT, F.getOWLObjectPropertyDomainAxiom(R, B), R);
        this.nonLocal(BOT, F.getOWLObjectPropertyRangeAxiom(R, B), R);
        this.nonLocal(BOT, F.getOWLDataPropertyDomainAxiom(P, B), P);
        this.both(SOUNDNESS, false, F.getOWLObjectPropertyDomainAxiom(R, A), R, A);
        this.nonLocal(BOT, F.getOWLReflexiveObjectPropertyAxiom(R));
        for (const axiom of Arrays.asList(F.getOWLIrreflexiveObjectPropertyAxiom(R),
            F.getOWLAsymmetricObjectPropertyAxiom(R), F.getOWLFunctionalObjectPropertyAxiom(R),
            F.getOWLInverseFunctionalObjectPropertyAxiom(R))) {
            this.nonLocal(TOP, axiom);
        }
        for (const axiom of Arrays.asList(F.getOWLReflexiveObjectPropertyAxiom(R),
            F.getOWLIrreflexiveObjectPropertyAxiom(R), F.getOWLAsymmetricObjectPropertyAxiom(R),
            F.getOWLSymmetricObjectPropertyAxiom(R), F.getOWLTransitiveObjectPropertyAxiom(R),
            F.getOWLFunctionalObjectPropertyAxiom(R))) {
            this.both(SOUNDNESS, false, axiom, R);
        }
        this.nonLocal(BOT, F.getOWLClassAssertionAxiom(B, I));
        this.nonLocal(TOP, F.getOWLClassAssertionAxiom(not(B), I));
        this.nonLocal(BOT, F.getOWLObjectPropertyAssertionAxiom(R, I, J));
        this.nonLocal(BOT, F.getOWLObjectPropertyAssertionAxiom(R.getInverseProperty(), I, J));
        this.nonLocal(TOP, F.getOWLNegativeObjectPropertyAssertionAxiom(R, I, J));
        this.nonLocal(BOT, F.getOWLDataPropertyAssertionAxiom(P, I, X));
        this.nonLocal(TOP, F.getOWLNegativeDataPropertyAssertionAxiom(P, I, X));
        this.both(SOUNDNESS, false, F.getOWLClassAssertionAxiom(A, I), A);
        this.both(SOUNDNESS, false, F.getOWLObjectPropertyAssertionAxiom(R, I, J), R);
        this.both(SOUNDNESS, false, F.getOWLSameIndividualAxiom(I, J));
        this.both(SOUNDNESS, false, F.getOWLDifferentIndividualsAxiom(I, J));
        this.both(SOUNDNESS, false, F.getOWLSameIndividualAxiom(I, J), A, R, P);

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#signatureHandling() / 74f3d1649ed8043b9f33e663aa6b6410583bdc057dea6c5f1113b5f9e232c3e7
private signatureHandling():void {
        this.source = "coverage";
        // A class punned with r's IRI does not retain the property r, and vice versa.
        const classR:N.OWLClass = F.getOWLClass(R.getIRI());
        const someR:InputAxiom = sub(some(R, thing()), A);
        this.add(SIGNATURE, BOT, true, someR, A, classR);
        this.add(SIGNATURE, BOT, false, someR, A, R);
        this.add(SIGNATURE, BOT, true, disjoint(classR, A), A, R);
        this.add(SIGNATURE, TOP, false, disjoint(classR, A), A, R);
        const extended:NormalizationEntity[] = [A, C, D, S, Q, I, thing(), nothing(), F.getOWLTopObjectProperty(),
            F.getOWLBottomObjectProperty(), F.getOWLTopDataProperty(),
            F.getOWLBottomDataProperty()];
        for (const signature of Arrays.asList([A], extended)) {
            this.add(SIGNATURE, BOT, true, disjoint(A, B), signature);
            this.add(SIGNATURE, TOP, false, disjoint(A, B), signature);
            this.add(SIGNATURE, BOT, false, sub(A, some(R, thing())), signature);
            this.add(SIGNATURE, TOP, true, sub(A, some(R, thing())), signature);
        }
        const annotated:InputAxiom = disjoint(A, B).getAnnotatedAxiom(Collections.singleton(
            F.getOWLAnnotation(F.getRDFSComment(), F.getOWLLiteral("note"))));
        this.add(SIGNATURE, BOT, true, annotated, A);
        this.add(SIGNATURE, TOP, false, annotated, A);
        this.both(SIGNATURE, false, annotated, A, B);

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#regressions() / 7d306ce875b85416c32cd0cef2999f9a1c8af3a44c8d5980935b08e5ef80c70e
private regressions():void {
        this.source = "regression";
        this.both(SOUNDNESS, false, sub(and(A, B), nothing()), A, B);
        this.both(SOUNDNESS, false, sub(or(nothing(), A), nothing()), A);
        this.nonLocal(BOT, sub(thing(), F.getOWLDataMinCardinality(1, P)));
        this.local(CALCULUS, BOT, sub(F.getOWLDataSomeValuesFrom(P, F.getTopDatatype()), nothing()));
        this.nonLocal(TOP, sub(thing(), min(2, R, thing())));
        this.nonLocal(TOP, sub(max(1, R, thing()), nothing()));
        this.local(CALCULUS, TOP, sub(max(0, R, thing()), nothing()));
        this.nonLocal(TOP, sub(exact(1, R, thing()), nothing()));
        const string:N.DataRange = F.getStringOWLDatatype();
        this.nonLocal(TOP, sub(F.getOWLDataAllValuesFrom(P,
            F.getOWLDataUnionOf(string, F.getOWLDataComplementOf(string))), nothing()));
        this.local(CALCULUS, TOP,
            sub(F.getOWLDataMaxCardinality(1, P, F.getBooleanOWLDatatype()), nothing()));
        this.nonLocal(TOP, sub(F.getOWLDataMaxCardinality(2, P, F.getBooleanOWLDatatype()), nothing()));
        this.nonLocal(BOT,
            F.getOWLDisjointObjectPropertiesAxiom(R.getInverseProperty(), S.getInverseProperty()),
            R, S);
        this.nonLocal(BOT, sub(some(F.getOWLTopObjectProperty(), thing()), nothing()));
        this.local(CALCULUS, BOT, F.getOWLDisjointUnionAxiom(A, set(B, C)));
        this.nonLocal(TOP, F.getOWLDisjointUnionAxiom(A, set(B, C)));
        this.local(CALCULUS, TOP, F.getOWLObjectPropertyAssertionAxiom(R, I, J));
        this.local(CALCULUS, BOT, F.getOWLNegativeObjectPropertyAssertionAxiom(R, I, J));
        this.nonLocal(TOP, F.getOWLObjectPropertyAssertionAxiom(F.getOWLBottomObjectProperty(), I, J));

}
// org.semanticweb.owlapi.modularity.comparison.LocalityCases#legacyOwlapitools() / d5209ba747c8a9aedac3a9efd5d8bcfd94bacf7e21eb03f2db57f3e641c59092
private legacyOwlapitools():void {
        this.source = "legacy";
        this.nonLocal(BOT, equivalent(A, B), A);
        this.local(CALCULUS, BOT, equivalent(A, B), C);
        this.nonLocal(BOT, equivalent(nothing(), A, B), A);
        this.nonLocal(BOT, equivalent(thing(), A, B), A);
        this.nonLocal(BOT, equivalent(nothing(), thing(), A, B), A);
        this.local(CALCULUS, BOT, disjoint(A, B), A);
        this.local(CALCULUS, BOT, disjoint(A, B), C);
        this.nonLocal(BOT, disjoint(A, B, C), A, B);
        this.local(CALCULUS, BOT, disjoint(A, B, C), D);
        this.nonLocal(BOT, disjoint(thing(), A, B), A);
        this.nonLocal(BOT, F.getOWLDisjointUnionAxiom(A, set(B, C)), A);
        this.local(CALCULUS, BOT, F.getOWLDisjointUnionAxiom(A, set(B, C)), D);
        this.nonLocal(BOT, F.getOWLDisjointUnionAxiom(thing(), set(B, C)), B);
        this.nonLocal(BOT, F.getOWLDisjointUnionAxiom(thing(), set(B, thing())), B);
        this.nonLocal(BOT, F.getOWLEquivalentObjectPropertiesAxiom(R, S), R);
        this.local(CALCULUS, BOT, F.getOWLEquivalentObjectPropertiesAxiom(R, S), T);
        this.nonLocal(BOT, F.getOWLEquivalentDataPropertiesAxiom(P, Q), P);
        this.local(CALCULUS, BOT, F.getOWLEquivalentDataPropertiesAxiom(P, Q), U);
        this.local(CALCULUS, BOT, F.getOWLDisjointObjectPropertiesAxiom(R, S), R);
        this.nonLocal(TOP, F.getOWLDisjointObjectPropertiesAxiom(R, S), R);
        this.nonLocal(TOP, F.getOWLDisjointObjectPropertiesAxiom(R, S), T);
        this.nonLocal(BOT, F.getOWLDisjointObjectPropertiesAxiom(R, S, F.getOWLTopObjectProperty()), R);
        this.local(CALCULUS, BOT,
            F.getOWLDisjointObjectPropertiesAxiom(R, S, F.getOWLBottomObjectProperty()), R);
        this.local(CALCULUS, BOT, F.getOWLDisjointDataPropertiesAxiom(P, Q), P);
        this.local(CALCULUS, BOT, F.getOWLDisjointDataPropertiesAxiom(P, Q), U);
        this.nonLocal(TOP, F.getOWLDisjointDataPropertiesAxiom(P, Q), R);
        this.nonLocal(BOT, F.getOWLDisjointDataPropertiesAxiom(F.getOWLTopDataProperty(), P, Q), P);
        this.nonLocal(BOT, F.getOWLSameIndividualAxiom(I, J), I);
        this.nonLocal(BOT, F.getOWLSameIndividualAxiom(I, J), K);
        this.nonLocal(BOT, F.getOWLDifferentIndividualsAxiom(I, J), I);
        this.nonLocal(BOT, F.getOWLDifferentIndividualsAxiom(I, J), K);
        this.nonLocal(BOT, F.getOWLInverseObjectPropertiesAxiom(R, S), R);
        this.local(CALCULUS, BOT, F.getOWLInverseObjectPropertiesAxiom(R, S), T);
        this.nonLocal(TOP, F.getOWLInverseObjectPropertiesAxiom(R, F.getOWLTopObjectProperty()), R);
        this.nonLocal(TOP, F.getOWLInverseObjectPropertiesAxiom(F.getOWLTopObjectProperty(), R), R);
        this.nonLocal(BOT, F.getOWLSubObjectPropertyOfAxiom(R, S), R);
        this.local(CALCULUS, BOT, F.getOWLSubObjectPropertyOfAxiom(R, S), T);
        this.local(CALCULUS, BOT, F.getOWLSubObjectPropertyOfAxiom(R, F.getOWLTopObjectProperty()), R);
        this.nonLocal(BOT, F.getOWLSubObjectPropertyOfAxiom(F.getOWLTopObjectProperty(), R), R);
        this.nonLocal(BOT, F.getOWLSubDataPropertyOfAxiom(P, Q), P);
        this.local(CALCULUS, BOT, F.getOWLSubDataPropertyOfAxiom(P, Q), U);
        this.local(CALCULUS, BOT, F.getOWLSubDataPropertyOfAxiom(U, F.getOWLTopDataProperty()), U);
        this.nonLocal(BOT, F.getOWLSubDataPropertyOfAxiom(F.getOWLTopDataProperty(), U), U);
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyDomainAxiom(R, A), A);
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyDomainAxiom(R, A), D);
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyDomainAxiom(R, thing()), R);
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyDomainAxiom(F.getOWLBottomObjectProperty(), A),
            A);
        this.local(CALCULUS, BOT, F.getOWLDataPropertyDomainAxiom(P, A), A);
        this.local(CALCULUS, BOT, F.getOWLDataPropertyDomainAxiom(P, A), D);
        this.local(CALCULUS, BOT, F.getOWLDataPropertyDomainAxiom(U, thing()), U);
        this.local(CALCULUS, BOT,
            F.getOWLDataPropertyDomainAxiom(F.getOWLBottomDataProperty(), thing()), A);
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyRangeAxiom(R, A), A);
        this.local(CALCULUS, BOT, F.getOWLObjectPropertyRangeAxiom(R, A), D);
        this.nonLocal(BOT, F.getOWLDataPropertyRangeAxiom(P, CUSTOM), P);
        this.local(CALCULUS, BOT, F.getOWLDataPropertyRangeAxiom(P, CUSTOM), R);
        this.nonLocal(BOT, F.getOWLTransitiveObjectPropertyAxiom(R), R);
        this.local(CALCULUS, BOT, F.getOWLTransitiveObjectPropertyAxiom(R), S);
        this.nonLocal(BOT, F.getOWLReflexiveObjectPropertyAxiom(R), R);
        this.nonLocal(BOT, F.getOWLReflexiveObjectPropertyAxiom(R), S);
        this.nonLocal(BOT, F.getOWLIrreflexiveObjectPropertyAxiom(R), R);
        this.local(CALCULUS, BOT, F.getOWLIrreflexiveObjectPropertyAxiom(R), S);
        this.nonLocal(BOT, F.getOWLSymmetricObjectPropertyAxiom(R), R);
        this.local(CALCULUS, BOT, F.getOWLSymmetricObjectPropertyAxiom(R), S);
        this.nonLocal(BOT, F.getOWLAsymmetricObjectPropertyAxiom(R), R);
        this.local(CALCULUS, BOT, F.getOWLAsymmetricObjectPropertyAxiom(R), S);
        this.nonLocal(BOT, F.getOWLFunctionalObjectPropertyAxiom(R), R);
        this.local(CALCULUS, BOT, F.getOWLFunctionalObjectPropertyAxiom(R), S);
        this.nonLocal(BOT, F.getOWLFunctionalDataPropertyAxiom(P), P);
        this.local(CALCULUS, BOT, F.getOWLFunctionalDataPropertyAxiom(P), Q);
        this.nonLocal(BOT, F.getOWLInverseFunctionalObjectPropertyAxiom(R), R);
        this.local(CALCULUS, BOT, F.getOWLInverseFunctionalObjectPropertyAxiom(R), S);
        this.nonLocal(BOT, sub(A, B), A);
        this.local(CALCULUS, BOT, sub(A, B), D);
        this.nonLocal(BOT, F.getOWLClassAssertionAxiom(A, I), A);
        this.nonLocal(BOT, F.getOWLClassAssertionAxiom(A, I), D);
        this.nonLocal(BOT, F.getOWLObjectPropertyAssertionAxiom(R, J, K), R);
        this.nonLocal(BOT, F.getOWLObjectPropertyAssertionAxiom(R, J, K), I);
        this.nonLocal(BOT, F.getOWLNegativeObjectPropertyAssertionAxiom(R, I, J), R);
        this.local(CALCULUS, BOT, F.getOWLNegativeObjectPropertyAssertionAxiom(R, I, J), K);
        this.nonLocal(BOT, F.getOWLDataPropertyAssertionAxiom(P, I, X), P);
        this.nonLocal(BOT, F.getOWLDataPropertyAssertionAxiom(P, I, X), R);
        this.nonLocal(BOT, F.getOWLNegativeDataPropertyAssertionAxiom(P, I, F.getOWLLiteral(true)), P);
        // legacy-corrected: the legacy test expected "not local", but p is empty here,
        // so the negative assertion holds in every interpretation.
        this.source = "legacy-corrected";
        this.local(CALCULUS, BOT, F.getOWLNegativeDataPropertyAssertionAxiom(P, I, F.getOWLLiteral(true)),
            R);
        this.source = "legacy";
        const annotation:InputAxiom = F.getOWLAnnotationAssertionAxiom(NOTE, A.getIRI(), X);
        this.local(NON_LOGICAL, BOT, annotation, NOTE);
        this.local(NON_LOGICAL, BOT, annotation, B);
        this.local(NON_LOGICAL, BOT, F.getOWLSubAnnotationPropertyOfAxiom(NOTE, NOTE2), NOTE);
        this.local(NON_LOGICAL, BOT, F.getOWLSubAnnotationPropertyOfAxiom(NOTE, NOTE2), R);
        this.local(NON_LOGICAL, BOT, F.getOWLAnnotationPropertyDomainAxiom(NOTE, A.getIRI()), NOTE);
        this.local(NON_LOGICAL, BOT, F.getOWLAnnotationPropertyRangeAxiom(NOTE, A.getIRI()), NOTE2);
        this.local(CALCULUS, BOT, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S), T), R);
        this.local(CALCULUS, BOT, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S), T), P);
        this.nonLocal(BOT, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S), T), R, S, T);
        this.local(CALCULUS, BOT, F.getOWLSubPropertyChainOfAxiom(Arrays.asList(R, S),
            F.getOWLTopObjectProperty()), R);
        // HasKey(A, r, p) wrt {s}: A is empty.
        this.local(CALCULUS, BOT, F.getOWLHasKeyAxiom(A, set(R, P)), S);

}
}
