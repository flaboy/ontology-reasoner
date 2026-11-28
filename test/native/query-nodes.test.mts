import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {Node, NodeSet, entityKey, OWLNamedIndividualNode} from '../../lib/reasoner/Node.mjs';

test('equivalence nodes compare canonical entities and expose defensive member sets', () => {
  const a = new E.OWLNamedIndividual('urn:nodes:a'), same = new E.OWLNamedIndividual('urn:nodes:a'), b = E.namedIndividual('urn:nodes:b');
  const node = new Node([a, same, b]);
  assert.equal(node.getSize(), 2);
  assert.equal(node.contains(a), true);
  assert.equal(node.getRepresentativeElement(), same);
  assert.deepEqual(node.getEntitiesMinus(a), new Set([b]));
  node.getEntities().clear(); assert.equal(node.getSize(), 2);
  assert.deepEqual([...node], [same, b]);
  assert.equal(OWLNamedIndividualNode, Node);
});

test('node sets preserve explicit equivalence groups and deduplicate by member keys', () => {
  const a = E.namedIndividual('urn:nodes:a'), b = E.namedIndividual('urn:nodes:b');
  const group = new Node([a, b]), groups = new NodeSet(group);
  assert.equal(groups.getNodes().size, 1); assert.equal(groups.getNodeForEntity(a), group);
  groups.addNode(new Node([b, a])); assert.equal(groups.getNodes().size, 1);
  assert.deepEqual(groups.getFlattened(), new Set([b, a]));
  assert.deepEqual(groups.getEntitiesMinus(a), new Set([b]));
  assert.equal(groups.containsEntity(E.namedIndividual('urn:nodes:other')), false);
  groups.getFlattened().clear(); groups.getNodes().clear(); assert.equal(groups.isEmpty(), false);
});

test('bare entity iterables form singleton groups and strings remain single entities', () => {
  assert.equal(new Node('abc').getSize(), 1);
  assert.equal(new NodeSet('abc').getNodes().size, 1);
  const groups = new NodeSet(['a', 'b']); assert.equal(groups.getNodes().size, 2);
  assert.equal(new NodeSet([new Node('a'), new Node('b')]).getNodes().size, 2);
  assert.equal(new Node().getRepresentativeElement(), null);
  assert.equal(new NodeSet(new Node()).isEmpty(), true);
});

test('inverse-property identities stay distinct from their named property in query results', () => {
  const role = E.objectProperty('urn:nodes:r'), inverse = E.inversePropertyOf(role);
  const node = new Node<E.ObjectPropertyExpression>([role, inverse]);
  assert.notEqual(entityKey(role), entityKey(inverse));
  assert.equal(node.getSize(), 2); assert.equal(node.contains(E.inversePropertyOf(role)), true);
});
