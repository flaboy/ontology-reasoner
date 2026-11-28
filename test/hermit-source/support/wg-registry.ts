// HermiT OWL WG registry/descriptor and parameter-provider translation.
// This module only reads source data. It never invokes the reasoner.
import {readFileSync} from 'node:fs';
import {readRDFXML,RDF_NAMESPACE,rdfTermKey} from '../../../lib/owl/RDFXML.mjs';
import type {RDFResource,RDFGraph,RDFTerm} from '../../../lib/owl/RDFXML.mjs';
export const WG_NS='http://www.w3.org/2007/OWL/testOntology#';
export type WGMode='consistency'|'entailment';
export type WGTestType='ConsistencyTest'|'InconsistencyTest'|'PositiveEntailmentTest'|'NegativeEntailmentTest'|'ProfileIdentificationTest';
export type WGStatus='Approved'|'Rejected'|'Proposed'|'Extracredit';
export type WGSerialization='FUNCTIONAL'|'OWLXML'|'RDFXML';
export interface WGSourceDocument {readonly format:WGSerialization;readonly source:string}
export interface WGDescriptor {readonly iri:string;readonly testID:string;readonly identifier:string;readonly status:WGStatus|null;readonly types:readonly WGTestType[];readonly species:readonly string[];readonly semantics:readonly string[];readonly notSemantics:readonly string[];readonly serializations:ReadonlyMap<string,readonly string[]>}
export type SourceWGRow={readonly provider:string;readonly descriptorIRI:string;readonly identifier:string;readonly dumpDirectory:null;readonly useDisjunctionLearning:boolean;readonly sourceAssumption?:string}&({readonly testType:'ConsistencyTest'|'PositiveEntailmentTest';readonly positive:true}|{readonly testType:'InconsistencyTest'|'NegativeEntailmentTest';readonly positive:false});
export const wgRegistryURL=new URL('../resources/org/semanticweb/HermiT/owl_wg_tests/ontologies/all.rdf',import.meta.url);
const OWL='http://www.w3.org/2002/07/owl#',types:readonly WGTestType[]=['ConsistencyTest','InconsistencyTest','PositiveEntailmentTest','NegativeEntailmentTest','ProfileIdentificationTest'],statuses:readonly WGStatus[]=['Approved','Rejected','Proposed','Extracredit'];
function named(value:RDFTerm):string{if(value.termType!=='NamedNode')throw new TypeError('WG descriptor requires a named individual');return value.value;}
function literals(graph:RDFGraph,subject:RDFResource,predicate:string):string[]{return graph.objects(subject,predicate).map(term=>{if(term.termType!=='Literal')throw new TypeError('WG data property requires a literal');return term.value;});}
function enumValues<T extends string>(graph:RDFGraph,subject:RDFResource,property:string,allowed:readonly T[]):T[]{return graph.objects(subject,WG_NS+property).map(term=>{const iri=named(term),value=allowed.find(candidate=>WG_NS+candidate===iri);if(value===undefined)throw new TypeError('Invalid WG '+property+' value: '+iri);return value;});}
export function parseWGRegistry(source:string,documentIRI=wgRegistryURL.href):WGDescriptor[]{
 const graph=readRDFXML(source,{documentIRI}),subjects=new Map<string,RDFResource>(),negative=new Map<string,string[]>();
 for(const triple of graph.triples())if(triple.predicate.value===RDF_NAMESPACE+'type'&&triple.object.termType==='NamedNode'&&triple.object.value===WG_NS+'TestCase')subjects.set(rdfTermKey(triple.subject),triple.subject);
 for(const triple of graph.triples())if(triple.predicate.value===RDF_NAMESPACE+'type'&&triple.object.termType==='NamedNode'&&triple.object.value===OWL+'NegativePropertyAssertion'){
  const properties=graph.objects(triple.subject,OWL+'assertionProperty');if(properties.length!==1||named(properties[0]!)!==WG_NS+'semantics')continue;
  const from=graph.objects(triple.subject,OWL+'sourceIndividual'),to=graph.objects(triple.subject,OWL+'targetIndividual');if(from.length!==1||to.length!==1)throw new TypeError('Malformed negative WG semantics assertion');const key=named(from[0]!),value=named(to[0]!);if(![WG_NS+'DIRECT',WG_NS+'RDF-BASED'].includes(value))throw new TypeError('Invalid negative WG semantics');const list=negative.get(key)??[];list.push(value.slice(WG_NS.length));negative.set(key,list);
 }
 const result:WGDescriptor[]=[];
 for(const subject of subjects.values()){
  const iri=named(subject),identifiers=literals(graph,subject,WG_NS+'identifier'),status=enumValues(graph,subject,'status',statuses);if(identifiers.length!==1)throw new TypeError('WG test requires exactly one identifier');if(status.length>1)throw new TypeError('WG test has more than one status');
  const testTypes:WGTestType[]=[];for(const value of graph.objects(subject,RDF_NAMESPACE+'type')){const iri=named(value);if(iri===WG_NS+'TestCase'||iri===OWL+'NamedIndividual')continue;const type=types.find(type=>WG_NS+type===iri);if(type===undefined)throw new TypeError('Invalid WG test type '+iri);testTypes.push(type);}
  const serializations=new Map<string,readonly string[]>();for(const format of ['fs','owlXml','rdfXml'])for(const kind of ['Premise','Conclusion','NonConclusion']){const property=format+kind+'Ontology',values=literals(graph,subject,WG_NS+property);if(values.length)serializations.set(property,values);}
  result.push({iri,testID:iri.slice('http://owl.semanticweb.org/id/'.length),identifier:identifiers[0]!,status:status[0]??null,types:testTypes,species:enumValues(graph,subject,'species',['DL','FULL']),semantics:enumValues(graph,subject,'semantics',['DIRECT','RDF-BASED']),notSemantics:negative.get(iri)??[],serializations});
 }
 return result;
}
let cached:readonly WGDescriptor[]|undefined;
export function sourceWGRegistry():readonly WGDescriptor[]{return cached??=parseWGRegistry(readFileSync(wgRegistryURL,'utf8'));}
export function selectWGDocument(descriptor:WGDescriptor,kind:'Premise'):WGSourceDocument|null;
export function selectWGDocument(descriptor:WGDescriptor,kind:'Conclusion'|'NonConclusion'):WGSourceDocument;
export function selectWGDocument(descriptor:WGDescriptor,kind:'Premise'|'Conclusion'|'NonConclusion'):WGSourceDocument|null{
 for(const [prefix,format]of [['fs','FUNCTIONAL'],['owlXml','OWLXML'],['rdfXml','RDFXML']] as const){const values=descriptor.serializations.get(prefix+kind+'Ontology');if(values?.length){if(values.length!==1)throw new TypeError('WG '+kind+' serialization cardinality differs from one');return {format,source:values[0]!};}}
 if(kind==='Premise')return null;throw new TypeError('WG test has no conclusion in a parsable format');
}
export const wgProviders=['AllApprovedWGTests','AllExtracreditWGTests','AllNonRejectedNonExtracreditWGTests','AllProposedWGTests','AllWGTests','AllWGTestsWithoutStatus','AllWGTestsWithStatus','FailingWGTestDebug'] as const;
export function expandWGProviders(mode:WGMode,slowCases:ReadonlySet<string>,descriptors:readonly WGDescriptor[]=sourceWGRegistry()):SourceWGRow[]{
 const result:SourceWGRow[]=[],testTypes:readonly WGTestType[]=mode==='consistency'?['ConsistencyTest','InconsistencyTest']:['PositiveEntailmentTest','NegativeEntailmentTest'];
 for(const provider of wgProviders)for(const testType of testTypes)for(const descriptor of descriptors){
  const dl=descriptor.species.includes('DL')&&descriptor.semantics.includes('DIRECT');let selected:boolean;
  switch(provider){case 'AllApprovedWGTests':selected=dl&&descriptor.status==='Approved';break;case 'AllExtracreditWGTests':selected=dl&&descriptor.status==='Extracredit';break;case 'AllNonRejectedNonExtracreditWGTests':selected=dl&&(descriptor.status==='Approved'||descriptor.status==='Proposed');break;case 'AllProposedWGTests':selected=dl&&descriptor.status==='Proposed';break;case 'AllWGTests':selected=dl;break;case 'AllWGTestsWithoutStatus':selected=dl&&descriptor.status===null;break;case 'AllWGTestsWithStatus':selected=dl&&descriptor.status!==null;break;case 'FailingWGTestDebug':selected=descriptor.identifier.startsWith('New-Feature-Keys-004');break;}
  if(!selected||!dl||!descriptor.types.includes(testType))continue;
  const useDisjunctionLearning=provider!=='AllNonRejectedNonExtracreditWGTests'||!descriptor.identifier.startsWith('WebOnt-description-logic-209')&&!descriptor.identifier.startsWith('WebOnt-description-logic-208');
  const common={provider,descriptorIRI:descriptor.iri,identifier:descriptor.identifier,dumpDirectory:null,useDisjunctionLearning,...(slowCases.has(descriptor.identifier)?{sourceAssumption:descriptor.identifier}:{})};
  if(testType==='ConsistencyTest'||testType==='PositiveEntailmentTest')result.push({...common,testType,positive:true});else if(testType==='InconsistencyTest'||testType==='NegativeEntailmentTest')result.push({...common,testType,positive:false});else throw new TypeError('A profile test cannot be a WG reasoning argument');
 }
 return result;
}
