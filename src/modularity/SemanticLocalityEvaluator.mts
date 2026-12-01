import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// OWLAPI dee53400 semantic locality, Apache-2.0 alternative; TS-native execution.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {LocalityRewriter,builtInValueSpaces} from './LocalityRewriter.mjs';
import type {LocalityRewriting} from './LocalityRewriter.mjs';
import {LocalityOntologyManager,UnsupportedLocalityError,LocalityStateError,nativeLocalityReasonerFactory} from './Locality.mjs';
import type {LocalityKind,SemanticLocalityKind,LocalityEvaluator,LocalityReasoner,LocalityReasonerFactory,LocalityOntology} from './Locality.mjs';
import {axiomSignature,isBuiltInEntity} from './Signature.mjs';
export class SemanticLocalityEvaluator implements LocalityEvaluator {
  readonly manager:LocalityOntologyManager;
  readonly #factory:LocalityReasonerFactory;
  readonly #kind:SemanticLocalityKind;
  readonly #emptyOntology:LocalityOntology;
  readonly #emptyReasoner:LocalityReasoner;
  #disposed=false;
  #queryActive=false;
  constructor(kind:LocalityKind,manager=new LocalityOntologyManager(),factory:LocalityReasonerFactory=nativeLocalityReasonerFactory){
    if(kind!=='BOTTOM'&&kind!=='TOP')throw new TypeError('Semantic locality requires BOTTOM or TOP');
    this.#kind=kind;this.manager=manager;this.#factory=factory;
    const ontology=manager.createOntology();let reasoner:LocalityReasoner|null=null;
    try{
      reasoner=factory.createReasoner(ontology);
      if(reasoner.getFreshEntityPolicy()!=='ALLOW')throw new TypeError('Locality reasoner must allow fresh entities');
      const property=E.dataProperty('urn:ontology-reasoner:locality:'+crypto.randomUUID()+':data-domain-probe');
      if(!reasoner.isSatisfiable(E.dataSomeValuesFrom(property,E.dataComplementOf(builtInValueSpaces()))))throw new TypeError('Locality reasoner must allow data-domain values outside built-in value spaces');
      this.#emptyOntology=ontology;this.#emptyReasoner=reasoner;
    }catch(error){try{reasoner?.dispose();}finally{manager.removeOntology(ontology);}throw error;}
  }
  isLocal(axiom:InputAxiom,signature:Iterable<NormalizationEntity>):boolean{try{return this.isLocalOrThrow(axiom,signature);}catch(error){if(error instanceof UnsupportedLocalityError)return false;throw error;}}
  isLocalOrThrow(axiom:InputAxiom,signature:Iterable<NormalizationEntity>):boolean {
    if(this.#disposed)throw new LocalityStateError('Locality evaluator has been disposed');
    if(this.#queryActive)throw new LocalityStateError('Locality evaluator does not permit synchronous reentry');
    // Calls are synchronous: asynchronous callers serialize on the JS agent.
    this.#queryActive=true;
    try{
      if(!isRule(axiom)&&(axiom.axiomType==='ImportsDeclaration'||E.NON_LOGICAL_AXIOM_TYPES.has(axiom.axiomType)))return true;
      const members=[...signature],thresholds=new Set<number>();
      const first=new LocalityRewriter(this.#kind,members,this.#emptyReasoner,0,thresholds).rewrite(axiom);
      if(!this.entails(first))return false;
      for(const extra of [...thresholds].sort((a,b)=>a-b))if(!this.entails(new LocalityRewriter(this.#kind,members,this.#emptyReasoner,extra,null).rewrite(axiom)))return false;
      return true;
    }finally{this.#queryActive=false;}
  }
  private entails(result:LocalityRewriting):boolean {
    const entailsAll=(reasoner:LocalityReasoner):boolean=>{
      for(const axiom of result.rewrittenAxioms)if(!reasoner.isEntailmentCheckingSupported(axiom.axiomType))throw new UnsupportedLocalityError('Reasoner cannot check entailment for '+axiom.axiomType);
      return result.rewrittenAxioms.every(axiom=>reasoner.isEntailed(axiom));
    };
    if(result.auxiliaryAxioms.length===0)return entailsAll(this.#emptyReasoner);
    const premises:InputAxiom[]=result.auxiliaryAxioms.slice();
    for(const goal of result.rewrittenAxioms)for(const entity of axiomSignature(goal))if(!isBuiltInEntity(entity))premises.push({axiomType:S.Declaration,entity});
    const ontology=this.manager.createOntology(premises);let reasoner:LocalityReasoner|null=null;
    try{reasoner=this.#factory.createReasoner(ontology);return entailsAll(reasoner);}
    finally{try{reasoner?.dispose();}finally{this.manager.removeOntology(ontology);}}
  }
  close():void {if(this.#disposed)return;if(this.#queryActive)throw new LocalityStateError('Cannot dispose a locality evaluator during its synchronous query');this.#disposed=true;try{this.#emptyReasoner.dispose();}finally{this.manager.removeOntology(this.#emptyOntology);}}
  dispose():void{this.close();}
}
