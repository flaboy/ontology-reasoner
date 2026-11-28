// Worker boundary for JUnit assertTimeoutPreemptively: parsing happens before ready.
import {parentPort,workerData} from 'node:worker_threads';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {createReasoner} from '../../../lib/reasoner/Reasoner.mjs';
import {EntailmentChecker} from '../../../lib/reasoner/EntailmentChecker.mjs';
import {externalAxiom} from '../../../lib/owl/ExternalOntology.mjs';
import {SourceResourceManager} from './resource-manager.ts';
import {wgWorkerInput} from './wg-protocol.ts';
import type {WGWorkerMessage} from './wg-protocol.ts';
const port=parentPort;if(port===null)throw new TypeError('WG worker needs a parent port');
function send(message:WGWorkerMessage):void{port?.postMessage(message);}
try{
 const input=wgWorkerInput(workerData),inline=new Map<string,string>(),premiseIRI='string:ontology-wg-premise',conclusionIRI='string:ontology-wg-conclusion';
 inline.set(premiseIRI,input.premise?.source??'Ontology(<uri:urn:opaque>)');if(input.conclusion)inline.set(conclusionIRI,input.conclusion.source);
 const manager=new SourceResourceManager(iri=>inline.get(iri)??readFileSync(new URL(iri),'utf8'));
 for(const [logical,resource]of [['http://www.w3.org/2002/03owlt/miscellaneous/consistent001','consistent001.rdf'],['http://www.w3.org/2002/03owlt/miscellaneous/consistent002','consistent002.rdf'],['http://www.w3.org/2002/03owlt/imports/support011-A','support011-A.rdf']]){if(logical===undefined||resource===undefined)throw new TypeError('Invalid WG import mapping');manager.register(logical,new URL('../resources/org/semanticweb/HermiT/owl_wg_tests/ontologies/'+resource,import.meta.url).href);}
 for(const iri of inline.keys())manager.register(iri,iri);
 const premise=manager.load(premiseIRI),conclusion=input.mode==='entailment'?manager.load(conclusionIRI):null;
 port.once('message',(command:unknown)=>{
  if(command!=='run')throw new TypeError('Invalid WG worker command');let reasoner:ReturnType<typeof createReasoner>|undefined;let assertions:0|1=0;
  try{
   reasoner=createReasoner({getAxioms:()=>premise.getImportsClosure().flatMap(ontology=>ontology.getAxioms()).map(externalAxiom),getOntologyID:()=>premise.getOntologyID().ontologyIRI},{throwInconsistentOntologyException:false,useDisjunctionLearning:input.useDisjunctionLearning,individualTaskTimeout:300000});
   let actual:boolean;if(input.mode==='consistency')actual=reasoner.isConsistent();else{if(conclusion===null)throw new TypeError('WG entailment conclusion missing');actual=new EntailmentChecker(reasoner,E).entails(conclusion.logicalAxioms().map(externalAxiom));}
   assertions=1;assert.equal(actual,input.positive,input.mode==='consistency'?'Consistency differs':input.positive?'Axioms should be entailed.':'At least one axiom should not be entailed by the premise ontology.');send({phase:'result',status:'pass',assertions});
  }catch(error){send({phase:'result',status:error instanceof assert.AssertionError?'assertion-failure':'runtime-error',assertions,error:error instanceof Error?error.message:String(error),...(error instanceof assert.AssertionError&&typeof error.actual==='boolean'&&typeof error.expected==='boolean'?{actual:error.actual,expected:error.expected}:{})});}
  finally{reasoner?.dispose();manager.clear();port.close();}
 });
 send({phase:'ready'});
}catch(error){send({phase:'result',status:'adapter-error',assertions:0,error:error instanceof Error?error.message:String(error)});port.close();}
