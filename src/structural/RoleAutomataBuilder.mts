import * as E from '../owl/OWLExpressions.mjs';
import type {ObjectPropertyExpression} from '../owl/OWLExpressions.mjs';
import type {ComplexObjectPropertyInclusion} from './OWLAxioms.mjs';
import type {Graph, InversePropertiesMap} from './ObjectPropertyInclusionManager.mjs';
import {RoleAutomaton, getMirroredCopy, singleInitial, singleTerminal, useStandardAutomataConnector} from './RoleAutomaton.mjs';
import type {AutomatonState} from './RoleAutomaton.mjs';

export interface IndividualAutomata {
  readonly automata: ReadonlyMap<string, RoleAutomaton>;
  readonly transitiveProperties: ReadonlySet<string>;
}
const keyOf = (property: ObjectPropertyExpression): string => E.structuralKey(property);
const inverseKey = (property: ObjectPropertyExpression): string => keyOf(E.inversePropertyOf(property));

/** HermiT buildIndividualAutomata, pinned source 658–754. */
export function buildIndividualAutomata(
  dependencyGraph: Graph,
  inclusions: readonly ComplexObjectPropertyInclusion[],
  equivalentProperties: ReadonlyMap<string, ReadonlySet<string>>
): IndividualAutomata {
  const automata = new Map<string, RoleAutomaton>(), transitiveProperties = new Set<string>();
  for (const inclusion of inclusions) {
    const subs = inclusion.subObjectProperties, sup = inclusion.superObjectProperty, key = keyOf(sup);
    if (subs.length === 0) throw new RangeError('An object property chain must not be empty');
    let automaton = automata.get(key);
    if (automaton === undefined) {
      automaton = new RoleAutomaton();
      automaton.addTransition(automaton.addState(true, false), sup, automaton.addState(false, true));
      automata.set(key, automaton);
    }
    const initial = singleInitial(automaton), terminal = singleTerminal(automaton);
    const label = (property: ObjectPropertyExpression): ObjectPropertyExpression => equivalentProperties.get(key)?.has(keyOf(property)) ? sup : property;
    const append = (from: AutomatonState, property: ObjectPropertyExpression): AutomatonState => {
      const to = automaton.addState(); automaton.addTransition(from, label(property), to); return to;
    };
    if (subs.length === 2 && E.exprEquals(subs[0], sup) && E.exprEquals(subs[1], sup)) {
      automaton.addTransition(terminal, null, initial); transitiveProperties.add(key);
    } else if (E.exprEquals(subs[0], sup)) {
      let from = terminal;
      for (let i = 1; i < subs.length - 1; i++) from = append(from, subs[i]!);
      automaton.addTransition(from, label(subs[subs.length - 1]!), terminal);
    } else if (E.exprEquals(subs[subs.length - 1], sup)) {
      let from = initial;
      for (let i = 0; i < subs.length - 2; i++) from = append(from, subs[i]!);
      automaton.addTransition(from, label(subs[subs.length - 2]!), initial);
    } else {
      let from = initial;
      for (let i = 0; i < subs.length - 1; i++) from = append(from, subs[i]!);
      automaton.addTransition(from, label(subs[subs.length - 1]!), terminal);
    }
  }
  for (const inclusion of inclusions) {
    const sup = inclusion.superObjectProperty, subs = inclusion.subObjectProperties, key = keyOf(sup), inverse = E.inversePropertyOf(sup);
    if (subs.length === 2 && E.exprEquals(subs[0], sup) && E.exprEquals(subs[1], sup)
      && !dependencyGraph.hasElement(sup) && !automata.has(keyOf(inverse))) {
      dependencyGraph.addEdge(sup, sup);
      const automaton = automata.get(key);
      if (automaton === undefined) throw new TypeError('Transitive property automaton is missing');
      automata.set(keyOf(inverse), getMirroredCopy(automaton));
    }
  }
  // The source constructs top even without explicit top axioms, for later queries.
  const top = E.objectProperty(E.IRI_TOP_OBJECT_PROPERTY);
  if (!automata.has(keyOf(top))) {
    const automaton = new RoleAutomaton(), initial = automaton.addState(true, false), terminal = automaton.addState(false, true);
    automaton.addTransition(initial, top, terminal); automaton.addTransition(terminal, null, initial);
    automata.set(keyOf(top), automaton);
  }
  return {automata, transitiveProperties};
}

/** HermiT findSimpleProperties: close inverse dependencies, then inspect predecessors. */
export function findSimpleProperties(dependencyGraph: Graph, individualAutomata: ReadonlyMap<string, RoleAutomaton>): Set<string> {
  const withInverses = dependencyGraph.clone();
  for (const property of dependencyGraph.getElements()) for (const successor of dependencyGraph.getSuccessorElements(property)) {
    withInverses.addEdge(E.inversePropertyOf(property), E.inversePropertyOf(successor));
  }
  const inverted = withInverses.getInverse(); inverted.transitivelyClose();
  const simple = new Set<string>();
  const hasAutomaton = (property: ObjectPropertyExpression): boolean => individualAutomata.has(keyOf(property)) || individualAutomata.has(inverseKey(property));
  for (const property of inverted.getElements()) {
    const hasComplexSubproperty = inverted.getSuccessorElements(property).some(hasAutomaton);
    if (!hasComplexSubproperty && !hasAutomaton(property)) simple.add(keyOf(property));
  }
  return simple;
}

export interface RoleAutomataContext {
  readonly simpleInclusions: readonly (readonly [ObjectPropertyExpression, ObjectPropertyExpression])[];
  readonly complexInclusions: readonly ComplexObjectPropertyInclusion[];
  readonly dependencyGraph: Graph;
  readonly equivalentProperties: ReadonlyMap<string, ReadonlySet<string>>;
  readonly inverseProperties: InversePropertiesMap;
  readonly symmetricProperties: ReadonlySet<string>;
}
export interface CompleteAutomata {
  readonly automata: ReadonlyMap<string, RoleAutomaton>;
  readonly complexProperties: ReadonlySet<string>;
  readonly propertiesByKey: ReadonlyMap<string, ObjectPropertyExpression>;
}
/** Source createAutomata/connectAllAutomata and complete-property construction. */
export function buildRoleAutomata(context: RoleAutomataContext): CompleteAutomata { return new CompleteAutomataBuilder(context).build(); }
class CompleteAutomataBuilder {
  private readonly context: RoleAutomataContext;
  private readonly properties = new Map<string, ObjectPropertyExpression>();
  private readonly complete = new Map<string, RoleAutomaton>();
  private readonly individual: ReadonlyMap<string, RoleAutomaton>;
  private readonly transitive: ReadonlySet<string>;
  private readonly dependencies: Graph;
  private readonly inverseDependencies: Graph;
  private readonly complex = new Set<string>();

  constructor(context: RoleAutomataContext) {
    this.context = context;
    const note = (property: ObjectPropertyExpression): void => {
      this.properties.set(keyOf(property), property);
      const inverse = E.inversePropertyOf(property); this.properties.set(keyOf(inverse), inverse);
    };
    for (const property of context.dependencyGraph.getElements()) note(property);
    for (const [sub, sup] of context.simpleInclusions) { note(sub); note(sup); }
    for (const inclusion of context.complexInclusions) { note(inclusion.superObjectProperty); for (const sub of inclusion.subObjectProperties) note(sub); }
    for (const property of context.inverseProperties.exprOf.values()) note(property);
    note(E.objectProperty(E.IRI_TOP_OBJECT_PROPERTY));
    const complexDependencies = context.dependencyGraph.clone();
    const local = buildIndividualAutomata(complexDependencies, context.complexInclusions, context.equivalentProperties);
    this.individual = local.automata; this.transitive = local.transitiveProperties;
    const simple = findSimpleProperties(complexDependencies, local.automata);
    const simpleExpressions = [...this.properties.values()].filter(property => simple.has(keyOf(property)));
    this.dependencies = context.dependencyGraph.clone(); this.dependencies.removeElements(simpleExpressions);
    complexDependencies.removeElements(simpleExpressions);
    for (const property of complexDependencies.getElements()) this.complex.add(keyOf(property));
    for (const [sub, sup] of context.simpleInclusions) {
      const automaton = this.individual.get(keyOf(sup));
      if (this.complex.has(keyOf(sub)) && automaton !== undefined) automaton.addTransition(singleInitial(automaton), sub, singleTerminal(automaton));
    }
    for (const key of [...this.complex]) this.complex.add(inverseKey(this.property(key)));
    this.inverseDependencies = this.dependencies.getInverse();
  }
  build(): CompleteAutomata {
    const closed = this.dependencies.clone(); closed.transitivelyClose();
    for (const property of closed.getElements()) if (closed.getSuccessors(property).size === 0) this.buildComplete(property);
    for (const [key, automaton] of this.individual) if (!this.complete.has(key)) {
      const inverse = E.inversePropertyOf(this.property(key)), inverseID = keyOf(inverse);
      if ((this.complete.has(inverseID) && this.inverseDependencies.hasElement(inverse)) || this.individual.has(inverseID)) {
        this.increaseWithInverse(automaton, requiredAutomaton(this.complete.get(inverseID) ?? this.individual.get(inverseID)));
      }
      this.complete.set(key, automaton);
    }
    // Retain the source's inverse-closure passes before explicit inverse merging.
    for (let pass = 0; pass < 2; pass++) {
      const extra = new Map<string, RoleAutomaton>();
      for (const [key, automaton] of this.complete) {
        const inverseID = inverseKey(this.property(key));
        if (!this.complete.has(inverseID)) extra.set(inverseID, getMirroredCopy(automaton));
      }
      for (const [key, automaton] of extra) this.complete.set(key, automaton);
    }
    const inverseExtras = new Map<string, RoleAutomaton>();
    for (const [key, automaton] of this.complete) for (const inverseID of this.context.inverseProperties.get(key) ?? []) {
      const inverse = this.complete.get(inverseID);
      if (inverse !== undefined) { this.increaseWithInverse(automaton, inverse); inverseExtras.set(key, automaton); }
      else inverseExtras.set(inverseID, getMirroredCopy(automaton));
    }
    for (const [key, automaton] of inverseExtras) this.complete.set(key, automaton);
    const equivalentExtras = new Map<string, RoleAutomaton>();
    for (const [key, automaton] of this.complete) for (const equivalentID of this.context.equivalentProperties.get(key) ?? []) {
      if (equivalentID !== key && !this.complete.has(equivalentID)) {
        equivalentExtras.set(equivalentID, automaton.clone()); this.complex.add(equivalentID);
      }
      const inverseID = inverseKey(this.property(equivalentID));
      if (inverseID !== key && !this.complete.has(inverseID)) {
        equivalentExtras.set(inverseID, getMirroredCopy(automaton.clone())); this.complex.add(inverseID);
      }
    }
    for (const [key, automaton] of equivalentExtras) this.complete.set(key, automaton);
    return {automata: this.complete, complexProperties: this.complex, propertiesByKey: this.properties};
  }
  private property(key: string): ObjectPropertyExpression {
    const property = this.properties.get(key);
    if (property === undefined) throw new TypeError('Role automaton property registry is incomplete');
    return property;
  }
  private increaseWithInverse(target: RoleAutomaton, inverse: RoleAutomaton): void {
    useStandardAutomataConnector(target, getMirroredCopy(inverse), directTransition(target));
  }
  private increaseDefined(property: ObjectPropertyExpression, target: RoleAutomaton): void {
    const key = keyOf(property), inverses = this.context.inverseProperties.get(key);
    if (inverses !== undefined) {
      for (const inverseID of inverses) {
        const automaton = this.individual.get(inverseID);
        if (automaton !== undefined && inverseID !== key) this.increaseWithInverse(target, automaton);
      }
    } else {
      const inverse = this.individual.get(inverseKey(property));
      if (inverse !== undefined) this.increaseWithInverse(target, inverse);
    }
  }
  private finalize(property: ObjectPropertyExpression, automaton: RoleAutomaton): void {
    if (this.transitive.has(inverseKey(property))) automaton.addTransition(singleTerminal(automaton), null, singleInitial(automaton));
    if (this.context.symmetricProperties.has(keyOf(property))) {
      const transition = {start: singleInitial(automaton), label: E.inversePropertyOf(property), end: singleTerminal(automaton)};
      useStandardAutomataConnector(automaton, getMirroredCopy(automaton), transition);
    }
    // HermiT minimizeAndNormalizeAutomaton currently returns the input unchanged.
    this.complete.set(keyOf(property), automaton); this.complete.set(inverseKey(property), getMirroredCopy(automaton));
  }
  private finishInverse(property: ObjectPropertyExpression, target: RoleAutomaton): RoleAutomaton {
    const inverse = E.inversePropertyOf(property);
    if (E.isAnonymousProperty(inverse) && this.individual.has(keyOf(inverse))) {
      this.increaseWithInverse(target, getMirroredCopy(this.buildComplete(inverse)));
    } else this.increaseDefined(property, target);
    if (!this.complete.has(keyOf(property))) this.finalize(property, target);
    return requiredAutomaton(this.complete.get(keyOf(property)));
  }
  private buildComplete(property: ObjectPropertyExpression): RoleAutomaton {
    const key = keyOf(property), inverseID = inverseKey(property), cached = this.complete.get(key);
    if (cached !== undefined) return cached;
    const inverseCached = this.complete.get(inverseID);
    if (inverseCached !== undefined && !this.individual.has(key)) {
      const mirror = getMirroredCopy(inverseCached); this.complete.set(key, mirror); return mirror;
    }
    const children = this.inverseDependencies.getSuccessorElements(property);
    const inverseChildren = this.inverseDependencies.getSuccessorElements(E.inversePropertyOf(property));
    if (children.length === 0 && inverseChildren.length === 0) {
      let automaton = this.individual.get(key);
      if (automaton === undefined) {
        const inverses = this.context.inverseProperties.get(key);
        if (inverses !== undefined) {
          for (const inverse of inverses) if (this.individual.has(inverse) && inverse !== key) {
            automaton = getMirroredCopy(this.buildComplete(this.property(inverse))); this.complete.set(key, automaton); break;
          }
        } else if (this.individual.has(inverseID)) {
          automaton = getMirroredCopy(this.buildComplete(E.inversePropertyOf(property)));
          if (!this.complete.has(key)) this.complete.set(key, automaton);
          else automaton = this.complete.get(key);
        }
        if (automaton === undefined) { automaton = basicAutomaton(property); this.finalize(property, automaton); }
      } else {
        if (E.isAnonymousProperty(E.inversePropertyOf(property)) && this.individual.has(inverseID)) automaton = this.finishInverse(property, automaton);
        else { this.increaseDefined(property, automaton); this.finalize(property, automaton); }
      }
      return automaton;
    }
    let automaton = this.individual.get(key);
    if (automaton === undefined) {
      automaton = basicAutomaton(property);
      const transition = directTransition(automaton);
      for (const child of children) {
        useStandardAutomataConnector(automaton, this.buildComplete(child), transition);
        automaton.addTransition(singleInitial(automaton), child, singleTerminal(automaton));
      }
      automaton = this.finishInverse(property, automaton);
    } else {
      for (const child of children) {
        let matched = false;
        for (const transition of automaton.transitions()) if (transition.label !== null && E.exprEquals(transition.label, child)) {
          const smaller = this.buildComplete(child);
          if (smaller.transitions().length !== 1) useStandardAutomataConnector(automaton, smaller, transition);
          matched = true;
        }
        if (!matched) useStandardAutomataConnector(automaton, this.buildComplete(child), directTransition(automaton));
      }
    }
    return this.finishInverse(property, automaton);
  }
}
function requiredAutomaton(automaton: RoleAutomaton | undefined): RoleAutomaton {
  if (automaton === undefined) throw new TypeError('Role automaton is missing');
  return automaton;
}
function basicAutomaton(property: ObjectPropertyExpression): RoleAutomaton {
  const automaton = new RoleAutomaton();
  automaton.addTransition(automaton.addState(true, false), property, automaton.addState(false, true));
  return automaton;
}
function directTransition(automaton: RoleAutomaton) {
  const transition = automaton.deltaFrom(singleInitial(automaton), singleTerminal(automaton))[0];
  if (transition === undefined) throw new TypeError('Role automaton direct transition is missing');
  return transition;
}
