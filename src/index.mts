import {FreshEntitiesException as __export_FreshEntitiesException} from './reasoner/Reasoner.mjs';
import {InconsistentOntologyException as __export_InconsistentOntologyException} from './reasoner/Reasoner.mjs';
import {PrepareReasonerInferences as __export_PrepareReasonerInferences} from './Configuration.mjs';
import {Configuration as __export_Configuration} from './Configuration.mjs';
import {Reasoner as __export_Reasoner} from './reasoner/Reasoner.mjs';
import * as Reasoner from './reasoner/Reasoner.mjs';
import { Node, NodeSet } from './reasoner/Node.mjs';
import { EntailmentChecker } from './reasoner/EntailmentChecker.mjs';
import * as Configuration from './Configuration.mjs';
import { Prefixes } from './Prefixes.mjs';
import * as E from './owl/OWLExpressions.mjs';
import * as P from './model/DLPredicate.mjs';
import { DLOntology } from './model/DLOntology.mjs';
import { OWLClausification } from './structural/OWLClausification.mjs';
import {
  ReducedABoxOnlyClausification,
  INDIVIDUAL_AXIOM_TYPES,
  INCREMENTAL_CLASS_EXPRESSION_TYPES
} from './structural/ReducedABoxOnlyClausification.mjs';
import { Tableau } from './tableau/Tableau.mjs';
import { DatalogEngine, NullExistentialExpansionStrategy } from './datalog/DatalogEngine.mjs';
import {
  ConjunctiveQuery,
  QueryResultCollector,
  CollectingQueryResultCollector
} from './datalog/ConjunctiveQuery.mjs';
import { buildQuerySpec, toAtom, toTerm, querySpecToString } from './datalog/QuerySpec.mjs';
import { createAtom } from './model/Atom.mjs';
import {
  Term,
  Variable,
  Individual,
  Constant,
  createVariable,
  createIndividual,
  createConstant
} from './model/Term.mjs';
import { TableauMonitorAdapter } from './monitor/TableauMonitorAdapter.mjs';
import { CountingMonitor } from './monitor/CountingMonitor.mjs';
import { Timer } from './monitor/Timer.mjs';
import { TimerWithPause } from './monitor/TimerWithPause.mjs';
import { MemoryConsumptionMonitor } from './monitor/MemoryConsumptionMonitor.mjs';
import { TableauMonitorFork } from './monitor/TableauMonitorFork.mjs';
import { ProtegeAdapter, reasonerFor } from './adapter/protege.mjs';
import { HierarchyDumperFSS } from './hierarchy/HierarchyDumperFSS.mjs';
import { HierarchyPrinterFSS } from './hierarchy/HierarchyPrinterFSS.mjs';
import * as CommandLine from './cli/CommandLine.mjs';
import * as CliWriter from './cli/Writer.mjs';
import * as CliOptions from './cli/Options.mjs';
// ---------------------------------------------------------------------------
// src/index.js — public entry point for DL-JS-REASONER.
//
// A JavaScript port of HermiT's hypertableau reasoner. It consumes
// protege-js-shaped OWL axioms / class expressions (plain objects with
// `axiomType`, `type`, `entityType` fields), so an ontology parsed by
// protege-js can be handed straight to `createReasoner`.
//
// Typical use:
//
//   const protege = require('@skaterqiang/protege-js');
//   const { createReasoner, E } = require('dl-js-reasoner');
//
//   const ont = new protege.OntologyLoader().loadFromFile('pizza.owl');
//   const r = createReasoner(ont);
//   r.isConsistent();                                  // true
//   r.isSatisfiable(E.owlClass('http://...#MeatEater'));
//   r.isEntailed(E.subclassOf(A, B));
//   r.getSuperClasses(A, true).getFlattened();
//
// The reasoner is the OWL API's `OWLReasoner` in spirit: `isConsistent`,
// `isSatisfiable`, `isSubClassOf`, `getSuperClasses`/`getSubClasses`,
// `classifyClasses`, `hasType`/`getTypes`, `isSameIndividual`,
// `isEntailed`, plus property-characteristic and property-hierarchy queries.
// ---------------------------------------------------------------------------

const __export_createReasoner = Reasoner.createReasoner;
const __export_createNonBufferingReasoner = Reasoner.createNonBufferingReasoner;
const __export_FRESH_ENTITY_POLICY = Configuration.FRESH_ENTITY_POLICY;
const __export_INFERENCE_TYPE = Configuration.INFERENCE_TYPE;
const __export_INDIVIDUAL_NODE_SET_POLICY = Configuration.INDIVIDUAL_NODE_SET_POLICY;
const __export_BLOCKING_STRATEGY_TYPE = Configuration.BLOCKING_STRATEGY_TYPE;
const __export_BLOCKING_SIGNATURE_CACHE_TYPE = Configuration.BLOCKING_SIGNATURE_CACHE_TYPE;
const __export_DIRECT_BLOCKING_TYPE = Configuration.DIRECT_BLOCKING_TYPE;
const __export_EXISTENTIAL_STRATEGY_TYPE = Configuration.EXISTENTIAL_STRATEGY_TYPE;
const __export_TABLEAU_MONITOR_TYPE = Configuration.TABLEAU_MONITOR_TYPE;
const __export_OWLExpressions = E;
const __export_AxiomType = E.AxiomType;
const __export_EntityType = E.EntityType;
const __export_ClassExpressionType = E.ClassExpressionType;
const __export_NON_LOGICAL_AXIOM_TYPES = E.NON_LOGICAL_AXIOM_TYPES;
const __export_DLPredicate = P;
const __export_REASONER_NAME = Reasoner.REASONER_NAME;
const __export_REASONER_VERSION = Reasoner.REASONER_VERSION;
export {__export_Reasoner as Reasoner, __export_createReasoner as createReasoner, __export_createNonBufferingReasoner as createNonBufferingReasoner, __export_InconsistentOntologyException as InconsistentOntologyException, __export_FreshEntitiesException as FreshEntitiesException, EntailmentChecker, Node, NodeSet, __export_Configuration as Configuration, __export_PrepareReasonerInferences as PrepareReasonerInferences, __export_FRESH_ENTITY_POLICY as FRESH_ENTITY_POLICY, __export_INFERENCE_TYPE as INFERENCE_TYPE, __export_INDIVIDUAL_NODE_SET_POLICY as INDIVIDUAL_NODE_SET_POLICY, __export_BLOCKING_STRATEGY_TYPE as BLOCKING_STRATEGY_TYPE, __export_BLOCKING_SIGNATURE_CACHE_TYPE as BLOCKING_SIGNATURE_CACHE_TYPE, __export_DIRECT_BLOCKING_TYPE as DIRECT_BLOCKING_TYPE, __export_EXISTENTIAL_STRATEGY_TYPE as EXISTENTIAL_STRATEGY_TYPE, __export_TABLEAU_MONITOR_TYPE as TABLEAU_MONITOR_TYPE, Prefixes, E, __export_OWLExpressions as OWLExpressions, __export_AxiomType as AxiomType, __export_EntityType as EntityType, __export_ClassExpressionType as ClassExpressionType, __export_NON_LOGICAL_AXIOM_TYPES as NON_LOGICAL_AXIOM_TYPES, __export_DLPredicate as DLPredicate, DLOntology, OWLClausification, ReducedABoxOnlyClausification, INDIVIDUAL_AXIOM_TYPES, INCREMENTAL_CLASS_EXPRESSION_TYPES, Tableau, DatalogEngine, NullExistentialExpansionStrategy, ConjunctiveQuery, QueryResultCollector, CollectingQueryResultCollector, buildQuerySpec, toAtom, toTerm, querySpecToString, createAtom, Term, Variable, Individual, Constant, createVariable, createIndividual, createConstant, TableauMonitorAdapter, CountingMonitor, Timer, TimerWithPause, MemoryConsumptionMonitor, TableauMonitorFork, ProtegeAdapter, reasonerFor, HierarchyDumperFSS, HierarchyPrinterFSS, CommandLine, CliWriter, CliOptions, __export_REASONER_NAME as REASONER_NAME, __export_REASONER_VERSION as REASONER_VERSION};
export default {Reasoner: __export_Reasoner, createReasoner: __export_createReasoner, createNonBufferingReasoner: __export_createNonBufferingReasoner, InconsistentOntologyException: __export_InconsistentOntologyException, FreshEntitiesException: __export_FreshEntitiesException, EntailmentChecker, Node, NodeSet, Configuration: __export_Configuration, PrepareReasonerInferences: __export_PrepareReasonerInferences, FRESH_ENTITY_POLICY: __export_FRESH_ENTITY_POLICY, INFERENCE_TYPE: __export_INFERENCE_TYPE, INDIVIDUAL_NODE_SET_POLICY: __export_INDIVIDUAL_NODE_SET_POLICY, BLOCKING_STRATEGY_TYPE: __export_BLOCKING_STRATEGY_TYPE, BLOCKING_SIGNATURE_CACHE_TYPE: __export_BLOCKING_SIGNATURE_CACHE_TYPE, DIRECT_BLOCKING_TYPE: __export_DIRECT_BLOCKING_TYPE, EXISTENTIAL_STRATEGY_TYPE: __export_EXISTENTIAL_STRATEGY_TYPE, TABLEAU_MONITOR_TYPE: __export_TABLEAU_MONITOR_TYPE, Prefixes, E, OWLExpressions: __export_OWLExpressions, AxiomType: __export_AxiomType, EntityType: __export_EntityType, ClassExpressionType: __export_ClassExpressionType, NON_LOGICAL_AXIOM_TYPES: __export_NON_LOGICAL_AXIOM_TYPES, DLPredicate: __export_DLPredicate, DLOntology, OWLClausification, ReducedABoxOnlyClausification, INDIVIDUAL_AXIOM_TYPES, INCREMENTAL_CLASS_EXPRESSION_TYPES, Tableau, DatalogEngine, NullExistentialExpansionStrategy, ConjunctiveQuery, QueryResultCollector, CollectingQueryResultCollector, buildQuerySpec, toAtom, toTerm, querySpecToString, createAtom, Term, Variable, Individual, Constant, createVariable, createIndividual, createConstant, TableauMonitorAdapter, CountingMonitor, Timer, TimerWithPause, MemoryConsumptionMonitor, TableauMonitorFork, ProtegeAdapter, reasonerFor, HierarchyDumperFSS, HierarchyPrinterFSS, CommandLine, CliWriter, CliOptions, REASONER_NAME: __export_REASONER_NAME, REASONER_VERSION: __export_REASONER_VERSION};

export type {ConfigurationOptions,ReasonerProgressMonitor,ParameterValue} from './Configuration.mjs';
export type {OntologyInput,AxiomChange,OntologyChange} from './reasoner/Reasoner.mjs';
export type {OntologyDocument as OntologyLike,InputAxiom as OWLAxiom} from './structural/normalization-model.mjs';
export type {OWLClass,OWLObjectProperty,OWLDataProperty,OWLNamedIndividual,OWLDatatype,OWLAnonymousIndividual,Individual as OWLIndividual,ObjectPropertyExpression,ClassExpression,DataRange,OWLLiteral,IRIInput} from './owl/OWLExpressions.mjs';
export type {InferenceType} from './ConfigurationOptions.mjs';
export type {QuerySpec,QueryAtomSpec,QueryTermInput} from './datalog/QuerySpec.mjs';

// Native locality and module extraction; no OWLAPI/JVM runtime dependency.
export {LocalityClass,LocalityOntologyManager,LocalityOntology,UnsupportedLocalityError,LocalityStateError,nativeLocalityReasonerFactory} from './modularity/Locality.mjs';
export type {LocalityKind,SemanticLocalityKind,LocalityEvaluator,LocalityReasoner,LocalityReasonerFactory} from './modularity/Locality.mjs';
export {SemanticLocalityEvaluator} from './modularity/SemanticLocalityEvaluator.mjs';
export {SyntacticLocalityEvaluator} from './modularity/SyntacticLocalityEvaluator.mjs';
export {LocalityModuleExtractor,SyntacticLocalityModuleExtractor,SemanticLocalityModuleExtractor} from './modularity/LocalityModuleExtractor.mjs';
export {AtomicDecomposition,AtomicDecompositionAtom} from './modularity/AtomicDecomposition.mjs';
export type {AtomicModuleExtractor,AtomicModuleExtractorFactory} from './modularity/AtomicDecomposition.mjs';
export {ManchesterLocalityEvaluator} from './modularity/ManchesterLocalityEvaluator.mjs';
export type {ManchesterLocalityKind} from './modularity/ManchesterLocalityEvaluator.mjs';
export {ManchesterModuleExtractor} from './modularity/ManchesterModuleExtractor.mjs';
export type {ManchesterModuleOptions} from './modularity/ManchesterModuleExtractor.mjs';
export {ToolsLocalityEvaluator} from './modularity/ToolsLocalityEvaluator.mjs';
export {ToolsModuleExtractor,ToolsAxiomWrapper} from './modularity/ToolsModuleExtractor.mjs';
export {FactLocalityEvaluator,FactSignature} from './modularity/FactLocalityEvaluator.mjs';
export type {FactExpression} from './modularity/FactLocalityEvaluator.mjs';
export {FactCountingLocalityEvaluator,FactCardinalityEvaluators} from './modularity/FactCardinalityEvaluators.mjs';
export type {FactBoundKind,FactCountingExpression} from './modularity/FactCardinalityEvaluators.mjs';
export {FactModularizer,FactOntologyModuleExtractor} from './modularity/FactModuleExtractor.mjs';
export type {FactModuleMethod} from './modularity/FactModuleExtractor.mjs';
export {ToolsDecomposer,ManchesterAtom,ManchesterAtomicDecomposition} from './modularity/ManchesterAtomicDecomposition.mjs';
export {ManchesterSemanticLocalityEvaluator,ToolsSemanticLocalityEvaluator,nativeLegacySemanticFactory} from './modularity/LegacySemanticLocality.mjs';
export type {LegacySemanticKernel,LegacySemanticKernelFactory} from './modularity/LegacySemanticLocality.mjs';

export {DescriptionGraph,DescriptionGraphEdge,ExistsDescriptionGraph} from './model/DescriptionGraph.mjs';

export {readOWLXML,readOWLXMLDeclarations} from './owl/OWLXML.mjs';
export type {OWLXMLDocument,AnnotatedXMLAxiom,DeclarationXMLDocument} from './owl/OWLXML.mjs';
export {readRDFXML,RDFGraph} from './owl/RDFXML.mjs';
export type {RDFTerm,RDFResource,RDFNamedNode,RDFBlankNode,RDFLiteral,RDFTriple,RDFXMLReadOptions} from './owl/RDFXML.mjs';
export {mapRDFToOWL,OWLRDFMappingError} from './owl/OWLRDF.mjs';
export type {MappedRDFOntology,AnnotatedRDFAxiom,RDFMappingDeclarations} from './owl/OWLRDF.mjs';
export {SWRLVariable} from './owl/SWRLModel.mjs';
export type {SWRLRule,SWRLAtom,IndividualArgument,DataArgument} from './owl/SWRLModel.mjs';
