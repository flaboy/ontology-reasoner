import assert from 'node:assert/strict';
import test from 'node:test';
import {readXMLDocument,xmlAttribute,xmlElements,xmlText,serializeXML,XML_NAMESPACE,XMLSyntaxError} from '../../lib/owl/XMLDocument.mjs';
import {readRDFXML,RDF_NAMESPACE,rdfTermKey} from '../../lib/owl/RDFXML.mjs';
import type {RDFTerm} from '../../lib/owl/RDFXML.mjs';
const rdf=RDF_NAMESPACE,ex='https://example.org/';
const document=(content:string,extra='')=>'<rdf:RDF xmlns:rdf="'+rdf+'" xmlns:ex="'+ex+'" xml:base="'+ex+'" '+extra+'>'+content+'</rdf:RDF>';
const iri=(value:string)=>({termType:'NamedNode' as const,value});
const lit=(value:string,datatype='http://www.w3.org/2001/XMLSchema#string',language='')=>({termType:'Literal' as const,value,datatype,language});
const keys=(values:RDFTerm[])=>values.map(rdfTermKey);
test('XML namespaces shadow by element scope and never qualify ordinary attributes',()=>{
 const root=readXMLDocument('<a xmlns="urn:outer" xmlns:p="urn:p" p:x="1" x="2"><b xmlns="urn:inner" xmlns:p="urn:q" p:x="3"/><c/></a>');
 const [b,c]=xmlElements(root);assert(b&&c);assert.equal(root.namespaceURI,'urn:outer');assert.equal(b.namespaceURI,'urn:inner');assert.equal(c.namespaceURI,'urn:outer');assert.equal(xmlAttribute(root,'urn:p','x'),'1');assert.equal(xmlAttribute(root,'','x'),'2');assert.equal(xmlAttribute(b,'urn:q','x'),'3');
});
test('XML base and language inherit and an empty language clears the inherited language',()=>{
 const root=readXMLDocument('<a xml:base="https://example.org/a/" xml:lang="EN"><b xml:base="../b/" xml:lang=""/></a>');const child=xmlElements(root)[0];assert(child);assert.equal(root.language,'EN');assert.equal(child.language,null);assert.equal(child.baseIRI,'https://example.org/b/');assert.equal(xmlAttribute(root,XML_NAMESPACE,'lang'),'EN');
});
test('Internal XML entities and character references preserve their different whitespace rules',()=>{
 const root=readXMLDocument('<!DOCTYPE a [<!ENTITY ns "urn:example:"><!ENTITY text "A&amp;B">]><a xmlns="&ns;" x="a\nb&#xA;c">&text;<![CDATA[<x>]]>&#xD;</a>');assert.equal(root.namespaceURI,'urn:example:');assert.equal(xmlAttribute(root,'','x'),'a b\nc');assert.equal(xmlText(root),'A&B<x>\r');
});
test('XML canonical fragment keeps comments and processing instructions, and expands empty tags',()=>{
 const root=readXMLDocument('<a xmlns:p="urn:p" xmlns:q="urn:q"><p:b q:x="&quot;">A&amp;B<!--c--><?pi data?></p:b></a>');
 assert.equal(serializeXML(root.children,{namespaceMode:'exclusive'}),'<p:b xmlns:p="urn:p" xmlns:q="urn:q" q:x="&quot;">A&amp;B<!--c--><?pi data?></p:b>');
});
test('Canonical attribute escaping preserves greater-than and character-reference whitespace',()=>{
 const root=readXMLDocument('<a x="&gt;&lt;&#x9;&#xA;&#xD;"/>');assert.equal(serializeXML([root]),'<a x=">&lt;&#x9;&#xA;&#xD;"></a>');
});
for(const [name,source]of [
 ['duplicate qualified attributes','<a x="1" x="2"/>'],['duplicate expanded attributes','<a xmlns:p="urn:x" xmlns:q="urn:x" p:x="1" q:x="2"/>'],['unbound prefix','<p:a/>'],['invalid local name','<a:1 xmlns:a="urn:a"/>'],['mismatched closing name','<a></b>'],['undefined entity','<a>&unknown;</a>'],['recursive entity','<!DOCTYPE a [<!ENTITY x "&x;">]><a>&x;</a>'],['invalid numeric character','<a>&#0;</a>'],['second root','<a/><b/>'],['invalid namespace reassignment','<a xmlns:xml="urn:wrong"/>'],['external entity','<!DOCTYPE a [<!ENTITY x SYSTEM "file:/private">]><a/>']
] as const)test('Rejects '+name,()=>assert.throws(()=>readXMLDocument(source),XMLSyntaxError));
test('RDF node attributes, typed nodes and XML language produce distinct triples',()=>{
 const graph=readRDFXML(document('<ex:Person rdf:about="alice" ex:name="Alice"><ex:nick xml:lang="EN">Al</ex:nick><ex:empty xml:lang=""/></ex:Person>','xml:lang="fr"'));
 assert.deepEqual(keys(graph.objects(iri(ex+'alice'),rdf+'type')),keys([iri(ex+'Person')]));assert.deepEqual(keys(graph.objects(iri(ex+'alice'),ex+'name')),keys([lit('Alice',rdf+'langString','fr')]));assert.deepEqual(keys(graph.objects(iri(ex+'alice'),ex+'nick')),keys([lit('Al',rdf+'langString','en')]));assert.deepEqual(keys(graph.objects(iri(ex+'alice'),ex+'empty')),keys([lit('')]));
});
test('RDF resource attributes describe the same target object rather than the parent',()=>{
 const graph=readRDFXML(document('<rdf:Description rdf:about="alice"><ex:knows rdf:resource="bob" ex:name="Bob"/></rdf:Description>'));
 assert.deepEqual(keys(graph.objects(iri(ex+'alice'),ex+'knows')),keys([iri(ex+'bob')]));assert.deepEqual(keys(graph.objects(iri(ex+'bob'),ex+'name')),keys([lit('Bob')]));assert.equal(graph.objects(iri(ex+'alice'),ex+'name').length,0);
});
test('RDF collection emits an ordered first/rest chain with an explicit nil terminator',()=>{
 const graph=readRDFXML(document('<rdf:Description rdf:about="group"><ex:members rdf:parseType="Collection"><rdf:Description rdf:about="a"/><rdf:Description rdf:about="b"/></ex:members></rdf:Description>'));
 const head=graph.objects(iri(ex+'group'),ex+'members')[0];assert(head&&head.termType==='BlankNode');assert.deepEqual(keys(graph.objects(head,rdf+'first')),keys([iri(ex+'a')]));const next=graph.objects(head,rdf+'rest')[0];assert(next&&next.termType==='BlankNode');assert.deepEqual(keys(graph.objects(next,rdf+'first')),keys([iri(ex+'b')]));assert.deepEqual(keys(graph.objects(next,rdf+'rest')),keys([iri(rdf+'nil')]));
});
test('RDF nodeID shares witnesses within a document and keeps document scopes distinct',()=>{
 const source=document('<rdf:Description rdf:nodeID="x"><ex:p rdf:nodeID="x"/></rdf:Description>'),a=readRDFXML(source,{blankNodeScope:'a'}),b=readRDFXML(source,{blankNodeScope:'b'}),first=[...a.triples()][0],second=[...b.triples()][0];assert(first&&second);assert.deepEqual(first.subject,first.object);assert.notDeepEqual(first.subject,second.subject);
});
test('RDF parseType Resource gives one shared subject to all nested properties',()=>{
 const graph=readRDFXML(document('<rdf:Description rdf:about="s"><ex:p rdf:parseType="Resource"><ex:name>n</ex:name><ex:age rdf:datatype="http://www.w3.org/2001/XMLSchema#integer">1</ex:age></ex:p></rdf:Description>'));
 const target=graph.objects(iri(ex+'s'),ex+'p')[0];assert(target&&target.termType==='BlankNode');assert.deepEqual(keys(graph.objects(target,ex+'name')),keys([lit('n')]));assert.deepEqual(keys(graph.objects(target,ex+'age')),keys([lit('1','http://www.w3.org/2001/XMLSchema#integer')]));
});
test('RDF property ID reifies the actual statement and enforces unique resolved IDs',()=>{
 const graph=readRDFXML(document('<rdf:Description rdf:about="s"><ex:p rdf:ID="claim">v</ex:p></rdf:Description>'));
 assert.equal(graph.size,5);assert.deepEqual(keys(graph.objects(iri(ex+'#claim'),rdf+'subject')),keys([iri(ex+'s')]));assert.deepEqual(keys(graph.objects(iri(ex+'#claim'),rdf+'predicate')),keys([iri(ex+'p')]));assert.deepEqual(keys(graph.objects(iri(ex+'#claim'),rdf+'object')),keys([lit('v')]));
 assert.throws(()=>readRDFXML(document('<rdf:Description rdf:ID="same"/><rdf:Description rdf:ID="same"/>')),/Duplicate rdf:ID/);
});
test('Explicit OWLAPI RDF/XML mode merges repeated ID subjects without dropping their statements',()=>{
 const source=document('<rdf:Description rdf:ID="same"><ex:p>a</ex:p></rdf:Description><rdf:Description rdf:ID="same"><ex:q>b</ex:q></rdf:Description>');
 assert.throws(()=>readRDFXML(source),/Duplicate rdf:ID/);
 const graph=readRDFXML(source,{parsingMode:'owlapi'});
 assert.deepEqual(keys(graph.objects(iri(ex+'#same'),ex+'p')),keys([lit('a')]));
 assert.deepEqual(keys(graph.objects(iri(ex+'#same'),ex+'q')),keys([lit('b')]));assert.equal(graph.size,2);
});
test('OWLAPI ID compatibility preserves decimal fragments while strict ID and subject-conflict validation remain available',()=>{
 const source=document('<rdf:Description rdf:ID="1.0"><ex:p rdf:ID="2.0">v</ex:p></rdf:Description>');
 assert.throws(()=>readRDFXML(source),/Invalid rdf:ID/);
 const graph=readRDFXML(source,{parsingMode:'owlapi'});
 assert.deepEqual(keys(graph.objects(iri(ex+'#1.0'),ex+'p')),keys([lit('v')]));
 assert.deepEqual(keys(graph.objects(iri(ex+'#2.0'),rdf+'subject')),keys([iri(ex+'#1.0')]));
 assert.throws(()=>readRDFXML(document('<rdf:Description rdf:about="s" rdf:ID="1.0"/>'),{parsingMode:'owlapi'}),/Conflicting RDF subject/);
});
test('RDF XMLLiteral includes namespace context, comments and no RDF language tag',()=>{
 const graph=readRDFXML(document('<rdf:Description rdf:about="s"><ex:p rdf:parseType="Literal"><ex:b>text<!--c--></ex:b></ex:p></rdf:Description>','xml:lang="en"'));assert.deepEqual(keys(graph.objects(iri(ex+'s'),ex+'p')),keys([lit('<ex:b xmlns:ex="'+ex+'">text<!--c--></ex:b>',rdf+'XMLLiteral')]));
});
test('RDF li counters belong to their own containing node',()=>{
 const graph=readRDFXML(document('<rdf:Seq rdf:about="a"><rdf:li rdf:resource="x"/><rdf:li rdf:resource="y"/></rdf:Seq><rdf:Seq rdf:about="b"><rdf:li rdf:resource="z"/></rdf:Seq>'));
 assert.deepEqual(keys(graph.objects(iri(ex+'a'),rdf+'_2')),keys([iri(ex+'y')]));assert.deepEqual(keys(graph.objects(iri(ex+'b'),rdf+'_1')),keys([iri(ex+'z')]));
});
