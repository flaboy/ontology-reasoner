// OWLAPI test lifecycle adapter: mutate the ontology, then notify its listener.
// It never flushes or recomputes the reasoner on the caller's behalf.
import {isDeepStrictEqual} from 'node:util';
import type {SourceModel} from './functional-model.ts';
export interface FixtureChange {axiom:unknown;isAdd:boolean}
export class FixtureOntology implements SourceModel {
  private axioms:unknown[];
  private readonly id:ReturnType<SourceModel['getOntologyID']>;
  onChange:((change:FixtureChange)=>void)|undefined;
  constructor(model:SourceModel){this.axioms=model.getAxioms();this.id=model.getOntologyID();}
  getAxioms():unknown[]{return this.axioms.slice();}
  getOntologyID():ReturnType<SourceModel['getOntologyID']>{return this.id;}
  add(axiom:unknown):void {
    if(this.axioms.some(value=>isDeepStrictEqual(value,axiom)))return;
    this.axioms.push(axiom);this.onChange?.({axiom,isAdd:true});
  }
  remove(axiom:unknown):void {
    const index=this.axioms.findIndex(value=>isDeepStrictEqual(value,axiom));if(index<0)return;
    this.axioms.splice(index,1);this.onChange?.({axiom,isAdd:false});
  }
}
