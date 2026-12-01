import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// FaCT++AD cardinality visitors, OWLAPI dee53400; Apache-2.0 alternative.
import * as E from '../owl/OWLExpressions.mjs';
import type {NormalizationAxiom} from '../structural/normalization-model.mjs';
import {FactLocalityEvaluator,FactSignature,factProperty} from './FactLocalityEvaluator.mjs';
import type {FactExpression} from './FactLocalityEvaluator.mjs';
import {entityKey} from './Signature.mjs';
export type FactBoundKind='UD'|'UC'|'LD'|'LC';
export type FactCountingExpression=FactExpression|NormalizationAxiom<typeof S.SubObjectPropertyChainOf>;
type Property=E.ObjectPropertyExpression|E.OWLDataProperty;
type Range=E.ClassExpression|E.DataRange;
const integer=(n:number)=>n|0;
const upperLT=(v:number,m:number)=>v!==-1&&(v===0||v<m);
const upperLE=(v:number,m:number)=>upperLT(v,integer(m+1));
const lowerGE=(v:number,m:number)=>v!==0&&(v===-1||v>=m);
const lowerGT=(v:number,m:number)=>lowerGE(v,integer(m+1));
const minUpper=(a:number,b:number)=>a===-1?b:b===-1?a:Math.min(a,b);

/** Four mutually recursive visitors, each retaining its own Java value field. */
export class FactCardinalityEvaluators {
  readonly signature:FactSignature;
  readonly #values:Record<FactBoundKind,number>={UD:0,UC:0,LD:0,LC:0};
  constructor(signature=new FactSignature()){this.signature=signature;}
  getValue(kind:FactBoundKind,expression:FactCountingExpression):number {
    const result=this.visit(kind,expression);this.#values[kind]=result;return this.#values[kind];
  }
  private bot(value:FactExpression):boolean{return upperLE(this.getValue('UD',value),0);}
  private top(value:FactExpression):boolean{return upperLE(this.getValue('UC',value),0);}
  private bool(kind:FactBoundKind,value:boolean):number{return kind==='UD'||kind==='UC'?value?0:-1:value?1:0;}
  private entity(kind:FactBoundKind,value:E.OWLClass|E.OWLObjectProperty|E.OWLDataProperty):number {
    const top=value instanceof E.OWLClass?E.isOWLThing(value):value instanceof E.OWLDataProperty?E.isTopDataProperty(value):E.isTopObjectProperty(value);
    const bottom=value instanceof E.OWLClass?E.isOWLNothing(value):value instanceof E.OWLDataProperty?E.isBottomDataProperty(value):E.isBottomObjectProperty(value);
    if(top){switch(kind){case 'UD':return -1;case 'UC':return 0;case 'LD':return value instanceof E.OWLClass?1:-1;case 'LC':return 0;}}
    if(bottom){switch(kind){case 'UD':return 0;case 'UC':return -1;case 'LD':return 0;case 'LC':return value instanceof E.OWLClass?1:-1;}}
    const absent=!this.signature.keys.has(entityKey(value));
    return this.bool(kind,(kind==='UD'||kind==='LC'?!this.signature.topClasses:this.signature.topClasses)&&absent);
  }
  private forall(kind:FactBoundKind,p:Property,c:Range):number {
    return this.bool(kind,kind==='UD'||kind==='LC'?this.top(factProperty(p))&&lowerGE(this.getValue('LC',c),1):this.bot(factProperty(p))||upperLE(this.getValue('UC',c),0));
  }
  private min(kind:FactBoundKind,m:number,p:Property,c:Range):number {
    switch(kind){
      case 'UD':if(m<=0)return -1;if(this.bot(factProperty(p)))return 0;return this.bool(kind,upperLT(this.getValue('UD',c),m));
      case 'UC':if(m===0)return 0;if(!this.top(factProperty(p)))return -1;return this.bool(kind,lowerGE(this.getValue('LD',c),m));
      case 'LD':if(m===0)return -1;if(!this.top(factProperty(p)))return 0;return lowerGE(this.getValue('LD',c),m)?m:0;
      case 'LC':if(m<=0)return 0;if(this.bot(factProperty(p)))return 1;return this.bool(kind,upperLT(this.getValue('UD',c),m));
    }
  }
  private max(kind:FactBoundKind,m:number,p:Property,c:Range):number {
    switch(kind){
      case 'UD':if(!this.top(factProperty(p)))return -1;return this.bool(kind,lowerGT(this.getValue('LD',c),m));
      case 'UC':if(this.bot(factProperty(p)))return 0;return this.bool(kind,upperLE(this.getValue('UD',c),m));
      case 'LD':if(this.bot(factProperty(p)))return 1;return this.bool(kind,upperLE(this.getValue('UD',c),m));
      case 'LC':if(!this.top(factProperty(p)))return 0;return lowerGT(this.getValue('LD',c),m)?integer(m+1):0;
    }
  }
  private exact(kind:FactBoundKind,m:number,p:Property,c:Range):number {
    const min=this.min(kind,m,p,c),max=this.max(kind,m,p,c);
    switch(kind){case 'UD':return minUpper(min,max);case 'UC':return Math.min(min,max);case 'LC':return Math.max(min,max);case 'LD':return min===0||max===0?0:min===-1?max:max===-1?min:Math.min(min,max);}
  }
  private sum(kind:FactBoundKind,operands:readonly (E.ClassExpression|E.DataRange)[]):number {
    let sum=0;for(const operand of operands){const n=this.getValue(kind,operand);if(n===-1)return -1;sum=integer(sum+n);}return sum;
  }
  private minimum(operands:readonly (E.ClassExpression|E.DataRange)[]):number {
    let min=-1;for(const operand of operands)min=minUpper(min,this.getValue('UD',operand));return min;
  }
  private maximum(kind:'LD'|'LC',operands:readonly (E.ClassExpression|E.DataRange)[]):number {
    let max=0;for(const operand of operands){const n=this.getValue(kind,operand);if(n===-1)return -1;max=Math.max(max,n);}return max;
  }
  private intersectionLower(kind:'LD'|'LC',operands:readonly (E.ClassExpression|E.DataRange)[]):number {
    let found=false,foundM=0,mMax=0,kMax=0,sumK=0;
    for(const operand of operands){
      const m=this.getValue(kind,operand),k=this.getValue(kind==='LD'?'UC':'UD',operand);
      if(m===0&&k===-1)return 0;
      if(m===0){sumK=integer(sumK+k);continue;}
      if(k===-1){if(found)return 0;found=true;foundM=m;continue;}
      sumK=integer(sumK+k);if(integer(k+m)>integer(kMax+mMax)){kMax=k;mMax=m;}
    }
    if(found){foundM=integer(foundM-sumK);return foundM>0?foundM:0;}
    sumK=integer(sumK-kMax);mMax=integer(mMax-sumK);return mMax>0?mMax:0;
  }
  private and(kind:FactBoundKind,operands:readonly (E.ClassExpression|E.DataRange)[]):number {
    switch(kind){case 'UD':return this.minimum(operands);case 'UC':return this.sum('UC',operands);case 'LD':return this.intersectionLower('LD',operands);case 'LC':return this.maximum('LC',operands);}
  }
  private or(kind:FactBoundKind,operands:readonly (E.ClassExpression|E.DataRange)[]):number {
    switch(kind){case 'UD':return this.sum('UD',operands);case 'UC':return this.minimum(operands);case 'LD':return this.maximum('LD',operands);case 'LC':return this.intersectionLower('LC',operands);}
  }
  private classBound(kind:FactBoundKind,value:E.ClassExpression):number {
    // The pinned Java class-expression overload resolves to itself. Retain its
    // non-tail recursion rather than silently selecting the OWLObject overload.
    const result=this.classBound(kind,value);this.#values[kind]=result;return result;
  }
  private chain(kind:FactBoundKind,chain:readonly E.ObjectPropertyExpression[]):number {
    if(kind==='UD'||kind==='LC'){for(const p of chain)if(this.bot(factProperty(p)))return kind==='UD'?0:-1;return kind==='UD'?-1:0;}
    for(const p of chain)if(!this.top(factProperty(p)))return kind==='UC'?-1:0;return kind==='UC'?0:-1;
  }
  private nominal(kind:FactBoundKind,count:number):number {switch(kind){case 'UD':return integer(count);case 'UC':return -1;case 'LD':return count>0?1:0;case 'LC':return 0;}}
  private visit(kind:FactBoundKind,value:FactCountingExpression):number {
    if('axiomType'in value)return this.chain(kind,value.propertyChain);
    if(value instanceof E.OWLLiteral){switch(kind){case 'UD':case 'LC':return 1;case 'UC':return -1;case 'LD':return 0;}}
    switch(value.type){
      case S.OWLClass:case S.ObjectProperty:case S.DataProperty:return this.entity(kind,value);
      case S.ObjectInverseOf:return this.getValue(kind,factProperty(value.property));
      case S.ObjectComplementOf:return this.classBound(kind==='UD'?'UC':kind==='UC'?'UD':kind==='LD'?'LC':'LD',value.operand);
      case S.DataComplementOf:return this.getValue(kind==='UD'?'UC':kind==='UC'?'UD':kind==='LD'?'LC':'LD',value.operand);
      case S.ObjectIntersectionOf:case S.DataIntersectionOf:return this.and(kind,value.operands);
      case S.ObjectUnionOf:case S.DataUnionOf:return this.or(kind,value.operands);
      case S.ObjectOneOf:return this.nominal(kind,value.individuals.length);
      case S.DataOneOf:return this.nominal(kind,value.values.length);
      case S.ObjectHasSelf:case S.ObjectHasValue:case S.DataHasValue:return this.bool(kind,kind==='UD'||kind==='LC'?this.bot(factProperty(value.property)):this.top(factProperty(value.property)));
      case S.ObjectSomeValuesFrom:case S.DataSomeValuesFrom:return this.min(kind,1,value.property,value.filler);
      case S.ObjectAllValuesFrom:case S.DataAllValuesFrom:return this.forall(kind,value.property,value.filler);
      case S.ObjectMinCardinality:return this.min(kind,value.cardinality,value.property,E.cardinalityFiller(value,false));
      case S.DataMinCardinality:return this.min(kind,value.cardinality,value.property,E.cardinalityFiller(value,true));
      case S.ObjectMaxCardinality:return this.max(kind,value.cardinality,value.property,E.cardinalityFiller(value,false));
      case S.DataMaxCardinality:return this.max(kind,value.cardinality,value.property,E.cardinalityFiller(value,true));
      case S.ObjectExactCardinality:return this.exact(kind,value.cardinality,value.property,E.cardinalityFiller(value,false));
      case S.DataExactCardinality:return this.exact(kind,value.cardinality,value.property,E.cardinalityFiller(value,true));
      // Only UC and LD override these visitors in the fixed Java source.
      case S.Datatype:case S.DatatypeRestriction:return kind==='UC'?-1:kind==='LD'?0:this.#values[kind];
    }
  }
}
export class FactCountingLocalityEvaluator extends FactLocalityEvaluator {
  readonly bounds:FactCardinalityEvaluators;
  constructor(signature=new FactSignature()){super(signature);this.bounds=new FactCardinalityEvaluators(signature);}
  override bottom(value:FactExpression):boolean{return this.bounds.getValue('UD',value)===0;}
  override top(value:FactExpression):boolean{return this.bounds.getValue('UC',value)===0;}
}
