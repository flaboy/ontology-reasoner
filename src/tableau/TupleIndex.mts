// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076,
// tableau/TupleIndex.java; LGPL-3.0-or-later. Native Map replaces hash buckets.
// Only proper prefixes own maps; a terminal tuple is its numeric table offset.
interface TrieBranch<K>{readonly children:Map<K,TrieBranch<K>|number>}
function branch<K>():TrieBranch<K>{return {children:new Map()};}
export class TupleIndex<Component,Key=Component>{
  readonly #sequence:readonly number[];readonly #key:(value:Component)=>Key;
  #root=branch<Key>();#emptyTupleIndex=-1;
  constructor(indexingSequence:readonly number[],key:(value:Component)=>Key){
    if(indexingSequence.some(value=>!Number.isSafeInteger(value)||value<0)||new Set(indexingSequence).size!==indexingSequence.length)throw new RangeError('Invalid tuple indexing sequence');
    this.#sequence=[...indexingSequence];this.#key=key;
  }
  #component(tuple:readonly Component[],position:number):Component{const value=tuple[position];if(value===undefined)throw new RangeError('Missing tuple component');return value;}
  addTuple(tuple:readonly Component[],potentialTupleIndex:number):number{
    if(!Number.isSafeInteger(potentialTupleIndex)||potentialTupleIndex<0)throw new RangeError('Invalid tuple index');
    if(this.#sequence.length===0){if(this.#emptyTupleIndex===-1)this.#emptyTupleIndex=potentialTupleIndex;return this.#emptyTupleIndex;}
    let current=this.#root;
    for(const [depth,position]of this.#sequence.entries()){
      const key=this.#key(this.#component(tuple,position));let next=current.children.get(key);
      if(depth===this.#sequence.length-1){
        if(next===undefined){current.children.set(key,potentialTupleIndex);return potentialTupleIndex;}
        if(typeof next!=='number')throw new Error('Tuple trie terminal is not an index');
        return next;
      }
      if(next===undefined){next=branch<Key>();current.children.set(key,next);}
      if(typeof next==='number')throw new Error('Tuple trie prefix is not a branch');current=next;
    }
    throw new Error('Tuple trie insertion failed');
  }
  getTupleIndex(tuple:readonly Component[]):number{
    if(this.#sequence.length===0)return this.#emptyTupleIndex;
    let current:TrieBranch<Key>|number=this.#root;
    for(const position of this.#sequence){
      if(typeof current==='number')throw new Error('Tuple trie prefix is not a branch');
      const next=current.children.get(this.#key(this.#component(tuple,position)));if(next===undefined)return -1;current=next;
    }
    if(typeof current!=='number')throw new Error('Tuple trie terminal is not an index');return current;
  }
  removeTuple(tuple:readonly Component[]):number{
    if(this.#sequence.length===0){const previous=this.#emptyTupleIndex;this.#emptyTupleIndex=-1;return previous;}
    let current:TrieBranch<Key>|number=this.#root;const path:{parent:TrieBranch<Key>;key:Key;child:TrieBranch<Key>|number}[]=[];
    for(const position of this.#sequence){
      if(typeof current==='number')throw new Error('Tuple trie prefix is not a branch');
      const key=this.#key(this.#component(tuple,position)),child=current.children.get(key);if(child===undefined)return -1;
      path.push({parent:current,key,child});current=child;
    }
    if(typeof current!=='number')throw new Error('Tuple trie terminal is not an index');
    for(let index=path.length-1;index>=0;index--){
      const edge=path[index];if(edge===undefined)throw new Error('Missing tuple trie path');
      if(typeof edge.child!=='number'&&edge.child.children.size!==0)break;edge.parent.children.delete(edge.key);
    }
    return current;
  }
  /** Bind the leading indexed positions using values selected from the caller's buffer. */
  *retrieve(bindings:readonly Component[],selectionIndices:readonly number[]):Generator<number,void,unknown>{
    if(selectionIndices.length>this.#sequence.length)throw new RangeError('Too many tuple bindings');
    if(this.#sequence.length===0){if(this.#emptyTupleIndex!==-1)yield this.#emptyTupleIndex;return;}
    let current:TrieBranch<Key>|number=this.#root;
    for(const position of selectionIndices){
      if(typeof current==='number')throw new Error('Tuple trie prefix is not a branch');
      const next=current.children.get(this.#key(this.#component(bindings,position)));if(next===undefined)return;current=next;
    }
    const pending=[current];while(pending.length){
      const entry=pending.pop();if(entry===undefined)throw new Error('Missing tuple retrieval node');
      if(typeof entry==='number')yield entry;else for(const child of entry.children.values())pending.push(child);
    }
  }
  clear():void{this.#root=branch<Key>();this.#emptyTupleIndex=-1;}
}
