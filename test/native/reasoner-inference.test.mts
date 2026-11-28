import test from 'node:test';
import assert from 'node:assert/strict';
import {createReasoner, Configuration, EXISTENTIAL_STRATEGY_TYPE, E} from '../../lib/index.mjs';
import type {NodeSet} from '../../lib/reasoner/Node.mjs';

const named = (name: string) => E.namedIndividual('urn:inference:' + name);
const cls = (name: string) => E.owlClass('urn:inference:' + name);
const role = E.objectProperty('urn:inference:r');
const individuals = (nodes: NodeSet<E.OWLNamedIndividual>) => [...nodes.getFlattened()].map(i => i.iri).sort();

test('object classification loads the fresh filler ABox in deterministic and quasi-order classification', () => {
  for (const forceQuasiOrderClassification of [false, true]) {
    const configuration = new Configuration(); configuration.forceQuasiOrderClassification = forceQuasiOrderClassification;
    const a = named('a');
    const reasoner = createReasoner([
      E.subclassOf(E.owlThing(), E.objectOneOf([a])),
      E.subclassOf(E.objectOneOf([a]), E.objectSomeValuesFrom(role, E.owlThing()))
    ], configuration);
    try {
      assert.equal(reasoner.isConsistent(), true);
      assert.equal(reasoner.getEquivalentObjectProperties(role).contains(E.topObjectProperty()), true);
      assert.equal(reasoner.isSubObjectPropertyExpressionOf(E.topObjectProperty(), role), true);
    } finally { reasoner.dispose(); }
  }
});

test('quasi-order models retain permanent nominal facts without turning ordinary ABox types into universal classes', () => {
  for (const forceQuasiOrderClassification of [false, true]) {
    const configuration = new Configuration(); configuration.forceQuasiOrderClassification = forceQuasiOrderClassification;
    const a = named('a'), A = cls('A');
    const singleton = createReasoner([E.subclassOf(E.owlThing(), E.objectOneOf([a])), E.classAssertion(A, a)], configuration);
    try { assert.equal(singleton.getEquivalentClasses(A).contains(E.owlThing()), true); }
    finally { singleton.dispose(); }
    const ordinary = createReasoner([E.classAssertion(A, a)], configuration);
    try { assert.equal(ordinary.getEquivalentClasses(A).contains(E.owlThing()), false); }
    finally { ordinary.dispose(); }
  }
});

test('complex direct instances exclude strict named subclasses and retain equivalent class instances', () => {
  for (const existentialStrategyType of [EXISTENTIAL_STRATEGY_TYPE.CREATION_ORDER, EXISTENTIAL_STRATEGY_TYPE.INDIVIDUAL_REUSE]) {
    const configuration = new Configuration(); configuration.existentialStrategyType = existentialStrategyType;
    const A = cls('A'), B = cls('B'), C = cls('C'), D = cls('D'), F = cls('F'), U = cls('U');
    const [i1, i2, i3, i4] = [named('i1'), named('i2'), named('i3'), named('i4')];
    const specific = E.objectSomeValuesFrom(role, B), broad = E.objectSomeValuesFrom(role, F);
    const axioms = [
      E.equivalentClasses([A, specific]), E.equivalentClasses([C, E.objectSomeValuesFrom(role, D)]),
      E.subclassOf(B, F), E.subclassOf(D, F), E.classAssertion(A, i1), E.classAssertion(C, i2),
      E.objectPropertyAssertion(role, i3, i4), E.classAssertion(F, i4), E.classAssertion(U, i3)
    ];
    const reasoner = createReasoner(axioms, configuration);
    try {
      assert.deepEqual(individuals(reasoner.getInstances(specific, true)), [i1.iri]);
      assert.deepEqual(individuals(reasoner.getInstances(broad, false)), [i1.iri, i2.iri, i3.iri]);
      assert.deepEqual(individuals(reasoner.getInstances(broad, true)), [i3.iri]);
      assert.equal(reasoner.hasType(i1, broad, true), false);
      assert.equal(reasoner.hasType(i3, broad, true), true);
      const subclass = E.subclassOf(U, broad);
      // As in HermiT, change notifications follow mutation of the host ontology.
      axioms.push(subclass);
      reasoner.applyChange(subclass); reasoner.flush();
      assert.deepEqual(individuals(reasoner.getInstances(broad, true)), []);
      axioms.splice(axioms.indexOf(subclass), 1);
      reasoner.applyChange({axiom: subclass, isAdd: false}); reasoner.flush();
      assert.deepEqual(individuals(reasoner.getInstances(broad, true)), [i3.iri]);
      assert.deepEqual(individuals(reasoner.getInstances(A, true)), [i1.iri]);
    } finally { reasoner.dispose(); }
  }
});

test('interrupted complex membership and hierarchy queries clear their additional ontologies', () => {
  const A = cls('cleanup:A'), i = named('cleanup:i'), j = named('cleanup:j');
  const query = E.objectSomeValuesFrom(role, A);
  const reasoner = createReasoner([E.objectPropertyAssertion(role, i, j), E.classAssertion(A, j)]);
  try {
    reasoner.classifyClasses();
    const tableau = reasoner.getTableau(), original = tableau.isSatisfiable;
    for (const prefix of ['isInstanceOf(', 'isConceptSubsumedBy(']) {
      tableau.isSatisfiable = function(options = {}) {
        if (options.reasoningTaskDescription?.startsWith(prefix)) throw new Error('interrupted query');
        return original.call(this, options);
      };
      try {
        assert.throws(() => prefix === 'isInstanceOf(' ? reasoner.hasType(i, query, false) : reasoner.getHierarchyNode(query), /interrupted query/);
        assert.equal(tableau.getAdditionalDLOntology(), null);
      } finally { tableau.isSatisfiable = original; }
      assert.equal(reasoner.hasType(i, query, false), true);
    }
  } finally { reasoner.dispose(); }
});
