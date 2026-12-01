import {Semantic as S} from '../lib/owl/SemanticVocabulary.mjs';
import type {InputAxiom, NormalizationAxiom, NormalizationEntity, OntologyDocument} from '../lib/structural/normalization-model.mjs';
import type {ClausificationInput} from '../lib/structural/OWLClausification.mjs';
import type {ConfigurationOptions} from '../lib/Configuration.mjs';
import type {Tableau} from '../lib/tableau/Tableau.mjs';
import type {BranchingPoint} from '../lib/tableau/BranchingPoint.mjs';
import {Node, NodeSet} from '../lib/reasoner/Node.mjs';
export interface TestOntology extends OntologyDocument {getAxioms():InputAxiom[];addAxiom(axiom:InputAxiom):void;removeAxiom(axiom:InputAxiom):void;readonly _axioms:InputAxiom[]}
/** Deliberately feed invalid values to runtime validation without forging model types. */
export function invokeRuntimeGuard(target:unknown,...args:unknown[]):unknown {if(typeof target!=='function')throw new TypeError('Runtime guard target is not callable');const result:unknown=Reflect.apply(target,undefined,args);return result;}
import * as E from '../lib/owl/OWLExpressions.mjs';
import {createReasoner} from '../lib/reasoner/Reasoner.mjs';
// ---------------------------------------------------------------------------
// test/helpers.js — shared fixtures for the `node --test` suite.
//
// The smoke scripts under `scripts/` are exhaustive, hand-rolled assertion
// harnesses. This suite is the `node:test` front door: smaller, focused, and
// covering the regressions that were actually found and fixed. Both run under
// `npm test`.
// ---------------------------------------------------------------------------



const EX = 'http://example.org/test#';

const cls = (n: string) => E.owlClass(EX + n);
const op = (n: string) => E.objectProperty(EX + n);
const dp = (n: string) => E.dataProperty(EX + n);
const ind = (n: string) => E.namedIndividual(EX + n);
const dt = (n: string) => E.datatype(EX + n);

const AT = E.AxiomType;

const declaration = (entity: NormalizationEntity): NormalizationAxiom<typeof S.Declaration> => ({ axiomType: S.Declaration, entity });
const datatypeDefinition = (datatype: E.OWLDatatype, dataRange: E.DataRange): NormalizationAxiom<typeof S.DatatypeDefinition> =>
  ({ axiomType: S.DatatypeDefinition, datatype, dataRange });
const dataPropertyRange = (property: E.OWLDataProperty, range: E.DataRange): NormalizationAxiom<typeof S.DataPropertyRange> =>
  ({ axiomType: S.DataPropertyRange, property, range });
const differentIndividuals = (individuals: readonly E.Individual[]) =>
  E.differentIndividuals(individuals);

/**
 * A minimal protege-js-shaped ontology: `getAxioms()` returns an ARRAY.
 *
 * It is MUTABLE (`addAxiom`/`removeAxiom`) because HermiT's incremental API
 * treats the ontology as the source of truth — the OWL API mutates the
 * ontology first, then fires an `OWLOntologyChange` that the reasoner merely
 * buffers; `flush()` re-clausifies the already-updated ontology.
 */
function ontology(axioms: Iterable<InputAxiom>, iri: string = EX + 'test'): TestOntology {
  const list = [...new Set(axioms)];
  return {
    getAxioms: () => list.slice(),
    getOntologyID: () => ({ ontologyIRI: iri }),
    addAxiom(ax: InputAxiom) { if (!list.includes(ax)) list.push(ax); },
    removeAxiom(ax: InputAxiom) { const i = list.indexOf(ax); if (i >= 0) list.splice(i, 1); },
    _axioms: list
  };
}

/**
 * A tableau monitor that records backjump distances.
 *
 * `Tableau.backtrackTo(n)` calls `backtrackToStarted(branchingPoint: BranchingPoint)` BEFORE
 * lowering `currentBranchingPoint`, so at that moment
 * `tableau.currentBranchingPoint` is still the level we jump FROM and
 * `branchingPoint.level` is the level we jump TO.
 *
 * Injected via `Configuration.monitor` — `Reasoner.createTableau` reads
 * `configuration.monitor || null` and, when a well-known monitor is also
 * selected via `tableauMonitorType`, forks the two with a
 * `TableauMonitorFork`; with the default `NONE` the custom monitor is used
 * verbatim.
 */
class BackjumpRecorder {
 tableau: Tableau | null;
 backtracks: {from:number;to:number;skipped:number}[];
 maxSkipped:number;
 branchingPointsPushed:number;
  constructor() {
    this.tableau = null;
    this.backtracks = [];
    this.maxSkipped = 0;
    this.branchingPointsPushed = 0;
  }

  setTableau(tableau: Tableau) { this.tableau = tableau; }

  pushBranchingPointStarted() { this.branchingPointsPushed++; }

  backtrackToStarted(branchingPoint: BranchingPoint) {
    if(this.tableau===null)throw new Error('Recorder is not initialized');
    const from = this.tableau.currentBranchingPoint;
    const to = branchingPoint.level;
    const skipped = from - to;
    this.backtracks.push({ from, to, skipped });
    if (skipped > this.maxSkipped) this.maxSkipped = skipped;
  }
}

/** Build a reasoner plus its recorder in one call. */
function recordingReasoner(axioms: Iterable<InputAxiom>, extraConfig?: ConfigurationOptions) {
  const rec = new BackjumpRecorder();

  const r = createReasoner(ontology(axioms),
    Object.assign({ monitor: rec }, extraConfig || {}));
  return { r, rec };
}

/**
 * Build a plain reasoner over `axioms` with optional configuration overrides.
 *
 * The caller owns disposal (`r.dispose()`), so tests can inspect the tableau
 * afterwards — which is what makes configuration options observable.
 */
function createR(onto: ClausificationInput, extraConfig?: ConfigurationOptions) {

  return createReasoner(onto, extraConfig || {});
}

/** Flatten a Node OR NodeSet to an array of IRI strings. */
function iris<T,>(nodeOrNodeSet: Node<T>|NodeSet<T>): string[] {const items=nodeOrNodeSet instanceof NodeSet?nodeOrNodeSet.getFlattened():nodeOrNodeSet.getEntities();return [...items].map(x=>E.iriString(x)).filter((value):value is string=>value!==null).sort();}


export {E, AT, EX, cls, op, dp, ind, dt, declaration, datatypeDefinition, dataPropertyRange, differentIndividuals, ontology, BackjumpRecorder, recordingReasoner, createR, iris};
export default {E, AT, EX, cls, op, dp, ind, dt, declaration, datatypeDefinition, dataPropertyRange, differentIndividuals, ontology, BackjumpRecorder, recordingReasoner, createR, iris};

export function required<T,>(value:T|null|undefined):T {if(value===null||value===undefined)throw new Error('Required fixture value is missing');return value;}
export function at<T,>(values:readonly T[],index:number):T {return required(values[index]);}
export function errorValue(value:unknown):Error & {readonly optopt?:unknown} {if(!(value instanceof Error))throw new Error('Expected an Error instance');return value;}
export function constructRuntimeGuard(target:unknown,...args:unknown[]):unknown {if(typeof target!=='function')throw new TypeError('Runtime guard constructor is not callable');const result:unknown=Reflect.construct(target,args);return result;}
