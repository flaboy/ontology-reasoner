// HermiT LocalityCases.add/local/both/nonLocal 94bdca96; LGPL-3.0-or-later.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import type {SemanticLocalityKind} from '../../../lib/modularity/Locality.mjs';
import {entityKey,isBuiltInEntity} from '../../../lib/modularity/Signature.mjs';
import {compareOwlApiObjects,owlApiIriParts} from './owlapi-renderer.ts';
import {render} from './comparison-vocabulary.ts';
export const SOUNDNESS='soundness',CALCULUS='calculus',NON_LOGICAL='non-logical',SIGNATURE='signature',BEYOND='beyond-calculus';
export interface ComparisonLocalityCase {id:string;category:string;mode:SemanticLocalityKind;axiom:InputAxiom;signature:Set<NormalizationEntity>;expected:boolean}
function isEntityArray(value:NormalizationEntity|readonly NormalizationEntity[]):value is readonly NormalizationEntity[]{return Array.isArray(value);}
export class ComparisonCaseBuilder {
  readonly cases:ComparisonLocalityCase[]=[];readonly #questions=new Map<string,ComparisonLocalityCase>();readonly #ids=new Set<string>();source='';
  add(category:string,mode:SemanticLocalityKind,expected:boolean,axiom:InputAxiom,...values:(NormalizationEntity|readonly NormalizationEntity[])[]):void {
    const signature=new Map<string,NormalizationEntity>();for(const value of values){const items=isEntityArray(value)?value:[value];for(const item of items)signature.set(entityKey(item),item);}
    const sigma=new Set(signature.values()),question=JSON.stringify([mode,E.structuralKey(axiom),[...signature.keys()].sort()]),existing=this.#questions.get(question);
    if(existing!==undefined){if(existing.expected!==expected)throw new Error('Conflicting source locality expectations for '+existing.id);return;}
    const sigText=[...sigma].sort(compareOwlApiObjects).map(entity=>(entity instanceof E.OWLClass&&!isBuiltInEntity(entity)&&!/^[A-Z]/.test(owlApiIriParts(entity.iri)[1])?'Class:':'')+render(entity)).join(', ');
    const base=this.source+':'+mode.toLowerCase()+':'+render(axiom)+' / {'+sigText+'}';let id=base,n=2;while(this.#ids.has(id))id=base+' #'+n++;this.#ids.add(id);
    const value={id,category,mode,axiom,signature:sigma,expected};this.cases.push(value);this.#questions.set(question,value);
  }
  local(category:string,mode:SemanticLocalityKind,axiom:InputAxiom,...signature:(NormalizationEntity|readonly NormalizationEntity[])[]):void{this.add(category,mode,true,axiom,...signature);}
  both(category:string,expected:boolean,axiom:InputAxiom,...signature:(NormalizationEntity|readonly NormalizationEntity[])[]):void{this.add(category,'BOTTOM',expected,axiom,...signature);this.add(category,'TOP',expected,axiom,...signature);}
  nonLocal(mode:SemanticLocalityKind,axiom:InputAxiom,...signature:(NormalizationEntity|readonly NormalizationEntity[])[]):void{this.add(SOUNDNESS,mode,false,axiom,...signature);}
}
