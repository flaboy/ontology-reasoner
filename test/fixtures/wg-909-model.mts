import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {mapRDFToOWL} from '../../lib/owl/OWLRDF.mjs';
import {readRDFXML} from '../../lib/owl/RDFXML.mjs';
import {sourceWGRegistry,selectWGDocument} from '../hermit-source/support/wg-registry.ts';
import {singletonEmptyRoleModel} from './singleton-object-model.mts';

export function verifyWG909SingletonModel(){
 const descriptor=sourceWGRegistry().find(row=>row.identifier==='WebOnt-description-logic-909');assert(descriptor);
 assert(descriptor.types.includes('InconsistencyTest'));assert.equal(descriptor.status,'Extracredit');
 const input=selectWGDocument(descriptor,'Premise');assert(input?.format==='RDFXML');
 const sha256=createHash('sha256').update(input.source).digest('hex');assert.equal(sha256,'120bc67c262ef245381a640b9ee2fd9c84695f8f293e17db73dca8a82a6e5c70');
 const document=mapRDFToOWL(readRDFXML(input.source,{parsingMode:'owlapi'}),{parsingMode:'owlapi'});
 const axioms=document.getAxioms().map(axiom=>{assert(axiom.axiomType!==undefined);return axiom;});
 const base='http://www.w3.org/2002/03owlt/description-logic/inconsistent909#';
 const cls=(local:string)=>E.owlClass(base+local),prop=(local:string)=>E.objectProperty(base+local);
 const finite=cls('finite'),n=cls('cardinality-N'),nm=cls('cardinality-N-times-M'),only=cls('only-d'),d=E.namedIndividual(base+'d');
 const eq=(a:E.ClassExpression,b:E.ClassExpression)=>E.equivalentClasses([a,b]);
 const exact=(count:number,local:string)=>E.objectExactCardinality(count,prop(local),E.owlThing());
 // Full nine original class definitions, including the nested anonymous
 // restriction equivalence. No definition is discarded from the model proof.
 const expected=[eq(only,E.objectOneOf([d])),eq(only,E.objectMaxCardinality(1000000000,prop('invF-1-to-K'),E.owlThing())),eq(finite,exact(2,'invP-1-to-N')),eq(finite,exact(5,'invR-N-times-M-to-1')),eq(exact(5,'invR-N-times-M-to-1'),E.objectSomeValuesFrom(prop('f-K-to-1'),only)),eq(n,E.objectSomeValuesFrom(prop('p-N-to-1'),finite)),eq(n,exact(3,'invQ-1-to-M')),eq(nm,E.objectSomeValuesFrom(prop('q-M-to-1'),n)),eq(nm,E.objectSomeValuesFrom(prop('r-N-times-M-to-1'),finite))];
 const key=(expressions:readonly E.ClassExpression[])=>expressions.map(E.structuralKey).sort().join('\0');
 assert.deepEqual(axioms.filter(a=>a.axiomType==='EquivalentClasses').map(a=>key(a.classExpressions)).sort(),expected.map(a=>key(a.classExpressions)).sort());
 const counts=new Map<string,number>();for(const axiom of axioms)counts.set(axiom.axiomType,(counts.get(axiom.axiomType)??0)+1);
 assert.deepEqual(Object.fromEntries(counts),{FunctionalObjectProperty:4,Declaration:12,InverseObjectProperties:4,ObjectPropertyDomain:4,ObjectPropertyRange:4,EquivalentClasses:9,ClassAssertion:1});
 const classes=new Map([[base+'only-d',true],[base+'finite',false],[base+'cardinality-N',false],[base+'cardinality-N-times-M',false]]),model=singletonEmptyRoleModel(classes);
 const results=axioms.map((axiom,index)=>({index,axiomType:axiom.axiomType,satisfied:model.axiom(axiom)}));assert(results.every(row=>row.satisfied));
 assert.equal(model.axiom(E.classAssertion(finite,d)),false,'The countermodel must reject a nonempty finite class');
 return {sourceSha256:sha256,originalSourceExpected:false,originalSourceAssumptionPreserved:true,domain:['u'],dataDomain:'Standard OWL datatype value domain, disjoint from the object domain; no data constraints occur in this document',individuals:{[base+'d']:'u'},classes:Object.fromEntries(classes),userObjectRelations:'all empty',checkedAxioms:results.length,results,conclusion:'All 38 structural axioms mapped from the pinned RDF document in OWLAPI compatibility mode have a singleton direct-semantics model; this contradicts the DIRECT inconsistency expectation.'};
}
