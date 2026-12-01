import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// Adapted from OWLAPI dee53400f3da0fe009bd50af1285b28095fa5178,
// SemanticLocalityEvaluator (Marc Robin Nolte, 2020), Apache-2.0 alternative.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import {entityKey,axiomSignature} from './Signature.mjs';
import {UnsupportedLocalityError} from './Locality.mjs';
import type {SemanticLocalityKind,LocalityReasoner} from './Locality.mjs';
export interface LocalityRewriting {readonly auxiliaryAxioms:readonly NormalizationAxiom[];readonly rewrittenAxioms:readonly NormalizationAxiom[]}
import {builtInDatatypeIRIs,builtInValueSpaces} from './DatatypeVocabulary.mjs';
export {builtInDatatypeIRIs,builtInValueSpaces} from './DatatypeVocabulary.mjs';
const universal=E.topObjectProperty(),nothing=E.owlNothing(),thing=E.owlThing();
const truth=(value:boolean)=>value?thing:nothing;
const topObject=(property:E.ObjectPropertyExpression)=>E.isTopObjectProperty(E.namedPropertyOf(property));
const bottomObject=(property:E.ObjectPropertyExpression)=>E.isBottomObjectProperty(E.namedPropertyOf(property));
function sameIndividual(left:E.Individual,right:E.Individual):boolean{return E.structuralKey(left)===E.structuralKey(right);}
export class LocalityRewriter {
  readonly #kind:SemanticLocalityKind;
  readonly #signature:ReadonlySet<string>;
  readonly #reasoner:LocalityReasoner;
  readonly #extraValues:number;
  readonly #thresholds:Set<number>|null;
  readonly #goals:NormalizationAxiom[]=[];
  readonly #auxiliary:NormalizationAxiom[]=[];
  readonly #dataChecks=new Map<string,Map<number,boolean>>();
  readonly #prefix='urn:ontology-reasoner:locality:'+crypto.randomUUID()+':';
  #nextFresh=0;
  #used=false;
  constructor(kind:SemanticLocalityKind,signature:Iterable<NormalizationEntity>,reasoner:LocalityReasoner,extraValues:number,thresholds:Set<number>|null){
    this.#kind=kind;this.#signature=new Set([...signature].map(entityKey));this.#reasoner=reasoner;this.#extraValues=extraValues;this.#thresholds=thresholds;
  }
  private fresh(kind:string):string{return this.#prefix+kind+this.#nextFresh++;}
  private tautology():NormalizationAxiom{return E.subclassOf(thing,thing);}
  private contradiction():NormalizationAxiom{return E.subclassOf(thing,nothing);}
  private add(axiom:NormalizationAxiom):void{this.#goals.push(axiom);}
  private auxiliary(axiom:NormalizationAxiom):void{this.#auxiliary.push(axiom);}
  rewrite(axiom:InputAxiom):LocalityRewriting {
    if(this.#used)throw new Error('Locality rewriters are single-use');this.#used=true;
    if(isRule(axiom))throw new UnsupportedLocalityError('SWRL rules require separate locality semantics');
    if(axiom.axiomType==='ImportsDeclaration')throw new UnsupportedLocalityError('Imports are not logical locality axioms');
    this.axiom(axiom);
    if(this.#goals.length===0)throw new UnsupportedLocalityError('Logical axiom produced no locality goals');
    for(const value of [...this.#goals,...this.#auxiliary])for(const entity of axiomSignature(value))if(entity.entityType===S.Datatype&&!builtInDatatypeIRIs.has(entity.iri))throw new UnsupportedLocalityError('Undefined datatype requires a separate datatype theory: '+entity.iri);
    return {auxiliaryAxioms:this.#auxiliary.slice(),rewrittenAxioms:this.#goals.slice()};
  }
  private property(property:E.ObjectPropertyExpression):E.ObjectPropertyExpression {
    const named=E.namedPropertyOf(property);return this.#signature.has(entityKey(named))||topObject(property)||bottomObject(property)?property:this.#kind==='BOTTOM'?E.bottomObjectProperty():universal;
  }
  private dataProperty(property:E.OWLDataProperty):E.OWLDataProperty{return this.#signature.has(entityKey(property))||E.isTopDataProperty(property)||E.isBottomDataProperty(property)?property:this.#kind==='BOTTOM'?E.bottomDataProperty():E.topDataProperty();}
  private requireNamed(individual:E.Individual):void{if(individual instanceof E.OWLAnonymousIndividual)throw new UnsupportedLocalityError('Anonymous individuals inside class expressions require shared existential scope');}
  private globalBoolean():E.OWLClass {
    const proxy=E.owlClass(this.fresh('global-'));this.auxiliary(E.equivalentClasses([proxy,E.objectSomeValuesFrom(universal,proxy)]));return proxy;
  }
  private cover(n:number):E.ClassExpression{return n===0?nothing:E.objectOneOf(Array.from({length:n},()=>E.namedIndividual(this.fresh('cover-'))));}
  private enough(n:number,filler:E.ClassExpression):E.ClassExpression{return E.objectSomeValuesFrom(universal,E.objectMinCardinality(n,E.objectProperty(this.fresh('simple-')),filler));}
  private checkBound(n:number):void{if(n>256)throw new UnsupportedLocalityError('Global object cardinality exceeds the 256 nominal proxy limit');}
  private globalAtLeast(n:number,filler:E.ClassExpression):E.ClassExpression {
    if(n===0)return thing;if(n===1)return E.objectSomeValuesFrom(universal,filler);this.checkBound(n);
    const proxy=this.globalBoolean();this.auxiliary(E.subclassOf(proxy,this.enough(n,filler)));
    this.auxiliary(E.subclassOf(E.objectIntersectionOf([E.objectComplementOf(proxy),filler]),this.cover(n-1)));return proxy;
  }
  private globalAtMost(n:number,filler:E.ClassExpression):E.ClassExpression {
    if(n===0)return E.objectAllValuesFrom(universal,E.objectComplementOf(filler));this.checkBound(n);
    const proxy=this.globalBoolean();this.auxiliary(E.subclassOf(E.objectIntersectionOf([proxy,filler]),this.cover(n)));
    this.auxiliary(E.subclassOf(E.objectComplementOf(proxy),this.enough(n+1,filler)));return proxy;
  }
  private includesExtra(range:E.DataRange):boolean {
    switch(range.type){
      case S.Datatype:if(!builtInDatatypeIRIs.has(range.iri))throw new UnsupportedLocalityError('Undefined datatype: '+range.iri);return E.isTopDatatype(range);
      case S.DataComplementOf:return !this.includesExtra(range.operand);
      case S.DataIntersectionOf:{const flags=range.operands.map(value=>this.includesExtra(value));return flags.every(Boolean);}
      case S.DataUnionOf:{const flags=range.operands.map(value=>this.includesExtra(value));return flags.some(Boolean);}
      case S.DatatypeRestriction:if(!builtInDatatypeIRIs.has(range.datatype.iri))throw new UnsupportedLocalityError('Undefined datatype: '+range.datatype.iri);for(const facet of range.facetRestrictions)if(!builtInDatatypeIRIs.has(facet.value.getDatatypeIRI()))throw new UnsupportedLocalityError('Undefined facet literal datatype');return false;
      case S.DataOneOf:for(const literal of range.values)if(!builtInDatatypeIRIs.has(literal.getDatatypeIRI()))throw new UnsupportedLocalityError('Undefined literal datatype');return false;
    }
  }
  private fixedAtLeast(range:E.DataRange,n:number):boolean {
    if(n<=0)return true;const fixed=this.includesExtra(range)?E.dataIntersectionOf([range,builtInValueSpaces()]):range,key=E.structuralKey(fixed);
    let cache=this.#dataChecks.get(key);if(cache===undefined){cache=new Map();this.#dataChecks.set(key,cache);}
    const previous=cache.get(n);if(previous!==undefined)return previous;
    const result=this.#reasoner.isSatisfiable(E.dataMinCardinality(n,E.dataProperty(this.fresh('datatype-probe-')),fixed));cache.set(n,result);return result;
  }
  private dataAtLeast(range:E.DataRange,n:number):boolean {
    if(n<=0||this.fixedAtLeast(range,n))return true;if(!this.includesExtra(range))return false;
    let low=0,high=n;while(low+1<high){const mid=low+Math.floor((high-low)/2);if(this.fixedAtLeast(range,mid))low=mid;else high=mid;}
    const threshold=n-low;if(threshold>256)throw new UnsupportedLocalityError('Data-domain threshold exceeds 256');this.#thresholds?.add(threshold);return this.#extraValues>=threshold;
  }
  private dataUniversal(range:E.DataRange):boolean{const complement=E.dataComplementOf(range);return !this.includesExtra(complement)&&!this.fixedAtLeast(complement,1);}
  private expression(value:E.ClassExpression):E.ClassExpression {
    switch(value.type){
      case S.OWLClass:return this.#signature.has(entityKey(value))||E.isOWLThing(value)||E.isOWLNothing(value)?value:truth(this.#kind==='TOP');
      case S.ObjectComplementOf:return E.objectComplementOf(this.expression(value.operand));
      case S.ObjectIntersectionOf:return E.objectIntersectionOf(value.operands.map(item=>this.expression(item)));
      case S.ObjectUnionOf:return E.objectUnionOf(value.operands.map(item=>this.expression(item)));
      case S.ObjectOneOf:for(const item of value.individuals)this.requireNamed(item);return value;
      case S.ObjectSomeValuesFrom:{const property=this.property(value.property),filler=this.expression(value.filler);return bottomObject(property)||E.isOWLNothing(filler)?nothing:E.objectSomeValuesFrom(property,filler);}
      case S.ObjectAllValuesFrom:{const property=this.property(value.property),filler=this.expression(value.filler);return bottomObject(property)||E.isOWLThing(filler)?thing:E.objectAllValuesFrom(property,filler);}
      case S.ObjectHasSelf:{const property=this.property(value.property);return bottomObject(property)?nothing:topObject(property)?thing:E.objectHasSelf(property);}
      case S.ObjectHasValue:{const individual=value.value;this.requireNamed(individual);const property=this.property(value.property);return bottomObject(property)?nothing:topObject(property)?thing:E.objectHasValue(property,individual);}
      case S.ObjectMinCardinality:case S.ObjectMaxCardinality:case S.ObjectExactCardinality:{
        const property=this.property(value.property),filler=this.expression(E.cardinalityFiller(value,false)),n=value.cardinality;
        if(value.type===S.ObjectMinCardinality)return n===0?thing:bottomObject(property)||E.isOWLNothing(filler)?nothing:topObject(property)?this.globalAtLeast(n,filler):E.objectMinCardinality(n,property,filler);
        if(value.type===S.ObjectMaxCardinality)return bottomObject(property)||E.isOWLNothing(filler)?thing:topObject(property)?this.globalAtMost(n,filler):E.objectMaxCardinality(n,property,filler);
        return bottomObject(property)||E.isOWLNothing(filler)?truth(n===0):topObject(property)?E.objectIntersectionOf([this.globalAtLeast(n,filler),this.globalAtMost(n,filler)]):E.objectExactCardinality(n,property,filler);
      }
      case S.DataSomeValuesFrom:{const property=this.dataProperty(value.property);return E.isBottomDataProperty(property)?nothing:E.isTopDataProperty(property)?truth(this.dataAtLeast(value.filler,1)):E.dataSomeValuesFrom(property,value.filler);}
      case S.DataAllValuesFrom:{const property=this.dataProperty(value.property);return E.isBottomDataProperty(property)||E.isTopDatatype(value.filler)?thing:E.isTopDataProperty(property)?truth(!this.dataAtLeast(E.dataComplementOf(value.filler),1)):E.dataAllValuesFrom(property,value.filler);}
      case S.DataHasValue:{const property=this.dataProperty(value.property);return E.isBottomDataProperty(property)?nothing:E.isTopDataProperty(property)?thing:E.dataHasValue(property,value.value);}
      case S.DataMinCardinality:case S.DataMaxCardinality:case S.DataExactCardinality:{
        const property=this.dataProperty(value.property),filler=E.cardinalityFiller(value,true),n=value.cardinality;
        if(value.type===S.DataMinCardinality)return n===0?thing:E.isBottomDataProperty(property)?nothing:E.isTopDataProperty(property)?truth(this.dataAtLeast(filler,n)):E.dataMinCardinality(n,property,filler);
        if(E.isBottomDataProperty(property))return truth(value.type===S.DataMaxCardinality||n===0);
        if(E.isTopDataProperty(property)){
          if(n>=2147483647)throw new UnsupportedLocalityError('Data cardinality exceeds source integer bound');
          if(value.type===S.DataMaxCardinality)return truth(!this.dataAtLeast(filler,n+1));
          const enough=this.dataAtLeast(filler,n),more=this.dataAtLeast(filler,n+1);return truth(enough&&!more);
        }
        return value.type===S.DataMaxCardinality?E.dataMaxCardinality(n,property,filler):E.dataExactCardinality(n,property,filler);
      }
    }
  }
  private equivalent(expressions:readonly E.ClassExpression[]):void {const first=expressions[0];if(first===undefined)throw new TypeError('Empty equivalent classes');for(const other of expressions.slice(1)){this.add(E.subclassOf(first,other));this.add(E.subclassOf(other,first));}}
  private disjoint(expressions:readonly E.ClassExpression[]):void {for(const [i,first] of expressions.entries())for(const other of expressions.slice(i+1))this.add(E.subclassOf(E.objectIntersectionOf([first,other]),nothing));}
  private holdsAt(individual:E.Individual,condition:E.ClassExpression):NormalizationAxiom{return individual instanceof E.OWLAnonymousIndividual?E.subclassOf(thing,E.objectSomeValuesFrom(universal,condition)):E.subclassOf(E.objectOneOf([individual]),condition);}
  private relatedTo(property:E.ObjectPropertyExpression,subject:E.Individual,object:E.Individual):E.ClassExpression{return object instanceof E.OWLNamedIndividual?E.objectHasValue(property,object):sameIndividual(subject,object)?E.objectHasSelf(property):E.objectSomeValuesFrom(property,thing);}
  private dataSub(sub:E.OWLDataProperty,sup:E.OWLDataProperty):NormalizationAxiom{return E.isBottomDataProperty(sub)||E.isTopDataProperty(sup)||E.exprEquals(sub,sup)?this.tautology():E.isTopDataProperty(sub)?this.contradiction():{axiomType:S.SubDataPropertyOf,subProperty:sub,superProperty:sup};}
  private singletonDomain():NormalizationAxiom{return E.subclassOf(thing,E.objectOneOf([E.namedIndividual(this.fresh('singleton-'))]));}
  private axiom(axiom:NormalizationAxiom):void {
    switch(axiom.axiomType){
      case S.Declaration:case S.AnnotationAssertion:case S.AnnotationPropertyDomain:case S.AnnotationPropertyRange:case S.SubAnnotationPropertyOf:this.add(this.tautology());return;
      case S.SubClassOf:this.add(E.subclassOf(this.expression(axiom.subClass),this.expression(axiom.superClass)));return;
      case S.EquivalentClasses:this.equivalent(axiom.classExpressions.map(item=>this.expression(item)));return;
      case S.DisjointClasses:this.disjoint(axiom.classExpressions.map(item=>this.expression(item)));return;
      case S.DisjointUnion:{const rhs=axiom.classExpressions.map(item=>this.expression(item));this.equivalent([this.expression(axiom.owlClass),E.objectUnionOf(rhs)]);this.disjoint(rhs);return;}
      case S.ClassAssertion:this.add(this.holdsAt(axiom.individual,this.expression(axiom.classExpression)));return;
      case S.SameIndividual:{const names=axiom.individuals.filter((item):item is E.OWLNamedIndividual=>item instanceof E.OWLNamedIndividual);this.add(names.length===axiom.individuals.length?axiom:names.length<2?this.tautology():E.sameIndividual(names));return;}
      case S.DifferentIndividuals:this.add(axiom.individuals.some(item=>item instanceof E.OWLAnonymousIndividual)?this.contradiction():axiom);return;
      case S.ObjectPropertyDomain:this.add({...axiom,property:this.property(axiom.property),domain:this.expression(axiom.domain)});return;
      case S.ObjectPropertyRange:this.add({...axiom,property:this.property(axiom.property),range:this.expression(axiom.range)});return;
      case S.DataPropertyDomain:{const property=this.dataProperty(axiom.property),domain=this.expression(axiom.domain);this.add(E.isBottomDataProperty(property)?this.tautology():E.isTopDataProperty(property)?E.subclassOf(thing,domain):{...axiom,property,domain});return;}
      case S.DataPropertyRange:{const property=this.dataProperty(axiom.property);this.add(E.isBottomDataProperty(property)||this.dataUniversal(axiom.range)?this.tautology():this.contradiction());return;}
      case S.SubObjectPropertyOf:this.add({...axiom,subProperty:this.property(axiom.subProperty),superProperty:this.property(axiom.superProperty)});return;
      case S.SubDataPropertyOf:this.add(this.dataSub(this.dataProperty(axiom.subProperty),this.dataProperty(axiom.superProperty)));return;
      case S.SubObjectPropertyChainOf:{
        const chain=axiom.propertyChain.map(item=>this.property(item)),sup=this.property(axiom.superProperty);
        if(chain.some(bottomObject)||topObject(sup))this.add(this.tautology());
        else if(bottomObject(sup)){let noPath:E.ClassExpression=nothing;for(const property of chain.slice().reverse())noPath=E.objectAllValuesFrom(property,noPath);this.add(E.subclassOf(thing,noPath));}
        else if(chain.some(topObject))throw new UnsupportedLocalityError('Universal role in nontrivial property chain');
        else this.add({...axiom,propertyChain:chain,superProperty:sup});return;
      }
      case S.InverseObjectProperties:{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Incomplete inverse property axiom');this.add({axiomType:S.InverseObjectProperties,firstProperty:this.property(first),secondProperty:this.property(second)});return;}
      case S.EquivalentObjectProperties:{const values=axiom.properties.map(item=>this.property(item)),first=values[0];if(first===undefined)throw new TypeError('Empty property equivalence');for(const other of values.slice(1)){this.add({axiomType:S.SubObjectPropertyOf,subProperty:first,superProperty:other});this.add({axiomType:S.SubObjectPropertyOf,subProperty:other,superProperty:first});}return;}
      case S.EquivalentDataProperties:{const values=axiom.properties.map(item=>this.dataProperty(item)),first=values[0];if(first===undefined)throw new TypeError('Empty data property equivalence');for(const other of values.slice(1)){this.add(this.dataSub(first,other));this.add(this.dataSub(other,first));}return;}
      case S.DisjointObjectProperties:{const values=axiom.properties.map(item=>this.property(item));for(const [i,p] of values.entries())for(const q of values.slice(i+1))this.add(bottomObject(p)||bottomObject(q)?this.tautology():topObject(p)&&topObject(q)?this.contradiction():topObject(p)?{axiomType:S.SubObjectPropertyOf,subProperty:q,superProperty:E.bottomObjectProperty()}:topObject(q)||E.exprEquals(p,q)?{axiomType:S.SubObjectPropertyOf,subProperty:p,superProperty:E.bottomObjectProperty()}:{...axiom,properties:[p,q]});return;}
      case S.DisjointDataProperties:{const values=axiom.properties.map(item=>this.dataProperty(item));for(const [i,p] of values.entries())for(const q of values.slice(i+1))this.add(E.isBottomDataProperty(p)||E.isBottomDataProperty(q)?this.tautology():E.isTopDataProperty(p)&&E.isTopDataProperty(q)?this.contradiction():E.isTopDataProperty(p)?{axiomType:S.SubDataPropertyOf,subProperty:q,superProperty:E.bottomDataProperty()}:E.isTopDataProperty(q)||E.exprEquals(p,q)?{axiomType:S.SubDataPropertyOf,subProperty:p,superProperty:E.bottomDataProperty()}:{...axiom,properties:[p,q]});return;}
      case S.ObjectPropertyAssertion:{const property=this.property(axiom.property);this.add(topObject(property)?this.tautology():bottomObject(property)?this.contradiction():this.holdsAt(axiom.subject,this.relatedTo(property,axiom.subject,axiom.object)));return;}
      case S.NegativeObjectPropertyAssertion:{
        const property=this.property(axiom.property),s=axiom.subject,o=axiom.object;
        this.add(topObject(property)?this.contradiction():bottomObject(property)?this.tautology():o instanceof E.OWLNamedIndividual||sameIndividual(o,s)?this.holdsAt(s,E.objectComplementOf(this.relatedTo(property,s,o))):s instanceof E.OWLNamedIndividual?this.holdsAt(o,E.objectComplementOf(E.objectHasValue(E.objectInverseOf(property),s))):this.contradiction());return;
      }
      case S.DataPropertyAssertion:case S.NegativeDataPropertyAssertion:{const property=this.dataProperty(axiom.property),positive=axiom.axiomType===S.DataPropertyAssertion;const condition=E.dataHasValue(property,E.literal(E.assertionLiteral(axiom)));this.add(E.isTopDataProperty(property)?positive?this.tautology():this.contradiction():E.isBottomDataProperty(property)?positive?this.contradiction():this.tautology():this.holdsAt(axiom.subject,positive?condition:E.objectComplementOf(condition)));return;}
      case S.SymmetricObjectProperty:case S.TransitiveObjectProperty:{const property=this.property(axiom.property);this.add(topObject(property)||bottomObject(property)?this.tautology():{...axiom,property});return;}
      case S.ReflexiveObjectProperty:{const property=this.property(axiom.property);this.add(topObject(property)?this.tautology():bottomObject(property)?this.contradiction():{...axiom,property});return;}
      case S.IrreflexiveObjectProperty:case S.AsymmetricObjectProperty:{const property=this.property(axiom.property);this.add(bottomObject(property)?this.tautology():topObject(property)?this.contradiction():{...axiom,property});return;}
      case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:{const property=this.property(axiom.property);this.add(bottomObject(property)?this.tautology():topObject(property)?this.singletonDomain():{...axiom,property});return;}
      case S.FunctionalDataProperty:{const property=this.dataProperty(axiom.property);this.add(E.isBottomDataProperty(property)?this.tautology():E.isTopDataProperty(property)?this.contradiction():{...axiom,property});return;}
      case S.HasKey:{
        const properties=axiom.propertyExpressions.map(item=>E.isDataProperty(item)?this.dataProperty(item):this.property(item));
        if(properties.some(item=>E.isDataProperty(item)?E.isBottomDataProperty(item):bottomObject(item))){this.add(this.tautology());return;}
        const retained=properties.filter(item=>E.isDataProperty(item)?!E.isTopDataProperty(item):!topObject(item));if(retained.length===0)retained.push(universal);
        this.add(E.hasKey(this.expression(axiom.classExpression),retained));return;
      }
      case S.DatatypeDefinition:throw new UnsupportedLocalityError('Datatype definition needs a separate datatype theory');
    }
  }
}
