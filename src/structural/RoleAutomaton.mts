import type {ObjectPropertyExpression} from '../owl/OWLExpressions.mjs';
import {inversePropertyOf, structuralKey} from '../owl/OWLExpressions.mjs';

/** Native NFA operations used by HermiT's role-automaton construction. */
export class AutomatonState {
  declare private readonly stateIdentity: void;
  readonly index: number;
  readonly initial: boolean;
  readonly terminal: boolean;
  constructor(index: number, initial: boolean, terminal: boolean) {
    this.index = index; this.initial = initial; this.terminal = terminal;
  }
}
export interface RoleTransition {
  readonly start: AutomatonState;
  readonly label: ObjectPropertyExpression | null;
  readonly end: AutomatonState;
}
export class RoleAutomaton {
  private readonly allStates = new Set<AutomatonState>();
  private readonly initialStates = new Set<AutomatonState>();
  private readonly terminalStates = new Set<AutomatonState>();
  private readonly transitionsByKey = new Map<string, RoleTransition>();
  private readonly outgoing = new Map<AutomatonState, RoleTransition[]>();
  private nextStateIndex=0;

  addState(initial = false, terminal = false): AutomatonState {
    const state = new AutomatonState(this.nextStateIndex++, initial, terminal);
    this.allStates.add(state); this.outgoing.set(state, []);
    if (initial) this.initialStates.add(state);
    if (terminal) this.terminalStates.add(state);
    return state;
  }
  states(): ReadonlySet<AutomatonState> { return this.allStates; }
  initials(): ReadonlySet<AutomatonState> { return this.initialStates; }
  terminals(): ReadonlySet<AutomatonState> { return this.terminalStates; }
  removeState(state:AutomatonState):boolean {
    if(!this.allStates.delete(state))return false;
    this.initialStates.delete(state);this.terminalStates.delete(state);this.outgoing.delete(state);
    for(const [key,transition]of this.transitionsByKey)if(transition.start===state||transition.end===state)this.transitionsByKey.delete(key);
    for(const [start,transitions]of this.outgoing)this.outgoing.set(start,transitions.filter(transition=>transition.end!==state));
    return true;
  }
  accessibleStates():Set<AutomatonState>{return this.reachable(this.initialStates,false);}
  coAccessibleStates():Set<AutomatonState>{return this.reachable(this.terminalStates,true);}
  accessibleAndCoAccessibleStates():Set<AutomatonState>{const reverse=this.coAccessibleStates();return new Set([...this.accessibleStates()].filter(state=>reverse.has(state)));}
  private reachable(seeds:ReadonlySet<AutomatonState>,reverse:boolean):Set<AutomatonState>{
    const reached=new Set(seeds),pending=[...seeds],links=new Map<AutomatonState,AutomatonState[]>();
    for(const transition of this.transitions()){const from=reverse?transition.end:transition.start,to=reverse?transition.start:transition.end,values=links.get(from)??[];values.push(to);links.set(from,values);}
    for(let index=0;index<pending.length;index++){const state=pending[index];if(state===undefined)throw new TypeError('Incomplete state worklist');for(const next of links.get(state)??[])if(!reached.has(next)){reached.add(next);pending.push(next);}}
    return reached;
  }
  withoutEpsilon():RoleAutomaton{
    const target=new RoleAutomaton(),copies=new Map<AutomatonState,AutomatonState>();
    for(const state of this.allStates){const closure=this.epsilonClosure(new Set([state]));copies.set(state,target.addState(state.initial,[...closure].some(member=>member.terminal)));}
    for(const state of this.allStates)for(const member of this.epsilonClosure(new Set([state])))for(const transition of this.successors(member))if(transition.label!==null)for(const end of this.epsilonClosure(new Set([transition.end])))target.addTransition(mapped(copies,state),transition.label,mapped(copies,end));
    return target;
  }
  reduced():RoleAutomaton{
    const keep=this.accessibleAndCoAccessibleStates(),target=new RoleAutomaton(),copies=new Map<AutomatonState,AutomatonState>();
    for(const state of keep)copies.set(state,target.addState(state.initial,state.terminal));
    for(const transition of this.transitions())if(keep.has(transition.start)&&keep.has(transition.end))target.addTransition(mapped(copies,transition.start),transition.label,mapped(copies,transition.end));
    return target;
  }
  kleeneStar():RoleAutomaton{
    const target=this.clone(),initials=[...target.initials()],terminals=[...target.terminals()],empty=target.addState(true,true);
    for(const initial of initials){target.addTransition(empty,null,initial);for(const terminal of terminals)target.addTransition(terminal,null,initial);}
    return target;
  }
  /** A snapshot: connectors can add transitions while visiting the original ones. */
  transitions(): readonly RoleTransition[] { return [...this.transitionsByKey.values()]; }
  deltaFrom(start: AutomatonState, end: AutomatonState): readonly RoleTransition[] {
    this.requireState(start); this.requireState(end);
    return this.successors(start).filter(transition => transition.end === end);
  }
  addTransition(start: AutomatonState, label: ObjectPropertyExpression | null, end: AutomatonState): RoleTransition {
    this.requireState(start); this.requireState(end);
    const key = JSON.stringify([start.index, label === null ? null : structuralKey(label), end.index]);
    const existing = this.transitionsByKey.get(key);
    if (existing) return existing;
    const transition: RoleTransition = {start, label, end};
    this.transitionsByKey.set(key, transition); this.successors(start).push(transition);
    return transition;
  }
  clone(): RoleAutomaton {
    const target = new RoleAutomaton(), copied = new Map<AutomatonState, AutomatonState>();
    for (const state of this.allStates) copied.set(state, target.addState(state.initial, state.terminal));
    for (const transition of this.transitions()) target.addTransition(mapped(copied, transition.start), transition.label, mapped(copied, transition.end));
    return target;
  }
  /** Language execution for regression checks; loops are evaluated, never unrolled to a fixed depth. */
  accepts(word: readonly ObjectPropertyExpression[]): boolean {
    let states = this.epsilonClosure(this.initialStates);
    for (const role of word) {
      const key = structuralKey(role), next = new Set<AutomatonState>();
      for (const state of states) for (const transition of this.successors(state)) {
        if (transition.label !== null && structuralKey(transition.label) === key) next.add(transition.end);
      }
      states = this.epsilonClosure(next);
      if (states.size === 0) return false;
    }
    for (const state of states) if (this.terminalStates.has(state)) return true;
    return false;
  }
  epsilonClosure(input: ReadonlySet<AutomatonState>): Set<AutomatonState> {
    for(const state of input)this.requireState(state);
    const reached = new Set(input), pending = [...input];
    while (pending.length > 0) {
      const state = pending.pop()!;
      for (const transition of this.successors(state)) if (transition.label === null && !reached.has(transition.end)) {
        reached.add(transition.end); pending.push(transition.end);
      }
    }
    return reached;
  }
  private requireState(state: AutomatonState): void {
    if (!this.allStates.has(state)) throw new TypeError('Transition states must belong to their automaton');
  }
  private successors(state: AutomatonState): RoleTransition[] {
    const result = this.outgoing.get(state);
    if (result === undefined) throw new TypeError('State must belong to its automaton');
    return result;
  }
}
function mapped(states: ReadonlyMap<AutomatonState, AutomatonState>, state: AutomatonState): AutomatonState {
  const result = states.get(state);
  if (result === undefined) throw new TypeError('Automaton state mapping is incomplete');
  return result;
}
/** HermiT getDisjointUnion: copied states do not inherit endpoint flags. */
export function getDisjointUnion(target: RoleAutomaton, source: RoleAutomaton): Map<AutomatonState, AutomatonState> {
  const states = [...source.states()], transitions = source.transitions(), copied = new Map<AutomatonState, AutomatonState>();
  for (const state of states) copied.set(state, target.addState());
  for (const transition of transitions) target.addTransition(mapped(copied, transition.start), transition.label, mapped(copied, transition.end));
  return copied;
}
/** HermiT getMirroredCopy: reverse transitions and exchange initial/final states. */
export function getMirroredCopy(source: RoleAutomaton): RoleAutomaton {
  const mirror = new RoleAutomaton(), copied = new Map<AutomatonState, AutomatonState>();
  for (const state of source.states()) copied.set(state, mirror.addState(state.terminal, state.initial));
  for (const transition of source.transitions()) mirror.addTransition(mapped(copied, transition.end), transition.label === null ? null : inversePropertyOf(transition.label), mapped(copied, transition.start));
  return mirror;
}
export function singleInitial(automaton: RoleAutomaton): AutomatonState { return singleEndpoint(automaton.initials()); }
export function singleTerminal(automaton: RoleAutomaton): AutomatonState { return singleEndpoint(automaton.terminals()); }
function singleEndpoint(states: ReadonlySet<AutomatonState>): AutomatonState {
  const first = states.values().next();
  if (states.size !== 1 || first.done) throw new TypeError('Role automaton must have one endpoint of each kind');
  return first.value;
}
/** HermiT useStandardAutomataConnector retains the original transition. */
export function useStandardAutomataConnector(target: RoleAutomaton, source: RoleAutomaton, transition: RoleTransition): void {
  if (!target.states().has(transition.start) || !target.states().has(transition.end)) throw new TypeError('Connector endpoints must belong to their automaton');
  const sourceInitial = singleInitial(source), sourceTerminal = singleTerminal(source);
  const copied = getDisjointUnion(target, source);
  target.addTransition(transition.start, null, mapped(copied, sourceInitial));
  target.addTransition(mapped(copied, sourceTerminal), null, transition.end);
}
