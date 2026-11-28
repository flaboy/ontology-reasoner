// RDF/XML graph construction. OWL mapping is a separate typed conversion step.
import {readXMLDocument,xmlAttribute,xmlElements,xmlText,serializeXML,resolveXMLIRI,isXMLNCName,XML_NAMESPACE} from './XMLDocument.mjs';
import type {XMLElement,XMLReadOptions} from './XMLDocument.mjs';
export const RDF_NAMESPACE='http://www.w3.org/1999/02/22-rdf-syntax-ns#';
export const XSD_STRING='http://www.w3.org/2001/XMLSchema#string';
export interface RDFNamedNode {readonly termType:'NamedNode';readonly value:string}
export interface RDFBlankNode {readonly termType:'BlankNode';readonly value:string}
export interface RDFLiteral {readonly termType:'Literal';readonly value:string;readonly datatype:string;readonly language:string}
export type RDFResource=RDFNamedNode|RDFBlankNode;
export type RDFTerm=RDFResource|RDFLiteral;
export interface RDFTriple {readonly subject:RDFResource;readonly predicate:RDFNamedNode;readonly object:RDFTerm}
export const rdfTermKey=(term:RDFTerm):string=>JSON.stringify(term.termType==='Literal'?[term.termType,term.value,term.datatype,term.language]:[term.termType,term.value]);
export class RDFGraph {
 readonly #triples=new Map<string,RDFTriple>();
 readonly #subjects=new Map<string,Map<string,RDFTriple[]>>();
 add(subject:RDFResource,predicate:RDFNamedNode,object:RDFTerm):void {
  const key=JSON.stringify([rdfTermKey(subject),predicate.value,rdfTermKey(object)]);if(this.#triples.has(key))return;
  const triple={subject,predicate,object};this.#triples.set(key,triple);let byPredicate=this.#subjects.get(rdfTermKey(subject));if(!byPredicate){byPredicate=new Map();this.#subjects.set(rdfTermKey(subject),byPredicate);}let values=byPredicate.get(predicate.value);if(!values){values=[];byPredicate.set(predicate.value,values);}values.push(triple);
 }
 get size():number{return this.#triples.size;}
 triples():IterableIterator<RDFTriple>{return this.#triples.values();}
 objects(subject:RDFResource,predicate:string):RDFTerm[]{return (this.#subjects.get(rdfTermKey(subject))?.get(predicate)??[]).map(triple=>triple.object);}
 properties(subject:RDFResource):ReadonlyMap<string,readonly RDFTriple[]>{return this.#subjects.get(rdfTermKey(subject))??new Map();}
}
export interface RDFXMLReadOptions extends XMLReadOptions {
 readonly blankNodeScope?:string;
 /** Strict RDF/XML by default; owlapi preserves the source loader's permissive rdf:ID handling. */
 readonly parsingMode?:'strict'|'owlapi';
}
export function readRDFXML(source:string,options:RDFXMLReadOptions={}):RDFGraph {
 const root=readXMLDocument(source,options),graph=new RDFGraph(),scope=options.blankNodeScope??crypto.randomUUID(),blankLabels=new Map<string,RDFBlankNode>(),ids=new Set<string>();let sequence=0;
 const fail=(message:string):never=>{throw new SyntaxError('RDF/XML: '+message);};
 const named=(value:string):RDFNamedNode=>{if(!/^[A-Za-z][A-Za-z0-9+.-]*:/.test(value)||/[\u0000-\u0020<>"{}|^`\\]/.test(value))return fail('Invalid RDF IRI');return {termType:'NamedNode',value};};
 const rdf=(localName:string)=>named(RDF_NAMESPACE+localName);
 const blank=():RDFBlankNode=>({termType:'BlankNode',value:scope+':generated:'+sequence++});
 const nodeLabel=(label:string):RDFBlankNode=>{if(!isXMLNCName(label))return fail('Invalid rdf:nodeID');let node=blankLabels.get(label);if(!node){node={termType:'BlankNode',value:scope+':label:'+label};blankLabels.set(label,node);}return node;};
 const resolve=(reference:string,node:XMLElement):RDFNamedNode=>{try{return named(resolveXMLIRI(reference,node.baseIRI));}catch(error){if(error instanceof SyntaxError)throw error;return fail('Unresolvable RDF resource IRI');}};
 const rdfID=(id:string,node:XMLElement):RDFNamedNode=>{
  if(options.parsingMode!=='owlapi'&&!isXMLNCName(id))return fail('Invalid rdf:ID');
  const value=resolve('#'+id,node),key=JSON.stringify([id,node.baseIRI]);
  if(options.parsingMode!=='owlapi'&&ids.has(key))return fail('Duplicate rdf:ID');
  ids.add(key);return value;
 };
 const attribute=(node:XMLElement,name:string)=>xmlAttribute(node,RDF_NAMESPACE,name);
 const literal=(value:string,node:XMLElement,datatype:string|null=null):RDFLiteral=>({termType:'Literal',value,datatype:datatype??(node.language?RDF_NAMESPACE+'langString':XSD_STRING),language:datatype===null?(node.language??'').toLowerCase():''});
 const nonWhitespace=(node:XMLElement):boolean=>node.children.some(child=>typeof child==='string'&&/[^\t\n\r ]/.test(child));
 const coreNames=new Set(['RDF','ID','about','parseType','resource','nodeID','datatype','aboutEach','aboutEachPrefix','bagID']);
 function nodeSubject(node:XMLElement):RDFResource {
  const about=attribute(node,'about'),id=attribute(node,'ID'),label=attribute(node,'nodeID');if([about,id,label].filter(value=>value!==null).length>1)return fail('Conflicting RDF subject attributes');
  if(about!==null)return resolve(about,node);if(id!==null)return rdfID(id,node);if(label!==null)return nodeLabel(label);return blank();
 }
 function attributes(node:XMLElement,subject:RDFResource,excluded:ReadonlySet<string>):void {
  for(const item of node.attributes){if(item.namespaceURI===XML_NAMESPACE)continue;if(item.namespaceURI===RDF_NAMESPACE&&excluded.has(item.localName))continue;if(!item.namespaceURI)return fail('Unqualified RDF property attribute');
   if(item.namespaceURI===RDF_NAMESPACE&&item.localName==='type'){graph.add(subject,rdf('type'),resolve(item.value,node));continue;}
   if(item.namespaceURI===RDF_NAMESPACE&&(coreNames.has(item.localName)||item.localName==='Description'||item.localName==='li'||item.localName==='bagID'))return fail('Invalid RDF property attribute');
   graph.add(subject,named(item.namespaceURI+item.localName),literal(item.value,node));
  }
 }
 function nodeElement(node:XMLElement):RDFResource {
  if(!node.namespaceURI||node.namespaceURI===XML_NAMESPACE)return fail('Invalid RDF node element namespace');if(node.namespaceURI===RDF_NAMESPACE&&(coreNames.has(node.localName)||node.localName==='li'||node.localName==='bagID'))return fail('Invalid RDF node element');
  const subject=nodeSubject(node);if(node.namespaceURI!==RDF_NAMESPACE||node.localName!=='Description')graph.add(subject,rdf('type'),named(node.namespaceURI+node.localName));
  attributes(node,subject,new Set(['about','ID','nodeID']));if(nonWhitespace(node))return fail('Text in RDF node element');properties(node,subject);return subject;
 }
 function properties(node:XMLElement,subject:RDFResource):void {let ordinal=1;for(const child of xmlElements(node)){const predicate=child.namespaceURI===RDF_NAMESPACE&&child.localName==='li'?rdf('_'+ordinal++):named(child.namespaceURI+child.localName);propertyElement(child,subject,predicate);}}
 function reify(node:XMLElement,subject:RDFResource,predicate:RDFNamedNode,object:RDFTerm):void {const id=attribute(node,'ID');if(id===null)return;const statement=rdfID(id,node);graph.add(statement,rdf('type'),rdf('Statement'));graph.add(statement,rdf('subject'),subject);graph.add(statement,rdf('predicate'),predicate);graph.add(statement,rdf('object'),object);}
 function propertyElement(node:XMLElement,subject:RDFResource,predicate:RDFNamedNode):void {
  if(!node.namespaceURI||node.namespaceURI===XML_NAMESPACE)return fail('Invalid RDF property element namespace');if(node.namespaceURI===RDF_NAMESPACE&&(coreNames.has(node.localName)||node.localName==='Description'||node.localName==='bagID'))return fail('Invalid RDF property element');
  const resource=attribute(node,'resource'),label=attribute(node,'nodeID'),datatype=attribute(node,'datatype'),parseType=attribute(node,'parseType'),elements=xmlElements(node);
  if([resource,label,datatype,parseType].filter(value=>value!==null).length>1)return fail('Conflicting RDF property attributes');
  const ordinary=node.attributes.filter(item=>item.namespaceURI!==XML_NAMESPACE&&!(item.namespaceURI===RDF_NAMESPACE&&['ID','resource','nodeID','datatype','parseType'].includes(item.localName)));
  let object:RDFTerm;
  if(parseType!==null){
   if(ordinary.length)return fail('Property attributes with rdf:parseType');
   if(parseType==='Resource'){if(nonWhitespace(node))return fail('Text in rdf:parseType Resource');object=blank();properties(node,object);}
   else if(parseType==='Collection'){
    if(nonWhitespace(node))return fail('Text in RDF collection');const members=elements.map(nodeElement);let head:RDFResource=rdf('nil');
    for(let index=members.length-1;index>=0;index--){const member=members[index];if(!member)return fail('Missing RDF collection member');const cell=blank();graph.add(cell,rdf('first'),member);graph.add(cell,rdf('rest'),head);head=cell;}object=head;
   }else object={termType:'Literal',value:serializeXML(node.children,{namespaceMode:'exclusive',comments:true}),datatype:RDF_NAMESPACE+'XMLLiteral',language:''};
  }else if(resource!==null||label!==null){
   if(elements.length||nonWhitespace(node)||datatype!==null)return fail('RDF resource property has element or text content');object=resource!==null?resolve(resource,node):nodeLabel(label!);attributes(node,object,new Set(['ID','resource','nodeID']));
  }else if(elements.length){
   if(elements.length!==1||nonWhitespace(node)||datatype!==null||ordinary.length)return fail('Invalid RDF nested node property');object=nodeElement(elements[0]!);
  }else if(ordinary.length){
   if(nonWhitespace(node))return fail('Invalid RDF empty property attributes');object=blank();attributes(node,object,new Set(['ID','datatype']));
  }else object=literal(xmlText(node),node,datatype===null?null:resolve(datatype,node).value);
  graph.add(subject,predicate,object);reify(node,subject,predicate,object);
 }
 if(root.namespaceURI===RDF_NAMESPACE&&root.localName==='RDF'){
  if(nonWhitespace(root))return fail('Text in rdf:RDF');for(const item of root.attributes)if(item.namespaceURI!==XML_NAMESPACE)return fail('Unexpected rdf:RDF attribute');for(const child of xmlElements(root))nodeElement(child);
 }else nodeElement(root);
 return graph;
}
