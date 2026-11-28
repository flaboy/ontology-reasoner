// Independent source full-scan fixpoint. This deliberately does not call the
// indexed extractor or its cache/worklist implementation.
import {axiomSignature,entityKey} from '../../../lib/modularity/Signature.mjs';
import {SyntacticLocalityEvaluator} from '../../../lib/modularity/SyntacticLocalityEvaluator.mjs';
import {LocalityModuleExtractor} from '../../../lib/modularity/LocalityModuleExtractor.mjs';
import type {LocalityEvaluator,LocalityKind} from '../../../lib/modularity/Locality.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
export {SyntacticLocalityEvaluator,axiomSignature};
export {SyntacticLocalityModuleExtractor as NativeSyntacticModuleExtractor,SemanticLocalityModuleExtractor as NativeSemanticModuleExtractor} from '../../../lib/modularity/LocalityModuleExtractor.mjs';
export function sourceFullScan(base:Iterable<InputAxiom>,seed:Iterable<NormalizationEntity>,evaluator:LocalityEvaluator):Set<InputAxiom>{
 const source=[...base],module=new Set<InputAxiom>(),signature=new Map([...seed].map(entity=>[entityKey(entity),entity]));let changed:boolean;
 do{changed=false;for(const axiom of source)if(!module.has(axiom)&&!evaluator.isLocal(axiom,signature.values())){module.add(axiom);for(const entity of axiomSignature(axiom))signature.set(entityKey(entity),entity);changed=true;}}while(changed);
 return module;
}
export function sourceFullScanStar(base:Iterable<InputAxiom>,seed:Iterable<NormalizationEntity>):Set<InputAxiom>{
 const signature=[...seed];let module=sourceFullScan(base,signature,SyntacticLocalityEvaluator.BOTTOM),evaluator=SyntacticLocalityEvaluator.TOP,previousSize:number;
 do{previousSize=module.size;module=sourceFullScan(module,signature,evaluator);evaluator=evaluator===SyntacticLocalityEvaluator.TOP?SyntacticLocalityEvaluator.BOTTOM:SyntacticLocalityEvaluator.TOP;}while(previousSize!==module.size);
 return module;
}
export class SourceEvaluatorModuleExtractor extends LocalityModuleExtractor{
 readonly #bottom:LocalityEvaluator;readonly #top:LocalityEvaluator;
 constructor(kind:LocalityKind,base:Iterable<InputAxiom>,bottom:LocalityEvaluator,top:LocalityEvaluator){super(kind,base,true);this.#bottom=bottom;this.#top=top;}
 protected override bottomEvaluator():LocalityEvaluator{return this.#bottom;}
 protected override topEvaluator():LocalityEvaluator{return this.#top;}
}
