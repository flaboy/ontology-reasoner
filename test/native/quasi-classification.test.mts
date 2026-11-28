import test from 'node:test';
import assert from 'node:assert/strict';
import {QuasiOrderClassification} from '../../lib/hierarchy/QuasiOrderClassification.mjs';
import type {QuasiOrderClassificationTableau, QuasiClassificationBinaryEntry} from '../../lib/hierarchy/QuasiOrderClassification.mjs';
import {QuasiOrderClassificationForRoles} from '../../lib/hierarchy/QuasiOrderClassificationForRoles.mjs';
import type {ClassificationNode} from '../../lib/hierarchy/DeterministicClassification.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {ExtensionTable} from '../../lib/tableau/ExtensionTable.mjs';
import type {BinaryTuple} from '../../lib/tableau/ExtensionTable.mjs';
import type {DependencySet} from '../../lib/tableau/DependencySet.mjs';
import {PERMANENT, getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {X, Y} from '../../lib/model/Term.mjs';

function node(branch = false, active = true, blocked = false): ClassificationNode {
  const result:ClassificationNode = new Node(1,NODE_TYPE.TREE_NODE);
  result.pruned=!active;
  if(blocked)result.setBlocked(Node.SIGNATURE_CACHE_BLOCKER,true);
  if(branch){result.mergedInto=new Node(2,NODE_TYPE.NAMED_NODE);result.mergedIntoDependencySet=getDependencySet([0]);}
  return result;
}
function tableau(entries:QuasiClassificationBinaryEntry[], ontology = new DLOntology({})):QuasiOrderClassificationTableau {
  return {isDeterministic:() => false,isSatisfiable:() => {throw new Error('This graph operation must not run a tableau');},getPermanentDLOntology:() => ontology,
    getExtensionManager:() => ({getExtensionTable:() => ({getAllEntries:() => entries,retrieve:(_predicate,bindings) => entries.filter(entry => entry.tuple[1] === bindings[0])}),containsConceptAssertion:(concept,root) => entries.some(entry => entry.tuple[0] === concept && entry.tuple[1] === root)})};
}
function entry(predicate:P.Predicate,root:Node,dependencySet:DependencySet=PERMANENT):QuasiClassificationBinaryEntry {
  const table=new ExtensionTable<BinaryTuple>(null,2);table.addTuple([predicate,root],dependencySet);
  const result=table.getEntry([predicate,root]);assert(result);return result;
}
const a=P.internAtomicConcept('urn:quasi:a'), b=P.internAtomicConcept('urn:quasi:b');
const elements=new Set([P.THING,P.NOTHING,a,b]);
test('quasi classification harvests only permanent facts under a permanent canonical merge', () => {
  const root=node(), branch=node(true), entries:QuasiClassificationBinaryEntry[]=[entry(a,root),entry(b,root,getDependencySet([0]))];
  const classification=new QuasiOrderClassification(tableau(entries),null,P.THING,P.NOTHING,elements);
  classification.readKnownSubsumersFromRootNode(a,root);
  assert.equal(classification.getAllKnownSubsumers(a).has(a),true); assert.equal(classification.getAllKnownSubsumers(a).has(b),false);
  classification.readKnownSubsumersFromRootNode(b,branch); assert.deepEqual(classification.getAllKnownSubsumers(b),new Set([b]));
});
test('quasi possible subsumers are seeded and pruned using active unblocked model labels', () => {
  const root=node(), inactive=node(), blocked=node(false,true,true);
  const entries:QuasiClassificationBinaryEntry[]=[entry(a,root),entry(b,root),entry(P.THING,inactive),entry(P.NOTHING,blocked)];
  inactive.pruned=true;
  const classification=new QuasiOrderClassification(tableau(entries),null,P.THING,P.NOTHING,elements);
  classification.updatePossibleSubsumers(); assert.equal(classification.possibleSubsumptions.getSuccessors(a).has(b),true);
  assert.equal(classification.possibleSubsumptions.getSuccessors(P.THING).size,0); assert.equal(classification.possibleSubsumptions.getSuccessors(P.NOTHING).size,0);
  entries.splice(1,1); classification.prunePossibleSubsumers(); assert.equal(classification.possibleSubsumptions.getSuccessors(a).has(b),false);
});
test('quasi told concept inclusions and reduced hierarchies retain concrete atomic concepts', () => {
  const clause=createDLClause([createAtom(b,X)],[createAtom(a,X)]), classification=new QuasiOrderClassification(tableau([],new DLOntology({dlClauses:[clause]})),null,P.THING,P.NOTHING,elements);
  classification.initialiseKnownSubsumptionsUsingToldSubsumers(); assert.equal(classification.getAllKnownSubsumers(a).has(b),true);
  const hierarchy=classification.buildTransitivelyReducedHierarchy(classification.knownSubsumptions,elements), nodeA=hierarchy.getNodeForElement(a), nodeB=hierarchy.getNodeForElement(b); assert(nodeA && nodeB);
  assert.equal(nodeA.parentNodes.has(nodeB),true);
});
function roles(clauses:ReturnType<typeof createDLClause>[] = []) {
  const r=P.internAtomicRole('urn:quasi:r'), s=P.internAtomicRole('urn:quasi:s');
  const ri=P.internAtomicConcept('urn:quasi:ri'), si=P.internAtomicConcept('urn:quasi:si');
  const conceptsForRoles:ReadonlyMap<P.Role,P.AtomicConcept>=new Map([[r,a],[s,b],[r.getInverse(),ri],[s.getInverse(),si]]);
  const rolesForConcepts:ReadonlyMap<P.AtomicConcept,P.Role>=new Map([[a,r],[b,s],[ri,r.getInverse()],[si,s.getInverse()]]);
  const classification=new QuasiOrderClassificationForRoles(tableau([],new DLOntology({dlClauses:clauses})),null,P.THING,P.NOTHING,new Set([...elements,ri,si]),true,conceptsForRoles,rolesForConcepts);
  return {classification,r,s,ri,si};
}
test('role classification mirrors known and possible subsumptions onto inverse proxies', () => {
  const {classification,ri,si}=roles(); classification.addKnownSubsumption(a,b); classification.addPossibleSubsumption(a,b);
  assert.equal(classification.knownSubsumptions.getSuccessors(ri).has(si),true); assert.equal(classification.possibleSubsumptions.getSuccessors(ri).has(si),true);
  classification.addKnownSubsumption(P.THING,P.THING); assert.equal(classification.knownSubsumptions.getSuccessors(P.THING).has(P.THING),true);
});
test('role classification distinguishes aligned and inverse-directed told role clauses', () => {
  const {r,s}=roles();
  const aligned=roles([createDLClause([createAtom(s,X,Y)],[createAtom(r,X,Y)])]); aligned.classification.initialiseKnownSubsumptionsUsingToldSubsumers();
  assert.equal(aligned.classification.knownSubsumptions.getSuccessors(a).has(b),true);
  const reversed=roles([createDLClause([createAtom(s,X,Y)],[createAtom(r,Y,X)])]); reversed.classification.initialiseKnownSubsumptionsUsingToldSubsumers();
  assert.equal(reversed.classification.knownSubsumptions.getSuccessors(reversed.ri).has(b),true);
  assert.equal(reversed.classification.knownSubsumptions.getSuccessors(a).has(reversed.si),true);
});
