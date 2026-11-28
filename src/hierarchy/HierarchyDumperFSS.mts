// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.

import {AtomicRole, InverseRole, THING, NOTHING, TOP_OBJECT_ROLE, BOTTOM_OBJECT_ROLE, TOP_DATA_ROLE, BOTTOM_DATA_ROLE} from '../model/DLPredicate.mjs';
import type {AtomicConcept, Role} from '../model/DLPredicate.mjs';
import type {Hierarchy, Comparator} from './Hierarchy.mjs';
import type {TextWriter} from '../cli/Writer.mjs';

function compareStrings(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export function atomicConceptComparator(c1: AtomicConcept, c2: AtomicConcept): number {
  const comparison = atomicConceptClass(c1) - atomicConceptClass(c2);
  if (comparison !== 0) return comparison;
  return compareStrings(c1.iri, c2.iri);
}

function atomicConceptClass(atomicConcept: AtomicConcept): number {
  if (atomicConcept === NOTHING) return 0;
  if (atomicConcept === THING) return 1;
  return 2;
}

export function objectRoleComparator(r1: Role, r2: Role): number {
  const comparison = objectRoleClass(r1) - objectRoleClass(r2);
  if (comparison !== 0) return comparison;
  const direction = roleDirection(r1) - roleDirection(r2);
  if (direction !== 0) return direction;
  return compareStrings(innerAtomicRole(r1).iri, innerAtomicRole(r2).iri);
}

function objectRoleClass(role: Role): number {
  if (role === BOTTOM_OBJECT_ROLE) return 0;
  if (role === TOP_OBJECT_ROLE) return 1;
  return 2;
}

export function dataRoleComparator(r1: AtomicRole, r2: AtomicRole): number {
  const comparison = dataRoleClass(r1) - dataRoleClass(r2);
  if (comparison !== 0) return comparison;
  return compareStrings(r1.iri, r2.iri);
}

function dataRoleClass(atomicRole: AtomicRole): number {
  if (atomicRole === BOTTOM_DATA_ROLE) return 0;
  if (atomicRole === TOP_DATA_ROLE) return 1;
  return 2;
}

function innerAtomicRole(role: Role): AtomicRole {
  return role instanceof InverseRole ? role.getInverse() : role;
}

function roleDirection(role: Role): number {
  return role instanceof AtomicRole ? 0 : 1;
}

function sorted<T>(iterable: Iterable<T>, comparator: Comparator<T>): T[] {
  return [...iterable].sort(comparator);
}

export class HierarchyDumperFSS {
  readonly out: TextWriter;

  constructor(out: TextWriter) {
    this.out = out;
  }

  printAtomicConceptHierarchy(atomicConceptHierarchy: Hierarchy<AtomicConcept>): void {
    for (const node of sorted(atomicConceptHierarchy.getAllNodesSet(),
      (n1, n2) => atomicConceptComparator(n1.getRepresentative(), n2.getRepresentative()))) {
      const equivs = sorted(node.getEquivalentElements(), atomicConceptComparator);
      const representative = equivs[0];
      if (representative === undefined) throw new TypeError('Hierarchy node has no equivalent representative');
      if (equivs.length > 1) {
        let first = true;
        for (const equiv of equivs) {
          if (first) {
            this.out.print(`EquivalentClasses( <${representative.iri}>`);
            first = false;
          } else {
            this.out.print(` <${equiv.iri}>`);
          }
        }
        this.out.print(' )');
        this.out.println();
      }
      if (representative !== THING) {
        for (const sub of sorted(node.getChildNodes(),
          (n1, n2) => atomicConceptComparator(n1.getRepresentative(), n2.getRepresentative()))) {
          const subRepresentative = sub.getRepresentative();
          if (subRepresentative !== NOTHING) {
            this.out.print(`SubClassOf( <${subRepresentative.iri}> <${representative.iri}> )`);
            this.out.println();
          }
        }
      }
    }
    this.out.println();
  }

  printObjectPropertyHierarchy(objectRoleHierarchy: Hierarchy<Role>): void {
    for (const node of sorted(objectRoleHierarchy.getAllNodesSet(),
      (n1, n2) => objectRoleComparator(n1.getRepresentative(), n2.getRepresentative()))) {
      const equivs = sorted(node.getEquivalentElements(), objectRoleComparator);
      const representative = equivs[0];
      if (representative === undefined) throw new TypeError('Hierarchy node has no equivalent representative');
      if (equivs.length > 1) {
        let first = true;
        for (const equiv of equivs) {
          if (first) {
            this.out.print('EquivalentObjectProperties( ');
            this._printRole(representative);
            first = false;
          } else {
            this.out.print(' ');
            this._printRole(equiv);
          }
        }
        this.out.print(' )');
        this.out.println();
      }
      if (representative !== TOP_OBJECT_ROLE) {
        for (const sub of sorted(node.getChildNodes(),
          (n1, n2) => objectRoleComparator(n1.getRepresentative(), n2.getRepresentative()))) {
          const subRepresentative = sub.getRepresentative();
          if (subRepresentative !== BOTTOM_OBJECT_ROLE) {
            this.out.print('SubObjectPropertyOf( ');
            this._printRole(subRepresentative);
            this.out.print(' ');
            this._printRole(representative);
            this.out.print(' )');
            this.out.println();
          }
        }
      }
    }
    this.out.println();
  }

  printDataPropertyHierarchy(dataRoleHierarchy: Hierarchy<AtomicRole>): void {
    for (const node of sorted(dataRoleHierarchy.getAllNodesSet(),
      (n1, n2) => dataRoleComparator(n1.getRepresentative(), n2.getRepresentative()))) {
      const equivs = sorted(node.getEquivalentElements(), dataRoleComparator);
      const representative = equivs[0];
      if (representative === undefined) throw new TypeError('Hierarchy node has no equivalent representative');
      if (equivs.length > 1) {
        let first = true;
        for (const equiv of equivs) {
          if (first) {
            this.out.print(`EquivalentDataProperties( <${representative.iri}>`);
            first = false;
          } else {
            this.out.print(` <${equiv.iri}>`);
          }
        }
        this.out.print(' )');
        this.out.println();
      }
      if (representative !== TOP_DATA_ROLE) {
        for (const sub of sorted(node.getChildNodes(),
          (n1, n2) => dataRoleComparator(n1.getRepresentative(), n2.getRepresentative()))) {
          const subRepresentative = sub.getRepresentative();
          if (subRepresentative !== BOTTOM_DATA_ROLE) {
            this.out.print(`SubDataPropertyOf( <${subRepresentative.iri}> <${representative.iri}> )`);
            this.out.println();
          }
        }
      }
    }
    this.out.println();
  }

  _printRole(role: Role): void {
    if (role instanceof AtomicRole) {
      this.out.print(`<${role.iri}>`);
    } else {
      this.out.print('ObjectInverseOf( ');
      this._printRole(role.getInverse());
      this.out.print(' )');
    }
  }
}

