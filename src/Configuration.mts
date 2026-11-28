import type {TableauMonitor} from './monitor/TableauMonitorAdapter.mjs';
import type {TimerOptions} from './monitor/Timer.mjs';
import type {TableauMonitorType, DirectBlockingType, BlockingStrategyType, BlockingSignatureCacheType, ExistentialStrategyType, IndividualNodeSetPolicy, FreshEntityPolicy} from './ConfigurationOptions.mjs';
export interface ReasonerProgressMonitor {
  reasonerTaskStarted?(description: string): void;
  reasonerTaskProgressChanged?(step: number, total: number): void;
  reasonerTaskStopped?(): void;
}
export type ParameterValue = string | number | boolean | null | readonly ParameterValue[] | {readonly [key: string]: ParameterValue};
import {
  TABLEAU_MONITOR_TYPE,
  DIRECT_BLOCKING_TYPE,
  BLOCKING_STRATEGY_TYPE,
  BLOCKING_SIGNATURE_CACHE_TYPE,
  EXISTENTIAL_STRATEGY_TYPE,
  INDIVIDUAL_NODE_SET_POLICY,
  FRESH_ENTITY_POLICY,
  INFERENCE_TYPE
} from './ConfigurationOptions.mjs';
/**
 * Reasoner configuration.
 *
 * Port of `org.semanticweb.HermiT.Configuration`.
 *
 * HermiT's Configuration is a mutable bag of public fields plus a handful of
 * enums. This port keeps the same shape but uses frozen string-constant objects
 * for the enums so that `Configuration.BLOCKING_STRATEGY.ANYWHERE` reads
 * naturally and `===` comparison works.
 *
 * Only the options this port actually honours are wired through to the tableau;
 * the rest are kept for API fidelity and are documented as such.
 */

class PrepareReasonerInferences {
  classClassificationRequired: boolean;
  objectPropertyClassificationRequired: boolean;
  dataPropertyClassificationRequired: boolean;
  objectPropertyDomainsRequired: boolean;
  objectPropertyRangesRequired: boolean;
  realisationRequired: boolean;
  objectPropertyRealisationRequired: boolean;
  dataPropertyRealisationRequired: boolean;
  sameAs: boolean;
  constructor(overrides: Partial<PrepareReasonerInferences> = {}) {
    this.classClassificationRequired = true;
    this.objectPropertyClassificationRequired = true;
    this.dataPropertyClassificationRequired = true;
    this.objectPropertyDomainsRequired = true;
    this.objectPropertyRangesRequired = true;
    this.realisationRequired = true;
    this.objectPropertyRealisationRequired = true;
    this.dataPropertyRealisationRequired = true;
    this.sameAs = true;
    Object.assign(this, overrides);
  }
}

class Configuration {
  ignoreUnsupportedDatatypes: boolean;
  individualTaskTimeout: number;
  useDisjunctionLearning: boolean;
  bufferChanges: boolean;
  throwInconsistentOntologyException: boolean;
  forceQuasiOrderClassification: boolean;
  static readonly TABLEAU_MONITOR_TYPE = TABLEAU_MONITOR_TYPE;
  static readonly DIRECT_BLOCKING_TYPE = DIRECT_BLOCKING_TYPE;
  static readonly BLOCKING_STRATEGY_TYPE = BLOCKING_STRATEGY_TYPE;
  static readonly BLOCKING_SIGNATURE_CACHE_TYPE = BLOCKING_SIGNATURE_CACHE_TYPE;
  static readonly EXISTENTIAL_STRATEGY_TYPE = EXISTENTIAL_STRATEGY_TYPE;
  static readonly INDIVIDUAL_NODE_SET_POLICY = INDIVIDUAL_NODE_SET_POLICY;
  static readonly FRESH_ENTITY_POLICY = FRESH_ENTITY_POLICY;
  static readonly INFERENCE_TYPE = INFERENCE_TYPE;
  static readonly PrepareReasonerInferences = PrepareReasonerInferences;

  warningMonitor: ((message: string)=>void) | null;
  reasonerProgressMonitor: ReasonerProgressMonitor | null;
  tableauMonitorType: TableauMonitorType;
  directBlockingType: DirectBlockingType;
  blockingStrategyType: BlockingStrategyType;
  blockingSignatureCacheType: BlockingSignatureCacheType;
  existentialStrategyType: ExistentialStrategyType;
  monitor: TableauMonitor | null;
  monitorOptions: TimerOptions | null;
  parameters: Map<string,ParameterValue>;
  individualNodeSetPolicy: IndividualNodeSetPolicy;
  freshEntityPolicy: FreshEntityPolicy;
  prepareReasonerInferences: PrepareReasonerInferences | null;

  /**
   * @param {object} [overrides] any public field below may be overridden
   */
  constructor(overrides: ConfigurationOptions = {}) {
    /**
     * Sink for non-fatal degradations: unsupported datatypes skipped during
     * clausification, and configuration options this port cannot honour (core
     * blocking, the blocking signature cache). Called as a plain function with
     * a single message string; when null, degradations are silent.
     * @type {?(function(string): void)}
     */
    this.warningMonitor = null;
    /**
     * Progress reporting. Duck-typed; the reasoner calls
     * `reasonerTaskStarted(description)`, `reasonerTaskProgressChanged(step, total)`
     * and `reasonerTaskStopped()` when present.
     * @type {?object}
     */
    this.reasonerProgressMonitor = null;

    this.tableauMonitorType = TABLEAU_MONITOR_TYPE.NONE;
    this.directBlockingType = DIRECT_BLOCKING_TYPE.OPTIMAL;
    this.blockingStrategyType = BLOCKING_STRATEGY_TYPE.OPTIMAL;
    // Matches HermiT's default. The signature cache IS ported (see
    // blocking/BlockingSignatureCache.js), so a stock Configuration caches.
    this.blockingSignatureCacheType = BLOCKING_SIGNATURE_CACHE_TYPE.CACHED;
    this.existentialStrategyType = EXISTENTIAL_STRATEGY_TYPE.CREATION_ORDER;

    /** Ignore axioms mentioning datatypes this port cannot handle. */
    this.ignoreUnsupportedDatatypes = false;

    /** Custom tableau monitor (duck-typed). */
    this.monitor = null;

    /**
     * Options for the well-known monitor selected by `tableauMonitorType`.
     * For `TIMING` this is passed to `new Timer(options)` and for
     * `TIMING_WITH_PAUSE` to `new TimerWithPause(options)`; both accept
     * `{out, write, writeLine}` — supply `write`/`writeLine` to capture the
     * report instead of printing it to stdout. `TimerWithPause` additionally
     * accepts `{pause, wait}`: `pause: false` disables the after-report stdin
     * pause, and `wait` replaces the blocking read entirely (used by tests).
     * @type {?object}
     */
    this.monitorOptions = null;

    /** Passed straight through to the Tableau; currently unused. */
    this.parameters = new Map();

    /**
     * Abort any single reasoning task after this many milliseconds.
     * `-1` means "no limit".
     */
    this.individualTaskTimeout = -1;

    this.individualNodeSetPolicy = INDIVIDUAL_NODE_SET_POLICY.BY_NAME;
    this.freshEntityPolicy = FRESH_ENTITY_POLICY.ALLOW;

    /**
     * Prefer disjuncts that have caused fewer clashes. On by default in HermiT.
     */
    this.useDisjunctionLearning = true;

    /** Buffer ontology changes until `flush()`. */
    this.bufferChanges = true;

    /** Throw when a query is issued against an inconsistent ontology. */
    this.throwInconsistentOntologyException = true;

    /** @type {?PrepareReasonerInferences} */
    this.prepareReasonerInferences = null;

    /**
     * Use `QuasiOrderClassification` even for Horn (deterministic) ontologies.
     * Slower in the common case but occasionally more robust.
     */
    this.forceQuasiOrderClassification = false;

    Object.assign(this, overrides);
  }

  /** HermiT calls this `getTimeOut()`. */
  getTimeOut() {
    return this.individualTaskTimeout;
  }

  getIndividualNodeSetPolicy() {
    return this.individualNodeSetPolicy;
  }

  getProgressMonitor() {
    return this.reasonerProgressMonitor;
  }

  getFreshEntityPolicy() {
    return this.freshEntityPolicy;
  }

  /** Shallow copy with a fresh `parameters` map (mirrors `Configuration.clone`). */
  clone() {
    const result = new Configuration();
    Object.assign(result, this);
    result.parameters = new Map(this.parameters);
    return result;
  }
}











export {Configuration, PrepareReasonerInferences, TABLEAU_MONITOR_TYPE, DIRECT_BLOCKING_TYPE, BLOCKING_STRATEGY_TYPE, BLOCKING_SIGNATURE_CACHE_TYPE, EXISTENTIAL_STRATEGY_TYPE, INDIVIDUAL_NODE_SET_POLICY, FRESH_ENTITY_POLICY, INFERENCE_TYPE};
export default {Configuration, PrepareReasonerInferences, TABLEAU_MONITOR_TYPE, DIRECT_BLOCKING_TYPE, BLOCKING_STRATEGY_TYPE, BLOCKING_SIGNATURE_CACHE_TYPE, EXISTENTIAL_STRATEGY_TYPE, INDIVIDUAL_NODE_SET_POLICY, FRESH_ENTITY_POLICY, INFERENCE_TYPE};

export type ConfigurationOptions = Partial<Pick<Configuration, 'warningMonitor' | 'reasonerProgressMonitor' | 'tableauMonitorType' | 'directBlockingType' | 'blockingStrategyType' | 'blockingSignatureCacheType' | 'existentialStrategyType' | 'monitor' | 'monitorOptions' | 'parameters' | 'individualNodeSetPolicy' | 'freshEntityPolicy' | 'prepareReasonerInferences' | 'ignoreUnsupportedDatatypes' | 'individualTaskTimeout' | 'useDisjunctionLearning' | 'bufferChanges' | 'throwInconsistentOntologyException' | 'forceQuasiOrderClassification'>>;
