/** Tableau monitor selection values; concrete monitor implementations are configured separately. */
export const TABLEAU_MONITOR_TYPE = Object.freeze({
  NONE: 'NONE',
  TIMING: 'TIMING',
  TIMING_WITH_PAUSE: 'TIMING_WITH_PAUSE',
  DEBUGGER_NO_HISTORY: 'DEBUGGER_NO_HISTORY',
  DEBUGGER_HISTORY_ON: 'DEBUGGER_HISTORY_ON'
});

/**
 * Which direct-blocking checker to use. All three values are honoured.
 *
 * HermiT substitutes its *Validated* checkers when a core blocking strategy is
 * requested; those are not ported, and core strategies degrade to `ANYWHERE`,
 * so the plain checkers are always used here.
 */
export const DIRECT_BLOCKING_TYPE = Object.freeze({
  /**
   * Single blocking even when the ontology has inverse roles. As in HermiT this
   * is a deliberate override and is not generally sound for such ontologies.
   */
  SINGLE: 'SINGLE',
  /** Pairwise blocking even when the ontology has no inverse roles. */
  PAIR_WISE: 'PAIR_WISE',
  /** single when the ontology has no inverse roles, pairwise otherwise. */
  OPTIMAL: 'OPTIMAL'
});

/** Which nodes are considered as candidate blockers. */
export const BLOCKING_STRATEGY_TYPE = Object.freeze({
  /** A blocker may be any earlier unblocked tree node. Implemented. */
  ANYWHERE: 'ANYWHERE',
  /** A blocker must be one of the node's own ancestors. Implemented. */
  ANCESTOR: 'ANCESTOR',
  /**
   * Approximate core blocking. NOT implemented — degrades to `ANYWHERE` with a
   * `warningMonitor` warning. Full equivalence of all blocking combinations remains under validation.
   */
  COMPLEX_CORE: 'COMPLEX_CORE',
  /** Approximate core blocking. NOT implemented — see `COMPLEX_CORE`. */
  SIMPLE_CORE: 'SIMPLE_CORE',
  /**
   * HermiT picks SIMPLE_CORE for ontologies with nominals and ANYWHERE
   * otherwise. SIMPLE_CORE is not ported, so this port always resolves OPTIMAL
   * to ANYWHERE — which is also HermiT's choice in the no-nominals case.
   */
  OPTIMAL: 'OPTIMAL'
});

/**
 * Blocker caching. `CACHED` enables the ported `blocking/BlockingSignatureCache`:
 * blocker shapes are remembered across models so a later node can be blocked by
 * a remembered signature instead of by a live node. Pure performance — reasoning
 * results are unchanged. The default is `CACHED`, matching HermiT.
 */
export const BLOCKING_SIGNATURE_CACHE_TYPE = Object.freeze({
  /** Cache blocker signatures across models (HermiT's default). */
  CACHED: 'CACHED',
  /** Run without a blocking signature cache. */
  NOT_CACHED: 'NOT_CACHED'
});

/** How existentials are expanded. */
export const EXISTENTIAL_STRATEGY_TYPE = Object.freeze({
  /** Breadth-first-ish; deterministic. HermiT's default. */
  CREATION_ORDER: 'CREATION_ORDER',
  /** Reuse existing individuals first; smaller models, more non-determinism. */
  INDIVIDUAL_REUSE: 'INDIVIDUAL_REUSE',
  /** Deterministic individual reuse for EL ontologies. */
  EL: 'EL'
});

/** How realisation groups individuals into nodes. */
export const INDIVIDUAL_NODE_SET_POLICY = Object.freeze({
  BY_NAME: 'BY_NAME',
  BY_SAME_AS: 'BY_SAME_AS'
});

/** What to do when a query mentions an entity absent from the signature. */
export const FRESH_ENTITY_POLICY = Object.freeze({
  ALLOW: 'ALLOW',
  DISALLOW: 'DISALLOW'
});

/** Which inference types `precomputeInferences` should run. */
export const INFERENCE_TYPE = Object.freeze({
  CLASS_HIERARCHY: 'CLASS_HIERARCHY',
  OBJECT_PROPERTY_HIERARCHY: 'OBJECT_PROPERTY_HIERARCHY',
  DATA_PROPERTY_HIERARCHY: 'DATA_PROPERTY_HIERARCHY',
  CLASS_ASSERTIONS: 'CLASS_ASSERTIONS',
  OBJECT_PROPERTY_ASSERTIONS: 'OBJECT_PROPERTY_ASSERTIONS',
  DATA_PROPERTY_ASSERTIONS: 'DATA_PROPERTY_ASSERTIONS',
  SAME_INDIVIDUAL: 'SAME_INDIVIDUAL',
  DIFFERENT_INDIVIDUALS: 'DIFFERENT_INDIVIDUALS',
  DISJOINT_CLASSES: 'DISJOINT_CLASSES'
});


export type TableauMonitorType = typeof TABLEAU_MONITOR_TYPE[keyof typeof TABLEAU_MONITOR_TYPE];
export type DirectBlockingType = typeof DIRECT_BLOCKING_TYPE[keyof typeof DIRECT_BLOCKING_TYPE];
export type BlockingStrategyType = typeof BLOCKING_STRATEGY_TYPE[keyof typeof BLOCKING_STRATEGY_TYPE];
export type BlockingSignatureCacheType = typeof BLOCKING_SIGNATURE_CACHE_TYPE[keyof typeof BLOCKING_SIGNATURE_CACHE_TYPE];
export type ExistentialStrategyType = typeof EXISTENTIAL_STRATEGY_TYPE[keyof typeof EXISTENTIAL_STRATEGY_TYPE];
export type IndividualNodeSetPolicy = typeof INDIVIDUAL_NODE_SET_POLICY[keyof typeof INDIVIDUAL_NODE_SET_POLICY];
export type FreshEntityPolicy = typeof FRESH_ENTITY_POLICY[keyof typeof FRESH_ENTITY_POLICY];
export type InferenceType = typeof INFERENCE_TYPE[keyof typeof INFERENCE_TYPE];
