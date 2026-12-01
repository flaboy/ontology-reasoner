import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {SWRLVariable} from '../../lib/owl/SWRLModel.mjs';
import {SyntacticLocalityModuleExtractor} from '../../lib/modularity/LocalityModuleExtractor.mjs';
const a=E.owlClass('urn:key:A'),b=E.owlClass('urn:key:B'),c=E.owlClass('urn:key:C'),r=E.objectProperty('urn:key:r'),s=E.objectProperty('urn:key:s'),p=E.dataProperty('urn:key:p'),i=E.namedIndividual('urn:key:i');
test('Axiom identity separates fields even when model toString outputs coincide',()=>{
 const left=E.subclassOf(a,b),right=E.subclassOf(a,c);assert.equal(left.toString(),right.toString());assert.notEqual(E.structuralKey(left),E.structuralKey(right));assert.notEqual(E.structuralKey({axiomType:S.SubClassOf,subClass:a,superClass:b}),E.structuralKey({axiomType:S.SubClassOf,subClass:a,superClass:c}));
});
test('Module axiom bases retain distinct axioms and membership checks their structure',()=>{
 const ab=E.subclassOf(a,b),bc=E.subclassOf(b,c),ac=E.subclassOf(a,c),extractor=new SyntacticLocalityModuleExtractor('BOTTOM',[ab,bc]);assert.equal(extractor.axiomBase().size,2);assert(extractor.containsAxiom(E.subclassOf(a,b)));assert(!extractor.containsAxiom(ac));assert.deepEqual(extractor.extract([a]),new Set([ab,bc]));
});
test('Set-valued axiom fields are order independent, while property chains retain position',()=>{
 assert.equal(E.structuralKey(E.equivalentClasses([a,b])),E.structuralKey(E.equivalentClasses([b,a])));assert.equal(E.structuralKey(E.differentIndividuals([i,E.namedIndividual('urn:key:j')])),E.structuralKey(E.differentIndividuals([E.namedIndividual('urn:key:j'),i])));
 assert.notEqual(E.structuralKey({axiomType:S.SubObjectPropertyChainOf,propertyChain:[r,s],superProperty:r}),E.structuralKey({axiomType:S.SubObjectPropertyChainOf,propertyChain:[s,r],superProperty:r}));
});
test('Inverse property aliases and native assertion fields have one canonical identity',()=>{
 assert.equal(E.structuralKey({axiomType:S.InverseObjectProperties,firstProperty:r,secondProperty:s}),E.structuralKey({axiomType:S.InverseObjectProperties,property1:s,property2:r}));const value=E.literal('1',E.XSD_NS+'integer');assert.equal(E.structuralKey(E.dataPropertyAssertion(p,i,value)),E.structuralKey({axiomType:S.DataPropertyAssertion,property:p,subject:i,literal:value}));
});
test('Annotation property identity includes its full IRI and annotation sets affect axiom identity',()=>{
 const first=new E.OWLEntity('urn:first#note',S.AnnotationProperty),second=new E.OWLEntity('urn:second#note',S.AnnotationProperty);assert.notEqual(E.structuralKey({axiomType:S.Declaration,entity:first}),E.structuralKey({axiomType:S.Declaration,entity:second}));
 const plain={axiomType:S.SubClassOf,subClass:a,superClass:b},annotated={...plain,annotations:[{property:'urn:key:note',value:E.literal('a')}]};assert.notEqual(E.structuralKey(plain),E.structuralKey(annotated));assert.equal(E.structuralKey(annotated),E.structuralKey({...plain,annotations:[{property:{_iri:'urn:key:note'},value:E.literal('a'),annotations:[]}]}));
});
test('Literal identities retain datatype and lexical distinctions inside assertions',()=>{
 const make=(value:E.OWLLiteral)=>E.structuralKey(E.dataPropertyAssertion(p,i,value));assert.notEqual(make(E.literal('01',E.XSD_NS+'integer')),make(E.literal('1',E.XSD_NS+'integer')));assert.notEqual(make(E.literal('1',E.XSD_NS+'integer')),make(E.literal('1',E.XSD_NS+'string')));assert.equal(make(E.literal('hello',null,'EN')),make(E.literal('hello',null,'en')));
});
test('Rule identity preserves atom contents, set ordering and variable names',()=>{
 const x=new SWRLVariable('x'),y=new SWRLVariable('y'),ax={type:'ClassAtom',classExpression:a,arg:x},bx={type:'ClassAtom',classExpression:b,arg:x},by={type:'ClassAtom',classExpression:b,arg:y};assert.equal(E.structuralKey({body:[ax,bx],head:[by]}),E.structuralKey({type:'SWRLRule',body:[bx,ax],head:[by]}));assert.notEqual(E.structuralKey({body:[ax],head:[bx]}),E.structuralKey({body:[ax],head:[by]}));
});
test('Cyclic axiom metadata is rejected instead of reducing it to an object string',()=>{
 const annotation:{property:string;value:string;annotations:unknown[]}={property:'urn:key:note',value:'urn:key:value',annotations:[]};annotation.annotations.push(annotation);assert.throws(()=>E.structuralKey({axiomType:S.SubClassOf,subClass:a,superClass:b,annotations:[annotation]}),/Cyclic axiom structure/);
});
