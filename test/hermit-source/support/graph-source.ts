import type {FixtureOntology} from './fixture-ontology.ts';
import {OWLClausification} from '../../../lib/structural/OWLClausification.mjs';
import {externalAxiom} from '../../../lib/owl/ExternalOntology.mjs';
import {Reasoner} from '../../../lib/reasoner/Reasoner.mjs';
import type {ConfigurationOptions} from '../../../lib/Configuration.mjs';
import {createIndividual} from '../../../lib/model/Term.mjs';
import {createAtom} from '../../../lib/model/Atom.mjs';
import assert from 'node:assert/strict';
import {DescriptionGraph,DescriptionGraphEdge} from '../../../lib/model/DescriptionGraph.mjs';
import {Tableau} from '../../../lib/tableau/Tableau.mjs';
import type {Node} from '../../../lib/tableau/Node.mjs';
import * as P from '../../../lib/model/DLPredicate.mjs';
import {AnywhereBlocking,PairWiseDirectBlockingChecker} from '../../../lib/tableau/BlockingStrategy.mjs';
import {BlockingSignatureCache} from '../../../lib/blocking/BlockingSignatureCache.mjs';
import {CreationOrderStrategy} from '../../../lib/tableau/ExpansionStrategy.mjs';
export function sourceGraphFixture(record:()=>void,model:()=>FixtureOntology){
 const reasoners=new Set<Reasoner>();
 const nativeOntology=()=>({getAxioms:()=>model().getImportsClosure().flatMap(ontology=>ontology.getAxioms()).map(externalAxiom),getOntologyID:()=>model().getOntologyID().ontologyIRI});
 const E=(role:string,from:number,to:number)=>new DescriptionGraphEdge(P.internAtomicRole(role),from,to);
 const G=(vertices:readonly string[],edges:readonly DescriptionGraphEdge[],starts:readonly string[])=>new DescriptionGraph('G',vertices.map(P.internAtomicConcept),edges,new Set(starts.map(P.internAtomicConcept)));
 const getTableau=(graphs:Iterable<DescriptionGraph>):Tableau=>{const dlOntology=new OWLClausification().preprocessAndClausify(nativeOntology(),{descriptionGraphs:graphs}).dlOntology,direct=new PairWiseDirectBlockingChecker();return new Tableau({permanentDLOntology:dlOntology,existentialExpansionStrategy:new CreationOrderStrategy(new AnywhereBlocking(direct,new BlockingSignatureCache(direct))),useDisjunctionLearning:false});};
 const getReasoner=(graphs:Iterable<DescriptionGraph>,configuration:ConfigurationOptions={}):Reasoner=>{const reasoner=new Reasoner(nativeOntology(),configuration,graphs);reasoners.add(reasoner);return reasoner;};
 const getReasonerTableau=(graphs:Iterable<DescriptionGraph>):Tableau=>getReasoner(graphs,{blockingSignatureCacheType:'CACHED',blockingStrategyType:'ANYWHERE',directBlockingType:'PAIR_WISE',existentialStrategyType:'CREATION_ORDER'}).getTableau();
 const dispose=():void=>{for(const reasoner of reasoners)reasoner.dispose();reasoners.clear();};
 const assertLabel=(tableau:Tableau,node:Node,...expected:P.Predicate[]):void=>{record();const actual=new Set(tableau.extensionManager.binaryTable.retrieveView('TOTAL',null,[node]).map(entry=>entry.tuple[0]).filter(predicate=>predicate instanceof P.AtomicConcept||predicate instanceof P.AtomicNegationConcept||predicate instanceof P.AtLeastConcept||predicate instanceof P.AtLeastDataRange||predicate.kind==='ExistsDescriptionGraph'));assert.equal(actual.size,expected.length);assert.deepEqual(actual,new Set(expected));};
 return {G,E,getTableau,getReasoner,getReasonerTableau,dispose,AtomicConcept:{create:P.internAtomicConcept},AtomicRole:{create:P.internAtomicRole},Individual:{create:createIndividual},Atom:{create:createAtom},assertLabel};
}
