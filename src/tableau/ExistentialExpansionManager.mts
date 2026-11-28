import { AtomicConcept, AtomicNegationConcept, AtomicRole, InverseRole, AtLeastConcept, NOTHING, INEQUALITY, internInverseRole } from '../model/DLPredicate.mjs';
import type { Role, AtLeastDataRange } from '../model/DLPredicate.mjs';
import {Variable} from '../model/Term.mjs';
import type { Atom } from '../model/Atom.mjs';
import type { DLOntology } from '../model/DLOntology.mjs';
import type { Node, ExistentialRestriction } from './Node.mjs';
import type { BranchingPoint } from './BranchingPoint.mjs';
import type { DependencySet } from './DependencySet.mjs';
import type { ExtensionManager } from './ExtensionManager.mjs';
import type { ExtensionEntry, TernaryTuple } from './ExtensionTable.mjs';

export interface ExistentialExpansionTableau {
  readonly extensionManager: ExtensionManager;
  getCurrentBranchingPoint(): Pick<BranchingPoint, 'level'> | undefined;
  createNewTreeNode(dependencySet: DependencySet, parent: Node): Node;
  createNewConcreteNode(dependencySet: DependencySet, parent: Node): Node;
}
export interface ProcessedExistential {
  readonly existentialConcept: ExistentialRestriction;
  readonly forNode: Node;
}
export interface FunctionalSuccessor {
  readonly node: Node;
  readonly dependencySet: DependencySet;
}
function roleOf(atom: Atom | undefined): AtomicRole {
  const predicate = atom?.dlPredicate;
  if (!(predicate instanceof AtomicRole)) throw new TypeError('Recognized role axiom is missing its atomic role');
  return predicate;
}

export class ExistentialExpansionManager {
  readonly tableau: ExistentialExpansionTableau;
  readonly extensionManager: ExtensionManager;
  readonly expandedExistentials: ProcessedExistential[];
  indicesByBranchingPoint: (number | undefined)[];
  readonly functionalRoles: Map<Role, Role[]>;
  declaredFunctionalRoles: Set<Role>;
  readonly auxiliaryNodes: Node[];
  private readonly roleEndpointConcepts = new Map<Role,Set<AtomicConcept|AtomicNegationConcept>>();
  /**
   * @param {Tableau} tableau
   */
  constructor(tableau: ExistentialExpansionTableau) {
    this.tableau = tableau;
    this.extensionManager = tableau.extensionManager;

    // Records of expanded existentials: [{existentialConcept, forNode}].
    // Truncated on backtrack; entries after the checkpoint re-open their
    // restriction on the node.
    this.expandedExistentials = [];
    this.indicesByBranchingPoint = [0];

    // role → array of "relevant roles" (sub-roles of functional super-roles)
    this.functionalRoles = new Map<Role, Role[]>();
    // set of roles declared functional (directly or via inverse functionality)
    this.declaredFunctionalRoles = new Set<Role>();

    this.auxiliaryNodes = [];
  }

  private currentLevel(): number {
    const point = this.tableau.getCurrentBranchingPoint();
    if (point === undefined) throw new TypeError('Expansion checkpoint requires a current branching point');
    return point.level;
  }

  private restrictionDependency(restriction: ExistentialRestriction, node: Node): DependencySet {
    const dependency = this.extensionManager.getConceptAssertionDependencySet(restriction, node);
    if (dependency === null) throw new TypeError('Existential restriction requires its source assertion');
    return dependency;
  }

  // ---- functional-role analysis (updateFunctionalRoles) ----------------------

  /**
   * Recompute which roles are functional, taking the role hierarchy (and
   * inverses) into account. Called once per DLOntology load.
   *
   * HermiT builds the super-role graph (edges for SubPropertyOf, symmetric
   * edges for inverse inclusions), closes it transitively, then for every role
   * collects the sub-roles of its functional super-roles as "relevant roles".
   */
  updateFunctionalRoles(dlOntology: DLOntology) {
    const superRoleEdges = new Map<Role, Set<Role>>(); // role → Set(superroles)
    const declaredFunctional = new Set<Role>();

    const addEdge = (from: Role, to: Role) => {
      let s = superRoleEdges.get(from);
      if (!s) { s = new Set<Role>(); superRoleEdges.set(from, s); }
      s.add(to);
    };

    for (const clause of dlOntology.dlClauses) {
      if (clause.isAtomicRoleInclusion()) {
        const subrole = roleOf(clause.bodyAtoms[0]);
        const superrole = roleOf(clause.headAtoms[0]);
        addEdge(subrole, superrole);
        addEdge(inverseOf(subrole), inverseOf(superrole));
      } else if (clause.isAtomicRoleInverseInclusion()) {
        const subrole = roleOf(clause.bodyAtoms[0]);
        const superrole = roleOf(clause.headAtoms[0]);
        addEdge(subrole, inverseOf(superrole));
        addEdge(inverseOf(subrole), superrole);
      } else if (clause.isFunctionalityAxiom()) {
        declaredFunctional.add(roleOf(clause.bodyAtoms[0]));
      } else if (clause.isInverseFunctionalityAxiom()) {
        declaredFunctional.add(inverseOf(roleOf(clause.bodyAtoms[0])));
      }
    }

    // Every role is its own super-role; inverses too.
    const allRoles = new Set([...superRoleEdges.keys()]);
    for (const r of declaredFunctional) allRoles.add(r);
    for (const r of [...allRoles]) {
      addEdge(r, r);
      addEdge(inverseOf(r), inverseOf(r));
    }

    // Transitive closure.
    let changed = true;
    while (changed) {
      changed = false;
      for (const supers of superRoleEdges.values()) {
        for (const sup of [...supers]) {
          const supSupers = superRoleEdges.get(sup);
          if (supSupers) {
            for (const ss of supSupers) {
              if (!supers.has(ss)) { supers.add(ss); changed = true; }
            }
          }
        }
      }
    }

    // subRoleGraph = inverse of superRoleGraph.
    const subRoleEdges = new Map<Role, Set<Role>>(); // role → Set(subroles)
    for (const [role, supers] of superRoleEdges) {
      for (const sup of supers) {
        let s = subRoleEdges.get(sup);
        if (!s) { s = new Set<Role>(); subRoleEdges.set(sup, s); }
        s.add(role);
      }
    }

    // functionalRoles: role → relevant roles (sub-roles of functional supers).
    this.functionalRoles.clear();
    this.declaredFunctionalRoles = declaredFunctional;
    for (const role of superRoleEdges.keys()) {
      const relevant = new Set<Role>();
      const supers = superRoleEdges.get(role) || new Set<Role>();
      for (const sup of supers) {
        if (declaredFunctional.has(sup)) {
          const subs = subRoleEdges.get(sup);
          if (subs) for (const sub of subs) relevant.add(sub);
        }
      }
      if (relevant.size > 0) this.functionalRoles.set(role, [...relevant]);
    }
  }

  /** Necessary endpoint labels from unconditional one-role clauses. This index
   * does not replace hyperresolution; it detects clashes before allocating witnesses.
   * Guarded, self-edge and constant patterns cannot justify this inference. */
  updateRoleEndpointConcepts(...ontologies:readonly DLOntology[]):void {
    this.roleEndpointConcepts.clear();
    const add=(role:Role,concept:AtomicConcept|AtomicNegationConcept)=>{
      let labels=this.roleEndpointConcepts.get(role);
      if(labels===undefined){labels=new Set();this.roleEndpointConcepts.set(role,labels);}
      labels.add(concept);
    };
    for(const ontology of ontologies)for(const clause of ontology.dlClauses){
      if(clause.bodyAtoms.length!==1)continue;
      const body=clause.bodyAtoms[0];if(body===undefined||!(body.dlPredicate instanceof AtomicRole))continue;
      const source=body.getArgument(0),target=body.getArgument(1);
      if(!(source instanceof Variable)||!(target instanceof Variable)||source.name===target.name)continue;
      if(clause.headAtoms.length===0){add(body.dlPredicate,NOTHING);add(inverseOf(body.dlPredicate),NOTHING);continue;}
      if(clause.headAtoms.length!==1)continue;
      const head=clause.headAtoms[0];if(head===undefined||!(head.dlPredicate instanceof AtomicConcept||head.dlPredicate instanceof AtomicNegationConcept))continue;
      if(head.getArgument(0)===source)add(body.dlPredicate,head.dlPredicate);
      else if(head.getArgument(0)===target)add(inverseOf(body.dlPredicate),head.dlPredicate);
    }
  }

  private propagateSourceConcepts(atLeast:AtLeastConcept|AtLeastDataRange,node:Node):boolean {
    if(atLeast.number===0)return this.extensionManager.containsClash();
    const concepts=this.roleEndpointConcepts.get(atLeast.onRole);
    if(concepts!==undefined){
      const dependency=this.restrictionDependency(atLeast,node);
      for(const concept of concepts){
        this.extensionManager.addConceptAssertion(concept,node,dependency);
        if(this.extensionManager.containsClash())return true;
      }
    }
    return this.extensionManager.containsClash();
  }

  // ---- existential bookkeeping ----------------------------------------------

  markExistentialProcessed(existentialConcept: ExistentialRestriction, forNode: Node) {
    this.expandedExistentials.push({ existentialConcept, forNode });
    forNode.removeFromUnprocessedExistentials(existentialConcept);
  }

  branchingPointPushed() {
    const level = this.currentLevel();
    this.indicesByBranchingPoint[level] = this.expandedExistentials.length;
  }

  backtrack() {
    const level = this.currentLevel();
    const newSize = this.indicesByBranchingPoint[level] || 0;
    for (let i = this.expandedExistentials.length - 1; i >= newSize; i--) {
      const entry = this.expandedExistentials[i];
      if (entry === undefined) throw new Error('Missing processed existential');
      const { existentialConcept, forNode } = entry;
      forNode.addToUnprocessedExistentials(existentialConcept);
    }
    this.expandedExistentials.length = newSize;
  }

  clear() {
    this.expandedExistentials.length = 0;
    this.indicesByBranchingPoint = [0];
    this.auxiliaryNodes.length = 0;
  }

  // ---- functional expansion --------------------------------------------------

  /**
   * If the at-least has cardinality 1 and the role is (inverse-)functional,
   * reuse the existing successor. If cardinality > 1 and the role is
   * functional, set a clash. Returns true if it handled the expansion.
   */
  tryFunctionalExpansion(atLeast: AtLeastConcept | AtLeastDataRange, forNode: Node): boolean {
    if (atLeast.number === 1) {
      const found = this._getFunctionalExpansionNode(atLeast.onRole, forNode);
      if (found) {
        const { node: functionalityNode, dependencySet: roleDs } = found;
        const unionDs = this.restrictionDependency(atLeast, forNode).union(roleDs);
        this.extensionManager.addRoleAssertion(atLeast.onRole, forNode, functionalityNode, unionDs);
        if (atLeast instanceof AtLeastConcept) {
          this.extensionManager.addConceptAssertion(atLeast.toConcept, functionalityNode, unionDs);
        } else {
          this.extensionManager.addDataRangeAssertion(atLeast.toDataRange, functionalityNode, unionDs);
        }
        return true;
      }
    } else if (atLeast.number > 1 && this.functionalRoles.has(atLeast.onRole)) {
      const ds = this.restrictionDependency(atLeast, forNode);
      this.extensionManager.setClash(ds);
      return true;
    }
    return false;
  }

  /**
   * Find an existing successor of forNode via a functional (relevant) role.
   * Returns {node, dependencySet} or null.
   */
  _getFunctionalExpansionNode(role: Role, forNode: Node): FunctionalSuccessor | null {
    const relevantRoles = this.functionalRoles.get(role);
    if (!relevantRoles) return null;
    const ternary = this.extensionManager.ternaryTable;
    for (const relevantRole of relevantRoles) {
      let entries: ExtensionEntry<TernaryTuple>[], toIndex: 1 | 2;
      if (relevantRole instanceof AtomicRole) {
        entries = ternary.retrieve(relevantRole, [forNode, null]);
        toIndex = 2;
      } else {
        // InverseRole: search R(?, forNode).
        entries = ternary.retrieve(relevantRole.inverseRole, [null, forNode]);
        toIndex = 1;
      }
      const first = entries[0];
      if (first !== undefined) {
        return { node: first.tuple[toIndex], dependencySet: first.dependencySet };
      }
    }
    return null;
  }

  // ---- normal expansion ------------------------------------------------------

  /** Create fresh successors for ≥n R.C (object role). */
  doNormalExpansionConcept(atLeastConcept: AtLeastConcept, forNode: Node): void {
    const ds = this.restrictionDependency(atLeastConcept, forNode);
    if(this.propagateSourceConcepts(atLeastConcept,forNode))return;
    const cardinality = atLeastConcept.number;
    this.auxiliaryNodes.length = 0;
    for (let i = 0; i < cardinality; i++) {
      const newNode = this.tableau.createNewTreeNode(ds, forNode);
      this.extensionManager.addRoleAssertion(atLeastConcept.onRole, forNode, newNode, ds);
      this.extensionManager.addConceptAssertion(atLeastConcept.toConcept, newNode, ds);
      this.auxiliaryNodes.push(newNode);
    }
    this._addPairwiseInequalities(ds);
  }

  /** Create fresh successors for ≥n R.D (data role). */
  doNormalExpansionDataRange(atLeastDataRange: AtLeastDataRange, forNode: Node): void {
    const ds = this.restrictionDependency(atLeastDataRange, forNode);
    if(this.propagateSourceConcepts(atLeastDataRange,forNode))return;
    const cardinality = atLeastDataRange.number;
    this.auxiliaryNodes.length = 0;
    for (let i = 0; i < cardinality; i++) {
      const newNode = this.tableau.createNewConcreteNode(ds, forNode);
      this.extensionManager.addRoleAssertion(atLeastDataRange.onRole, forNode, newNode, ds);
      this.extensionManager.addDataRangeAssertion(atLeastDataRange.toDataRange, newNode, ds);
      this.auxiliaryNodes.push(newNode);
    }
    this._addPairwiseInequalities(ds);
  }

  _addPairwiseInequalities(ds: DependencySet): void {
    const nodes = this.auxiliaryNodes;
    if(nodes.length>32&&nodes.every(node=>node.isAbstract())){this.extensionManager.addObjectInequalityGroup(nodes,ds);nodes.length=0;return;}
    for (let outer = 0; outer < nodes.length; outer++) {
      for (let inner = outer + 1; inner < nodes.length; inner++) {
        const first = nodes[outer], second = nodes[inner];
        if (first === undefined || second === undefined) throw new Error('Missing expansion successor');
        this.extensionManager.addAssertion(INEQUALITY, first, second, ds);
      }
    }
    nodes.length = 0;
  }

  /** Dispatch: functional reuse first, else create fresh successors. */
  expand(atLeast: AtLeastConcept | AtLeastDataRange, forNode: Node): void {
    if(this.propagateSourceConcepts(atLeast,forNode))return;
    if (!this.tryFunctionalExpansion(atLeast, forNode)) {
      if (atLeast instanceof AtLeastConcept) this.doNormalExpansionConcept(atLeast, forNode);
      else this.doNormalExpansionDataRange(atLeast, forNode);
    }
  }
}

function inverseOf(role: Role): Role {
  if (role instanceof InverseRole) return role.inverseRole;
  return internInverseRole(role);
}

