import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../lib/owl/OWLExpressions.mjs';
import {Semantic,semanticName,semanticCode,BuiltinIri,builtinIri,builtinIriCode} from '../lib/owl/SemanticVocabulary.mjs';

test('OWL model uses fixed numeric semantic discriminants', () => {
  assert.equal(E.EntityType.CLASS, 1);
  assert.equal(E.ClassExpressionType.OWL_CLASS, 16);
  assert.equal(E.AxiomType.SUBCLASS_OF, 65);
  const a=E.owlClass('urn:semantic-test:A'), b=E.owlClass('urn:semantic-test:B');
  assert.equal(a.type, 16);
  assert.equal(E.subclassOf(a,b).axiomType,65);
  assert.equal(E.owlClass('urn:semantic-test:A'),a);
});

test('semantic and builtin IRI tables round trip without ambiguous identifiers',()=>{
 const codes=new Set<number>();
 for(const [name,code] of Object.entries(Semantic)){
  assert(!codes.has(code));codes.add(code);
  assert.equal(semanticName(code),name);assert.equal(semanticCode(name),code);
 }
 for(const id of Object.values(BuiltinIri))assert.equal(builtinIriCode(builtinIri(id)),id);
 assert.equal(semanticCode('CustomReasoningOperator'),undefined);
 assert.throws(()=>semanticName(65535));
 assert.equal(builtinIri(BuiltinIri.XSD_MIN_INCLUSIVE),'http://www.w3.org/2001/XMLSchema#minInclusive');
});
