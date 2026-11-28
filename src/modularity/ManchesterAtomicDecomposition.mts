// OWLAPI tools Decomposer and Manchester AtomicDecompositionImpl, dee53400.
// Apache-2.0 alternative; preserves the legacy implementation for comparison.
import assert from 'node:assert/strict';
import * as E from '../owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import type {LocalityKind} from './Locality.mjs';
import {ToolsModuleExtractor,ToolsOntologyAtom} from './ToolsModuleExtractor.mjs';
import type {ToolsAxiomWrapper} from './ToolsModuleExtractor.mjs';
import {axiomSignature,entityKey} from './Signature.mjs';
export class ToolsDecomposer {
  readonly modularizer:ToolsModuleExtractor;readonly tautologies:ToolsAxiomWrapper[]=[];
  #atoms:ToolsOntologyAtom[]=[];#root:ToolsOntologyAtom|null=null;#kind:LocalityKind='BOTTOM';
  constructor(axioms:Iterable<InputAxiom>){this.modularizer=new ToolsModuleExtractor(axioms);}
  getAOS(kind:LocalityKind):readonly ToolsOntologyAtom[]{
    this.#kind=kind;this.#atoms=[];this.modularizer.preprocess();this.tautologies.length=0;
    for(const wrapper of this.modularizer.wrappers)if(wrapper.used){
      this.modularizer.extractWrappers([wrapper],axiomSignature(wrapper.axiom),kind);
      if(this.modularizer.isTautology(wrapper.axiom,kind)){this.tautologies.push(wrapper);wrapper.used=false;}
    }
    this.#root=new ToolsOntologyAtom();this.#root.setModule(new Set(this.modularizer.wrappers));
    const bottom=this.buildModule([],this.#root);if(bottom!==null)bottom.addAxioms(bottom.module);
    for(const wrapper of this.modularizer.wrappers)if(wrapper.used&&wrapper.atom===null)this.createAtom(wrapper,this.#root);
    for(const wrapper of this.tautologies)wrapper.used=true;this.#root=null;
    const checked=new Set<ToolsOntologyAtom>();for(const atom of this.#atoms)atom.getAllDependencies(checked);
    return [...this.#atoms];
  }
  getModule(signature:Iterable<NormalizationEntity>,kind:LocalityKind):Set<InputAxiom>{return this.modularizer.extract(signature,kind);}
  private buildModule(signature:Iterable<NormalizationEntity>,parent:ToolsOntologyAtom):ToolsOntologyAtom|null{
    const module=this.modularizer.extractWrappers(parent.module,signature,this.#kind);
    if(module.length===0)return null;if(parent!==this.#root&&module.length===parent.module.length)return parent;
    const atom=new ToolsOntologyAtom();atom.id=this.#atoms.length;this.#atoms.push(atom);atom.setModule(module);return atom;
  }
  private createAtom(wrapper:ToolsAxiomWrapper,parent:ToolsOntologyAtom):ToolsOntologyAtom {
    if(wrapper.atom!==null)return wrapper.atom;
    const atom=this.buildModule(axiomSignature(wrapper.axiom),parent);assert(atom!==null,'Expected a module for a non-tautological axiom');atom.addAxiom(wrapper);
    if(atom===parent)return parent;
    for(const other of atom.module)if(other!==wrapper)atom.addDependency(this.createAtom(other,atom));
    return atom;
  }
}
export class ManchesterAtom {
  readonly #axioms:Map<string,InputAxiom>;
  constructor(axioms:Iterable<InputAxiom>){this.#axioms=new Map([...axioms].map(axiom=>[E.structuralKey(axiom),axiom]));}
  contains(axiom:InputAxiom):boolean{return this.#axioms.has(E.structuralKey(axiom));}
  getAxioms():Set<InputAxiom>{return new Set(this.#axioms.values());}
  getSignature():NormalizationEntity[]{return [...this.#axioms.values()].flatMap(axiom=>[...axiomSignature(axiom)]);}
}
export class ManchesterAtomicDecomposition {
  readonly #decomposer:ToolsDecomposer;readonly #atoms:ManchesterAtom[];
  readonly #sourceAtoms:readonly ToolsOntologyAtom[];
  readonly #dependencies=new Map<ManchesterAtom,Set<ManchesterAtom>>();readonly #dependents=new Map<ManchesterAtom,Set<ManchesterAtom>>();
  readonly #termIndex=new Map<string,{entity:NormalizationEntity;atoms:Set<ManchesterAtom>}>();
  constructor(axioms:Iterable<InputAxiom>,kind:LocalityKind='BOTTOM'){
    this.#decomposer=new ToolsDecomposer(axioms);this.#sourceAtoms=this.#decomposer.getAOS(kind);
    this.#atoms=this.#sourceAtoms.map(atom=>new ManchesterAtom(atom.axioms.map(wrapper=>wrapper.axiom)));
    for(const [index,atom]of this.#atoms.entries()){
      for(const entity of atom.getSignature()){const key=entityKey(entity);let value=this.#termIndex.get(key);if(value===undefined){value={entity,atoms:new Set()};this.#termIndex.set(key,value);}value.atoms.add(atom);}
      const source=this.#sourceAtoms[index];assert(source!==undefined);
      for(const dependency of source.dependencies){const target=this.#atoms[dependency.id];assert(target!==undefined);let deps=this.#dependencies.get(atom);if(deps===undefined){deps=new Set();this.#dependencies.set(atom,deps);}deps.add(target);let reverse=this.#dependents.get(target);if(reverse===undefined){reverse=new Set();this.#dependents.set(target,reverse);}reverse.add(atom);}
    }
  }
  getAtoms():Set<ManchesterAtom>{return new Set(this.#atoms);}
  getAtomForAxiom(axiom:InputAxiom):ManchesterAtom|null{return this.#atoms.find(atom=>atom.contains(axiom))??null;}
  getTautologies():Set<InputAxiom>{return new Set(this.#decomposer.tautologies.map(wrapper=>wrapper.axiom));}
  getDependencies(atom:ManchesterAtom,direct=false):Set<ManchesterAtom>{return this.explore(atom,direct,this.#dependencies);}
  getDependents(atom:ManchesterAtom,direct=false):Set<ManchesterAtom>{return this.explore(atom,direct,this.#dependents);}
  isTopAtom(atom:ManchesterAtom):boolean{return !this.#dependents.has(atom);}
  isBottomAtom(atom:ManchesterAtom):boolean{return !this.#dependencies.has(atom);}
  getTopAtoms():Set<ManchesterAtom>{const result=this.getAtoms();for(const values of this.#dependencies.values())for(const atom of values)result.delete(atom);return result;}
  getBottomAtoms():Set<ManchesterAtom>{const result=this.getAtoms();for(const values of this.#dependents.values())for(const atom of values)result.delete(atom);return result;}
  getRelatedAtoms(atom:ManchesterAtom):Set<ManchesterAtom>{return new Set([...this.getDependencies(atom),...this.getDependents(atom)]);}
  getPrincipalIdeal(atom:ManchesterAtom):Set<InputAxiom>{
    const index=this.#atoms.indexOf(atom),source=this.#sourceAtoms[index<0?0:index];assert(source!==undefined,'Atom index is outside the decomposition');return new Set(source.module.map(wrapper=>wrapper.axiom));
  }
  getPrincipalIdealSignature(_atom:ManchesterAtom):Set<NormalizationEntity>{return new Set();}
  getTermBasedIndex():Map<NormalizationEntity,Set<ManchesterAtom>>{return new Map([...this.#termIndex.values()].map(value=>[value.entity,new Set(value.atoms)]));}
  getAtomList():readonly ToolsOntologyAtom[]{return [...this.#sourceAtoms];}
  getModule(signature:Iterable<NormalizationEntity>,kind:LocalityKind):Set<InputAxiom>{return this.#decomposer.getModule(signature,kind);}
  private explore(atom:ManchesterAtom,direct:boolean,map:ReadonlyMap<ManchesterAtom,ReadonlySet<ManchesterAtom>>):Set<ManchesterAtom>{
    if(direct){const result=new Set(map.get(atom)??[]);for(const dependency of map.get(atom)??[])for(const transitive of map.get(dependency)??[])result.delete(transitive);return result;}
    const result=new Set([atom]),todo=[atom];for(let index=0;index<todo.length;index++){const next=todo[index];assert(next!==undefined);for(const dependency of map.get(next)??[])if(!result.has(dependency)){result.add(dependency);todo.push(dependency);}}return result;
  }
}
