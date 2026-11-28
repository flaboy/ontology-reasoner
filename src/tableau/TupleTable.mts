// Reference: HermiT tableau/TupleTable.java; LGPL-3.0-or-later.
export class TupleTable<Component>{
  readonly arity:number;readonly #tuples:Component[][]=[];
  constructor(arity:number){if(!Number.isSafeInteger(arity)||arity<0)throw new RangeError('Invalid tuple arity');this.arity=arity;}
  getFirstFreeTupleIndex():number{return this.#tuples.length;}
  addTuple(tuple:readonly Component[]):number{if(tuple.length!==this.arity)throw new RangeError('Tuple arity mismatch');const index=this.#tuples.length;this.#tuples.push([...tuple]);return index;}
  getTuple(index:number):readonly Component[]{const tuple=this.#tuples[index];if(tuple===undefined)throw new RangeError('Unknown tuple index');return tuple;}
  getTupleObject(index:number,position:number):Component{const value=this.getTuple(index)[position];if(value===undefined)throw new RangeError('Unknown tuple position');return value;}
  truncate(firstFreeTupleIndex:number):void{if(!Number.isSafeInteger(firstFreeTupleIndex)||firstFreeTupleIndex<0||firstFreeTupleIndex>this.#tuples.length)throw new RangeError('Invalid tuple truncation');this.#tuples.length=firstFreeTupleIndex;}
  clear():void{this.#tuples.length=0;}
}
