import {Semantic as S,semanticName} from '../owl/SemanticVocabulary.mjs';
// Reference: HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.

import {Prefixes} from '../Prefixes.mjs';
import type {Hierarchy, HierarchyNodeVisitor} from './Hierarchy.mjs';
import type {HierarchyNode, ReadonlyHierarchySet} from './HierarchyNode.mjs';
import type {PrintWriter} from '../cli/Writer.mjs';
import {AtomicRole, InverseRole, THING, NOTHING, TOP_OBJECT_ROLE, BOTTOM_OBJECT_ROLE, TOP_DATA_ROLE, BOTTOM_DATA_ROLE} from '../model/DLPredicate.mjs';
import type {AtomicConcept, Role} from '../model/DLPredicate.mjs';

const OWL_PREFIX_IRI = Prefixes.SEMANTIC_WEB_PREFIXES['owl:'];

function compareStrings(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export const IdentityTransformer = Object.freeze({
  transform<T>(element: T): T { return element; },
  determineRepresentative<T>(_oldRepresentative: T, newEquivalentElements: ReadonlyHierarchySet<T>): T {
    const first = newEquivalentElements[Symbol.iterator]().next();
    if (first.done) throw new TypeError('Hierarchy transformation has no equivalent representative');
    return first.value;
  }
});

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

export function roleComparator(r1: Role, r2: Role): number {
  const comparison = roleClass(r1) - roleClass(r2);
  if (comparison !== 0) return comparison;
  const direction = roleDirection(r1) - roleDirection(r2);
  if (direction !== 0) return direction;
  return compareStrings(innerAtomicRole(r1).iri, innerAtomicRole(r2).iri);
}

function roleClass(role: Role): number {
  if (role === BOTTOM_OBJECT_ROLE) return 0;
  if (role === TOP_OBJECT_ROLE) return 1;
  if (role === BOTTOM_DATA_ROLE) return 2;
  if (role === TOP_DATA_ROLE) return 3;
  return 4;
}

function innerAtomicRole(role: Role): AtomicRole {
  return role instanceof InverseRole ? role.getInverse() : role;
}

function roleDirection(role: Role): number {
  return role instanceof AtomicRole ? 0 : 1;
}

export class HierarchyPrinterFSS {
  readonly out: PrintWriter;
  readonly defaultPrefixIRI: string;
  readonly prefixIRIs: Set<string>;
  prefixes: Prefixes | null;

  constructor(out: PrintWriter, defaultPrefixIRI: string) {
    this.out = out;
    this.defaultPrefixIRI = defaultPrefixIRI;

    this.prefixIRIs = new Set();
    this.prefixIRIs.add(defaultPrefixIRI);
    this.prefixIRIs.add(OWL_PREFIX_IRI);

    this.prefixes = null;
  }

  loadAtomicConceptPrefixIRIs(atomicConcepts: Iterable<AtomicConcept>): void {
    for (const atomicConcept of atomicConcepts) {
      this._loadPrefixIRI(atomicConcept.iri);
    }
  }

  loadAtomicRolePrefixIRIs(atomicRoles: Iterable<AtomicRole>): void {
    for (const atomicRole of atomicRoles) {
      this._loadPrefixIRI(atomicRole.iri);
    }
  }

  _loadPrefixIRI(iri: string): void {
    if (typeof iri !== 'string') return;
    const hashIndex = iri.indexOf('#');
    if (hashIndex === -1) return;
    const prefixIRI = iri.substring(0, hashIndex + 1);
    const localName = iri.substring(hashIndex + 1);
    if (Prefixes.isValidLocalName(localName)) this.prefixIRIs.add(prefixIRI);
  }

  startPrinting(): void {
    this.prefixes = new Prefixes();
    this.prefixes.declareDefaultPrefix(this.defaultPrefixIRI);
    // HermiT declares `owl:` unconditionally; that throws when the ontology's
    // own default prefix IRI IS the OWL namespace. Guarded here.
    if (this.prefixes.getPrefixName(OWL_PREFIX_IRI) === undefined) {
      this.prefixes.declarePrefix('owl:', OWL_PREFIX_IRI);
    }
    let index = 1;
    for (const prefixIRI of [...this.prefixIRIs].sort(compareStrings)) {
      if (prefixIRI !== this.defaultPrefixIRI && prefixIRI !== OWL_PREFIX_IRI) {
        this.prefixes.declarePrefix(`a${index++}:`, prefixIRI);
      }
    }
    for (const [name, iri] of this.prefixes.getPrefixIRIsByPrefixName()) {
      if (name !== 'owl:') this.out.println(`Prefix(${name}=<${iri}>)`);
    }
    this.out.println();
    this.out.println(`Ontology(<${this.prefixes.getPrefixIRI(':')}>`);
    this.out.println();
  }

  printAtomicConceptHierarchy(atomicConceptHierarchy: Hierarchy<AtomicConcept>): void {
    const sortedHierarchy = atomicConceptHierarchy.transform<AtomicConcept>(
      IdentityTransformer, atomicConceptComparator);
    const printer = new AtomicConceptPrinter(this, sortedHierarchy.getBottomNode());
    sortedHierarchy.traverseDepthFirst(printer);
    printer.printNode(0, sortedHierarchy.getBottomNode(), null, true);
  }

  printRoleHierarchy<T extends Role>(roleHierarchy: Hierarchy<T>, objectProperties: boolean): void {
    const sortedHierarchy = roleHierarchy.transform<T>(IdentityTransformer, roleComparator);
    const printer = new RolePrinter(this, sortedHierarchy, objectProperties);
    sortedHierarchy.traverseDepthFirst(printer);
    printer.printNode(0, sortedHierarchy.getBottomNode(), null, true);
  }

  endPrinting(): void {
    this.out.println();
    this.out.println(')');
    this.out.flush();
  }
}

function printNodeLine(printer: HierarchyPrinterFSS, level: number, fragments: readonly string[]): void {
  printer.out.print(' '.repeat(2 * level));
  printer.out.print(fragments.filter((f) => f !== null && f !== '').join(' '));
  printer.out.println();
}

export class AtomicConceptPrinter implements HierarchyNodeVisitor<AtomicConcept> {
  readonly owner: HierarchyPrinterFSS;
  readonly bottomNode: HierarchyNode<AtomicConcept>;
  constructor(owner: HierarchyPrinterFSS, bottomNode: HierarchyNode<AtomicConcept>) {
    this.owner = owner;
    this.bottomNode = bottomNode;
  }

  redirect(): boolean { return true; }

  visit(level: number, node: HierarchyNode<AtomicConcept>, parentNode: HierarchyNode<AtomicConcept> | null, firstVisit: boolean): void {
    if (node !== this.bottomNode) this.printNode(level, node, parentNode, firstVisit);
  }

  printNode(level: number, node: HierarchyNode<AtomicConcept>, parentNode: HierarchyNode<AtomicConcept> | null, firstVisit: boolean): void {
    const equivalences = node.getEquivalentElements();
    const printSubClassOf = parentNode !== null;
    const printEquivalences = firstVisit && equivalences.size > 1;
    let printDeclarations = false;
    if (firstVisit) {
      for (const atomicConcept of equivalences) {
        if (needsConceptDeclaration(atomicConcept)) { printDeclarations = true; break; }
      }
    }
    if (!printSubClassOf && !printEquivalences && !printDeclarations) return;

    const fragments: string[] = [];
    if (printSubClassOf) {
      fragments.push(`SubClassOf( ${this._print(node.getRepresentative())} `
        + `${this._print(parentNode!.getRepresentative())} )`);
    }
    if (printEquivalences) {
      const parts = [...equivalences].map((c) => this._print(c));
      fragments.push(`EquivalentClasses(${parts.map((p) => ` ${p}`).join('')} )`);
    }
    if (printDeclarations) {
      for (const atomicConcept of equivalences) {
        if (needsConceptDeclaration(atomicConcept)) {
          fragments.push(`Declaration( Class( ${this._print(atomicConcept)} ) )`);
        }
      }
    }
    printNodeLine(this.owner, level, fragments);
  }

  _print(atomicConcept: AtomicConcept): string {
    return prefixesOf(this.owner).abbreviateIRI(atomicConcept.iri);
  }
}

function needsConceptDeclaration(atomicConcept: AtomicConcept): boolean {
  return atomicConcept !== NOTHING && atomicConcept !== THING;
}

export class RolePrinter<T extends Role = Role> implements HierarchyNodeVisitor<T> {
  readonly owner: HierarchyPrinterFSS;
  readonly hierarchy: Hierarchy<T>;
  readonly objectProperties: boolean;
  constructor(owner: HierarchyPrinterFSS, hierarchy: Hierarchy<T>, objectProperties: boolean) {
    this.owner = owner;
    this.hierarchy = hierarchy;
    this.objectProperties = objectProperties;
  }

  redirect(): boolean { return true; }

  visit(level: number, node: HierarchyNode<T>, parentNode: HierarchyNode<T> | null, firstVisit: boolean): void {
    if (node !== this.hierarchy.getBottomNode()) {
      this.printNode(level, node, parentNode, firstVisit);
    }
  }

  printNode(level: number, node: HierarchyNode<T>, parentNode: HierarchyNode<T> | null, firstVisit: boolean): void {
    const equivalences = node.getEquivalentElements();
    const printSubPropertyOf = parentNode !== null;
    const printEquivalences = firstVisit && equivalences.size > 1;
    let printDeclarations = false;
    if (firstVisit) {
      for (const role of equivalences) {
        if (needsRoleDeclaration(role)) { printDeclarations = true; break; }
      }
    }
    if (!printSubPropertyOf && !printEquivalences && !printDeclarations) return;

    const subKeyword = semanticName(this.objectProperties ? S.SubObjectPropertyOf : S.SubDataPropertyOf);
    const equivKeyword = this.objectProperties
      ? semanticName(S.EquivalentObjectProperties) : semanticName(S.EquivalentDataProperties);
    const entityKeyword = semanticName(this.objectProperties ? S.ObjectProperty : S.DataProperty);

    const fragments: string[] = [];
    if (printSubPropertyOf) {
      fragments.push(`${subKeyword}( ${this._print(node.getRepresentative())} `
        + `${this._print(parentNode!.getRepresentative())} )`);
    }
    if (printEquivalences) {
      const parts = [...equivalences].map((r) => this._print(r));
      fragments.push(`${equivKeyword}(${parts.map((p) => ` ${p}`).join('')} )`);
    }
    if (printDeclarations) {
      for (const role of equivalences) {
        if (needsRoleDeclaration(role)) {
          fragments.push(`Declaration( ${entityKeyword}( ${this._print(role)} ) )`);
        }
      }
    }
    printNodeLine(this.owner, level, fragments);
  }

  _print(role: Role): string {
    if (role instanceof AtomicRole) return prefixesOf(this.owner).abbreviateIRI(role.iri);
    return `ObjectInverseOf( ${this._print(role.getInverse())} )`;
  }
}

function needsRoleDeclaration(role: Role): boolean {
  return role !== BOTTOM_OBJECT_ROLE
    && role !== TOP_OBJECT_ROLE
    && role !== BOTTOM_DATA_ROLE
    && role !== TOP_DATA_ROLE
    && role instanceof AtomicRole;
}

function prefixesOf(owner: HierarchyPrinterFSS): Prefixes {
  if (owner.prefixes === null) throw new TypeError('Hierarchy printing has not been started');
  return owner.prefixes;
}
