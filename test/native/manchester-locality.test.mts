import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {ManchesterLocalityEvaluator} from '../../lib/modularity/ManchesterLocalityEvaluator.mjs';
import {ManchesterModuleExtractor} from '../../lib/modularity/ManchesterModuleExtractor.mjs';
import {SyntacticLocalityEvaluator} from '../../lib/modularity/SyntacticLocalityEvaluator.mjs';
import {LocalityOntologyManager} from '../../lib/modularity/Locality.mjs';
const A=E.owlClass('urn:legacy:A'),B=E.owlClass('urn:legacy:B'),C=E.owlClass('urn:legacy:C'),p=E.objectProperty('urn:legacy:p'),i=E.namedIndividual('urn:legacy:i'),j=E.namedIndividual('urn:legacy:j');
test('Manchester segmenter preserves declaration and annotation enrichment and the caller manager side effect',()=>{
 const decl={axiomType:S.Declaration,entity:A},label={axiomType:S.AnnotationAssertion,property:E.RDFS_NS+'label',subject:A.iri,value:E.literal('a')},unrelated={axiomType:S.AnnotationAssertion,property:E.RDFS_NS+'label',subject:C.iri,value:E.literal('c')};
 const logical=E.subclassOf(A,B),assertion=E.classAssertion(A,i),different=E.differentIndividuals([i,j]),base=[decl,label,unrelated,logical,assertion,different];
 const manager=new LocalityOntologyManager(),extractor=new ManchesterModuleExtractor(manager,base,'BOTTOM');
 assert.equal(manager.getOntologies().size,1);assert.deepEqual(extractor.extract([A]),new Set([logical,assertion,decl,label,different]));
 const plain=new ManchesterModuleExtractor(new LocalityOntologyManager(),base,'BOTTOM',{skipModuleAnnotations:true});assert.deepEqual(plain.extract([A]),new Set([logical,assertion]));
 const noAssertions=new ManchesterModuleExtractor(new LocalityOntologyManager(),base,'BOTTOM',{excludeAssertions:true});assert.deepEqual(noAssertions.extract([A]),new Set([logical,decl,label]));
 assert.equal(manager.getOntologies().size,1);
});
test('Manchester legacy answers remain distinct from the native reference calculus',()=>{
 const bottom=new ManchesterLocalityEvaluator('BOTTOM_BOTTOM'),top=new ManchesterLocalityEvaluator('TOP_TOP');
 const different=E.differentIndividuals([i,j]),key=E.hasKey(A,[p]);
 assert(bottom.isLocal(different,[i,j]));assert(!SyntacticLocalityEvaluator.BOTTOM.isLocal(different,[i,j]));
 assert(bottom.isLocal(key,[A,p]));assert(!SyntacticLocalityEvaluator.BOTTOM.isLocal(key,[A,p]));
 const maximum=E.subclassOf(E.owlThing(),E.objectMaxCardinality(0,p,E.owlThing()));
 assert(!top.isLocal(maximum,[]));
 const minimum=E.subclassOf(E.owlThing(),E.objectMinCardinality(2,p,E.owlThing()));
 assert(top.isLocal(minimum,[]));assert(!SyntacticLocalityEvaluator.TOP.isLocal(minimum,[]));
});
test('Manchester segmenter alternates STAR passes and permits changing the module type',()=>{
 const first=E.subclassOf(A,B),second=E.subclassOf(B,C),extractor=new ManchesterModuleExtractor(new LocalityOntologyManager(),[first,second],'BOTTOM',{skipModuleAnnotations:true});
 assert.deepEqual(extractor.extract([A]),new Set([first,second]));extractor.setModuleType('TOP');assert.equal(extractor.getModuleType(),'TOP');assert.deepEqual(extractor.extract([A]),new Set());
 extractor.setModuleType('STAR');assert.deepEqual(extractor.extract([A]),new Set());assert.deepEqual(extractor.extract([A,B,C]),new Set([first,second]));
});
