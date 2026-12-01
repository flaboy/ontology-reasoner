import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import test from 'node:test';import assert from 'node:assert/strict';
import {Reasoner,E,FreshEntitiesException} from '../../lib/index.mjs';
import type {ConfigurationOptions} from '../../lib/Configuration.mjs';
const ns='urn:key-entailment:',Person=E.owlClass(ns+'Person'),Man=E.owlClass(ns+'Man'),Other=E.owlClass(ns+'Other'),iri=ns+'hasSSN';
const modes:readonly ConfigurationOptions[]=[{}, {existentialStrategyType:'INDIVIDUAL_REUSE'}, {blockingStrategyType:'SIMPLE_CORE',directBlockingType:'SINGLE',blockingSignatureCacheType:'NOT_CACHED'}];
test('data and object keys inherit along class inclusion without conflating same-IRI property categories',()=>{
 for(const mode of modes)for(const property of [E.dataProperty(iri),E.objectProperty(iri)]){
  const reasoner=new Reasoner([E.hasKey(Person,[property]),E.subclassOf(Man,Person),{axiomType:S.Declaration,entity:Other}],{...mode,throwInconsistentOntologyException:false});
  try{
   assert.equal(reasoner.isEntailed(E.hasKey(Man,[property])),true);
   assert.equal(reasoner.isEntailed(E.hasKey(Other,[property])),false);
   const wrongKind=E.isDataProperty(property)?E.objectProperty(iri):E.dataProperty(iri);
   assert.equal(reasoner.isEntailed(E.hasKey(Man,[wrongKind])),false,'A query using the other property category must not reuse the stored key');
  }finally{reasoner.dispose();}
 }
});
test('fresh-entity checks distinguish an undeclared property category from its same-IRI declared counterpart',()=>{
 const reasoner=new Reasoner([E.hasKey(Person,[E.dataProperty(iri)]),E.subclassOf(Man,Person)],{freshEntityPolicy:'DISALLOW'});
 try{assert.equal(reasoner.isEntailed(E.hasKey(Man,[E.dataProperty(iri)])),true);assert.throws(()=>reasoner.isEntailed(E.hasKey(Man,[E.objectProperty(iri)])),FreshEntitiesException);}finally{reasoner.dispose();}
});
