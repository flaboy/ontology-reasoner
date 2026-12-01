import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {readRDFXML} from '../../lib/owl/RDFXML.mjs';
import {mapRDFToOWL,OWLRDFMappingError} from '../../lib/owl/OWLRDF.mjs';
import {Reasoner} from '../../lib/reasoner/Reasoner.mjs';
const ex='https://example.org/';
const doc=(content:string)=>'<rdf:RDF xmlns:rdf="'+E.RDF_NS+'" xmlns:rdfs="'+E.RDFS_NS+'" xmlns:owl="'+E.OWL_NS+'" xmlns:ex="'+ex+'" xml:base="'+ex+'">'+content+'</rdf:RDF>';
const parse=(content:string)=>mapRDFToOWL(readRDFXML(doc(content),{blankNodeScope:'test'}));
test('RDF owl:Datatype is a class assertion, not an alias for the rdfs:Datatype declaration',()=>{
 for(const parsingMode of ['strict','owlapi'] as const){
  const model=mapRDFToOWL(readRDFXML(doc('<owl:Datatype rdf:about="'+E.XSD_NS+'decimal"/><rdfs:Datatype rdf:about="DeclaredDatatype"/>')),{parsingMode});
  const assertion=model.getAxioms().find(value=>value.axiomType===S.ClassAssertion);
  assert(assertion?.axiomType===S.ClassAssertion);
  assert.equal(E.structuralKey(assertion.classExpression),E.structuralKey(E.owlClass(E.OWL_NS+'Datatype')));
  assert.equal(E.structuralKey(assertion.individual),E.structuralKey(E.namedIndividual(E.XSD_NS+'decimal')));
  assert(model.getAxioms().some(value=>value.axiomType===S.Declaration&&value.entity.entityType===S.Datatype&&value.entity.iri===ex+'DeclaredDatatype'));
  assert(!model.getAxioms().some(value=>value.axiomType===S.Declaration&&value.entity.iri===E.XSD_NS+'decimal'));
  const reasoner=new Reasoner(model);try{
   assert(reasoner.isEntailed(E.classAssertion(E.owlClass(E.OWL_NS+'Datatype'),E.namedIndividual(E.XSD_NS+'decimal'))));
   assert(reasoner.getSuperClasses(E.owlClass(E.OWL_NS+'Datatype'),true).containsEntity(E.owlThing()));
  }finally{reasoner.dispose();}
 }
});
test('RDF mapping constructs object restrictions and preserves their named property',()=>{
 const model=parse('<owl:ObjectProperty rdf:about="r"/><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="r"/><owl:someValuesFrom rdf:resource="B"/></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(axiom?.axiomType===S.SubClassOf);assert.equal(E.structuralKey(axiom.superClass),E.structuralKey(E.objectSomeValuesFrom(E.objectProperty(ex+'r'),E.owlClass(ex+'B'))));
});
test('RDF data restriction and property ranges remain data expressions throughout conversion',()=>{
 const model=parse('<owl:DatatypeProperty rdf:about="p"><rdfs:range rdf:resource="'+E.XSD_NS+'integer"/></owl:DatatypeProperty><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="p"/><owl:allValuesFrom rdf:resource="'+E.XSD_NS+'integer"/></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const restriction=model.getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(restriction?.axiomType===S.SubClassOf);assert.equal(restriction.superClass.type,S.DataAllValuesFrom);assert(model.getAxioms().some(value=>value.axiomType===S.DataPropertyRange));
});
test('Named RDF intersection definitions produce equivalence without replacing the named class',()=>{
 const model=parse('<owl:Class rdf:about="A"><owl:intersectionOf rdf:parseType="Collection"><owl:Class rdf:about="B"/><owl:Class rdf:about="C"/></owl:intersectionOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType===S.EquivalentClasses);assert(axiom?.axiomType===S.EquivalentClasses);assert.equal(E.structuralKey(axiom.classExpressions[0]),E.structuralKey(E.owlClass(ex+'A')));assert.equal(E.structuralKey(axiom.classExpressions[1]),E.structuralKey(E.objectIntersectionOf([E.owlClass(ex+'B'),E.owlClass(ex+'C')])));
});
test('each direct named-class enumeration becomes a separate equivalence and retains its consistency constraints',()=>{
 for(const parsingMode of ['strict','owlapi'] as const)for(const different of [false,true]){
  const graph=readRDFXML(doc('<owl:Class rdf:about="A"><owl:oneOf rdf:parseType="Collection"><owl:NamedIndividual rdf:about="i"/></owl:oneOf><owl:oneOf rdf:parseType="Collection"><owl:NamedIndividual rdf:about="j"/></owl:oneOf></owl:Class>'+(different?'<rdf:Description rdf:about="i"><owl:differentFrom rdf:resource="j"/></rdf:Description>':'')));
  const model=mapRDFToOWL(graph,{parsingMode});assert.equal(model.getAxioms().filter(value=>value.axiomType===S.EquivalentClasses).length,2);
  const reasoner=new Reasoner(model,{throwInconsistentOntologyException:false});try{assert.equal(reasoner.isConsistent(),!different);}finally{reasoner.dispose();}
 }
});
test('mixed direct named-class constructors remain separate axioms while anonymous ambiguity is rejected',()=>{
 const model=parse('<owl:Class rdf:about="A"><owl:intersectionOf rdf:parseType="Collection"><owl:Class rdf:about="B"/><owl:Class rdf:about="C"/></owl:intersectionOf><owl:unionOf rdf:parseType="Collection"><owl:Class rdf:about="D"/><owl:Class rdf:about="E"/></owl:unionOf><owl:complementOf rdf:resource="F"/></owl:Class>');
 const definitions=model.getAxioms().filter(value=>value.axiomType===S.EquivalentClasses);assert.equal(definitions.length,3);
 for(const expression of [E.objectIntersectionOf([E.owlClass(ex+'B'),E.owlClass(ex+'C')]),E.objectUnionOf([E.owlClass(ex+'D'),E.owlClass(ex+'E')]),E.objectComplementOf(E.owlClass(ex+'F'))])assert(definitions.some(value=>value.axiomType===S.EquivalentClasses&&value.classExpressions.some(item=>E.structuralKey(item)===E.structuralKey(expression))));
 assert.throws(()=>parse('<owl:Class rdf:nodeID="ambiguous"><owl:oneOf rdf:parseType="Collection"><owl:NamedIndividual rdf:about="i"/></owl:oneOf><owl:oneOf rdf:parseType="Collection"><owl:NamedIndividual rdf:about="j"/></owl:oneOf></owl:Class>'),/Expected one/);
});
test('annotations on each direct named-class definition stay with their original constructor triple',()=>{
 const model=parse('<owl:Class rdf:about="A"><owl:oneOf rdf:nodeID="first"/><owl:oneOf rdf:nodeID="second"/></owl:Class><rdf:Description rdf:nodeID="first"><rdf:first rdf:resource="i"/><rdf:rest rdf:resource="'+E.RDF_NS+'nil"/></rdf:Description><rdf:Description rdf:nodeID="second"><rdf:first rdf:resource="j"/><rdf:rest rdf:resource="'+E.RDF_NS+'nil"/></rdf:Description><owl:Axiom><owl:annotatedSource rdf:resource="A"/><owl:annotatedProperty rdf:resource="'+E.OWL_NS+'oneOf"/><owl:annotatedTarget rdf:nodeID="first"/><rdfs:comment>first only</rdfs:comment></owl:Axiom>');
 const definitions=model.getAxioms().filter(value=>value.axiomType===S.EquivalentClasses);assert.equal(definitions.length,2);assert.equal(definitions.filter(value=>value.annotations?.length===1).length,1);
 const annotated=definitions.find(value=>value.annotations?.length===1);assert(annotated?.axiomType===S.EquivalentClasses);assert(annotated.classExpressions.some(item=>E.structuralKey(item)===E.structuralKey(E.objectOneOf([E.namedIndividual(ex+'i')]))));
});
test('a named restriction remains an independent definition alongside direct class constructors',()=>{
 const model=parse('<owl:Class rdf:about="A"><owl:oneOf rdf:parseType="Collection"><owl:NamedIndividual rdf:about="i"/></owl:oneOf><owl:onProperty rdf:resource="r"/><owl:someValuesFrom rdf:resource="B"/></owl:Class>');
 const definitions=model.getAxioms().filter(value=>value.axiomType===S.EquivalentClasses);assert.equal(definitions.length,2);
 assert(definitions.some(value=>value.axiomType===S.EquivalentClasses&&value.classExpressions.some(item=>E.structuralKey(item)===E.structuralKey(E.objectSomeValuesFrom(E.objectProperty(ex+'r'),E.owlClass(ex+'B'))))));
});
test('Anonymous inverse properties stay property expressions and are not individuals',()=>{
 const model=parse('<owl:ObjectProperty rdf:about="r"/><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty><rdf:Description><owl:inverseOf rdf:resource="r"/></rdf:Description></owl:onProperty><owl:someValuesFrom rdf:resource="B"/></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(axiom?.axiomType===S.SubClassOf);assert.equal(E.structuralKey(axiom.superClass),E.structuralKey(E.objectSomeValuesFrom(E.objectInverseOf(E.objectProperty(ex+'r')),E.owlClass(ex+'B'))));assert(!model.getAxioms().some(value=>value.axiomType===S.ClassAssertion));
});
test('Qualified data cardinality consumes its range and keeps its original threshold',()=>{
 const model=parse('<owl:DatatypeProperty rdf:about="p"/><owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="p"/><owl:onDataRange rdf:resource="'+E.XSD_NS+'boolean"/><owl:qualifiedCardinality rdf:datatype="'+E.XSD_NS+'nonNegativeInteger">2</owl:qualifiedCardinality></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const axiom=model.getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(axiom?.axiomType===S.SubClassOf);assert.equal(E.structuralKey(axiom.superClass),E.structuralKey(E.dataExactCardinality(2,E.dataProperty(ex+'p'),E.datatype(E.XSD_NS+'boolean'))));
});
test('RDF ontology header, import declarations, version and annotations remain separate metadata',()=>{
 const model=parse('<owl:Ontology rdf:about="ontology"><owl:versionIRI rdf:resource="version"/><owl:imports rdf:resource="dependency"/><rdfs:label xml:lang="en">Name</rdfs:label></owl:Ontology>');assert.deepEqual(model.getOntologyID(),{ontologyIRI:ex+'ontology'});assert.equal(model.getVersionIRI(),ex+'version');assert.deepEqual(model.getImports(),[ex+'dependency']);assert.equal(model.getAnnotations().length,1);assert.equal(model.getAxioms().length,0);
});
test('Axiom annotations attach to their base axiom and retain nested annotation structure',()=>{
 const model=parse('<owl:Class rdf:about="A"><rdfs:subClassOf rdf:resource="B"/></owl:Class><owl:AnnotationProperty rdf:about="note"/><owl:Axiom rdf:nodeID="claim"><owl:annotatedSource rdf:resource="A"/><owl:annotatedProperty rdf:resource="'+E.RDFS_NS+'subClassOf"/><owl:annotatedTarget rdf:resource="B"/><ex:note>outer</ex:note></owl:Axiom><owl:Annotation><owl:annotatedSource rdf:nodeID="claim"/><owl:annotatedProperty rdf:resource="note"/><owl:annotatedTarget>outer</owl:annotatedTarget><rdfs:comment>nested</rdfs:comment></owl:Annotation>');
 const axiom=model.getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(axiom);assert.equal(axiom.annotations?.length,1);assert.equal(axiom.annotations?.[0]?.annotations?.length,1);assert(!model.getAxioms().some(value=>value.axiomType===S.AnnotationAssertion));
});
test('AllDisjointClasses carries its own annotation without a duplicate assertion on its blank node',()=>{
 const model=parse('<owl:AllDisjointClasses><owl:members rdf:parseType="Collection"><owl:Class rdf:about="A"/><owl:Class rdf:about="B"/></owl:members><rdfs:comment>claim</rdfs:comment></owl:AllDisjointClasses>');const axiom=model.getAxioms().find(value=>value.axiomType===S.DisjointClasses);assert(axiom);assert.equal(axiom.annotations?.length,1);assert(!model.getAxioms().some(value=>value.axiomType===S.AnnotationAssertion));
});
test('Negative data assertions infer a data property without introducing a positive assertion',()=>{
 const model=parse('<owl:NegativePropertyAssertion><owl:sourceIndividual rdf:resource="i"/><owl:assertionProperty rdf:resource="p"/><owl:targetValue rdf:datatype="'+E.XSD_NS+'integer">1</owl:targetValue></owl:NegativePropertyAssertion>');const axiom=model.getAxioms()[0];assert(axiom?.axiomType===S.NegativeDataPropertyAssertion);assert.equal(axiom.property.entityType,S.DataProperty);assert.equal(model.getAxioms().length,1);
});
test('Annotation property ranges may name datatypes without turning into data properties',()=>{
 const model=parse('<owl:AnnotationProperty rdf:about="note"><rdfs:range rdf:resource="'+E.XSD_NS+'string"/></owl:AnnotationProperty>');assert(model.getAxioms().some(value=>value.axiomType===S.AnnotationPropertyRange));assert(!model.getAxioms().some(value=>value.axiomType===S.DataPropertyRange));
});
test('Mapping rejects conflicting property kinds and unknown structural triples',()=>{
 assert.throws(()=>parse('<owl:ObjectProperty rdf:about="p"/><owl:DatatypeProperty rdf:about="p"/>'),OWLRDFMappingError);assert.throws(()=>parse('<owl:Class rdf:about="A"><owl:unknown rdf:resource="B"/></owl:Class>'),/Unsupported structural predicate/);
});
test('A cyclic expression and an orphan axiom annotation are explicit mapping errors',()=>{
 assert.throws(()=>parse('<owl:Class rdf:nodeID="x"><owl:complementOf rdf:nodeID="x"/></owl:Class>'),/Cyclic anonymous/);assert.throws(()=>parse('<owl:Axiom><owl:annotatedSource rdf:resource="A"/><owl:annotatedProperty rdf:resource="'+E.RDFS_NS+'subClassOf"/><owl:annotatedTarget rdf:resource="B"/></owl:Axiom>'),/base triple is missing/);
});
test('RDF equivalent datatype restrictions infer an undeclared named datatype before conversion',()=>{
 const model=parse('<rdf:Description rdf:about="Age"><owl:equivalentClass><rdfs:Datatype><owl:onDatatype rdf:resource="'+E.XSD_NS+'integer"/><owl:withRestrictions rdf:parseType="Collection"><rdf:Description><xsd:minInclusive xmlns:xsd="'+E.XSD_NS+'" rdf:datatype="'+E.XSD_NS+'integer">0</xsd:minInclusive></rdf:Description></owl:withRestrictions></rdfs:Datatype></owl:equivalentClass></rdf:Description>');
 const axiom=model.getAxioms().find(value=>value.axiomType===S.DatatypeDefinition);assert(axiom?.axiomType===S.DatatypeDefinition);assert.equal(axiom.datatype.iri,ex+'Age');assert.equal(E.structuralKey(axiom.dataRange),E.structuralKey(E.datatypeRestriction(E.datatype(E.XSD_NS+'integer'),[{facet:E.XSD_NS+'minInclusive',value:E.literal('0',E.XSD_NS+'integer')}])));
});
test('RDF datatype-kind inference propagates along equivalence without classifying ordinary class aliases as datatypes',()=>{
 const model=parse('<rdf:Description rdf:about="A"><owl:equivalentClass rdf:resource="B"/></rdf:Description><rdf:Description rdf:about="B"><owl:equivalentClass rdf:resource="'+E.XSD_NS+'integer"/></rdf:Description><owl:Class rdf:about="C"><owl:equivalentClass rdf:resource="D"/></owl:Class>');
 const definitions=model.getAxioms().filter(value=>value.axiomType===S.DatatypeDefinition);assert.equal(definitions.length,2);assert(model.getAxioms().some(value=>value.axiomType===S.EquivalentClasses));
});
test('RDF hasSelf uses XSD boolean whitespace without accepting false or non-XML whitespace',()=>{
 const restriction=(value:string)=>'<owl:Class rdf:about="A"><owl:equivalentClass><owl:Restriction><owl:onProperty rdf:resource="r"/><owl:hasSelf rdf:datatype="'+E.XSD_NS+'boolean">'+value+'</owl:hasSelf></owl:Restriction></owl:equivalentClass></owl:Class>';
 for(const value of [' true ','&#x9;1&#xA;']){const axiom=parse(restriction(value)).getAxioms().find(value=>value.axiomType===S.EquivalentClasses);assert(axiom?.axiomType===S.EquivalentClasses);assert(axiom.classExpressions.some(value=>value.type===S.ObjectHasSelf));}
 for(const value of ['false','0','True','&#xA0;true&#xA0;'])assert.throws(()=>parse(restriction(value)),/Invalid hasSelf/);
});
test('RDF ontology header compatibility preserves strict rejection and secondary annotation assertions',()=>{
 const graph=readRDFXML(doc('<owl:Ontology rdf:about="root"><rdfs:seeAlso rdf:resource="secondary"/><owl:versionIRI rdf:resource="root-v"/></owl:Ontology><owl:Ontology rdf:about="secondary"><rdfs:label>secondary</rdfs:label></owl:Ontology><owl:Class rdf:about="A"/>'));
 assert.throws(()=>mapRDFToOWL(graph),/Multiple ontology headers/);
 const model=mapRDFToOWL(graph,{parsingMode:'owlapi'});assert.equal(model.getOntologyID().ontologyIRI,ex+'root');assert.equal(model.getVersionIRI(),ex+'root-v');assert.equal(model.getAnnotations().length,1);assert(model.getAxioms().some(axiom=>axiom.axiomType===S.AnnotationAssertion&&axiom.subject===ex+'secondary'));
});
test('RDF OWLAPI header selection excludes annotation values except subjects of imports',()=>{
 const model=mapRDFToOWL(readRDFXML(doc('<owl:Ontology rdf:about="root"><rdfs:seeAlso rdf:resource="root"/><rdfs:seeAlso rdf:resource="other"/></owl:Ontology><owl:Ontology rdf:about="other"><owl:imports rdf:resource="dependency"/><owl:versionIRI rdf:resource="other-v"/></owl:Ontology>')),{parsingMode:'owlapi'});
 assert.equal(model.getOntologyID().ontologyIRI,ex+'other');assert.equal(model.getVersionIRI(),ex+'other-v');assert.deepEqual(model.getImports(),[ex+'dependency']);
});
test('RDF header compatibility does not manufacture an IRI for a selected anonymous header',()=>{
 const model=mapRDFToOWL(readRDFXML(doc('<owl:Ontology rdf:nodeID="anonymous"/><owl:Ontology rdf:about="named"/>')),{parsingMode:'owlapi'});assert.equal(model.getOntologyID().ontologyIRI,null);assert(model.getOntologyID().anonymousID);
});
test('RDF cardinality compatibility accepts integer lexical forms independently of literal datatype',()=>{
 const source=(lexical:string,type:string)=>readRDFXML(doc('<owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="r"/><owl:minCardinality rdf:datatype="'+E.XSD_NS+type+'">'+lexical+'</owl:minCardinality></owl:Restriction></rdfs:subClassOf></owl:Class>'));
 for(const type of ['decimal','string','integer']){assert.throws(()=>mapRDFToOWL(source('2',type)),/cardinality literal/);const model=mapRDFToOWL(source('2',type),{parsingMode:'owlapi'}),axiom=model.getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(axiom?.axiomType===S.SubClassOf&&axiom.superClass.type===S.ObjectMinCardinality);assert.equal(axiom.superClass.cardinality,2);}
 const zero=mapRDFToOWL(source('-0','nonNegativeInteger')).getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(zero?.axiomType===S.SubClassOf&&zero.superClass.type===S.ObjectMinCardinality);assert.equal(zero.superClass.cardinality,0);
 for(const lexical of ['1.5','-1','NaN','2147483648'])assert.throws(()=>mapRDFToOWL(source(lexical,'decimal'),{parsingMode:'owlapi'}),/cardinality literal/);
});
test('RDF legacy qualified cardinalities are consumed only in explicit OWLAPI mode',()=>{
 for(const data of [false,true])for(const tag of ['minCardinality','maxCardinality','cardinality']){
  const property=data?'<owl:DatatypeProperty rdf:about="p"/>':'<owl:ObjectProperty rdf:about="p"/>',on=data?'onDataRange':'onClass',filler=data?E.XSD_NS+'integer':ex+'B';
  const graph=readRDFXML(doc(property+'<owl:Class rdf:about="A"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="p"/><owl:'+tag+' rdf:datatype="'+E.XSD_NS+'nonNegativeInteger">2</owl:'+tag+'><owl:'+on+' rdf:resource="'+filler+'"/></owl:Restriction></rdfs:subClassOf></owl:Class>'));
  assert.throws(()=>mapRDFToOWL(graph),/Unmapped RDF triple/);
  const axiom=mapRDFToOWL(graph,{parsingMode:'owlapi'}).getAxioms().find(value=>value.axiomType===S.SubClassOf);assert(axiom?.axiomType===S.SubClassOf);assert(E.isObjectCardinality(axiom.superClass)||E.isDataCardinality(axiom.superClass));assert.equal(E.iriString(E.cardinalityFiller(axiom.superClass,data)),filler);
 }
});
