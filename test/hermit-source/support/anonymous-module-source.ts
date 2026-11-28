// Checked translations of the anonymous-witness regression helpers.
import assert from 'node:assert/strict';
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {createReasoner} from '../../../lib/reasoner/Reasoner.mjs';
import {axiomSignature,entityKey} from '../../../lib/modularity/Signature.mjs';
import {LocalityOntologyManager} from '../../../lib/modularity/Locality.mjs';
import type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
import {SyntacticLocalityModuleExtractor,SemanticLocalityModuleExtractor} from '../../../lib/modularity/LocalityModuleExtractor.mjs';
import type {LocalityModuleExtractor} from '../../../lib/modularity/LocalityModuleExtractor.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {SourceModuleFixture} from './module-source.ts';
import {checkAnonymousSourceProfile,isSourceBuiltIn} from './anonymous-profile.ts';
const keys=(axioms:Iterable<InputAxiom>)=>new Set([...axioms].map(E.structuralKey));
export class SourceAnonymousModuleFixture extends SourceModuleFixture {
 readonly #record:()=>void;
 constructor(record:()=>void){super();this.#record=record;}
 readonly anonymousTestName=(name:string)=>E.namedIndividual('urn:locality-module:anonymous#'+name);
 readonly anonymousTestRole=(name:string)=>E.objectProperty('urn:locality-module:anonymous#'+name);
 readonly anonymousTestDataRole=(name:string)=>E.dataProperty('urn:locality-module:anonymous#'+name);
 readonly runAnonymousExtractor=(kind:LocalityKind,semantic:boolean,source:Iterable<InputAxiom>,check:(extractor:LocalityModuleExtractor)=>unknown):void=>{
  const snapshot=[...source],manager=new LocalityOntologyManager();
  const extractor=semantic?new SemanticLocalityModuleExtractor(kind,snapshot,manager):new SyntacticLocalityModuleExtractor(kind,snapshot,true);
  try{this.#record();assert.deepEqual(keys(extractor.axiomBase()),keys(snapshot),'The constructor changed the source axioms or anonymous node IDs');check(extractor);}
  finally{if(extractor instanceof SemanticLocalityModuleExtractor)try{extractor.dispose();}finally{this.#record();assert.equal(manager.getOntologies().size,0,'Extraction leaked an evaluator-owned ontology');}}
 };
 private extractActual(extractor:LocalityModuleExtractor,filter:((axiom:InputAxiom)=>boolean)|null,seed:readonly NormalizationEntity[]):Set<InputAxiom>{
  const original=extractor.axiomBase(),allowed=keys([...original].filter(filter??(()=>true))),result=extractor.extract(seed,filter),failures:unknown[]=[];
  try{assert([...keys(result)].every(key=>allowed.has(key)),'Returned a filtered-out or rewritten axiom');}catch(error){failures.push(error);}
  try{assert.deepEqual(keys(extractor.axiomBase()),keys(original),'Extraction mutated its axiom base');}catch(error){failures.push(error);}
  if(failures.length)throw new AggregateError(failures,'Anonymous extraction assertions failed');return result;
 }
 readonly anonymousExtract=(extractor:LocalityModuleExtractor,filter:((axiom:InputAxiom)=>boolean)|null,...seed:NormalizationEntity[]):Set<InputAxiom>=>{this.#record();return this.extractActual(extractor,filter,seed);};
 private reasoningOntology(manager:LocalityOntologyManager,premises:Iterable<InputAxiom>,goals:readonly InputAxiom[]=[]){
  const declared=new Map([...premises].map(axiom=>[E.structuralKey(axiom),axiom]));
  for(const axiom of [...declared.values(),...goals])for(const entity of axiomSignature(axiom))if(!isSourceBuiltIn(entity)){const declaration=this.df.getOWLDeclarationAxiom(entity);declared.set(E.structuralKey(declaration),declaration);}
  const ontology=manager.createOntology(declared.values());assert.deepEqual(checkAnonymousSourceProfile(ontology.getAxioms()),[],'Invalid OWL 2 DL fixture');return ontology;
 }
 private entailmentActual(expected:boolean,premises:Iterable<InputAxiom>,goal:InputAxiom):void{
  const manager=new LocalityOntologyManager();let reasoner:ReturnType<typeof createReasoner>|undefined;
  try{const ontology=this.reasoningOntology(manager,premises,[goal]);reasoner=createReasoner(ontology);assert.equal(reasoner.isConsistent(),true,'This entailment fixture must be consistent; do not pass by explosion');assert.equal(reasoner.isEntailmentCheckingSupported('axiomType'in goal?goal.axiomType:'SWRLRule'),true,'The test reasoner cannot check this consequence');assert.equal(reasoner.isEntailed(goal),expected);}
  finally{try{reasoner?.dispose();}finally{for(const ontology of manager.getOntologies())manager.removeOntology(ontology);}}
 }
 readonly assertAnonymousEntailment=(expected:boolean,premises:Iterable<InputAxiom>,goal:InputAxiom):void=>{this.#record();this.entailmentActual(expected,premises,goal);};
 readonly assertAnonymousConsistency=(expected:boolean,premises:Iterable<InputAxiom>):void=>{
  this.#record();const manager=new LocalityOntologyManager();let reasoner:ReturnType<typeof createReasoner>|undefined;
  try{reasoner=createReasoner(this.reasoningOntology(manager,premises));assert.equal(reasoner.isConsistent(),expected);}
  finally{try{reasoner?.dispose();}finally{for(const ontology of manager.getOntologies())manager.removeOntology(ontology);}}
 };
 readonly assertAnonymousConsequencePreserved=(extractor:LocalityModuleExtractor,source:Iterable<InputAxiom>,goal:InputAxiom,...seed:NormalizationEntity[]):Set<InputAxiom>=>{
  this.#record();const signature=new Set(seed.map(entityKey));assert([...axiomSignature(goal)].filter(entity=>!isSourceBuiltIn(entity)).every(entity=>signature.has(entityKey(entity))),'The tested consequence must be over the seed signature');
  this.entailmentActual(true,source,goal);const module=this.extractActual(extractor,null,seed);this.entailmentActual(true,module,goal);return module;
 };
}
