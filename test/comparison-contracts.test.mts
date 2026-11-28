import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../lib/owl/OWLExpressions.mjs';
import {SourceLocalityCases} from './hermit-source/support/comparison-locality-cases.ts';
import {ComparisonCaseBuilder} from './hermit-source/support/comparison-case-builder.ts';
import {comparisonLocalityPlan} from './hermit-source/support/comparison-locality.ts';
import {comparisonDisposition,validComparisonEntry,applyComparisonPolicy,SourceComparisonAbort,SourceComparisonFailure,validComparisonTrace} from './hermit-source/support/comparison-protocol.ts';
import type {SourceComparisonMetadata,SourceComparisonEntry} from './hermit-source/support/comparison-protocol.ts';
const meta:SourceComparisonMetadata={suite:'locality-shared',implementation:'modularity-syntactic',caseId:'case',category:'soundness',reference:true,semantic:false,policy:'reference-except-beyond-incomplete',expected:false};
const entry=(change:Partial<SourceComparisonEntry>={}):SourceComparisonEntry=>({...meta,asserted:true,strict:false,outcome:'PASS',detail:'',actual:false,...change});
test('Comparison protocol binds source identity, expectation, policy and actual outcome',()=>{
 assert(validComparisonEntry(entry(),meta,false));assert(!validComparisonEntry(entry({suite:'different'}),meta,false));assert(!validComparisonEntry(entry({caseId:'other'}),meta,false));assert(!validComparisonEntry(entry({strict:true}),meta,false));
 assert(!validComparisonEntry(entry({actual:true}),meta,false));assert(!validComparisonEntry(entry({expected:true}),meta,false));assert(!validComparisonEntry(entry({asserted:false}),meta,false));assert(!validComparisonEntry(entry({outcome:'BROKEN'}),meta,false));
 const unsound=entry({actual:true,outcome:'UNSOUND'});assert(validComparisonEntry(unsound,meta,false));assert.equal(comparisonDisposition(unsound),'assertion-failure');assert.throws(()=>applyComparisonPolicy(unsound),SourceComparisonFailure);
});
test('Comparison deviations and unsupported answers remain separate from semantic pass, including strict mode',()=>{
 const legacyMeta={...meta,implementation:'clarkparsia-syntactic',reference:false},legacy=entry({...legacyMeta,asserted:false,outcome:'UNSOUND',actual:true});assert(validComparisonEntry(legacy,legacyMeta,false));assert.equal(comparisonDisposition(legacy),'comparison-deviation');assert.throws(()=>applyComparisonPolicy(legacy),SourceComparisonAbort);
 const unsupported:SourceComparisonEntry={...meta,asserted:true,strict:false,outcome:'UNSUPPORTED',detail:'explicit unsupported'};assert(validComparisonEntry(unsupported,meta,false));assert.equal(comparisonDisposition(unsupported),'comparison-unsupported');
 assert(!validComparisonEntry({...unsupported,actual:false},meta,false));assert.equal(comparisonDisposition({...unsupported,strict:true}),'assertion-failure');assert.equal(comparisonDisposition({...legacy,strict:true}),'assertion-failure');
});
test('Beyond-calculus incompleteness follows the original reference assertion exemption',()=>{
 const beyondMeta={...meta,suite:'beyond-calculus',category:'beyond-calculus',expected:true},beyond=entry({...beyondMeta,actual:false,asserted:false,outcome:'INCOMPLETE'});
 assert(validComparisonEntry(beyond,beyondMeta,false));assert.equal(comparisonDisposition(beyond),'comparison-deviation');
 const semanticMeta={...beyondMeta,semantic:true};assert.equal(validComparisonEntry(beyond,semanticMeta,false),false);assert(validComparisonEntry({...beyond,asserted:true},semanticMeta,false));
});
test('Generated locality tables preserve both modes, deduplication, conflicts and implementation support',()=>{
 const shared=SourceLocalityCases.shared(),beyond=SourceLocalityCases.beyondCalculus(),sharedPlan=comparisonLocalityPlan('shared'),beyondPlan=comparisonLocalityPlan('beyond');
 assert.equal(shared.length,396);assert.equal(beyond.length,41);assert.equal(shared.filter(c=>c.mode==='BOTTOM').length,240);assert.equal(shared.filter(c=>c.mode==='TOP').length,156);
 assert.equal(sharedPlan.length,2220);assert.equal(beyondPlan.length,227);assert(sharedPlan.filter(row=>row.sourceComparison.implementation==='clarkparsia-semantic').every(row=>row.kind==='BOTTOM'));
 const builder=new ComparisonCaseBuilder(),a=E.owlClass('urn:dedup:A'),b=E.owlClass('urn:dedup:B');builder.add('first','BOTTOM',true,E.subclassOf(a,b),a);builder.source='second';builder.add('other','BOTTOM',true,E.subclassOf(a,b),a,a);assert.equal(builder.cases.length,1);assert.equal(builder.cases[0]?.category,'first');assert.throws(()=>builder.add('wrong','BOTTOM',false,E.subclassOf(a,b),a),/Conflicting/);
});

test('Semantic oracle coverage cannot be hidden or counted as a decided proof',()=>{
 const m:SourceComparisonMetadata={...meta,expected:true,check:'depleting',localityKind:'BOTTOM',policy:'reference'};
 const e:SourceComparisonEntry={...m,asserted:true,strict:false,outcome:'PASS',detail:'',actual:true,evidence:{kind:'depleting',oracle:{violations:0,undecided:7}}};
 assert(validComparisonEntry(e,m,false));
 assert.equal(validComparisonEntry({...e,evidence:{kind:'depleting',oracle:{violations:1,undecided:7}}},m,false),false);
 assert(validComparisonEntry({...e,outcome:'UNSOUND',actual:false,evidence:{kind:'depleting',oracle:{violations:1,undecided:7}}},m,false));
 assert.equal(validComparisonEntry({...e,evidence:{kind:'depleting',oracle:{violations:0,undecided:-1}}},m,false),false);
});
test('Beyond AD preserves the caught legacy abort followed by a second ERROR report',()=>{
 const m:SourceComparisonMetadata={...meta,expected:true,reference:false,policy:'reference',check:'tautologies',trace:'nested-abort'};
 const first:SourceComparisonEntry={...m,asserted:false,strict:false,outcome:'UNSOUND',detail:'t2',actual:false,evidence:{kind:'tautologies',sound:false}};
 const last:SourceComparisonEntry={...m,asserted:false,strict:false,outcome:'ERROR',detail:'caught abort',evidence:{kind:'exception',unsupported:false,name:'TestAbortedException'}};
 assert(validComparisonTrace([first,last],m,false));
 assert.equal(validComparisonTrace([last,first],m,false),false);
 assert.equal(validComparisonTrace([first,{...last,evidence:{kind:'exception',unsupported:false,name:'RangeError'}}],m,false),false);
 assert.equal(validComparisonTrace([first,last],{...meta,expected:true,reference:false,policy:'reference',check:'tautologies'},false),false);
});
