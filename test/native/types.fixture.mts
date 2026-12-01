import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import {Graph} from '../../lib/graph/Graph.mjs';
import {SetFactory} from '../../lib/blocking/SetFactory.mjs';
import {DependencySetFactory} from '../../lib/tableau/DependencySetFactory.mjs';
const graph=new Graph<number>();
graph.addEdge(1,2);
// @ts-expect-error negative type oracle: graph elements are numbers
 graph.addEdge('invalid',2);
// @ts-expect-error negative type oracle: read-only successors need explicit mutableSuccessors
 graph.getSuccessors(1).add(3);
const labels=new SetFactory<string>();
// @ts-expect-error negative type oracle: label elements must match the factory generic
 labels.getSet([1]);
const dependencies=new DependencySetFactory();
// @ts-expect-error negative type oracle: branching levels are numbers
 dependencies.addBranchingPoint(dependencies.emptySet(),'invalid');

import {createVariable, createIndividual, createConstant} from '../../lib/model/Term.mjs';
import {internAtomicConcept, internAtLeastConcept, internAtomicRole} from '../../lib/model/DLPredicate.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
// @ts-expect-error negative type oracle: variables require string names
createVariable(123);
// @ts-expect-error negative type oracle: literal input must be a supported primitive
createConstant({lexicalValue: '1'}, null);
// @ts-expect-error negative type oracle: existential role must be a role rather than a class
internAtLeastConcept(1, internAtomicConcept('urn:bad-role'), internAtomicConcept('urn:C'));
// @ts-expect-error negative type oracle: atom arguments must be model terms
createAtom(internAtomicConcept('urn:C'), 'urn:a');
// @ts-expect-error negative type oracle: ontology concepts cannot contain individuals
new DLOntology({atomicConcepts: new Set([createIndividual('urn:a')])});
const typedRole = internAtomicRole('urn:r');
// @ts-expect-error negative type oracle: predicate discriminants are read-only
 typedRole.kind = 'AtomicConcept';

import type {ModelTerm} from '../../lib/model/Term.mjs';
import type {Predicate} from '../../lib/model/DLPredicate.mjs';
function termIdentity(term: ModelTerm): string {
  switch (term.kind) {
    case 'Variable': return term.name;
    case 'Individual': return term.iri;
    case 'Constant': return term.lexicalValue;
    default: return term satisfies never;
  }
}
function positiveConceptIRI(predicate: Predicate): string | null {
  return predicate.kind === 'AtomicConcept' ? predicate.iri : null;
}
void termIdentity(createIndividual('urn:typed-individual'));
void positiveConceptIRI(internAtomicConcept('urn:typed-concept'));
const modelAtom = createAtom(internAtomicConcept('urn:C'), createIndividual('urn:a'));
// @ts-expect-error negative type oracle: interned atom argument arrays cannot be mutated
modelAtom.arguments.push(createIndividual('urn:b'));

import * as OWL from '@flaboy/ontology-reasoner/src/owl/OWLExpressions';
import {RDFGraph as PublicRDFGraph,mapRDFToOWL as typedRDFMapping,readRDFXML as typedRDFReader,SWRLVariable as PublicSWRLVariable} from '@flaboy/ontology-reasoner';
import type {SWRLAtom as PublicSWRLAtom} from '@flaboy/ontology-reasoner';
const typedRuleVariable=new PublicSWRLVariable('urn:typed:variable');
// @ts-expect-error negative type oracle: a SWRL data argument cannot be a named individual
const invalidRDFRuleAtom:PublicSWRLAtom={type:'DataPropertyAtom',property:OWL.dataProperty('urn:typed:data'),arg1:typedRuleVariable,arg2:OWL.namedIndividual('urn:typed:individual')};
void invalidRDFRuleAtom;
// @ts-expect-error negative type oracle: RDF mapping consumes an RDFGraph, not source text
typedRDFMapping('<rdf:RDF/>');
// @ts-expect-error negative type oracle: RDF graph subjects cannot be literals
new PublicRDFGraph().add({termType:'Literal',value:'subject',datatype:OWL.XSD_NS+'string',language:''},{termType:'NamedNode',value:'urn:typed:p'},{termType:'NamedNode',value:'urn:typed:o'});
// @ts-expect-error negative type oracle: XML reader options require a number for nesting limits
typedRDFReader('<rdf:RDF/>',{maximumDepth:'512'});
const owlClass = OWL.owlClass('urn:class'), objectRole = OWL.objectProperty('urn:object-role');
const dataRole = OWL.dataProperty('urn:data-role');
// @ts-expect-error negative type oracle: object restrictions require object properties
OWL.objectSomeValuesFrom(dataRole, owlClass);
// @ts-expect-error negative type oracle: data restrictions require data ranges
OWL.dataSomeValuesFrom(dataRole, owlClass);
// @ts-expect-error negative type oracle: object property values require individuals
OWL.objectHasValue(objectRole, OWL.literal('bad'));
// @ts-expect-error negative type oracle: data property assertions require literals
OWL.dataPropertyAssertion(dataRole, OWL.namedIndividual('urn:a'), owlClass);
// @ts-expect-error negative type oracle: subclass axioms require class expressions
OWL.subclassOf(OWL.datatype(OWL.XSD_NS + 'integer'), owlClass);
// @ts-expect-error negative type oracle: cardinality discriminants cannot be changed
OWL.objectMinCardinality(1, objectRole).type = S.DataMinCardinality;

const unknownExternalExpression: unknown = {type: S.OWLClass};
if (OWL.isNamedClass(unknownExternalExpression)) {
  // @ts-expect-error negative type oracle: a parser tag alone does not validate unknown model fields
  void unknownExternalExpression.iri;
}
const knownExpression = OWL.objectIntersectionOf([owlClass, OWL.owlClass('urn:other-class')]);
if (OWL.isNamedClass(knownExpression)) void knownExpression.getIRI();

import * as Normalization from '../../lib/structural/ExpressionManager.mjs';
import {OWLAxioms as NormalizedAxioms, DisjunctiveRule as TypedRule} from '../../lib/structural/OWLAxioms.mjs';
const normalized = new NormalizedAxioms();
// @ts-expect-error negative type oracle: class normalization rejects data ranges
Normalization.getNNF(OWL.datatype(OWL.XSD_NS + 'integer'));
// @ts-expect-error negative type oracle: data normalization rejects class expressions
Normalization.getDataRangeNNF(owlClass);
// @ts-expect-error negative type oracle: concept inclusions contain class expressions
normalized.addConceptInclusion([OWL.datatype(OWL.XSD_NS + 'integer')]);
// @ts-expect-error negative type oracle: data property inclusions cannot contain object roles
normalized.addDataPropertyInclusion(objectRole, dataRole);
// @ts-expect-error negative type oracle: property inclusions contain exactly two endpoints
normalized.simpleObjectPropertyInclusions.push([objectRole]);
// @ts-expect-error negative type oracle: SWRL class atoms require individual arguments
new TypedRule([{type: 'ClassAtom', classExpression: owlClass, arg: OWL.literal(1)}], []);

import {BuiltInPropertyManager as TypedBuiltins} from '../../lib/structural/BuiltInPropertyManager.mjs';
// @ts-expect-error negative type oracle: built-in property skip options are booleans
new TypedBuiltins().axiomatizeBuiltInPropertiesAsNeeded(normalized, {skipTopObjectProperty: 'yes'});

import {expressionWithType as typedExpressionVisitor} from '../../lib/structural/expression-kind.mjs';
// @ts-expect-error negative type oracle: a known class cannot be visited as a datatype
 typedExpressionVisitor(owlClass, OWL.ClassExpressionType.DATATYPE);

import {SWRLVariable as TypedSWRLVariable, classAtom as typedClassAtom, dataPropertyAtom as typedDataPropertyAtom} from '../../lib/structural/RuleNormalizer.mjs';
const ruleVariable = new TypedSWRLVariable('x');
// @ts-expect-error negative type oracle: class atoms cannot contain literal arguments
 typedClassAtom(owlClass, OWL.literal('not-an-individual'));
// @ts-expect-error negative type oracle: data property atoms require data properties
 typedDataPropertyAtom(objectRole, ruleVariable, OWL.literal(1));
// @ts-expect-error negative type oracle: untagged name-only objects are not recognized SWRL variables
 typedClassAtom(owlClass, {name: 'x', toString: () => '?x'});
// @ts-expect-error negative type oracle: datatype definitions cannot register datatype objects as classes
 normalized.classes.add(OWL.datatype(OWL.XSD_NS + 'integer'));

import {OWLNormalization as TypedNormalization} from '../../lib/structural/OWLNormalization.mjs';
const typedNormalization = new TypedNormalization(normalized);
// @ts-expect-error negative type oracle: datatype ranges cannot be class definitions
 typedNormalization.getClassFor(OWL.datatype(OWL.XSD_NS + 'integer'));
// @ts-expect-error negative type oracle: malformed subclass fields are rejected
 typedNormalization.processAxioms([{axiomType: S.SubClassOf, subClass: OWL.literal(1), superClass: owlClass}]);
// @ts-expect-error negative type oracle: class and data worklists cannot be swapped
 typedNormalization.normalizeInclusions([[OWL.datatype(OWL.XSD_NS + 'integer')]], []);

import {ObjectPropertyInclusionManager as TypedInclusionManager, Graph as TypedPropertyGraph} from '../../lib/structural/ObjectPropertyInclusionManager.mjs';
const typedInclusions = new TypedInclusionManager(normalized);
// @ts-expect-error negative type oracle: data properties cannot enter the object property hierarchy
 typedInclusions.isComplex(OWL.dataProperty('urn:invalid:data-role'));
// @ts-expect-error negative type oracle: property graph endpoints cannot be class expressions
 new TypedPropertyGraph().addEdge(owlClass, OWL.objectProperty('urn:valid:role'));
// @ts-expect-error negative type oracle: replacement indices must be numbers
 typedInclusions.rewriteAxioms(null, normalized, 'invalid-index');

import {ComplexObjectPropertyInclusion as TypedComplexInclusion} from '../../lib/structural/OWLAxioms.mjs';
const concreteChainSuperproperty: OWL.ObjectPropertyExpression = new TypedComplexInclusion([OWL.objectProperty('urn:chain:sub')], OWL.objectProperty('urn:chain:super')).superObjectProperty;
typedInclusions.isComplex(concreteChainSuperproperty);

import {DataRangeConverter as TypedDataRangeConverter, OWLClausification as TypedClausification, FactClausifier as TypedFactClausifier, getRole as typedGetRole, getRoleAtom as typedGetRoleAtom} from '../../lib/structural/OWLClausification.mjs';
// @ts-expect-error negative type oracle: OWL classes are not data ranges
 new TypedDataRangeConverter().convertDataRange(owlClass);
// @ts-expect-error negative type oracle: data properties are not object roles
 typedGetRole(OWL.dataProperty('urn:invalid:role'));
// @ts-expect-error negative type oracle: atom arguments use model terms, not OWL individuals
 typedGetRoleAtom(OWL.objectProperty('urn:valid:role'), OWL.namedIndividual('urn:invalid:term'), createVariable('X'));
// @ts-expect-error negative type oracle: fact class expressions cannot be literals
 new TypedFactClausifier(new TypedDataRangeConverter(), new Set(), new Set()).visit({axiomType: S.ClassAssertion, classExpression: OWL.literal(1), individual: OWL.namedIndividual('urn:a')});
// @ts-expect-error negative type oracle: replacement index is numeric
 new TypedClausification().preprocessAndClausify([], {firstReplacementIndex: 'invalid'});

import {RoleAutomaton as TypedRoleAutomaton} from '../../lib/structural/RoleAutomaton.mjs';
const typedAutomaton = new TypedRoleAutomaton();
const typedAutomatonStart = typedAutomaton.addState(true, false), typedAutomatonEnd = typedAutomaton.addState(false, true);
// @ts-expect-error negative type oracle: automaton labels are object roles, not data properties
 typedAutomaton.addTransition(typedAutomatonStart, OWL.dataProperty('urn:invalid:label'), typedAutomatonEnd);
// @ts-expect-error negative type oracle: automaton states cannot be replaced with numeric IDs
 typedAutomaton.addTransition(0, OWL.objectProperty('urn:valid:label'), typedAutomatonEnd);
// @ts-expect-error negative type oracle: accepted words contain object properties, not string identifiers
 typedAutomaton.accepts(['urn:invalid:word']);
// @ts-expect-error negative type oracle: explicit inverse relationships contain object properties only
 normalized.addExplicitInverse(OWL.dataProperty('urn:invalid:inverse'), OWL.objectProperty('urn:valid:inverse'));

import {isObjectRoleRelationshipEntailed as typedRoleQuery} from '../../lib/reasoner/ObjectRoleQueries.mjs';
import type {ObjectRoleQueryContext} from '../../lib/reasoner/ObjectRoleQueries.mjs';
declare const typedRoleQueryContext: ObjectRoleQueryContext;
// @ts-expect-error negative type oracle: object-role queries cannot use data properties
 typedRoleQuery(typedRoleQueryContext, OWL.namedIndividual('urn:a'), OWL.dataProperty('urn:invalid:role'), OWL.namedIndividual('urn:b'));
// @ts-expect-error negative type oracle: query arguments are OWL individuals rather than model variables
 typedRoleQuery(typedRoleQueryContext, createVariable('X'), OWL.objectProperty('urn:r'), OWL.namedIndividual('urn:b'));
import {Node as QueryNode, NodeSet as QueryNodeSet} from '../../lib/reasoner/Node.mjs';
import type {Reasoner as PublicReasoner} from '../../lib/index.mjs';
const stringNode = new QueryNode<string>('member');
// @ts-expect-error negative type oracle: equivalence node members retain their entity type
stringNode.add(1);
// @ts-expect-error negative type oracle: Node is an equivalence class, not a group container
stringNode.getFlattened();
// @ts-expect-error negative type oracle: node sets cannot accept nodes with a different entity type
new QueryNodeSet<string>().addNode(new QueryNode<number>(1));
declare const publicReasoner: PublicReasoner;
// @ts-expect-error negative type oracle: same-individual results are one Node rather than a NodeSet
publicReasoner.getSameIndividuals(OWL.namedIndividual('urn:type:a')).getFlattened();
// @ts-expect-error negative type oracle: the OWLAPI same-individual query accepts named individuals
publicReasoner.getSameIndividuals(OWL.anonymousIndividual('anonymous'));
import {HierarchyNode} from '../../lib/hierarchy/HierarchyNode.mjs';
import {Hierarchy, SortedSet} from '../../lib/hierarchy/Hierarchy.mjs';
import {findPosition, search as hierarchySearch} from '../../lib/hierarchy/HierarchySearch.mjs';
const typedHierarchy = Hierarchy.trivialHierarchy(1, 0);
// @ts-expect-error negative type oracle: hierarchy representatives must match the element type
typedHierarchy.getNodeForElement('class');
// @ts-expect-error negative type oracle: hierarchy edges connect nodes of the same element type
typedHierarchy.getTopNode().childNodes.add(new HierarchyNode('different'));
// @ts-expect-error negative type oracle: getters expose read-only edges; construction uses explicit fields
typedHierarchy.getTopNode().getChildNodes().add(new HierarchyNode(2));
// @ts-expect-error negative type oracle: a transformer returns one consistent destination element type
typedHierarchy.transform<string>({transform:value => String(value),determineRepresentative:value => value});
// @ts-expect-error negative type oracle: hierarchy relations cannot compare string nodes with numeric elements
findPosition({doesSubsume:(_parent:string,_child:string) => true}, 1, typedHierarchy.getTopNode(), typedHierarchy.getBottomNode());
// @ts-expect-error negative type oracle: search successor elements must match the seeds and predicate
hierarchySearch<number>({getSuccessorElements:() => ['invalid'],getPredecessorElements:() => [],trueOf:() => true}, [1], null);
// @ts-expect-error negative type oracle: sorted hierarchy sets retain their comparator element type
new SortedSet<number>((a,b) => a-b).add('invalid');
import {DeterministicClassification, GraphNode as ClassificationGraphNode} from '../../lib/hierarchy/DeterministicClassification.mjs';
import type {ClassificationNode, ClassificationBinaryEntry, DeterministicClassificationTableau} from '../../lib/hierarchy/DeterministicClassification.mjs';
import {QuasiOrderClassification} from '../../lib/hierarchy/QuasiOrderClassification.mjs';
import {QuasiOrderClassificationForRoles} from '../../lib/hierarchy/QuasiOrderClassificationForRoles.mjs';
import type {QuasiOrderClassificationTableau} from '../../lib/hierarchy/QuasiOrderClassification.mjs';
declare const classificationTableau: DeterministicClassificationTableau;
declare const quasiTableau: QuasiOrderClassificationTableau;
declare const modelClassificationNode: ClassificationNode;
// @ts-expect-error negative type oracle: raw classification graphs preserve one element type
new ClassificationGraphNode<number>(1,new Set(['invalid']));
// @ts-expect-error negative type oracle: deterministic classification takes concepts rather than role predicates
new DeterministicClassification(classificationTableau,null,internAtomicRole('urn:type:r'),internAtomicConcept('urn:type:bottom'),new Set());
// @ts-expect-error negative type oracle: satisfiability inputs contain model atoms rather than OWL axioms
classificationTableau.isSatisfiable({loadPermanentABox:true,perTestPositiveFactsNoDependency:[OWL.subclassOf(OWL.owlClass('urn:a'),OWL.owlClass('urn:b'))],reasoningTaskDescription:'type oracle'});
// @ts-expect-error negative type oracle: classification mappings use model individuals rather than OWL named individuals
classificationTableau.isSatisfiable({loadPermanentABox:true,perTestPositiveFactsNoDependency:[],nodesForIndividuals:new Map([[OWL.namedIndividual('urn:a'),modelClassificationNode]]),reasoningTaskDescription:'type oracle'});
// @ts-expect-error negative type oracle: additional and permanent ABox flags are distinct boolean fields
classificationTableau.isSatisfiable({loadAdditionalABox:'true',perTestPositiveFactsNoDependency:[],reasoningTaskDescription:'type oracle'});
// @ts-expect-error negative type oracle: binary classification tuples contain model nodes rather than model constants
const invalidClassificationEntry:ClassificationBinaryEntry={tuple:[internAtomicConcept('urn:a'),createConstant('value',null)],dependencySet:dependencies.emptySet(),isCore:true,key:'fixture',index:0};
void invalidClassificationEntry;
const typedQuasi = new QuasiOrderClassification(quasiTableau,null,internAtomicConcept('urn:top'),internAtomicConcept('urn:bottom'),new Set());
// @ts-expect-error negative type oracle: known subsumption graphs relate concepts rather than role predicates
typedQuasi.addKnownSubsumption(internAtomicConcept('urn:a'),internAtomicRole('urn:r'));
// @ts-expect-error negative type oracle: role proxy maps must map roles to concepts in the declared direction
new QuasiOrderClassificationForRoles(quasiTableau,null,internAtomicConcept('urn:top'),internAtomicConcept('urn:bottom'),new Set(),true,new Map([[internAtomicConcept('urn:a'),internAtomicRole('urn:r')]]),new Map());
// @ts-expect-error negative type oracle: model nodes expose canonical dependency and lifecycle capabilities
const incompleteClassificationNode:ClassificationNode={getCanonicalNode:() => modelClassificationNode};
void incompleteClassificationNode;
import {HierarchyDumperFSS as PublicHierarchyDumper, HierarchyPrinterFSS as PublicHierarchyPrinter, CliWriter} from '../../lib/index.mjs';
import {IdentityTransformer} from '../../lib/hierarchy/HierarchyPrinterFSS.mjs';
const outputMemory = new CliWriter.StringWriter();
const publicDumper = new PublicHierarchyDumper(outputMemory);
// @ts-expect-error negative type oracle: hierarchy class output requires atomic concepts rather than roles
publicDumper.printAtomicConceptHierarchy(Hierarchy.trivialHierarchy(internAtomicRole('urn:top'),internAtomicRole('urn:bottom')));
// @ts-expect-error negative type oracle: data property output cannot accept inverse role expressions
publicDumper.printDataPropertyHierarchy(Hierarchy.trivialHierarchy(internAtomicRole('urn:r').getInverse(),internAtomicRole('urn:s').getInverse()));
// @ts-expect-error negative type oracle: role rendering cannot consume an atomic concept
publicDumper._printRole(internAtomicConcept('urn:a'));
// @ts-expect-error negative type oracle: pretty hierarchy output requires a flush-capable sink
new PublicHierarchyPrinter({print:(_value:string) => {},println:(_value?:string) => {}},'urn:prefix#');
// @ts-expect-error negative type oracle: writer text input is a string rather than a model object
outputMemory.print(internAtomicConcept('urn:a'));
// @ts-expect-error negative type oracle: stream writer sinks accept string text
new CliWriter.StreamWriter({write:(_value:number) => {}});
// @ts-expect-error negative type oracle: identity transformation preserves its actual destination type
const wrongIdentityResult:number = IdentityTransformer.transform('text');
void wrongIdentityResult;
// @ts-expect-error negative type oracle: public pretty printers require role hierarchies rather than numeric graphs
new PublicHierarchyPrinter(outputMemory,'urn:prefix#').printRoleHierarchy(Hierarchy.trivialHierarchy(1,0),true);
import {Node as ModelNode, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {BlockingSignatureCache} from '../../lib/blocking/BlockingSignatureCache.mjs';
import {SingleBlockingSignature} from '../../lib/blocking/BlockingSignature.mjs';
import type {BlockingSignatureChecker} from '../../lib/blocking/BlockingSignature.mjs';
declare const typedSignatureChecker: BlockingSignatureChecker;
const typedModelNode = new ModelNode(1,NODE_TYPE.TREE_NODE);
// @ts-expect-error negative type oracle: initialized model-node kinds are a concrete enum
new ModelNode(1,'UnknownNode');
// @ts-expect-error negative type oracle: concept labels cannot contain role predicates
typedModelNode.concepts.add(internAtomicRole('urn:r'));
// @ts-expect-error negative type oracle: unprocessed restrictions are existential predicates rather than atomic concepts
typedModelNode.addToUnprocessedExistentials(internAtomicConcept('urn:a'));
// @ts-expect-error negative type oracle: the cache-blocker sentinel is not a model node
ModelNode.SIGNATURE_CACHE_BLOCKER.getCanonicalNode();
// @ts-expect-error negative type oracle: arbitrary node-id objects cannot masquerade as blockers
typedModelNode.setBlocked({nodeID:2},true);
// @ts-expect-error negative type oracle: signature caches operate on actual model nodes
new BlockingSignatureCache(typedSignatureChecker).addNode({labels:['a']});
// @ts-expect-error negative type oracle: blocking labels contain model concepts and roles rather than strings
SingleBlockingSignature.labelHash(new SetFactory<string>().getSet(['a']));
// @ts-expect-error negative type oracle: activation requires a live node kind even though raw pool allocation permits null
typedModelNode.initialize(2,null,null,0);
import {ExtensionTable} from '../../lib/tableau/ExtensionTable.mjs';
import type {BinaryTuple, ExtensionEntry} from '../../lib/tableau/ExtensionTable.mjs';
const typedExtensionTable=new ExtensionTable<BinaryTuple>(null,2);
declare const typedExtensionEntry:ExtensionEntry<BinaryTuple>;
// @ts-expect-error negative type oracle: a binary tuple table has exactly two tuple slots
new ExtensionTable<BinaryTuple>(null,3);
// @ts-expect-error negative type oracle: extension tuples contain actual model nodes rather than OWL individuals
typedExtensionTable.addTuple([internAtomicConcept('urn:a'),OWL.namedIndividual('urn:a')],dependencies.emptySet());
// @ts-expect-error negative type oracle: binary-table additions cannot contain an extra node slot
typedExtensionTable.addTuple([internAtomicConcept('urn:a'),typedModelNode,typedModelNode],dependencies.emptySet());
// @ts-expect-error negative type oracle: retrieval bindings use model nodes rather than OWL individuals
typedExtensionTable.retrieve(null,[OWL.namedIndividual('urn:a')]);
// @ts-expect-error negative type oracle: tuple dependencies use the actual DependencySet implementation
typedExtensionTable.addTuple([internAtomicConcept('urn:a'),typedModelNode],new Set([1]));
// @ts-expect-error negative type oracle: stored tuple derivations cannot be reassigned by consumers
typedExtensionEntry.dependencySet=dependencies.emptySet();

import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
declare const managerOwner: ExtensionManagerOwner;
const typedManager = new ExtensionManager(managerOwner);
// @ts-expect-error negative type oracle: concept assertion inputs cannot be role predicates
typedManager.addConceptAssertion(internAtomicRole('urn:r'), typedModelNode, dependencies.emptySet());
// @ts-expect-error negative type oracle: role assertions use model nodes, not OWL named individuals
typedManager.addRoleAssertion(internAtomicRole('urn:r'), typedModelNode, OWL.namedIndividual('urn:i'), dependencies.emptySet());
// @ts-expect-error negative type oracle: assertion dependencies cannot be arbitrary sets
typedManager.addAssertion(internAtomicConcept('urn:a'), typedModelNode, new Set([1]));
// @ts-expect-error negative type oracle: fixed-arity manager tables preserve their tuple widths
typedManager.getExtensionTable(2).addTuple([internAtomicRole('urn:r'), typedModelNode, typedModelNode], dependencies.emptySet());
// @ts-expect-error negative type oracle: clash derivations require an actual dependency set
typedManager.setClash(new Set([1]));

import {GroundDisjunction, getHeader} from '../../lib/tableau/GroundDisjunction.mjs';
import {BranchingPoint, DisjunctionBranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import type {BranchingPointTableau} from '../../lib/tableau/BranchingPoint.mjs';
declare const branchingTableau: BranchingPointTableau;
const typedGroundHeader=getHeader([{dlPredicate:internAtomicConcept('urn:a'),arity:1}]);
const typedGroundDisjunction=new GroundDisjunction(typedGroundHeader,[typedModelNode],dependencies.emptySet());
// @ts-expect-error negative type oracle: inverse roles must be normalized before ground disjunction construction
getHeader([{dlPredicate:internAtomicRole('urn:r').getInverse(),arity:2}]);
// @ts-expect-error negative type oracle: ground arguments contain model nodes, not OWL individuals
new GroundDisjunction(typedGroundHeader,[OWL.namedIndividual('urn:i')],dependencies.emptySet());
// @ts-expect-error negative type oracle: ground dependencies are canonical DependencySet instances
new GroundDisjunction(typedGroundHeader,[typedModelNode],new Set([1]));
// @ts-expect-error negative type oracle: disjunct core flags are booleans
new GroundDisjunction(typedGroundHeader,[typedModelNode],dependencies.emptySet(),[1]);
// @ts-expect-error negative type oracle: rollback node anchors cannot be arbitrary node-id objects
new BranchingPoint({...branchingTableau,lastTableauNode:{nodeID:1}});
// @ts-expect-error negative type oracle: disjunct evaluation orders contain numeric indexes
new DisjunctionBranchingPoint(branchingTableau,typedGroundDisjunction,['0','1']);
// @ts-expect-error negative type oracle: next-choice clash derivations require an actual dependency set
new BranchingPoint(branchingTableau).startNextChoice(branchingTableau,new Set([1]));
// @ts-expect-error negative type oracle: rollback links connect ground disjunctions rather than tableau nodes
typedGroundDisjunction.next=typedModelNode;

import {HyperresolutionManager, DLClauseEvaluator, BodyAtomsSwapper, normalizeAtom} from '../../lib/tableau/HyperresolutionManager.mjs';
import type {HyperresolutionTableau} from '../../lib/tableau/HyperresolutionManager.mjs';
declare const hyperTableau: HyperresolutionTableau;
const typedHyperClause=createDLClause([],[]);
const typedEvaluator=new DLClauseEvaluator(hyperTableau,typedHyperClause,[]);
// @ts-expect-error negative type oracle: hyperresolution consumes model clauses rather than OWL axioms
new HyperresolutionManager(hyperTableau,[OWL.subClassOf(OWL.cls('urn:a'),OWL.cls('urn:b'))]);
// @ts-expect-error negative type oracle: inverse normalization consumes model atoms rather than OWL expressions
normalizeAtom(OWL.cls('urn:a'));
// @ts-expect-error negative type oracle: delta tuple nodes are model nodes rather than OWL individuals
typedEvaluator.evaluate([internAtomicConcept('urn:a'),OWL.namedIndividual('urn:i')],dependencies.emptySet());
// @ts-expect-error negative type oracle: delta derivations are actual dependency sets
typedEvaluator.evaluate([internAtomicConcept('urn:a'),typedModelNode],new Set([1]));
// @ts-expect-error negative type oracle: body scheduling consumes actual DLClause instances
new BodyAtomsSwapper(OWL.cls('urn:a'));
// @ts-expect-error negative type oracle: term maps resolve to actual model nodes
new HyperresolutionManager({...hyperTableau,termsToNodes:new Map([[createVariable('bad'),OWL.namedIndividual('urn:i')]])},[]);
// @ts-expect-error negative type oracle: matching buffers contain model nodes or null rather than node IDs
typedEvaluator._match(0,[1,2],[]);
// @ts-expect-error negative type oracle: argument resolution cannot consume model variables as bound nodes
typedEvaluator._resolveArguments(createAtom(internAtomicConcept('urn:a'),createVariable('bad')),[createVariable('bad')]);
// @ts-expect-error negative type oracle: consumer lookup requires a model predicate rather than a string
new HyperresolutionManager(hyperTableau,[]).hasConsumersFor('urn:a');

import * as ModelP from '../../lib/model/DLPredicate.mjs';
import {MergingManager} from '../../lib/tableau/MergingManager.mjs';
import {NominalIntroductionManager, NominalIntroductionBranchingPoint} from '../../lib/tableau/NominalIntroductionManager.mjs';
import type {MergingTableau} from '../../lib/tableau/MergingManager.mjs';
import type {NominalIntroductionTableau} from '../../lib/tableau/NominalIntroductionManager.mjs';
declare const mergingTableau: MergingTableau;
declare const nominalTableau: NominalIntroductionTableau;
const typedMerging=new MergingManager(mergingTableau),typedNominal=new NominalIntroductionManager(nominalTableau);
const typedAnnotatedEquality=new ModelP.AnnotatedEquality(2,internAtomicRole('urn:r'),internAtomicConcept('urn:a'));
// @ts-expect-error negative type oracle: merging uses actual model nodes rather than OWL individuals
typedMerging.mergeNodes(typedModelNode,OWL.namedIndividual('urn:i'),dependencies.emptySet());
// @ts-expect-error negative type oracle: merge dependencies require a canonical DependencySet
typedMerging.mergeNodes(typedModelNode,typedModelNode,new Set([1]));
// @ts-expect-error negative type oracle: nominal introduction consumes AnnotatedEquality rather than ordinary equality
typedNominal.addAnnotatedEquality(ModelP.EQUALITY,typedModelNode,typedModelNode,typedModelNode,dependencies.emptySet());
// @ts-expect-error negative type oracle: nominal cache values are actual model nodes
typedNominal.newRootNodes.set('bad',{nodeID:1});
// @ts-expect-error negative type oracle: queued nominal equalities have concrete predicate/node/dependency fields
typedNominal.annotatedEqualities.push({annotatedEquality:typedAnnotatedEquality,node0:typedModelNode});
// @ts-expect-error negative type oracle: checkpoints are records rather than augmented arrays with an inherited keys method
typedNominal.indicesByBranchingPoint[1]=[0,1,[]];
// @ts-expect-error negative type oracle: nominal root choice numbers are numeric
typedNominal.getNIRootFor(dependencies.emptySet(),typedModelNode,typedAnnotatedEquality,'1');
// @ts-expect-error negative type oracle: nominal branching anchors use actual model nodes
new NominalIntroductionBranchingPoint(nominalTableau,typedNominal,typedModelNode,OWL.namedIndividual('urn:i'),typedModelNode,typedAnnotatedEquality);

import {ExistentialExpansionManager} from '../../lib/tableau/ExistentialExpansionManager.mjs';
import type {ExistentialExpansionTableau} from '../../lib/tableau/ExistentialExpansionManager.mjs';
declare const existentialTableau: ExistentialExpansionTableau;
const typedExpansion=new ExistentialExpansionManager(existentialTableau);
const typedObjectRestriction=ModelP.internAtLeastConcept(1,internAtomicRole('urn:r'),internAtomicConcept('urn:a'));
const typedDataRestriction=ModelP.internAtLeastDataRange(1,internAtomicRole('urn:data'),ModelP.RDFS_LITERAL);
// @ts-expect-error negative type oracle: processed work entries contain existential restrictions rather than atomic concepts
typedExpansion.markExistentialProcessed(internAtomicConcept('urn:a'),typedModelNode);
// @ts-expect-error negative type oracle: object expansion cannot consume data restrictions
typedExpansion.doNormalExpansionConcept(typedDataRestriction,typedModelNode);
// @ts-expect-error negative type oracle: data expansion cannot consume object restrictions
typedExpansion.doNormalExpansionDataRange(typedObjectRestriction,typedModelNode);
// @ts-expect-error negative type oracle: functional-role analysis consumes an actual DLOntology
typedExpansion.updateFunctionalRoles([typedHyperClause]);
// @ts-expect-error negative type oracle: functionality graphs contain model roles rather than class predicates
typedExpansion.functionalRoles.set(internAtomicConcept('urn:a'),[]);
// @ts-expect-error negative type oracle: expansion buffers retain actual model nodes
typedExpansion.auxiliaryNodes.push({nodeID:1});
// @ts-expect-error negative type oracle: rollback work entries include the complete original model node
typedExpansion.expandedExistentials.push({existentialConcept:typedObjectRestriction,forNode:OWL.namedIndividual('urn:i')});
// @ts-expect-error negative type oracle: node creation propagates a real DependencySet
existentialTableau.createNewTreeNode(new Set([1]),typedModelNode);

import {createBlockingStrategy, BlockingStrategy, DirectBlockingChecker, SingleDirectBlockingChecker, PairWiseDirectBlockingChecker} from '../../lib/tableau/BlockingStrategy.mjs';
import type {BlockingTableau} from '../../lib/tableau/BlockingStrategy.mjs';
import {DIRECT_BLOCKING_TYPE} from '../../lib/ConfigurationOptions.mjs';
declare const blockingTableau: BlockingTableau;
const typedSingleChecker=new SingleDirectBlockingChecker();typedSingleChecker.initialize(blockingTableau);
// @ts-expect-error negative type oracle: direct blocking uses the exported finite selection values
createBlockingStrategy({directBlockingType:'invalid'},false);
// @ts-expect-error negative type oracle: cache selection cannot be a boolean
createBlockingStrategy({blockingSignatureCacheType:true},false);
// @ts-expect-error negative type oracle: warnings have a string message rather than numeric input
createBlockingStrategy({warningMonitor:(_message:number)=>{}},false);
// @ts-expect-error negative type oracle: checker nodes are actual model nodes
typedSingleChecker.getAtomicConceptsLabel(OWL.namedIndividual('urn:i'));
// @ts-expect-error negative type oracle: directed edge-label lookup requires model nodes
new PairWiseDirectBlockingChecker().fetchEdgeLabel(typedModelNode,OWL.namedIndividual('urn:i'));
// @ts-expect-error negative type oracle: concept notification inputs cannot be role predicates
createBlockingStrategy({},false).assertionAddedConcept(internAtomicRole('urn:r'),typedModelNode);
// @ts-expect-error negative type oracle: configuration enum objects are frozen read-only contracts
DIRECT_BLOCKING_TYPE.SINGLE='PAIR_WISE';
// @ts-expect-error negative type oracle: actual blocker labels cannot contain strings
typedSingleChecker._setFactory.getSet(['urn:a']);

// @ts-expect-error negative type oracle: a direct checker requires an implemented concrete algorithm
new DirectBlockingChecker();
// @ts-expect-error negative type oracle: a blocking strategy requires an implemented candidate policy
new BlockingStrategy(new SingleDirectBlockingChecker());

import {AbstractExpansionStrategy, CreationOrderStrategy, IndividualReuseStrategy} from '../../lib/tableau/ExpansionStrategy.mjs';
import type {ExpansionTableau, Satisfaction} from '../../lib/tableau/ExpansionStrategy.mjs';
declare const expansionTableau: ExpansionTableau;
const typedCreation=new CreationOrderStrategy(createBlockingStrategy({},false));typedCreation.initialize(expansionTableau);
const typedReuse=new IndividualReuseStrategy(createBlockingStrategy({},false),true);typedReuse.initialize(expansionTableau);
// @ts-expect-error negative type oracle: expansion consumes actual model restrictions rather than ordinary class predicates
typedCreation.expandExistential(internAtomicConcept('urn:a'),typedModelNode);
// @ts-expect-error negative type oracle: parent reuse applies to object restrictions rather than data ranges
typedReuse.tryParentReuse(typedDataRestriction,typedModelNode);
// @ts-expect-error negative type oracle: model reuse applies to object restrictions rather than data ranges
typedReuse.expandWithModelReuse(typedDataRestriction,typedModelNode);
// @ts-expect-error negative type oracle: model reuse caches are keyed by atomic concepts rather than roles
typedReuse.reusedNodes.set(internAtomicRole('urn:r'),{node:typedModelNode,branchingPointLevel:0});
// @ts-expect-error negative type oracle: reusable individual records hold real model nodes
typedReuse.reusedNodes.set(internAtomicConcept('urn:a'),{node:{nodeID:1},branchingPointLevel:0});
// @ts-expect-error negative type oracle: reuse exclusions contain positive atomic concepts rather than negative fillers
typedReuse.dontReuseConceptsThisRun.add(internAtomicConcept('urn:a').getNegation());
// @ts-expect-error negative type oracle: strategy initialization requires the complete actual execution ports
typedCreation.initialize({extensionManager:typedManager});
// @ts-expect-error negative type oracle: satisfaction states are the three exported finite values
const invalidSatisfaction:Satisfaction=77;
void invalidSatisfaction;
// @ts-expect-error negative type oracle: expansion strategy bases require an implemented concrete algorithm
new AbstractExpansionStrategy(createBlockingStrategy({},false),true);

import {DatatypeManager} from '../../lib/tableau/DatatypeManager.mjs';
import {constantsEqual, checkConstraintsSatisfiable, enumerateFiniteSpace} from '../../lib/datatypes/DatatypeReasoning.mjs';
const typedDatatypeManager=new DatatypeManager({extensionManager:typedManager});
// @ts-expect-error negative type oracle: datatype owner requires a real extension manager
new DatatypeManager({extensionManager:{}});
// @ts-expect-error negative type oracle: constant equality compares actual constants rather than model nodes
constantsEqual(typedModelNode,createConstant('1','http://www.w3.org/2001/XMLSchema#integer'));
// @ts-expect-error negative type oracle: concrete constraints require positive data ranges, not object concepts
checkConstraintsSatisfiable([{predicate:internAtomicConcept('urn:a'),positive:true}]);
// @ts-expect-error negative type oracle: constraint polarity is boolean
checkConstraintsSatisfiable([{predicate:ModelP.RDFS_LITERAL,positive:'true'}]);
// @ts-expect-error negative type oracle: finite spaces are data ranges rather than role predicates
enumerateFiniteSpace([internAtomicRole('urn:r')]);
// @ts-expect-error negative type oracle: unknown registrations contain datatype restrictions
 typedDatatypeManager.setUnknownDatatypeRestrictions(new Set([internAtomicConcept('urn:a')]));
// @ts-expect-error negative type oracle: node collection uses real tableau nodes
 typedDatatypeManager._collectConstraints(createIndividual('urn:i'));
// @ts-expect-error negative type oracle: candidate spaces contain constants rather than nodes
 typedDatatypeManager._hasConsistentAssignment([typedModelNode],[[typedModelNode]],new Map([[typedModelNode,new Set()]]));

import type {Rational, NumericInterval} from '../../lib/datatypes/ExactNumeric.mjs';
const exactTypedValue: Rational = {numerator: 3n, denominator: 2n};
// @ts-expect-error negative type oracle: exact numeric numerator must be BigInt
const roundedTypedValue: Rational = {numerator: 3, denominator: 2n};
// @ts-expect-error negative type oracle: exact rational values are immutable
exactTypedValue.denominator = 3n;
// @ts-expect-error negative type oracle: numeric interval strata use finite discriminants
const untypedStratum: NumericInterval = {stratum: 'decimal', lower: null, upper: null};
// @ts-expect-error negative type oracle: interval endpoints retain explicit inclusion polarity
const untypedEndpoint: NumericInterval = {stratum: 1, lower: {value: exactTypedValue, inclusive: 1}, upper: null};
void roundedTypedValue; void untypedStratum; void untypedEndpoint;

import {patternLanguage} from '../../lib/datatypes/CharacterLanguage.mjs';
import type {CharacterEdge, CharacterState} from '../../lib/datatypes/CharacterLanguage.mjs';
import {sequenceConjunction} from '../../lib/datatypes/SequenceValueSpace.mjs';
const typedCharacters=patternLanguage('a|b');
// @ts-expect-error negative type oracle: character state storage is read-only
 typedCharacters.states.push({accepting:true,edges:[]});
const typedEdge:CharacterEdge={min:65,max:90,to:1};
// @ts-expect-error negative type oracle: transitions retain numeric target IDs
 typedEdge.to='state';
const typedState:CharacterState={accepting:true,edges:[]};
// @ts-expect-error negative type oracle: accepting state metadata is immutable
 typedState.accepting=false;
// @ts-expect-error negative type oracle: sequence spaces accept data-range predicates, not OWL classes
sequenceConjunction([OWL.owlClass('urn:not-a-range')]);

import {parseDateTime} from '../../lib/datatypes/DateTimeValueSpace.mjs';
import type {DateTimeValue, DateTimeInterval} from '../../lib/datatypes/DateTimeValueSpace.mjs';
const exactDate: DateTimeValue = {timeline: {numerator: 0n, denominator: 1n}, offset: 0, endOfDay: false};
// @ts-expect-error negative type oracle: parsed date offsets are immutable
exactDate.offset = 60;
// @ts-expect-error negative type oracle: date parsing accepts lexical strings
parseDateTime(123);
// @ts-expect-error negative type oracle: interval endpoints retain exact rational timeline values
const roundedDateInterval: DateTimeInterval = {zoned: true, lower: {value: 123, inclusive: true}, upper: null};
void roundedDateInterval;

import {SequenceValueSpaceSubset} from '../../lib/datatypes/SequenceValueSpaceSubset.mjs';
import {analyzeLanguage} from '../../lib/datatypes/CharacterLanguage.mjs';
declare const typedSequenceSubset: SequenceValueSpaceSubset;
// @ts-expect-error negative type oracle: sequence enumeration returns model constants rather than strings
typedSequenceSubset.enumerateDataValues(new Set<string>());
// @ts-expect-error negative type oracle: sequence membership requires a validated model constant
typedSequenceSubset.containsDataValue('abc');
// @ts-expect-error negative type oracle: cardinality caps retain exact BigInt types
analyzeLanguage(typedCharacters, 1000);

import {ValidatedSingleDirectBlockingChecker} from '../../lib/blocking/ValidatedDirectBlockingChecker.mjs';
import type {Node as ValidatedModelNode} from '../../lib/tableau/Node.mjs';
declare const validatedModelNode: ValidatedModelNode;
const typedValidatedChecker = new ValidatedSingleDirectBlockingChecker(true);
// @ts-expect-error negative type oracle: node blocking state requires the complete typed validation contract
validatedModelNode.blockingObject = {};
// @ts-expect-error negative type oracle: core concept notifications do not accept role predicates
typedValidatedChecker.assertionAddedConcept(internAtomicRole('urn:not-a-concept'), validatedModelNode, true);
// @ts-expect-error negative type oracle: validation dirty state retains boolean polarity
typedValidatedChecker.setHasChangedSinceValidation(validatedModelNode, 'true');
// @ts-expect-error negative type oracle: validated labels belong to tableau nodes rather than OWL individuals
typedValidatedChecker.getBlockingObject(OWL.namedIndividual('urn:not-a-tableau-node'));

const literalQueryValues:Set<OWL.OWLLiteral>=publicReasoner.getDataPropertyValues(OWL.namedIndividual('urn:type:a'),OWL.dataProperty('urn:type:dp'));
// @ts-expect-error negative type oracle: data-property values form a literal Set, not a NodeSet
literalQueryValues.getFlattened();
// @ts-expect-error negative type oracle: literal results cannot contain individuals
literalQueryValues.add(OWL.namedIndividual('urn:type:wrong-value'));
// @ts-expect-error negative type oracle: a data-property query requires a data property
publicReasoner.getDataPropertyValues(OWL.namedIndividual('urn:type:a'),OWL.objectProperty('urn:type:wrong-property'));
