import {Semantic as S} from '../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {modelForFunctionalAxioms,modelForFunctionalDocument} from './hermit-source/support/functional-model.ts';
import {FixtureOntology} from './hermit-source/support/fixture-ontology.ts';
import {externalAxiom} from '../lib/owl/ExternalOntology.mjs';
import * as E from '../lib/owl/OWLExpressions.mjs';
const base='https://example.org/source.owl';
function declarationIRI(value:unknown):string|null{const axiom=externalAxiom(value);assert('axiomType'in axiom&&axiom.axiomType===S.Declaration);return E.iriString(axiom.entity);}
test('Functional document prefixes are local to one parse and do not alter raw source fixtures',()=>{
 const first=modelForFunctionalDocument('Prefix(:=<urn:first#>) Ontology(<urn:first> Declaration(Class(:A)))',base);assert.equal(declarationIRI(first.getAxioms()[0]),'urn:first#A');
 const second=modelForFunctionalDocument('Prefix(:=<urn:second#>) Ontology(<urn:second> Declaration(Class(:A)))',base);assert.equal(declarationIRI(second.getAxioms()[0]),'urn:second#A');assert.equal(declarationIRI(modelForFunctionalAxioms('Declaration(Class(:A))').getAxioms()[0]),'file:/c/test.owl#A');
 assert.throws(()=>modelForFunctionalDocument('Ontology(Declaration(Class(:A)))',base),/unknown test prefix/);
});
test('Functional ontology and version IRIs are distinct from the physical document location',()=>{
 const model=modelForFunctionalDocument('Ontology(<urn:ontology> <urn:version>)',base);assert.deepEqual(model.getOntologyID(),{ontologyIRI:'urn:ontology'});assert.equal(model.getVersionIRI?.(),'urn:version');
 const anonymous=modelForFunctionalDocument('Ontology()',base),id=anonymous.getOntologyID();assert.equal(id.ontologyIRI,null);assert(id.anonymousID);assert.deepEqual(anonymous.getOntologyID(),id);
});
test('Functional imports, nested annotations and annotated axioms remain available in the mutable fixture',()=>{
 const model=modelForFunctionalDocument('Prefix(ex:=<https://example.org/>) Ontology(<urn:ontology> Import(<dependency.owl>) Annotation(Annotation(ex:source "nested") ex:label "label") Declaration(Annotation(ex:source "axiom") Class(ex:A)))',base),fixture=new FixtureOntology(model);
 assert.deepEqual(fixture.getImports(),['https://example.org/dependency.owl']);assert.equal(fixture.getAnnotations().length,1);const axiom=fixture.getAxioms()[0];assert(axiom!==null&&typeof axiom==='object'&&'annotations'in axiom);assert.deepEqual(axiom.annotations,[{property:{entityType:'AnnotationProperty',iri:'https://example.org/source'},value:E.literal('axiom'),annotations:[]}]);
 const imports=fixture.getImports();imports.length=0;assert.equal(fixture.getImports().length,1);fixture.add(modelForFunctionalAxioms('Declaration(Class(:B))').getAxioms());assert.equal(fixture.getAnnotations().length,1);assert.equal(fixture.getAxioms().length,2);
});
test('Functional literal escapes preserve Unicode, embedded newlines and language tags',()=>{
 const model=modelForFunctionalDocument('Prefix(:=<urn:test#>) Ontology(DataPropertyAssertion(:p :i "\\u4E2D\\U0001F600\\nline"@ZH-CN))',base),axiom=externalAxiom(model.getAxioms()[0]);assert('axiomType'in axiom&&axiom.axiomType===S.DataPropertyAssertion);assert(axiom.object!==undefined);const literal=E.literal(axiom.object);assert.equal(literal.lexicalValue,'中😀\nline');assert.equal(literal.lang?.toLowerCase(),'zh-cn');
});
test('Functional resource parsing rejects unsupported trailing constructs instead of dropping them',()=>{
 assert.throws(()=>modelForFunctionalDocument('Ontology() Ontology()',base),/Expected one/);assert.throws(()=>modelForFunctionalDocument('Ontology(<urn:test> UnsupportedAxiom(<urn:x>))',base),/unsupported fixture axiom/);assert.throws(()=>modelForFunctionalDocument('Ontology(DataPropertyAssertion(<urn:p> <urn:i> "\\U00110000"))',base),/Invalid Unicode literal escape/);
});

test('Anonymous node IDs share identity within a Functional document and are scoped apart between documents',()=>{
 const source='Prefix(:=<urn:anonymous:>) Ontology( ClassAssertion(:A _:x) ClassAssertion(:B _:x) )',first=modelForFunctionalDocument(source,base),second=modelForFunctionalDocument(source,base);
 const subjects=(model:ReturnType<typeof modelForFunctionalDocument>)=>model.getAxioms().map(value=>{if(value===null||typeof value!=='object'||!('individual'in value)||value.individual===null||typeof value.individual!=='object'||!('nodeId'in value.individual)||typeof value.individual.nodeId!=='string')throw new TypeError('Expected anonymous assertion subject');return value.individual.nodeId;});
 const left=subjects(first),right=subjects(second);assert.equal(left[0],left[1]);assert.equal(right[0],right[1]);assert.notEqual(left[0],right[0]);
});
test('Functional document prefix declarations can override implicit vocabulary prefixes without leaking across parses',()=>{
 const model=modelForFunctionalDocument('Prefix(owl:=<urn:custom#>) Prefix(xsd:=<urn:custom#>) Ontology(Declaration(Class(owl:A)) Declaration(Class(xsd:B)))',base);
 assert.deepEqual(model.getAxioms().map(declarationIRI),['urn:custom#A','urn:custom#B']);
 const other=modelForFunctionalDocument('Ontology(Declaration(Class(owl:Thing)))',base);assert.equal(declarationIRI(other.getAxioms()[0]),E.IRI_THING);
 assert.throws(()=>modelForFunctionalDocument('Prefix(xsd:=<urn:first#>) Prefix(xsd:=<urn:second#>) Ontology()',base),/Conflicting/);
});
test('Functional annotation property declarations and nested annotations use the native entity factory',()=>{
 const model=modelForFunctionalDocument('Prefix(:=<urn:annotation#>) Ontology(Declaration(AnnotationProperty(:author)) Annotation(Annotation(:author "a") :author "b"))',base);
 const axiom=externalAxiom(model.getAxioms()[0]);assert('axiomType'in axiom&&axiom.axiomType===S.Declaration);assert.equal(axiom.entity.entityType,S.AnnotationProperty);assert.equal(axiom.entity.iri,'urn:annotation#author');assert.equal(model.getAnnotations?.().length,1);
});
