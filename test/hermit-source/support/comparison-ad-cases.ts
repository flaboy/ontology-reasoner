// Generated from fixed HermiT AD/beyond construction sources; LGPL-3.0-or-later.
import {ComparisonNamedOntology,ComparisonAdCase} from './comparison-module-builder.ts';
import {A,B,C,D,CLASS_E as E,R,S,F,or,sub,some,thing,nothing,LocalityClass} from './comparison-vocabulary.ts';
import * as Vocabulary from './comparison-vocabulary.ts';
const SharedModuleExtractionComparisonTest={TYPES:['BOTTOM','TOP','STAR'] as const};
// org.semanticweb.owlapi.modularity.comparison.SharedAtomicDecompositionComparisonTest#cases() / bf779a76a59a9cc6eac30cf811ea78fb2c1c5185f6dc61cf56cd5ef706db6a8a
export function sourceAdCases(){
        const list:ComparisonAdCase[] = [];
        const chain:ComparisonNamedOntology = new ComparisonNamedOntology("chain").add("a1", sub(A, B)).add("a2", sub(B, C))
            .add("a3", sub(C, D)).add("a4", sub(E, Vocabulary.cls("F")));
        list.push(new ComparisonAdCase(chain, LocalityClass.BOTTOM, "a1|a2|a3|a4", "a1>a2,a3|a2>a3", ""));
        list.push(new ComparisonAdCase(chain, LocalityClass.TOP, "a1|a2|a3|a4", "a3>a1,a2|a2>a1", ""));
        list.push(new ComparisonAdCase(chain, LocalityClass.STAR, "a1|a2|a3|a4", "", ""));
        const cycle:ComparisonNamedOntology = new ComparisonNamedOntology("cycle").add("b1", sub(A, B)).add("b2", sub(B, A))
            .add("b3", sub(C, A));
        list.push(new ComparisonAdCase(cycle, LocalityClass.BOTTOM, "b1,b2|b3", "b3>b1", ""));
        list.push(new ComparisonAdCase(cycle, LocalityClass.TOP, "b1,b2,b3", "", ""));
        list.push(new ComparisonAdCase(cycle, LocalityClass.STAR, "b1,b2|b3", "b3>b1", ""));
        const taut:ComparisonNamedOntology = new ComparisonNamedOntology("tautologies").add("t1", sub(A, thing()))
            .add("t2", sub(nothing(), B)).add("t3", sub(A, B));
        for (const type of SharedModuleExtractionComparisonTest.TYPES) {
            list.push(new ComparisonAdCase(taut, type, "t3", "", "t1,t2"));
        }
        const global:ComparisonNamedOntology = new ComparisonNamedOntology("global").add("g1", sub(thing(), A))
            .add("g2", sub(B, C));
        list.push(new ComparisonAdCase(global, LocalityClass.BOTTOM, "g1|g2", "g2>g1", ""));
        list.push(new ComparisonAdCase(global, LocalityClass.TOP, "g1|g2", "", ""));
        list.push(new ComparisonAdCase(global, LocalityClass.STAR, "g1|g2", "", ""));
        return list;

}
// org.semanticweb.owlapi.modularity.comparison.BeyondCalculusComparisonTest#tautologyOntology() / 0898ab66606b37a907d8037615435f853c4ca734562e582e570fc1200021d60b
export function sourceTautologyOntology(){
        return new ComparisonNamedOntology("tautology-ontology").add("t1", sub(A, A)).add("t2", sub(A, B))
            .add("t3", sub(B, or(B, C))).add("t4", sub(C, D))
            .add("t5", F.getOWLSubObjectPropertyOfAxiom(R, R))
            .add("t6", F.getOWLSubObjectPropertyOfAxiom(S, S)).add("t7", sub(A, some(S, E)));

}
// org.semanticweb.owlapi.modularity.comparison.BeyondCalculusComparisonTest#modulesBeyondTheCalculus() / b4a08305c80959511d014411adbb40d417d5ecadf5a8bbaebde969f3fbabb774
export const sourceBeyondModuleSpecs=[{"type":"BOTTOM","calculus":["t1","t2","t3","t4","t6","t7"],"minimum":["t2","t7"]},{"type":"TOP","calculus":["t1"],"minimum":[]},{"type":"STAR","calculus":["t1"],"minimum":[]}] as const;
