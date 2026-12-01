import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
// TestOntologies corpus inputs. Construction parses source resources, never queries a reasoner.
// LGPL-3.0-or-later; resource fingerprints are checked by source-integrity validation.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {externalAxiom} from '../../../lib/owl/ExternalOntology.mjs';
import {axiomSignature,entityKey} from '../../../lib/modularity/Signature.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {SourceResourceManager} from './resource-manager.ts';
import {ComparisonRandomGenerator} from './comparison-random-corpus.ts';
import {A,B,R,P,sig} from './comparison-vocabulary.ts';
export interface ComparisonCorpus {
 readonly name:string;
 readonly logicalAxioms:ReadonlySet<InputAxiom>;
 readonly allAxioms:ReadonlySet<InputAxiom>;
 readonly signatures:ReadonlyMap<string,ReadonlySet<NormalizationEntity>>;
}
const CACHE=new Map<string,ComparisonCorpus>();
function unique(axioms:Iterable<InputAxiom>):Set<InputAxiom>{return new Set(new Map([...axioms].map(axiom=>[E.structuralKey(axiom),axiom])).values());}
function signature(axioms:Iterable<InputAxiom>):Map<string,NormalizationEntity>{const result=new Map<string,NormalizationEntity>();for(const axiom of axioms)for(const entity of axiomSignature(axiom))result.set(entityKey(entity),entity);return result;}
function load(name:string,file:string,seeds:readonly string[]):ComparisonCorpus{
 const cached=CACHE.get(name);if(cached!==undefined)return cached;
 const manager=new SourceResourceManager();
 try{
  const ontology=manager.load(new URL('../resources/modularity-comparison/'+file,import.meta.url).href);
  const allAxioms=unique(ontology.getImportsClosure().flatMap(model=>model.getAxioms()).map(externalAxiom));
  const logicalAxioms=new Set([...allAxioms].filter(axiom=>!('axiomType'in axiom)||!new Set<number|string>([OWLCode.Declaration,OWLCode.AnnotationAssertion,OWLCode.SubAnnotationPropertyOf,OWLCode.AnnotationPropertyDomain,OWLCode.AnnotationPropertyRange]).has(axiom.axiomType)));
  // OWLOntology.signature() is local here; Imports.INCLUDED applies only to the axiom base.
  const entities=signature(ontology.getAxioms().map(externalAxiom)),signatures=new Map<string,ReadonlySet<NormalizationEntity>>();
  for(const seed of seeds){const sigma=new Map<string,NormalizationEntity>();for(const local of seed.split(',')){
   if(local==='')continue;const matches=[...entities.values()].filter(entity=>entity.iri.slice(Math.max(entity.iri.lastIndexOf('#'),entity.iri.lastIndexOf('/'))+1)===local);
   if(matches.length===0)throw new Error(local+' not found in '+file);for(const entity of matches)sigma.set(entityKey(entity),entity);
  }signatures.set('{'+seed+'}',new Set(sigma.values()));}
  const result={name,logicalAxioms,allAxioms,signatures};CACHE.set(name,result);return result;
 }finally{manager.clear();}
}
export function comparisonCorpora():readonly ComparisonCorpus[]{
 const koala=load('koala','koala.owl',['Koala','Person','Student,Parent','KoalaWithPhD,Quokka,University','Habitat,Forest,DryEucalyptForest,Rainforest','']);
 const pizza=load('pizza','pizza.owl',['Margherita','VegetarianPizza','hasTopping','American,SpicyPizza','']);
 let random=CACHE.get('random');if(random===undefined){const axioms=unique(new ComparisonRandomGenerator(20261018n).axioms(80));random={name:'random',logicalAxioms:axioms,allAxioms:axioms,signatures:new Map<string,ReadonlySet<NormalizationEntity>>([['{}',sig()],['{A}',sig(A)],['{A,r}',sig(A,R)],['{A,B,r,p}',sig(A,B,R,P)]])};CACHE.set('random',random);}
 return [koala,pizza,random];
}
