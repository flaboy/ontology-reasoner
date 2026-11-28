// Test-only OWLAPI construction adapter; no reasoning or expected answers here.
import { factory,AdapterNotSupportedError } from './model-factory.ts';
import {sourceIRI} from './property-results.ts';
const direct:Record<string,{target:string;arity:number[];collection?:boolean}>={
  getOWLClass:{target:'owlClass',arity:[1]}, getOWLDatatype:{target:'datatype',arity:[1]},
  getOWLObjectProperty:{target:'objectProperty',arity:[1]},getOWLDataProperty:{target:'dataProperty',arity:[1]},
  getOWLNamedIndividual:{target:'namedIndividual',arity:[1]},getOWLAnonymousIndividual:{target:'anonymousIndividual',arity:[1]},
  getOWLThing:{target:'owlThing',arity:[0]},getOWLNothing:{target:'owlNothing',arity:[0]},getTopDatatype:{target:'topDatatype',arity:[0]},
  getOWLTopObjectProperty:{target:'topObjectProperty',arity:[0]},getOWLBottomObjectProperty:{target:'bottomObjectProperty',arity:[0]},
  getOWLTopDataProperty:{target:'topDataProperty',arity:[0]},getOWLBottomDataProperty:{target:'bottomDataProperty',arity:[0]},
  getOWLObjectInverseOf:{target:'objectInverseOf',arity:[1]},getOWLObjectComplementOf:{target:'objectComplementOf',arity:[1]},
  getOWLObjectSomeValuesFrom:{target:'objectSomeValuesFrom',arity:[2]},getOWLObjectAllValuesFrom:{target:'objectAllValuesFrom',arity:[2]},
  getOWLObjectHasValue:{target:'objectHasValue',arity:[2]},getOWLObjectHasSelf:{target:'objectHasSelf',arity:[1]},
  getOWLObjectIntersectionOf:{target:'objectIntersectionOf',arity:[],collection:true},getOWLObjectUnionOf:{target:'objectUnionOf',arity:[],collection:true},
  getOWLObjectOneOf:{target:'objectOneOf',arity:[],collection:true},
  getOWLDataComplementOf:{target:'dataComplementOf',arity:[1]},getOWLDataSomeValuesFrom:{target:'dataSomeValuesFrom',arity:[2]},
  getOWLDataAllValuesFrom:{target:'dataAllValuesFrom',arity:[2]},getOWLDataHasValue:{target:'dataHasValue',arity:[2]},
  getOWLDataIntersectionOf:{target:'dataIntersectionOf',arity:[],collection:true},getOWLDataUnionOf:{target:'dataUnionOf',arity:[],collection:true},
  getOWLDataOneOf:{target:'dataOneOf',arity:[],collection:true},
  getOWLObjectMinCardinality:{target:'objectMinCardinality',arity:[2,3]},getOWLObjectMaxCardinality:{target:'objectMaxCardinality',arity:[2,3]},
  getOWLObjectExactCardinality:{target:'objectExactCardinality',arity:[2,3]},getOWLDataMinCardinality:{target:'dataMinCardinality',arity:[2,3]},
  getOWLDataMaxCardinality:{target:'dataMaxCardinality',arity:[2,3]},getOWLDataExactCardinality:{target:'dataExactCardinality',arity:[2,3]},
  getOWLSubClassOfAxiom:{target:'subclassOf',arity:[2]},getOWLClassAssertionAxiom:{target:'classAssertion',arity:[2]},
  getOWLObjectPropertyAssertionAxiom:{target:'objectPropertyAssertion',arity:[3]},getOWLNegativeObjectPropertyAssertionAxiom:{target:'negativeObjectPropertyAssertion',arity:[3]},
  getOWLDataPropertyAssertionAxiom:{target:'dataPropertyAssertion',arity:[3]},getOWLNegativeDataPropertyAssertionAxiom:{target:'negativeDataPropertyAssertion',arity:[3]},
  getOWLEquivalentClassesAxiom:{target:'equivalentClasses',arity:[],collection:true},getOWLDisjointClassesAxiom:{target:'disjointClasses',arity:[],collection:true},
  getOWLSameIndividualAxiom:{target:'sameIndividual',arity:[],collection:true},getOWLDifferentIndividualsAxiom:{target:'differentIndividuals',arity:[],collection:true}
};
export const dataFactoryMethods=new Set([...Object.keys(direct),'getOWLLiteral','getOWLDeclarationAxiom']);
export const IRI=Object.assign(sourceIRI,{create:(value:string):string=>value});
export const OWLManager={createOWLOntologyManager:()=>({getOWLDataFactory:()=>m_dataFactory})};
export const m_dataFactory:Record<string,(...args:unknown[])=>unknown>=new Proxy({}, {get(_target,key){
  if(typeof key!=='string'||!dataFactoryMethods.has(key))throw new AdapterNotSupportedError('unported OWLDataFactory method '+String(key));
  return (...args:unknown[]):unknown=>{
    if(key==='getOWLLiteral'){
      if(args.length<1||args.length>2||typeof args[0]!=='string')throw new AdapterNotSupportedError('unported OWLLiteral overload');
      const [value,kind]=args;
      return typeof kind==='string'?factory('literal',value,null,kind):factory('literal',value,kind);
    }
    if(key==='getOWLDeclarationAxiom'){
      if(args.length!==1)throw new AdapterNotSupportedError('unported declaration overload');
      return {axiomType:'Declaration',entity:args[0]};
    }
    const spec=direct[key];
    if(spec.collection){
      const values=args.length===1&&(Array.isArray(args[0])||args[0] instanceof Set)?Array.from(args[0] as Iterable<unknown>):args;
      return factory(spec.target,values);
    }
    if(!spec.arity.includes(args.length))throw new AdapterNotSupportedError('unported factory overload '+key);
    return factory(spec.target,...args);
  };
}});
