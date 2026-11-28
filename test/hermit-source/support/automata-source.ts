// String labels are encoded as native role symbols, not interpreted as regular
// expressions. Reachability, closure, transformations and acceptance use the
// production RoleAutomaton that also constructs role inclusion automata.
import assert from 'node:assert/strict';
import {RoleAutomaton,AutomatonState} from '../../../lib/structural/RoleAutomaton.mjs';
import {objectProperty,iriString} from '../../../lib/owl/OWLExpressions.mjs';
export class SourceConcurrentModificationError extends Error{}
export class SourceNoSuchElementError extends Error{}
export class SourceAutomataSet<T> implements Iterable<T>{
  readonly #values:()=>ReadonlySet<T>;readonly #add:(value:T)=>void;readonly #remove:(value:T)=>boolean;
  constructor(values:()=>ReadonlySet<T>,add:(value:T)=>void,remove:(value:T)=>boolean){this.#values=values;this.#add=add;this.#remove=remove;}
  static owned<T>(values:Iterable<T>=[]):SourceAutomataSet<T>{const set=new Set(values);return new SourceAutomataSet(()=>set,value=>{set.add(value);},value=>set.delete(value));}
  [Symbol.iterator]():SetIterator<T>{return this.#values().values();}
  add(value:T):void{this.#add(value);}remove(value:T):boolean{return this.#remove(value);}
  addAll(values:Iterable<T>):void{for(const value of values)this.add(value);}
  removeAll(values:Iterable<T>):void{for(const value of [...values])this.remove(value);}
  retainAll(values:SourceAutomataSet<T>):void{for(const value of [...this])if(!values.contains(value))this.remove(value);}
  clear():void{for(const value of [...this])this.remove(value);}
  contains(value:T):boolean{return this.#values().has(value);}
  containsAll(values:Iterable<T>):boolean{for(const value of values)if(!this.contains(value))return false;return true;}
  size():number{return this.#values().size;}isEmpty():boolean{return this.size()===0;}
  equals(other:{size:()=>number;[Symbol.iterator]:()=>Iterator<unknown>}):boolean{if(this.size()!==other.size())return false;const values=new Set<unknown>(this);for(const value of other)if(!values.has(value))return false;return true;}
  iterator():{hasNext:()=>boolean;next:()=>T}{
    const snapshot=[...this],owner=this;let index=0;
    const check=()=>{const current=owner.#values();if(current.size!==snapshot.length||snapshot.some(value=>!current.has(value)))throw new SourceConcurrentModificationError('State set modified while iterating');};
    return {hasNext:()=>index<snapshot.length,next:()=>{check();const value=snapshot[index++];if(value===undefined)throw new SourceNoSuchElementError('State iterator exhausted');return value;}};
  }
}
export class SourceAutomatonState{
  readonly native:AutomatonState;constructor(native:AutomatonState){this.native=native;}
  isInitial():boolean{return this.native.initial;}isTerminal():boolean{return this.native.terminal;}
}
export class SourceTransition{
  readonly start:SourceAutomatonState;readonly end:SourceAutomatonState;readonly #label:string|null;
  constructor(start:SourceAutomatonState,label:string|null,end:SourceAutomatonState){this.start=start;this.end=end;this.#label=label;}
  label():string|null{return this.#label;}
}
const labelPrefix='urn:hermit-source:automaton-label:';
function decodeLabel(value:Parameters<typeof iriString>[0]):string{const iri=iriString(value);if(iri===null||!iri.startsWith(labelPrefix))throw new TypeError('Invalid automaton label');return decodeURIComponent(iri.slice(labelPrefix.length));}
export function sourceAutomataStateAt(states:readonly SourceAutomatonState[],index:number):SourceAutomatonState{const state=states[index];if(state===undefined)throw new RangeError('Missing fixture state');return state;}
export class SourceAutomaton{
  readonly native:RoleAutomaton;readonly #states=new Map<AutomatonState,SourceAutomatonState>();
  readonly #named=new Map<string,SourceAutomatonState>();
  constructor(native=new RoleAutomaton()){this.native=native;}
  #state(value:AutomatonState):SourceAutomatonState{const known=this.#states.get(value);if(known)return known;const result=new SourceAutomatonState(value);this.#states.set(value,result);return result;}
  addState(initial:boolean,terminal:boolean):SourceAutomatonState{return this.#state(this.native.addState(initial,terminal));}
  state(label:string):SourceAutomatonState{const known=this.#named.get(label);if(known)return known;const value=this.addState(false,false);this.#named.set(label,value);return value;}
  addTransition(transition:SourceTransition,_ignored:null):void{this.native.addTransition(transition.start.native,transition.label()===null?null:objectProperty(labelPrefix+encodeURIComponent(transition.label()??'')),transition.end.native);}
  #view(provider:()=>ReadonlySet<AutomatonState>):SourceAutomataSet<SourceAutomatonState>{return new SourceAutomataSet(()=>new Set([...provider()].map(value=>this.#state(value))),()=>{throw new TypeError('Create states through the automaton');},value=>this.native.removeState(value.native));}
  states():SourceAutomataSet<SourceAutomatonState>{return this.#view(()=>this.native.states());}
  initials():SourceAutomataSet<SourceAutomatonState>{return this.#view(()=>this.native.initials());}
  terminals():SourceAutomataSet<SourceAutomatonState>{return this.#view(()=>this.native.terminals());}
  accessibleStates():SourceAutomataSet<SourceAutomatonState>{return SourceAutomataSet.owned([...this.native.accessibleStates()].map(value=>this.#state(value)));}
  coAccessibleStates():SourceAutomataSet<SourceAutomatonState>{return SourceAutomataSet.owned([...this.native.coAccessibleStates()].map(value=>this.#state(value)));}
  accessibleAndCoAccessibleStates():SourceAutomataSet<SourceAutomatonState>{return SourceAutomataSet.owned([...this.native.accessibleAndCoAccessibleStates()].map(value=>this.#state(value)));}
  getStateFactory():{stateSet:()=>SourceAutomataSet<SourceAutomatonState>}{return {stateSet:()=>SourceAutomataSet.owned<SourceAutomatonState>()};}
  alphabet():SourceAutomataSet<string|null>{return SourceAutomataSet.owned(this.native.transitions().map(value=>value.label===null?null:decodeLabel(value.label)));}
  delta():SourceAutomataSet<SourceTransition>{return SourceAutomataSet.owned(this.native.transitions().map(value=>new SourceTransition(this.#state(value.start),value.label===null?null:decodeLabel(value.label),this.#state(value.end))));}
  epsilonClosure(values:Iterable<SourceAutomatonState>):SourceAutomataSet<SourceAutomatonState>{return SourceAutomataSet.owned([...this.native.epsilonClosure(new Set([...values].map(value=>value.native)))].map(value=>this.#state(value)));}
}
export const sourceEpsilonToolBox={epsilonClosure:(values:Iterable<SourceAutomatonState>,automaton:SourceAutomaton)=>automaton.epsilonClosure(values)};
export class SourceEpsilonRemover{transform(value:SourceAutomaton):SourceAutomaton{return new SourceAutomaton(value.native.withoutEpsilon());}}
export class SourceAutomatonReducer{transform(value:SourceAutomaton):SourceAutomaton{return new SourceAutomaton(value.native.reduced());}}
export class SourceAutomatonStar{transform(value:SourceAutomaton):SourceAutomaton{return new SourceAutomaton(value.native.kleeneStar());}}
export class SourceContainsEpsilon{test(value:SourceAutomaton):boolean{return value.native.accepts([]);}}
export function sourceAutomataFixture(classId:string):{automaton:SourceAutomaton;ss:SourceAutomatonState[];a:SourceAutomaton}{
  const automaton=new SourceAutomaton(),ss:SourceAutomatonState[]=[],a=new SourceAutomaton();
  if(classId==='rationals.AutomatonTest'){
    for(let index=0;index<5;index++)ss.push(automaton.addState(index===0,index===4));
    for(const [from,label,to]of [[0,'a',0],[0,'b',1],[1,'b',0],[1,'a',2],[2,'b',3],[2,'a',1],[3,'a',2],[3,'b',4],[4,'b',0],[4,'a',4]] as const){const start=ss[from],end=ss[to];if(!start||!end)throw new TypeError('Incomplete fixture states');automaton.addTransition(new SourceTransition(start,label,end),null);}
  }else if(classId==='rationals.StateFactoryTest')for(let index=0;index<5000;index++)a.addState(index%500===0,index%600===0);
  else if(classId==='rationals.transformations.StarTest'){const first=automaton.addState(true,false),middle=automaton.addState(false,false),last=automaton.addState(false,true);automaton.addTransition(new SourceTransition(first,'a',middle),null);automaton.addTransition(new SourceTransition(middle,'b',last),null);}
  return {automaton,ss,a};
}
export function sourceAssertNoEpsilon(values:Iterable<SourceTransition>):void{for(const value of values)assert.notEqual(value.label(),null);}
