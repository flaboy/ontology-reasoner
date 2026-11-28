// Typed fault injection corresponding to the source's Java reflection proxies.
// Successful calls always forward to the actual native reasoner.
import {LocalityStateError,nativeLocalityReasonerFactory} from '../../../lib/modularity/Locality.mjs';
import type {LocalityOntology,LocalityReasoner,LocalityReasonerFactory} from '../../../lib/modularity/Locality.mjs';
export {LocalityOntologyManager,LocalityStateError} from '../../../lib/modularity/Locality.mjs';
export {SemanticLocalityEvaluator} from '../../../lib/modularity/SemanticLocalityEvaluator.mjs';
export class SourceLocalityFaultFactory implements LocalityReasonerFactory{
  readonly #mode:'construction'|'closed-domain'|'temporary-query'|'second-construction';
  creations=0;disposals=0;
  constructor(mode:'construction'|'closed-domain'|'temporary-query'|'second-construction'){this.#mode=mode;}
  createReasoner(ontology:LocalityOntology):LocalityReasoner{
    const index=++this.creations;
    if(this.#mode==='construction')throw new LocalityStateError('simulated constructor failure');
    if(this.#mode==='second-construction'&&index===2)throw new LocalityStateError('simulated factory failure');
    const actual=nativeLocalityReasonerFactory.createReasoner(ontology),owner=this;
    const query=()=>{if(owner.#mode==='temporary-query'&&index===2)throw new LocalityStateError('simulated query failure');};
    return {
      isSatisfiable:expression=>{query();return owner.#mode==='closed-domain'?false:actual.isSatisfiable(expression);},
      isEntailed:axiom=>{query();return actual.isEntailed(axiom);},
      isEntailmentCheckingSupported:kind=>{query();return actual.isEntailmentCheckingSupported(kind);},
      getFreshEntityPolicy:()=>actual.getFreshEntityPolicy(),
      dispose:()=>{owner.disposals++;actual.dispose();}
    };
  }
}
