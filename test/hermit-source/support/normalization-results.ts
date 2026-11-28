// Source helper: NormalizationTest.getNormalizedAxioms/getNormalizedAxiomsString.
import {createRequire} from 'node:module';
import type {SourceModel} from './functional-model.ts';
import {factory,AdapterNotSupportedError} from './model-factory.ts';
import {owlApiAxiomText} from './owlapi-renderer.ts';
interface State {conceptInclusions:unknown[][];simpleObjectPropertyInclusions:unknown[][];dataPropertyInclusions:unknown[][];hasKeys:unknown[];facts:unknown[]}
const require=createRequire(import.meta.url);
const {OWLAxioms}=require('../../../src/structural/OWLAxioms.js') as {OWLAxioms:new()=>State};
const {OWLNormalization}=require('../../../src/structural/OWLNormalization.js') as {OWLNormalization:new(state:State,index:number)=>{processOntology:(model:SourceModel)=>unknown}};
export function normalizedAxiomStrings(model:SourceModel):Set<string>{
  const state=new OWLAxioms();new OWLNormalization(state,0).processOntology(model);
  const axioms:unknown[]=[];
  for(const inclusion of state.conceptInclusions){
    if(!inclusion.length)throw new AdapterNotSupportedError('empty OWLAPI union constructor not yet ported');
    const sup=inclusion.length===1?inclusion[0]:{type:'ObjectUnionOf',operands:inclusion};
    axioms.push({axiomType:'SubClassOf',subClass:factory('owlThing'),superClass:sup});
  }
  for(const [subProperty,superProperty] of state.simpleObjectPropertyInclusions)axioms.push({axiomType:'SubObjectPropertyOf',subProperty,superProperty});
  for(const [subProperty,superProperty] of state.dataPropertyInclusions)axioms.push({axiomType:'SubDataPropertyOf',subProperty,superProperty});
  axioms.push(...state.hasKeys,...state.facts);
  return new Set(axioms.map(owlApiAxiomText).sort());
}
