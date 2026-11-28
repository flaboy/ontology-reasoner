import {AtMostDataRange} from '../model/AtMostDataRange.mjs';
import {AtMostConcept} from '../model/AtMostConcept.mjs';
// Port of HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076 BlockingValidator;
// LGPL-3.0-or-later. Typed bindings replace mutable Java retrieval buffers.
import {AtomicConcept, AtomicRole, AtLeastConcept, AnnotatedEquality} from '../model/DLPredicate.mjs';
import type {Role} from '../model/DLPredicate.mjs';
import type {DLClause} from '../model/DLClause.mjs';
import type {Atom} from '../model/Atom.mjs';
import {Variable, X} from '../model/Term.mjs';
import {Node} from '../tableau/Node.mjs';
import type {ExtensionManager} from '../tableau/ExtensionManager.mjs';
import type {BlockingTableau} from './DirectBlockingChecker.mjs';
import type {ValidatedBlockingObject} from './ValidatedBlockingObject.mjs';

function state(node: Node): ValidatedBlockingObject {
  if (node.blockingObject === null) throw new TypeError('Blocking validation requires initialized validated node state');
  return node.blockingObject;
}
function blockerOf(node: Node): Node {
  if (!(node.blocker instanceof Node)) throw new TypeError('Blocking validation requires a concrete blocker node');
  return node.blocker;
}
function parentOf(node: Node): Node {
  if (node.parent === null) throw new TypeError('Blocked tree node requires a parent');
  return node.parent;
}
function variableAt(atom: Atom, index: number): Variable {
  const variable = atom.getArgumentVariable(index);
  if (variable === null) throw new TypeError('Blocking validation requires variable HT clause arguments');
  return variable;
}
interface YConstraint {
  readonly variable: Variable;
  readonly concepts: Set<AtomicConcept>;
  readonly fromX: Set<AtomicRole>;
  readonly toX: Set<AtomicRole>;
}
interface ZConstraint { readonly variable: Variable; readonly concepts: Set<AtomicConcept> }
class ClauseInfo {
  readonly xConcepts = new Set<AtomicConcept>();
  readonly xRoles = new Set<AtomicRole>();
  readonly ys: YConstraint[];
  readonly zs: ZConstraint[];
  readonly clause: DLClause;
  constructor(clause: DLClause) {
    this.clause = clause;
    const ys = new Map<Variable, YConstraint>(), zs = new Map<Variable, ZConstraint>();
    const y = (variable: Variable): YConstraint => {
      if (!variable.name.startsWith('Y')) throw new TypeError('Expected HT clause Y variable');
      let result = ys.get(variable);
      if (result === undefined) { result = {variable, concepts: new Set(), fromX: new Set(), toX: new Set()}; ys.set(variable, result); }
      return result;
    };
    for (const atom of clause.bodyAtoms) {
      const predicate = atom.dlPredicate, first = variableAt(atom, 0);
      if (predicate instanceof AtomicConcept) {
        if (first === X) this.xConcepts.add(predicate);
        else if (first.name.startsWith('Y')) y(first).concepts.add(predicate);
        else if (first.name.startsWith('Z')) {
          let result = zs.get(first);
          if (result === undefined) {result = {variable: first, concepts: new Set()}; zs.set(first, result);}
          result.concepts.add(predicate);
        }
        else throw new TypeError('Expected HT clause X, Y or Z concept variable');
      }
      else if (predicate instanceof AtomicRole) {
        const second = variableAt(atom, 1);
        if (first === X && second === X) this.xRoles.add(predicate);
        else if (first === X) y(second).fromX.add(predicate);
        else if (second === X) y(first).toX.add(predicate);
        else throw new TypeError('Expected HT clause role incident to X');
      }
      // As in the source validator, data/order body atoms are not object-label guards.
    }
    this.ys = [...ys.values()]; this.zs = [...zs.values()];
    for (const constraint of this.ys) if (constraint.fromX.size === 0 && constraint.toX.size === 0) throw new TypeError('HT clause Y requires a role incident to X');
    for (const atom of clause.headAtoms) for (let i = 0; i < atom.getArity(); i++) {
      const variable = variableAt(atom, i);
      if (variable !== X && !ys.has(variable) && !zs.has(variable)) throw new TypeError('Unbound HT clause consequence variable');
    }
  }
}

export class BlockingValidator {
  readonly extensionManager: ExtensionManager;
  readonly #hasCompactMaximum:boolean;
  readonly #clauses: readonly ClauseInfo[];
  readonly #byConcept = new Map<AtomicConcept, Set<ClauseInfo>>();
  readonly #withoutConcepts: readonly ClauseInfo[];
  constructor(tableau: Pick<BlockingTableau, 'extensionManager'>, clauses: Iterable<DLClause>) {
    this.extensionManager = tableau.extensionManager;
    const all=[...clauses];this.#hasCompactMaximum=all.some(clause=>clause.headAtoms.some(atom=>atom.dlPredicate instanceof AtMostConcept||atom.dlPredicate instanceof AtMostDataRange));
    this.#clauses = all.filter(clause => clause.isGeneralConceptInclusion()).map(clause => new ClauseInfo(clause)).filter(info => info.ys.length > 0 || info.zs.length > 0);
    this.#withoutConcepts = this.#clauses.filter(info => info.xConcepts.size === 0);
    for (const info of this.#clauses) for (const concept of info.xConcepts) {
      let infos = this.#byConcept.get(concept); if (infos === undefined) { infos = new Set(); this.#byConcept.set(concept, infos); } infos.add(info);
    }
  }
  // All tuple scans and variable assignments are call-local; no retrieval state survives clear.
  clear(): void { for (const entry of this.extensionManager.binaryTable.getAllEntries()) if (entry.tuple[1].blockingObject !== null) state(entry.tuple[1]).setHasAlreadyBeenChecked(false); }
  blockerChanged(node: Node): void { state(parentOf(node)).setHasAlreadyBeenChecked(false); }
  isBlockValid(blocked: Node): boolean {
    if (!blocked.isDirectlyBlocked()) throw new TypeError('Only a directly blocked node can be validated');
    const blocker=blockerOf(blocked);
    if(this.#hasCompactMaximum&&!this.exactPair(blocker,blocked))return false;
    const parent = parentOf(blocked), object = state(parent);
    if (!object.hasAlreadyBeenChecked()) {
      this.resetChildFlags(parent); this.checkParentConstraints(parent); object.setHasAlreadyBeenChecked(true);
    }
    return !state(blocked).blockViolatesParentConstraints() && this.satisfiesBlockedConstraints(blocked);
  }
  private exactPair(blocker:Node,blocked:Node):boolean {
    if(blocker.parent===null||blocked.parent===null)return false;
    const em=this.extensionManager;
    const labels=(node:Node)=>new Set(em.binaryTable.retrieve(null,[node]).map(entry=>entry.tuple[0]));
    const equal=<T,>(left:Set<T>,right:Set<T>)=>left.size===right.size&&[...left].every(value=>right.has(value));
    if(!equal(labels(blocker),labels(blocked))||!equal(labels(blocker.parent),labels(blocked.parent)))return false;
    const edges=(from:Node,to:Node)=>new Set(em.ternaryTable.retrieve(null,[from,to]).filter(entry=>entry.tuple[0] instanceof AtomicRole).map(entry=>entry.tuple[0]));
    return equal(edges(blocker.parent,blocker),edges(blocked.parent,blocked))&&equal(edges(blocker,blocker.parent),edges(blocked,blocked.parent));
  }
  private neighbors(role: Role, from: Node): Node[] {
    const result: Node[] = [];
    if (role instanceof AtomicRole) for (const entry of this.extensionManager.ternaryTable.retrieve(role, [from, null])) result.push(entry.tuple[2]);
    else for (const entry of this.extensionManager.ternaryTable.retrieve(role.inverseRole, [null, from])) result.push(entry.tuple[1]);
    return result;
  }
  private resetChildFlags(parent: Node): void {
    for (const entry of this.extensionManager.ternaryTable.retrieve(null, [parent, null])) {
      const child = entry.tuple[2]; if (!child.isAncestorOf(parent)) state(child).setBlockViolatesParentConstraints(false);
    }
    for (const entry of this.extensionManager.ternaryTable.retrieve(null, [null, parent])) {
      const child = entry.tuple[1]; if (!child.isAncestorOf(parent)) state(child).setBlockViolatesParentConstraints(false);
    }
  }
  private applicable(info: ClauseInfo, x: Node): boolean {
    return [...info.xConcepts].every(concept => this.extensionManager.containsAssertion(concept, x))
      && [...info.xRoles].every(role => this.extensionManager.containsAssertion(role, x, x));
  }
  private mirrored(node: Node): Node {
    return node.isBlocked() && !state(node).blockViolatesParentConstraints() ? blockerOf(node) : node;
  }
  private ySatisfied(y: YConstraint, x: Node, node: Node, mirror: boolean): boolean {
    return [...y.fromX].every(role => this.extensionManager.containsAssertion(role, x, node))
      && [...y.toX].every(role => this.extensionManager.containsAssertion(role, node, x))
      && [...y.concepts].every(concept => this.extensionManager.containsAssertion(concept, mirror ? this.mirrored(node) : node));
  }
  private yCandidates(y: YConstraint, x: Node): Node[] {
    const forward = y.fromX.values().next().value;
    if (forward !== undefined) return this.neighbors(forward, x);
    const backward = y.toX.values().next().value;
    if (backward === undefined) throw new TypeError('Missing Y role');
    return this.neighbors(backward.getInverse(), x);
  }
  private zMatches(info: ClauseInfo, bindings: Map<Variable, Node>, callback: () => boolean, firstOnly: boolean, index = 0): boolean {
    const z = info.zs[index]; if (z === undefined) return callback();
    const first = z.concepts.values().next().value; if (first === undefined) throw new TypeError('Missing Z concept guard');
    for (const entry of this.extensionManager.binaryTable.retrieve(first, [null])) {
      const node = entry.tuple[1];
      if ([...z.concepts].every(concept => this.extensionManager.containsAssertion(concept, node))) {
        bindings.set(z.variable, node);
        try { const valid = this.zMatches(info, bindings, callback, firstOnly, index + 1); if (!valid) return false; }
        finally {bindings.delete(z.variable);}
        if (firstOnly) return true;
      }
    }
    return true;
  }
  private yMatches(info: ClauseInfo, x: Node, bindings: Map<Variable, Node>, mirror: boolean, callback: () => boolean, fixed = -1, exclude: Node | null = null, index = 0): boolean {
    const y = info.ys[index]; if (y === undefined) return callback();
    if (index === fixed) return this.yMatches(info, x, bindings, mirror, callback, fixed, exclude, index + 1);
    for (const node of this.yCandidates(y, x)) if (node !== exclude && this.ySatisfied(y, x, node, mirror)) {
      bindings.set(y.variable, node);
      try { if (!this.yMatches(info, x, bindings, mirror, callback, fixed, exclude, index + 1)) return false; }
      finally { bindings.delete(y.variable); }
    }
    return true;
  }
  private arguments(atom: Atom, bindings: ReadonlyMap<Variable, Node>): Node[] {
    return atom.arguments.map(term => {
      if (!(term instanceof Variable)) throw new TypeError('Non-variable HT consequence');
      const node = bindings.get(term); if (node === undefined) throw new TypeError('HT consequence variable has no assignment');
      return node;
    });
  }
  private consequence(info: ClauseInfo, bindings: ReadonlyMap<Variable, Node>, blocked: Node | null): boolean {
    for (const atom of info.clause.headAtoms) {
      const predicate = atom.dlPredicate, nodes = this.arguments(atom, bindings);
      const first = nodes[0], second = nodes[1];
      if (predicate instanceof AnnotatedEquality) { if (first === second) return true; continue; }
      if (blocked !== null && predicate instanceof AtomicRole) {
        // The actual blocked parent is not a copied blocker child: use its real connecting edge.
        if (atom.getArgumentVariable(0) === X && second === blocked.parent) nodes[0] = blocked;
        if (atom.getArgumentVariable(1) === X && first === blocked.parent) nodes[1] = blocked;
      }
      if (blocked === null && predicate instanceof AtomicConcept && atom.getArgumentVariable(0) !== X && first !== undefined && first.isBlocked()) nodes[0] = blockerOf(first);
      if (this.extensionManager.containsAssertion(predicate, ...nodes)) return true;
    }
    return false;
  }
  private satisfiesBlockedConstraints(blocked: Node): boolean {
    const blocker = blockerOf(blocked), parent = parentOf(blocker), relevant = new Set(this.#withoutConcepts);
    for (const entry of this.extensionManager.binaryTable.retrieve(null, [blocker])) {
      const predicate = entry.tuple[0];
      if (predicate instanceof AtomicConcept) for (const info of this.#byConcept.get(predicate) ?? []) relevant.add(info);
      else if (predicate instanceof AtLeastConcept && this.extensionManager.containsRoleAssertion(predicate.onRole, blocker, parent)
        && this.extensionManager.containsConceptAssertion(predicate.toConcept, parent) && !this.blockedAtLeast(predicate, blocked, blocker, parent)) return false;
    }
    for (const info of relevant) {
      if (!this.applicable(info, blocker)) continue;
      const actualParent = parentOf(blocked), fixed = info.ys.findIndex(y => this.ySatisfied(y, blocked, actualParent, false));
      if (fixed < 0) continue;
      const y = info.ys[fixed]; if (y === undefined) throw new TypeError('Missing fixed parent assignment');
      const bindings = new Map<Variable, Node>([[X, blocker], [y.variable, actualParent]]);
      if (!this.zMatches(info, bindings, () => this.yMatches(info, blocker, bindings, false, () => this.consequence(info, bindings, blocked), fixed, parent), false)) return false;
    }
    return true;
  }
  private blockedAtLeast(atleast: AtLeastConcept, blocked: Node, blocker: Node, blockerParent: Node): boolean {
    const parent = parentOf(blocked);
    if (this.extensionManager.containsRoleAssertion(atleast.onRole, blocked, parent) && this.extensionManager.containsConceptAssertion(atleast.toConcept, parent)) return true;
    let count = 0;
    for (const successor of this.neighbors(atleast.onRole, blocker)) if (successor !== blockerParent && this.extensionManager.containsConceptAssertion(atleast.toConcept, successor) && ++count >= atleast.number) return true;
    return count >= atleast.number;
  }
  private checkParentConstraints(parent: Node): void {
    for (const entry of this.extensionManager.binaryTable.retrieve(null, [parent])) if (entry.tuple[0] instanceof AtLeastConcept) this.parentAtLeast(entry.tuple[0], parent);
    for (const info of this.#clauses) if (this.applicable(info, parent)) {
      const bindings = new Map<Variable, Node>([[X, parent]]);
      this.zMatches(info, bindings, () => this.yMatches(info, parent, bindings, true, () => {this.checkParentMatch(info, bindings); return true;}), true);
    }
  }
  private parentAtLeast(atleast: AtLeastConcept, parent: Node): void {
    let count = 0; const possible: Node[] = [];
    for (const successor of this.neighbors(atleast.onRole, parent)) {
      if (count >= atleast.number) break;
      if (successor.isBlocked() && !state(successor).blockViolatesParentConstraints()) {
        if (this.extensionManager.containsConceptAssertion(atleast.toConcept, blockerOf(successor))) count++;
        else possible.push(successor);
      }
      else if (this.extensionManager.containsConceptAssertion(atleast.toConcept, successor)) count++;
    }
    for (const successor of possible) {
      if (count >= atleast.number) break;
      if (this.extensionManager.containsConceptAssertion(atleast.toConcept, successor)) {state(successor).setBlockViolatesParentConstraints(true); count++;}
    }
  }
  private bound(bindings: ReadonlyMap<Variable, Node>, variable: Variable): Node {
    const node = bindings.get(variable); if (node === undefined) throw new TypeError('Missing Y assignment'); return node;
  }
  private checkParentMatch(info: ClauseInfo, bindings: ReadonlyMap<Variable, Node>): void {
    if (!info.ys.some(y => {const node = this.bound(bindings, y.variable); return node.isBlocked() && !state(node).blockViolatesParentConstraints();})) return;
    if (this.consequence(info, bindings, null)) return;
    // First undo a premise introduced by copying a blocker label.
    for (const y of info.ys.slice().reverse()) {
      const node = this.bound(bindings, y.variable);
      for (const concept of y.concepts) if (node.isBlocked() && !state(node).blockViolatesParentConstraints()
        && !this.extensionManager.containsAssertion(concept, node) && this.extensionManager.containsAssertion(concept, blockerOf(node))) {
        state(node).setBlockViolatesParentConstraints(true); return;
      }
    }
    // Otherwise restore a consequence that existed on the actual child.
    for (const atom of info.clause.headAtoms) if (atom.dlPredicate instanceof AtomicConcept && atom.getArgumentVariable(0) !== X) {
      const variable = variableAt(atom, 0), node = this.bound(bindings, variable);
      if (this.extensionManager.containsAssertion(atom.dlPredicate, node)) {state(node).setBlockViolatesParentConstraints(true); return;}
    }
    throw new Error('Unsaturated HT clause cannot be repaired by invalidating a child block');
  }
}
