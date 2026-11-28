// Reference: HermiT tableau/TupleTableFullIndex.java; LGPL-3.0-or-later.
import {TupleIndex} from './TupleIndex.mjs';
import {TupleTable} from './TupleTable.mjs';
export class TupleTableFullIndex<Component>{
  readonly #table:TupleTable<Component>;readonly #index:TupleIndex<Component>;
  constructor(table:TupleTable<Component>,indexedArity:number){if(!Number.isSafeInteger(indexedArity)||indexedArity<0||indexedArity>table.arity)throw new RangeError('Invalid indexed arity');this.#table=table;this.#index=new TupleIndex(Array.from({length:indexedArity},(_value,index)=>index),value=>value);}
  addTuple(tuple:readonly Component[],tentativeTupleIndex:number):number{return this.#index.addTuple(tuple,tentativeTupleIndex);}
  getTupleIndex(tuple:readonly Component[]):number{return this.#index.getTupleIndex(tuple);}
  removeTuple(tupleIndex:number):boolean{const tuple=this.#table.getTuple(tupleIndex);if(this.#index.getTupleIndex(tuple)!==tupleIndex)return false;return this.#index.removeTuple(tuple)===tupleIndex;}
  clear():void{this.#index.clear();}
}
