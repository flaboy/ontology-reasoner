function compound(value:Term):{op:string;args:Term[]}{if(typeof value==='string')throw new AdapterNotSupportedError('compound fixture term expected');return value;}
function stringTerm(value:Term):string{if(typeof value!=='string')throw new AdapterNotSupportedError('fixture string expected');return value;}
function termAt(values:readonly Term[],index:number):Term {const value=values[index];if(value===undefined)throw new AdapterNotSupportedError('fixture term missing');return value;}
function textAt(values:readonly string[],index:number):string {const value=values[index];if(value===undefined)throw new AdapterNotSupportedError('fixture text missing');return value;}
// Test-only Functional Syntax adapter. It translates source fixtures to the
// fork's public model factories; it is not the product import implementation.
import { factory, AdapterNotSupportedError } from './model-factory.ts';
export interface SourceModel {getAxioms:()=>unknown[];getOntologyID:()=>{ontologyIRI:string}}
type Term=string|{op:string;args:Term[]};
const namespaces:Record<string,string>={'':'file:/c/test.owl#',a:'file:/c/test.owl#',test:'file:/c/test.owl#',
  owl:'http://www.w3.org/2002/07/owl#',rdf:'http://www.w3.org/1999/02/22-rdf-syntax-ns#',
  rdfs:'http://www.w3.org/2000/01/rdf-schema#',xsd:'http://www.w3.org/2001/XMLSchema#'};
function iri(value:Term):string {
  if(typeof value!=='string')throw new AdapterNotSupportedError('IRI expected');
  if(value.startsWith('<')&&value.endsWith('>'))return value.slice(1,-1);
  const colon=value.indexOf(':');if(colon<0)throw new AdapterNotSupportedError('unqualified test IRI '+value);
  const prefix=value.slice(0,colon);if(!(prefix in namespaces))throw new AdapterNotSupportedError('unknown test prefix '+prefix);
  return namespaces[prefix]+value.slice(colon+1);
}
function parse(source:string):Term[] {
  const pattern=/\s+|#[^\r\n]*|"(?:[^"\\]|\\["\\])*"|<[^<>\s]+>|\^\^|@[A-Za-z]+(?:-[A-Za-z0-9]+)*|[()]|[^\s()<>@"^#]+/gy;
  const tokens:string[]=[];let index=0;
  while(index<source.length){pattern.lastIndex=index;const match=pattern.exec(source);
    if(!match||match.index!==index)throw new AdapterNotSupportedError('invalid fixture lexical form at '+index);
    index=pattern.lastIndex;if(/^\s|^#/.test(textAt(match,0)))continue;tokens.push(textAt(match,0));
  }
  let at=0;
  function read(depth=0):Term {
    if(depth>256)throw new AdapterNotSupportedError('fixture nesting exceeds test-adapter bound');
    const token=tokens[at++];if(!token||token===')')throw new AdapterNotSupportedError('malformed fixture term');
    if(token.startsWith('"')){
      if(tokens[at]==='^^'){at++;const type=tokens[at++];if(!type)throw new AdapterNotSupportedError('literal datatype missing');return token+'^^'+type;}
      if(tokens[at]?.startsWith('@'))return token+tokens[at++];return token;
    }
    if(token==='('||tokens[at]==='('&&/^[A-Za-z][A-Za-z0-9_]*$/.test(token)){if(token!=='(')at++;const args:Term[]=[];
      while(tokens[at]!==')'){if(at>=tokens.length)throw new AdapterNotSupportedError('fixture closing parenthesis missing');args.push(read(depth+1));}
      at++;return {op:token==='('?'':token,args};
    }
    return token;
  }
  const result:Term[]=[];while(at<tokens.length)result.push(read());return result;
}
function literal(value:Term):unknown {
  if(typeof value!=='string')throw new AdapterNotSupportedError('literal expected');
  const match=/^"((?:[^"\\]|\\["\\])*)"(?:\^\^(.+)|@([A-Za-z0-9-]+))?$/.exec(value);
  if(!match)throw new AdapterNotSupportedError('invalid fixture literal '+value);
  const lexical=textAt(match,1).replace(/\\(["\\])/g,'$1');
  return factory('literal',lexical,match[2]===undefined?null:iri(match[2]),match[3]??null);
}
const property=(term:Term):unknown=>typeof term==='string'?factory('objectProperty',iri(term)):
  term.op==='ObjectInverseOf'&&term.args.length===1?factory('objectInverseOf',property(termAt(term.args,0))):
  (()=>{throw new AdapterNotSupportedError('unsupported property expression');})();
const dataProperty=(term:Term)=>factory('dataProperty',iri(term));
const individual=(term:Term)=>typeof term==='string'&&term.startsWith('_:')?factory('anonymousIndividual',term):factory('namedIndividual',iri(term));
function expression(term:Term,range=false):unknown {
  if(typeof term==='string')return factory(range?'datatype':'owlClass',iri(term));
  const a=term.args;
  const fixed:Record<string,number>={ObjectComplementOf:1,DataComplementOf:1,ObjectHasValue:2,DataHasValue:2,ObjectHasSelf:1};
  if(fixed[term.op]!==undefined&&a.length!==fixed[term.op])throw new AdapterNotSupportedError('fixture expression arity '+term.op);
  if(/^(Object|Data)(IntersectionOf|UnionOf)$/.test(term.op)&&a.length<2)throw new AdapterNotSupportedError('fixture set expression arity');
  if(/^(Object|Data)OneOf$/.test(term.op)&&!a.length)throw new AdapterNotSupportedError('empty fixture enumeration');
  const nary:Record<string,string>={ObjectIntersectionOf:'objectIntersectionOf',ObjectUnionOf:'objectUnionOf',DataIntersectionOf:'dataIntersectionOf',DataUnionOf:'dataUnionOf'};
  const naryFactory=nary[term.op];if(naryFactory)return factory(naryFactory,a.map(x=>expression(x,term.op.startsWith('Data'))));
  if(term.op==='ObjectComplementOf'||term.op==='DataComplementOf')return factory(term.op==='ObjectComplementOf'?'objectComplementOf':'dataComplementOf',expression(termAt(a,0),term.op==='DataComplementOf'));
  if(term.op==='ObjectOneOf')return factory('objectOneOf',a.map(individual));
  if(term.op==='DataOneOf')return factory('dataOneOf',a.map(literal));
  if(term.op==='DatatypeRestriction'){
    if(a.length<3||a.length%2!==1)throw new AdapterNotSupportedError('invalid fixture facet pairs');
    const facets=[];for(let i=1;i<a.length;i+=2)facets.push({facet:iri(termAt(a,i)),value:literal(termAt(a,i+1))});
    return factory('datatypeRestriction',factory('datatype',iri(termAt(a,0))),facets);
  }
  if(/^(Object|Data)(SomeValuesFrom|AllValuesFrom)$/.test(term.op)){
    if(a.length!==2)throw new AdapterNotSupportedError('test adapter supports unary restrictions');
    return factory(term.op.charAt(0).toLowerCase()+term.op.slice(1),term.op.startsWith('Data')?dataProperty(termAt(a,0)):property(termAt(a,0)),expression(termAt(a,1),term.op.startsWith('Data')));
  }
  if(term.op==='ObjectHasValue')return factory('objectHasValue',property(termAt(a,0)),individual(termAt(a,1)));
  if(term.op==='DataHasValue')return factory('dataHasValue',dataProperty(termAt(a,0)),literal(termAt(a,1)));
  if(term.op==='ObjectHasSelf')return factory('objectHasSelf',property(termAt(a,0)));
  if(/^(Object|Data)(Min|Max|Exact)Cardinality$/.test(term.op)){
    if(a.length<2||a.length>3)throw new AdapterNotSupportedError('fixture cardinality arity');
    if(typeof termAt(a,0)!=='string'||!/^\d+$/.test(stringTerm(termAt(a,0)))||!Number.isSafeInteger(Number(termAt(a,0))))throw new AdapterNotSupportedError('invalid test cardinality');
    return factory(term.op.charAt(0).toLowerCase()+term.op.slice(1),Number(termAt(a,0)),term.op.startsWith('Data')?dataProperty(termAt(a,1)):property(termAt(a,1)),a[2]===undefined?undefined:expression(termAt(a,2),term.op.startsWith('Data')));
  }
  throw new AdapterNotSupportedError('unsupported fixture expression '+term.op);
}
function ruleArgument(term:Term,data=false):unknown {
  if(typeof term!=='string'){
    if(term.op!=='Variable'||term.args.length!==1)throw new AdapterNotSupportedError('invalid rule variable');
    return {type:'SWRLVariable',name:iri(termAt(term.args,0))};
  }
  return data?literal(term):individual(term);
}
function ruleAtom(term:Term):unknown {
  if(typeof term==='string')throw new AdapterNotSupportedError('rule atom expected');
  const a=term.args;
  const arity:Record<string,number>={ClassAtom:2,DataRangeAtom:2,ObjectPropertyAtom:3,DataPropertyAtom:3,SameIndividualAtom:2,DifferentIndividualsAtom:2};
  if(arity[term.op]===undefined||a.length!==arity[term.op])throw new AdapterNotSupportedError('unsupported rule atom or arity '+term.op);
  switch(term.op){
    case 'ClassAtom':return {type:'ClassAtom',classExpression:expression(termAt(a,0)),arg:ruleArgument(termAt(a,1))};
    case 'DataRangeAtom':return {type:'DataRangeAtom',dataRange:expression(termAt(a,0),true),arg:ruleArgument(termAt(a,1),true)};
    case 'ObjectPropertyAtom':return {type:'ObjectPropertyAtom',property:property(termAt(a,0)),arg1:ruleArgument(termAt(a,1)),arg2:ruleArgument(termAt(a,2))};
    case 'DataPropertyAtom':return {type:'DataPropertyAtom',property:dataProperty(termAt(a,0)),arg1:ruleArgument(termAt(a,1)),arg2:ruleArgument(termAt(a,2),true)};
    case 'SameIndividualAtom':return {type:'SameAsAtom',arg1:ruleArgument(termAt(a,0)),arg2:ruleArgument(termAt(a,1))};
    case 'DifferentIndividualsAtom':return {type:'DifferentFromAtom',arg1:ruleArgument(termAt(a,0)),arg2:ruleArgument(termAt(a,1))};
    default:throw new AdapterNotSupportedError('unsupported rule atom '+term.op);
  }
}
function axiom(term:Term):unknown {
  if(typeof term==='string')throw new AdapterNotSupportedError('axiom expected');
  const a=term.args;
  const fixed:Record<string,number>={Declaration:1,SubClassOf:2,ClassAssertion:2,ObjectPropertyAssertion:3,NegativeObjectPropertyAssertion:3,
    DataPropertyAssertion:3,NegativeDataPropertyAssertion:3,ObjectPropertyDomain:2,ObjectPropertyRange:2,DataPropertyDomain:2,DataPropertyRange:2,
    SubObjectPropertyOf:2,SubDataPropertyOf:2,InverseObjectProperties:2,DatatypeDefinition:2,HasKey:3,
    AnnotationPropertyDomain:2,AnnotationPropertyRange:2,SubAnnotationPropertyOf:2};
  if(fixed[term.op]!==undefined&&a.length!==fixed[term.op])throw new AdapterNotSupportedError('fixture axiom arity '+term.op);
  if(term.op==='Declaration'){
    const entity=termAt(a,0);if(typeof entity==='string')throw new AdapterNotSupportedError('declaration entity expected');
    const types:Record<string,string>={Class:'owlClass',NamedIndividual:'namedIndividual',ObjectProperty:'objectProperty',DataProperty:'dataProperty',Datatype:'datatype',AnnotationProperty:'annotationProperty'};
    const constructor=types[entity.op];if(constructor===undefined)throw new AdapterNotSupportedError('unsupported declared entity '+entity.op);
    return {axiomType:'Declaration',entity:factory(constructor,iri(termAt(entity.args,0)))};
  }
  switch(term.op){
    case 'DLSafeRule':{
      const [body,head]=a;
      if(a.length!==2||!body||!head||typeof body==='string'||typeof head==='string'||body.op!=='Body'||head.op!=='Head')throw new AdapterNotSupportedError('rule Body/Head expected');
      return {axiomType:'SWRLRule',body:body.args.map(ruleAtom),head:head.args.map(ruleAtom)};
    }
    case 'SubClassOf':return factory('subclassOf',expression(termAt(a,0)),expression(termAt(a,1)));
    case 'EquivalentClasses':return factory('equivalentClasses',a.map(x=>expression(x)));
    case 'DisjointClasses':return factory('disjointClasses',a.map(x=>expression(x)));
    case 'DisjointUnion':return factory('disjointUnion',expression(termAt(a,0)),a.slice(1).map(x=>expression(x)));
    case 'ClassAssertion':return factory('classAssertion',expression(termAt(a,0)),individual(termAt(a,1)));
    case 'ObjectPropertyAssertion':case 'NegativeObjectPropertyAssertion':return factory(term.op.charAt(0).toLowerCase()+term.op.slice(1),property(termAt(a,0)),individual(termAt(a,1)),individual(termAt(a,2)));
    case 'DataPropertyAssertion':case 'NegativeDataPropertyAssertion':return factory(term.op.charAt(0).toLowerCase()+term.op.slice(1),dataProperty(termAt(a,0)),individual(termAt(a,1)),literal(termAt(a,2)));
    case 'SameIndividual':return factory('sameIndividual',a.map(individual));
    case 'DifferentIndividuals':return factory('differentIndividuals',a.map(individual));
    case 'ObjectPropertyDomain':case 'ObjectPropertyRange':return {axiomType:term.op,property:property(termAt(a,0)),[term.op.endsWith('Domain')?'domain':'range']:expression(termAt(a,1))};
    case 'DataPropertyDomain':return {axiomType:term.op,property:dataProperty(termAt(a,0)),domain:expression(termAt(a,1))};
    case 'DataPropertyRange':return {axiomType:term.op,property:dataProperty(termAt(a,0)),range:expression(termAt(a,1),true)};
    case 'SubObjectPropertyOf':return typeof termAt(a,0)!=='string'&&compound(termAt(a,0)).op==='ObjectPropertyChain'?
      {axiomType:'SubObjectPropertyChainOf',propertyChain:compound(termAt(a,0)).args.map(property),superProperty:property(termAt(a,1))}:
      {axiomType:term.op,subProperty:property(termAt(a,0)),superProperty:property(termAt(a,1))};
    case 'SubDataPropertyOf':return {axiomType:term.op,subProperty:dataProperty(termAt(a,0)),superProperty:dataProperty(termAt(a,1))};
    case 'InverseObjectProperties':return {axiomType:term.op,firstProperty:property(termAt(a,0)),secondProperty:property(termAt(a,1))};
    case 'EquivalentObjectProperties':case 'DisjointObjectProperties':return {axiomType:term.op,properties:a.map(property)};
    case 'EquivalentDataProperties':case 'DisjointDataProperties':return {axiomType:term.op,properties:a.map(dataProperty)};
    case 'DatatypeDefinition':return {axiomType:term.op,datatype:factory('datatype',iri(termAt(a,0))),dataRange:expression(termAt(a,1),true)};
    case 'AnnotationPropertyDomain':case 'AnnotationPropertyRange':return {axiomType:term.op,property:{entityType:'AnnotationProperty',iri:iri(termAt(a,0))},[term.op.endsWith('Domain')?'domain':'range']:iri(termAt(a,1))};
    case 'SubAnnotationPropertyOf':return {axiomType:term.op,subProperty:{entityType:'AnnotationProperty',iri:iri(termAt(a,0))},superProperty:{entityType:'AnnotationProperty',iri:iri(termAt(a,1))}};
    case 'HasKey':{
      const objects=termAt(a,1),data=termAt(a,2);if(typeof objects==='string'||typeof data==='string'||objects.op!==''||data.op!=='')throw new AdapterNotSupportedError('key groups expected');
      return {axiomType:term.op,classExpression:expression(termAt(a,0)),propertyExpressions:[...objects.args.map(property),...data.args.map(dataProperty)]};
    }
  }
  if(/^(Functional|InverseFunctional|Reflexive|Irreflexive|Symmetric|Asymmetric|Transitive)ObjectProperty$/.test(term.op))return {axiomType:term.op,property:property(termAt(a,0))};
  if(term.op==='FunctionalDataProperty')return {axiomType:term.op,property:dataProperty(termAt(a,0))};
  throw new AdapterNotSupportedError('unsupported fixture axiom '+term.op);
}
export function modelForFunctionalAxioms(source:string):SourceModel{
  const axioms=parse(source).map(axiom);
  return {getAxioms:()=>axioms.slice(),getOntologyID:()=>({ontologyIRI:'file:/c/test.owl'})};
}
