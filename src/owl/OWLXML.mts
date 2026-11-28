// OWL/XML ontology headers, prefixes, imports and entity declarations.
// Other axiom constructors are rejected; this is not a complete OWL/XML parser.
import * as E from './OWLExpressions.mjs';
import {readXMLDocument,xmlAttribute,xmlElements,xmlText,resolveXMLIRI} from './XMLDocument.mjs';
import type {XMLElement,XMLReadOptions} from './XMLDocument.mjs';
import type {NormalizationAxiom,OntologyDocument,NormalizationEntity} from '../structural/normalization-model.mjs';
export interface DeclarationXMLDocument extends OntologyDocument {
 getAxioms():NormalizationAxiom<'Declaration'>[];
 getOntologyID():{ontologyIRI:string|null;anonymousID?:string};
 getImports():string[];getVersionIRI():string|null;getAnnotations():E.OWLAnnotation[];
}
export function readOWLXMLDeclarations(input:string,options:XMLReadOptions={}):DeclarationXMLDocument{
 const root=readXMLDocument(input,options);if(root.namespaceURI!==E.OWL_NS||root.localName!=='Ontology')throw new SyntaxError('OWL/XML ontology element required');
 const prefixes=new Map<string,string>(),axioms:NormalizationAxiom<'Declaration'>[]=[],imports:string[]=[];
 const attr=(element:XMLElement,name:string)=>xmlAttribute(element,'',name);
 const ontologyValue=attr(root,'ontologyIRI'),versionValue=attr(root,'versionIRI'),ontologyIRI=ontologyValue===null?null:resolveXMLIRI(ontologyValue,root.baseIRI),versionIRI=versionValue===null?null:resolveXMLIRI(versionValue,root.baseIRI),anonymousID=ontologyIRI===null?'urn:ontology-reasoner:xml:'+crypto.randomUUID():undefined;
 const children=xmlElements(root);
 for(const child of children)if(child.namespaceURI===E.OWL_NS&&child.localName==='Prefix'){
  const name=attr(child,'name'),iri=attr(child,'IRI');if(name===null||iri===null||xmlElements(child).length||xmlText(child).trim())throw new SyntaxError('Malformed OWL/XML prefix');const key=name.replace(/:$/,'');if(prefixes.has(key)&&prefixes.get(key)!==iri)throw new SyntaxError('Conflicting OWL/XML prefix');prefixes.set(key,iri);
 }
 for(const child of children){
  if(child.namespaceURI!==E.OWL_NS)throw new SyntaxError('Foreign OWL/XML element');
  if(child.localName==='Prefix')continue;
  if(child.localName==='Import'){if(xmlElements(child).length)throw new SyntaxError('Malformed OWL/XML import');imports.push(resolveXMLIRI(xmlText(child).trim(),child.baseIRI));continue;}
  if(child.localName!=='Declaration')throw new SyntaxError('Unsupported OWL/XML axiom '+child.localName);
  const entities=xmlElements(child);if(entities.length!==1||child.children.some(value=>typeof value==='string'&&value.trim()))throw new SyntaxError('Malformed OWL/XML declaration');const entity=entities[0]!;
  if(entity.namespaceURI!==E.OWL_NS||xmlElements(entity).length||xmlText(entity).trim())throw new SyntaxError('Malformed OWL/XML entity');
  const full=attr(entity,'IRI'),abbreviated=attr(entity,'abbreviatedIRI');if((full===null)===(abbreviated===null))throw new SyntaxError('Exactly one OWL/XML entity IRI required');
  let iri:string;
  if(full!==null)iri=resolveXMLIRI(full,entity.baseIRI);else{const value=abbreviated!,colon=value.indexOf(':');if(colon<0)throw new SyntaxError('Invalid abbreviated IRI');const prefix=prefixes.get(value.slice(0,colon));if(prefix===undefined)throw new SyntaxError('Unknown OWL/XML prefix');iri=prefix+value.slice(colon+1);}
  let value:NormalizationEntity;
  switch(entity.localName){case 'Class':value=E.owlClass(iri);break;case 'ObjectProperty':value=E.objectProperty(iri);break;case 'DataProperty':value=E.dataProperty(iri);break;case 'Datatype':value=E.datatype(iri);break;case 'NamedIndividual':value=E.namedIndividual(iri);break;case 'AnnotationProperty':value=new E.OWLEntity(iri,'AnnotationProperty');break;default:throw new SyntaxError('Unsupported OWL/XML entity kind');}
  axioms.push({axiomType:'Declaration',entity:value});
 }
 const unique=[...new Map(axioms.map(axiom=>[E.structuralKey(axiom),axiom])).values()];
 return {getAxioms:()=>unique.slice(),getOntologyID:()=>({ontologyIRI,...(anonymousID===undefined?{}:{anonymousID})}),getImports:()=>imports.slice(),getVersionIRI:()=>versionIRI,getAnnotations:()=>[]};
}
