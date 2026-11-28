import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {ToolsLocalityEvaluator} from '../../lib/modularity/ToolsLocalityEvaluator.mjs';
import {ToolsModuleExtractor} from '../../lib/modularity/ToolsModuleExtractor.mjs';
import {SyntacticLocalityEvaluator} from '../../lib/modularity/SyntacticLocalityEvaluator.mjs';
const A=E.owlClass('urn:tools:A'),B=E.owlClass('urn:tools:B'),C=E.owlClass('urn:tools:C'),p=E.objectProperty('urn:tools:p'),d=E.dataProperty('urn:tools:d'),i=E.namedIndividual('urn:tools:i'),j=E.namedIndividual('urn:tools:j');
test('Tools modularizer follows its indexed queue, global axioms and repeated STAR extraction',()=>{
 const a=E.subclassOf(A,B),b=E.subclassOf(B,C),assertion=E.classAssertion(A,i),different=E.differentIndividuals([i,j]),extractor=new ToolsModuleExtractor([a,b,assertion,different]);
 assert.deepEqual(extractor.extract([A],'BOTTOM'),new Set([a,b,assertion,different]));
 // ClassAssertion(A,i) is globally BOTTOM-nonlocal and adds A to the module signature.
 assert.deepEqual(extractor.extract([],'BOTTOM'),new Set([a,b,assertion,different]));
 assert.deepEqual(extractor.extract([A],'STAR'),new Set([assertion,different]));
 assert.deepEqual(extractor.extract([A],'BOTTOM'),new Set([a,b,assertion,different]));
 assert(extractor.wrappers.every(wrapper=>!wrapper.inSearchSpace));
 const tbox=new ToolsModuleExtractor([a,b]);assert.deepEqual(tbox.extract([],'BOTTOM'),new Set());assert.deepEqual(tbox.extract([A],'STAR'),new Set());
});
test('Tools checker retains its source-specific key and data assertion decisions',()=>{
 const tools=new ToolsLocalityEvaluator(),key=E.hasKey(A,[p]),data=E.dataPropertyAssertion(d,i,E.literal('v'));
 assert(tools.isLocal(key,[A,p]));assert(!SyntacticLocalityEvaluator.BOTTOM.isLocal(key,[A,p]));
 assert(!tools.isLocal(data,[],true));assert(SyntacticLocalityEvaluator.TOP.isLocal(data,[]));
 const maximum=E.subclassOf(E.objectMaxCardinality(0,p,E.owlThing()),E.owlNothing());
 assert(tools.isLocal(maximum,[],false));assert(!SyntacticLocalityEvaluator.BOTTOM.isLocal(maximum,[]));
});
test('Tools unhandled data visitors preserve source fields across calls and built-in fast paths',()=>{
 const tools=new ToolsLocalityEvaluator(),unhandled=E.dataIntersectionOf([E.datatype(E.XSD_NS+'integer'),E.datatype(E.XSD_NS+'string')]);
 tools.setSignature([],false);assert.equal(tools.bottom(unhandled),false);assert.equal(tools.bottom(A),true);
 assert.equal(tools.bottom(E.owlThing()),false);assert.equal(tools.bottom(unhandled),true);
 tools.setSignature([],true);assert.equal(tools.top(unhandled),false);assert.equal(tools.top(A),true);
 assert.equal(tools.top(E.owlNothing()),false);assert.equal(tools.top(unhandled),true);
});
test('Tools extraction restricts search space and honours used flags during decomposition passes',()=>{
 const first=E.subclassOf(A,B),second=E.subclassOf(B,C),extractor=new ToolsModuleExtractor([first,second]),wrapper=extractor.wrappers[0];assert(wrapper);
 assert.deepEqual(extractor.extractWrappers([wrapper],[A],'BOTTOM'),[wrapper]);
 wrapper.used=false;extractor.preprocess();assert.deepEqual(extractor.extract([A],'BOTTOM'),new Set());
 wrapper.used=true;extractor.preprocess();assert.deepEqual(extractor.extract([A],'BOTTOM'),new Set([first,second]));
});
test('Tools inverse visitors update the legacy field after a built-in property fast path',()=>{
 const tools=new ToolsLocalityEvaluator(),unhandled=E.dataIntersectionOf([E.datatype(E.XSD_NS+'integer'),E.datatype(E.XSD_NS+'string')]);tools.setSignature([],false);
 tools.bottom(A);assert(tools.bottom(unhandled));assert.equal(tools.bottom(new E.OWLObjectInverseOf(E.topObjectProperty())),false);assert.equal(tools.bottom(unhandled),false);
});
