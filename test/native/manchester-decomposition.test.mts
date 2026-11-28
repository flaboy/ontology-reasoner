import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {ManchesterAtomicDecomposition} from '../../lib/modularity/ManchesterAtomicDecomposition.mjs';
import {ToolsModuleExtractor,ToolsOntologyAtom} from '../../lib/modularity/ToolsModuleExtractor.mjs';
const A=E.owlClass('urn:ad:A'),B=E.owlClass('urn:ad:B'),C=E.owlClass('urn:ad:C');
test('Manchester decomposition retains atom partition, paired module ideals and reflexive dependency exploration',()=>{
 const first=E.subclassOf(A,B),second=E.subclassOf(B,C),ad=new ManchesterAtomicDecomposition([first,second],'BOTTOM'),a=ad.getAtomForAxiom(first),b=ad.getAtomForAxiom(second);assert(a&&b);
 assert.deepEqual(new Set([...ad.getAtoms()].map(atom=>atom.getAxioms())),new Set([new Set([first]),new Set([second])]));
 assert.deepEqual(ad.getDependencies(a),new Set([a,b]));assert.deepEqual(ad.getDependencies(a,true),new Set([b]));assert.deepEqual(ad.getDependencies(b),new Set([b]));
 assert.deepEqual(ad.getDependents(b),new Set([a,b]));assert(ad.isTopAtom(a));assert(ad.isBottomAtom(b));
 assert.deepEqual(ad.getTopAtoms(),new Set([a]));assert.deepEqual(ad.getBottomAtoms(),new Set([b]));
 assert.deepEqual(ad.getPrincipalIdeal(a),new Set([first,second]));assert.deepEqual(ad.getModule([A,B],'BOTTOM'),new Set([first,second]));
 assert.equal(ad.getPrincipalIdealSignature(a).size,0);assert.equal(ad.getAtomForAxiom(E.subclassOf(C,A)),null);
});
test('Manchester decomposition excludes tautologies, snapshots its term index and handles the empty axiom base',()=>{
 const tautology=E.subclassOf(A,E.owlThing()),needed=E.subclassOf(A,B),ad=new ManchesterAtomicDecomposition([tautology,needed],'BOTTOM');
 assert.deepEqual(ad.getTautologies(),new Set([tautology]));assert.equal(ad.getAtomForAxiom(tautology),null);assert.equal(ad.getAtoms().size,1);
 const index=ad.getTermBasedIndex();assert.equal(index.get(A)?.size,1);index.get(A)?.clear();index.clear();assert.equal(ad.getTermBasedIndex().get(A)?.size,1);
 assert.equal(new ManchesterAtomicDecomposition([]).getAtoms().size,0);
});
test('Tools tautology helper preserves the source signature replacement without checker rebinding',()=>{
 const axiom=E.subclassOf(A,B),extractor=new ToolsModuleExtractor([axiom]);extractor.extract([],'BOTTOM');
 assert(extractor.isTautology(axiom,'BOTTOM'));
 extractor.extract([A,B],'BOTTOM');assert(!extractor.isTautology(axiom,'BOTTOM'));
});
test('Legacy ontology atom retains its source checked-set condition independently of the native dependency graph',()=>{
 const first=new ToolsOntologyAtom(),second=new ToolsOntologyAtom();first.addDependency(second);
 const checked=new Set<ToolsOntologyAtom>();assert.equal(first.getAllDependencies(checked).size,0);assert.equal(checked.size,0);
 first.buildAllDependencies(checked);assert(checked.has(first));assert(first.allDependencies.has(second));assert(first.dependencies.has(second));
});
