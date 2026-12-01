import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {constantsEqual,constantMembership,checkConstraintsSatisfiable,enumerateFiniteSpace} from '../../lib/datatypes/DatatypeReasoning.mjs';
import {createConstant} from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
import {createReasoner,E} from '../../lib/index.mjs';
const kind=(name:'float'|'double')=>P.XSD+name;
const range=(name:'float'|'double',lower:string,upper:string,exclusive=false)=>P.internDatatypeRestriction(kind(name),[
 {facetIRI:P.XSD+(exclusive?'minExclusive':'minInclusive'),lexicalValue:lower,datatypeIRI:kind(name)},
 {facetIRI:P.XSD+(exclusive?'maxExclusive':'maxInclusive'),lexicalValue:upper,datatypeIRI:kind(name)}]);
const pos=(predicate:P.PositiveDataRange)=>({predicate,positive:true});const neg=(predicate:P.PositiveDataRange)=>({predicate,positive:false});
test('inclusive floating zero bounds contain exactly two signed-zero values',()=>{
 for(const name of ['float','double'] as const){const space=enumerateFiniteSpace([range(name,'+0','+0')]);assert(space);assert.equal(space.length,2);assert(space.some(c=>Object.is(Number(c.lexicalValue),-0)));assert(space.some(c=>Object.is(Number(c.lexicalValue),0)));}
});
test('ordered IEEE intervals count adjacent representable values instead of real-number density',()=>{
 assert.equal(enumerateFiniteSpace([range('float','1.0','1.0000005')])?.length,5);
 assert.equal(enumerateFiniteSpace([range('double','1.0','1.0000000000000009')])?.length,5);
 assert.equal(checkConstraintsSatisfiable([pos(range('float','0','1.401298464324817e-45',true))]).satisfiable,false);
 assert.equal(checkConstraintsSatisfiable([pos(range('double','0','4.9406564584124654e-324',true))]).satisfiable,false);
});
test('negative ordered ranges retain NaN and complete exclusion exhausts the space',()=>{
 for(const name of ['float','double'] as const){const all=P.internLiteralDataRange(kind(name)),ordered=range(name,'-INF','INF'),nan=P.internConstantEnumeration([createConstant('NaN',kind(name))]);
 assert.equal(checkConstraintsSatisfiable([pos(all),neg(ordered)]).satisfiable,true);
 assert.equal(checkConstraintsSatisfiable([pos(all),neg(ordered),neg(nan)]).satisfiable,false);
 assert.equal(constantMembership(createConstant('NaN',kind(name)),ordered),false);
 }
});
test('decimal-to-float conversion rounds once, including values beyond the double midpoint precision',()=>{
 const above='1.00000005960464477539062500000000000000000000000000000001';
 assert.equal(constantsEqual(createConstant(above,kind('float')),createConstant('1',kind('float'))),false);
 assert.equal(constantsEqual(createConstant(above,kind('float')),createConstant('1.00000011920928955078125',kind('float'))),true);
});
test('floating literal and facet loading validates lexical form and bound value-space type',()=>{
 const p=E.dataProperty('urn:float:p'),i=E.namedIndividual('urn:float:i');
 for(const name of ['float','double'] as const){
  assert.equal(constantsEqual(createConstant('Infinity',kind(name)),createConstant('INF',kind(name))),true);
  assert.equal(constantsEqual(createConstant('-Infinity',kind(name)),createConstant('-INF',kind(name))),true);
  assert.equal(createReasoner([E.dataPropertyAssertion(p,i,E.literal('Infinity',kind(name)))]).isConsistent(),true);
 }
 for(const lexical of ['not-a-number','0x1p0','1.2.3'])assert.throws(()=>createReasoner([E.dataPropertyAssertion(p,i,E.literal(lexical,kind('float')))]));
 assert.throws(()=>createReasoner([{axiomType:S.DataPropertyRange,property:p,range:E.datatypeRestriction(E.datatype(kind('float')),[{facet:P.XSD+'minInclusive',value:E.literal('1',kind('double'))}])}]));
});
