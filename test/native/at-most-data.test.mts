import assert from 'node:assert/strict';
import test from 'node:test';
import {AtMostDataRange,internAtMostDataRange} from '../../lib/model/AtMostDataRange.mjs';
import {internAtMostConcept} from '../../lib/model/AtMostConcept.mjs';
import {AtMostManager} from '../../lib/tableau/AtMostManager.mjs';
import {Tableau} from '../../lib/tableau/Tableau.mjs';
import {DLOntology} from '../../lib/model/DLOntology.mjs';
import {OWLClausification} from '../../lib/structural/OWLClausification.mjs';
import {createAtom} from '../../lib/model/Atom.mjs';
import {createDLClause} from '../../lib/model/DLClause.mjs';
import {createConstant,createIndividual,createVariable} from '../../lib/model/Term.mjs';
import {PERMANENT,getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import {BranchingPoint} from '../../lib/tableau/BranchingPoint.mjs';
import {createReasoner,DatalogEngine} from '../../lib/index.mjs';
import type {Constant} from '../../lib/model/Term.mjs';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const p=P.internAtomicRole('urn:data-maximum:p',true),integer=P.internDatatypeRestriction(P.XSD+'integer',[]);
function consistent(maximum:AtMostDataRange,values:readonly Constant[]):boolean{
 const root=createIndividual('urn:data-maximum:root'),facts=[createAtom(maximum,root),...values.map(value=>createAtom(p,root,value))];
 return new Tableau({permanentDLOntology:new DLOntology({positiveFacts:facts,hasNominals:true})}).isSatisfiable();
}
test('a billion data maximum has bounded clausification, complete data flags and distinct range identity',()=>{
 const result=new OWLClausification().preprocessAndClausify([E.subclassOf(E.owlClass('urn:data-maximum:A'),E.dataMaxCardinality(1000000000,E.dataProperty(p.iri),E.datatype(E.XSD_NS+'integer')))]).dlOntology;
 const labels=result.dlClauses.flatMap(c=>c.headAtoms).map(a=>a.dlPredicate).filter(value=>value instanceof AtMostDataRange);
 assert.equal(labels.length,1);assert(result.dlClauses.every(c=>c.headAtoms.length+c.bodyAtoms.length<10));assert(result.hasCompactMaximum&&result.hasDatatypes&&result.hasAtMostRestrictions);assert(result.allAtomicDataRoles.has(p));assert.equal(result.isHorn,false);
 assert.equal(internAtMostDataRange(1,p,integer),internAtMostDataRange(1,p,integer));
 const another=new P.DatatypeRestriction(integer.datatypeIRI,[]);assert.equal(String(another),String(integer));assert.notEqual(internAtMostDataRange(1,p,another).iri,internAtMostDataRange(1,p,integer).iri);
 const forbidden=E.classAssertion(E.dataMaxCardinality(1000000000,E.dataProperty(E.IRI_TOP_DATA_PROPERTY),E.topDatatype()),E.namedIndividual('urn:data-maximum:invalid-top'));
 assert.throws(()=>new OWLClausification().preprocessAndClausify([forbidden]),/topDataProperty/);
 assert.throws(()=>internAtMostDataRange(-1,p,integer));assert.throws(()=>internAtMostDataRange(1,P.internAtomicRole(p.iri),integer));
});
test('compact data maxima count values rather than distinct numeric lexical forms and reject incompatible values',()=>{
 const maximum=internAtMostDataRange(1,p,P.RDFS_LITERAL),one=createConstant('1',P.XSD+'integer');
 assert.equal(consistent(maximum,[one,createConstant('1.00',P.XSD+'decimal')]),true);
 assert.equal(consistent(maximum,[one,createConstant('2',P.XSD+'integer')]),false);
 assert.equal(consistent(maximum,[one,createConstant('true',P.XSD+'boolean')]),false);
});
test('qualified zero data maxima exclude outside-range literals and reject actual range members',()=>{
 const maximum=internAtMostDataRange(0,p,integer);
 assert.equal(consistent(maximum,[createConstant('1',P.XSD+'integer')]),false);
 assert.equal(consistent(maximum,[createConstant('1',P.XSD+'string')]),true);
 const complement=internAtMostDataRange(0,p,integer.getNegation());
 assert.equal(consistent(complement,[createConstant('1',P.XSD+'integer')]),true);
 assert.equal(consistent(complement,[createConstant('text',P.XSD+'string')]),false);
});
test('unknown data membership retains its outside-range choice without forcing NI or merging different witnesses',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,source=tableau.createNewNamedNode(PERMANENT),left=tableau.createNewConcreteNode(PERMANENT,source),right=tableau.createNewConcreteNode(PERMANENT,source);
 em.addConceptAssertion(internAtMostDataRange(1,p,integer),source,getDependencySet([2]));em.addRoleAssertion(p,source,left,getDependencySet([4]));em.addRoleAssertion(p,source,right,getDependencySet([6]));em.addAssertion(P.INEQUALITY,left,right,getDependencySet([8]));
 assert.equal(new AtMostManager(tableau).apply(),false);assert.equal(tableau.firstUnprocessedGroundDisjunction?.getNumberOfDisjuncts(),2);assert.deepEqual(tableau.firstUnprocessedGroundDisjunction?.getDependencySet().levels,[2,4,6,8]);assert.equal(tableau.nominalIntroduction.annotatedEqualities.length,0);
});
test('internal datatype premises arrive through real facts and rollback removes the resulting zero-bound conflict',()=>{
 const tableau=new Tableau({permanentDLOntology:new DLOntology({})}),em=tableau.extensionManager,source=tableau.createNewNamedNode(PERMANENT),target=tableau.createNewConcreteNode(PERMANENT,source),range=P.internInternalDatatype('internal:data-maximum:range'),manager=new AtMostManager(tableau);
 em.addConceptAssertion(internAtMostDataRange(0,p,range),source,getDependencySet([2]));em.addRoleAssertion(p,source,target,getDependencySet([4]));assert.equal(manager.apply(),false);assert.equal(em.containsClash(),false);
 const branch=new BranchingPoint(tableau);tableau.pushBranchingPoint(branch);em.addDataRangeAssertion(range,target,getDependencySet([6]));assert.equal(manager.apply(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[2,4,6]);
 tableau.backtrackTo(branch.level);assert.equal(manager.apply(),false);assert.equal(em.containsClash(),false);
});
test('production data maximum threshold retains actual 33-value and 34-value OWL consistency answers',()=>{
 for(const count of [33,34]){
  const subject=E.namedIndividual('urn:data-maximum:threshold'),property=E.dataProperty(p.iri),axioms=[E.classAssertion(E.dataMaxCardinality(33,property,E.topDatatype()),subject),...Array.from({length:count},(_,index)=>E.dataPropertyAssertion(property,subject,E.literal(String(index),E.XSD_NS+'integer')))];
  const reasoner=createReasoner(axioms,{throwInconsistentOntologyException:false});try{assert.equal(reasoner.isConsistent(),count===33);}finally{reasoner.dispose();}
 }
});
test('finite Horn materialization rejects compact non-Horn object and data constraints even when their defining clauses have one head',()=>{
 const x=createVariable('dataMaximumX'),A=P.internAtomicConcept('urn:data-maximum:A');
 for(const maximum of [internAtMostDataRange(33,p,integer),internAtMostConcept(33,P.internAtomicRole('urn:data-maximum:object'),P.THING)]){
  const ontology=new DLOntology({dlClauses:[createDLClause([createAtom(maximum,x)],[createAtom(A,x)])]});assert.equal(ontology.isHorn,false);assert.throws(()=>new DatalogEngine(ontology),/disjunctive heads/);
 }
});

test('attached data maxima update flags and do not survive replacement or removal of the additional ontology',()=>{
 const A=P.internAtomicConcept('urn:data-maximum:additional:A'),x=createVariable('dataAdditionalX'),root=createIndividual('urn:data-maximum:additional:root'),value=createConstant('1',P.XSD+'integer');
 const maximum=(range:P.DataRange)=>new DLOntology({dlClauses:[createDLClause([createAtom(internAtMostDataRange(0,p,range),x)],[createAtom(A,x)])]});
 const integerMaximum=maximum(integer),stringMaximum=maximum(P.internDatatypeRestriction(P.XSD+'string',[])),tableau=new Tableau({permanentDLOntology:new DLOntology({}),additionalDLOntology:integerMaximum});
 const options={perTestPositiveFactsNoDependency:[createAtom(A,root),createAtom(p,root,value)]};
 assert(tableau.checkDatatypes);assert.equal(tableau.isSatisfiable(options),false);
 tableau.setAdditionalDLOntology(stringMaximum);assert(tableau.checkDatatypes);assert.equal(tableau.isSatisfiable(options),true);
 tableau.clearAdditionalDLOntology();assert.equal(tableau.checkDatatypes,false);assert.equal(tableau.isSatisfiable(options),true);
 tableau.setAdditionalDLOntology(integerMaximum);assert.equal(tableau.isSatisfiable(options),false);
});
test('a production compact data maximum remains conditional when its GCI has another disjunct',()=>{
 const A=E.owlClass('urn:data-maximum:disjunct:A'),B=E.owlClass('urn:data-maximum:disjunct:B'),subject=E.namedIndividual('urn:data-maximum:disjunct:root'),property=E.dataProperty(p.iri);
 for(const forbid of [false,true]){
  const axioms=[E.subclassOf(A,E.objectUnionOf([B,E.dataMaxCardinality(33,property,E.topDatatype())])),E.classAssertion(A,subject),E.classAssertion(forbid?E.objectComplementOf(B):B,subject),...Array.from({length:34},(_,i)=>E.dataPropertyAssertion(property,subject,E.literal(String(i),E.XSD_NS+'integer')))];
  const reasoner=createReasoner(axioms,{throwInconsistentOntologyException:false});try{assert.equal(reasoner.isConsistent(),!forbid);}finally{reasoner.dispose();}
 }
});
