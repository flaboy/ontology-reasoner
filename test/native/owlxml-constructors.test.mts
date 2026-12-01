import {Semantic as SemanticTags,semanticName} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {readOWLXMLDeclarations as readOWLXML} from '../../lib/owl/OWLXML.mjs';
import {Reasoner} from '../../lib/reasoner/Reasoner.mjs';
const ontology=(body:string)=>'<Ontology xmlns="'+E.OWL_NS+'" xml:base="https://example.org/o"><Prefix name="ex" IRI="https://example.org/o#"/>'+body+'</Ontology>';
const c=(name:string)=>'<Class abbreviatedIRI="ex:'+name+'"/>',r=(name:string)=>'<ObjectProperty abbreviatedIRI="ex:'+name+'"/>',d=(name:string)=>'<DataProperty abbreviatedIRI="ex:'+name+'"/>',i=(name:string)=>'<NamedIndividual abbreviatedIRI="ex:'+name+'"/>';
const A=E.owlClass('https://example.org/o#A'),B=E.owlClass('https://example.org/o#B'),R=E.objectProperty('https://example.org/o#r');
test('W3C OWL/XML subclass and universal restriction example maps to native axiom structure',()=>{
 const model=readOWLXML(ontology('<SubClassOf>'+c('A')+'<ObjectAllValuesFrom>'+r('r')+c('B')+'</ObjectAllValuesFrom></SubClassOf>'));
 assert.deepEqual(model.getAxioms(),[E.subclassOf(A,E.objectAllValuesFrom(R,B))]);
});
test('OWL/XML constructor families feed the real reasoner without a text or adapter shortcut',()=>{
 const model=readOWLXML(ontology('<SubClassOf>'+c('A')+c('B')+'</SubClassOf><DisjointClasses>'+c('A')+c('B')+'</DisjointClasses><ClassAssertion>'+c('A')+i('a')+'</ClassAssertion>'));
 const reasoner=new Reasoner(model,{throwInconsistentOntologyException:false});try{assert.equal(reasoner.isConsistent(),false);}finally{reasoner.dispose();}
});
test('OWL/XML literals keep opaque anyURI values while datatype and import IRIs resolve',()=>{
 const model=readOWLXML(ontology('<Import>dependency.owl</Import><DataPropertyAssertion>'+d('p')+i('a')+'<Literal datatypeIRI="http://www.w3.org/2001/XMLSchema#anyURI">../relative</Literal></DataPropertyAssertion>'));
 assert.deepEqual(model.getImports(),['https://example.org/dependency.owl']);
 assert.deepEqual(model.getAxioms(),[E.dataPropertyAssertion(E.dataProperty('https://example.org/o#p'),E.namedIndividual('https://example.org/o#a'),E.literal('../relative',E.XSD_NS+'anyURI'))]);
});
test('OWL/XML anonymous individuals share document-local identity and keep documents isolated',()=>{
 const source=ontology('<SameIndividual><AnonymousIndividual nodeID="x"/><AnonymousIndividual nodeID="x"/></SameIndividual>'),a=readOWLXML(source).getAxioms()[0],b=readOWLXML(source).getAxioms()[0];
 assert(a&&b&&a.axiomType===SemanticTags.SameIndividual&&b.axiomType===SemanticTags.SameIndividual);assert.equal(a.individuals[0],a.individuals[1]);assert.notDeepEqual(a.individuals[0],b.individuals[0]);
});
test('OWL/XML rejects unknown constructors, duplicate prefixes, invalid arity and non-integral cardinality',()=>{
 for(const body of ['<Unknown/>','<Prefix name="ex" IRI="https://example.org/o#"/>','<SubClassOf>'+c('A')+'</SubClassOf>','<SubClassOf>'+c('A')+'<ObjectMinCardinality cardinality="1.5">'+r('r')+'</ObjectMinCardinality></SubClassOf>'])assert.throws(()=>readOWLXML(ontology(body)),SyntaxError);
});
const P=E.dataProperty('https://example.org/o#p'),I=E.namedIndividual('https://example.org/o#a'),S=E.objectProperty('https://example.org/o#s');
const integer=E.datatype(E.XSD_NS+'integer'),dt='<Datatype IRI="'+E.XSD_NS+'integer"/>',value='<Literal datatypeIRI="'+E.XSD_NS+'integer">2</Literal>',two=E.literal('2',E.XSD_NS+'integer');
const expressions:readonly [string,E.ClassExpression][]=[
 ['<ObjectIntersectionOf>'+c('A')+c('B')+'</ObjectIntersectionOf>',E.objectIntersectionOf([A,B])],
 ['<ObjectUnionOf>'+c('A')+c('B')+'</ObjectUnionOf>',E.objectUnionOf([A,B])],
 ['<ObjectComplementOf>'+c('A')+'</ObjectComplementOf>',E.objectComplementOf(A)],
 ['<ObjectOneOf>'+i('a')+'</ObjectOneOf>',E.objectOneOf([I])],
 ['<ObjectSomeValuesFrom>'+r('r')+c('A')+'</ObjectSomeValuesFrom>',E.objectSomeValuesFrom(R,A)],
 ['<ObjectHasValue><ObjectInverseOf>'+r('r')+'</ObjectInverseOf>'+i('a')+'</ObjectHasValue>',E.objectHasValue(E.objectInverseOf(R),I)],
 ['<ObjectHasSelf>'+r('r')+'</ObjectHasSelf>',E.objectHasSelf(R)],
 ['<ObjectMinCardinality cardinality="2">'+r('r')+c('A')+'</ObjectMinCardinality>',E.objectMinCardinality(2,R,A)],
 ['<ObjectMaxCardinality cardinality="2">'+r('r')+'</ObjectMaxCardinality>',E.objectMaxCardinality(2,R)],
 ['<ObjectExactCardinality cardinality="2">'+r('r')+c('A')+'</ObjectExactCardinality>',E.objectExactCardinality(2,R,A)],
 ['<DataSomeValuesFrom>'+d('p')+dt+'</DataSomeValuesFrom>',E.dataSomeValuesFrom(P,integer)],
 ['<DataAllValuesFrom>'+d('p')+dt+'</DataAllValuesFrom>',E.dataAllValuesFrom(P,integer)],
 ['<DataHasValue>'+d('p')+value+'</DataHasValue>',E.dataHasValue(P,two)],
 ['<DataMinCardinality cardinality="2">'+d('p')+dt+'</DataMinCardinality>',E.dataMinCardinality(2,P,integer)],
 ['<DataMaxCardinality cardinality="2">'+d('p')+'</DataMaxCardinality>',E.dataMaxCardinality(2,P)],
 ['<DataExactCardinality cardinality="2">'+d('p')+dt+'</DataExactCardinality>',E.dataExactCardinality(2,P,integer)],
];
for(const [source,expected]of expressions)test('OWL/XML class constructor '+expected.type,()=>{
 const actual=readOWLXML(ontology('<SubClassOf>'+c('B')+source+'</SubClassOf>')).getAxioms()[0];assert(actual?.axiomType===SemanticTags.SubClassOf);assert.equal(E.structuralKey(actual.superClass),E.structuralKey(expected));
});
const ranges:readonly [string,E.DataRange][]=[
 [dt,integer],['<DataIntersectionOf>'+dt+'<Datatype IRI="'+E.XSD_NS+'decimal"/></DataIntersectionOf>',E.dataIntersectionOf([integer,E.datatype(E.XSD_NS+'decimal')])],
 ['<DataUnionOf>'+dt+'<Datatype IRI="'+E.XSD_NS+'string"/></DataUnionOf>',E.dataUnionOf([integer,E.datatype(E.XSD_NS+'string')])],
 ['<DataComplementOf>'+dt+'</DataComplementOf>',E.dataComplementOf(integer)],
 ['<DataOneOf>'+value+'</DataOneOf>',E.dataOneOf([two])],
 ['<DatatypeRestriction>'+dt+'<FacetRestriction facet="'+E.XSD_NS+'minInclusive">'+value+'</FacetRestriction></DatatypeRestriction>',E.datatypeRestriction(integer,[{facet:E.XSD_NS+'minInclusive',value:two}])],
];
for(const [source,expected]of ranges)test('OWL/XML data range '+expected.type,()=>{
 const actual=readOWLXML(ontology('<DataPropertyRange>'+d('p')+source+'</DataPropertyRange>')).getAxioms()[0];assert(actual?.axiomType===SemanticTags.DataPropertyRange);assert.equal(E.structuralKey(actual.range),E.structuralKey(expected));
});
import type {NormalizationAxiom} from '../../lib/structural/normalization-model.mjs';
const axioms:readonly (readonly [string,NormalizationAxiom])[]=[
 ['<EquivalentClasses>'+c('A')+c('B')+'</EquivalentClasses>',{axiomType:SemanticTags.EquivalentClasses,classExpressions:[A,B]}],
 ['<DisjointClasses>'+c('A')+c('B')+'</DisjointClasses>',{axiomType:SemanticTags.DisjointClasses,classExpressions:[A,B]}],
 ['<DisjointUnion>'+c('A')+c('B')+c('C')+'</DisjointUnion>',E.disjointUnion(A,[B,E.owlClass('https://example.org/o#C')])],
 ['<SubObjectPropertyOf>'+r('r')+r('s')+'</SubObjectPropertyOf>',{axiomType:SemanticTags.SubObjectPropertyOf,subProperty:R,superProperty:S}],
 ['<SubObjectPropertyOf><ObjectPropertyChain>'+r('r')+r('s')+'</ObjectPropertyChain>'+r('r')+'</SubObjectPropertyOf>',{axiomType:SemanticTags.SubObjectPropertyChainOf,propertyChain:[R,S],superProperty:R}],
 ['<EquivalentObjectProperties>'+r('r')+r('s')+'</EquivalentObjectProperties>',{axiomType:SemanticTags.EquivalentObjectProperties,properties:[R,S]}],
 ['<DisjointObjectProperties>'+r('r')+r('s')+'</DisjointObjectProperties>',{axiomType:SemanticTags.DisjointObjectProperties,properties:[R,S]}],
 ['<InverseObjectProperties>'+r('r')+r('s')+'</InverseObjectProperties>',{axiomType:SemanticTags.InverseObjectProperties,firstProperty:R,secondProperty:S}],
 ['<ObjectPropertyDomain>'+r('r')+c('A')+'</ObjectPropertyDomain>',{axiomType:SemanticTags.ObjectPropertyDomain,property:R,domain:A}],
 ['<ObjectPropertyRange>'+r('r')+c('A')+'</ObjectPropertyRange>',{axiomType:SemanticTags.ObjectPropertyRange,property:R,range:A}],
 ...([SemanticTags.FunctionalObjectProperty,SemanticTags.InverseFunctionalObjectProperty,SemanticTags.ReflexiveObjectProperty,SemanticTags.IrreflexiveObjectProperty,SemanticTags.SymmetricObjectProperty,SemanticTags.AsymmetricObjectProperty,SemanticTags.TransitiveObjectProperty] as const).map(kind=>['<'+semanticName(kind)+'>'+r('r')+'</'+semanticName(kind)+'>',{axiomType:kind,property:R}] as const),
 ['<SubDataPropertyOf>'+d('p')+d('q')+'</SubDataPropertyOf>',{axiomType:SemanticTags.SubDataPropertyOf,subProperty:P,superProperty:E.dataProperty('https://example.org/o#q')}],
 ...([SemanticTags.EquivalentDataProperties,SemanticTags.DisjointDataProperties] as const).map(kind=>['<'+semanticName(kind)+'>'+d('p')+d('q')+'</'+semanticName(kind)+'>',{axiomType:kind,properties:[P,E.dataProperty('https://example.org/o#q')]}] as const),
 ['<DataPropertyDomain>'+d('p')+c('A')+'</DataPropertyDomain>',{axiomType:SemanticTags.DataPropertyDomain,property:P,domain:A}],
 ['<FunctionalDataProperty>'+d('p')+'</FunctionalDataProperty>',{axiomType:SemanticTags.FunctionalDataProperty,property:P}],
 ['<DatatypeDefinition><Datatype IRI="urn:custom"/>'+dt+'</DatatypeDefinition>',{axiomType:SemanticTags.DatatypeDefinition,datatype:E.datatype('urn:custom'),dataRange:integer}],
 ['<HasKey>'+c('A')+r('r')+d('p')+'</HasKey>',{axiomType:SemanticTags.HasKey,classExpression:A,propertyExpressions:[R,P]}],
 ['<SameIndividual>'+i('a')+i('b')+'</SameIndividual>',E.sameIndividual([I,E.namedIndividual('https://example.org/o#b')])],
 ['<DifferentIndividuals>'+i('a')+i('b')+'</DifferentIndividuals>',E.differentIndividuals([I,E.namedIndividual('https://example.org/o#b')])],
 ['<ObjectPropertyAssertion>'+r('r')+i('a')+i('b')+'</ObjectPropertyAssertion>',E.objectPropertyAssertion(R,I,E.namedIndividual('https://example.org/o#b'))],
 ['<NegativeObjectPropertyAssertion>'+r('r')+i('a')+i('b')+'</NegativeObjectPropertyAssertion>',E.negativeObjectPropertyAssertion(R,I,E.namedIndividual('https://example.org/o#b'))],
 ['<NegativeDataPropertyAssertion>'+d('p')+i('a')+value+'</NegativeDataPropertyAssertion>',E.negativeDataPropertyAssertion(P,I,two)],
 ['<SubAnnotationPropertyOf><AnnotationProperty IRI="urn:note"/><AnnotationProperty IRI="urn:parent"/></SubAnnotationPropertyOf>',{axiomType:SemanticTags.SubAnnotationPropertyOf,subProperty:'urn:note',superProperty:'urn:parent'}],
 ['<AnnotationPropertyDomain><AnnotationProperty IRI="urn:note"/><IRI>urn:domain</IRI></AnnotationPropertyDomain>',{axiomType:SemanticTags.AnnotationPropertyDomain,property:'urn:note',domain:'urn:domain'}],
 ['<AnnotationPropertyRange><AnnotationProperty IRI="urn:note"/><IRI>urn:range</IRI></AnnotationPropertyRange>',{axiomType:SemanticTags.AnnotationPropertyRange,property:'urn:note',range:'urn:range'}],
];
for(const [source,expected]of axioms)test('OWL/XML axiom '+expected.axiomType,()=>{
 const actual=readOWLXML(ontology(source)).getAxioms()[0];assert(actual);assert.equal(E.structuralKey(actual),E.structuralKey(expected));
});
test('OWL/XML annotations preserve nesting, axiom identity and language-tagged lexical values',()=>{
 const note='<Annotation><AnnotationProperty IRI="urn:note"/><Literal xml:lang="EN">hello</Literal></Annotation>';
 const model=readOWLXML(ontology('<Annotation>'+note+'<AnnotationProperty IRI="urn:outer"/><IRI>#target</IRI></Annotation><SubClassOf>'+note+c('A')+c('B')+'</SubClassOf>'));
 assert.equal(model.getAnnotations()[0]?.annotations?.length,1);assert.deepEqual(model.getAnnotations()[0]?.value,'https://example.org/o#target');const parsed=model.getAxioms()[0];assert.equal(parsed?.annotations?.length,1);assert.equal(parsed?.annotations?.[0]?.property,'urn:note');assert.deepEqual(parsed?.annotations?.[0]?.value,E.literal('hello',null,'en'));
});
test('OWL/XML public root and deep exports resolve to the same generated implementation',async()=>{
 const root=await import('@flaboy/ontology-reasoner');
 const deep=await import('@flaboy/ontology-reasoner/src/owl/OWLXML');
 assert.equal(root.readOWLXML,deep.readOWLXML);assert.equal(deep.readOWLXMLDeclarations,deep.readOWLXML);
});
test('OWL/XML nonNegativeInteger cardinalities canonicalize signed zero and only trim XML whitespace',()=>{
 const source=(value:string)=>ontology('<SubClassOf>'+c('A')+'<ObjectMinCardinality cardinality="'+value+'">'+r('r')+'</ObjectMinCardinality></SubClassOf>');
 const axiom=readOWLXML(source('-0')).getAxioms()[0];assert(axiom?.axiomType===SemanticTags.SubClassOf&&axiom.superClass.type===SemanticTags.ObjectMinCardinality);assert.equal(axiom.superClass.cardinality,0);
 for(const value of ['-1','&#xA0;0&#xA0;'])assert.throws(()=>readOWLXML(source(value)),/cardinality/);
});
