// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
import {QuasiOrderClassification} from './QuasiOrderClassification.mjs';
import type {QuasiOrderClassificationTableau} from './QuasiOrderClassification.mjs';
import type {ClassificationProgressMonitor} from './DeterministicClassification.mjs';
import {AtomicRole} from '../model/DLPredicate.mjs';
import type {AtomicConcept, Role} from '../model/DLPredicate.mjs';
import type {DLClause} from '../model/DLClause.mjs';

/** Proxy-concept classification retains told role inclusions and inverse symmetry. */
export class QuasiOrderClassificationForRoles extends QuasiOrderClassification {
  readonly hasInverses: boolean;
  readonly conceptsForRoles: ReadonlyMap<Role, AtomicConcept>;
  readonly rolesForConcepts: ReadonlyMap<AtomicConcept, Role>;
  constructor(tableau: QuasiOrderClassificationTableau, progressMonitor: ClassificationProgressMonitor | null | undefined, topElement: AtomicConcept, bottomElement: AtomicConcept, elements: ReadonlySet<AtomicConcept>, hasInverses: boolean, conceptsForRoles: ReadonlyMap<Role, AtomicConcept>, rolesForConcepts: ReadonlyMap<AtomicConcept, Role>) {
    super(tableau, progressMonitor, topElement, bottomElement, elements);
    this.hasInverses = hasInverses; this.conceptsForRoles = conceptsForRoles; this.rolesForConcepts = rolesForConcepts;
  }
  override initialiseKnownSubsumptionsUsingToldSubsumers(dlClauses?: Iterable<DLClause> | null): void {
    const clauses = dlClauses ?? this.tableau.getPermanentDLOntology().dlClauses;
    for (const clause of clauses) {
      if (clause.getHeadLength() !== 1 || clause.getBodyLength() !== 1) continue;
      const head = clause.getHeadAtom(0)!, body = clause.getBodyAtom(0)!;
      const headPredicate = head.dlPredicate, bodyPredicate = body.dlPredicate;
      if (!(headPredicate instanceof AtomicRole) || !(bodyPredicate instanceof AtomicRole)) continue;
      const headConcept = this.conceptsForRoles.get(headPredicate), bodyConcept = this.conceptsForRoles.get(bodyPredicate);
      // Missing proxy entries are skipped rather than inserting undefined graph elements.
      if (headConcept === undefined || bodyConcept === undefined) continue;
      if (body.getArgument(0) !== head.getArgument(0)) {
        const inverseBodyConcept = this.conceptsForRoles.get(bodyPredicate.getInverse());
        if (inverseBodyConcept !== undefined) this.addKnownSubsumption(inverseBodyConcept, headConcept);
      } else this.addKnownSubsumption(bodyConcept, headConcept);
    }
  }
  override addKnownSubsumption(subConcept: AtomicConcept, superConcept: AtomicConcept): void {
    super.addKnownSubsumption(subConcept, superConcept);
    if (!this.hasInverses) return;
    const mirrored = this._inversePair(subConcept, superConcept);
    if (mirrored !== null) super.addKnownSubsumption(mirrored[0], mirrored[1]);
  }
  override addPossibleSubsumption(subConcept: AtomicConcept, superConcept: AtomicConcept): void {
    super.addPossibleSubsumption(subConcept, superConcept);
    if (!this.hasInverses) return;
    const mirrored = this._inversePair(subConcept, superConcept);
    if (mirrored !== null) super.addPossibleSubsumption(mirrored[0], mirrored[1]);
  }
  _inversePair(subConcept: AtomicConcept, superConcept: AtomicConcept): readonly [AtomicConcept, AtomicConcept] | null {
    const subRole = this.rolesForConcepts.get(subConcept), superRole = this.rolesForConcepts.get(superConcept);
    if (subRole === undefined || superRole === undefined) return null;
    const sub = this.conceptsForRoles.get(subRole.getInverse()), sup = this.conceptsForRoles.get(superRole.getInverse());
    return sub === undefined || sup === undefined ? null : [sub, sup];
  }
  override getSatTestDescription(concept: AtomicConcept): string { return `isObjectRoleSatisfiable(${this._role(concept)})`; }
  override getSubsumptionTestDescription(sub: AtomicConcept, sup: AtomicConcept): string { return `isObjectRoleSubsumedBy(${this._role(sub)}, ${this._role(sup)})`; }
  override getSubsumedByListTestDescription(sub: AtomicConcept, supers: readonly AtomicConcept[]): string {
    return `isObjectRoleSubsumedByList(${this._role(sub)}, [${supers.map(concept => this._role(concept)).join(', ')}])`;
  }
  _role(concept: AtomicConcept): Role | AtomicConcept { return this.rolesForConcepts.get(concept) ?? concept; }
}
