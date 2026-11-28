import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import * as P from '../../lib/model/DLPredicate.mjs';
import {Hierarchy, HierarchyNode} from '../../lib/hierarchy/Hierarchy.mjs';
import {HierarchyDumperFSS, atomicConceptComparator, objectRoleComparator, dataRoleComparator} from '../../lib/hierarchy/HierarchyDumperFSS.mjs';
import {HierarchyPrinterFSS, IdentityTransformer, roleComparator} from '../../lib/hierarchy/HierarchyPrinterFSS.mjs';
import {Writer, StringWriter, StreamWriter, FileWriter, openWriter} from '../../lib/cli/Writer.mjs';

function chain<T>(top:T,bottom:T,first:T,alias:T,second:T):Hierarchy<T> {
  const topNode=new HierarchyNode(top), bottomNode=new HierarchyNode(bottom), a=new HierarchyNode(first,new Set([first,alias])), b=new HierarchyNode(second);
  for(const [parent,child] of [[topNode,a],[a,b],[b,bottomNode]] satisfies [HierarchyNode<T>,HierarchyNode<T>][]) { parent.childNodes.add(child);child.parentNodes.add(parent); }
  const hierarchy=new Hierarchy(topNode,bottomNode); for(const node of [a,b])for(const element of node.equivalentElements)hierarchy.nodesByElements.set(element,node);
  return hierarchy;
}
const NS='urn:hier#', a=P.internAtomicConcept(NS+'A'), alias=P.internAtomicConcept(NS+'Alias'), b=P.internAtomicConcept(NS+'B');
function concepts() {return chain(P.THING,P.NOTHING,a,alias,b);}

test('flat concept output retains equivalence ordering, direct edges, full IRIs and blank lines', async () => {
  const [root,legacy] = await Promise.all([import('@flaboy/ontology-reasoner'),import('@flaboy/ontology-reasoner/src/cli/Writer.js')]);
  assert.equal(root.HierarchyDumperFSS,HierarchyDumperFSS);assert.equal(root.HierarchyPrinterFSS,HierarchyPrinterFSS);
  assert.equal(root.CliWriter.StringWriter,StringWriter);assert.equal(legacy.FileWriter,FileWriter);
  const out=new StringWriter();new HierarchyDumperFSS(out).printAtomicConceptHierarchy(concepts());
  assert.equal(out.toString(),`EquivalentClasses( <${NS}A> <${NS}Alias> )\nSubClassOf( <${NS}B> <${NS}A> )\n\n`);
});
test('flat role output preserves inverse expressions and distinguishes data-property axioms', () => {
  const r=P.internAtomicRole(NS+'r'), s=P.internAtomicRole(NS+'s'), q=P.internAtomicRole(NS+'q');
  const out=new StringWriter(), dumper=new HierarchyDumperFSS(out);
  dumper.printObjectPropertyHierarchy(chain<P.Role>(P.TOP_OBJECT_ROLE,P.BOTTOM_OBJECT_ROLE,r,s.getInverse(),q));
  assert.equal(out.toString(),`EquivalentObjectProperties( <${NS}r> ObjectInverseOf( <${NS}s> ) )\nSubObjectPropertyOf( <${NS}q> <${NS}r> )\n\n`);
  out.reset();const d=P.internAtomicRole(NS+'d',true), da=P.internAtomicRole(NS+'da',true), e=P.internAtomicRole(NS+'e',true);
  dumper.printDataPropertyHierarchy(chain(P.TOP_DATA_ROLE,P.BOTTOM_DATA_ROLE,d,da,e));
  assert.equal(out.toString(),`EquivalentDataProperties( <${NS}d> <${NS}da> )\nSubDataPropertyOf( <${NS}e> <${NS}d> )\n\n`);
});
test('pretty concept output retains the ontology frame, prefixes, declarations and indentation', () => {
  const out=new StringWriter(), printer=new HierarchyPrinterFSS(out,NS);
  printer.loadAtomicConceptPrefixIRIs([a,alias,b]);printer.startPrinting();printer.printAtomicConceptHierarchy(concepts());printer.endPrinting();
  assert.equal(out.toString(),`Prefix(:=<${NS}>)\n\nOntology(<${NS}>\n\n  SubClassOf( :A owl:Thing ) EquivalentClasses( :A :Alias ) Declaration( Class( :A ) ) Declaration( Class( :Alias ) )\n    SubClassOf( :B :A ) Declaration( Class( :B ) )\n\n)\n`);
});
test('pretty hierarchy output chooses the sorted equivalent representative independently of classification order',()=>{
 const out=new StringWriter(),printer=new HierarchyPrinterFSS(out,NS);
 printer.startPrinting();printer.printAtomicConceptHierarchy(chain(P.THING,P.NOTHING,alias,a,b));printer.endPrinting();
 assert.match(out.toString(),/SubClassOf\( :A owl:Thing \)/);
 assert.match(out.toString(),/SubClassOf\( :B :A \)/);
 assert.doesNotMatch(out.toString(),/SubClassOf\( :B :Alias \)/);
 out.reset();const r=P.internAtomicRole(NS+'r'),s=P.internAtomicRole(NS+'s'),q=P.internAtomicRole(NS+'q');
 printer.startPrinting();printer.printRoleHierarchy(chain<P.Role>(P.TOP_OBJECT_ROLE,P.BOTTOM_OBJECT_ROLE,s.getInverse(),r,q),true);printer.endPrinting();
 assert.match(out.toString(),/SubObjectPropertyOf\( :r owl:topObjectProperty \)/);
 assert.match(out.toString(),/SubObjectPropertyOf\( :q :r \)/);
});
test('pretty role rendering collects deterministic foreign prefixes and avoids inverse declarations', () => {
  const out=new StringWriter(), printer=new HierarchyPrinterFSS(out,NS);
  const r=P.internAtomicRole('urn:z#r'), s=P.internAtomicRole('urn:a#s'), q=P.internAtomicRole('urn:slash/q');
  printer.loadAtomicRolePrefixIRIs([r,s,q]);printer.startPrinting();printer.printRoleHierarchy(chain<P.Role>(P.TOP_OBJECT_ROLE,P.BOTTOM_OBJECT_ROLE,r,s.getInverse(),q),true);printer.endPrinting();
  const text=out.toString();assert(text.indexOf('Prefix(a1:=<urn:a#>)') < text.indexOf('Prefix(a2:=<urn:z#>)'));
  assert.match(text,/ObjectInverseOf\( a1:s \)/);assert.match(text,/Declaration\( ObjectProperty\( a2:r \) \)/);
  assert.doesNotMatch(text,/Declaration\( ObjectProperty\( ObjectInverseOf/);assert.match(text,/<urn:slash\/q>/);
  out.reset();const d=P.internAtomicRole(NS+'d',true), e=P.internAtomicRole(NS+'e',true);const data=new HierarchyPrinterFSS(out,NS);data.startPrinting();data.printRoleHierarchy(chain(P.TOP_DATA_ROLE,P.BOTTOM_DATA_ROLE,d,d,e),false);data.endPrinting();assert.match(out.toString(),/Declaration\( DataProperty\( :d \) \)/);
});
test('hierarchy comparators use UTF-16 ordering and identity transformation keeps element types', () => {
  const lower=P.internAtomicConcept(NS+'😀'), higher=P.internAtomicConcept(NS+'\uE000');
  assert(atomicConceptComparator(lower,higher)<0);assert(atomicConceptComparator(P.NOTHING,P.THING)<0);
  const r=P.internAtomicRole(NS+'r');assert(objectRoleComparator(r,r.getInverse())<0);assert(dataRoleComparator(P.BOTTOM_DATA_ROLE,P.TOP_DATA_ROLE)<0);
  assert(roleComparator(P.TOP_OBJECT_ROLE,P.BOTTOM_DATA_ROLE)<0);assert.equal(IdentityTransformer.transform(a),a);
  assert.equal(IdentityTransformer.determineRepresentative(a,new Set([a,b])),a);assert.equal(IdentityTransformer.determineRepresentative(a,new Set([b])),b);
});
test('native memory and stream writers preserve newlines, reset and sink lifecycle', () => {
  assert.throws(() => new Writer().print('text'),/must be implemented/);
  const memory=new StringWriter();memory.print('a');memory.println('b');memory.println();memory.flush();memory.close();assert.equal(memory.toString(),'ab\n\n');memory.reset();assert.equal(memory.toString(),'');
  const chunks:string[]=[];let ended=0;const stream={write:(value:string) => {chunks.push(value);},end:() => {ended++;}};
  const writer=new StreamWriter(stream);writer.print('a');writer.println('b');writer.flush();writer.close();assert.deepEqual(chunks,['a','b\n']);assert.equal(ended,1);
  assert(openWriter('-',stream) instanceof StreamWriter);assert(openWriter(null,stream) instanceof StreamWriter);
});
test('native file writers eagerly open, flush, close once and report invalid paths', () => {
  const dir=mkdtempSync(join(tmpdir(),'ontology-writer-')), path=join(dir,'output.ofn');
  try { const writer=new FileWriter(path);writer.println('Ontology()');writer.flush();writer.close();writer.close();assert.equal(readFileSync(path,'utf8'),'Ontology()\n');assert.throws(() => writer.print('closed'),TypeError);assert.throws(() => new FileWriter(join(dir,'missing','output.ofn')),/unable to open/); }
  finally {rmSync(dir,{recursive:true,force:true});}
});
test('prefix snapshots preserve HermiT TreeMap order independently of declaration order',async()=>{
 const {Prefixes}=await import('../../lib/Prefixes.mjs'),prefixes=new Prefixes();
 for(const name of ['a2:','a10:','a1:'])prefixes.declarePrefix(name,'urn:prefix:'+name);
 assert.deepEqual([...prefixes.getPrefixIRIsByPrefixName().keys()],['a10:','a1:','a2:']);
 const snapshot=prefixes.getPrefixIRIsByPrefixName();snapshot.clear();assert.equal(prefixes.getPrefixIRIsByPrefixName().size,3);
});
test('pretty hierarchy declarations sort two-digit generated prefix names lexically',()=>{
 const out=new StringWriter(),printer=new HierarchyPrinterFSS(out,NS);
 printer.loadAtomicConceptPrefixIRIs(Array.from({length:15},(_,index)=>P.internAtomicConcept('urn:prefix:'+String(index).padStart(2,'0')+'#C')).reverse());
 printer.startPrinting();printer.endPrinting();const names=[...out.toString().matchAll(/^Prefix\(([^=]+)=/gm)].map(match=>match[1]);
 assert.deepEqual(names,[':',...Array.from({length:15},(_,index)=>'a'+(index+1)+':').sort()]);
});
