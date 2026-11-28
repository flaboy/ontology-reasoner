// OWLAPI test lifecycle adapter: mutate the ontology, then notify its listener.
// It never flushes or recomputes the reasoner on the caller's behalf.
import {isDeepStrictEqual} from 'node:util';
import type {SourceModel} from './functional-model.ts';
export interface FixtureChange {axiom:unknown;isAdd:boolean}
export class FixtureOntology implements SourceModel {
  private axioms:unknown[];
  private readonly id:ReturnType<SourceModel['getOntologyID']>;
  private readonly imports:string[];private readonly annotations:unknown[];private readonly versionIRI:string|null;
  private readonly changeListeners=new Set<(change:FixtureChange)=>void>();
  private imported:FixtureOntology[]=[];
  onChange:((change:FixtureChange)=>void)|undefined;
  constructor(model:SourceModel){this.axioms=model.getAxioms();this.id=model.getOntologyID();this.imports=model.getImports?.()??[];this.annotations=model.getAnnotations?.()??[];this.versionIRI=model.getVersionIRI?.()??null;}
  setImportedOntologies(imported:readonly FixtureOntology[]):void{this.imported=[...imported];}
  getImportsClosure():FixtureOntology[]{const result:FixtureOntology[]=[],seen=new Set<FixtureOntology>();const visit=(value:FixtureOntology):void=>{if(seen.has(value))return;seen.add(value);result.push(value);for(const child of value.imported)visit(child);};visit(this);return result;}
  addChangeListener(listener:(change:FixtureChange)=>void):()=>void{this.changeListeners.add(listener);return ()=>{this.changeListeners.delete(listener);};}
  private notify(change:FixtureChange):void{this.onChange?.(change);for(const listener of this.changeListeners)listener(change);}
  getImports():string[]{return this.imports.slice();}
  getAnnotations():unknown[]{return this.annotations.slice();}
  getVersionIRI():string|null{return this.versionIRI;}
  getAxioms():unknown[]{return this.axioms.slice();}
  logicalAxioms():unknown[]{return this.axioms.filter(axiom=>axiom!==null&&typeof axiom==='object'&&'axiomType' in axiom&&typeof axiom.axiomType==='string'&&!['Declaration','AnnotationAssertion','SubAnnotationPropertyOf','AnnotationPropertyDomain','AnnotationPropertyRange'].includes(axiom.axiomType));}
  getOntologyID():ReturnType<SourceModel['getOntologyID']>{return this.id;}
  add(axiom:unknown):void {
    if(Array.isArray(axiom)||axiom instanceof Set){const values:Iterable<unknown>=axiom;for(const value of values)this.addSingle(value);return;}
    this.addSingle(axiom);
  }
  private addSingle(axiom:unknown):void {
    if(Array.isArray(axiom)||axiom instanceof Set)throw new TypeError('Nested source axiom collections are not valid');
    if(this.axioms.some(value=>isDeepStrictEqual(value,axiom)))return;
    this.axioms.push(axiom);this.notify({axiom,isAdd:true});
  }
  remove(axiom:unknown):void {
    if(Array.isArray(axiom)||axiom instanceof Set){const values:Iterable<unknown>=axiom;for(const value of values)this.removeSingle(value);return;}
    this.removeSingle(axiom);
  }
  private removeSingle(axiom:unknown):void {
    if(Array.isArray(axiom)||axiom instanceof Set)throw new TypeError('Nested source axiom collections are not valid');
    const index=this.axioms.findIndex(value=>isDeepStrictEqual(value,axiom));if(index<0)return;
    this.axioms.splice(index,1);this.notify({axiom,isAdd:false});
  }
}
