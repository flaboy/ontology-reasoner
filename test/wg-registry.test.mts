import test from 'node:test';
import assert from 'node:assert/strict';
import {parseWGRegistry,expandWGProviders,selectWGDocument,WG_NS} from './hermit-source/support/wg-registry.ts';
import {wgWorkerInput,wgWorkerMessage} from './hermit-source/support/wg-protocol.ts';
const header='<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:test="'+WG_NS+'" xmlns:owl="http://www.w3.org/2002/07/owl#">';
const subject='http://owl.semanticweb.org/id/Fixture';
const fixture=(properties:string)=>header+'<test:TestCase rdf:about="'+subject+'"><test:identifier>WebOnt-description-logic-209-fixture</test:identifier><rdf:type rdf:resource="'+WG_NS+'ConsistencyTest"/><test:status rdf:resource="'+WG_NS+'Approved"/><test:species rdf:resource="'+WG_NS+'DL"/><test:semantics rdf:resource="'+WG_NS+'DIRECT"/>'+properties+'</test:TestCase></rdf:RDF>';
test('WG provider overlaps retain separate rows, the source learning switch and the original assumption',()=>{
 const descriptors=parseWGRegistry(fixture('')),rows=expandWGProviders('consistency',new Set(['WebOnt-description-logic-209-fixture']),descriptors);
 assert.deepEqual(rows.map(row=>row.provider),['AllApprovedWGTests','AllNonRejectedNonExtracreditWGTests','AllWGTests','AllWGTestsWithStatus']);assert.equal(rows.filter(row=>!row.useDisjunctionLearning).length,1);assert.equal(rows.find(row=>!row.useDisjunctionLearning)?.provider,'AllNonRejectedNonExtracreditWGTests');assert(rows.every(row=>row.sourceAssumption==='WebOnt-description-logic-209-fixture'&&row.positive&&row.dumpDirectory===null));
});
test('WG descriptor serialization chooses Functional before RDF and does not invent a missing conclusion',()=>{
 const descriptor=parseWGRegistry(fixture('<test:rdfXmlPremiseOntology>rdf bytes</test:rdfXmlPremiseOntology><test:fsPremiseOntology>functional bytes</test:fsPremiseOntology>'))[0]!;
 assert.deepEqual(selectWGDocument(descriptor,'Premise'),{format:'FUNCTIONAL',source:'functional bytes'});assert.throws(()=>selectWGDocument(descriptor,'Conclusion'),/no conclusion/);
 const empty=parseWGRegistry(fixture(''))[0]!;assert.equal(selectWGDocument(empty,'Premise'),null);
});
test('WG metadata validation rejects a second identifier, an unknown status and invalid negative semantics',()=>{
 assert.throws(()=>parseWGRegistry(fixture('<test:identifier>second</test:identifier>')),/exactly one identifier/);
 assert.throws(()=>parseWGRegistry(fixture('').replace('Approved','Undocumented')),/Invalid WG status/);
 const source=fixture('').replace('</rdf:RDF>','<owl:NegativePropertyAssertion><owl:sourceIndividual rdf:resource="'+subject+'"/><owl:assertionProperty rdf:resource="'+WG_NS+'semantics"/><owl:targetIndividual rdf:resource="'+WG_NS+'INVALID"/></owl:NegativePropertyAssertion></rdf:RDF>');assert.throws(()=>parseWGRegistry(source),/negative WG semantics/);
});
test('The worker protocol rejects malformed outcomes and inputs before they reach execution',()=>{
 assert.throws(()=>wgWorkerInput({mode:'entailment',positive:true,useDisjunctionLearning:'yes',premise:null,conclusion:null}),TypeError);assert.throws(()=>wgWorkerMessage({phase:'result',status:'pass',assertions:2}),TypeError);assert.throws(()=>wgWorkerMessage({phase:'result',status:'assertion-failure',assertions:1,actual:'false'}),TypeError);assert.deepEqual(wgWorkerMessage({phase:'ready'}),{phase:'ready'});
});
