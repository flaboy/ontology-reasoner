// FaCT++AD Modularizer / SigIndex / OntologyBasedModularizer, OWLAPI dee53400.
// Apache-2.0 alternative; separate legacy implementation for comparison.
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import type {LocalityKind} from './Locality.mjs';
import {LocalityOntology} from './Locality.mjs';
import {FactLocalityEvaluator,FactSignature} from './FactLocalityEvaluator.mjs';
import {FactCountingLocalityEvaluator} from './FactCardinalityEvaluators.mjs';
import {ToolsAxiomWrapper} from './ToolsModuleExtractor.mjs';
import {axiomSignature,entityKey} from './Signature.mjs';
export type FactModuleMethod='SYNTACTIC_STANDARD'|'SYNTACTIC_COUNTING';
export class FactModularizer {
  readonly signature=new FactSignature();readonly checker:FactLocalityEvaluator;
  readonly #byEntity=new Map<string,Set<ToolsAxiomWrapper>>();
  readonly #topNonLocal:ToolsAxiomWrapper[]=[];readonly #bottomNonLocal:ToolsAxiomWrapper[]=[];
  readonly #entities=new Map<string,NormalizationEntity>();#queue:string[]=[];#module:ToolsAxiomWrapper[]=[];
  #noAtomsProcessing=true;#checks=0;#nonLocal=0;
  constructor(method:FactModuleMethod){this.checker=method==='SYNTACTIC_STANDARD'?new FactLocalityEvaluator(this.signature):new FactCountingLocalityEvaluator(this.signature);}
  preprocess(wrappers:readonly ToolsAxiomWrapper[]):void {
    this.#byEntity.clear();this.#topNonLocal.length=0;this.#bottomNonLocal.length=0;
    for(const wrapper of wrappers)if(wrapper.used){
      for(const entity of axiomSignature(wrapper.axiom)){const key=entityKey(entity);let values=this.#byEntity.get(key);if(values===undefined){values=new Set();this.#byEntity.set(key,values);}values.add(wrapper);}
      this.checker.setSignature([],false);if(!this.checker.local(wrapper.axiom))this.#bottomNonLocal.push(wrapper);
      this.checker.setSignature([],true);if(!this.checker.local(wrapper.axiom))this.#topNonLocal.push(wrapper);
    }
    this.#queue=[];this.#checks+=2*wrappers.length;
  }
  extract(wrappers:readonly ToolsAxiomWrapper[],signature:Iterable<NormalizationEntity>,kind:LocalityKind):ToolsAxiomWrapper[]{
    const seed=[...signature];let top=kind==='TOP';this.setSignature(seed,top);this.extractQueue(wrappers);
    if(kind==='STAR'){let size:number;do{size=this.#module.length;const oldModule=[...this.#module];top=!top;this.setSignature(seed,top);this.extractQueue(oldModule);}while(size!==this.#module.length);}
    return [...this.#module];
  }
  isTautology(axiom:InputAxiom,kind:LocalityKind):boolean {
    const top=kind==='TOP';this.setSignature(axiomSignature(axiom),top);const local=this.checker.local(axiom);
    if(kind!=='STAR'||!local)return local;this.setSignature(axiomSignature(axiom),!top);return this.checker.local(axiom);
  }
  getNChecks():number{return this.#checks;}
  getNNonLocal():number{return this.#nonLocal;}
  private setSignature(entities:Iterable<NormalizationEntity>,top:boolean):void{this.#entities.clear();for(const entity of entities)this.#entities.set(entityKey(entity),entity);this.checker.setSignature(this.#entities.values(),top);}
  private add(wrapper:ToolsAxiomWrapper,noCheck:boolean):void {
    if(wrapper.inModule||!wrapper.inSearchSpace)return;
    if(!noCheck){this.#checks++;if(this.checker.local(wrapper.axiom))return;this.#nonLocal++;}
    wrapper.inModule=true;this.#module.push(wrapper);
    for(const entity of axiomSignature(wrapper.axiom)){const key=entityKey(entity);if(!this.signature.keys.has(key)){this.#queue.unshift(key);this.signature.keys.add(key);this.#entities.set(key,entity);}}
    if(this.#noAtomsProcessing&&wrapper.atom!==null){this.#noAtomsProcessing=false;for(const value of wrapper.atom.getModule())this.add(value,true);this.#noAtomsProcessing=true;}
  }
  private extractQueue(wrappers:readonly ToolsAxiomWrapper[]):void {
    this.#module=[];for(const wrapper of wrappers){wrapper.inModule=false;if(wrapper.used)wrapper.inSearchSpace=true;}
    this.#queue.push(...this.signature.keys);
    for(const wrapper of this.signature.topClasses?this.#topNonLocal:this.#bottomNonLocal)this.add(wrapper,true);
    while(this.#queue.length){const key=this.#queue.shift();if(key===undefined)throw new Error('Missing FaCT worklist key');const values=this.#byEntity.get(key);if(values===undefined)throw new TypeError('FaCT signature index returned null');for(const wrapper of values)this.add(wrapper,false);}
    for(const wrapper of wrappers)wrapper.inSearchSpace=false;
  }
}
/** Retains the source adapter's fresh wrappers on every extraction call. */
export class FactOntologyModuleExtractor {
  readonly #ontology:LocalityOntology;readonly modularizer:FactModularizer;
  constructor(ontology:LocalityOntology,method:FactModuleMethod){
    this.#ontology=ontology;this.modularizer=new FactModularizer(method);
    this.modularizer.preprocess(ontology.getAxioms().map(axiom=>new ToolsAxiomWrapper(axiom)));
  }
  extract(signature:Iterable<NormalizationEntity>,kind:LocalityKind):Set<InputAxiom>{
    const wrappers=this.#ontology.getAxioms().map(axiom=>new ToolsAxiomWrapper(axiom));
    return new Set(this.modularizer.extract(wrappers,signature,kind).map(wrapper=>wrapper.axiom));
  }
}
