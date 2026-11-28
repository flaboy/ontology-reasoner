// OWLAPI dee53400 locality module extraction, Apache-2.0 alternative.
import * as E from '../owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {axiomSignature,entityKey} from './Signature.mjs';
import {ExtractionUnit,logicalAnonymousIndividuals,connectedAnonymousGroups,compileAnonymousUnit} from './AnonymousModuleUnits.mjs';
import type {LocalityEvaluator,LocalityKind,LocalityReasonerFactory} from './Locality.mjs';
import {LocalityOntologyManager,nativeLocalityReasonerFactory} from './Locality.mjs';
import {SyntacticLocalityEvaluator} from './SyntacticLocalityEvaluator.mjs';
import {SemanticLocalityEvaluator} from './SemanticLocalityEvaluator.mjs';
export abstract class LocalityModuleExtractor {
  readonly #kind:LocalityKind;
  readonly #base=new Map<string,InputAxiom>();
  readonly #byEntity=new Map<string,Set<InputAxiom>>();
  readonly #anonymousGroup=new Map<InputAxiom,ReadonlySet<InputAxiom>>();
  readonly #globalCache=new Map<LocalityEvaluator,Map<InputAxiom,boolean>>();
  readonly #factoryAvailable:boolean;
  protected abstract bottomEvaluator():LocalityEvaluator;
  protected abstract topEvaluator():LocalityEvaluator;
  constructor(kind:LocalityKind,axioms:Iterable<InputAxiom>,compileAnonymousAssertions=true){
    this.#kind=kind;this.#factoryAvailable=compileAnonymousAssertions;
    for(const axiom of axioms)this.#base.set(E.structuralKey(axiom),axiom);
    for(const axiom of this.#base.values())for(const entity of axiomSignature(axiom)){const key=entityKey(entity);let values=this.#byEntity.get(key);if(values===undefined){values=new Set();this.#byEntity.set(key,values);}values.add(axiom);}
    for(const group of connectedAnonymousGroups([...this.#base.values()].filter(axiom=>logicalAnonymousIndividuals(axiom).size>0)))for(const axiom of group)this.#anonymousGroup.set(axiom,group);
  }
  getLocalityClass():LocalityKind{return this.#kind;}
  axiomBase():Set<InputAxiom>{return new Set(this.#base.values());}
  containsAxiom(axiom:InputAxiom):boolean{return this.#base.has(E.structuralKey(axiom));}
  seedSignature(axiom:InputAxiom):Set<NormalizationEntity>{
    const actual=this.#base.get(E.structuralKey(axiom))??axiom,group=this.#anonymousGroup.get(actual),values=new Map<string,NormalizationEntity>();
    for(const value of group??[actual])for(const entity of axiomSignature(value))values.set(entityKey(entity),entity);return new Set(values.values());
  }
  noModuleContains(axiom:InputAxiom):boolean{
    const actual=this.#base.get(E.structuralKey(axiom))??axiom,group=this.#anonymousGroup.get(actual);
    const unit=group!==undefined?compileAnonymousUnit(group,this.#factoryAvailable):logicalAnonymousIndividuals(actual).size>0?compileAnonymousUnit([actual],this.#factoryAvailable):new ExtractionUnit([actual],actual,false);
    if(this.#kind==='BOTTOM')return unit.isLocal(unit.signature,this.bottomEvaluator());
    if(this.#kind==='TOP')return unit.isLocal(unit.signature,this.topEvaluator());
    return unit.isLocal(unit.signature,this.bottomEvaluator())||unit.isLocal(unit.signature,this.topEvaluator());
  }
  tautologies():Set<InputAxiom>{return new Set([...this.#base.values()].filter(axiom=>this.noModuleContains(axiom)));}
  extract(signature:Iterable<NormalizationEntity>,filter:((axiom:InputAxiom)=>boolean)|null=null):Set<InputAxiom>{
    const seed=[...signature],allowed=new Set([...this.#base.values()].filter(axiom=>filter===null||filter(axiom)));
    const bottom=this.#kind==='TOP'?null:this.bottomEvaluator(),top=this.#kind==='BOTTOM'?null:this.topEvaluator(),first=this.#kind==='TOP'?top:bottom;
    if(first===null)throw new TypeError('Missing locality evaluator');let module=this.extractIndexed(seed,allowed,first);
    if(this.#kind==='STAR'){
      if(top===null||bottom===null)throw new TypeError('STAR locality requires both evaluators');let next:LocalityEvaluator=top,oldSize:number;
      do{oldSize=module.size;module=this.extractIndexed(seed,module,next);next=next===top?bottom:top;}while(oldSize!==module.size);
    }
    return module;
  }
  private globallyNonLocal(axiom:InputAxiom,evaluator:LocalityEvaluator):boolean{
    let cache=this.#globalCache.get(evaluator);if(cache===undefined){cache=new Map();this.#globalCache.set(evaluator,cache);}const known=cache.get(axiom);if(known!==undefined)return known;
    const value=!evaluator.isLocal(axiom,[]);cache.set(axiom,value);return value;
  }
  private extractIndexed(seed:readonly NormalizationEntity[],allowed:ReadonlySet<InputAxiom>,evaluator:LocalityEvaluator):Set<InputAxiom>{
    const candidates=[...allowed].filter(axiom=>this.#anonymousGroup.has(axiom));
    const units=connectedAnonymousGroups(candidates).map(group=>compileAnonymousUnit(group,this.#factoryAvailable)),unitsByEntity=new Map<string,ExtractionUnit[]>();
    for(const unit of units)for(const entity of unit.signature){const key=entityKey(entity),values=unitsByEntity.get(key)??[];values.push(unit);unitsByEntity.set(key,values);}
    const result=new Set<InputAxiom>(),included=new Set<ExtractionUnit>(),signature=new Map(seed.map(entity=>[entityKey(entity),entity])),work=[...signature.keys()];
    const extend=(values:Iterable<NormalizationEntity>)=>{for(const entity of values){const key=entityKey(entity);if(!signature.has(key)){signature.set(key,entity);work.push(key);}}};
    const addAxiom=(axiom:InputAxiom,known=false)=>{if(!result.has(axiom)&&(known||!evaluator.isLocal(axiom,signature.values()))){result.add(axiom);extend(axiomSignature(axiom));}};
    const addUnit=(unit:ExtractionUnit)=>{if(!included.has(unit)){included.add(unit);for(const axiom of unit.originals)result.add(axiom);extend(unit.signature);}};
    for(const axiom of allowed)if(!this.#anonymousGroup.has(axiom)&&this.globallyNonLocal(axiom,evaluator))addAxiom(axiom,true);
    for(const unit of units)if(unit.conservativelyNonLocal||unit.localityAxiom!==null&&this.globallyNonLocal(unit.localityAxiom,evaluator))addUnit(unit);
    for(let index=0;index<work.length;index++){const key=work[index];if(key===undefined)throw new TypeError('Missing worklist entity');for(const axiom of this.#byEntity.get(key)??[])if(allowed.has(axiom)&&!this.#anonymousGroup.has(axiom))addAxiom(axiom);
      for(const unit of unitsByEntity.get(key)??[])if(!included.has(unit)&&!unit.isLocal(signature.values(),evaluator))addUnit(unit);
    }
    return result;
  }
}
export class SyntacticLocalityModuleExtractor extends LocalityModuleExtractor {
  protected override bottomEvaluator():LocalityEvaluator{return SyntacticLocalityEvaluator.BOTTOM;}
  protected override topEvaluator():LocalityEvaluator{return SyntacticLocalityEvaluator.TOP;}
}
export class SemanticLocalityModuleExtractor extends LocalityModuleExtractor {
  readonly #bottom:SemanticLocalityEvaluator;readonly #top:SemanticLocalityEvaluator;#disposed=false;
  constructor(kind:LocalityKind,axioms:Iterable<InputAxiom>,manager=new LocalityOntologyManager(),factory:LocalityReasonerFactory=nativeLocalityReasonerFactory){
    super(kind,axioms);const bottom=new SemanticLocalityEvaluator('BOTTOM',manager,factory);
    try{this.#top=new SemanticLocalityEvaluator('TOP',manager,factory);this.#bottom=bottom;}catch(error){bottom.dispose();throw error;}
  }
  protected override bottomEvaluator():LocalityEvaluator{if(this.#disposed)throw new Error('Module extractor is disposed');return this.#bottom;}
  protected override topEvaluator():LocalityEvaluator{if(this.#disposed)throw new Error('Module extractor is disposed');return this.#top;}
  close():void{if(this.#disposed)return;this.#disposed=true;try{this.#bottom.dispose();}finally{this.#top.dispose();}}
  dispose():void{this.close();}
}
