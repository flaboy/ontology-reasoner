// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {Graph} from '../graph/Graph.mjs';
import {Hierarchy} from './Hierarchy.mjs';
import type {HierarchyNode} from './HierarchyNode.mjs';
import type {Relation} from './HierarchySearch.mjs';
import {DeterministicClassification, GraphNode} from './DeterministicClassification.mjs';
import type {ClassificationNode, ClassificationProgressMonitor, ClassificationBinaryEntry, ClassificationBinaryTable, ClassificationExtensionManager, ClassificationSatisfiabilityOptions, DeterministicClassificationTableau} from './DeterministicClassification.mjs';
import {createAnonymousIndividual} from '../model/Term.mjs';
import type {Individual} from '../model/Term.mjs';
import {createAtom} from '../model/Atom.mjs';
import type {Atom} from '../model/Atom.mjs';
import {AtomicConcept} from '../model/DLPredicate.mjs';
import type {DLClause} from '../model/DLClause.mjs';
import type {DLOntology} from '../model/DLOntology.mjs';
import type {DependencySet} from '../tableau/DependencySet.mjs';

export interface QuasiClassificationBinaryEntry extends ClassificationBinaryEntry { readonly dependencySet: DependencySet }
export interface QuasiClassificationBinaryTable extends ClassificationBinaryTable {
  retrieve(predicate: null, bindings: readonly [ClassificationNode]): Iterable<QuasiClassificationBinaryEntry>;
  getAllEntries(): Iterable<QuasiClassificationBinaryEntry>;
}
export interface QuasiClassificationExtensionManager extends ClassificationExtensionManager {
  getExtensionTable(arity: 2): QuasiClassificationBinaryTable;
  containsConceptAssertion(concept: AtomicConcept, node: ClassificationNode): boolean;
}
export interface QuasiClassificationSatisfiabilityOptions extends ClassificationSatisfiabilityOptions {
  readonly perTestNegativeFactsDummyDependency?: readonly Atom[];
}
export interface QuasiOrderClassificationTableau extends DeterministicClassificationTableau {
  isSatisfiable(options: QuasiClassificationSatisfiabilityOptions): boolean;
  getExtensionManager(): QuasiClassificationExtensionManager;
  getPermanentDLOntology(): DLOntology;
}

export class QuasiOrderClassification {
  readonly tableau: QuasiOrderClassificationTableau;
  readonly progressMonitor: ClassificationProgressMonitor;
  readonly topElement: AtomicConcept;
  readonly bottomElement: AtomicConcept;
  readonly elements: ReadonlySet<AtomicConcept>;
  readonly knownSubsumptions: Graph<AtomicConcept>;
  readonly possibleSubsumptions: Graph<AtomicConcept>;

  constructor(tableau: QuasiOrderClassificationTableau, progressMonitor: ClassificationProgressMonitor | null | undefined, topElement: AtomicConcept, bottomElement: AtomicConcept, elements: ReadonlySet<AtomicConcept>) {
    this.tableau = tableau;
    this.progressMonitor = progressMonitor || { elementClassified() {} };
    this.topElement = topElement;
    this.bottomElement = bottomElement;
    this.elements = elements;
    this.knownSubsumptions = new Graph<AtomicConcept>();
    this.possibleSubsumptions = new Graph<AtomicConcept>();
  }

  classify(): Hierarchy<AtomicConcept> {
    const self = this;
    const relation: Relation<AtomicConcept> = {
      doesSubsume(parent, child) {
        if (self.getAllKnownSubsumers(child).has(parent)) return true;
        if (!self.possibleSubsumptions.getSuccessors(child).has(parent)) return false;

        const freshIndividual = createAnonymousIndividual('fresh-individual');
        const nodesForIndividuals = new Map<Individual, ClassificationNode | null>([[freshIndividual, null]]);
        const isSubsumedBy = !self.tableau.isSatisfiable({
          loadPermanentABox: true,
          perTestPositiveFactsNoDependency: [createAtom(child, freshIndividual)],
          perTestNegativeFactsDummyDependency: [createAtom(parent, freshIndividual)],
          nodesForIndividuals,
          reasoningTaskDescription: self.getSubsumptionTestDescription(child, parent)
        });
        if (!isSubsumedBy) self.prunePossibleSubsumers();
        self.readKnownSubsumersFromRootNode(child, nodesForIndividuals.get(freshIndividual));
        const known = self.getAllKnownSubsumers(child);
        const possible = self.possibleSubsumptions.mutableSuccessors(child);
        for (const k of known) possible.delete(k);
        return isSubsumedBy;
      }
    };
    return this.buildHierarchy(relation);
  }

  buildHierarchy(hierarchyRelation: Relation<AtomicConcept>): Hierarchy<AtomicConcept> {
    const totalNumberOfTasks = this.elements.size;
    this.makeConceptUnsatisfiable(this.bottomElement);
    this.initialiseKnownSubsumptionsUsingToldSubsumers();
    let tasksPerformed = this.updateSubsumptionsUsingLeafNodeStrategy(totalNumberOfTasks);

    // Unlike Shearer's paper, `possibleSubsumptions` holds only the STILL
    // UNKNOWN candidates, so known subsumers are subtracted here.
    const unclassifiedElements = new Set<AtomicConcept>();
    for (const element of this.elements) {
      if (!this.isUnsatisfiable(element)) {
        const possible = this.possibleSubsumptions.mutableSuccessors(element);
        for (const k of this.getAllKnownSubsumers(element)) possible.delete(k);
        if (possible.size > 0) unclassifiedElements.add(element);
      }
    }

    const classifiedElements = new Set<AtomicConcept>();
    while (unclassifiedElements.size > 0) {
      let unclassifiedElement: AtomicConcept | null = null;
      for (const element of unclassifiedElements) {
        const possible = this.possibleSubsumptions.mutableSuccessors(element);
        for (const k of this.getAllKnownSubsumers(element)) possible.delete(k);
        if (possible.size > 0) {
          unclassifiedElement = element;
          break;
        }
        classifiedElements.add(element);
        while (unclassifiedElements.size < (totalNumberOfTasks - tasksPerformed)) {
          this.progressMonitor.elementClassified(element);
          tasksPerformed++;
        }
      }
      for (const e of classifiedElements) unclassifiedElements.delete(e);
      if (unclassifiedElements.size === 0) break;
      if (unclassifiedElement === null) throw new TypeError("Unclassified concept selection is empty");

      const unknownPossibleSubsumers =
        this.possibleSubsumptions.mutableSuccessors(unclassifiedElement);
      if (!this.isEveryPossibleSubsumerNonSubsumer(unknownPossibleSubsumers, unclassifiedElement, 2, 7)
        && unknownPossibleSubsumers.size > 0) {
        const smallHierarchy = this.buildHierarchyOfUnknownPossible(unknownPossibleSubsumers);
        this.checkUnknownSubsumersUsingEnhancedTraversal(
          hierarchyRelation, smallHierarchy.getTopNode(), unclassifiedElement);
      }
      unknownPossibleSubsumers.clear();
    }
    return this.buildTransitivelyReducedHierarchy(this.knownSubsumptions, this.elements);
  }

  buildHierarchyOfUnknownPossible(unknownSubsumers: ReadonlySet<AtomicConcept>): Hierarchy<AtomicConcept> {
    const smallKnownSubsumptions = new Graph<AtomicConcept>();
    for (const unknownSubsumer0 of unknownSubsumers) {
      smallKnownSubsumptions.addEdge(this.bottomElement, unknownSubsumer0);
      smallKnownSubsumptions.addEdge(unknownSubsumer0, this.topElement);
      const knownSubsumersOfElement = this.getAllKnownSubsumers(unknownSubsumer0);
      for (const unknownSubsumer1 of unknownSubsumers) {
        if (knownSubsumersOfElement.has(unknownSubsumer1)) {
          smallKnownSubsumptions.addEdge(unknownSubsumer0, unknownSubsumer1);
        }
      }
    }
    const withTopBottom = new Set(unknownSubsumers);
    withTopBottom.add(this.bottomElement);
    withTopBottom.add(this.topElement);
    return this.buildTransitivelyReducedHierarchy(smallKnownSubsumptions, withTopBottom);
  }

  updateSubsumptionsUsingLeafNodeStrategy(totalNumberOfTasks: number): number {
    let conceptsProcessed = 0;
    const hierarchy = this.buildTransitivelyReducedHierarchy(
      this.knownSubsumptions, this.elements);
    const toProcess = [...hierarchy.getBottomNode().getParentNodes()];
    const unsatHierarchyNodes = new Set<HierarchyNode<AtomicConcept>>();

    while (toProcess.length > 0) {
      const currentHierarchyElement = toProcess.pop()!;
      const currentHierarchyConcept = currentHierarchyElement.getRepresentative();
      if (conceptsProcessed < Math.ceil(totalNumberOfTasks * 0.85)) {
        this.progressMonitor.elementClassified(currentHierarchyConcept);
        conceptsProcessed++;
      }
      if (this.conceptHasBeenProcessedAlready(currentHierarchyConcept)) continue;

      const rootNodeOfModel = this.buildModelForConcept(currentHierarchyConcept);
      if (rootNodeOfModel === null) {
        // Unsatisfiable leaf: propagate upward (explore the parents) and
        // downward (everything below an unsatisfiable concept is unsatisfiable).
        this.makeConceptUnsatisfiable(currentHierarchyConcept);
        unsatHierarchyNodes.add(currentHierarchyElement);
        for (const p of currentHierarchyElement.getParentNodes()) toProcess.push(p);

        const visited = new Set<HierarchyNode<AtomicConcept>>();
        const toVisit = [...currentHierarchyElement.getChildNodes()];
        while (toVisit.length > 0) {
          const current = toVisit.shift()!;
          if (!visited.has(current) && !unsatHierarchyNodes.has(current)) {
            visited.add(current);
            for (const c of current.getChildNodes()) toVisit.push(c);
            unsatHierarchyNodes.add(current);
            this.makeConceptUnsatisfiable(current.getRepresentative());
            const idx = toProcess.indexOf(current);
            if (idx !== -1) toProcess.splice(idx, 1);
            for (const parentOfRemovedConcept of current.getParentNodes()) {
              if (!this.conceptHasBeenProcessedAlready(parentOfRemovedConcept.getRepresentative())) {
                toProcess.push(parentOfRemovedConcept);
              }
            }
          }
        }
      } else {
        // NOTE: no `getCanonicalNode()` here — readKnownSubsumersFromRootNode
        // does that itself, but only when the node was not merged (or the merge
        // was deterministic).
        this.readKnownSubsumersFromRootNode(currentHierarchyConcept, rootNodeOfModel);
        this.updatePossibleSubsumers();
      }
    }
    return conceptsProcessed;
  }

  conceptHasBeenProcessedAlready(atomicConcept: AtomicConcept): boolean {
    return this.possibleSubsumptions.getSuccessors(atomicConcept).size > 0
      || this.isUnsatisfiable(atomicConcept);
  }

  buildModelForConcept(concept: AtomicConcept): ClassificationNode | null {
    const freshIndividual = createAnonymousIndividual('fresh-individual');
    const nodesForIndividuals = new Map<Individual, ClassificationNode | null>([[freshIndividual, null]]);
    if (this.tableau.isSatisfiable({
      loadPermanentABox: false,
      perTestPositiveFactsNoDependency: [createAtom(concept, freshIndividual)],
      nodesForIndividuals,
      reasoningTaskDescription: this.getSatTestDescription(concept)
    })) {
      const root = nodesForIndividuals.get(freshIndividual);
      if (root === null || root === undefined) throw new TypeError("Satisfiable classification test did not return its root node");
      return root;
    }
    return null;
  }

  makeConceptUnsatisfiable(concept: AtomicConcept): void {
    this.addKnownSubsumption(concept, this.bottomElement);
    this.possibleSubsumptions.mutableSuccessors(concept).clear();
  }

  isUnsatisfiable(concept: AtomicConcept): boolean {
    return this.knownSubsumptions.getSuccessors(concept).has(this.bottomElement);
  }

  readKnownSubsumersFromRootNode(subconcept: AtomicConcept, checkedNode: ClassificationNode | null | undefined): void {
    if (checkedNode === null || checkedNode === undefined) throw new TypeError("Classification test did not return its root node");
    if (!checkedNode.getCanonicalNodeDependencySet().isEmpty()) return;
    const canonical = checkedNode.getCanonicalNode();
    const binaryTable = this.tableau.getExtensionManager().getExtensionTable(2);
    for (const entry of binaryTable.retrieve(null, [canonical])) {
      const conceptObject = entry.tuple[0];
      if (conceptObject instanceof AtomicConcept
        && entry.dependencySet.isEmpty()
        && this.elements.has(conceptObject)) {
        this.addKnownSubsumption(subconcept, conceptObject);
      }
    }
  }

  updatePossibleSubsumers(): void {
    const binaryTable = this.tableau.getExtensionManager().getExtensionTable(2);
    for (const entry of binaryTable.getAllEntries()) {
      const conceptObject = entry.tuple[0];
      if (!(conceptObject instanceof AtomicConcept)) continue;
      if (!this.elements.has(conceptObject)) continue;
      const node = entry.tuple[1];
      if (!node.isActive() || node.isBlocked()) continue;
      if (this.possibleSubsumptions.getSuccessors(conceptObject).size === 0) {
        this.readPossibleSubsumersFromNodeLabel(conceptObject, node);
      } else {
        this.prunePossibleSubsumersOfConcept(conceptObject, node);
      }
    }
  }

  prunePossibleSubsumers(): void {
    const binaryTable = this.tableau.getExtensionManager().getExtensionTable(2);
    for (const entry of binaryTable.getAllEntries()) {
      const conceptObject = entry.tuple[0];
      if (!(conceptObject instanceof AtomicConcept)) continue;
      if (!this.elements.has(conceptObject)) continue;
      const node = entry.tuple[1];
      if (!node.isActive() || node.isBlocked()) continue;
      this.prunePossibleSubsumersOfConcept(conceptObject, node);
    }
  }

  prunePossibleSubsumersOfConcept(atomicConcept: AtomicConcept, node: ClassificationNode): void {
    const extensionManager = this.tableau.getExtensionManager();
    const possible = this.possibleSubsumptions.mutableSuccessors(atomicConcept);
    for (const candidate of [...possible]) {
      if (!extensionManager.containsConceptAssertion(candidate, node)) possible.delete(candidate);
    }
  }

  readPossibleSubsumersFromNodeLabel(atomicConcept: AtomicConcept, node: ClassificationNode): void {
    const binaryTable = this.tableau.getExtensionManager().getExtensionTable(2);
    for (const entry of binaryTable.retrieve(null, [node])) {
      const concept = entry.tuple[0];
      if (concept instanceof AtomicConcept && this.elements.has(concept)) {
        this.addPossibleSubsumption(atomicConcept, concept);
      }
    }
  }

  buildTransitivelyReducedHierarchy(knownSubsumptions: Graph<AtomicConcept>, elements: ReadonlySet<AtomicConcept>): Hierarchy<AtomicConcept> {
    const allSubsumers = new Map<AtomicConcept, GraphNode<AtomicConcept>>();
    for (const element of elements) {
      const extendedSubs = new Set(knownSubsumptions.getSuccessors(element));
      extendedSubs.add(this.topElement);
      extendedSubs.add(element);
      allSubsumers.set(element, new GraphNode(element, extendedSubs));
    }
    allSubsumers.set(this.bottomElement, new GraphNode(this.bottomElement, new Set(elements)));
    return DeterministicClassification.buildHierarchy(
      this.topElement, this.bottomElement, allSubsumers);
  }

  initialiseKnownSubsumptionsUsingToldSubsumers(dlClauses?: Iterable<DLClause> | null): void {
    const clauses = dlClauses || this.tableau.getPermanentDLOntology().dlClauses;
    for (const dlClause of clauses) {
      if (dlClause.getHeadLength() === 1 && dlClause.getBodyLength() === 1) {
        const headPredicate = dlClause.getHeadAtom(0)!.dlPredicate;
        const bodyPredicate = dlClause.getBodyAtom(0)!.dlPredicate;
        if (headPredicate instanceof AtomicConcept && bodyPredicate instanceof AtomicConcept) {
          if (this.elements.has(headPredicate) && this.elements.has(bodyPredicate)) {
            this.addKnownSubsumption(bodyPredicate, headPredicate);
          }
        }
      }
    }
  }

  checkUnknownSubsumersUsingEnhancedTraversal(hierarchyRelation: Relation<AtomicConcept>, startNode: HierarchyNode<AtomicConcept>, pickedElement: AtomicConcept): void {
    const visited = new Set([startNode]);
    const toProcess = [startNode];
    while (toProcess.length > 0) {
      const current = toProcess.shift()!;
      for (const subordinateElement of [...current.getChildNodes()]) {
        const element = subordinateElement.getRepresentative();
        if (visited.has(subordinateElement)) continue;
        if (hierarchyRelation.doesSubsume(element, pickedElement)) {
          this.addKnownSubsumption(pickedElement, element);
          this.addKnownSubsumptions(pickedElement, subordinateElement.getEquivalentElements());
          if (!visited.has(subordinateElement)) {
            visited.add(subordinateElement);
            toProcess.push(subordinateElement);
          }
        }
        visited.add(subordinateElement);
      }
    }
  }

  isEveryPossibleSubsumerNonSubsumer(unknownPossibleSubsumers: ReadonlySet<AtomicConcept>, pickedElement: AtomicConcept, lowerBound: number, upperBound: number): boolean {
    const size = unknownPossibleSubsumers.size;
    if (size <= lowerBound || size >= upperBound) return false;

    const freshIndividual = createAnonymousIndividual('fresh-individual');
    const subconceptAssertion = createAtom(pickedElement, freshIndividual);
    const superconceptAssertions: Atom[] = [];
    const superconcepts: AtomicConcept[] = [];
    for (const unknownSupNode of unknownPossibleSubsumers) {
      const atom = createAtom(unknownSupNode, freshIndividual);
      superconceptAssertions.push(atom);
      superconcepts.push(unknownSupNode);
    }
    const nodesForIndividuals = new Map<Individual, ClassificationNode | null>([[freshIndividual, null]]);
    const isSubsumedBy = !this.tableau.isSatisfiable({
      loadPermanentABox: false,
      perTestPositiveFactsNoDependency: [subconceptAssertion],
      perTestNegativeFactsDummyDependency: superconceptAssertions,
      nodesForIndividuals,
      reasoningTaskDescription:
        this.getSubsumedByListTestDescription(pickedElement, superconcepts)
    });
    if (!isSubsumedBy) {
      this.prunePossibleSubsumers();
    } else {
      this.readKnownSubsumersFromRootNode(pickedElement, nodesForIndividuals.get(freshIndividual));
      const possible = this.possibleSubsumptions.mutableSuccessors(pickedElement);
      for (const k of this.getAllKnownSubsumers(pickedElement)) possible.delete(k);
    }
    return !isSubsumedBy;
  }

  getAllKnownSubsumers(child: AtomicConcept): Set<AtomicConcept> {
    return this.knownSubsumptions.getReachableSuccessors(child);
  }

  // ---- Reasoning-task descriptions ----------------------------------------
  //
  // These three are split out as methods (rather than inlined template strings)
  // because `QuasiOrderClassificationForRoles` overrides them to describe the
  // tests in terms of the ROLES being classified instead of the internal proxy
  // concepts. That mirrors HermiT, where the same three are `protected` and the
  // role subclass overrides them to return
  // `ReasoningTaskDescription.isRoleSatisfiable(...)` etc.

  getSatTestDescription(atomicConcept: AtomicConcept): string {
    return `isConceptSatisfiable(${atomicConcept})`;
  }

  getSubsumptionTestDescription(subConcept: AtomicConcept, superConcept: AtomicConcept): string {
    return `isConceptSubsumedBy(${subConcept}, ${superConcept})`;
  }

  getSubsumedByListTestDescription(subConcept: AtomicConcept, superConcepts: readonly AtomicConcept[]): string {
    return `isConceptSubsumedByList(${subConcept}, [${superConcepts.join(', ')}])`;
  }

  addKnownSubsumption(subConcept: AtomicConcept, superConcept: AtomicConcept): void {
    this.knownSubsumptions.addEdge(subConcept, superConcept);
  }

  addKnownSubsumptions(subConcept: AtomicConcept, superConcepts: Iterable<AtomicConcept>): void {
    this.knownSubsumptions.addEdges(subConcept, superConcepts);
  }

  addPossibleSubsumption(subConcept: AtomicConcept, superConcept: AtomicConcept): void {
    this.possibleSubsumptions.addEdge(subConcept, superConcept);
  }
}

