// HermiT UnionDependencySet, LGPL-3.0-or-later: mutable union of borrowed constituents.
import {dependencySetFrom} from './DependencySet.mjs';
import type {DependencySet} from './DependencySet.mjs';
export class UnionDependencySet {
  readonly dependencySets:(DependencySet|UnionDependencySet|null)[];
  numberOfConstituents:number;
  constructor(numberOfConstituents:number){
    if(!Number.isSafeInteger(numberOfConstituents)||numberOfConstituents<0)throw new RangeError('Invalid constituent count');
    this.numberOfConstituents=numberOfConstituents;this.dependencySets=new Array<DependencySet|UnionDependencySet|null>(numberOfConstituents).fill(null);
  }
  private constituents():readonly (DependencySet|UnionDependencySet)[]{
    const result:(DependencySet|UnionDependencySet)[]=[];
    for(let index=0;index<this.numberOfConstituents;index++){const set=this.dependencySets[index];if(set===null||set===undefined)throw new TypeError('Union dependency constituent is not initialized');if(set===this)throw new TypeError('Union dependency cannot contain itself');result.push(set);}
    return result;
  }
  get levels():readonly number[]{return dependencySetFrom(this.constituents().flatMap(set=>set.levels)).levels;}
  get isPermanent():boolean{return this.isEmpty();}
  contains(level:number):boolean{return this.constituents().some(set=>set.contains(level));}
  maximum():number{return Math.max(-1,...this.constituents().map(set=>set.maximum()));}
  isEmpty():boolean{return this.constituents().every(set=>set.isEmpty());}
  clearConstituents():void{this.dependencySets.fill(null);this.numberOfConstituents=0;}
  addConstituent(set:DependencySet|UnionDependencySet):void{if(set===this)throw new TypeError('Union dependency cannot contain itself');this.dependencySets[this.numberOfConstituents++]=set;}
}
