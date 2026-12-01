import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {readManchesterPropertyFrames} from '../../lib/owl/ManchesterFrames.mjs';
import {readOWLXMLDeclarations} from '../../lib/owl/OWLXML.mjs';
const xml=(body:string)=>'<Ontology xmlns="'+E.OWL_NS+'" xml:base="urn:xml:ontology" ontologyIRI="urn:xml:ontology">'+body+'</Ontology>';
test('Manchester inverse subproperty frames retain both superproperties and transitivity',()=>{
 const document=readManchesterPropertyFrames('Prefix: : <http://example.org/>\nOntology: <http://asdf>\nObjectProperty: hasBigPart\n SubPropertyOf: hasPart, inverse (partOf)\nObjectProperty: hasPart\n InverseOf: partOf\nObjectProperty: partOf\n Characteristics: Transitive\n InverseOf: hasPart');
 const axioms=document.getAxioms(),r=E.objectProperty('http://example.org/hasBigPart'),s=E.objectProperty('http://example.org/hasPart'),t=E.objectProperty('http://example.org/partOf'),keys=new Set(axioms.map(E.structuralKey));
 assert.equal(axioms.length,7);assert.equal(document.getOntologyID(),'http://asdf');
 for(const axiom of [{axiomType:S.SubObjectPropertyOf,subProperty:r,superProperty:s},{axiomType:S.SubObjectPropertyOf,subProperty:r,superProperty:E.objectInverseOf(t)},{axiomType:S.TransitiveObjectProperty,property:t}])assert(keys.has(E.structuralKey(axiom)));
});
test('Manchester parsing rejects unknown frames, undeclared prefixes and fields outside a property frame',()=>{
 assert.throws(()=>readManchesterPropertyFrames('Class: A'),SyntaxError);
 assert.throws(()=>readManchesterPropertyFrames('ObjectProperty: missing:r'),SyntaxError);
 assert.throws(()=>readManchesterPropertyFrames('Prefix: : <urn:base:>\nSubPropertyOf: r'),SyntaxError);
 assert.throws(()=>readManchesterPropertyFrames('Prefix: : <urn:base:>\nObjectProperty: r\nDomain: A'),SyntaxError);
});
test('OWL/XML declarations resolve document fragments and abbreviated IRIs without inventing subclass axioms',()=>{
 const document=readOWLXMLDeclarations(xml('<Prefix name="other" IRI="urn:other#"/><Declaration><Class IRI="#A"/></Declaration><Declaration><Class abbreviatedIRI="other:B"/></Declaration>'));
 assert.deepEqual(document.getAxioms().map(axiom=>{assert(axiom.axiomType===S.Declaration);return axiom.entity.iri;}),['urn:xml:ontology#A','urn:other#B']);assert.equal(document.getOntologyID().ontologyIRI,'urn:xml:ontology');assert.deepEqual(document.getImports(),[]);
});
test('OWL/XML compatibility parser rejects unknown axioms and ambiguous entity IRIs',()=>{
 assert.throws(()=>readOWLXMLDeclarations(xml('<UnknownAxiom><Class IRI="urn:A"/><Class IRI="urn:B"/></UnknownAxiom>')),/Unsupported/);
 assert.throws(()=>readOWLXMLDeclarations(xml('<Declaration><Class IRI="urn:A" abbreviatedIRI="owl:Thing"/></Declaration>')),/Exactly one/);
 assert.throws(()=>readOWLXMLDeclarations(xml('<Declaration><Class abbreviatedIRI="missing:A"/></Declaration>')),/Unknown/);
});
test('Annotated axiom copies retain fields and merge annotations without mutating their source',()=>{
 const a=E.owlClass('urn:annotation:A'),i=E.namedIndividual('urn:annotation:i'),original=E.classAssertion(a,i),first={property:'urn:annotation:note',value:E.literal('first')},second={property:'urn:annotation:note',value:E.literal('second')};
 const annotated=original.getAnnotatedAxiom([first]),merged=annotated.getAnnotatedAxiom([first,second]);assert.equal(original.annotations.length,0);assert.equal(annotated.annotations.length,1);assert.equal(merged.annotations.length,2);assert.equal(merged.classExpression,a);assert.equal(merged.individual,i);assert.notEqual(E.structuralKey(original),E.structuralKey(annotated));
});
