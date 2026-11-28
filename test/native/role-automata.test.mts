import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {RoleAutomaton, getDisjointUnion, getMirroredCopy, useStandardAutomataConnector} from '../../lib/structural/RoleAutomaton.mjs';

test('native role automaton accepts epsilon closures and unbounded transitive repetitions', () => {
  const role = E.objectProperty('urn:nfa:r'), other = E.objectProperty('urn:nfa:s');
  const automaton = new RoleAutomaton();
  const start = automaton.addState(true, false), end = automaton.addState(false, true);
  automaton.addTransition(start, role, end); automaton.addTransition(end, null, start);
  assert.equal(automaton.accepts([]), false);
  assert.equal(automaton.accepts([role]), true);
  assert.equal(automaton.accepts(Array.from({length: 257}, () => role)), true);
  assert.equal(automaton.accepts([role, other]), false);
  assert.equal(automaton.addTransition(start, role, end), automaton.transitions()[0]);
  assert.equal(automaton.transitions().length, 2);
});
test('automaton mirror reverses words and inverts labels while retaining epsilon transitions', () => {
  const r = E.objectProperty('urn:nfa:r'), s = E.objectProperty('urn:nfa:s');
  const automaton = new RoleAutomaton(), initial = automaton.addState(true, false), mid = automaton.addState(), terminal = automaton.addState(false, true);
  automaton.addTransition(initial, r, mid); automaton.addTransition(mid, null, mid); automaton.addTransition(mid, s, terminal);
  const mirror = getMirroredCopy(automaton);
  assert.equal(mirror.accepts([E.inversePropertyOf(s), E.inversePropertyOf(r)]), true);
  assert.equal(mirror.accepts([r, s]), false);
  assert.equal(getMirroredCopy(mirror).accepts([r, s]), true);
  assert.equal(mirror.transitions().some(transition => transition.label === null), true);
});
test('automaton clones and disjoint unions keep state identities and endpoints separate', () => {
  const r = E.objectProperty('urn:nfa:r'), s = E.objectProperty('urn:nfa:s');
  const source = new RoleAutomaton(), initial = source.addState(true, false), terminal = source.addState(false, true);
  source.addTransition(initial, r, terminal);
  const clone = source.clone();
  clone.addTransition([...clone.initials()][0]!, s, [...clone.terminals()][0]!);
  assert.equal(source.accepts([s]), false); assert.equal(clone.accepts([s]), true);
  assert.equal(clone.states().has(initial), false);
  const target = new RoleAutomaton(), targetInitial = target.addState(true, false), targetTerminal = target.addState(false, true);
  const copied = getDisjointUnion(target, source);
  assert.equal(copied.size, source.states().size);
  assert.deepEqual([...target.initials()], [targetInitial]); assert.deepEqual([...target.terminals()], [targetTerminal]);
  assert.equal(target.states().has(initial), false);
  assert.throws(() => target.addTransition(targetInitial, r, terminal), /belong/);
});
test('HermiT standard connector adds epsilon entry/exit and preserves the original role transition', () => {
  const r = E.objectProperty('urn:nfa:r'), s = E.objectProperty('urn:nfa:s'), t = E.objectProperty('urn:nfa:t');
  const target = new RoleAutomaton(), start = target.addState(true, false), end = target.addState(false, true);
  const transition = target.addTransition(start, r, end);
  const sub = new RoleAutomaton(), subStart = sub.addState(true, false), subMiddle = sub.addState(), subEnd = sub.addState(false, true);
  sub.addTransition(subStart, s, subMiddle); sub.addTransition(subMiddle, t, subEnd);
  useStandardAutomataConnector(target, sub, transition);
  assert.equal(target.accepts([r]), true); assert.equal(target.accepts([s, t]), true);
  assert.equal(target.accepts([s]), false); assert.equal(target.accepts([t, s]), false);
  assert.equal(sub.states().size, 3); assert.equal(target.initials().size, 1); assert.equal(target.terminals().size, 1);
});
test('epsilon cycles and empty-language automata terminate without inventing words', () => {
  const r = E.objectProperty('urn:nfa:r'), automaton = new RoleAutomaton();
  const start = automaton.addState(true, false), disconnected = automaton.addState(false, true);
  automaton.addTransition(start, null, start); automaton.addTransition(disconnected, null, disconnected);
  assert.equal(automaton.accepts([]), false); assert.equal(automaton.accepts([r]), false);
  automaton.addTransition(start, null, disconnected); assert.equal(automaton.accepts([]), true);
});

import {buildIndividualAutomata, findSimpleProperties} from '../../lib/structural/RoleAutomataBuilder.mjs';
import {Graph, buildPropertyOrdering, findEquivalentProperties} from '../../lib/structural/ObjectPropertyInclusionManager.mjs';
import {ComplexObjectPropertyInclusion} from '../../lib/structural/OWLAxioms.mjs';

test('HermiT individual automata preserve ordinary, left-recursive, right-recursive and transitive branches', () => {
  const r = E.objectProperty('urn:individual:r'), s = E.objectProperty('urn:individual:s'), t = E.objectProperty('urn:individual:t');
  const key = E.structuralKey(r);
  const ordinary = buildIndividualAutomata(new Graph(), [new ComplexObjectPropertyInclusion([s, t], r)], new Map()).automata.get(key)!;
  assert.equal(ordinary.accepts([r]), true); assert.equal(ordinary.accepts([s, t]), true); assert.equal(ordinary.accepts([t, s]), false);
  const left = buildIndividualAutomata(new Graph(), [new ComplexObjectPropertyInclusion([r, s, t], r)], new Map()).automata.get(key)!;
  assert.equal(left.accepts([r, s, t, s, t]), true); assert.equal(left.accepts([s, t, r]), false);
  const right = buildIndividualAutomata(new Graph(), [new ComplexObjectPropertyInclusion([s, t, r], r)], new Map()).automata.get(key)!;
  assert.equal(right.accepts([s, t, s, t, r]), true); assert.equal(right.accepts([r, s, t]), false);
  const graph = new Graph(), transitive = buildIndividualAutomata(graph, [new ComplexObjectPropertyInclusion(r)], new Map());
  assert.equal(transitive.transitiveProperties.has(key), true);
  assert.equal(transitive.automata.get(key)?.accepts(Array.from({length: 257}, () => r)), true);
  assert.equal(transitive.automata.get(E.structuralKey(E.inversePropertyOf(r)))?.accepts([E.inversePropertyOf(r)]), true);
  assert.equal(graph.hasElement(r), true);
});
test('HermiT local construction always includes top-object-property automaton for queries', () => {
  const top = E.objectProperty(E.IRI_TOP_OBJECT_PROPERTY);
  const result = buildIndividualAutomata(new Graph(), [], new Map());
  assert.equal(result.automata.get(E.structuralKey(top))?.accepts([top, top]), true);
  assert.equal(result.automata.get(E.structuralKey(top))?.accepts([]), false);
});
test('HermiT simplicity filtering retains chain members and removes complex superproperties with inverses', () => {
  const r = E.objectProperty('urn:filter:r'), s = E.objectProperty('urn:filter:s'), t = E.objectProperty('urn:filter:t'), u = E.objectProperty('urn:filter:u');
  const inclusions: [E.ObjectPropertyExpression, E.ObjectPropertyExpression][] = [[r, u]];
  const chains = [new ComplexObjectPropertyInclusion([s, t], r)], equiv = findEquivalentProperties(inclusions);
  const graph = buildPropertyOrdering(inclusions, chains, equiv);
  const local = buildIndividualAutomata(graph, chains, equiv), simple = findSimpleProperties(graph, local.automata);
  assert.equal(simple.has(E.structuralKey(s)), true); assert.equal(simple.has(E.structuralKey(t)), true);
  assert.equal(simple.has(E.structuralKey(E.inversePropertyOf(s))), true);
  assert.equal(simple.has(E.structuralKey(r)), false); assert.equal(simple.has(E.structuralKey(u)), false);
  assert.equal(simple.has(E.structuralKey(E.inversePropertyOf(u))), false);
});
test('HermiT symmetric connector accepts a virtual transition with owned endpoints', () => {
  const r = E.objectProperty('urn:virtual:r'), target = new RoleAutomaton();
  const start = target.addState(true, false), end = target.addState(false, true);
  target.addTransition(start, r, end);
  useStandardAutomataConnector(target, getMirroredCopy(target), {start, label: E.inversePropertyOf(r), end});
  assert.equal(target.accepts([r]), true); assert.equal(target.accepts([E.inversePropertyOf(r)]), true);
});

import {buildRoleAutomata} from '../../lib/structural/RoleAutomataBuilder.mjs';
import {ObjectPropertyInclusionManager} from '../../lib/structural/ObjectPropertyInclusionManager.mjs';
import {OWLAxioms} from '../../lib/structural/OWLAxioms.mjs';
function completeAutomata(axioms: OWLAxioms) {
  const manager = new ObjectPropertyInclusionManager(axioms);
  return buildRoleAutomata({simpleInclusions: axioms.simpleObjectPropertyInclusions, complexInclusions: axioms.complexObjectPropertyInclusions,
    dependencyGraph: manager.propertyDependencyGraph, equivalentProperties: manager.equivalentPropertiesMap,
    inverseProperties: manager.inversePropertiesMap, symmetricProperties: manager.symmetricObjectProperties});
}
test('complete HermiT automata compose nested chains and propagate them to superproperties and inverses', () => {
  const [r, s, t, u, v, w] = ['r','s','t','u','v','w'].map(name => E.objectProperty('urn:complete:' + name));
  assert(r && s && t && u && v && w);
  const axioms = new OWLAxioms(); axioms.addPropertyChain([s, t], r); axioms.addPropertyChain([r, u], v); axioms.addObjectPropertyInclusion(v, w);
  const result = completeAutomata(axioms), automaton = result.automata.get(E.structuralKey(w))!;
  assert.equal(automaton.accepts([s, t, u]), true); assert.equal(automaton.accepts([r, u]), true);
  assert.equal(automaton.accepts([w]), true); assert.equal(automaton.accepts([t, s, u]), false);
  assert.equal(result.automata.get(E.structuralKey(E.inversePropertyOf(w)))?.accepts([E.inversePropertyOf(u), E.inversePropertyOf(t), E.inversePropertyOf(s)]), true);
  assert.equal(result.complexProperties.has(E.structuralKey(w)), true); assert.equal(result.complexProperties.has(E.structuralKey(s)), false);
});
test('complete automata retain symmetry, transitivity, equivalence and explicit inverse relations', () => {
  const r = E.objectProperty('urn:complete:r'), s = E.objectProperty('urn:complete:s'), q = E.objectProperty('urn:complete:q');
  const axioms = new OWLAxioms(); axioms.makeTransitive(r); axioms.addObjectPropertyInclusion(r, E.inversePropertyOf(r));
  axioms.addObjectPropertyInclusion(r, s); axioms.addObjectPropertyInclusion(s, r);
  axioms.addObjectPropertyInclusion(r, E.inversePropertyOf(q)); axioms.addObjectPropertyInclusion(q, E.inversePropertyOf(r));
  const result = completeAutomata(axioms);
  assert.equal(result.automata.get(E.structuralKey(r))?.accepts([r, E.inversePropertyOf(r), r]), true);
  assert.equal(result.automata.get(E.structuralKey(s))?.accepts([r, r]), true);
  assert.equal(result.automata.get(E.structuralKey(q))?.accepts([E.inversePropertyOf(r), E.inversePropertyOf(r)]), true);
  assert.equal(result.complexProperties.has(E.structuralKey(s)), true);
});
