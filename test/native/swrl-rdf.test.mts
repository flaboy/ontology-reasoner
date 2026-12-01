import {Semantic as S} from '../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as E from '../../lib/owl/OWLExpressions.mjs';
import {readRDFXML,RDFGraph} from '../../lib/owl/RDFXML.mjs';
import {mapRDFToOWL,OWLRDFMappingError} from '../../lib/owl/OWLRDF.mjs';
import {isRule} from '../../lib/structural/normalization-model.mjs';
import {SWRLVariable} from '../../lib/owl/SWRLModel.mjs';
import {Reasoner} from '../../lib/reasoner/Reasoner.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {readRDFXML as publicReadRDFXML,mapRDFToOWL as publicMapRDFToOWL,createReasoner as publicCreateReasoner} from '@flaboy/ontology-reasoner';
const ex='https://example.org/swrl/',swrl='http://www.w3.org/2003/11/swrl#';
const doc=(body:string)=>'<rdf:RDF xmlns:rdf="'+E.RDF_NS+'" xmlns:rdfs="'+E.RDFS_NS+'" xmlns:owl="'+E.OWL_NS+'" xmlns:swrl="'+swrl+'" xmlns:ruleml="'+swrl+'" xmlns:ex="'+ex+'" xml:base="'+ex+'">'+body+'</rdf:RDF>';
const parse=(body:string)=>mapRDFToOWL(readRDFXML(doc(body),{blankNodeScope:'swrl-test'}));
const variables='<swrl:Variable rdf:about="x"/><swrl:Variable rdf:about="y"/><swrl:Variable rdf:about="z"/>';
const arg=(index:number,value:string)=>'<swrl:argument'+index+' rdf:resource="'+value+'"/>';
const classAtom=(predicate:string,value:string)=>'<swrl:ClassAtom><swrl:classPredicate rdf:resource="'+predicate+'"/>'+arg(1,value)+'</swrl:ClassAtom>';
const roleAtom=(predicate:string,a:string,b:string)=>'<swrl:IndividualPropertyAtom><swrl:propertyPredicate rdf:resource="'+predicate+'"/>'+arg(1,a)+arg(2,b)+'</swrl:IndividualPropertyAtom>';
const dataAtom=(predicate:string,a:string,b:string)=>'<swrl:DatavaluedPropertyAtom><swrl:propertyPredicate rdf:resource="'+predicate+'"/>'+arg(1,a)+b+'</swrl:DatavaluedPropertyAtom>';
const rule=(body:string,head:string,namespace='swrl',annotations='')=>'<'+namespace+':Imp><'+namespace+':body rdf:parseType="Collection">'+body+'</'+namespace+':body><'+namespace+':head rdf:parseType="Collection">'+head+'</'+namespace+':head>'+annotations+'</'+namespace+':Imp>';
test('SWRL RDF maps the W3C parent/sibling/sex rule to executable native rules',()=>{
 const model=parse(variables+rule(roleAtom('hasParent','x','y')+roleAtom('hasSibling','y','z')+roleAtom('hasSex','z','male'),roleAtom('hasUncle','x','z'),'ruleml')+'<owl:NamedIndividual rdf:about="child"><ex:hasParent rdf:resource="parent"/></owl:NamedIndividual><owl:NamedIndividual rdf:about="parent"><ex:hasSibling rdf:resource="uncle"/></owl:NamedIndividual><owl:NamedIndividual rdf:about="uncle"><ex:hasSex rdf:resource="male"/></owl:NamedIndividual>');
 const rules=model.getAxioms().filter(isRule);assert.equal(rules.length,1);assert.equal(rules[0]?.body.length,3);assert.equal(rules[0]?.head.length,1);
 assert(!model.getAxioms().some(axiom=>'axiomType'in axiom&&axiom.axiomType===S.ClassAssertion));
 const reasoner=new Reasoner(model);try{assert(reasoner.isConsistent());assert(reasoner.hasObjectPropertyRelationship(E.namedIndividual(ex+'child'),E.objectProperty(ex+'hasUncle'),E.namedIndividual(ex+'uncle')));assert(!reasoner.hasObjectPropertyRelationship(E.namedIndividual(ex+'parent'),E.objectProperty(ex+'hasUncle'),E.namedIndividual(ex+'child')));}finally{reasoner.dispose();}
});
test('SWRL RDF class rules preserve rule annotations and variable identity',()=>{
 const model=parse(variables+rule(classAtom('A','x'),classAtom('B','x'),'swrl','<rdfs:comment xml:lang="en">classification</rdfs:comment>')+'<owl:NamedIndividual rdf:about="i"><rdf:type rdf:resource="A"/></owl:NamedIndividual>');
 const mapped=model.getAxioms().find(isRule);assert(mapped);assert.equal(mapped.body[0]?.type,'ClassAtom');const atom=mapped.body[0];assert(atom?.type==='ClassAtom');assert(atom.arg instanceof SWRLVariable);assert.equal(atom.arg.name,ex+'x');
 const annotations='annotations'in mapped?mapped.annotations:undefined;assert(Array.isArray(annotations));assert.equal(annotations.length,1);assert(!model.getAxioms().some(axiom=>'axiomType'in axiom&&axiom.axiomType===S.AnnotationAssertion));
 const reasoner=new Reasoner(model);try{assert(reasoner.hasType(E.namedIndividual(ex+'i'),E.owlClass(ex+'B'),false));}finally{reasoner.dispose();}
});
test('SWRL RDF infers data property categories and copies literal values through rules',()=>{
 const model=parse(variables+rule(dataAtom('age','x',arg(2,'y')),dataAtom('ageCopy','x',arg(2,'y')))+'<owl:NamedIndividual rdf:about="i"><ex:age rdf:datatype="'+E.XSD_NS+'integer">42</ex:age></owl:NamedIndividual>');const mapped=model.getAxioms().find(isRule);assert(mapped);assert.equal(mapped.body[0]?.type,'DataPropertyAtom');
 const reasoner=new Reasoner(model);try{assert(reasoner.hasDataPropertyRelationship(E.namedIndividual(ex+'i'),E.dataProperty(ex+'ageCopy'),E.literal('42',E.XSD_NS+'integer')));assert(!reasoner.hasDataPropertyRelationship(E.namedIndividual(ex+'i'),E.dataProperty(ex+'ageCopy'),E.literal('43',E.XSD_NS+'integer')));assert.equal(reasoner.getDataPropertyValues(E.namedIndividual(ex+'i'),E.dataProperty(ex+'ageCopy')).size,0);}finally{reasoner.dispose();}
});
test('SWRL RDF maps literal data range arguments without hiding the engine support boundary',()=>{
 const atom='<swrl:DataRangeAtom><swrl:dataRange rdf:resource="'+E.XSD_NS+'integer"/><swrl:argument1 rdf:datatype="'+E.XSD_NS+'integer">2</swrl:argument1></swrl:DataRangeAtom>';
 const model=parse(rule(atom,classAtom('Selected','i'))),mapped=model.getAxioms().find(isRule);assert(mapped);assert.equal(mapped.body[0]?.type,'DataRangeAtom');assert.throws(()=>new Reasoner(model),/data range with an argument/);
});
test('SWRL RDF data range variables and grounded data facts reach the actual reasoner',()=>{
 const atom='<swrl:DataRangeAtom><swrl:dataRange rdf:resource="'+E.XSD_NS+'integer"/>'+arg(1,'y')+'</swrl:DataRangeAtom>';
 const model=parse(variables+rule('',dataAtom('age','i','<swrl:argument2 rdf:datatype="'+E.XSD_NS+'integer">2</swrl:argument2>'))+rule(dataAtom('age','x',arg(2,'y'))+atom,classAtom('Selected','x')));
 const reasoner=new Reasoner(model);try{assert(reasoner.hasType(E.namedIndividual(ex+'i'),E.owlClass(ex+'Selected'),false));assert.equal(reasoner.getDataPropertyValues(E.namedIndividual(ex+'i'),E.dataProperty(ex+'age')).size,1);}finally{reasoner.dispose();}
});
test('SWRL RDF maps equality and inequality to native atom kinds',()=>{
 const eq='<swrl:SameIndividualAtom>'+arg(1,'x')+arg(2,'y')+'</swrl:SameIndividualAtom>',neq='<swrl:DifferentIndividualsAtom>'+arg(1,'x')+arg(2,'z')+'</swrl:DifferentIndividualsAtom>';
 const mapped=parse(variables+rule(eq+neq,classAtom('A','x'))).getAxioms().find(isRule);assert(mapped);assert.deepEqual(mapped.body.map(atom=>atom.type),['SameAsAtom','DifferentFromAtom']);
});
test('SWRL RDF accepts complex OWL class predicates without treating their syntax as facts',()=>{
 const atom='<swrl:ClassAtom><swrl:classPredicate><owl:Class><owl:intersectionOf rdf:parseType="Collection"><owl:Class rdf:about="A"/><owl:Class rdf:about="B"/></owl:intersectionOf></owl:Class></swrl:classPredicate>'+arg(1,'x')+'</swrl:ClassAtom>';
 const mapped=parse(variables+rule(atom,classAtom('C','x'))).getAxioms().find(isRule);assert(mapped);const body=mapped.body[0];assert(body?.type==='ClassAtom');assert.equal(body.classExpression.type,S.ObjectIntersectionOf);
});
test('SWRL RDF maps ordered built-in arguments, while the HermiT-compatible engine explicitly rejects execution',()=>{
 const builtIn='<swrl:BuiltinAtom><swrl:builtin rdf:resource="http://www.w3.org/2003/11/swrlb#greaterThan"/><swrl:arguments><rdf:Description><rdf:first rdf:resource="y"/><rdf:rest><rdf:Description><rdf:first rdf:datatype="'+E.XSD_NS+'integer">18</rdf:first><rdf:rest rdf:resource="'+E.RDF_NS+'nil"/></rdf:Description></rdf:rest></rdf:Description></swrl:arguments></swrl:BuiltinAtom>';
 const model=parse(variables+rule(dataAtom('age','x',arg(2,'y'))+builtIn,classAtom('Adult','x')));const mapped=model.getAxioms().find(isRule);assert(mapped);const atom=mapped.body[1];assert(atom?.type==='BuiltInAtom');assert.equal(atom.args.length,2);assert(atom.args[0] instanceof SWRLVariable);assert.equal(E.structuralKey(atom.args[1]),E.structuralKey(E.literal('18',E.XSD_NS+'integer')));assert.throws(()=>new Reasoner(model),/built-in atoms are not supported/);
});
test('SWRL RDF rejects conflicting inferred object/data property categories',()=>{
 assert.throws(()=>parse(variables+rule(roleAtom('p','x','y'),dataAtom('p','x',arg(2,'y')))),/Conflicting property kinds/);
});
test('SWRL RDF rejects literals in individual positions and non-variable resources in data positions',()=>{
 assert.throws(()=>parse(rule('',classAtom('A','i').replace(arg(1,'i'),'<swrl:argument1>literal</swrl:argument1>'))),OWLRDFMappingError);
 assert.throws(()=>parse(variables+rule(dataAtom('p','x',arg(2,'i')),classAtom('A','x'))),OWLRDFMappingError);
});
test('SWRL RDF requires exactly one atom type, predicate and each positional argument',()=>{
 for(const atom of [classAtom('A','x').replace(arg(1,'x'),''),classAtom('A','x').replace(arg(1,'x'),arg(1,'x')+arg(1,'y')),classAtom('A','x').replace('<swrl:classPredicate rdf:resource="A"/>',''),classAtom('A','x').replace('</swrl:ClassAtom>','<rdf:type rdf:resource="'+swrl+'DataRangeAtom"/></swrl:ClassAtom>')])assert.throws(()=>parse(variables+rule(atom,classAtom('B','x'))),OWLRDFMappingError);
});
test('SWRL RDF rejects malformed or cyclic lists, unconsumed syntax and orphan atoms',()=>{
 assert.throws(()=>parse('<swrl:Imp><swrl:body rdf:nodeID="loop"/><swrl:head rdf:resource="'+E.RDF_NS+'nil"/></swrl:Imp><rdf:Description rdf:nodeID="loop"><rdf:first><swrl:ClassAtom><swrl:classPredicate rdf:resource="A"/>'+arg(1,'i')+'</swrl:ClassAtom></rdf:first><rdf:rest rdf:nodeID="loop"/></rdf:Description>'),/Cyclic RDF list/);
 assert.throws(()=>parse(classAtom('A','i')),OWLRDFMappingError);
 assert.throws(()=>parse(variables+rule(classAtom('A','x').replace('</swrl:ClassAtom>','<swrl:argument2 rdf:resource="y"/></swrl:ClassAtom>'),classAtom('B','x'))),OWLRDFMappingError);
 assert.throws(()=>parse('<swrl:Imp><swrl:head rdf:resource="'+E.RDF_NS+'nil"/></swrl:Imp>'),OWLRDFMappingError);
});
test('SWRL RDF variable declarations require named IRIs and never become class assertions',()=>{
 assert.equal(parse(variables).getAxioms().length,0);assert.throws(()=>parse('<swrl:Variable rdf:nodeID="anonymous"/>'),OWLRDFMappingError);
});
test('SWRL RDF supports typed AtomList nodes and preserves empty head and body',()=>{
 const graph=new RDFGraph(),named=(value:string)=>({termType:'NamedNode' as const,value}),blank=(value:string)=>({termType:'BlankNode' as const,value});
 graph.add(blank('r'),named(E.RDF_NS+'type'),named(swrl+'Imp'));graph.add(blank('r'),named(swrl+'body'),named(E.RDF_NS+'nil'));graph.add(blank('r'),named(swrl+'head'),named(E.RDF_NS+'nil'));graph.add(named(E.RDF_NS+'nil'),named(E.RDF_NS+'type'),named(swrl+'AtomList'));
 const mapped=mapRDFToOWL(graph).getAxioms().find(isRule);assert(mapped);assert.equal(mapped.body.length,0);assert.equal(mapped.head.length,0);
});
test('SWRL empty heads constrain matching named individuals rather than silently dropping the rule',()=>{
 for(const asserted of [false,true]){
  const model=parse(variables+rule(classAtom('A','x'),'')+(asserted?'<owl:NamedIndividual rdf:about="i"><rdf:type rdf:resource="A"/></owl:NamedIndividual>':''));
  const reasoner=new Reasoner(model,{throwInconsistentOntologyException:false});try{assert.equal(reasoner.isConsistent(),!asserted);}finally{reasoner.dispose();}
 }
});
test('SWRL an empty body and empty head express a contradiction',()=>{
 const reasoner=new Reasoner(parse(rule('','')),{throwInconsistentOntologyException:false});try{assert.equal(reasoner.isConsistent(),false);}finally{reasoner.dispose();}
});
test('SWRL empty-head rules retain DL-safe guards for anonymous existential witnesses',()=>{
 const model=parse(variables+rule(classAtom('A','x'),'')+'<owl:Class rdf:about="'+E.OWL_NS+'Thing"><rdfs:subClassOf><owl:Restriction><owl:onProperty rdf:resource="r"/><owl:someValuesFrom rdf:resource="A"/></owl:Restriction></rdfs:subClassOf></owl:Class>');
 const reasoner=new Reasoner(model);try{assert(reasoner.isConsistent());}finally{reasoner.dispose();}
});
test('SWRL rule annotations infer annotation properties without manufacturing assertions',()=>{
 const model=parse(variables+rule(classAtom('A','x'),classAtom('B','x'),'swrl','<ex:note>claim</ex:note>'));
 const mapped=model.getAxioms().find(value=>'body'in value);assert(mapped);assert.equal(mapped.annotations?.[0]?.property,ex+'note');assert.equal(model.getAxioms().length,1);
});
test('The public TypeScript RDF entry points consume the byte-pinned W3C SWRL example',()=>{
 const bytes=readFileSync(new URL('../fixtures/swrl-w3c-example6.1-1.owl',import.meta.url));
 const provenance:unknown=JSON.parse(readFileSync(new URL('../fixtures/swrl-w3c-source.json',import.meta.url),'utf8'));
 assert(provenance!==null&&typeof provenance==='object'&&'sha256'in provenance);assert.equal(createHash('sha256').update(bytes).digest('hex'),provenance.sha256);
 const documentIRI='https://www.w3.org/submissions/SWRL/example6.1-1.owl',graph=publicReadRDFXML(bytes.toString('utf8'),{documentIRI}),model=publicMapRDFToOWL(graph);
 const mapped=model.getAxioms().find(isRule);assert(mapped);assert.equal(mapped.body.length,3);assert.equal(mapped.head.length,1);assert.deepEqual(model.getImports(),['http://www.w3.org/2003/11/swrl']);
 const ontology=[...model.getAxioms(),E.objectPropertyAssertion(E.objectProperty('http://example.org/example-ont#hasParent'),E.namedIndividual('urn:W3C:child'),E.namedIndividual('urn:W3C:parent')),E.objectPropertyAssertion(E.objectProperty('http://example.org/example-ont#hasSibling'),E.namedIndividual('urn:W3C:parent'),E.namedIndividual('urn:W3C:uncle')),E.objectPropertyAssertion(E.objectProperty('http://example.org/example-ont#hasSex'),E.namedIndividual('urn:W3C:uncle'),E.namedIndividual(documentIRI+'#male'))];
 const reasoner=publicCreateReasoner(ontology);try{assert(reasoner.hasObjectPropertyRelationship(E.namedIndividual('urn:W3C:child'),E.objectProperty('http://example.org/example-ont#hasUncle'),E.namedIndividual('urn:W3C:uncle')));}finally{reasoner.dispose();}
});
