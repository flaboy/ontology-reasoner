// Generated from the fixed HermiT ModuleCases.all source; LGPL-3.0-or-later.
import {ComparisonModuleBuilder,ComparisonNamedOntology} from './comparison-module-builder.ts';
import {F,A,B,C,D,CLASS_E as E,G,H,I,J,K,P,R,S,T,thing,nothing,sub,some,and,or,equivalent,disjoint,sig,Collections} from './comparison-vocabulary.ts';
import * as Vocabulary from './comparison-vocabulary.ts';
export class SourceModuleCases extends ComparisonModuleBuilder {
// org.semanticweb.owlapi.modularity.comparison.ModuleCases#all() / 01241d7f2b93dcdac483fbf7026d5cc35b773f57cf57dd5a194144585818f549
static all(){
        const t:SourceModuleCases = new SourceModuleCases();
        // M1: a subclass chain and an unrelated axiom.
        const chain:ComparisonNamedOntology = new ComparisonNamedOntology("chain").add("a1", sub(A, B)).add("a2", sub(B, C))
            .add("a3", sub(C, D)).add("a4", sub(E, F.getOWLClass(Vocabulary.iri("F"))));
        t.expect(chain, sig(), "", "", "");
        t.expect(chain, sig(A), "a1,a2,a3", "", "");
        t.expect(chain, sig(D), "", "a1,a2,a3", "");
        t.expect(chain, sig(A, D), "a1,a2,a3", "a1,a2,a3", "a1,a2,a3");
        t.expect(chain, sig(B, C), "a2,a3", "a1,a2", "a2");
        t.expect(chain, sig(E), "a4", "", "");
        // M2: axioms that are non-local for the empty signature ("global" axioms).
        const global:ComparisonNamedOntology = new ComparisonNamedOntology("global").add("b1", sub(thing(), A))
            .add("b2", sub(A, B)).add("b3", sub(C, nothing())).add("b4", sub(D, C));
        t.expect(global, sig(), "b1,b2", "b3,b4", "");
        t.expect(global, sig(G), "b1,b2", "b3,b4", "");
        t.expect(global, sig(B), "b1,b2", "b1,b2,b3,b4", "b1,b2");
        // M3: roles, existential restrictions, role hierarchy and domain.
        const roles:ComparisonNamedOntology = new ComparisonNamedOntology("roles").add("g1", sub(A, some(R, B)))
            .add("g2", sub(some(R, C), D)).add("g3", F.getOWLSubObjectPropertyOfAxiom(R, S))
            .add("g4", F.getOWLObjectPropertyDomainAxiom(S, E))
            .add("g5", F.getOWLTransitiveObjectPropertyAxiom(T));
        t.expect(roles, sig(A), "g1,g3,g4", "", "");
        t.expect(roles, sig(C, D), "", "g1,g2", "");
        t.expect(roles, sig(A, R, B, C, D), "g1,g2,g3,g4", "g1,g2", "g1,g2");
        // M4: assertions, a nominal and individual equality.
        const abox:ComparisonNamedOntology = new ComparisonNamedOntology("abox").add("d1", F.getOWLClassAssertionAxiom(A, I))
            .add("d2", F.getOWLObjectPropertyAssertionAxiom(R, I, J))
            .add("d3", sub(B, F.getOWLObjectOneOf(I)))
            .add("d4", F.getOWLSameIndividualAxiom(I, K));
        t.expect(abox, sig(), "d1,d2,d4", "d3,d4", "d4");
        t.expect(abox, sig(B), "d1,d2,d3,d4", "d3,d4", "d3,d4");
        // M5: equivalence and disjointness.
        const bool:ComparisonNamedOntology = new ComparisonNamedOntology("boolean").add("e1", equivalent(A, and(B, C)))
            .add("e2", disjoint(B, D)).add("e3", sub(D, E));
        t.expect(bool, sig(A), "e1", "e1,e2", "e1");
        t.expect(bool, sig(D), "e3", "e1,e2", "");
        // M6: a data property with a proper range (non-local under TOP).
        const data:ComparisonNamedOntology = new ComparisonNamedOntology("data")
            .add("z1", sub(A, F.getOWLDataSomeValuesFrom(P, F.getStringOWLDatatype())))
            .add("z2", F.getOWLDataPropertyRangeAxiom(P, F.getIntegerOWLDatatype()))
            .add("z3", F.getOWLFunctionalDataPropertyAxiom(P));
        t.expect(data, sig(), "", "z1,z2,z3", "");
        t.expect(data, sig(A), "z1,z2,z3", "z1,z2,z3", "z1,z2,z3");
        // M7: unions, so that De Morgan and the n-ary handling are exercised.
        const union:ComparisonNamedOntology = new ComparisonNamedOntology("union").add("u1", sub(or(A, B), C))
            .add("u2", sub(C, or(D, H))).add("u3", disjoint(D, H));
        // Under TOP, Disjoint(D, H) is global: absent D and H are both Thing.
        t.expect(union, sig(), "", "u1,u2,u3", "");
        t.expect(union, sig(A), "u1,u2,u3", "u1,u2,u3", "u1,u2,u3");
        t.expect(union, sig(D), "", "u1,u2,u3", "");
        return Collections.unmodifiableList(t.cases);

}
}
