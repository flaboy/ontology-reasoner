import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// Clark & Parsia and OWLAPI tools semantic visitors, OWLAPI dee53400.
// Apache-2.0 alternative. Both use real native reasoners, with separate query logic.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {createReasoner,createNonBufferingReasoner} from '../reasoner/Reasoner.mjs';
import type {InferenceType} from '../ConfigurationOptions.mjs';
import {LocalityOntologyManager} from './Locality.mjs';
import type {LocalityOntology} from './Locality.mjs';
import {ToolsSignature} from './ToolsLocalityEvaluator.mjs';
import {axiomSignature,entityKey} from './Signature.mjs';
export interface LegacySemanticKernel {
  isEntailed(axiom:InputAxiom):boolean;
  isSatisfiable(expression:E.ClassExpression):boolean;
  precomputeInferences(...types:InferenceType[]):void;
  dispose():void;
}
export interface LegacySemanticKernelFactory {
  createReasoner(ontology:LocalityOntology):LegacySemanticKernel;
  createNonBufferingReasoner(ontology:LocalityOntology):LegacySemanticKernel;
}
export const nativeLegacySemanticFactory:LegacySemanticKernelFactory={
  createReasoner:ontology=>createReasoner(ontology,{freshEntityPolicy:'ALLOW'}),
  createNonBufferingReasoner:ontology=>createNonBufferingReasoner(ontology,{freshEntityPolicy:'ALLOW'}),
};
function uniqueClasses(values:Iterable<E.ClassExpression>):E.ClassExpression[]{return [...new Map([...values].map(value=>[E.structuralKey(value),value])).values()];}
/** Legacy BOTTOM replacement deliberately differs from the native locality rewrite. */
export class ManchesterSemanticLocalityEvaluator {
  readonly #manager:LocalityOntologyManager;readonly #ontology:LocalityOntology;readonly #kernel:LegacySemanticKernel;#closed=false;
  constructor(manager=new LocalityOntologyManager(),factory:LegacySemanticKernelFactory=nativeLegacySemanticFactory){
    this.#manager=manager;this.#ontology=manager.createOntology();
    try{this.#kernel=factory.createNonBufferingReasoner(this.#ontology);}catch(error){manager.removeOntology(this.#ontology);throw error;}
  }
  isLocal(axiom:InputAxiom,signature:Iterable<NormalizationEntity>):boolean {
    if(this.#closed)throw new Error('Legacy semantic evaluator is closed');
    if(isRule(axiom))throw new TypeError('Legacy bottom replacer produced no axiom');
    const keys=new Set([...signature].map(entityKey));
    const classExpression=(value:E.ClassExpression):E.ClassExpression=>{
      switch(value.type){
        // The source does not special-case owl:Thing outside the signature.
        case S.OWLClass:return keys.has(entityKey(value))?value:E.owlNothing();
        case S.ObjectComplementOf:return E.objectComplementOf(classExpression(value.operand));
        case S.ObjectIntersectionOf:return E.objectIntersectionOf(uniqueClasses(value.operands.map(classExpression)));
        case S.ObjectUnionOf:return E.objectUnionOf(uniqueClasses(value.operands.map(classExpression)));
        case S.ObjectSomeValuesFrom:return keys.has(entityKey(E.namedPropertyOf(value.property)))?E.objectSomeValuesFrom(value.property,classExpression(value.filler)):E.owlNothing();
        case S.ObjectAllValuesFrom:return keys.has(entityKey(E.namedPropertyOf(value.property)))?E.objectAllValuesFrom(value.property,classExpression(value.filler)):E.owlThing();
        case S.ObjectMinCardinality:case S.ObjectExactCardinality:return keys.has(entityKey(E.namedPropertyOf(value.property)))?value:E.owlNothing();
        case S.ObjectMaxCardinality:return keys.has(entityKey(E.namedPropertyOf(value.property)))?value:E.owlThing();
        case S.DataSomeValuesFrom:case S.DataMinCardinality:case S.DataExactCardinality:return keys.has(entityKey(value.property))?value:E.owlNothing();
        case S.DataAllValuesFrom:case S.DataMaxCardinality:return keys.has(entityKey(value.property))?value:E.owlThing();
        case S.DataHasValue:case S.ObjectHasValue:case S.ObjectHasSelf:case S.ObjectOneOf:return E.owlNothing();
      }
    };
    switch(axiom.axiomType){
      case S.SubClassOf:{const sup=classExpression(axiom.superClass),sub=classExpression(axiom.subClass);return this.#kernel.isEntailed(E.subclassOf(sub,sup));}
      case S.EquivalentClasses:{const expressions=uniqueClasses(axiom.classExpressions.map(classExpression));return expressions.length===2&&this.#kernel.isEntailed(E.equivalentClasses(expressions));}
      case S.DisjointClasses:uniqueClasses(axiom.classExpressions.map(classExpression));return true;
      default:throw new TypeError('Legacy bottom replacer produced no axiom');
    }
  }
  /** Adapter-owned release; source query/replacement behaviour remains unchanged. */
  close():void{if(this.#closed)return;this.#closed=true;try{this.#kernel.dispose();}finally{this.#manager.removeOntology(this.#ontology);}}
}

export function nestedClassExpressions(axiom:InputAxiom):Set<E.ClassExpression>{
  const values=new Map<string,E.ClassExpression>();
  const add=(value:E.ClassExpression):void=>{
    const key=E.structuralKey(value);if(values.has(key))return;values.set(key,value);
    switch(value.type){
      case S.ObjectComplementOf:add(value.operand);return;
      case S.ObjectIntersectionOf:case S.ObjectUnionOf:for(const operand of value.operands)add(operand);return;
      case S.ObjectSomeValuesFrom:case S.ObjectAllValuesFrom:add(value.filler);return;
      case S.ObjectMinCardinality:case S.ObjectMaxCardinality:case S.ObjectExactCardinality:add(E.cardinalityFiller(value,false));return;
      default:return;
    }
  };
  if(isRule(axiom)){for(const atom of [...axiom.body,...axiom.head])if(atom.type==='ClassAtom')add(atom.classExpression);}
  else switch(axiom.axiomType){
    case S.SubClassOf:add(axiom.subClass);add(axiom.superClass);break;
    case S.EquivalentClasses:case S.DisjointClasses:for(const value of axiom.classExpressions)add(value);break;
    case S.DisjointUnion:add(axiom.owlClass);for(const value of axiom.classExpressions)add(value);break;
    case S.ClassAssertion:add(axiom.classExpression);break;
    case S.HasKey:add(axiom.classExpression);break;
    case S.ObjectPropertyDomain:case S.DataPropertyDomain:add(axiom.domain);break;
    case S.ObjectPropertyRange:add(axiom.range);break;
    default:break;
  }
  return new Set(values.values());
}
export class ToolsSemanticLocalityEvaluator {
  readonly #manager:LocalityOntologyManager;readonly #factory:LegacySemanticKernelFactory;
  readonly #expressions=new Map<string,Set<E.ClassExpression>>();
  readonly #owned:{ontology:LocalityOntology;kernel:LegacySemanticKernel}[]=[];
  #kernel:LegacySemanticKernel|null=null;#signature=new ToolsSignature();#local=true;#closed=false;
  constructor(manager=new LocalityOntologyManager(),factory:LegacySemanticKernelFactory=nativeLegacySemanticFactory){this.#manager=manager;this.#factory=factory;}
  getSignature():ToolsSignature{return this.#signature;}
  setSignatureValue(signature:ToolsSignature):void{this.#signature=signature;}
  isTopEquivalent(_expression:E.ClassExpression|E.DataRange|E.ObjectPropertyExpression|E.OWLLiteral):boolean{return false;}
  isBotEquivalent(_expression:E.ClassExpression|E.DataRange|E.ObjectPropertyExpression|E.OWLLiteral):boolean{return false;}
  preprocess(axioms:Iterable<InputAxiom>):void {
    if(this.#closed)throw new Error('Legacy semantic evaluator is closed');
    this.#expressions.clear();const signature=new Map<string,NormalizationEntity>();
    for(const axiom of axioms){const key=E.structuralKey(axiom),expressions=this.#expressions.get(key)??new Set();for(const expression of nestedClassExpressions(axiom))expressions.add(expression);this.#expressions.set(key,expressions);for(const entity of axiomSignature(axiom))signature.set(entityKey(entity),entity);}
    const declarations:InputAxiom[]=[...signature.values()].map(entity=>({axiomType:S.Declaration,entity})),ontology=this.#manager.createOntology(declarations);
    let kernel:LegacySemanticKernel;try{kernel=this.#factory.createReasoner(ontology);}catch(error){this.#manager.removeOntology(ontology);throw error;}
    this.#owned.push({ontology,kernel});this.#kernel=kernel;kernel.precomputeInferences('CLASS_HIERARCHY');
  }
  local(axiom:InputAxiom):boolean {
    if(this.#closed)throw new Error('Legacy semantic evaluator is closed');
    const result=this.visit(axiom);this.#local=result;return this.#local;
  }
  private visit(axiom:InputAxiom):boolean {
    if(isRule(axiom))return this.#local;
    const kernel=this.#kernel;
    const entails=(value:InputAxiom)=>{if(kernel===null)throw new TypeError('Legacy semantic kernel has not been preprocessed');return kernel.isEntailed(value);};
    const expressions=()=>{const values=this.#expressions.get(E.structuralKey(axiom));if(values===undefined)throw new TypeError('Legacy expression map returned null');return values;};
    const disjoint=(values:readonly E.ClassExpression[])=>{for(let i=0;i<values.length;i++)for(let j=i+1;j<values.length;j++){const first=values[i],second=values[j];if(first===undefined||second===undefined)throw new RangeError('Missing disjoint class expression');if(!entails(E.disjointClasses([first,second])))return false;}return true;};
    switch(axiom.axiomType){
      case S.Declaration:return true;
      case S.EquivalentClasses:{this.#local=false;const first=axiom.classExpressions[0];if(first===undefined)throw new RangeError('Missing first equivalent class');for(const other of axiom.classExpressions.slice(1))if(!entails(E.equivalentClasses([first,other])))return false;return true;}
      case S.DisjointClasses:this.#local=false;return disjoint(axiom.classExpressions);
      case S.DisjointUnion:this.#local=false;return entails(E.equivalentClasses([axiom.owlClass,E.objectIntersectionOf(axiom.classExpressions)]))&&disjoint(axiom.classExpressions);
      case S.EquivalentObjectProperties:{this.#local=false;const first=axiom.properties[0];if(first===undefined)throw new RangeError('Missing first equivalent property');for(const other of axiom.properties.slice(1))if(!entails({axiomType:S.SubObjectPropertyOf,subProperty:first,superProperty:other})||!entails({axiomType:S.SubObjectPropertyOf,subProperty:other,superProperty:first}))return false;return true;}
      case S.EquivalentDataProperties:{this.#local=false;const first=axiom.properties[0];if(first===undefined)throw new RangeError('Missing first equivalent property');for(const other of axiom.properties.slice(1))if(!entails({axiomType:S.SubDataPropertyOf,subProperty:first,superProperty:other})||!entails({axiomType:S.SubDataPropertyOf,subProperty:other,superProperty:first}))return false;return true;}
      case S.SameIndividual:case S.DifferentIndividuals:return false;
      case S.InverseObjectProperties:{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Missing inverse property');return entails({axiomType:S.SubObjectPropertyOf,subProperty:first,superProperty:E.objectInverseOf(second)})&&entails({axiomType:S.SubObjectPropertyOf,subProperty:E.objectInverseOf(first),superProperty:second});}
      case S.ObjectPropertyDomain:case S.DataPropertyDomain:{this.#local=true;for(const expression of expressions()){const actual=entails(E.subclassOf(expression,axiom.domain));this.#local=actual&&this.#local;}return this.#local;}
      case S.ObjectPropertyRange:case S.DataPropertyRange:{this.#local=true;for(const expression of expressions()){if(kernel===null)throw new TypeError('Missing semantic kernel');const actual=!kernel.isSatisfiable(expression);this.#local=actual&&this.#local;}return this.#local;}
      case S.DisjointObjectProperties:case S.DisjointDataProperties:case S.SubObjectPropertyChainOf:case S.SubObjectPropertyOf:case S.SubDataPropertyOf:case S.TransitiveObjectProperty:case S.ReflexiveObjectProperty:case S.IrreflexiveObjectProperty:case S.SymmetricObjectProperty:case S.AsymmetricObjectProperty:case S.FunctionalObjectProperty:case S.FunctionalDataProperty:case S.InverseFunctionalObjectProperty:case S.SubClassOf:case S.ClassAssertion:case S.ObjectPropertyAssertion:case S.NegativeObjectPropertyAssertion:case S.DataPropertyAssertion:case S.NegativeDataPropertyAssertion:return entails(axiom);
      default:return this.#local;
    }
  }
  /** Release the source checker's owned kernels when its comparison session ends. */
  close():void {
    if(this.#closed)return;this.#closed=true;const errors:unknown[]=[];
    for(const {kernel,ontology}of this.#owned)try{kernel.dispose();}catch(error){errors.push(error);}finally{this.#manager.removeOntology(ontology);}
    this.#owned.length=0;this.#kernel=null;this.#expressions.clear();if(errors.length)throw new AggregateError(errors,'Legacy semantic cleanup failed');
  }
}
