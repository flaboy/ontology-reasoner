import {AtMostDataRange} from './AtMostDataRange.mjs';
import {AtMostConcept} from './AtMostConcept.mjs';
import {DescriptionGraph,ExistsDescriptionGraph} from './DescriptionGraph.mjs';
// ---------------------------------------------------------------------------
// model/DLOntology.mts — a clausified ontology: DL-clauses + ABox facts +
// signature + feature flags.
//
// Mirrors org.semanticweb.HermiT.model.DLOntology. The flags let the Reasoner
// pick cheaper strategies (isHorn → deterministic classification;
// hasInverseRoles → pairwise blocking; hasAtMostRestrictions → merging, ...).
// ---------------------------------------------------------------------------

import {AtomicConcept, AtomicNegationConcept, AtomicRole, InverseRole, DatatypeRestriction} from './DLPredicate.mjs';
import type {Predicate, Role} from './DLPredicate.mjs';
import type {Atom} from './Atom.mjs';
import type {DLClause} from './DLClause.mjs';
import type {Prefixes} from '../Prefixes.mjs';
import {Individual, Constant} from './Term.mjs';

export const INTERNAL_PREFIX = 'internal:';

export function isInternalIRI(iri: string): boolean {
  return typeof iri === 'string' && iri.startsWith(INTERNAL_PREFIX);
}

export interface DLOntologyOptions {
  readonly ontologyIRI?: string | null;
  readonly dlClauses?: Iterable<DLClause>;
  readonly queryDLClauses?: Iterable<DLClause>;
  readonly positiveFacts?: Iterable<Atom>;
  readonly negativeFacts?: Iterable<Atom>;
  readonly hasInverseRoles?: boolean;
  readonly hasAtMostRestrictions?: boolean;
  readonly hasNominals?: boolean;
  readonly hasDatatypes?: boolean;
  readonly hasUnknownDatatypeRestrictions?: boolean;
  readonly atomicConcepts?: Iterable<AtomicConcept>;
  readonly atomicObjectRoles?: Iterable<AtomicRole>;
  readonly atomicDataRoles?: Iterable<AtomicRole>;
  readonly complexObjectRoles?: Iterable<Role>;
  readonly individuals?: Iterable<Individual>;
  readonly allUnknownDatatypeRestrictions?: Iterable<DatatypeRestriction>;
  readonly definedDatatypesIRIs?: Iterable<string>;
}

export class DLOntology {
  readonly allDescriptionGraphs=new Set<DescriptionGraph>();
  getAllDescriptionGraphs():Set<DescriptionGraph>{return new Set(this.allDescriptionGraphs);}
  ontologyIRI: string | null;
  dlClauses: DLClause[];
  readonly queryDLClauses: readonly DLClause[];
  positiveFacts: Atom[];
  negativeFacts: Atom[];
  hasInverseRoles: boolean;
  hasAtMostRestrictions: boolean;
  hasCompactMaximum=false;
  hasNominals: boolean;
  hasDatatypes: boolean;
  hasUnknownDatatypeRestrictions: boolean;
  allAtomicConcepts: Set<AtomicConcept>;
  allAtomicObjectRoles: Set<AtomicRole>;
  allAtomicDataRoles: Set<AtomicRole>;
  allIndividuals: Set<Individual>;
  allUnknownDatatypeRestrictions: Set<DatatypeRestriction>;
  complexObjectRoles: Set<Role>;
  definedDatatypesIRIs: Set<string>;
  dataPropertyAssertions: Map<AtomicRole, Map<Individual, Set<Constant>>>;
  isHorn: boolean;
  numberOfExternalConcepts: number;

  /**
   *
   * Optional EXPLICIT signature sets, mirroring HermiT's constructor. When
   * given they are MERGED with the signature derived from the clauses and
   * facts: an entity declared in the ontology but never used in an axiom still
   * has to appear in the signature, because classification and realisation
   * iterate over it.
   */
  constructor(opts: DLOntologyOptions) {
    this.ontologyIRI = opts.ontologyIRI || null;
    this.dlClauses = [...new Set(opts.dlClauses || [])];
    this.queryDLClauses = [...new Set(opts.queryDLClauses || [])];
    this.positiveFacts = [...new Set(opts.positiveFacts || [])];
    this.negativeFacts = [...new Set(opts.negativeFacts || [])];
    this.hasInverseRoles = !!opts.hasInverseRoles;
    this.hasAtMostRestrictions = !!opts.hasAtMostRestrictions;
    this.hasNominals = !!opts.hasNominals;
    this.hasDatatypes = !!opts.hasDatatypes;
    this.hasUnknownDatatypeRestrictions = !!opts.hasUnknownDatatypeRestrictions;

    // ---- signature (collected from clauses + facts, then merged with any
    // ---- explicitly supplied sets) ----
    this.allAtomicConcepts = new Set(opts.atomicConcepts || []);
    this.allAtomicObjectRoles = new Set(opts.atomicObjectRoles || []);
    this.allAtomicDataRoles = new Set(opts.atomicDataRoles || []);
    this.allIndividuals = new Set(opts.individuals || []);
    this.allUnknownDatatypeRestrictions = new Set(opts.allUnknownDatatypeRestrictions || []);
    /**
     * Roles that are not simple (transitive, or containing a non-simple role
     * in a chain). HermiT uses this to decide which existential expansions may
     * reuse existing nodes.
     */
    this.complexObjectRoles = new Set(opts.complexObjectRoles || []);
    this.definedDatatypesIRIs = new Set(opts.definedDatatypesIRIs || []);
    /** role → individual → Set<Constant> (ground data property assertions). */
    this.dataPropertyAssertions = new Map();

    this.isHorn = true;
    for (const clause of this.dlClauses) {
      if (clause.getHeadLength() > 1||clause.headAtoms.some(atom=>atom.dlPredicate instanceof AtMostConcept&&(atom.dlPredicate.number>1||atom.dlPredicate.toConcept instanceof AtomicNegationConcept))) this.isHorn = false;
      for (const atom of clause.bodyAtoms) this._addPredicate(atom.dlPredicate);
      for (const atom of clause.headAtoms) this._addPredicate(atom.dlPredicate);
    }
    for (const fact of this.positiveFacts) {
      this._addPredicate(fact.dlPredicate);
      this._indexFact(fact);
    }
    for (const fact of this.negativeFacts) this._addPredicate(fact.dlPredicate);

    this.numberOfExternalConcepts = 0;
    for (const c of this.allAtomicConcepts) {
      if (!isInternalIRI(c.iri)) this.numberOfExternalConcepts++;
    }
  }

  _addPredicate(p: Predicate): void {
    if(p instanceof AtMostDataRange){this.hasCompactMaximum=true;this.hasAtMostRestrictions=true;this.hasDatatypes=true;if(p.isNonHorn)this.isHorn=false;}
    if(p instanceof AtMostConcept){this.hasCompactMaximum=true;this.hasAtMostRestrictions=true;if(p.number>1||p.toConcept instanceof AtomicNegationConcept)this.isHorn=false;}
    if(p instanceof DescriptionGraph)this.allDescriptionGraphs.add(p);
    else if(p instanceof ExistsDescriptionGraph)this.allDescriptionGraphs.add(p.descriptionGraph);
    else if (p instanceof AtomicConcept) {
      this.allAtomicConcepts.add(p);
    } else if (p instanceof AtomicRole) {
      if (p.isDataRole()) this.allAtomicDataRoles.add(p);
      else this.allAtomicObjectRoles.add(p);
    } else if (p instanceof InverseRole) {
      // inverse of an atomic role contributes the atomic role too
      if (p.inverseRole instanceof AtomicRole) this._addPredicate(p.inverseRole);
    } else if (p instanceof DatatypeRestriction) {
      this.allUnknownDatatypeRestrictions.add(p);
    }
    // AtLeastConcept / AtLeastDataRange embed roles & concepts:
    if ('onRole' in p && p.onRole) this._addPredicate(p.onRole);
    if ('toConcept' in p && p.toConcept instanceof AtomicConcept) this.allAtomicConcepts.add(p.toConcept);
    if('toConcept'in p&&p.toConcept instanceof AtomicNegationConcept)this.allAtomicConcepts.add(p.toConcept.atomicConcept);
  }

  _indexFact(atom: Atom): void {
    // Collect individuals and data property assertions.
    for (const t of atom.arguments) {
      if (t instanceof Individual) this.allIndividuals.add(t);
    }
    if (atom.getArity() === 2 && atom.dlPredicate instanceof AtomicRole && atom.dlPredicate.isDataRole()) {
      const [ind, val] = atom.arguments;
      if (ind instanceof Individual && val instanceof Constant) {
        let byInd = this.dataPropertyAssertions.get(atom.dlPredicate);
        if (!byInd) {
          byInd = new Map();
          this.dataPropertyAssertions.set(atom.dlPredicate, byInd);
        }
        let set = byInd.get(ind);
        if (!set) {
          set = new Set();
          byInd.set(ind, set);
        }
        set.add(val);
      }
    }
  }

  /**
   * Two forms, mirroring HermiT's overloaded `toString`:
   *
   *   - `toString()` — the short signature/flags summary.
   *   - `toString(prefixes)` — the full `Prefixes / Deterministic DL-clauses /
   *     Disjunctive DL-clauses / ABox / Statistics` dump that
   *     `--dump-clauses` prints.
   *
   * DIVERGENCE FROM HERMIT (deliberate, documented): HermiT threads `prefixes`
   * through `DLClause.toString(Prefixes)` and `Atom.toString(Prefixes)` so IRIs
   * inside clauses are abbreviated. This port's clause/atom renderers take no
   * arguments, so IRIs are printed in full; the supplied `prefixes` only drives
   * the `Prefixes: [...]` header. Passing an empty `Prefixes` (the CLI's `-N`
   * route) therefore yields an empty header.
   *
   */
  toString(prefixes?: Prefixes | null) {
    if (prefixes === undefined || prefixes === null) {
      return [
        `DLOntology(${this.ontologyIRI || 'anonymous'})`,
        `  clauses: ${this.dlClauses.length}`,
        `  positive facts: ${this.positiveFacts.length}`,
        `  negative facts: ${this.negativeFacts.length}`,
        `  concepts: ${this.allAtomicConcepts.size}, object roles: ${this.allAtomicObjectRoles.size}, data roles: ${this.allAtomicDataRoles.size}, individuals: ${this.allIndividuals.size}, complex roles: ${this.complexObjectRoles.size}`,
        `  flags: horn=${this.isHorn} inverse=${this.hasInverseRoles} atMost=${this.hasAtMostRestrictions} nominals=${this.hasNominals} datatypes=${this.hasDatatypes}`
      ].join('\n');
    }

    const lines = [];
    lines.push('Prefixes: [');
    for (const [name, iri] of prefixes.getPrefixIRIsByPrefixName()) {
      lines.push(`  ${name} = <${iri}>`);
    }
    lines.push(']');

    lines.push('Deterministic DL-clauses: [');
    let numDeterministicClauses = 0;
    for (const dlClause of this.dlClauses) {
      if (dlClause.getHeadLength() <= 1) {
        numDeterministicClauses++;
        lines.push(`  ${dlClause}`);
      }
    }
    lines.push(']');

    lines.push('Disjunctive DL-clauses: [');
    let numNondeterministicClauses = 0;
    let numDisjunctions = 0;
    for (const dlClause of this.dlClauses) {
      if (dlClause.getHeadLength() > 1) {
        numNondeterministicClauses++;
        numDisjunctions += dlClause.getHeadLength();
        lines.push(`  ${dlClause}`);
      }
    }
    lines.push(']');

    lines.push('ABox: [');
    for (const atom of this.positiveFacts) lines.push(`  ${atom}`);
    for (const atom of this.negativeFacts) lines.push(`  !${atom}`);
    lines.push(']');

    lines.push('Statistics: [');
    lines.push(`  Number of deterministic clauses: ${numDeterministicClauses}`);
    lines.push(`  Number of nondeterministic clauses: ${numNondeterministicClauses}`);
    lines.push(`  Number of disjunctions: ${numDisjunctions}`);
    lines.push(`  Number of positive facts: ${this.positiveFacts.length}`);
    lines.push(`  Number of negative facts: ${this.negativeFacts.length}`);
    lines.push(']');
    return lines.join('\n');
  }

  /**
   * HermiT's `getStatistics()` — the clause/flag statistics block on its own.
   */
  getStatistics() {
    let numDeterministicClauses = 0;
    let numNondeterministicClauses = 0;
    let numDisjunctions = 0;
    for (const dlClause of this.dlClauses) {
      if (dlClause.getHeadLength() <= 1) numDeterministicClauses++;
      else {
        numNondeterministicClauses++;
        numDisjunctions += dlClause.getHeadLength();
      }
    }
    return [
      'DL clauses statistics: [',
      `  Number of deterministic clauses: ${numDeterministicClauses}`,
      `  Number of nondeterministic clauses: ${numNondeterministicClauses}`,
      `  Overall number of disjunctions: ${numDisjunctions}`,
      `  Number of positive facts: ${this.positiveFacts.length}`,
      `  Number of negative facts: ${this.negativeFacts.length}`,
      `  Inverses: ${this.hasInverseRoles}`,
      `  At-Mosts: ${this.hasAtMostRestrictions}`,
      `  Datatypes: ${this.hasDatatypes}`,
      `  Nominals: ${this.hasNominals}`,
      `  Number of atomic concepts: ${this.allAtomicConcepts.size}`,
      `  Number of object properties: ${this.allAtomicObjectRoles.size}`,
      `  Number of data properties: ${this.allAtomicDataRoles.size}`,
      `  Number of individuals: ${this.allIndividuals.size}`,
      ']'
    ].join('\n');
  }

  /**
   * Whether `atomicRole` occurs anywhere in this ontology (clauses or facts).
   * HermiT's DLOntology.containsObjectRole — used by Tableau to decide whether
   * an additional ontology may be loaded incrementally.
   */
  containsObjectRole(atomicRole: Predicate) {
    if (!(atomicRole instanceof AtomicRole) || atomicRole.isDataRole()) return false;
    if (this.allAtomicObjectRoles.has(atomicRole)) return true;
    for (const clause of this.dlClauses) {
      for (const atom of clause.bodyAtoms) if (_usesRole(atom.dlPredicate, atomicRole)) return true;
      for (const atom of clause.headAtoms) if (_usesRole(atom.dlPredicate, atomicRole)) return true;
    }
    for (const fact of this.positiveFacts) if (_usesRole(fact.dlPredicate, atomicRole)) return true;
    for (const fact of this.negativeFacts) if (_usesRole(fact.dlPredicate, atomicRole)) return true;
    return false;
  }

  /** Whether `atomicConcept` occurs anywhere in this ontology. */
  containsAtomicConcept(atomicConcept: AtomicConcept) {
    return this.allAtomicConcepts.has(atomicConcept);
  }

  /** Whether `individual` occurs in a fact of this ontology. */
  containsIndividual(individual: Individual) {
    return this.allIndividuals.has(individual);
  }

  /** Whether `atomicRole` (a data role) occurs anywhere in this ontology. */
  containsDataRole(atomicRole: AtomicRole) {
    return this.allAtomicDataRoles.has(atomicRole);
  }

  // ---- HermiT-parity accessors ---------------------------------------------
  // The fields above are public, but HermiT exposes these as getters and the
  // hierarchy printers / CLI call them by name.

  getOntologyIRI() { return this.ontologyIRI; }

  getAllAtomicConcepts() { return this.allAtomicConcepts; }

  getAllAtomicObjectRoles() { return this.allAtomicObjectRoles; }

  getAllAtomicDataRoles() { return this.allAtomicDataRoles; }

  getAllIndividuals() { return this.allIndividuals; }

  getAllComplexObjectRoles() { return this.complexObjectRoles; }

  getDLClauses() { return this.dlClauses; }

  getPositiveFacts() { return this.positiveFacts; }

  getNegativeFacts() { return this.negativeFacts; }
}

function _usesRole(predicate: Predicate, atomicRole: AtomicRole): boolean {
  if (predicate === atomicRole) return true;
  if (predicate instanceof InverseRole) return _usesRole(predicate.inverseRole, atomicRole);
  if ('onRole' in predicate && predicate.onRole) return _usesRole(predicate.onRole, atomicRole);
  return false;
}
