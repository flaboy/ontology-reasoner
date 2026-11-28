import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {AtomicDecomposition} from '../../lib/modularity/AtomicDecomposition.mjs';
import type {AtomicModuleExtractorFactory} from '../../lib/modularity/AtomicDecomposition.mjs';
import {SyntacticLocalityModuleExtractor} from '../../lib/modularity/LocalityModuleExtractor.mjs';
import type {LocalityKind} from '../../lib/modularity/Locality.mjs';
import type {InputAxiom} from '../../lib/structural/normalization-model.mjs';

const [A,B,C,D,G,H]=['A','B','C','D','E','F'].map(name=>E.owlClass('urn:modularity-comparison#'+name));
if(A===undefined||B===undefined||C===undefined||D===undefined||G===undefined||H===undefined)throw new Error('Missing fixture classes');
const sub=E.subclassOf;
type Labels=Readonly<Record<string,InputAxiom>>;
interface Expected {name:string;base:Labels;kind:LocalityKind;atoms:string;dependencies:string;tautologies:string}
const chain:Labels={a1:sub(A,B),a2:sub(B,C),a3:sub(C,D),a4:sub(G,H)},cycle:Labels={b1:sub(A,B),b2:sub(B,A),b3:sub(C,A)},taut:Labels={t1:sub(A,E.owlThing()),t2:sub(E.owlNothing(),B),t3:sub(A,B)},global:Labels={g1:sub(E.owlThing(),A),g2:sub(B,C)};
const cases:Expected[]=[
 {name:'chain',base:chain,kind:'BOTTOM',atoms:'a1|a2|a3|a4',dependencies:'a1>a2,a3|a2>a3',tautologies:''},
 {name:'chain',base:chain,kind:'TOP',atoms:'a1|a2|a3|a4',dependencies:'a3>a1,a2|a2>a1',tautologies:''},
 {name:'chain',base:chain,kind:'STAR',atoms:'a1|a2|a3|a4',dependencies:'',tautologies:''},
 {name:'cycle',base:cycle,kind:'BOTTOM',atoms:'b1,b2|b3',dependencies:'b3>b1',tautologies:''},
 {name:'cycle',base:cycle,kind:'TOP',atoms:'b1,b2,b3',dependencies:'',tautologies:''},
 {name:'cycle',base:cycle,kind:'STAR',atoms:'b1,b2|b3',dependencies:'b3>b1',tautologies:''},
 ...(['BOTTOM','TOP','STAR'] as const).map(kind=>({name:'tautologies',base:taut,kind,atoms:'t3',dependencies:'',tautologies:'t1,t2'})),
 {name:'global',base:global,kind:'BOTTOM',atoms:'g1|g2',dependencies:'g2>g1',tautologies:''},
 {name:'global',base:global,kind:'TOP',atoms:'g1|g2',dependencies:'',tautologies:''},
 {name:'global',base:global,kind:'STAR',atoms:'g1|g2',dependencies:'',tautologies:''},
];
function select(base:Labels,labels:string):Set<InputAxiom>{return new Set(labels===''?[]:labels.split(',').map(label=>{const axiom=base[label];if(axiom===undefined)throw new Error('Unknown fixture label '+label);return axiom;}));}
for(const c of cases)test('Atomic decomposition source hand-computed reference: '+c.name+'/'+c.kind,()=>{
 const ad=new AtomicDecomposition(Object.values(c.base),base=>new SyntacticLocalityModuleExtractor(c.kind,base,true));
 const atoms=new Set([...ad.atoms()].filter(atom=>![...atom.axioms()].every(axiom=>ad.tautologies().has(axiom))));
 const expectedAtoms=new Set(c.atoms.split('|').map(group=>select(c.base,group)));
 assert.deepEqual(new Set([...atoms].map(atom=>atom.axioms())),expectedAtoms);
 assert.deepEqual(ad.tautologies(),select(c.base,c.tautologies));
 const dependencies=new Map<string,Set<InputAxiom>>();
 for(const entry of c.dependencies===''?[]:c.dependencies.split('|')){const [label,targets]=entry.split('>');if(label===undefined||targets===undefined)throw new Error('Malformed fixture dependency');dependencies.set(label,select(c.base,targets));}
 for(const atom of atoms){
  const firstLabel=Object.keys(c.base).find(label=>atom.containsAxiom(c.base[label]!));assert(firstLabel!==undefined);
  const targetAxioms=dependencies.get(firstLabel)??new Set<InputAxiom>();
  const expected=new Set([...targetAxioms].map(axiom=>ad.atomOf(axiom)));
  assert.deepEqual(atom.dependencies(),expected);
  assert(!atom.dependsOn(atom));assert(!atom.isDependencyOf(atom));
  for(const dependency of atom.dependencies())assert(dependency.isDependencyOf(atom));
 }
});
test('Atomic decomposition exposes transitive and reduced dependency directions without mutable result leakage',()=>{
 const ad=new AtomicDecomposition(Object.values(chain),base=>new SyntacticLocalityModuleExtractor('BOTTOM',base,true));
 const a1=chain.a1,a2=chain.a2,a3=chain.a3;assert(a1&&a2&&a3);
 const first=ad.atomOf(a1),second=ad.atomOf(a2),third=ad.atomOf(a3);
 assert.deepEqual(first.dependencies(),new Set([second,third]));assert.deepEqual(first.directDependencies(),new Set([second]));
 assert.deepEqual(third.dependents(),new Set([first,second]));assert.deepEqual(third.directDependents(),new Set([second]));
 assert(first.directlyDependsOn(second));assert(!first.directlyDependsOn(third));assert(third.isDirectDependencyOf(second));assert(!third.isDirectDependencyOf(first));
 first.axioms().clear();first.dependencies().clear();third.dependents().clear();ad.axioms().clear();ad.atoms().clear();ad.moduleToSignatureOf(a1).clear();
 assert(first.containsAxiom(a1));assert.equal(first.getAxiomCount(),1);assert.equal(first.dependencies().size,2);assert.equal(third.dependents().size,2);assert.equal(ad.axioms().size,4);assert.equal(ad.moduleToSignatureOf(a1).size,3);
 assert.equal(ad.atomOf(sub(A!,B!)),first);assert.throws(()=>ad.atomOf(sub(D!,G!)),RangeError);assert.throws(()=>ad.moduleToSignatureOf(sub(D!,G!)),RangeError);
});
test('Atomic decomposition owns extractor cleanup on success, failure and empty input',()=>{
 let closed=0;
 const factory:AtomicModuleExtractorFactory=base=>{const extractor=new SyntacticLocalityModuleExtractor('BOTTOM',base,true);return {seedSignature:axiom=>extractor.seedSignature(axiom),extract:(signature,filter)=>extractor.extract(signature,filter),close:()=>{closed++;}};};
 new AtomicDecomposition(Object.values(chain),factory);assert.equal(closed,1);
 assert.equal(new AtomicDecomposition([],factory).atoms().size,0);assert.equal(closed,2);
 const failure=new Error('extraction failure'),cleanupFailure=new Error('cleanup failure');
 const failed:AtomicModuleExtractorFactory=()=>({seedSignature:()=>[],extract:()=>{throw failure;},close:()=>{closed++;}});
 assert.throws(()=>new AtomicDecomposition(Object.values(chain),failed),error=>error===failure);assert.equal(closed,3);
 const bothFailed:AtomicModuleExtractorFactory=()=>({seedSignature:()=>[],extract:()=>{throw failure;},close:()=>{throw cleanupFailure;}});
 assert.throws(()=>new AtomicDecomposition(Object.values(chain),bothFailed),error=>error instanceof AggregateError&&error.cause===failure&&error.errors[0]===failure&&error.errors[1]===cleanupFailure);
});
test('Atomic decomposition shares an isolated tautology atom even when global axioms occur in its seed module',()=>{
 const local=sub(A!,E.owlThing()),always=sub(E.owlThing(),B!);
 const ad=new AtomicDecomposition([local,always],base=>new SyntacticLocalityModuleExtractor('BOTTOM',base,true));
 assert.deepEqual(ad.tautologies(),new Set([local]));assert.deepEqual(ad.moduleToSignatureOf(local),new Set([always]));
 const atom=ad.atomOf(local);assert.equal(atom.dependencies().size,0);assert.equal(atom.dependents().size,0);assert.equal(ad.atoms().size,2);
});
