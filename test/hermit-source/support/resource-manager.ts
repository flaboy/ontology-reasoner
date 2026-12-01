import {semanticName} from '../../../lib/owl/SemanticVocabulary.mjs';
import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
import {readXMLDocument} from '../../../lib/owl/XMLDocument.mjs';
import {readOWLXMLDeclarations} from '../../../lib/owl/OWLXML.mjs';
// Source ontology manager: offline IRI mapping, cyclic imports and owned models.
// Model construction never invokes a reasoner or fills expected results.
import {readFileSync} from 'node:fs';
import {readRDFXML,RDF_NAMESPACE} from '../../../lib/owl/RDFXML.mjs';
import type {RDFGraph} from '../../../lib/owl/RDFXML.mjs';
import {mapRDFToOWL} from '../../../lib/owl/OWLRDF.mjs';
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {externalAxiom} from '../../../lib/owl/ExternalOntology.mjs';
import {modelForFunctionalDocument} from './functional-model.ts';
import type {SourceModel} from './functional-model.ts';
import {FixtureOntology} from './fixture-ontology.ts';
interface ResourceDocument {readonly physicalIRI:string;readonly graph?:RDFGraph;readonly model?:SourceModel;readonly imports:string[]}
export class SourceResourceManager {
 readonly #mapping=new Map<string,string>();readonly #documents=new Map<string,ResourceDocument>();readonly #models=new Map<string,FixtureOntology>();
 readonly #reader:(physicalIRI:string)=>string;
 constructor(reader:(physicalIRI:string)=>string=physicalIRI=>readFileSync(new URL(physicalIRI),'utf8')){this.#reader=reader;}
 register(logicalIRI:string,physicalIRI:string):void{const existing=this.#mapping.get(logicalIRI);if(existing!==undefined&&existing!==physicalIRI)throw new Error('Conflicting source IRI mapping');this.#mapping.set(logicalIRI,physicalIRI);}
 getOntologies():Set<FixtureOntology>{return new Set(this.#models.values());}
 clear():void{this.#mapping.clear();this.#documents.clear();this.#models.clear();}
 load(logicalOrPhysicalIRI:string):FixtureOntology {
  const newDocuments:string[]=[];
  const physical=(iri:string):string=>{const mapped=this.#mapping.get(iri);if(mapped)return mapped;if(iri.startsWith('file:'))return iri;throw new Error('Unmapped source import IRI '+iri);};
  const collect=(iri:string):string=>{
   const location=physical(iri);if(this.#documents.has(location))return location;
   const source=this.#reader(location);let document:ResourceDocument;
   const xmlRoot=/^\s*</.test(source)?readXMLDocument(source,{documentIRI:location}):undefined;
   if(xmlRoot?.namespaceURI===E.OWL_NS&&xmlRoot.localName==='Ontology'){const model=readOWLXMLDeclarations(source,{documentIRI:location});document={physicalIRI:location,model,imports:model.getImports()};
   }else if(/^\s*</.test(source)){
    const graph=readRDFXML(source,{documentIRI:location,parsingMode:'owlapi'}),imports:string[]=[];
    for(const triple of graph.triples())if(triple.predicate.value===E.OWL_NS+'imports'){if(triple.object.termType!=='NamedNode')throw new Error('Invalid source import');imports.push(triple.object.value);}
    document={physicalIRI:location,graph,imports};
   }else {const model=modelForFunctionalDocument(source,location);document={physicalIRI:location,model,imports:model.getImports?.()??[]};}
   this.#documents.set(location,document);newDocuments.push(location);
   for(const imported of document.imports)collect(imported);return location;
  };
  let root:string;
  try{root=collect(logicalOrPhysicalIRI);}catch(error){for(const location of newDocuments)this.#documents.delete(location);throw error;}
  const objectProperties=new Set<string>(),dataProperties=new Set<string>(),annotationProperties=new Set<string>(),datatypes=new Set<string>();
  const declare=(kind:string,iri:string):void=>{if(kind==='ObjectProperty')objectProperties.add(iri);else if(kind==='DataProperty')dataProperties.add(iri);else if(kind==='AnnotationProperty')annotationProperties.add(iri);else if(kind==='Datatype')datatypes.add(iri);};
  const closure=new Set<string>();const visit=(location:string):void=>{if(closure.has(location))return;closure.add(location);const document=this.#documents.get(location);if(!document)throw new Error('Missing source import document');for(const imported of document.imports)visit(physical(imported));};visit(root);
  for(const location of closure){const document=this.#documents.get(location);if(!document)throw new Error('Missing source document');
   if(document.graph){for(const triple of document.graph.triples())if(triple.subject.termType==='NamedNode'&&triple.predicate.value===RDF_NAMESPACE+'type'&&triple.object.termType==='NamedNode'){
    const types:Readonly<Record<string,string>>={[E.OWL_NS+'ObjectProperty']:'ObjectProperty',[E.OWL_NS+'DatatypeProperty']:'DataProperty',[E.OWL_NS+'AnnotationProperty']:'AnnotationProperty',[E.RDFS_NS+'Datatype']:'Datatype',[E.OWL_NS+'Datatype']:'Datatype'};const kind=types[triple.object.value];if(kind)declare(kind,triple.subject.value);
   }}else if(document.model)for(const value of document.model.getAxioms()){const axiom=externalAxiom(value);if('axiomType'in axiom&&axiom.axiomType===OWLCode.Declaration)declare(semanticName(axiom.entity.entityType),axiom.entity.iri);}
  }
  const pending=new Map<string,FixtureOntology>();
  try{
   for(const [location,document]of this.#documents)if(!this.#models.has(location)){
    const model=document.model??(document.graph?mapRDFToOWL(document.graph,{objectProperties,dataProperties,annotationProperties,datatypes,parsingMode:'owlapi'}):undefined);if(!model)throw new Error('Missing source document model');pending.set(location,new FixtureOntology(model));
   }
   for(const [location,model]of pending)this.#models.set(location,model);
   for(const [location,document]of this.#documents){const model=this.#models.get(location);if(!model)throw new Error('Missing imported source model');model.setImportedOntologies(document.imports.map(iri=>{const imported=this.#models.get(physical(iri));if(!imported)throw new Error('Missing source import closure member');return imported;}));}
  }catch(error){for(const location of newDocuments){this.#documents.delete(location);this.#models.delete(location);}throw error;}
  for(const [location,model]of this.#models){const names=[model.getOntologyID().ontologyIRI,model.getVersionIRI()];for(const name of names)if(name&&!this.#mapping.has(name))this.#mapping.set(name,location);}
  const model=this.#models.get(root);if(!model)throw new Error('Missing source ontology root');return model;
 }
}
