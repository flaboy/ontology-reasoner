// HermiT DescriptionGraph/ExistsDescriptionGraph; LGPL-3.0-or-later.
import {DLPredicate} from './DLPredicate.mjs';
import type {AtomicConcept,AtomicRole} from './DLPredicate.mjs';
import {createAtom} from './Atom.mjs';
import {createDLClause} from './DLClause.mjs';
import type {DLClause} from './DLClause.mjs';
import {createVariable} from './Term.mjs';
export class DescriptionGraphEdge {
 readonly atomicRole:AtomicRole;readonly fromVertex:number;readonly toVertex:number;
 constructor(atomicRole:AtomicRole,fromVertex:number,toVertex:number){this.atomicRole=atomicRole;this.fromVertex=fromVertex;this.toVertex=toVertex;}
 getAtomicRole():AtomicRole{return this.atomicRole;}
 getFromVertex():number{return this.fromVertex;}
 getToVertex():number{return this.toVertex;}
 equals(other:unknown):boolean{return other instanceof DescriptionGraphEdge&&this.atomicRole===other.atomicRole&&this.fromVertex===other.fromVertex&&this.toVertex===other.toVertex;}
}
export class DescriptionGraph extends DLPredicate<'DescriptionGraph'> {
 readonly name:string;readonly #vertices:readonly AtomicConcept[];readonly #edges:readonly DescriptionGraphEdge[];readonly #startConcepts:ReadonlySet<AtomicConcept>;
 constructor(name:string,atomicConceptsByVertices:readonly AtomicConcept[],edges:readonly DescriptionGraphEdge[],startConcepts:ReadonlySet<AtomicConcept>){
  super('DescriptionGraph');this.name=name;this.#vertices=atomicConceptsByVertices.slice();this.#edges=edges.slice();this.#startConcepts=new Set(startConcepts);
  for(const edge of edges)for(const vertex of [edge.fromVertex,edge.toVertex])this.getAtomicConceptForVertex(vertex);
 }
 getName():string{return this.name;}
 override getArity():number{return this.#vertices.length;}
 getAtomicConceptForVertex(vertex:number):AtomicConcept{const value=Number.isInteger(vertex)?this.#vertices[vertex]:undefined;if(value===undefined)throw new RangeError('Invalid description graph vertex');return value;}
 getNumberOfVertices():number{return this.#vertices.length;}
 getNumberOfEdges():number{return this.#edges.length;}
 getEdge(index:number):DescriptionGraphEdge{const value=Number.isInteger(index)?this.#edges[index]:undefined;if(value===undefined)throw new RangeError('Invalid description graph edge');return value;}
 getStartConcepts():Set<AtomicConcept>{return new Set(this.#startConcepts);}
 produceStartDLClauses(result:DLClause[]|Set<DLClause>):void{
  const x=createVariable('X');for(const start of this.#startConcepts){const head=this.#vertices.flatMap((concept,vertex)=>concept===start?[createAtom(ExistsDescriptionGraph.create(this,vertex),x)]:[]),clause=createDLClause(head,[createAtom(start,x)]);if(result instanceof Set)result.add(clause);else result.push(clause);}
 }
 override toString():string{return this.name;}
 getTextRepresentation():string{return '[\n'+this.#vertices.map((concept,vertex)=>'   '+vertex+' --> '+concept.iri+'\n').join('')+'\n'+this.#edges.map(edge=>'  '+edge.fromVertex+' -- '+edge.atomicRole.iri+' --> '+edge.toVertex+'\n').join('')+'\n'+[...this.#startConcepts].map(concept=>'  '+concept.iri+'\n').join('')+']';}
}
const existentials=new WeakMap<DescriptionGraph,Map<number,ExistsDescriptionGraph>>();
export class ExistsDescriptionGraph extends DLPredicate<'ExistsDescriptionGraph'> {
 readonly descriptionGraph:DescriptionGraph;readonly vertex:number;
 private constructor(graph:DescriptionGraph,vertex:number){super('ExistsDescriptionGraph');graph.getAtomicConceptForVertex(vertex);this.descriptionGraph=graph;this.vertex=vertex;}
 static create(graph:DescriptionGraph,vertex:number):ExistsDescriptionGraph{let cache=existentials.get(graph);if(cache===undefined){cache=new Map();existentials.set(graph,cache);}let result=cache.get(vertex);if(result===undefined){result=new ExistsDescriptionGraph(graph,vertex);cache.set(vertex,result);}return result;}
 getDescriptionGraph():DescriptionGraph{return this.descriptionGraph;}
 getVertex():number{return this.vertex;}
 isAlwaysTrue():boolean{return false;}
 isAlwaysFalse():boolean{return false;}
 override toString():string{return 'exists('+this.descriptionGraph.name+'|'+this.vertex+')';}
}
