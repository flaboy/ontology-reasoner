// OWLAPI stream spelling on top of the real fork result containers.
import type {PropertyNode,PropertyNodeSet} from './property-results.ts';
import type {Reasoner} from './model-factory.ts';
import {EngineContractMismatchError} from './model-factory.ts';
export interface ResultNode extends PropertyNode {
  contains:(value:unknown)=>boolean;isEmpty:()=>boolean;getSize:()=>number;getRepresentativeElement:()=>unknown;
}
export interface ResultNodeSet extends PropertyNodeSet {
  getNodes:()=>Set<ResultNode>;
  getFlattened:()=>Set<unknown>;containsEntity:(value:unknown)=>boolean;isEmpty:()=>boolean;
}
export class JavaSet<T> extends Set<T>{isEmpty():boolean{return this.size===0;}}
export class JavaOptional<T> {
  readonly #value:T|undefined;
  constructor(value:T|undefined){this.#value=value;}
  isPresent():boolean{return this.#value!==undefined;}
  get():T{if(this.#value===undefined)throw new Error('No value present');return this.#value;}
  orElse(fallback:T):T{return this.#value===undefined?fallback:this.#value;}
}
export class JavaStream<T> {
  private consumed=false;
  private readonly values:Iterable<T>;
  constructor(values:Iterable<T>){this.values=values;}
  [Symbol.iterator]():Iterator<T,undefined>{if(this.consumed)throw new Error('stream has already been consumed');this.consumed=true;const values=this.values;return (function*():Generator<T,undefined,unknown>{yield* values;return undefined;})();}
  count():number{let count=0;for(const _value of this){void _value;count++;}return count;}
  collect(collector:'set'):JavaSet<T>;
  collect(collector:'list'):T[];
  collect(collector:'set'|'list'):JavaSet<T>|T[]{const values=[...this];return collector==='set'?new JavaSet(values):values;}
  toArray():T[]{return [...this];}
  forEach(operation:(value:T)=>void):void{for(const value of this)operation(value);}
  findAny():JavaOptional<T>{const next=this[Symbol.iterator]().next();return new JavaOptional(next.done?undefined:next.value);}
  findFirst():JavaOptional<T>{return this.findAny();}
  allMatch(predicate:(value:T)=>boolean):boolean{for(const value of this)if(!predicate(value))return false;return true;}
  anyMatch(predicate:(value:T)=>boolean):boolean{for(const value of this)if(predicate(value))return true;return false;}
  filter(predicate:(value:T)=>boolean):JavaStream<T>{const source=this[Symbol.iterator]();return new JavaStream((function*(){for(let item=source.next();!item.done;item=source.next())if(predicate(item.value))yield item.value;})());}
  map<U>(operation:(value:T)=>U):JavaStream<U>{const source=this[Symbol.iterator]();return new JavaStream((function*(){for(let item=source.next();!item.done;item=source.next())yield operation(item.value);})());}
  flatMap<U>(operation:(value:T)=>Iterable<U>):JavaStream<U>{const source=this[Symbol.iterator]();return new JavaStream((function*(){for(let item=source.next();!item.done;item=source.next())yield* operation(item.value);})());}
  distinct():JavaStream<T>{const source=this[Symbol.iterator]();return new JavaStream((function*(){const seen=new Set<T>();for(let item=source.next();!item.done;item=source.next())if(!seen.has(item.value)){seen.add(item.value);yield item.value;}})());}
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
  isSingleton():boolean{return this.actual.getFlattened().size===1;}
  getNodes():Set<ResultNode>{return this.actual.getNodes();}
  entities():JavaStream<unknown>{return new JavaStream(this.actual.getFlattened());}
  nodes():JavaStream<SourceNode>{return new JavaStream([...this.actual.getNodes()].map(node=>new SourceNode(node)));}
  containsEntity(value:unknown):boolean{return this.actual.containsEntity(value);}
  isEmpty():boolean{return this.actual.isEmpty();}
}
export const nodeSetQueries=['getDisjointObjectProperties','getSuperClasses','getSubClasses','getDisjointClasses','getSuperObjectProperties','getSubObjectProperties','getSuperDataProperties','getSubDataProperties','getTypes','getInstances','getDifferentIndividuals','getObjectPropertyValues','getObjectPropertyDomains','getObjectPropertyRanges','getDataPropertyDomains'] as const;
export const nodeQueries=['getEquivalentClasses','getEquivalentObjectProperties','getEquivalentDataProperties','getInverseObjectProperties','getSameIndividuals','getUnsatisfiableClasses'] as const;
type NodeSetQuery=typeof nodeSetQueries[number];
type NodeQuery=typeof nodeQueries[number];
export type SourceReasoner=Omit<Reasoner,NodeSetQuery|NodeQuery>&
  {[K in NodeSetQuery]:(...args:Parameters<Reasoner[K]>)=>SourceNodeSet}&
  {[K in NodeQuery]:(...args:Parameters<Reasoner[K]>)=>SourceNode};
