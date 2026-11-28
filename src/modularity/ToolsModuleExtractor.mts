// OWLAPI tools Modularizer / SigIndex / AxiomWrapper, dee53400, Apache-2.0.
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import type {LocalityKind} from './Locality.mjs';
import {axiomSignature,entityKey} from './Signature.mjs';
import {ToolsLocalityEvaluator,ToolsSignature} from './ToolsLocalityEvaluator.mjs';
export class ToolsAxiomWrapper {
  readonly axiom:InputAxiom;used=true;inModule=false;inSearchSpace=false;atom:ToolsOntologyAtom|null=null;
  constructor(axiom:InputAxiom){this.axiom=axiom;}
}
export class ToolsOntologyAtom {
  readonly axioms:ToolsAxiomWrapper[]=[];module:ToolsAxiomWrapper[]=[];
  readonly dependencies=new Set<ToolsOntologyAtom>();readonly allDependencies=new Set<ToolsOntologyAtom>();id=0;
  addAxiom(wrapper:ToolsAxiomWrapper):void{this.axioms.push(wrapper);wrapper.atom=this;}
  addAxioms(wrappers:Iterable<ToolsAxiomWrapper>):void{for(const wrapper of wrappers)this.addAxiom(wrapper);}
  addDependency(atom:ToolsOntologyAtom|null):void{if(atom!==null&&atom!==this)this.dependencies.add(atom);}
  getModule():readonly ToolsAxiomWrapper[]{return this.module;}
  setModule(module:Iterable<ToolsAxiomWrapper>):void{this.module=[...module];}
  buildAllDependencies(checked:Set<ToolsOntologyAtom>):void{
    for(const dependency of this.dependencies)for(const atom of dependency.getAllDependencies(checked))this.allDependencies.add(atom);
    for(const dependency of this.allDependencies)this.dependencies.delete(dependency);
    for(const dependency of this.dependencies)this.allDependencies.add(dependency);checked.add(this);
  }
  getAllDependencies(checked:Set<ToolsOntologyAtom>):ReadonlySet<ToolsOntologyAtom>{
    // Preserve the inverted checked.contains condition in the pinned source.
    if(checked.has(this))this.buildAllDependencies(checked);return this.allDependencies;
  }
}
/** The legacy decomposer's syntactic getModule path, with its own stateful checker. */
export class ToolsModuleExtractor {
  readonly wrappers:readonly ToolsAxiomWrapper[];
  readonly checker=new ToolsLocalityEvaluator();
  readonly #byEntity=new Map<string,Set<ToolsAxiomWrapper>>();
  readonly #topNonLocal:ToolsAxiomWrapper[]=[];readonly #bottomNonLocal:ToolsAxiomWrapper[]=[];
  #signature=new Map<string,NormalizationEntity>();#checkerSignature=new ToolsSignature();#top=false;#module:ToolsAxiomWrapper[]=[];
  constructor(axioms:Iterable<InputAxiom>){this.wrappers=[...axioms].map(axiom=>new ToolsAxiomWrapper(axiom));this.preprocess();}
  preprocess():void {
    this.#byEntity.clear();this.#topNonLocal.length=0;this.#bottomNonLocal.length=0;
    for(const wrapper of this.wrappers)if(wrapper.used){
      for(const entity of axiomSignature(wrapper.axiom)){const key=entityKey(entity);let wrappers=this.#byEntity.get(key);if(wrappers===undefined){wrappers=new Set();this.#byEntity.set(key,wrappers);}wrappers.add(wrapper);}
      if(!this.checker.isLocal(wrapper.axiom,[],false))this.#bottomNonLocal.push(wrapper);
      if(!this.checker.isLocal(wrapper.axiom,[],true))this.#topNonLocal.push(wrapper);
    }
  }
  extract(signature:Iterable<NormalizationEntity>,kind:LocalityKind):Set<InputAxiom>{
    return new Set(this.extractWrappers(this.wrappers,signature,kind).map(wrapper=>wrapper.axiom));
  }
  extractWrappers(allowed:readonly ToolsAxiomWrapper[],signature:Iterable<NormalizationEntity>,kind:LocalityKind):ToolsAxiomWrapper[]{
    const seed=[...signature];this.#top=kind==='TOP';this.#signature=new Map(seed.map(entity=>[entityKey(entity),entity]));this.extractQueue(allowed);
    if(kind==='STAR'){
      let oldSize:number;
      do{oldSize=this.#module.length;const oldModule=[...this.#module];this.#top=!this.#top;this.#signature=new Map(seed.map(entity=>[entityKey(entity),entity]));this.extractQueue(oldModule);}while(oldSize!==this.#module.length);
    }
    return [...this.#module];
  }
  isTautology(axiom:InputAxiom,kind:LocalityKind):boolean {
    this.#signature=new Map([...axiomSignature(axiom)].map(entity=>[entityKey(entity),entity]));this.#top=kind==='TOP';
    this.#checkerSignature=new ToolsSignature(this.#signature.values(),this.#top);
    // The source replaces Modularizer.sig without rebinding checker.sig here.
    const local=this.checker.local(axiom);if(kind!=='STAR'||!local)return local;
    this.#checkerSignature.topClasses=!this.#top;this.#checkerSignature.topRoles=!this.#top;return this.checker.local(axiom);
  }
  private extractQueue(allowed:readonly ToolsAxiomWrapper[]):void {
    this.#module=[];for(const wrapper of allowed){wrapper.inModule=false;if(wrapper.used)wrapper.inSearchSpace=true;}
    const queue=[...this.#signature.keys()];
    const add=(wrapper:ToolsAxiomWrapper,noCheck:boolean)=>{
      if(wrapper.inModule||!wrapper.inSearchSpace)return;
      if(!noCheck&&!this.checker.local(wrapper.axiom))return;
      wrapper.inModule=true;this.#module.push(wrapper);
      for(const entity of axiomSignature(wrapper.axiom)){const key=entityKey(entity);if(!this.#signature.has(key)){this.#signature.set(key,entity);this.#checkerSignature.keys.add(key);queue.push(key);}}
    };
    this.#checkerSignature=new ToolsSignature(this.#signature.values(),this.#top);this.checker.setSignatureValue(this.#checkerSignature);
    for(const wrapper of this.#top?this.#topNonLocal:this.#bottomNonLocal)add(wrapper,true);
    for(let index=0;index<queue.length;index++){const key=queue[index];if(key===undefined)throw new Error('Missing tools module worklist key');for(const wrapper of this.#byEntity.get(key)??[])add(wrapper,false);}
    for(const wrapper of allowed)wrapper.inSearchSpace=false;
  }
}
