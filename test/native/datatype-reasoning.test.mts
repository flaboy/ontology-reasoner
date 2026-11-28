import test from 'node:test';
import assert from 'node:assert/strict';
import {constantMembership, constantSatisfies, constantDefinitelySatisfies, constantsEqual, parseValue, checkConstraintsSatisfiable, enumerateFiniteSpace, numericSubsumes, datatypesDisjoint} from '../../lib/datatypes/DatatypeReasoning.mjs';
import {Constant, createConstant} from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
const integer=P.XSD+'integer',decimal=P.XSD+'decimal';
const restriction=(min:string,max:string)=>P.internDatatypeRestriction(integer,[{facetIRI:P.XSD+'minInclusive',lexicalValue:min},{facetIRI:P.XSD+'maxInclusive',lexicalValue:max}]);
test('native datatype membership keeps undecidable predicates separate from definite membership',()=>{
  const value=createConstant('2',integer),opaque=P.internInternalDatatype('urn:data:opaque');assert.equal(constantMembership(value,opaque),null);assert.equal(constantSatisfies(value,opaque),true);assert.equal(constantDefinitelySatisfies(value,opaque),false);assert.equal(constantMembership(value,P.internAtomicNegationDataRange(opaque)),null);
});
test('native supported value parsing and equality retain numeric, boolean and temporal lexical conventions',()=>{
  assert.equal(constantsEqual(createConstant('1',integer),createConstant('1.0',decimal)),true);assert.equal(constantsEqual(createConstant('true',P.XSD+'boolean'),createConstant('1',P.XSD+'boolean')),true);assert.equal(parseValue(new Constant('2',integer)),2);assert.equal(parseValue(new Constant('text',P.XSD+'string')),'text');assert.equal(parseValue(new Constant('2000-01-01T00:00:00Z',P.XSD+'dateTime')),946684800000);
});
test('native constraints reject positive/negative identity, known disjoint groups and empty numeric intervals',()=>{
  const range=restriction('1','3');assert.equal(checkConstraintsSatisfiable([{predicate:range,positive:true},{predicate:range,positive:false}]).satisfiable,false);
  assert.equal(datatypesDisjoint(integer,P.XSD+'string'),true);assert.equal(checkConstraintsSatisfiable([{predicate:P.internDatatypeRestriction(integer,[]),positive:true},{predicate:P.internDatatypeRestriction(P.XSD+'string',[]),positive:true}]).satisfiable,false);assert.equal(checkConstraintsSatisfiable([{predicate:restriction('3','1'),positive:true}]).satisfiable,false);
});
test('native finite enumeration intersects restrictions and preserves candidates under opaque negatives',()=>{
  const values=P.internConstantEnumeration([createConstant('1',integer),createConstant('2',integer)]),opaque=P.internInternalDatatype('urn:data:opaque2');
  assert.equal(checkConstraintsSatisfiable([{predicate:values,positive:true},{predicate:restriction('2','2'),positive:true},{predicate:opaque,positive:false}]).satisfiable,true);
  assert.deepEqual(enumerateFiniteSpace([restriction('1','3')])?.map(value=>value.lexicalValue),['1','2','3']);assert.equal(enumerateFiniteSpace([P.internDatatypeRestriction(P.XSD+'string',[])]),null);assert.deepEqual(enumerateFiniteSpace([P.internDatatypeRestriction(P.XSD+'boolean',[])])?.map(value=>value.lexicalValue),['false','true']);
});
test('native numeric family bounds and finite negative exclusions retain existing supported decisions',()=>{
  assert.equal(numericSubsumes(P.XSD+'int',P.XSD+'short'),true);assert.equal(numericSubsumes(P.XSD+'short',P.XSD+'int'),false);
  assert.equal(checkConstraintsSatisfiable([{predicate:restriction('1','2'),positive:true},{predicate:P.internConstantEnumeration([createConstant('1',integer),createConstant('2',integer)]),positive:false}]).satisfiable,false);
});
test('exact decimal equality does not round distinct arbitrary precision values',()=>{
  assert.equal(constantsEqual(createConstant('9007199254740992',integer),createConstant('9007199254740993',integer)),false);
  assert.equal(constantsEqual(createConstant('0.10000000000000000001',decimal),createConstant('0.10000000000000000002',decimal)),false);
  assert.equal(constantsEqual(createConstant('+0009007199254740993',integer),createConstant('9007199254740993.000',decimal)),true);
  assert.equal(constantsEqual(createConstant('-.0',decimal),createConstant('0',integer)),true);
});
test('floating values retain HermiT value-space identity and IEEE rounding',()=>{
  const float=P.XSD+'float',double=P.XSD+'double';
  assert.equal(constantsEqual(createConstant('1',integer),createConstant('1',double)),false);
  assert.equal(constantsEqual(createConstant('1',float),createConstant('1',double)),false);
  assert.equal(constantsEqual(createConstant('16777216',float),createConstant('16777217',float)),true);
  assert.equal(constantsEqual(createConstant('0',double),createConstant('-0',double)),false);
  assert.equal(constantsEqual(createConstant('INF',double),createConstant('+INF',double)),true);
});

test('negation interning preserves the full predicate identity across shared IRI spellings', () => {
 const iri = P.XSD + 'string';
 const opaque = P.internInternalDatatype(iri), named = P.internLiteralDataRange(iri);
 const opaqueNegation = opaque.getNegation(), namedNegation = named.getNegation();
 assert.notEqual(opaqueNegation, namedNegation);
 assert.equal(opaqueNegation.getNegation(), opaque);
 assert.equal(namedNegation.getNegation(), named);
 assert.equal(opaque.getNegation(), opaqueNegation);
 assert.equal(named.getNegation(), namedNegation);
});
test('XML literals compare exclusive canonical fragments rather than lexical spellings',()=>{
  const xml=(lexical:string)=>createConstant(lexical,P.RDF+'XMLLiteral');
  assert.equal(constantsEqual(xml('abc<a/>'),xml('abc<a></a>')),true);
  assert.equal(parseValue(xml('<a z="2" b="1"/>')),'<a b="1" z="2"></a>');
  assert.equal(constantsEqual(xml('<a xmlns:p="urn:unused"/>'),xml('<a/>')),true);
  assert.equal(constantsEqual(xml('<a>&#65;<![CDATA[B]]></a>'),xml('<a>AB</a>')),true);
  assert.equal(constantsEqual(xml('<a><!--one--></a>'),xml('<a><!--two--></a>')),false);
  assert.equal(constantsEqual(xml('abc<a/>d'),xml('abc<a></a>')),false);
  assert.equal(constantsEqual(xml('<p:a xmlns:p="urn:a"/>'),xml('<p:a xmlns:p="urn:b"/>')),false);
  assert.equal(constantsEqual(xml('<a/>'),createConstant('<a/>',P.XSD+'string')),false);
});
