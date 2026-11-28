// HermiT comparison adapters 94bdca96; LGPL-3.0-or-later, see SOURCE.md.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {isRule} from '../../../lib/structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {LocalityOntologyManager} from '../../../lib/modularity/Locality.mjs';
import type {LocalityKind,SemanticLocalityKind} from '../../../lib/modularity/Locality.mjs';
import {SyntacticLocalityEvaluator} from '../../../lib/modularity/SyntacticLocalityEvaluator.mjs';
import {SemanticLocalityEvaluator} from '../../../lib/modularity/SemanticLocalityEvaluator.mjs';
import {SyntacticLocalityModuleExtractor,SemanticLocalityModuleExtractor} from '../../../lib/modularity/LocalityModuleExtractor.mjs';
import {ManchesterLocalityEvaluator} from '../../../lib/modularity/ManchesterLocalityEvaluator.mjs';
import {ManchesterModuleExtractor} from '../../../lib/modularity/ManchesterModuleExtractor.mjs';
import {ToolsLocalityEvaluator,ToolsSignature} from '../../../lib/modularity/ToolsLocalityEvaluator.mjs';
import {ToolsModuleExtractor} from '../../../lib/modularity/ToolsModuleExtractor.mjs';
import {FactOntologyModuleExtractor} from '../../../lib/modularity/FactModuleExtractor.mjs';
import {ManchesterSemanticLocalityEvaluator,ToolsSemanticLocalityEvaluator} from '../../../lib/modularity/LegacySemanticLocality.mjs';
import {AtomicDecomposition} from '../../../lib/modularity/AtomicDecomposition.mjs';
import {ManchesterAtomicDecomposition} from '../../../lib/modularity/ManchesterAtomicDecomposition.mjs';
export interface ComparisonLocalityImpl {
  name:string;reference:boolean;semantic:boolean;
  supports(kind:LocalityKind):boolean;
  isLocal(axiom:InputAxiom,signature:ReadonlySet<NormalizationEntity>,kind:SemanticLocalityKind):boolean;
}
export class ComparisonLocalityImplementations {
  readonly implementations:readonly ComparisonLocalityImpl[];
  readonly manager=new LocalityOntologyManager();readonly #cleanup:(()=>void)[]=[];#closed=false;
  constructor(includeSemantic:boolean){
    const list:ComparisonLocalityImpl[]=[
      {name:'modularity-syntactic',reference:true,semantic:false,supports:kind=>kind==='BOTTOM'||kind==='TOP',isLocal:(axiom,signature,kind)=>(kind==='BOTTOM'?SyntacticLocalityEvaluator.BOTTOM:SyntacticLocalityEvaluator.TOP).isLocal(axiom,signature)},
      {name:'clarkparsia-syntactic',reference:false,semantic:false,supports:kind=>kind==='BOTTOM'||kind==='TOP',isLocal:(axiom,signature,kind)=>new ManchesterLocalityEvaluator(kind==='BOTTOM'?'BOTTOM_BOTTOM':'TOP_TOP').isLocal(axiom,signature)},
      {name:'owlapitools-syntactic',reference:false,semantic:false,supports:kind=>kind==='BOTTOM'||kind==='TOP',isLocal:(axiom,signature,kind)=>new ToolsLocalityEvaluator().isLocal(axiom,signature,kind==='TOP')},
    ];
    if(includeSemantic){
      const native=new Map<SemanticLocalityKind,SemanticLocalityEvaluator>();let clark:ManchesterSemanticLocalityEvaluator|null=null;
      list.push({name:'modularity-semantic',reference:true,semantic:true,supports:kind=>kind==='BOTTOM'||kind==='TOP',isLocal:(axiom,signature,kind)=>{let evaluator=native.get(kind);if(evaluator===undefined){evaluator=new SemanticLocalityEvaluator(kind,this.manager);native.set(kind,evaluator);const owned=evaluator;this.#cleanup.push(()=>owned.dispose());}return evaluator.isLocalOrThrow(axiom,signature);}});
      list.push({name:'clarkparsia-semantic',reference:false,semantic:true,supports:kind=>kind==='BOTTOM',isLocal:(axiom,signature)=>{if(clark===null){clark=new ManchesterSemanticLocalityEvaluator(this.manager);const evaluator=clark;this.#cleanup.push(()=>evaluator.close());}return clark.isLocal(axiom,signature);}});
      list.push({name:'owlapitools-semantic',reference:false,semantic:true,supports:kind=>kind==='BOTTOM'||kind==='TOP',isLocal:(axiom,signature,kind)=>{const evaluator=new ToolsSemanticLocalityEvaluator(this.manager);this.#cleanup.push(()=>evaluator.close());evaluator.preprocess([axiom]);evaluator.setSignatureValue(new ToolsSignature(signature,kind==='TOP'));return evaluator.local(axiom);}});
    }
    this.implementations=list;
  }
  close():void{if(this.#closed)return;this.#closed=true;const errors:unknown[]=[];for(const cleanup of this.#cleanup)try{cleanup();}catch(error){errors.push(error);}this.#cleanup.length=0;if(errors.length)throw new AggregateError(errors,'Comparison locality cleanup failed');}
}
export interface ComparisonPrepared {extract(signature:ReadonlySet<NormalizationEntity>):Set<InputAxiom>;close():void}
export interface ComparisonExtractorImpl {
  name:string;reference:boolean;semantic:boolean;
  prepare(base:ReadonlySet<InputAxiom>,kind:LocalityKind):ComparisonPrepared;
}
export const comparisonNativeSyntactic:ComparisonExtractorImpl={name:'modularity-syntactic',reference:true,semantic:false,prepare:(base,kind)=>{const extractor=new SyntacticLocalityModuleExtractor(kind,base,true);return {extract:signature=>extractor.extract(signature),close:()=>{}};}};
export const comparisonNativeSemantic:ComparisonExtractorImpl={name:'modularity-semantic',reference:true,semantic:true,prepare:(base,kind)=>{const extractor=new SemanticLocalityModuleExtractor(kind,base,new LocalityOntologyManager());return {extract:signature=>extractor.extract(signature),close:()=>extractor.dispose()};}};
export const comparisonManchester:ComparisonExtractorImpl={name:'manchester-segmenter',reference:false,semantic:false,prepare:(base,kind)=>{const extractor=new ManchesterModuleExtractor(new LocalityOntologyManager(),base,kind);return {extract:signature=>new Set([...extractor.extract(signature)].filter(axiom=>isRule(axiom)||axiom.axiomType!=='ImportsDeclaration'&&!E.NON_LOGICAL_AXIOM_TYPES.has(axiom.axiomType))),close:()=>{}};}};
export const comparisonTools:ComparisonExtractorImpl={name:'owlapitools-decomposer',reference:false,semantic:false,prepare:(base,kind)=>{const extractor=new ToolsModuleExtractor(base);return {extract:signature=>extractor.extract(signature,kind),close:()=>{}};}};
export const comparisonFactStandard:ComparisonExtractorImpl={name:'factplusplusad-modularizer',reference:false,semantic:false,prepare:(base,kind)=>{const manager=new LocalityOntologyManager(),extractor=new FactOntologyModuleExtractor(manager.createOntology(base),'SYNTACTIC_STANDARD');return {extract:signature=>extractor.extract(signature,kind),close:()=>{}};}};
export const comparisonFactCounting:ComparisonExtractorImpl={name:'factplusplusad-counting',reference:false,semantic:false,prepare:(base,kind)=>{const manager=new LocalityOntologyManager(),extractor=new FactOntologyModuleExtractor(manager.createOntology(base),'SYNTACTIC_COUNTING');return {extract:signature=>extractor.extract(signature,kind),close:()=>{}};}};
export function comparisonExtractors(includeSemantic:boolean):readonly ComparisonExtractorImpl[]{return [comparisonNativeSyntactic,...(includeSemantic?[comparisonNativeSemantic]:[]),comparisonManchester,comparisonTools,comparisonFactStandard,comparisonFactCounting];}
export class ComparisonDecomposed {
  readonly atoms:Set<InputAxiom>[]=[];readonly dependencies=new Map<Set<InputAxiom>,Set<Set<InputAxiom>>>();readonly tautologies=new Set<InputAxiom>();
  atomOf(axiom:InputAxiom):Set<InputAxiom>|null{const key=E.structuralKey(axiom);return this.atoms.find(atom=>[...atom].some(value=>E.structuralKey(value)===key))??null;}
  ideal(axiom:InputAxiom):Set<InputAxiom>|null{const atom=this.atomOf(axiom);if(atom===null)return null;return new Set([...atom,...[...this.dependencies.get(atom)??[]].flatMap(dependency=>[...dependency])]);}
  edges():number{return [...this.dependencies.values()].reduce((sum,value)=>sum+value.size,0);}
}
export interface ComparisonDecompositionImpl {name:string;reference:boolean;extractor:ComparisonExtractorImpl;decompose(base:ReadonlySet<InputAxiom>,kind:LocalityKind):ComparisonDecomposed}
export const comparisonNativeDecomposition:ComparisonDecompositionImpl={name:'modularity-ad',reference:true,extractor:comparisonNativeSyntactic,decompose:(base,kind)=>{
  const ad=new AtomicDecomposition(base,axioms=>new SyntacticLocalityModuleExtractor(kind,axioms,true)),result=new ComparisonDecomposed(),sets=new Map([...ad.atoms()].map(atom=>[atom,atom.axioms()]));
  for(const [atom,axioms]of sets)if([...axioms].every(axiom=>!ad.moduleToSignatureOf(axiom).has(axiom))){for(const axiom of axioms)result.tautologies.add(axiom);sets.delete(atom);}else result.atoms.push(axioms);
  for(const [atom,axioms]of sets){const dependencies=new Set<Set<InputAxiom>>();for(const dependency of atom.dependencies()){const set=sets.get(dependency);if(set!==undefined)dependencies.add(set);}result.dependencies.set(axioms,dependencies);}return result;
}};
export const comparisonManchesterDecomposition:ComparisonDecompositionImpl={name:'manchester-ad',reference:false,extractor:comparisonTools,decompose:(base,kind)=>{
  const ad=new ManchesterAtomicDecomposition(base,kind),result=new ComparisonDecomposed(),sets=new Map([...ad.getAtoms()].map(atom=>[atom,atom.getAxioms()]));result.atoms.push(...sets.values());
  for(const [atom,axioms]of sets){const dependencies=new Set<Set<InputAxiom>>();for(const dependency of ad.getDependencies(atom,false))if(dependency!==atom){const set=sets.get(dependency);if(set!==undefined)dependencies.add(set);}result.dependencies.set(axioms,dependencies);}
  for(const axiom of ad.getTautologies())result.tautologies.add(axiom);return result;
}};
export function comparisonDecompositions():readonly ComparisonDecompositionImpl[]{return [comparisonNativeDecomposition,comparisonManchesterDecomposition];}
