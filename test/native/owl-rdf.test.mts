import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {readRDFXML} from '../../lib/owl/RDFXML.mjs';
import {mapRDFToOWL,OWLRDFMappingError} from '../../lib/owl/OWLRDF.mjs';
const ex='https://example.org/';
const doc=(content:string)=>'<rdf:RDF xmlns:rdf="'+E.RDF_NS+'" xmlns:rdfs="'+E.RDFS_NS+'" xmlns:owl="'+E.OWL_NS+'" xmlns:ex="'+ex+'" xml:base="'+ex+'">'+content+'</rdf:RDF>';
const parse=(content:string)=>mapRDFToOWL(readRDFXML(doc(content),{blankNodeScope:'test'}));
test('RDF mapping constructs object restrictions and preserves their named property',()=>{
 const model=parse('<owl:ObjectProperty rdf:about="r"/><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="r"/><owl:someValuesFrom rdf:resource="B"/></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType==='SubClassOf');assert(axiom?.axiomType==='SubClassOf');assert.equal(E.structuralKey(axiom.superClass),E.structuralKey(E.objectSomeValuesFrom(E.objectProperty(ex+'r'),E.owlClass(ex+'B'))));
});
test('RDF data restriction and property ranges remain data expressions throughout conversion',()=>{
 const model=parse('<owl:DatatypeProperty rdf:about="p"><rdfs:range rdf:resource="'+E.XSD_NS+'integer"/></owl:DatatypeProperty><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="p"/><owl:allValuesFrom rdf:resource="'+E.XSD_NS+'integer"/></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const restriction=model.getAxioms().find(value=>value.axiomType==='SubClassOf');assert(restriction?.axiomType==='SubClassOf');assert.equal(restriction.superClass.type,'DataAllValuesFrom');assert(model.getAxioms().some(value=>value.axiomType==='DataPropertyRange'));
});
test('Named RDF intersection definitions produce equivalence without replacing the named class',()=>{
 const model=parse('<owl:Class rdf:about="A"><owl:intersectionOf rdf:parseType="Collection"><owl:Class rdf:about="B"/><owl:Class rdf:about="C"/></owl:intersectionOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType==='EquivalentClasses');assert(axiom?.axiomType==='EquivalentClasses');assert.equal(E.structuralKey(axiom.classExpressions[0]),E.structuralKey(E.owlClass(ex+'A')));assert.equal(E.structuralKey(axiom.classExpressions[1]),E.structuralKey(E.objectIntersectionOf([E.owlClass(ex+'B'),E.owlClass(ex+'C')])));
});
test('Anonymous inverse properties stay property expressions and are not individuals',()=>{
 const model=parse('<owl:ObjectProperty rdf:about="r"/><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty><rdf:Description><owl:inverseOf rdf:resource="r"/></rdf:Description></owl:onProperty><owl:someValuesFrom rdf:resource="B"/></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType==='SubClassOf');assert(axiom?.axiomType==='SubClassOf');assert.equal(E.structuralKey(axiom.superClass),E.structuralKey(E.objectSomeValuesFrom(E.objectInverseOf(E.objectProperty(ex+'r')),E.owlClass(ex+'B'))));assert(!model.getAxioms().some(value=>value.axiomType==='ClassAssertion'));
});
test('Qualified data cardinality consumes its range and keeps its original threshold',()=>{
 const model=parse('<owl:DatatypeProperty rdf:about="p"/><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="p"/><owl:onDataRange rdf:resource="'+E.XSD_NS+'boolean"/><owl:qualifiedCardinality rdf:datatype="'+E.XSD_NS+'nonNegativeInteger">2</owl:qualifiedCardinality></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType==='SubClassOf');assert(axiom?.axiomType==='SubClassOf');assert.equal(E.structuralKey(axiom.superClass),E.structuralKey(E.dataExactCardinality(2,E.dataProperty(ex+'p'),E.datatype(E.XSD_NS+'boolean'))));
});
test('RDF ontology header, import declarations, version and annotations remain separate metadata',()=>{
 const model=parse('<owl:Ontology rdf:about="ontology"><owl:versionIRI rdf:resource="version"/><owl:imports rdf:resource="dependency"/><rdfs:label xml:lang="en">Name</rdfs:label></owl:Ontology>');assert.deepEqual(model.getOntologyID(),{ontologyIRI:ex+'ontology'});assert.equal(model.getVersionIRI(),ex+'version');assert.deepEqual(model.getImports(),[ex+'dependency']);assert.equal(model.getAnnotations().length,1);assert.equal(model.getAxioms().length,0);
});
test('Axiom annotations attach to their base axiom and retain nested annotation structure',()=>{
 const model=parse('<owl:Class rdf:about="A"><rdfs:subClassOf rdf:resource="B"/></owl:Class><owl:AnnotationProperty rdf:about="note"/><owl:Axiom rdf:nodeID="claim"><owl:annotatedSource rdf:resource="A"/><owl:annotatedProperty rdf:resource="'+E.RDFS_NS+'subClassOf"/><owl:annotatedTarget rdf:resource="B"/><ex:note>outer</ex:note></owl:Axiom><owl:Annotation><owl:annotatedSource rdf:nodeID="claim"/><owl:annotatedProperty rdf:resource="note"/><owl:annotatedTarget>outer</owl:annotatedTarget><rdfs:comment>nested</rdfs:comment></owl:Annotation>');
 const axiom=model.getAxioms().find(value=>value.axiomType==='SubClassOf');assert(axiom);assert.equal(axiom.annotations?.length,1);assert.equal(axiom.annotations?.[0]?.annotations?.length,1);assert(!model.getAxioms().some(value=>value.axiomType==='AnnotationAssertion'));
});
test('AllDisjointClasses carries its own annotation without a duplicate assertion on its blank node',()=>{
 const model=parse('<owl:AllDisjointClasses><owl:members rdf:parseType="Collection"><owl:Class rdf:about="A"/><owl:Class rdf:about="B"/></owl:members><rdfs:comment>claim</rdfs:comment></owl:AllDisjointClasses>');const axiom=model.getAxioms().find(value=>value.axiomType==='DisjointClasses');assert(axiom);assert.equal(axiom.annotations?.length,1);assert(!model.getAxioms().some(value=>value.axiomType==='AnnotationAssertion'));
});
test('Negative data assertions infer a data property without introducing a positive assertion',()=>{
 const model=parse('<owl:NegativePropertyAssertion><owl:sourceIndividual rdf:resource="i"/><owl:assertionProperty rdf:resource="p"/><owl:targetValue rdf:datatype="'+E.XSD_NS+'integer">1</owl:targetValue></owl:NegativePropertyAssertion>');const axiom=model.getAxioms()[0];assert(axiom?.axiomType==='NegativeDataPropertyAssertion');assert.equal(axiom.property.entityType,'DataProperty');assert.equal(model.getAxioms().length,1);
});
test('Annotation property ranges may name datatypes without turning into data properties',()=>{
 const model=parse('<owl:AnnotationProperty rdf:about="note"><rdfs:range rdf:resource="'+E.XSD_NS+'string"/></owl:AnnotationProperty>');assert(model.getAxioms().some(value=>value.axiomType==='AnnotationPropertyRange'));assert(!model.getAxioms().some(value=>value.axiomType==='DataPropertyRange'));
});
test('Mapping rejects conflicting property kinds and unknown structural triples',()=>{
 assert.throws(()=>parse('<owl:ObjectProperty rdf:about="p"/><owl:DatatypeProperty rdf:about="p"/>'),OWLRDFMappingError);assert.throws(()=>parse('<owl:Class rdf:about="A"><owl:unknown rdf:resource="B"/></owl:Class>'),/Unsupported structural predicate/);
});
test('A cyclic expression and an orphan axiom annotation are explicit mapping errors',()=>{
 assert.throws(()=>parse('<owl:Class rdf:nodeID="x"><owl:complementOf rdf:nodeID="x"/></owl:Class>'),/Cyclic anonymous/);assert.throws(()=>parse('<owl:Axiom><owl:annotatedSource rdf:resource="A"/><owl:annotatedProperty rdf:resource="'+E.RDFS_NS+'subClassOf"/><owl:annotatedTarget rdf:resource="B"/></owl:Axiom>'),/base triple is missing/);
});
