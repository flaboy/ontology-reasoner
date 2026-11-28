// Adapted from OWLAPI dee53400, Copyright 2020 Marc Robin Nolte.
// Apache-2.0 alternative; see THIRD_PARTY_NOTICES.md.
import {structuralKey} from '../owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {SyntacticLocalityModuleExtractor} from './LocalityModuleExtractor.mjs';

/** An extractor supplied to a decomposition is owned and closed after construction. */
export interface AtomicModuleExtractor {
  seedSignature(axiom:InputAxiom):Iterable<NormalizationEntity>;
  extract(signature:Iterable<NormalizationEntity>,filter?:((axiom:InputAxiom)=>boolean)|null):Iterable<InputAxiom>;
  close?():void;
}
export type AtomicModuleExtractorFactory=(axioms:Iterable<InputAxiom>)=>AtomicModuleExtractor;

/** One equivalence class in the atomic decomposition, with a strict dependency order. */
export class AtomicDecompositionAtom {
  readonly #axioms:ReadonlyMap<string,InputAxiom>;
  readonly #dependencies:ReadonlySet<AtomicDecompositionAtom>;
  readonly #dependents:ReadonlySet<AtomicDecompositionAtom>;
  constructor(axioms:ReadonlyMap<string,InputAxiom>,dependencies:ReadonlySet<AtomicDecompositionAtom>,dependents:ReadonlySet<AtomicDecompositionAtom>){
    this.#axioms=axioms;this.#dependencies=dependencies;this.#dependents=dependents;
  }
  axioms():Set<InputAxiom>{return new Set(this.#axioms.values());}
  containsAxiom(axiom:InputAxiom):boolean{return this.#axioms.has(structuralKey(axiom));}
  getAxiomCount():number{return this.#axioms.size;}
  dependencies():Set<AtomicDecompositionAtom>{return new Set(this.#dependencies);}
  dependents():Set<AtomicDecompositionAtom>{return new Set(this.#dependents);}
  dependsOn(atom:AtomicDecompositionAtom):boolean{return this.#dependencies.has(atom);}
  isDependencyOf(atom:AtomicDecompositionAtom):boolean{return this.#dependents.has(atom);}
  directlyDependsOn(atom:AtomicDecompositionAtom):boolean{
    return this.dependsOn(atom)&&![...this.#dependencies].some(next=>next!==atom&&next.dependsOn(atom));
  }
  isDirectDependencyOf(atom:AtomicDecompositionAtom):boolean{
    return this.isDependencyOf(atom)&&![...this.#dependents].some(next=>next!==atom&&next.isDependencyOf(atom));
  }
  directDependencies():Set<AtomicDecompositionAtom>{return new Set([...this.#dependencies].filter(atom=>this.directlyDependsOn(atom)));}
  directDependents():Set<AtomicDecompositionAtom>{return new Set([...this.#dependents].filter(atom=>this.isDirectDependencyOf(atom)));}
}
interface AtomState {
  atom:AtomicDecompositionAtom;
  axioms:Map<string,InputAxiom>;
  dependencies:Set<AtomicDecompositionAtom>;
  dependents:Set<AtomicDecompositionAtom>;
}
function newAtom():AtomState {
  const axioms=new Map<string,InputAxiom>(),dependencies=new Set<AtomicDecompositionAtom>(),dependents=new Set<AtomicDecompositionAtom>();
  return {atom:new AtomicDecompositionAtom(axioms,dependencies,dependents),axioms,dependencies,dependents};
}

/** Tsarkov's improved decomposition algorithm; tautologies share an isolated atom. */
export class AtomicDecomposition {
  readonly #axioms=new Map<string,InputAxiom>();
  readonly #atomOf=new Map<string|null,AtomState>();
  readonly #modules=new Map<string,Map<string,InputAxiom>>();
  constructor(axioms:Iterable<InputAxiom>,factory:AtomicModuleExtractorFactory=base=>new SyntacticLocalityModuleExtractor('STAR',base,false)){
    for(const axiom of axioms)this.#axioms.set(structuralKey(axiom),axiom);
    const extractor=factory(this.axioms());
    try{for(const key of this.#axioms.keys())this.buildAtomsInModule(key,null,extractor);}
    catch(failure){
      try{extractor.close?.();}catch(cleanupFailure){throw new AggregateError([failure,cleanupFailure],'Atomic decomposition failed and extractor cleanup failed',{cause:failure});}
      throw failure;
    }
    extractor.close?.();
  }
  axioms():Set<InputAxiom>{return new Set(this.#axioms.values());}
  containsAxiom(axiom:InputAxiom):boolean{return this.#axioms.has(structuralKey(axiom));}
  atomOf(axiom:InputAxiom):AtomicDecompositionAtom{return this.state(this.keyInBase(axiom)).atom;}
  atoms():Set<AtomicDecompositionAtom>{return new Set([...this.#atomOf.values()].map(state=>state.atom));}
  tautologies():Set<InputAxiom>{return new Set(this.#atomOf.get(null)?.axioms.values()??[]);}
  moduleToSignatureOf(axiom:InputAxiom):Set<InputAxiom>{return new Set(this.module(this.keyInBase(axiom)).values());}
  private keyInBase(axiom:InputAxiom):string {
    const key=structuralKey(axiom);if(!this.#axioms.has(key))throw new RangeError('Axiom must belong to the decomposition base');return key;
  }
  private state(key:string):AtomState {
    const state=this.#atomOf.get(key);if(state===undefined)throw new Error('Missing atomic decomposition state');return state;
  }
  private module(key:string):Map<string,InputAxiom> {
    const module=this.#modules.get(key);if(module===undefined)throw new Error('Missing atomic decomposition module');return module;
  }
  private getAtomSeed(alpha:string,beta:string|null,extractor:AtomicModuleExtractor):string|null {
    const axiom=this.#axioms.get(alpha);if(axiom===undefined)throw new Error('Missing decomposition axiom');
    const parent=beta===null?this.#axioms:this.module(beta),module=new Map<string,InputAxiom>();
    this.#modules.set(alpha,module);
    const filter=beta===null?null:(candidate:InputAxiom)=>parent.has(structuralKey(candidate));
    for(const candidate of extractor.extract(extractor.seedSignature(axiom),filter)){
      const key=structuralKey(candidate),canonical=this.#axioms.get(key);
      if(canonical===undefined||!parent.has(key))throw new Error('Extractor returned an axiom outside the permitted base');
      module.set(key,canonical);
    }
    if(!module.has(alpha))return null;
    return beta!==null&&module.size===parent.size?beta:alpha;
  }
  private buildAtomsInModule(alpha:string,beta:string|null,extractor:AtomicModuleExtractor):string|null {
    if(this.#atomOf.has(alpha))return alpha;
    const delta=this.getAtomSeed(alpha,beta,extractor);
    let state=this.#atomOf.get(delta);
    if(state===undefined){state=newAtom();this.#atomOf.set(delta,state);}
    const axiom=this.#axioms.get(alpha);if(axiom===undefined)throw new Error('Missing decomposition axiom');
    state.axioms.set(alpha,axiom);this.#atomOf.set(alpha,state);
    if(delta===beta)return beta;
    for(const gamma of this.module(alpha).keys())if(gamma!==alpha){
      this.buildAtomsInModule(gamma,alpha,extractor);
      const first=this.state(gamma),second=this.state(alpha);
      if(first!==second){second.dependencies.add(first.atom);first.dependents.add(second.atom);}
    }
    return alpha;
  }
}
