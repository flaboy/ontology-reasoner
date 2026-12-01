import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// Manchester OWLAPI dee53400 segmenter, Apache-2.0 alternative.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {LocalityOntologyManager} from './Locality.mjs';
import type {LocalityKind} from './Locality.mjs';
import {ManchesterLocalityEvaluator} from './ManchesterLocalityEvaluator.mjs';
import type {ManchesterLocalityKind} from './ManchesterLocalityEvaluator.mjs';
import {axiomSignature,entityKey} from './Signature.mjs';
export interface ManchesterModuleOptions {skipModuleAnnotations?:boolean;excludeAssertions?:boolean}
const assertionTypes=new Set<number|string>([S.ClassAssertion,S.ObjectPropertyAssertion,S.NegativeObjectPropertyAssertion,S.DataPropertyAssertion,S.NegativeDataPropertyAssertion,S.SameIndividual,S.DifferentIndividuals]);
export class ManchesterModuleExtractor {
  readonly #base:InputAxiom[];readonly #skipAnnotations:boolean;#kind:LocalityKind;
  constructor(manager:LocalityOntologyManager,axioms:Iterable<InputAxiom>,kind:LocalityKind,options:ManchesterModuleOptions={}){
    this.#kind=kind;this.#skipAnnotations=options.skipModuleAnnotations??false;
    const distinct=new Map<string,InputAxiom>();
    for(const axiom of axioms)if(!options.excludeAssertions||isRule(axiom)||!assertionTypes.has(axiom.axiomType))distinct.set(E.structuralKey(axiom),axiom);
    this.#base=[...distinct.values()];manager.createOntology(this.#base);
  }
  getModuleType():LocalityKind{return this.#kind;}
  setModuleType(kind:LocalityKind):void{this.#kind=kind;}
  extract(signature:Iterable<NormalizationEntity>):Set<InputAxiom>{
    const seed=new Map([...signature].map(entity=>[entityKey(entity),entity]));
    let signatureOfModule=new Map(seed),module:InputAxiom[];
    if(this.#kind==='STAR'){
      module=this.#base;let kind:ManchesterLocalityKind='BOTTOM_BOTTOM',first=true,repeat=true;
      while(repeat){
        const previousSize=module.length;signatureOfModule=new Map(seed);module=this.extractLogical(module,signatureOfModule,kind);
        repeat=first||module.length!==previousSize;first=false;kind=kind==='BOTTOM_BOTTOM'?'TOP_TOP':'BOTTOM_BOTTOM';
      }
    }else module=this.extractLogical(this.#base,signatureOfModule,this.#kind==='BOTTOM'?'BOTTOM_BOTTOM':'TOP_TOP');
    return this.enrich(module,signatureOfModule);
  }
  private extractLogical(base:readonly InputAxiom[],signature:Map<string,NormalizationEntity>,kind:ManchesterLocalityKind):InputAxiom[]{
    const evaluator=new ManchesterLocalityEvaluator(kind),included=new Set<InputAxiom>();let changed=true;
    while(changed){
      changed=false;
      for(const axiom of base)if(!included.has(axiom)&&!evaluator.isLocal(axiom,signature.values())){
        included.add(axiom);const oldSize=signature.size;
        for(const entity of axiomSignature(axiom))signature.set(entityKey(entity),entity);
        if(signature.size>oldSize)changed=true;
      }
    }
    return [...included];
  }
  private enrich(module:readonly InputAxiom[],signature:ReadonlyMap<string,NormalizationEntity>):Set<InputAxiom>{
    const result=new Set(module);if(this.#skipAnnotations)return result;
    const iris=new Set([...signature.values()].map(entity=>entity.iri));
    for(const axiom of this.#base){
      if(isRule(axiom))continue;
      switch(axiom.axiomType){
        case S.Declaration:if(signature.has(entityKey(axiom.entity)))result.add(axiom);break;
        case S.AnnotationAssertion:if(typeof axiom.subject==='string'&&iris.has(axiom.subject))result.add(axiom);break;
        case S.SameIndividual:case S.DifferentIndividuals:if(axiom.individuals.some(individual=>individual instanceof E.OWLNamedIndividual&&signature.has(entityKey(individual))))result.add(axiom);break;
        default:break;
      }
    }
    return result;
  }
}
