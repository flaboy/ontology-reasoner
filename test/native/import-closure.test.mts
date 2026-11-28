import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {createReasoner} from '../../lib/reasoner/Reasoner.mjs';
import {externalOntology} from '../../lib/owl/ExternalOntology.mjs';
import type {OntologyDocument} from '../../lib/structural/normalization-model.mjs';
const a=E.owlClass('urn:imports:A'),b=E.owlClass('urn:imports:B'),c=E.owlClass('urn:imports:C');
test('Native clausification walks cyclic import closures without flattening the root object',()=>{
 const imported:OntologyDocument={getAxioms:()=>[E.subclassOf(b,c)],getImportsClosure:()=>[imported,root]},root:OntologyDocument={getAxioms:()=>[E.subclassOf(a,b)],getOntologyID:()=>({ontologyIRI:'urn:root'}),getImportsClosure:()=>[root,imported]};const reasoner=createReasoner(root);
 try{assert.equal(reasoner.getRootOntology(),root);assert(reasoner.isEntailed(E.subclassOf(a,c)));assert.equal(root.getAxioms?.() instanceof Array,true);}finally{reasoner.dispose();}
});
test('External parser decoding preserves cyclic imports and anonymous ontology identity',()=>{
 const imported={getAxioms:()=>[E.subclassOf(b,c)],getImportsClosure:()=>[root]},root={getAxioms:()=>[E.subclassOf(a,b)],getOntologyID:()=>({ontologyIRI:null}),getImportsClosure:()=>[imported,root]};const reasoner=createReasoner(externalOntology(root));try{assert(reasoner.isEntailed(E.subclassOf(a,c)));}finally{reasoner.dispose();}
});
test('An ontology without an imports callback remains a valid external parser document',()=>{
 const reasoner=createReasoner(externalOntology({getAxioms:()=>[E.subclassOf(a,b)]}));try{assert(reasoner.isEntailed(E.subclassOf(a,b)));}finally{reasoner.dispose();}
});
test('Two roots sharing an import do not inherit each other\'s local axioms',()=>{
 const shared:OntologyDocument={getAxioms:()=>[E.subclassOf(b,c)]},left:OntologyDocument={getAxioms:()=>[E.subclassOf(a,b)],getImportsClosure:()=>[shared]},right:OntologyDocument={getAxioms:()=>[],getImportsClosure:()=>[shared]},first=createReasoner(left,{freshEntityPolicy:'ALLOW'}),second=createReasoner(right,{freshEntityPolicy:'ALLOW'});try{assert(first.isEntailed(E.subclassOf(a,c)));assert(!second.isEntailed(E.subclassOf(a,c)));}finally{first.dispose();second.dispose();}
});
