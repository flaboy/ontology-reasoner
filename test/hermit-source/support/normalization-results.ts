// Source helper: NormalizationTest.getNormalizedAxioms/getNormalizedAxiomsString.
import {OWLNormalization} from '../../../lib/structural/OWLNormalization.mjs';
import {externalAxiom} from '../../../lib/owl/ExternalOntology.mjs';
import {OWLAxioms} from '../../../lib/structural/OWLAxioms.mjs';
import type {SourceModel} from './functional-model.ts';
import {factory,AdapterNotSupportedError} from './model-factory.ts';
import {owlApiAxiomText} from './owlapi-renderer.ts';
export function normalizedState(model:SourceModel):OWLAxioms{
  const state=new OWLAxioms();new OWLNormalization(state,0).processOntology({getAxioms:()=>model.getAxioms().map(externalAxiom),getOntologyID:()=>model.getOntologyID()});
  return state;
}
export function normalizedAxiomStrings(model:SourceModel):Set<string>{
  const state=normalizedState(model);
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
