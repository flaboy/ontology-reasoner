import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {FactLocalityEvaluator,FactSignature} from '../../lib/modularity/FactLocalityEvaluator.mjs';
import {FactCardinalityEvaluators,FactCountingLocalityEvaluator} from '../../lib/modularity/FactCardinalityEvaluators.mjs';
import {FactModularizer,FactOntologyModuleExtractor} from '../../lib/modularity/FactModuleExtractor.mjs';
import {ToolsLocalityEvaluator} from '../../lib/modularity/ToolsLocalityEvaluator.mjs';
import {ToolsAxiomWrapper,ToolsOntologyAtom} from '../../lib/modularity/ToolsModuleExtractor.mjs';
import {LocalityOntology} from '../../lib/modularity/Locality.mjs';
const A=E.owlClass('urn:fact:A'),B=E.owlClass('urn:fact:B'),C=E.owlClass('urn:fact:C'),D=E.owlClass('urn:fact:D'),d=E.dataProperty('urn:fact:d'),i=E.namedIndividual('urn:fact:i'),j=E.namedIndividual('urn:fact:j');
test('FaCT standard retains its data cardinality, data intersection and unhandled axiom behaviour',()=>{
 const fact=new FactLocalityEvaluator(),tools=new ToolsLocalityEvaluator(),minimum=E.subclassOf(E.owlThing(),E.dataMinCardinality(2,d,E.datatype(E.XSD_NS+'integer')));
 assert(!fact.isLocal(minimum,[],true));assert(tools.isLocal(minimum,[],true));
 assert(fact.top(E.dataIntersectionOf([E.datatype(E.XSD_NS+'integer'),E.datatype(E.XSD_NS+'string')])));
 const definition={axiomType:S.DatatypeDefinition,datatype:E.datatype('urn:fact:datatype'),dataRange:E.datatype(E.XSD_NS+'integer')};
 assert(!fact.isLocal(E.differentIndividuals([i,j]),[]));assert(!fact.isLocal(definition,[]));assert(tools.isLocal(definition,[]));
 assert(fact.isLocal({axiomType:S.Declaration,entity:A},[]));assert(fact.isLocal(definition,[]));
});
test('FaCT counting evaluators retain four separate bound fields and nominal lower/upper asymmetry',()=>{
 const signature=new FactSignature(),bounds=new FactCardinalityEvaluators(signature),nominal=E.objectOneOf([i,j]);signature.set([],false);
 assert.deepEqual(['UD','UC','LD','LC'].map(kind=>{switch(kind){case 'UD':case 'UC':case 'LD':case 'LC':return bounds.getValue(kind,E.owlThing());default:throw new Error('Unknown kind');}}),[-1,0,1,0]);
 assert.equal(bounds.getValue('UD',A),0);assert.equal(bounds.getValue('UC',A),-1);assert.equal(bounds.getValue('LD',A),0);assert.equal(bounds.getValue('LC',A),1);
 assert.equal(bounds.getValue('UD',nominal),2);assert.equal(bounds.getValue('UC',nominal),-1);assert.equal(bounds.getValue('LD',nominal),1);assert.equal(bounds.getValue('LC',nominal),0);
 assert.equal(bounds.getValue('UD',E.datatype(E.XSD_NS+'integer')),2);
});
test('FaCT counting retains the direct-bound call in complement-union evaluation and recursive class overload',()=>{
 const bounds=new FactCardinalityEvaluators(),range=E.dataUnionOf([E.dataOneOf([E.literal('a'),E.literal('b')]),E.dataOneOf([E.literal('c')])]);
 assert.equal(bounds.getValue('UC',range),1);
 assert.throws(()=>bounds.getValue('UD',E.objectComplementOf(A)),RangeError);
 const checker=new FactCountingLocalityEvaluator();assert(checker.isLocal(E.subclassOf(A,B),[],false));
});
test('FaCT ontology adapter retains fresh wrapper identity while the core modularizer performs real extraction',()=>{
 const a=E.subclassOf(A,B),b=E.subclassOf(B,C),base=[a,b],ontology=new LocalityOntology(base),adapter=new FactOntologyModuleExtractor(ontology,'SYNTACTIC_STANDARD');
 assert.deepEqual(adapter.extract([A],'BOTTOM'),new Set());
 const wrappers=base.map(axiom=>new ToolsAxiomWrapper(axiom)),modularizer=new FactModularizer('SYNTACTIC_STANDARD');modularizer.preprocess(wrappers);
 assert.deepEqual(new Set(modularizer.extract(wrappers,[A],'BOTTOM').map(wrapper=>wrapper.axiom)),new Set(base));
 assert(modularizer.getNChecks()>0);assert(modularizer.getNNonLocal()>0);
 assert.deepEqual(modularizer.extract(wrappers,[A],'STAR'),[]);
 assert.throws(()=>adapter.extract([E.owlClass('urn:fact:foreign')],'BOTTOM'),TypeError);
});
test('FaCT modularizer follows atom ideals and leaves search-space cleanup to the source success path',()=>{
 const a=new ToolsAxiomWrapper(E.subclassOf(A,B)),b=new ToolsAxiomWrapper(E.subclassOf(C,D)),atom=new ToolsOntologyAtom(),modularizer=new FactModularizer('SYNTACTIC_STANDARD');atom.addAxioms([a,b]);atom.setModule([a,b]);modularizer.preprocess([a,b]);
 assert.deepEqual(new Set(modularizer.extract([a,b],[A],'BOTTOM')),new Set([a,b]));assert(!a.inSearchSpace&&!b.inSearchSpace);
 assert.throws(()=>modularizer.extract([a,b],[E.owlClass('urn:fact:unknown')],'BOTTOM'),TypeError);assert(a.inSearchSpace&&b.inSearchSpace);
 modularizer.preprocess([a,b]);assert.deepEqual(new Set(modularizer.extract([a,b],[A],'BOTTOM')),new Set([a,b]));
});
