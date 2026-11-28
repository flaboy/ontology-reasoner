import type {TableauMonitor} from '../monitor/TableauMonitorAdapter.mjs';
// HermiT description graph constraints and expansion; LGPL-3.0-or-later.
import {DescriptionGraph,ExistsDescriptionGraph} from '../model/DescriptionGraph.mjs';
import type {DLOntology} from '../model/DLOntology.mjs';
import type {ExtensionManager} from './ExtensionManager.mjs';
import type {ExtensionTable,GroundTuple,ExtensionEntry} from './ExtensionTable.mjs';
import type {MergingManager} from './MergingManager.mjs';
import type {DependencySet} from './DependencySet.mjs';
import {Node} from './Node.mjs';
export interface DescriptionGraphTableau {
 readonly tableauMonitor?:TableauMonitor|null;
 readonly permanentDLOntology:DLOntology;readonly extensionManager:ExtensionManager;readonly mergingManager:Pick<MergingManager,'mergeNodes'>;
 createNewGraphNode(anchor:Node|null,dependencySet:DependencySet):Node;checkInterrupt():void;
}
interface Occurrence {readonly graph:DescriptionGraph;readonly table:ExtensionTable;readonly entry:ExtensionEntry;readonly position:number}
function nodeAt(tuple:GroundTuple,index:number):Node{const node=tuple[index];if(!(node instanceof Node))throw new TypeError('Description graph tuple contains a missing node');return node;}
export class DescriptionGraphManager {
 readonly #tableau:DescriptionGraphTableau;readonly #graphs:DescriptionGraph[];readonly #indices=new Map<DescriptionGraph,number>();readonly #tables:ExtensionTable[];
 readonly #occurrences=new Map<Node,Occurrence[]>();
 constructor(tableau:DescriptionGraphTableau){this.#tableau=tableau;this.#graphs=[...tableau.permanentDLOntology.getAllDescriptionGraphs()];this.#graphs.forEach((graph,index)=>this.#indices.set(graph,index));this.#tables=[...new Set(this.#graphs.map(graph=>tableau.extensionManager.getExtensionTable(graph.getArity()+1)))];}
 clear():void{this.#occurrences.clear();}
 private index(graph:DescriptionGraph):number{const index=this.#indices.get(graph);if(index===undefined)throw new TypeError('Unregistered description graph');return index;}
 getDescriptionGraphTuple(graphIndex:number,tupleIndex:number):GroundTuple{const graph=this.#graphs[graphIndex];if(graph===undefined)throw new RangeError('Unknown graph index');const entry=this.#tableau.extensionManager.getExtensionTable(graph.getArity()+1).order[tupleIndex];if(entry===undefined)throw new RangeError('Unknown graph tuple');return [entry.tuple[0],...entry.tuple.slice(1).map((_node,index)=>nodeAt(entry.tuple,index+1))];}
 descriptionGraphTupleAdded(table:ExtensionTable,tuple:GroundTuple):void{
  const graph=tuple[0];if(!(graph instanceof DescriptionGraph))throw new TypeError('Description graph predicate required');this.index(graph);const entry=table.getEntry(tuple);if(entry===null)throw new TypeError('Description graph tuple is not stored');
  for(let position=tuple.length-1;position>=1;position--){const node=nodeAt(tuple,position),list=this.#occurrences.get(node)??[];list.unshift({graph,table,entry,position});this.#occurrences.set(node,list);}
 }
 descriptionGraphTupleRemoved(table:ExtensionTable,entry:ExtensionEntry):void{
  for(let position=entry.tuple.length-1;position>=1;position--){const node=nodeAt(entry.tuple,position),list=this.#occurrences.get(node);if(list===undefined)throw new Error('Missing graph occurrence during rollback');const index=list.findIndex(value=>value.table===table&&value.entry===entry&&value.position===position);if(index<0)throw new Error('Missing graph tuple occurrence during rollback');list.splice(index,1);if(!list.length)this.#occurrences.delete(node);}
 }
 checkGraphConstraints():boolean{
  const em=this.#tableau.extensionManager;let changed=false;
  for(const table of this.#tables){for(const current of table.retrieveStoredView('DELTA_OLD',null,[])){
   const graph=current.tuple[0];if(!(graph instanceof DescriptionGraph))continue;
   for(let position=1;position<current.tuple.length&&!em.containsClash();position++){
    const node=nodeAt(current.tuple,position);
    // Snapshot linked-list traversal: merging may prepend new occurrences.
    for(const other of [...(this.#occurrences.get(node)??[])]){
     if(other.graph!==graph||other.entry===current&&other.position===position||!table.isTupleActive(other.entry.tuple))continue;
     const dependency=current.dependencySet.union(other.entry.dependencySet);
     const graphIndex=this.index(graph);this.#tableau.tableauMonitor?.descriptionGraphCheckingStarted?.(graphIndex,current.index,position,graphIndex,other.entry.index,other.position);
     if(position===other.position){for(let mergePosition=current.tuple.length-1;mergePosition>=1;mergePosition--){const first=nodeAt(current.tuple,mergePosition),second=nodeAt(other.entry.tuple,mergePosition);if(first!==second){this.#tableau.mergingManager.mergeNodes(first,second,dependency);changed=true;}this.#tableau.checkInterrupt();}}
     else{em.setClash(dependency);changed=true;}
     this.#tableau.tableauMonitor?.descriptionGraphCheckingFinished?.(graphIndex,current.index,position,graphIndex,other.entry.index,other.position);
     this.#tableau.checkInterrupt();
    }
   }
   if(em.containsClash())break;
  }if(em.containsClash())break;this.#tableau.checkInterrupt();}
  return changed;
 }
 isSatisfied(existential:ExistsDescriptionGraph,node:Node):boolean{this.index(existential.descriptionGraph);return (this.#occurrences.get(node)??[]).some(value=>value.graph===existential.descriptionGraph&&value.position===existential.vertex+1);}
 mergeGraphs(from:Node,into:Node,dependencySet:DependencySet):void{
  const em=this.#tableau.extensionManager;
  for(const occurrence of [...(this.#occurrences.get(from)??[])])if(occurrence.table.isTupleActive(occurrence.entry.tuple)){
   const tuple=occurrence.entry.tuple,nodes=tuple.slice(1).map((_node,index)=>index+1===occurrence.position?into:nodeAt(tuple,index+1));const target:GroundTuple=[tuple[0],...nodes];this.#tableau.tableauMonitor?.mergeFactStarted?.(from,into,tuple,target);em.addTuple(target,occurrence.entry.dependencySet.union(dependencySet),occurrence.entry.isCore);this.#tableau.tableauMonitor?.mergeFactFinished?.(from,into,tuple,target);
  }
 }
 expand(existential:ExistsDescriptionGraph,forNode:Node):void{
  this.#tableau.tableauMonitor?.existentialExpansionStarted?.(existential,forNode);
  const em=this.#tableau.extensionManager,graph=existential.descriptionGraph;this.index(graph);
  const sourceDependency=em.getTupleDependencySet([existential,forNode]);if(sourceDependency===null)throw new TypeError('Graph existential has no source assertion');let dependency:DependencySet=sourceDependency;
  const nodes=Array.from({length:graph.getNumberOfVertices()},(_value,vertex)=>vertex===existential.vertex?forNode:this.#tableau.createNewGraphNode(forNode.getClusterAnchor(),dependency));
  em.addTuple([graph,...nodes],dependency,true);
  for(let vertex=0;vertex<nodes.length;vertex++){const node=nodes[vertex]!;dependency=node.addCanonicalNodeDependencySet(dependency);nodes[vertex]=node.getCanonicalNode();}
  for(let vertex=0;vertex<nodes.length;vertex++)em.addConceptAssertion(graph.getAtomicConceptForVertex(vertex),nodes[vertex]!,dependency,true);
  for(let index=0;index<graph.getNumberOfEdges();index++){const edge=graph.getEdge(index);em.addRoleAssertion(edge.atomicRole,nodes[edge.fromVertex]!,nodes[edge.toVertex]!,dependency,true);}
  this.#tableau.tableauMonitor?.existentialExpansionFinished?.(existential,forNode);
 }
 destroyNode(node:Node):void{this.#occurrences.delete(node);}
}
