import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {SyntacticLocalityModuleExtractor} from '../../../lib/modularity/LocalityModuleExtractor.mjs';
import {LocalityClass} from '../../../lib/modularity/Locality.mjs';
import type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {JavaStream,JavaSet} from './query-results.ts';
import {localityFactory} from './locality-factory.ts';
export const sourceCollectors={toSet:()=>'set' as const,toList:()=>'list' as const};
const Stream={empty:<T=never>()=>new JavaStream<T>([]),of:<T extends readonly unknown[]>(...values:T)=>new JavaStream<T[number]>(values)};
const Arrays={asList:<T extends readonly unknown[]>(...values:T):T=>values,stream:<T>(values:Iterable<T>)=>new JavaStream(values)};
const Collections={singleton:<T>(value:T)=>new Set([value]),singletonList:<T>(value:T)=>[value],emptySet:<T=never>()=>new Set<T>(),emptyList:<T=never>()=>new Array<T>()};
const Optional={empty:()=>null,of:<T>(value:T)=>value};
export class SourceSyntacticModuleExtractor {
  readonly native:SyntacticLocalityModuleExtractor;
  constructor(kind:LocalityKind,axioms:Iterable<InputAxiom>,factory?:typeof localityFactory){this.native=new SyntacticLocalityModuleExtractor(kind,axioms,factory!==undefined);}
  extract(signature:Iterable<NormalizationEntity>,filter:((axiom:InputAxiom)=>boolean)|null=null):JavaStream<InputAxiom>{return new JavaStream(this.native.extract(signature,filter));}
  axiomBase():JavaStream<InputAxiom>{return new JavaStream(this.native.axiomBase());}
  containsAxiom(axiom:InputAxiom):boolean{return this.native.containsAxiom(axiom);}
  seedSignature(axiom:InputAxiom):JavaStream<NormalizationEntity>{return new JavaStream(this.native.seedSignature(axiom));}
  noModuleContains(axiom:InputAxiom):boolean{return this.native.noModuleContains(axiom);}
  tautologies():JavaStream<InputAxiom>{return new JavaStream(this.native.tautologies());}
  getLocalityClass():LocalityKind{return this.native.getLocalityClass();}
}
export class SourceModuleFixture {
  readonly df=localityFactory;readonly LocalityClass=LocalityClass;readonly IRI={create:(value:string)=>value};
  readonly Arrays=Arrays;readonly Collections=Collections;readonly Stream=Stream;readonly Optional=Optional;readonly Collectors=sourceCollectors;
  readonly SyntacticLocalityModuleExtractor=SourceSyntacticModuleExtractor;
  readonly named=(name:string):E.OWLClass=>E.owlClass('urn:locality-module:regression#'+name);
  readonly sub=E.subclassOf;
  readonly a=this.named('A');readonly b=this.named('B');readonly c=this.named('C');readonly d=this.named('D');readonly e=this.named('E');readonly unknown=this.named('Unknown');
  readonly extract=(kind:LocalityKind,axioms:Iterable<InputAxiom>,...seed:NormalizationEntity[]):JavaSet<InputAxiom>=>new JavaSet(new SyntacticLocalityModuleExtractor(kind,axioms).extract(seed));
}
