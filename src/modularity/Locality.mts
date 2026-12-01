// OWLAPI locality contracts, adapted under Apache-2.0; see THIRD_PARTY_NOTICES.
import {createReasoner} from '../reasoner/Reasoner.mjs';
import type {ClassExpression,AxiomKind} from '../owl/OWLExpressions.mjs';
import type {InputAxiom,OntologyDocument,NormalizationEntity} from '../structural/normalization-model.mjs';
export const LocalityClass=Object.freeze({BOTTOM:'BOTTOM',STAR:'STAR',TOP:'TOP'} as const);
export type LocalityKind=typeof LocalityClass[keyof typeof LocalityClass];
export type SemanticLocalityKind=Exclude<LocalityKind,'STAR'>;
export class UnsupportedLocalityError extends Error {}
export class LocalityStateError extends Error {}
export class LocalityOntology implements OntologyDocument {
  readonly id:string;
  readonly #axioms:Set<InputAxiom>;
  constructor(axioms:Iterable<InputAxiom>=[]){this.id='urn:ontology-reasoner:locality:'+crypto.randomUUID();this.#axioms=new Set(axioms);}
  getAxioms():InputAxiom[]{return [...this.#axioms];}
  getAxiomCount():number{return this.#axioms.size;}
  getOntologyID():string{return this.id;}
  addAxiom(axiom:InputAxiom):boolean{const before=this.#axioms.size;this.#axioms.add(axiom);return before!==this.#axioms.size;}
  removeAxiom(axiom:InputAxiom):boolean{return this.#axioms.delete(axiom);}
}
export class LocalityOntologyManager {
  readonly #ontologies=new Set<LocalityOntology>();
  createOntology(axioms:Iterable<InputAxiom>=[]):LocalityOntology{const ontology=new LocalityOntology(axioms);this.#ontologies.add(ontology);return ontology;}
  removeOntology(ontology:LocalityOntology):boolean{return this.#ontologies.delete(ontology);}
  getOntologies():Set<LocalityOntology>{return new Set(this.#ontologies);}
}
export interface LocalityReasoner {
  isSatisfiable(expression:ClassExpression):boolean;
  isEntailed(axiom:InputAxiom):boolean;
  isEntailmentCheckingSupported(kind:AxiomKind):boolean;
  getFreshEntityPolicy():string;
  dispose():void;
}
export interface LocalityReasonerFactory {createReasoner(ontology:LocalityOntology):LocalityReasoner}
export const nativeLocalityReasonerFactory:LocalityReasonerFactory={createReasoner:ontology=>createReasoner(ontology,{freshEntityPolicy:'ALLOW',throwInconsistentOntologyException:false})};
export interface LocalityEvaluator {isLocal(axiom:InputAxiom,signature:Iterable<NormalizationEntity>):boolean}
