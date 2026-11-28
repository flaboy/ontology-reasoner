// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076,
// tableau/TupleIndex.java; LGPL-3.0-or-later. Native Map replaces hash buckets.
interface TrieNode<K>{readonly children:Map<K,TrieNode<K>>;tupleIndex:number|null}
function node<K>():TrieNode<K>{return {children:new Map(),tupleIndex:null};}
export class TupleIndex<Component,Key=Component>{
  readonly #sequence:readonly number[];readonly #key:(value:Component)=>Key;
  #root=node<Key>();
  constructor(indexingSequence:readonly number[],key:(value:Component)=>Key){
    if(indexingSequence.some(value=>!Number.isSafeInteger(value)||value<0)||new Set(indexingSequence).size!==indexingSequence.length)throw new RangeError('Invalid tuple indexing sequence');
    this.#sequence=[...indexingSequence];this.#key=key;
  }
  #component(tuple:readonly Component[],position:number):Component{const value=tuple[position];if(value===undefined)throw new RangeError('Missing tuple component');return value;}
  #leaf(tuple:readonly Component[],create:boolean):TrieNode<Key>|null{
    let current=this.#root;
    for(const position of this.#sequence){const key=this.#key(this.#component(tuple,position));let next=current.children.get(key);if(next===undefined){if(!create)return null;next=node<Key>();current.children.set(key,next);}current=next;}
    return current;
  }
  addTuple(tuple:readonly Component[],potentialTupleIndex:number):number{
    if(!Number.isSafeInteger(potentialTupleIndex)||potentialTupleIndex<0)throw new RangeError('Invalid tuple index');
    const leaf=this.#leaf(tuple,true);if(leaf===null)throw new Error('Tuple trie insertion failed');
    if(leaf.tupleIndex===null)leaf.tupleIndex=potentialTupleIndex;return leaf.tupleIndex;
  }
  getTupleIndex(tuple:readonly Component[]):number{return this.#leaf(tuple,false)?.tupleIndex??-1;}
  removeTuple(tuple:readonly Component[]):number{
    let current=this.#root;const path:{parent:TrieNode<Key>;key:Key;child:TrieNode<Key>}[]=[];
    for(const position of this.#sequence){const key=this.#key(this.#component(tuple,position)),child=current.children.get(key);if(child===undefined)return -1;path.push({parent:current,key,child});current=child;}
    const previous=current.tupleIndex;if(previous===null)return -1;current.tupleIndex=null;
    for(let index=path.length-1;index>=0;index--){const edge=path[index];if(edge===undefined)throw new Error('Missing tuple trie path');if(edge.child.tupleIndex!==null||edge.child.children.size!==0)break;edge.parent.children.delete(edge.key);}
    return previous;
  }
  /** Bind the leading indexed positions using values selected from the caller's buffer. */
  *retrieve(bindings:readonly Component[],selectionIndices:readonly number[]):Generator<number,void,unknown>{
    if(selectionIndices.length>this.#sequence.length)throw new RangeError('Too many tuple bindings');
    let current=this.#root;
    for(const position of selectionIndices){const next=current.children.get(this.#key(this.#component(bindings,position)));if(next===undefined)return;current=next;}
    const pending=[current];while(pending.length){const entry=pending.pop();if(entry===undefined)throw new Error('Missing tuple retrieval node');if(entry.tupleIndex!==null)yield entry.tupleIndex;for(const child of entry.children.values())pending.push(child);}
  }
  clear():void{this.#root=node<Key>();}
}
