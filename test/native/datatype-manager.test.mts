import test from 'node:test';
import assert from 'node:assert/strict';
import {DatatypeManager} from '../../lib/tableau/DatatypeManager.mjs';
import {ExtensionManager} from '../../lib/tableau/ExtensionManager.mjs';
import type {ExtensionManagerOwner} from '../../lib/tableau/ExtensionManager.mjs';
import {Node, NODE_TYPE} from '../../lib/tableau/Node.mjs';
import {getDependencySet} from '../../lib/tableau/DependencySet.mjs';
import {createConstant} from '../../lib/model/Term.mjs';
import * as P from '../../lib/model/DLPredicate.mjs';
function fixture(){let em:ExtensionManager,id=1;const owner:ExtensionManagerOwner={needsThingExtension:false,needsRDFSLiteralExtension:false,getCurrentBranchingPoint:()=>({level:0}),mergingManager:{mergeNodes:()=>false},nominalIntroduction:null,tupleAdded:(table,tuple,dep,core)=>em.detectClash(table,tuple,dep,core)};em=new ExtensionManager(owner);return{em,manager:new DatatypeManager({extensionManager:em}),node:()=>new Node(id++,NODE_TYPE.CONCRETE_NODE)};}
const values=P.internConstantEnumeration([createConstant('0',P.XSD+'integer'),createConstant('1',P.XSD+'integer')]);
test('datatype delta checks skip object-only windows while explicit full checks remain available',()=>{
 const {em,node}=fixture(),data=node(),object=new Node(99,NODE_TYPE.NAMED_NODE);
 class CountedManager extends DatatypeManager {collections=0;override _collectConstraints(value:Node){this.collections++;return super._collectConstraints(value);}}
 const manager=new CountedManager({extensionManager:em});em.addDataRangeAssertion(values,data,getDependencySet([1]));em.propagateDeltaNew();
 assert.equal(manager.checkDatatypeConstraints({deltaOnly:true}),false);assert.equal(manager.collections,1);
 em.propagateDeltaNew();em.addConceptAssertion(P.internAtomicConcept('urn:data:object-only'),object,getDependencySet([2]));em.propagateDeltaNew();
 assert.equal(manager.checkDatatypeConstraints({deltaOnly:true}),false);assert.equal(manager.collections,1);
 assert.equal(manager.checkDatatypeConstraints(),false);assert.equal(manager.collections,2);
});
test('datatype delta checks include newly derived inequalities before the next window rotation',()=>{
 const {em,manager,node}=fixture(),a=node(),b=node(),one=P.internConstantEnumeration([createConstant('0',P.XSD+'integer')]);
 em.addDataRangeAssertion(one,a,getDependencySet([1]));em.addDataRangeAssertion(one,b,getDependencySet([2]));em.propagateDeltaNew();
 assert.equal(manager.checkDatatypeConstraints({deltaOnly:true}),false);em.propagateDeltaNew();
 em.addAssertion(P.INEQUALITY,a,b,getDependencySet([3]));assert.equal(manager.checkDatatypeConstraints({deltaOnly:true}),true);assert.deepEqual(em.getClashDependencySet()?.levels,[1,2,3]);
});
test('finite path inequalities permit equal values on nonadjacent vertices',()=>{
  const {em,manager,node}=fixture(),a=node(),b=node(),c=node();for(const n of [a,b,c])em.addDataRangeAssertion(values,n,getDependencySet([1]));em.addAssertion(P.INEQUALITY,a,b,getDependencySet([2]));em.addAssertion(P.INEQUALITY,b,c,getDependencySet([3]));assert.equal(manager.checkDatatypeConstraints(),false);assert.equal(em.containsClash(),false);
});
test('finite odd-cycle and clique inequalities detect genuine value exhaustion with complete dependencies',()=>{
  const {em,manager,node}=fixture(),a=node(),b=node(),c=node();for(const n of [a,b,c])em.addDataRangeAssertion(values,n,getDependencySet([1]));em.addAssertion(P.INEQUALITY,a,b,getDependencySet([2]));em.addAssertion(P.INEQUALITY,b,c,getDependencySet([3]));em.addAssertion(P.INEQUALITY,c,a,getDependencySet([4]));assert.equal(manager.checkDatatypeConstraints(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[1,2,3,4]);
});
test('finite even cycles and disconnected vertices retain independent assignments',()=>{
  const {em,manager,node}=fixture(),nodes=[node(),node(),node(),node()],isolated=node();for(const n of [...nodes,isolated])em.addDataRangeAssertion(values,n,getDependencySet([1]));for(let i=0;i<nodes.length;i++){const left=nodes[i],right=nodes[(i+1)%nodes.length];assert(left&&right);em.addAssertion(P.INEQUALITY,left,right,getDependencySet([2]));}assert.equal(manager.checkDatatypeConstraints(),false);
});
test('distinctness compares numeric values rather than datatype and lexical spelling',()=>{
  const {em,manager,node}=fixture(),a=node(),b=node();em.addDataRangeAssertion(P.internConstantEnumeration([createConstant('1',P.XSD+'integer')]),a,getDependencySet([1]));em.addDataRangeAssertion(P.internConstantEnumeration([createConstant('1.0',P.XSD+'decimal')]),b,getDependencySet([2]));em.addAssertion(P.INEQUALITY,a,b,getDependencySet([3]));assert.equal(manager.checkDatatypeConstraints(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[1,2,3]);
});
test('opaque restriction polarity generates non-core inequalities from the rotated delta window',()=>{
  const {em,manager,node}=fixture(),a=node(),b=node(),range=P.internDatatypeRestriction('urn:datatype:opaque',[]),negative=P.internAtomicNegationDataRange(range);manager.setUnknownDatatypeRestrictions(new Set([range]));em.addDataRangeAssertion(range,a,getDependencySet([1]));em.addDataRangeAssertion(negative,b,getDependencySet([2]));assert.equal(manager.applyUnknownDatatypeRestrictionSemantics(),false);em.propagateDeltaNew();assert.equal(manager.applyUnknownDatatypeRestrictionSemantics(),true);assert.deepEqual(em.getAssertionDependencySet(P.INEQUALITY,a,b)?.levels,[1,2]);assert.equal(em.ternaryTable.isCore([P.INEQUALITY,a,b]),false);
});
test('opaque negatives keep finite candidates and incompatible known ranges clash on one node',()=>{
  const {em,manager,node}=fixture(),a=node(),opaque=P.internInternalDatatype('urn:data:unknown');em.addDataRangeAssertion(values,a,getDependencySet([1]));em.addDataRangeAssertion(P.internAtomicNegationDataRange(opaque),a,getDependencySet([2]));assert.equal(manager.checkDatatypeConstraints(),false);
  em.addDataRangeAssertion(P.internDatatypeRestriction(P.XSD+'string',[]),a,getDependencySet([3]));assert.equal(manager.checkDatatypeConstraints(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[1,2,3]);manager.clear();
});

test('a nonclique odd cycle cannot be assigned two values',()=>{
  const {em,manager,node}=fixture(),nodes=[node(),node(),node(),node(),node()];for(const n of nodes)em.addDataRangeAssertion(values,n,getDependencySet([1]));for(let i=0;i<nodes.length;i++){const left=nodes[i],right=nodes[(i+1)%nodes.length];assert(left&&right);em.addAssertion(P.INEQUALITY,left,right,getDependencySet([2]));}assert.equal(manager.checkDatatypeConstraints(),true);
});
test('boolean value spaces provide only two values to a three-vertex inequality clique',()=>{
  const {em,manager,node}=fixture(),nodes=[node(),node(),node()],range=P.internDatatypeRestriction(P.XSD+'boolean',[]);for(const n of nodes)em.addDataRangeAssertion(range,n,getDependencySet([1]));for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const left=nodes[i],right=nodes[j];assert(left&&right);em.addAssertion(P.INEQUALITY,left,right,getDependencySet([2]));}assert.equal(manager.checkDatatypeConstraints(),true);
});
test('finite assignments keep neighboring arbitrary precision integers distinct',()=>{
  const {em,manager,node}=fixture(),a=node(),b=node();em.addDataRangeAssertion(P.internConstantEnumeration([createConstant('9007199254740992',P.XSD+'integer')]),a,getDependencySet([1]));em.addDataRangeAssertion(P.internConstantEnumeration([createConstant('9007199254740993',P.XSD+'integer')]),b,getDependencySet([2]));em.addAssertion(P.INEQUALITY,a,b,getDependencySet([3]));assert.equal(manager.checkDatatypeConstraints(),false);
});
test('finite identity separates binary codecs and distinct submillisecond temporal values',()=>{
  for(const [leftLex,leftType,rightLex,rightType] of [
    ['4142','hexBinary','4142','base64Binary'],
    ['2000-01-01T00:00:00.0001Z','dateTime','2000-01-01T00:00:00.0002Z','dateTime'],
  ]){
    assert(leftLex&&leftType&&rightLex&&rightType);
    const {em,manager,node}=fixture(),a=node(),b=node();em.addDataRangeAssertion(P.internConstantEnumeration([createConstant(leftLex,P.XSD+leftType)]),a,getDependencySet([1]));em.addDataRangeAssertion(P.internConstantEnumeration([createConstant(rightLex,P.XSD+rightType)]),b,getDependencySet([2]));em.addAssertion(P.INEQUALITY,a,b,getDependencySet([3]));assert.equal(manager.checkDatatypeConstraints(),false);
  }
});
test('finite date candidates merge proven decimal and zero-offset aliases before inequality matching',()=>{
 const {em,manager,node}=fixture(),a=node(),b=node();
 em.addDataRangeAssertion(P.internConstantEnumeration([createConstant('2000-01-01T00:00:00.100Z',P.XSD+'dateTime')]),a,getDependencySet([1]));
 em.addDataRangeAssertion(P.internConstantEnumeration([createConstant('2000-01-01T00:00:00.1+00:00',P.XSD+'dateTimeStamp')]),b,getDependencySet([2]));
 em.addAssertion(P.INEQUALITY,a,b,getDependencySet([3]));
 assert.equal(manager.checkDatatypeConstraints(),true);
 assert.deepEqual(em.getClashDependencySet()?.levels,[1,2,3]);
});

test('negative restrictions filter bounded candidates before inequality assignment',()=>{
 const {em,manager,node}=fixture(),a=node(),b=node();
 const range=P.internDatatypeRestriction(P.XSD+'integer',[
  {facetIRI:P.XSD+'minInclusive',lexicalValue:'0',datatypeIRI:P.XSD+'integer'},
  {facetIRI:P.XSD+'maxInclusive',lexicalValue:'1',datatypeIRI:P.XSD+'integer'}]);
 const forbidden=P.internAtomicNegationDataRange(P.internConstantEnumeration([createConstant('1',P.XSD+'integer')]));
 for(const n of [a,b]){em.addDataRangeAssertion(range,n,getDependencySet([1]));em.addDataRangeAssertion(forbidden,n,getDependencySet([2]));}
 em.addAssertion(P.INEQUALITY,a,b,getDependencySet([3]));
 assert.equal(manager.checkDatatypeConstraints(),true);assert.deepEqual(em.getClashDependencySet()?.levels,[1,2,3]);
});
test('an infinite-domain neighbor cannot hide a finite unsatisfiable inequality subgraph',()=>{
 const {em,manager,node}=fixture(),a=node(),b=node(),c=node(),unbounded=node();
 for(const n of [a,b,c])em.addDataRangeAssertion(values,n,getDependencySet([1]));
 em.addDataRangeAssertion(P.internLiteralDataRange(P.XSD+'integer'),unbounded,getDependencySet([4]));
 for(const [left,right] of [[a,b],[b,c],[c,a],[c,unbounded]] as const)em.addAssertion(P.INEQUALITY,left,right,getDependencySet([2]));
 assert.equal(manager.checkDatatypeConstraints(),true);
});
test('negative interval subtraction exposes finite spaces inside unbounded positive domains',()=>{
 const {em,manager,node}=fixture(),nodes=[node(),node(),node()];
 const lower=P.internAtomicNegationDataRange(P.internDatatypeRestriction(P.XSD+'integer',[{facetIRI:P.XSD+'maxInclusive',lexicalValue:'0',datatypeIRI:P.XSD+'integer'}]));
 const upper=P.internAtomicNegationDataRange(P.internDatatypeRestriction(P.XSD+'integer',[{facetIRI:P.XSD+'minInclusive',lexicalValue:'3',datatypeIRI:P.XSD+'integer'}]));
 for(const n of nodes){em.addDataRangeAssertion(P.internLiteralDataRange(P.XSD+'integer'),n,getDependencySet([1]));em.addDataRangeAssertion(lower,n,getDependencySet([2]));em.addDataRangeAssertion(upper,n,getDependencySet([3]));}
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j];assert(a&&b);em.addAssertion(P.INEQUALITY,a,b,getDependencySet([4]));}
 assert.equal(manager.checkDatatypeConstraints(),true);
});
