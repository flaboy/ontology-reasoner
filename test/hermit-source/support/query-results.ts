// OWLAPI stream spelling on top of the real fork result containers.
import type {PropertyNode,PropertyNodeSet} from './property-results.ts';
import type {Reasoner} from './model-factory.ts';
import {EngineContractMismatchError} from './model-factory.ts';
export interface ResultNode extends PropertyNode {
  contains:(value:unknown)=>boolean;isEmpty:()=>boolean;getSize:()=>number;getRepresentativeElement:()=>unknown;
}
export interface ResultNodeSet extends PropertyNodeSet {
  getFlattened:()=>Set<unknown>;containsEntity:(value:unknown)=>boolean;isEmpty:()=>boolean;
}
export class JavaStream<T> {
  private consumed=false;
  private readonly values:Iterable<T>;
  constructor(values:Iterable<T>){this.values=values;}
  count():number {
    if(this.consumed)throw new Error('stream has already been consumed');
    this.consumed=true;let count=0;for(const _value of this.values){void _value;count++;}return count;
  }
}
export class SourceNode {
  private readonly actual:ResultNode;
  constructor(actual:ResultNode|ResultNodeSet|null|undefined){
    if(!actual||!('getEntities' in actual))throw new EngineContractMismatchError('HermiT source requires Node; fork returned '+(actual&&'getFlattened' in actual?'NodeSet':'a different result shape'));
    this.actual=actual;
  }
  getEntities():Set<unknown>{return this.actual.getEntities();}
  entities():JavaStream<unknown>{return new JavaStream(this.actual.getEntities());}
  contains(value:unknown):boolean{return this.actual.contains(value);}
  isEmpty():boolean{return this.actual.isEmpty();}
  getSize():number{return this.actual.getSize();}
  getRepresentativeElement():unknown{return this.actual.getRepresentativeElement();}
}
export class SourceNodeSet {
  private readonly actual:ResultNodeSet;
  constructor(actual:ResultNodeSet){this.actual=actual;}
  getFlattened():Set<unknown>{return this.actual.getFlattened();}
  getNodes():Set<PropertyNode>{return this.actual.getNodes();}
  entities():JavaStream<unknown>{return new JavaStream(this.actual.getFlattened());}
  nodes():JavaStream<PropertyNode>{return new JavaStream(this.actual.getNodes());}
  containsEntity(value:unknown):boolean{return this.actual.containsEntity(value);}
  isEmpty():boolean{return this.actual.isEmpty();}
}
export const nodeSetQueries=['getSuperClasses','getSubClasses','getDisjointClasses','getSuperObjectProperties','getSubObjectProperties','getSuperDataProperties','getSubDataProperties','getTypes','getInstances','getDifferentIndividuals','getObjectPropertyValues'] as const;
export const nodeQueries=['getEquivalentClasses','getEquivalentObjectProperties','getEquivalentDataProperties','getInverseObjectProperties','getSameIndividuals','getUnsatisfiableClasses'] as const;
type NodeSetQuery=typeof nodeSetQueries[number];
type NodeQuery=typeof nodeQueries[number];
export type SourceReasoner=Omit<Reasoner,NodeSetQuery|NodeQuery>&
  {[K in NodeSetQuery]:(...args:Parameters<Reasoner[K]>)=>SourceNodeSet}&
  {[K in NodeQuery]:(...args:Parameters<Reasoner[K]>)=>SourceNode};
