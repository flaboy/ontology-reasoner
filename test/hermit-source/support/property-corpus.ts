// Translation of SyntacticLocalityPropertyHermitTest.Generator (pinned source).
// Java Random uses the specified 48-bit LCG, including bounded rejection.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {localityFactory as f} from './locality-factory.ts';
export class SourceJavaRandom {
 #seed:bigint;
 constructor(seed:bigint){this.#seed=(seed^0x5deece66dn)&((1n<<48n)-1n);}
 next(bits:number):number{if(!Number.isInteger(bits)||bits<1||bits>32)throw new RangeError('Java Random bit count');this.#seed=(this.#seed*0x5deece66dn+11n)&((1n<<48n)-1n);return Number(this.#seed>>BigInt(48-bits));}
 nextInt(bound:number):number{if(!Number.isSafeInteger(bound)||bound<1||bound>0x7fffffff)throw new RangeError('Java Random bound');if((bound&-bound)===bound)return Number((BigInt(bound)*BigInt(this.next(31)))>>31n);let bits:number,value:number;do{bits=this.next(31);value=bits%bound;}while(bits-value+(bound-1)>0x7fffffff);return value;}
 nextBoolean():boolean{return this.next(1)!==0;}
}
export class SourcePropertyCorpus {
 readonly a=E.owlClass('urn:syntactic-property#A');readonly b=E.owlClass('urn:syntactic-property#B');readonly c=E.owlClass('urn:syntactic-property#C');
 readonly r=E.objectProperty('urn:syntactic-property#r');readonly s=E.objectProperty('urn:syntactic-property#s');
 readonly p=E.dataProperty('urn:syntactic-property#p');readonly q=E.dataProperty('urn:syntactic-property#q');
 readonly i=E.namedIndividual('urn:syntactic-property#i');readonly j=E.namedIndividual('urn:syntactic-property#j');
 readonly #random:SourceJavaRandom;
 constructor(seed=20261018n){this.#random=new SourceJavaRandom(seed);}
 private pick<T>(options:readonly T[]):T{const value=options[this.#random.nextInt(options.length)];if(value===undefined)throw new RangeError('Missing corpus option');return value;}
 private atom():E.ClassExpression{return this.pick([this.a,this.a,this.b,this.b,this.c,f.getOWLThing(),f.getOWLNothing(),f.getOWLObjectOneOf(this.i)]);}
 private role():E.ObjectPropertyExpression{return this.pick([this.r,this.r,this.s,this.s,f.getOWLObjectInverseOf(this.r),f.getOWLTopObjectProperty(),f.getOWLBottomObjectProperty()]);}
 private namedRole():E.OWLObjectProperty{return this.pick([this.r,this.s]);}
 private plainRole():E.ObjectPropertyExpression{return this.pick([this.r,this.s,f.getOWLObjectInverseOf(this.r)]);}
 private dataProperty():E.OWLDataProperty{return this.pick([this.p,this.p,this.q,f.getOWLTopDataProperty(),f.getOWLBottomDataProperty()]);}
 private dataRange():E.DataRange{return this.pick([f.getTopDatatype(),f.getOWLDatatype(E.XSD_NS+'string'),f.getOWLDatatype(E.XSD_NS+'boolean'),f.getOWLDataOneOf(f.getOWLLiteral('a')),f.getOWLDataOneOf(f.getOWLLiteral('a'),f.getOWLLiteral('b'))]);}
 private individual():E.OWLNamedIndividual{return this.pick([this.i,this.j]);}
 private and(x:E.ClassExpression,y:E.ClassExpression):E.ClassExpression{return E.structuralKey(x)===E.structuralKey(y)?x:f.getOWLObjectIntersectionOf(x,y);}
 private or(x:E.ClassExpression,y:E.ClassExpression):E.ClassExpression{return E.structuralKey(x)===E.structuralKey(y)?x:f.getOWLObjectUnionOf(x,y);}
 cls(depth:number):E.ClassExpression{
  if(depth===0||this.#random.nextInt(4)===0)return this.atom();
  const n=this.#random.nextInt(3);
  switch(this.#random.nextInt(14)){
   case 0:return f.getOWLObjectComplementOf(this.cls(depth-1));
   case 1:return this.and(this.cls(depth-1),this.cls(depth-1));
   case 2:return this.or(this.cls(depth-1),this.cls(depth-1));
   case 3:return f.getOWLObjectSomeValuesFrom(this.role(),this.cls(depth-1));
   case 4:return f.getOWLObjectAllValuesFrom(this.role(),this.cls(depth-1));
   case 5:return f.getOWLObjectMinCardinality(n,this.role(),this.cls(depth-1));
   case 6:return f.getOWLObjectMaxCardinality(n,this.role(),this.cls(depth-1));
   case 7:return f.getOWLObjectExactCardinality(n,this.role(),this.cls(depth-1));
   case 8:return f.getOWLObjectHasSelf(this.role());
   case 9:return f.getOWLObjectHasValue(this.role(),this.individual());
   case 10:return f.getOWLDataSomeValuesFrom(this.dataProperty(),this.dataRange());
   case 11:return f.getOWLDataAllValuesFrom(this.dataProperty(),this.dataRange());
   case 12:return f.getOWLDataMinCardinality(n,this.dataProperty(),this.dataRange());
   default:return f.getOWLDataMaxCardinality(n,this.dataProperty(),this.dataRange());
  }
 }
 private distinct(count:number):E.ClassExpression[]{const operands=new Map<string,E.ClassExpression>();while(operands.size<count){const expression=this.cls(2);operands.set(E.structuralKey(expression),expression);}return [...operands.values()];}
 axiom():InputAxiom{
  switch(this.#random.nextInt(20)){
   case 0:case 1:case 2:case 3:case 4:return f.getOWLSubClassOfAxiom(this.cls(2),this.cls(2));
   case 5:return f.getOWLEquivalentClassesAxiom(this.distinct(2));
   case 6:return f.getOWLDisjointClassesAxiom(this.distinct(2));
   case 7:return f.getOWLDisjointClassesAxiom(this.distinct(3));
   case 8:return f.getOWLClassAssertionAxiom(this.cls(2),this.individual());
   case 9:return f.getOWLObjectPropertyDomainAxiom(this.plainRole(),this.cls(1));
   case 10:return f.getOWLObjectPropertyRangeAxiom(this.plainRole(),this.cls(1));
   case 11:return f.getOWLSubObjectPropertyOfAxiom(this.plainRole(),this.plainRole());
   case 12:return f.getOWLSubDataPropertyOfAxiom(this.p,this.q);
   case 13:return this.characteristic();
   case 14:return this.#random.nextBoolean()?f.getOWLObjectPropertyAssertionAxiom(this.role(),this.i,this.j):f.getOWLNegativeObjectPropertyAssertionAxiom(this.role(),this.i,this.j);
   case 15:return this.#random.nextBoolean()?f.getOWLDataPropertyAssertionAxiom(this.p,this.i,f.getOWLLiteral('a')):f.getOWLNegativeDataPropertyAssertionAxiom(this.p,this.i,f.getOWLLiteral('a'));
   case 16:return f.getOWLDataPropertyDomainAxiom(this.p,this.cls(1));
   case 17:return f.getOWLDataPropertyRangeAxiom(this.p,this.dataRange());
   case 18:return this.#random.nextBoolean()?f.getOWLDisjointObjectPropertiesAxiom(this.r,this.s):f.getOWLEquivalentObjectPropertiesAxiom(this.r,this.s);
   default:return f.getOWLSubPropertyChainOfAxiom([this.r,this.s],this.namedRole());
  }
 }
 private characteristic():InputAxiom{
  const role=this.namedRole();switch(this.#random.nextInt(8)){
   case 0:return f.getOWLFunctionalObjectPropertyAxiom(role);
   case 1:return f.getOWLInverseFunctionalObjectPropertyAxiom(role);
   case 2:return f.getOWLReflexiveObjectPropertyAxiom(role);
   case 3:return f.getOWLIrreflexiveObjectPropertyAxiom(role);
   case 4:return f.getOWLSymmetricObjectPropertyAxiom(role);
   case 5:return f.getOWLAsymmetricObjectPropertyAxiom(role);
   case 6:return f.getOWLTransitiveObjectPropertyAxiom(role);
   default:return f.getOWLFunctionalDataPropertyAxiom(this.p);
  }
 }
 axioms(count:number):InputAxiom[]{const result=new Map<string,InputAxiom>();let attempts=0;while(result.size<count&&attempts++<50*count){const axiom=this.axiom();result.set(E.structuralKey(axiom),axiom);}return [...result.values()];}
 signatures():Set<NormalizationEntity>[]{return [new Set(),new Set([this.a]),new Set<NormalizationEntity>([this.a,this.r]),new Set<NormalizationEntity>([this.a,this.b,this.r,this.p]),new Set<NormalizationEntity>([this.a,this.b,this.c,this.r,this.s,this.p,this.q])];}
}
