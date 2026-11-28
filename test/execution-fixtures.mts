import {Tableau} from '../lib/tableau/Tableau.mjs';
import {DLOntology} from '../lib/model/DLOntology.mjs';
import {Node, NODE_TYPE} from '../lib/tableau/Node.mjs';
import {PERMANENT} from '../lib/tableau/DependencySet.mjs';
import {internAnnotatedEquality, internAtomicConcept, internAtomicRole} from '../lib/model/DLPredicate.mjs';
import type {ExistentialExpansionTableau} from '../lib/tableau/ExistentialExpansionManager.mjs';
import type {NominalIntroductionTableau, QueuedAnnotatedEquality} from '../lib/tableau/NominalIntroductionManager.mjs';
/** Checkpoint fixtures retain real storage, dependency sets, managers and nodes. */
export function checkpointPort(level:()=>number):NominalIntroductionTableau & ExistentialExpansionTableau {
 const actual=new Tableau({permanentDLOntology:new DLOntology({ontologyIRI: 'urn:checkpoint-fixture'})});
 return {extensionManager:actual.extensionManager,dependencySetFactory:actual.dependencySetFactory,mergingManager:actual.mergingManager,
 currentBranchingPoint:-1,lastTableauNode:null,lastMergedOrPrunedNode:null,firstGroundDisjunction:null,firstUnprocessedGroundDisjunction:null,
 getCurrentBranchingPoint:()=>({level:level()}),pushBranchingPoint:(point)=>actual.pushBranchingPoint(point),checkInterrupt:()=>actual.checkInterrupt(),
 addCanonicalNodeDependencySet:(node: Node,dependency: import("../lib/tableau/DependencySet.mjs").DependencySet)=>actual.addCanonicalNodeDependencySet(node,dependency),
 createNewNINode:(dependency)=>actual.createNewNINode(dependency),createNewTreeNode:(dependency: import("../lib/tableau/DependencySet.mjs").DependencySet,parent: Node)=>actual.createNewTreeNode(dependency,parent),createNewConcreteNode:(dependency: import("../lib/tableau/DependencySet.mjs").DependencySet,parent: Node)=>actual.createNewConcreteNode(dependency,parent)};
}
let next=100000;
export function modelNode():Node {return new Node(next++,NODE_TYPE.TREE_NODE);}
export function queuedEquality(label:string):QueuedAnnotatedEquality {
 const node0=modelNode(),node1=modelNode(),node2=modelNode();
 return {annotatedEquality:internAnnotatedEquality(1,internAtomicRole('urn:checkpoint:r'),internAtomicConcept(label)),node0,node1,node2,dependencySet:PERMANENT};
}
