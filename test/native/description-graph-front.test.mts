import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {DescriptionGraph,DescriptionGraphEdge} from '../../lib/model/DescriptionGraph.mjs';
import {NormalizedRuleClausifier,DataRangeConverter,OWLClausification} from '../../lib/structural/OWLClausification.mjs';
import {DisjunctiveRule,OWLAxioms} from '../../lib/structural/OWLAxioms.mjs';
import {OWLNormalization} from '../../lib/structural/OWLNormalization.mjs';
import {SWRLVariable} from '../../lib/owl/SWRLModel.mjs';
import type {SWRLAtom} from '../../lib/owl/SWRLModel.mjs';
import type {DLClause} from '../../lib/model/DLClause.mjs';
import {createReasoner} from '../../lib/reasoner/Reasoner.mjs';
import {TableauMonitorFork} from '../../lib/monitor/TableauMonitorFork.mjs';
import type {TableauMonitor} from '../../lib/monitor/TableauMonitorAdapter.mjs';
const a=P.internAtomicConcept('urn:front:A'),b=P.internAtomicConcept('urn:front:B'),r=P.internAtomicRole('urn:front:r'),graph=new DescriptionGraph('urn:front:G',[a,b],[new DescriptionGraphEdge(r,0,1)],new Set([a]));
const x=new SWRLVariable('urn:var:x'),y=new SWRLVariable('urn:var:y');
const role=(iri:string):SWRLAtom=>({type:'ObjectPropertyAtom',property:E.objectProperty(iri),arg1:x,arg2:y});
const cls=(iri:string):SWRLAtom=>({type:'ClassAtom',classExpression:E.owlClass(iri),arg:x});
test('SWRL-only roles belong to the signature without becoming ordinary OWL role uses',()=>{
 const axioms=new OWLAxioms();
 new OWLNormalization(axioms).processAxioms([{type:'SWRLRule',body:[role(r.iri)],head:[cls(b.iri)]}]);
 assert(axioms.objectProperties.has(E.objectProperty(r.iri)));
 assert.equal(axioms.objectPropertiesOccurringInOWLAxioms.has(E.objectProperty(r.iri)),false);
});
test('Public graph rules apply when an edge reaches an anonymous graph vertex',()=>{
 const reasoner=createReasoner([
  E.classAssertion(E.owlClass(a.iri),E.namedIndividual('urn:front:rule-start')),
  E.disjointClasses([E.owlClass(a.iri),E.owlClass(b.iri)]),
  {type:'SWRLRule',body:[role(r.iri)],head:[cls(b.iri)]}
 ],{existentialStrategyType:'CREATION_ORDER'},{descriptionGraphs:[graph]});
 try{assert.equal(reasoner.isConsistent(),false);}finally{reasoner.dispose();}
});
test('Graph rule role categories propagate across rules before restricting ordinary variables to named individuals',()=>{
 const clauses=new Set<DLClause>(),converter=new NormalizedRuleClausifier(new Set(),new DataRangeConverter(),clauses,[graph]);
 converter.processRules([new DisjunctiveRule([role('urn:front:conn')],[cls('urn:front:D')]),new DisjunctiveRule([role(r.iri)],[role('urn:front:conn')])]);
 assert.equal(clauses.size,2);assert(converter.graphObjectProperties.has('urn:front:conn'));for(const clause of clauses)assert(!clause.bodyAtoms.some(atom=>atom.dlPredicate===P.INTERNAL_NAMED));
});
test('Ordinary and unresolved-only rule components retain the named-individual guards',()=>{
 const clauses=new Set<DLClause>(),converter=new NormalizedRuleClausifier(new Set([E.objectProperty('urn:front:ordinary')]),new DataRangeConverter(),clauses,[graph]);
 converter.processRules([new DisjunctiveRule([role('urn:front:ordinary')],[role('urn:front:derived')]),new DisjunctiveRule([role('urn:front:unknown')],[cls('urn:front:D')]),new DisjunctiveRule([cls('urn:front:A')],[cls('urn:front:B')])]);
 assert.equal(clauses.size,3);for(const clause of clauses)assert(clause.bodyAtoms.some(atom=>atom.dlPredicate===P.INTERNAL_NAMED));assert(converter.nonGraphObjectProperties.has('urn:front:derived'));
});
test('Graph roles cannot also occur in ordinary OWL axioms or mix with ordinary roles within a rule',()=>{
 assert.throws(()=>new NormalizedRuleClausifier(new Set([E.objectProperty(r.iri)]),new DataRangeConverter(),new Set(),[graph]),/Mixing graph/);
 const converter=new NormalizedRuleClausifier(new Set([E.objectProperty('urn:front:ordinary')]),new DataRangeConverter(),new Set(),[graph]);assert.throws(()=>converter.processRules([new DisjunctiveRule([role(r.iri),role('urn:front:ordinary')],[cls('urn:front:D')])]),/mixes graph/);
});
test('The public reasoner carries description graphs through clausification and reload',()=>{
 const axiom=E.classAssertion(E.owlClass(a.iri),E.namedIndividual('urn:front:i')),ontology={getAxioms:()=>[axiom]},reasoner=createReasoner(ontology,{existentialStrategyType:'CREATION_ORDER'},{descriptionGraphs:[graph]});
 try{assert.deepEqual(reasoner.getDLOntology().getAllDescriptionGraphs(),new Set([graph]));assert(reasoner.isConsistent());reasoner.loadOntology();assert.deepEqual(reasoner.getDLOntology().getAllDescriptionGraphs(),new Set([graph]));assert(reasoner.isConsistent());}finally{reasoner.dispose();}
});
test('Clausification alone registers graph start predicates without evaluating the model',()=>{
 const ontology=new OWLClausification().preprocessAndClausify([],{descriptionGraphs:[graph]}).dlOntology;assert.deepEqual(ontology.getAllDescriptionGraphs(),new Set([graph]));assert(ontology.dlClauses.some(clause=>clause.headAtoms.some(atom=>atom.dlPredicate.kind==='ExistsDescriptionGraph')));const permanent=new DLOntology({});assert.equal(new Tableau({permanentDLOntology:permanent}).supportsAdditionalDLOntology(ontology),false);assert.throws(()=>new Tableau({permanentDLOntology:permanent,additionalDLOntology:ontology}),/cannot introduce description graphs/);
});
test('Both monitor branches observe actual graph expansion events in order',()=>{
 const events:string[]=[],observer=(label:string):TableauMonitor=>({existentialExpansionStarted:()=>events.push(label+':start'),existentialExpansionFinished:()=>events.push(label+':finish')}),monitor=new TableauMonitorFork(observer('first'),observer('second'));
 const reasoner=createReasoner([E.classAssertion(E.owlClass(a.iri),E.namedIndividual('urn:front:monitored'))],{existentialStrategyType:'CREATION_ORDER',monitor},{descriptionGraphs:[graph]});
 try{assert(reasoner.isConsistent());assert.deepEqual(events,['first:start','second:start','first:finish','second:finish']);}finally{reasoner.dispose();}
});
