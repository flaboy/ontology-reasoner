import {Semantic as S} from './SemanticVocabulary.mjs';
// OWL 2 RDF mapping: https://www.w3.org/TR/owl2-mapping-to-rdf/
import * as E from './OWLExpressions.mjs';
import {SWRLVariable} from './SWRLModel.mjs';
import type {SWRLRule,SWRLAtom,IndividualArgument,DataArgument} from './SWRLModel.mjs';
import {RDFGraph,RDF_NAMESPACE,rdfTermKey} from './RDFXML.mjs';
import type {RDFResource,RDFTerm,RDFTriple} from './RDFXML.mjs';
import type {NormalizationAxiom,OntologyDocument} from '../structural/normalization-model.mjs';
import {builtInDatatypeIRIs} from '../modularity/DatatypeVocabulary.mjs';
const OWL=E.OWL_NS,RDFS=E.RDFS_NS,RDF=RDF_NAMESPACE,SWRL='http://www.w3.org/2003/11/swrl#';
export type AnnotatedRDFAxiom=(NormalizationAxiom|(SWRLRule&{readonly axiomType?:never}))&{readonly annotations?:readonly E.OWLAnnotation[]};
export interface MappedRDFOntology extends OntologyDocument {
 getAxioms():AnnotatedRDFAxiom[];getOntologyID():{ontologyIRI:string|null;anonymousID?:string};getImports():string[];getVersionIRI():string|null;getAnnotations():E.OWLAnnotation[];
}
export class OWLRDFMappingError extends Error {constructor(message:string){super('OWL RDF mapping: '+message);this.name='OWLRDFMappingError';}}
const resource=(value:RDFTerm|undefined):RDFResource=>{if(!value||value.termType==='Literal')throw new OWLRDFMappingError('Resource expected');return value;};
const namedIRI=(value:RDFTerm|undefined):string=>{if(!value||value.termType!=='NamedNode')throw new OWLRDFMappingError('Named resource expected');return value.value;};
const literal=(value:RDFTerm|undefined):E.OWLLiteral=>{if(!value||value.termType!=='Literal')throw new OWLRDFMappingError('Literal expected');return E.literal(value.value,value.datatype,value.language||null);};
export interface RDFMappingDeclarations {readonly parsingMode?:'strict'|'owlapi';readonly objectProperties?:Iterable<string>;readonly dataProperties?:Iterable<string>;readonly annotationProperties?:Iterable<string>;readonly datatypes?:Iterable<string>}
export function mapRDFToOWL(graph:RDFGraph,declarations:RDFMappingDeclarations={}):MappedRDFOntology {
 const triples=[...graph.triples()],used=new Set<RDFTriple>(),nodes=new Map<string,RDFResource>(),axioms:AnnotatedRDFAxiom[]=[],dataProperties=new Set<string>([E.IRI_TOP_DATA_PROPERTY,E.IRI_BOTTOM_DATA_PROPERTY]),objectProperties=new Set<string>([E.IRI_TOP_OBJECT_PROPERTY,E.IRI_BOTTOM_OBJECT_PROPERTY]),annotationProperties=new Set<string>([RDFS+'label',RDFS+'comment',RDFS+'seeAlso',RDFS+'isDefinedBy',OWL+'versionInfo',OWL+'priorVersion',OWL+'backwardCompatibleWith',OWL+'incompatibleWith',OWL+'deprecated']),datatypes=new Set(builtInDatatypeIRIs),ontologyNodes=new Set<string>(),ruleNodes=new Set<string>(),ruleSyntaxNodes=new Set<string>();
 for(const value of declarations.objectProperties??[])objectProperties.add(value);for(const value of declarations.dataProperties??[])dataProperties.add(value);for(const value of declarations.annotationProperties??[])annotationProperties.add(value);for(const value of declarations.datatypes??[])datatypes.add(value);
 const values=(subject:RDFResource,predicate:string):RDFTerm[]=>{const rows=graph.properties(subject).get(predicate)??[];for(const row of rows)used.add(row);return rows.map(row=>row.object);};
 const one=(subject:RDFResource,predicate:string,required=false):RDFTerm|undefined=>{const rows=values(subject,predicate);if(rows.length>1||required&&rows.length!==1)throw new OWLRDFMappingError('Expected one '+predicate);return rows[0];};
 const has=(subject:RDFResource,predicate:string):boolean=>graph.objects(subject,predicate).length>0;
 const typed=(subject:RDFResource,type:string):boolean=>graph.objects(subject,RDF+'type').some(value=>value.termType==='NamedNode'&&value.value===type);
 const consumeType=(subject:RDFResource,type:string):void=>{for(const row of graph.properties(subject).get(RDF+'type')??[])if(row.object.termType==='NamedNode'&&row.object.value===type)used.add(row);};
 for(const triple of triples){nodes.set(rdfTermKey(triple.subject),triple.subject);if(triple.object.termType!=='Literal')nodes.set(rdfTermKey(triple.object),triple.object);
  if(triple.predicate.value===RDF+'type'&&triple.object.termType==='NamedNode'){
   const type=triple.object.value;if(type.startsWith(SWRL))ruleSyntaxNodes.add(rdfTermKey(triple.subject));if(type===SWRL+'Imp')ruleNodes.add(rdfTermKey(triple.subject));if(type===OWL+'Ontology')ontologyNodes.add(rdfTermKey(triple.subject));
   if(triple.subject.termType==='NamedNode'){if(type===OWL+'DatatypeProperty')dataProperties.add(triple.subject.value);if(type===OWL+'ObjectProperty')objectProperties.add(triple.subject.value);if(type===OWL+'AnnotationProperty')annotationProperties.add(triple.subject.value);if((type===RDFS+'Datatype'||type===OWL+'DataRange'))datatypes.add(triple.subject.value);}
  }
  if(declarations.parsingMode==='owlapi'&&triple.predicate.value===OWL+'imports')ontologyNodes.add(rdfTermKey(triple.subject));
 }
 const list=(head:RDFTerm|undefined):RDFTerm[]=>{
  let cursor=resource(head);const result:RDFTerm[]=[],seen=new Set<string>();
  while(cursor.termType!=='NamedNode'||cursor.value!==RDF+'nil'){
   const key=rdfTermKey(cursor);if(seen.has(key))throw new OWLRDFMappingError('Cyclic RDF list');seen.add(key);consumeType(cursor,RDF+'List');consumeType(cursor,SWRL+'AtomList');const item=one(cursor,RDF+'first',true);if(item===undefined)throw new OWLRDFMappingError('Missing RDF list member');result.push(item);cursor=resource(one(cursor,RDF+'rest',true));
  }
  consumeType(cursor,RDF+'List');consumeType(cursor,SWRL+'AtomList');return result;
 };
 const rangeHint=(node:RDFTerm|undefined,seen=new Set<string>()):boolean=>{
  if(!node)return false;if(node.termType==='Literal')return true;if(node.termType==='NamedNode')return datatypes.has(node.value)||node.value.startsWith(E.XSD_NS);
  const key=rdfTermKey(node);if(seen.has(key))return false;seen.add(key);
  return typed(node,RDFS+'Datatype')||typed(node,OWL+'DataRange')||has(node,OWL+'onDatatype')||has(node,OWL+'datatypeComplementOf')||graph.objects(node,OWL+'oneOf').some(head=>list(head).some(item=>item.termType==='Literal'))||[OWL+'unionOf',OWL+'intersectionOf'].some(predicate=>graph.objects(node,predicate).some(head=>list(head).some(item=>rangeHint(item,seen))));
 };
 const syntaxPredicates=new Set(['intersectionOf','unionOf','complementOf','datatypeComplementOf','oneOf','onProperty','someValuesFrom','allValuesFrom','hasValue','hasSelf','onClass','onDataRange','minCardinality','maxCardinality','cardinality','minQualifiedCardinality','maxQualifiedCardinality','qualifiedCardinality','onDatatype','withRestrictions','members','distinctMembers','annotatedSource','annotatedProperty','annotatedTarget','sourceIndividual','assertionProperty','targetIndividual','targetValue','versionIRI','imports'].map(name=>OWL+name));
 // Declaration propagation is separate from conversion and never rewrites a
 // property after constructing its native object/data expression.
 let changed=true;
 while(changed){changed=false;const mark=(set:Set<string>,value:string)=>{if(!set.has(value)){set.add(value);changed=true;}};
  for(const triple of triples){const p=triple.predicate.value,s=triple.subject,o=triple.object;
   if((ontologyNodes.has(rdfTermKey(s))||ruleNodes.has(rdfTermKey(s))||typed(s,OWL+'Axiom')||typed(s,OWL+'Annotation'))&&!syntaxPredicates.has(p)&&!p.startsWith(RDF)&&!p.startsWith(RDFS)&&!p.startsWith(OWL)&&!p.startsWith(SWRL))mark(annotationProperties,p);
   if(p===SWRL+'propertyPredicate'&&o.termType==='NamedNode'){if(typed(s,SWRL+'IndividualPropertyAtom'))mark(objectProperties,o.value);if(typed(s,SWRL+'DatavaluedPropertyAtom'))mark(dataProperties,o.value);}
   if(p===SWRL+'dataRange'&&o.termType==='NamedNode')mark(datatypes,o.value);
   if(p===OWL+'assertionProperty'&&o.termType==='NamedNode'&&typed(s,OWL+'NegativePropertyAssertion')){if(has(s,OWL+'targetValue'))mark(dataProperties,o.value);else if(has(s,OWL+'targetIndividual'))mark(objectProperties,o.value);}
   if(p===OWL+'onProperty'&&o.termType==='NamedNode'){
    if(has(s,OWL+'onDataRange')||graph.objects(s,OWL+'hasValue').some(value=>value.termType==='Literal')||[OWL+'someValuesFrom',OWL+'allValuesFrom'].some(key=>graph.objects(s,key).some(value=>rangeHint(value))))mark(dataProperties,o.value);
    else if(has(s,OWL+'hasSelf')||has(s,OWL+'onClass'))mark(objectProperties,o.value);
   }
   if(p===RDFS+'range'&&s.termType==='NamedNode'&&!annotationProperties.has(s.value)&&rangeHint(o))mark(dataProperties,s.value);
   if(p===OWL+'equivalentClass'){if(s.termType==='NamedNode'&&rangeHint(o))mark(datatypes,s.value);if(o.termType==='NamedNode'&&rangeHint(s))mark(datatypes,o.value);}
   if([RDFS+'subPropertyOf',OWL+'equivalentProperty',OWL+'propertyDisjointWith'].includes(p)&&s.termType==='NamedNode'&&o.termType==='NamedNode'){
    for(const set of [dataProperties,objectProperties,annotationProperties])if(set.has(s.value)||set.has(o.value)){mark(set,s.value);mark(set,o.value);}
   }
   if(p===OWL+'inverseOf'){if(s.termType==='NamedNode')mark(objectProperties,s.value);if(o.termType==='NamedNode')mark(objectProperties,o.value);}
   if(!syntaxPredicates.has(p)&&!p.startsWith(RDF)&&!p.startsWith(RDFS)&&!p.startsWith(OWL)&&!p.startsWith(SWRL)&&!annotationProperties.has(p)&&!ontologyNodes.has(rdfTermKey(s))&&!ruleSyntaxNodes.has(rdfTermKey(s))){if(o.termType==='Literal')mark(dataProperties,p);else mark(objectProperties,p);}
  }
 }
 for(const value of objectProperties)if(annotationProperties.has(value))throw new OWLRDFMappingError('Conflicting property kinds for '+value);
 for(const value of dataProperties)if(objectProperties.has(value)||annotationProperties.has(value))throw new OWLRDFMappingError('Conflicting property kinds for '+value);
 const dataProperty=(value:RDFTerm|undefined):E.OWLDataProperty=>{const iri=namedIRI(value);if(objectProperties.has(iri)||annotationProperties.has(iri))throw new OWLRDFMappingError('Data property kind conflict');return E.dataProperty(iri);};
 const individual=(value:RDFTerm|undefined):E.Individual=>{const item=resource(value);return item.termType==='NamedNode'?E.namedIndividual(item.value):E.anonymousIndividual(item.value);};
 const inverseCache=new Map<string,E.ObjectPropertyExpression>(),inverseStack=new Set<string>();
 const objectProperty=(value:RDFTerm|undefined):E.ObjectPropertyExpression=>{
  const item=resource(value);if(item.termType==='NamedNode'){if(dataProperties.has(item.value)||annotationProperties.has(item.value))throw new OWLRDFMappingError('Object property kind conflict');return E.objectProperty(item.value);}
  consumeType(item,OWL+'ObjectProperty');const key=rdfTermKey(item),cached=inverseCache.get(key);if(cached)return cached;if(inverseStack.has(key))throw new OWLRDFMappingError('Cyclic inverse property expression');inverseStack.add(key);const result=E.objectInverseOf(objectProperty(one(item,OWL+'inverseOf',true)));inverseStack.delete(key);inverseCache.set(key,result);return result;
 };
 const rangeCache=new Map<string,E.DataRange>(),classCache=new Map<string,E.ClassExpression>(),rangeStack=new Set<string>(),classStack=new Set<string>();
 function dataRange(value:RDFTerm|undefined,definition=false):E.DataRange {
  const node=resource(value);if(node.termType==='NamedNode'&&!definition)return E.datatype(node.value);
  const key=rdfTermKey(node)+(definition?':definition':''),cached=rangeCache.get(key);if(cached)return cached;if(rangeStack.has(key))throw new OWLRDFMappingError('Cyclic data range');rangeStack.add(key);consumeType(node,RDFS+'Datatype');consumeType(node,OWL+'DataRange');
  let result:E.DataRange;
  if(has(node,OWL+'intersectionOf'))result=E.dataIntersectionOf(list(one(node,OWL+'intersectionOf',true)).map(item=>dataRange(item)));
  else if(has(node,OWL+'unionOf'))result=E.dataUnionOf(list(one(node,OWL+'unionOf',true)).map(item=>dataRange(item)));
  else if(has(node,OWL+'datatypeComplementOf')||has(node,OWL+'complementOf'))result=E.dataComplementOf(dataRange(one(node,has(node,OWL+'datatypeComplementOf')?OWL+'datatypeComplementOf':OWL+'complementOf',true)));
  else if(has(node,OWL+'oneOf'))result=E.dataOneOf(list(one(node,OWL+'oneOf',true)).map(literal));
  else if(has(node,OWL+'onDatatype')){
   const facets:E.FacetInput[]=[];
   for(const entry of list(one(node,OWL+'withRestrictions',true))){const facetNode=resource(entry);for(const [predicate,rows]of graph.properties(facetNode)){if(!predicate.startsWith(E.XSD_NS))throw new OWLRDFMappingError('Unsupported datatype facet '+predicate);for(const row of rows){used.add(row);facets.push({facet:predicate,value:literal(row.object)});}}}
   result=E.datatypeRestriction(E.datatype(namedIRI(one(node,OWL+'onDatatype',true))),facets);
  }else throw new OWLRDFMappingError('Missing data range constructor');
  rangeStack.delete(key);rangeCache.set(key,result);return result;
 }
 const cardinality=(value:RDFTerm|undefined):number=>{
  const compatible=declarations.parsingMode==='owlapi';
  if(!value||value.termType!=='Literal'||!compatible&&value.datatype!==E.XSD_NS+'nonNegativeInteger')throw new OWLRDFMappingError('Invalid or unsupported cardinality literal');
  // OWLAPI non-strict translators accept an integer lexical form independently
  // of its literal datatype. Overflow must not silently become cardinality zero.
  const lexical=value.value.replace(compatible?/^[\x00-\x20]+|[\x00-\x20]+$/g:/^[\x20\t\r\n]+|[\x20\t\r\n]+$/g,''),n=Number(lexical);
  if(!/^[+-]?[0-9]+$/.test(lexical)||!Number.isSafeInteger(n)||n<0||compatible&&n>0x7fffffff)throw new OWLRDFMappingError('Invalid or unsupported cardinality literal');return n===0?0:n;
 };
 function classExpression(value:RDFTerm|undefined,definition=false):E.ClassExpression {
  const node=resource(value);if(node.termType==='NamedNode'&&!definition)return E.owlClass(node.value);
  const key=rdfTermKey(node)+(definition?':definition':''),cached=classCache.get(key);if(cached)return cached;if(classStack.has(key))throw new OWLRDFMappingError('Cyclic anonymous class expression');classStack.add(key);consumeType(node,OWL+'Class');consumeType(node,RDFS+'Class');consumeType(node,OWL+'Restriction');
  let result:E.ClassExpression;
  if(has(node,OWL+'intersectionOf'))result=E.objectIntersectionOf(list(one(node,OWL+'intersectionOf',true)).map(item=>classExpression(item)));
  else if(has(node,OWL+'unionOf'))result=E.objectUnionOf(list(one(node,OWL+'unionOf',true)).map(item=>classExpression(item)));
  else if(has(node,OWL+'complementOf'))result=E.objectComplementOf(classExpression(one(node,OWL+'complementOf',true)));
  else if(has(node,OWL+'oneOf'))result=E.objectOneOf(list(one(node,OWL+'oneOf',true)).map(individual));
  else result=restrictionExpression(node);
  classStack.delete(key);classCache.set(key,result);return result;
 }
 function restrictionExpression(node:RDFResource):E.ClassExpression {
  let result:E.ClassExpression;
   const property=resource(one(node,OWL+'onProperty',true)),data=property.termType==='NamedNode'&&dataProperties.has(property.value);
   if(has(node,OWL+'someValuesFrom')){const filler=one(node,OWL+'someValuesFrom',true);result=data?E.dataSomeValuesFrom(dataProperty(property),dataRange(filler)):E.objectSomeValuesFrom(objectProperty(property),classExpression(filler));}
   else if(has(node,OWL+'allValuesFrom')){const filler=one(node,OWL+'allValuesFrom',true);result=data?E.dataAllValuesFrom(dataProperty(property),dataRange(filler)):E.objectAllValuesFrom(objectProperty(property),classExpression(filler));}
   else if(has(node,OWL+'hasValue')){const filler=one(node,OWL+'hasValue',true);result=data?E.dataHasValue(dataProperty(property),literal(filler)):E.objectHasValue(objectProperty(property),individual(filler));}
   else if(has(node,OWL+'hasSelf')){const truth=one(node,OWL+'hasSelf',true);if(!truth||truth.termType!=='Literal'||truth.datatype!==E.XSD_NS+'boolean'||!['true','1'].includes(truth.value.replace(/^[\x20\t\r\n]+|[\x20\t\r\n]+$/g,'')))throw new OWLRDFMappingError('Invalid hasSelf literal');result=E.objectHasSelf(objectProperty(property));}
   else {
    const predicates=['minCardinality','maxCardinality','cardinality','minQualifiedCardinality','maxQualifiedCardinality','qualifiedCardinality'].filter(name=>has(node,OWL+name));if(predicates.length!==1)throw new OWLRDFMappingError('Expected one cardinality constructor');const tag=predicates[0]!,n=cardinality(one(node,OWL+tag,true)),qualified=tag.includes('Qualified')||tag==='qualifiedCardinality'||declarations.parsingMode==='owlapi'&&has(node,OWL+(data?'onDataRange':'onClass'));
    if(data){const filler=qualified?dataRange(one(node,OWL+'onDataRange',true)):E.topDatatype();result=tag.startsWith('min')?E.dataMinCardinality(n,dataProperty(property),filler):tag.startsWith('max')?E.dataMaxCardinality(n,dataProperty(property),filler):E.dataExactCardinality(n,dataProperty(property),filler);}
    else {const filler=qualified?classExpression(one(node,OWL+'onClass',true)):E.owlThing();result=tag.startsWith('min')?E.objectMinCardinality(n,objectProperty(property),filler):tag.startsWith('max')?E.objectMaxCardinality(n,objectProperty(property),filler):E.objectExactCardinality(n,objectProperty(property),filler);}
   }
  return result;
 }
 const annotationValue=(value:RDFTerm):E.OWLAnnotation['value']=>value.termType==='Literal'?literal(value):value.termType==='NamedNode'?value.value:E.anonymousIndividual(value.value);
 const metadataNodes=new Set<string>(),annotationLinks=new Map<string,RDFResource[]>();
 const tripleKey=(s:RDFResource,p:string,o:RDFTerm)=>JSON.stringify([rdfTermKey(s),p,rdfTermKey(o)]);
 for(const node of nodes.values())if(typed(node,OWL+'Axiom')||typed(node,OWL+'Annotation')){
  metadataNodes.add(rdfTermKey(node));consumeType(node,OWL+'Axiom');consumeType(node,OWL+'Annotation');const s=resource(one(node,OWL+'annotatedSource',true)),p=namedIRI(one(node,OWL+'annotatedProperty',true)),o=one(node,OWL+'annotatedTarget',true);if(!o)throw new OWLRDFMappingError('Annotation target missing');
  if(!graph.objects(s,p).some(value=>rdfTermKey(value)===rdfTermKey(o)))throw new OWLRDFMappingError('Annotated base triple is missing');
  const key=tripleKey(s,p,o),links=annotationLinks.get(key)??[];links.push(node);annotationLinks.set(key,links);
 }
 function nodeAnnotations(node:RDFResource,ancestry:ReadonlySet<string>=new Set()):E.OWLAnnotation[]{
  const key=rdfTermKey(node);if(ancestry.has(key))throw new OWLRDFMappingError('Cyclic nested annotation');const result:E.OWLAnnotation[]=[];
  for(const [p,rows]of graph.properties(node))if(annotationProperties.has(p))for(const row of rows){used.add(row);const nested=(annotationLinks.get(tripleKey(row.subject,p,row.object))??[]).flatMap(target=>nodeAnnotations(target,new Set([...ancestry,key])));result.push({property:p,value:annotationValue(row.object),...(nested.length?{annotations:nested}:{})});}return result;
 }
 function tripleAnnotations(triple:RDFTriple):E.OWLAnnotation[]{return (annotationLinks.get(tripleKey(triple.subject,triple.predicate.value,triple.object))??[]).flatMap(node=>nodeAnnotations(node));}
 const add=(axiom:NormalizationAxiom|(SWRLRule&{readonly axiomType?:never}),origin?:RDFTriple|RDFResource):void=>{
  if(origin&&'predicate'in origin){used.add(origin);const annotations=tripleAnnotations(origin);axioms.push(annotations.length?{...axiom,annotations}:axiom);}
  else {const annotations=origin?nodeAnnotations(origin):[];axioms.push(annotations.length?{...axiom,annotations}:axiom);}
 };
 // SWRL RDF syntax maps into the same typed rule model as programmatic rules.
 // W3C submission section 6 binds both ruleml: and swrl: to the SWRL namespace.
 const variables=new Map<string,SWRLVariable>();
 for(const node of nodes.values())if(typed(node,SWRL+'Variable')){
  const iri=namedIRI(node);variables.set(iri,new SWRLVariable(iri));consumeType(node,SWRL+'Variable');
 }
 const individualArgument=(value:RDFTerm|undefined):IndividualArgument=>{
  const node=resource(value);return node.termType==='NamedNode'&&variables.has(node.value)?variables.get(node.value)!:individual(node);
 };
 const dataArgument=(value:RDFTerm|undefined):DataArgument=>{
  if(value?.termType==='Literal')return literal(value);
  if(value?.termType==='NamedNode'){const variable=variables.get(value.value);if(variable)return variable;}
  throw new OWLRDFMappingError('SWRL data argument must be a literal or declared variable');
 };
 const atomCache=new Map<string,SWRLAtom>();
 const atom=(value:RDFTerm):SWRLAtom=>{
  const node=resource(value),key=rdfTermKey(node),cached=atomCache.get(key);if(cached)return cached;
  const types=graph.objects(node,RDF+'type').filter((item):item is RDFResource=>item.termType==='NamedNode'&&item.value.startsWith(SWRL));
  if(types.length!==1)throw new OWLRDFMappingError('Expected one SWRL atom type');
  const type=types[0]!.value;consumeType(node,type);let result:SWRLAtom;
  switch(type){
   case SWRL+'ClassAtom':result={type:'ClassAtom',classExpression:classExpression(one(node,SWRL+'classPredicate',true)),arg:individualArgument(one(node,SWRL+'argument1',true))};break;
   case SWRL+'DataRangeAtom':result={type:'DataRangeAtom',dataRange:dataRange(one(node,SWRL+'dataRange',true)),arg:dataArgument(one(node,SWRL+'argument1',true))};break;
   case SWRL+'IndividualPropertyAtom':result={type:'ObjectPropertyAtom',property:objectProperty(one(node,SWRL+'propertyPredicate',true)),arg1:individualArgument(one(node,SWRL+'argument1',true)),arg2:individualArgument(one(node,SWRL+'argument2',true))};break;
   case SWRL+'DatavaluedPropertyAtom':result={type:'DataPropertyAtom',property:dataProperty(one(node,SWRL+'propertyPredicate',true)),arg1:individualArgument(one(node,SWRL+'argument1',true)),arg2:dataArgument(one(node,SWRL+'argument2',true))};break;
   case SWRL+'SameIndividualAtom':case SWRL+'DifferentIndividualsAtom':result={type:type===SWRL+'SameIndividualAtom'?'SameAsAtom':'DifferentFromAtom',arg1:individualArgument(one(node,SWRL+'argument1',true)),arg2:individualArgument(one(node,SWRL+'argument2',true))};break;
   case SWRL+'BuiltinAtom':result={type:'BuiltInAtom',builtin:namedIRI(one(node,SWRL+'builtin',true)),args:list(one(node,SWRL+'arguments',true)).map(dataArgument)};break;
   default:throw new OWLRDFMappingError('Unsupported SWRL atom type '+type);
  }
  atomCache.set(key,result);return result;
 };
 for(const key of ruleNodes){
  const node=nodes.get(key);if(node===undefined)throw new OWLRDFMappingError('Missing SWRL rule node');
  consumeType(node,SWRL+'Imp');
  add({type:'SWRLRule',body:list(one(node,SWRL+'body',true)).map(atom),head:list(one(node,SWRL+'head',true)).map(atom)},node);
 }
 // OWLAPI dee53400 OWLRDFConsumer.chooseAndSetOntologyIRI; Apache-2.0 alternative.
 // Strict native mapping rejects multiple headers. Compatibility keeps source order,
 // annotation-value exclusions and the import-subject exception; no triples are dropped.
 const imports:string[]=[],ontologyAnnotations:E.OWLAnnotation[]=[];
 const headers=[...ontologyNodes].map(key=>{const node=nodes.get(key);if(node===undefined)throw new OWLRDFMappingError('Missing ontology header node');return node;});
 if(headers.length>1&&declarations.parsingMode!=='owlapi')throw new OWLRDFMappingError('Multiple ontology headers');
 const headerVersions=new Map<string,string>(),importSubjects=new Set<string>();
 for(const [index,node]of headers.entries()){
  consumeType(node,OWL+'Ontology');const imported=values(node,OWL+'imports');if(imported.length>0)importSubjects.add(rdfTermKey(node));for(const value of imported)imports.push(namedIRI(value));
  const version=one(node,OWL+'versionIRI');if(version!==undefined)headerVersions.set(rdfTermKey(node),namedIRI(version));
  const annotations=nodeAnnotations(node);if(index===0)ontologyAnnotations.push(...annotations);
  else for(const annotation of annotations)axioms.push({axiomType:S.AnnotationAssertion,property:annotation.property,subject:node.termType==='NamedNode'?node.value:E.anonymousIndividual(node.value),value:annotation.value,...(annotation.annotations?.length?{annotations:annotation.annotations}:{})});
 }
 let selected=headers[0];
 if(headers.length>1){
  const excluded=new Set(ontologyAnnotations.flatMap(annotation=>typeof annotation.value==='string'?[annotation.value]:[]));
  const candidates=headers.filter(node=>node.termType!=='NamedNode'||!excluded.has(node.value)||importSubjects.has(rdfTermKey(node)));
  selected=candidates.find(node=>node===headers[0])??candidates[0];
 }
 const ontologyIRI=selected?.termType==='NamedNode'?selected.value:null,versionIRI=ontologyIRI!==null&&selected!==undefined?headerVersions.get(rdfTermKey(selected))??null:null;
 for(const triple of triples){if(used.has(triple))continue;const s=triple.subject,o=triple.object,p=triple.predicate.value,key=rdfTermKey(s);
  if(metadataNodes.has(key)||ruleSyntaxNodes.has(key))continue;
  if(p===RDF+'type'&&o.termType==='NamedNode'){
   const type=o.value;if(s.termType==='NamedNode'){
    if(type===OWL+'Class'||type===RDFS+'Class'){add({axiomType:S.Declaration,entity:E.owlClass(s.value)},triple);continue;}
    if(type===OWL+'ObjectProperty'){add({axiomType:S.Declaration,entity:E.objectProperty(s.value)},triple);continue;}
    if(type===OWL+'DatatypeProperty'){add({axiomType:S.Declaration,entity:E.dataProperty(s.value)},triple);continue;}
    if(type===OWL+'AnnotationProperty'){add({axiomType:S.Declaration,entity:new E.OWLEntity(s.value,S.AnnotationProperty)},triple);continue;}
    if(type===RDFS+'Datatype'||type===OWL+'DataRange'){add({axiomType:S.Declaration,entity:E.datatype(s.value)},triple);continue;}
    if(type===RDF+'Property'){add({axiomType:S.Declaration,entity:dataProperties.has(s.value)?E.dataProperty(s.value):E.objectProperty(s.value)},triple);continue;}
    if(type===OWL+'NamedIndividual'){add({axiomType:S.Declaration,entity:E.namedIndividual(s.value)},triple);continue;}
   }
   if(type===OWL+'FunctionalProperty'){add(s.termType==='NamedNode'&&dataProperties.has(s.value)?{axiomType:S.FunctionalDataProperty,property:dataProperty(s)}:{axiomType:S.FunctionalObjectProperty,property:objectProperty(s)},triple);continue;}
   const characteristic:Record<string,typeof S.InverseFunctionalObjectProperty|typeof S.TransitiveObjectProperty|typeof S.SymmetricObjectProperty|typeof S.AsymmetricObjectProperty|typeof S.ReflexiveObjectProperty|typeof S.IrreflexiveObjectProperty>={[OWL+'InverseFunctionalProperty']:S.InverseFunctionalObjectProperty,[OWL+'TransitiveProperty']:S.TransitiveObjectProperty,[OWL+'SymmetricProperty']:S.SymmetricObjectProperty,[OWL+'AsymmetricProperty']:S.AsymmetricObjectProperty,[OWL+'ReflexiveProperty']:S.ReflexiveObjectProperty,[OWL+'IrreflexiveProperty']:S.IrreflexiveObjectProperty};
   const tag=characteristic[type];if(tag){add({axiomType:tag,property:objectProperty(s)},triple);continue;}
   if([OWL+'Restriction',OWL+'Class',RDFS+'Class',RDFS+'Datatype',OWL+'DataRange',OWL+'ObjectProperty',RDF+'List',OWL+'AllDisjointClasses',OWL+'AllDisjointProperties',OWL+'AllDifferent',OWL+'NegativePropertyAssertion'].includes(type))continue;
   if(type===OWL+'Ontology')continue;
   if(type.startsWith(SWRL))throw new OWLRDFMappingError('Unsupported SWRL structural type '+type);
   add({axiomType:S.ClassAssertion,classExpression:classExpression(o),individual:individual(s)},triple);continue;
  }
  if(p===RDF+'type'){add({axiomType:S.ClassAssertion,classExpression:classExpression(o),individual:individual(s)},triple);continue;}
  if(p===RDFS+'subClassOf'){add({axiomType:S.SubClassOf,subClass:classExpression(s),superClass:classExpression(o)},triple);continue;}
  if(p===OWL+'equivalentClass'){add(s.termType==='NamedNode'&&datatypes.has(s.value)?{axiomType:S.DatatypeDefinition,datatype:E.datatype(s.value),dataRange:dataRange(o)}:{axiomType:S.EquivalentClasses,classExpressions:[classExpression(s),classExpression(o)]},triple);continue;}
  if(p===OWL+'disjointWith'){add({axiomType:S.DisjointClasses,classExpressions:[classExpression(s),classExpression(o)]},triple);continue;}
  if(p===OWL+'disjointUnionOf'){add({axiomType:S.DisjointUnion,owlClass:E.owlClass(namedIRI(s)),classExpressions:list(o).map(value=>classExpression(value))},triple);continue;}
  if(p===OWL+'sameAs'||p===OWL+'differentFrom'){add({axiomType:p===OWL+'sameAs'?S.SameIndividual:S.DifferentIndividuals,individuals:[individual(s),individual(o)]},triple);continue;}
  if(p===OWL+'propertyChainAxiom'){add({axiomType:S.SubObjectPropertyChainOf,propertyChain:list(o).map(objectProperty),superProperty:objectProperty(s)},triple);continue;}
  if(p===OWL+'hasKey'){add({axiomType:S.HasKey,classExpression:classExpression(s),propertyExpressions:list(o).map(value=>value.termType==='NamedNode'&&dataProperties.has(value.value)?dataProperty(value):objectProperty(value))},triple);continue;}
  if(p===OWL+'inverseOf'&&s.termType==='NamedNode'){add({axiomType:S.InverseObjectProperties,firstProperty:objectProperty(s),secondProperty:objectProperty(o)},triple);continue;}
  if([RDFS+'subPropertyOf',OWL+'equivalentProperty',OWL+'propertyDisjointWith'].includes(p)){
   if(s.termType==='NamedNode'&&annotationProperties.has(s.value)){if(p!==RDFS+'subPropertyOf')throw new OWLRDFMappingError('Unsupported annotation property relation');add({axiomType:S.SubAnnotationPropertyOf,subProperty:s.value,superProperty:namedIRI(o)},triple);}
   else if(s.termType==='NamedNode'&&dataProperties.has(s.value)){if(p===RDFS+'subPropertyOf')add({axiomType:S.SubDataPropertyOf,subProperty:dataProperty(s),superProperty:dataProperty(o)},triple);else add({axiomType:p===OWL+'equivalentProperty'?S.EquivalentDataProperties:S.DisjointDataProperties,properties:[dataProperty(s),dataProperty(o)]},triple);}
   else if(p===RDFS+'subPropertyOf')add({axiomType:S.SubObjectPropertyOf,subProperty:objectProperty(s),superProperty:objectProperty(o)},triple);else add({axiomType:p===OWL+'equivalentProperty'?S.EquivalentObjectProperties:S.DisjointObjectProperties,properties:[objectProperty(s),objectProperty(o)]},triple);continue;
  }
  if(p===RDFS+'domain'||p===RDFS+'range'){
   if(s.termType==='NamedNode'&&annotationProperties.has(s.value))add(p===RDFS+'domain'?{axiomType:S.AnnotationPropertyDomain,property:s.value,domain:namedIRI(o)}:{axiomType:S.AnnotationPropertyRange,property:s.value,range:namedIRI(o)},triple);
   else if(s.termType==='NamedNode'&&dataProperties.has(s.value))add(p===RDFS+'domain'?{axiomType:S.DataPropertyDomain,property:dataProperty(s),domain:classExpression(o)}:{axiomType:S.DataPropertyRange,property:dataProperty(s),range:dataRange(o)},triple);
   else add(p===RDFS+'domain'?{axiomType:S.ObjectPropertyDomain,property:objectProperty(s),domain:classExpression(o)}:{axiomType:S.ObjectPropertyRange,property:objectProperty(s),range:classExpression(o)},triple);continue;
  }
  if(annotationProperties.has(p)){if([OWL+'AllDisjointClasses',OWL+'AllDisjointProperties',OWL+'AllDifferent',OWL+'NegativePropertyAssertion'].some(type=>typed(s,type)))continue;if(!ontologyNodes.has(key))add({axiomType:S.AnnotationAssertion,property:p,subject:s.termType==='NamedNode'?s.value:E.anonymousIndividual(s.value),value:annotationValue(o)},triple);continue;}
  if(syntaxPredicates.has(p)||p===RDF+'first'||p===RDF+'rest'||p===OWL+'inverseOf')continue;
  if(p.startsWith(OWL)||p.startsWith(RDF)||p.startsWith(RDFS)||p.startsWith(SWRL))throw new OWLRDFMappingError('Unsupported structural predicate '+p);
  if(dataProperties.has(p))add({axiomType:S.DataPropertyAssertion,property:E.dataProperty(p),subject:individual(s),literal:literal(o)},triple);
  else add({axiomType:S.ObjectPropertyAssertion,property:E.objectProperty(p),subject:individual(s),object:individual(o)},triple);
 }
 for(const node of nodes.values()){
  if(typed(node,OWL+'AllDifferent')){consumeType(node,OWL+'AllDifferent');add({axiomType:S.DifferentIndividuals,individuals:list(one(node,has(node,OWL+'distinctMembers')?OWL+'distinctMembers':OWL+'members',true)).map(individual)},node);}
  if(typed(node,OWL+'AllDisjointClasses')){consumeType(node,OWL+'AllDisjointClasses');add({axiomType:S.DisjointClasses,classExpressions:list(one(node,OWL+'members',true)).map(value=>classExpression(value))},node);}
  if(typed(node,OWL+'AllDisjointProperties')){consumeType(node,OWL+'AllDisjointProperties');const members=list(one(node,OWL+'members',true));add(members.some(value=>value.termType==='NamedNode'&&dataProperties.has(value.value))?{axiomType:S.DisjointDataProperties,properties:members.map(dataProperty)}:{axiomType:S.DisjointObjectProperties,properties:members.map(objectProperty)},node);}
  if(typed(node,OWL+'NegativePropertyAssertion')){consumeType(node,OWL+'NegativePropertyAssertion');const subject=individual(one(node,OWL+'sourceIndividual',true)),property=one(node,OWL+'assertionProperty',true);add(has(node,OWL+'targetValue')?{axiomType:S.NegativeDataPropertyAssertion,property:dataProperty(property),subject,literal:literal(one(node,OWL+'targetValue',true))}:{axiomType:S.NegativeObjectPropertyAssertion,property:objectProperty(property),subject,object:individual(one(node,OWL+'targetIndividual',true))},node);}
  if(node.termType==='BlankNode'&&has(node,OWL+'inverseOf'))objectProperty(node);
  const constructor=['intersectionOf','unionOf','complementOf','datatypeComplementOf','oneOf','onDatatype','onProperty'].some(name=>has(node,OWL+name));
  if(constructor){
   if(rangeHint(node)){const range=dataRange(node,node.termType==='NamedNode');if(node.termType==='NamedNode')add({axiomType:S.DatatypeDefinition,datatype:E.datatype(node.value),dataRange:range});}
   else if(node.termType==='NamedNode'){
    // OWLAPI AbstractNamedEquivalentClassAxiomHandler handles each triple independently.
    consumeType(node,OWL+'Class');consumeType(node,RDFS+'Class');consumeType(node,OWL+'Restriction');
    let definitions=0;
    for(const name of ['intersectionOf','unionOf','complementOf','oneOf'] as const)for(const origin of graph.properties(node).get(OWL+name)??[]){
     const expression=name==='intersectionOf'?E.objectIntersectionOf(list(origin.object).map(value=>classExpression(value))):name==='unionOf'?E.objectUnionOf(list(origin.object).map(value=>classExpression(value))):name==='complementOf'?E.objectComplementOf(classExpression(origin.object)):E.objectOneOf(list(origin.object).map(individual));
     add({axiomType:S.EquivalentClasses,classExpressions:[E.owlClass(node.value),expression]},origin);definitions++;
    }
    if(has(node,OWL+'onProperty')){add({axiomType:S.EquivalentClasses,classExpressions:[E.owlClass(node.value),restrictionExpression(node)]});definitions++;}
    if(definitions===0)throw new OWLRDFMappingError('Missing named class definition');
   }else classExpression(node);
  }
 }
 const leftover=triples.filter(triple=>!used.has(triple));if(leftover.length)throw new OWLRDFMappingError('Unmapped RDF triple '+leftover[0]!.predicate.value+' ('+leftover.length+' remaining)');
 const unique=[...new Map(axioms.map(axiom=>[E.structuralKey(axiom),axiom])).values()],anonymousID=ontologyIRI===null?'_:rdf-ontology-'+crypto.randomUUID():undefined;
 return {getAxioms:()=>unique.slice(),getOntologyID:()=>({ontologyIRI,...(anonymousID===undefined?{}:{anonymousID})}),getImports:()=>imports.slice(),getVersionIRI:()=>versionIRI,getAnnotations:()=>ontologyAnnotations.slice()};
}
