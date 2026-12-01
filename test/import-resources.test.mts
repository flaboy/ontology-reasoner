import {Semantic as S} from '../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../lib/owl/OWLExpressions.mjs';
import {SourceResourceManager} from './hermit-source/support/resource-manager.ts';
import {FixtureOntology} from './hermit-source/support/fixture-ontology.ts';
import {createModelReasoner} from './hermit-source/support/model-factory.ts';
const functional=(name:string,imports:string[],axioms='')=>'Prefix(:=<urn:resource#>) Ontology(<urn:'+name+'> '+imports.map(iri=>'Import(<'+iri+'>)').join(' ')+' '+axioms+')';
function manager(documents:ReadonlyMap<string,string>){const reads=new Map<string,number>(),source=new SourceResourceManager(iri=>{reads.set(iri,(reads.get(iri)??0)+1);const value=documents.get(iri);if(value===undefined)throw new Error('Missing test source');return value;});return {source,reads};}
test('Offline imports are cached, cyclic closures are finite, and each ontology retains its own axioms',()=>{
 const {source,reads}=manager(new Map([['file:///root.owl',functional('root',['urn:shared'],'Declaration(Class(:A))')],['file:///shared.owl',functional('shared',['urn:root'],'Declaration(Class(:B))')]]));source.register('urn:root','file:///root.owl');source.register('urn:shared','file:///shared.owl');const root=source.load('urn:root');assert.equal(root.getAxioms().length,1);assert.equal(root.getImportsClosure().length,2);assert.equal(source.load('urn:shared').getAxioms().length,1);assert.equal(source.load('file:///root.owl'),root);assert.deepEqual([...reads.values()],[1,1]);assert.equal(source.getOntologies().size,2);
});
test('A failed source import leaves no half-loaded ontology and permits a later complete load',()=>{
 const {source,reads}=manager(new Map([['file:///root.owl',functional('root',['urn:missing'])],['file:///missing.owl',functional('missing',[])]]));source.register('urn:root','file:///root.owl');assert.throws(()=>source.load('urn:root'),/Unmapped source import/);assert.equal(source.getOntologies().size,0);source.register('urn:missing','file:///missing.owl');assert.equal(source.load('urn:root').getImportsClosure().length,2);assert.equal(reads.get('file:///root.owl'),2);
});
test('Imported RDF declarations determine restriction kinds without leaking unrelated documents',()=>{
 const rdf=E.RDF_NS,owl=E.OWL_NS,wrap=(body:string)=>'<rdf:RDF xmlns:rdf="'+rdf+'" xmlns:owl="'+owl+'" xmlns:rdfs="'+E.RDFS_NS+'">'+body+'</rdf:RDF>';
 const {source}=manager(new Map([['file:///unrelated.owl',wrap('<owl:ObjectProperty rdf:about="urn:p"/>')],['file:///root.owl',wrap('<owl:Ontology rdf:about="urn:root"><owl:imports rdf:resource="urn:types"/></owl:Ontology><owl:Class rdf:about="urn:A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="urn:p"/><owl:allValuesFrom rdf:resource="'+E.XSD_NS+'integer"/></owl:Restriction></rdfs:subClassOf></owl:Class>')],['file:///types.owl',wrap('<owl:Ontology rdf:about="urn:types"/><owl:DatatypeProperty rdf:about="urn:p"/>')]]));source.load('file:///unrelated.owl');source.register('urn:types','file:///types.owl');const root=source.load('file:///root.owl'),axiom=root.getAxioms().find(value=>value!==null&&typeof value==='object'&&'axiomType'in value&&value.axiomType===S.SubClassOf);assert(axiom&&typeof axiom==='object'&&'superClass'in axiom);assert(axiom.superClass!==null&&typeof axiom.superClass==='object'&&'type'in axiom.superClass);assert.equal(axiom.superClass.type,S.DataAllValuesFrom);assert.equal(root.getImportsClosure().length,2);
});
test('Loading a physical source also registers its ontology IRI for subsequent identity lookup',()=>{
 const {source,reads}=manager(new Map([['file:///root.owl',functional('root',[])]]));const root=source.load('file:///root.owl');assert.equal(source.load('urn:root'),root);assert.equal(reads.get('file:///root.owl'),1);
});
test('Imported changes reach both owning reasoners once; unrelated and disposed owners remain isolated',()=>{
 const make=(iri:string)=>new FixtureOntology({getAxioms:()=>[],getOntologyID:()=>({ontologyIRI:iri})}),root=make('urn:root'),shared=make('urn:shared'),unrelated=make('urn:unrelated');root.setImportedOntologies([shared]);const first=createModelReasoner(root,{bufferChanges:true,throwInconsistentOntologyException:false}),second=createModelReasoner(root,{bufferChanges:true,throwInconsistentOntologyException:false}),a=E.owlClass('urn:A'),i=E.namedIndividual('urn:i');
 try{shared.add(E.classAssertion(a,i));assert.equal(first.native.getPendingChanges().length,1);assert.equal(second.native.getPendingChanges().length,1);unrelated.add(E.classAssertion(a,E.namedIndividual('urn:other')));assert.equal(first.native.getPendingChanges().length,1);first.flush();second.flush();assert(first.hasType(i,a,false));assert(second.hasType(i,a,false));first.dispose();const before=first.native.getPendingChanges().length;shared.add(E.classAssertion(a,E.namedIndividual('urn:j')));assert.equal(first.native.getPendingChanges().length,before);assert.equal(second.native.getPendingChanges().length,1);}finally{first.dispose();second.dispose();}
});
