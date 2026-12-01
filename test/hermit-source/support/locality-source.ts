import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
import {createReasoner} from '../../../lib/reasoner/Reasoner.mjs';
import {axiomSignature} from '../../../lib/modularity/Signature.mjs';
import {builtInDatatypeIRIs} from '../../../lib/modularity/DatatypeVocabulary.mjs';
import {SourceEvaluatorModuleExtractor} from './module-oracle.ts';
import assert from 'node:assert/strict';
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {LocalityClass,LocalityOntologyManager,UnsupportedLocalityError} from '../../../lib/modularity/Locality.mjs';
import type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
import {SemanticLocalityEvaluator} from '../../../lib/modularity/SemanticLocalityEvaluator.mjs';
import {builtInValueSpaces} from '../../../lib/modularity/LocalityRewriter.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import {localityFactory,sourceOWLFacet} from './locality-factory.ts';
const datatypeNames={RDF_XML_LITERAL:E.RDF_NS+'XMLLiteral',RDFS_LITERAL:E.IRI_RDFS_LITERAL,RDF_PLAIN_LITERAL:E.RDF_NS+'PlainLiteral',RDF_LANG_STRING:E.RDF_NS+'langString',OWL_REAL:E.OWL_NS+'real',OWL_RATIONAL:E.OWL_NS+'rational',
  XSD_STRING:E.XSD_NS+'string',XSD_NORMALIZED_STRING:E.XSD_NS+'normalizedString',XSD_TOKEN:E.XSD_NS+'token',XSD_LANGUAGE:E.XSD_NS+'language',XSD_NAME:E.XSD_NS+'Name',XSD_NCNAME:E.XSD_NS+'NCName',XSD_NMTOKEN:E.XSD_NS+'NMTOKEN',XSD_DECIMAL:E.XSD_NS+'decimal',XSD_INTEGER:E.XSD_NS+'integer',
  XSD_NON_NEGATIVE_INTEGER:E.XSD_NS+'nonNegativeInteger',XSD_NON_POSITIVE_INTEGER:E.XSD_NS+'nonPositiveInteger',XSD_POSITIVE_INTEGER:E.XSD_NS+'positiveInteger',XSD_NEGATIVE_INTEGER:E.XSD_NS+'negativeInteger',XSD_LONG:E.XSD_NS+'long',XSD_INT:E.XSD_NS+'int',XSD_SHORT:E.XSD_NS+'short',XSD_BYTE:E.XSD_NS+'byte',XSD_UNSIGNED_LONG:E.XSD_NS+'unsignedLong',XSD_UNSIGNED_INT:E.XSD_NS+'unsignedInt',XSD_UNSIGNED_SHORT:E.XSD_NS+'unsignedShort',XSD_UNSIGNED_BYTE:E.XSD_NS+'unsignedByte',
  XSD_DOUBLE:E.XSD_NS+'double',XSD_FLOAT:E.XSD_NS+'float',XSD_BOOLEAN:E.XSD_NS+'boolean',XSD_HEX_BINARY:E.XSD_NS+'hexBinary',XSD_BASE_64_BINARY:E.XSD_NS+'base64Binary',XSD_ANY_URI:E.XSD_NS+'anyURI',XSD_DATE_TIME:E.XSD_NS+'dateTime',XSD_DATE_TIME_STAMP:E.XSD_NS+'dateTimeStamp'} as const;
function mapDatatypes<T extends Readonly<Record<string,string>>>(input:T):{[K in keyof T]:E.OWLDatatype}{
  // Keep key/value correlation using a mapped construction checked at the boundary.
  const result:Partial<{[K in keyof T]:E.OWLDatatype}>={};
  for(const key in input){const iri=input[key];if(iri===undefined)throw new Error('Missing built-in datatype IRI');result[key]=E.datatype(iri);}
  for(const key in input)if(result[key]===undefined)throw new Error('Missing built-in datatype');
  return result as {[K in keyof T]:E.OWLDatatype};
}
const datatypes=mapDatatypes(datatypeNames);
const OWL2Datatype={...datatypes,values:()=>Object.values(datatypes)};
const IRI={create:(value:string)=>value};
const Arrays={asList:<T extends readonly unknown[]>(...values:T):T=>values};
class UnmodifiableSet<T> implements ReadonlySet<T>{
  readonly #values:Set<T>;constructor(values:Iterable<T>){this.#values=new Set(values);}
  get size():number{return this.#values.size;}has(value:T):boolean{return this.#values.has(value);}
  entries():SetIterator<[T,T]>{return this.#values.entries();}keys():SetIterator<T>{return this.#values.keys();}values():SetIterator<T>{return this.#values.values();}[Symbol.iterator]():SetIterator<T>{return this.#values[Symbol.iterator]();}
  forEach(callback:(value:T,value2:T,set:ReadonlySet<T>)=>void,thisArg?:unknown):void{for(const value of this.#values)callback.call(thisArg,value,value,this);}
}
const Collections={unmodifiableSet:<T>(values:Iterable<T>)=>new UnmodifiableSet(values),singleton:<T>(value:T)=>new Set([value]),singletonList:<T>(value:T)=>[value],emptySet:<T>()=>new Set<T>(),emptyList:<T>()=>new Array<T>()};
type EntityArgument=NormalizationEntity|readonly NormalizationEntity[];
function isEntityArray(value:EntityArgument):value is readonly NormalizationEntity[]{return Array.isArray(value);}
function signature(values:readonly EntityArgument[]):NormalizationEntity[]{return values.flatMap(value=>isEntityArray(value)?value:[value]);}
export class SourceLocalityFixture {
  readonly #record:()=>void;
  readonly #prefix:string;
  readonly manager=new LocalityOntologyManager();
  readonly bottom:SemanticLocalityEvaluator;
  readonly top:SemanticLocalityEvaluator;
  readonly f=localityFactory;
  readonly df=localityFactory;
  readonly LocalityClass=LocalityClass;
  readonly IRI=IRI;
  readonly Arrays=Arrays;
  readonly Collections=Collections;
  readonly OWL2Datatype=OWL2Datatype;
  readonly OWLFacet=sourceOWLFacet;
  readonly XSD=E.XSD_NS;
  readonly TOO_LARGE_GLOBAL_CARDINALITY=257;
  constructor(classId:string,record:()=>void){
    this.#record=record;this.#prefix=classId.endsWith('CoverageTest')?'urn:sem-locality:coverage#':'urn:semantic-locality:test#';
    const bottom=new SemanticLocalityEvaluator('BOTTOM',this.manager);
    try{this.top=new SemanticLocalityEvaluator('TOP',this.manager);this.bottom=bottom;}catch(error){bottom.dispose();throw error;}
  }
  get a():E.OWLClass{return E.owlClass(this.#prefix+'A');}get b():E.OWLClass{return E.owlClass(this.#prefix+'B');}get c():E.OWLClass{return E.owlClass(this.#prefix+'C');}get d():E.OWLClass{return E.owlClass(this.#prefix+'D');}
  get r():E.OWLObjectProperty{return E.objectProperty(this.#prefix+'r');}get s():E.OWLObjectProperty{return E.objectProperty(this.#prefix+'s');}get t():E.OWLObjectProperty{return E.objectProperty(this.#prefix+'t');}
  get p():E.OWLDataProperty{return E.dataProperty(this.#prefix+'p');}get q():E.OWLDataProperty{return E.dataProperty(this.#prefix+'q');}
  get i():E.OWLNamedIndividual{return E.namedIndividual(this.#prefix+'i');}get j():E.OWLNamedIndividual{return E.namedIndividual(this.#prefix+'j');}get k():E.OWLNamedIndividual{return E.namedIndividual(this.#prefix+'k');}
  private evaluator(kind:LocalityKind):SemanticLocalityEvaluator{if(kind==='STAR')throw new TypeError('Source check needs BOTTOM or TOP');return kind==='BOTTOM'?this.bottom:this.top;}
  private checkActual(kind:LocalityKind,expected:boolean,axiom:InputAxiom,members:readonly EntityArgument[]):void {
    const before=this.manager.getOntologies().size;assert.equal(this.evaluator(kind).isLocal(axiom,signature(members)),expected);assert.equal(this.manager.getOntologies().size,before);for(const ontology of this.manager.getOntologies())assert.equal(ontology.getAxiomCount(),0);
  }
  readonly check=(kind:LocalityKind,expected:boolean,axiom:InputAxiom,...members:EntityArgument[]):void=>{this.#record();this.checkActual(kind,expected,axiom,members);};
  readonly checkBoth=(expected:boolean,axiom:InputAxiom,...members:EntityArgument[]):void=>{this.#record();this.checkActual('BOTTOM',expected,axiom,members);this.checkActual('TOP',expected,axiom,members);};
  readonly both=this.checkBoth;
  readonly constant=(kind:LocalityKind,expression:E.ClassExpression,isThing:boolean,...members:EntityArgument[]):void=>{this.#record();this.checkActual(kind,isThing,E.subclassOf(E.owlThing(),expression),members);this.checkActual(kind,!isThing,E.subclassOf(expression,E.owlNothing()),members);};
  readonly undecided=(kind:LocalityKind,axiom:InputAxiom,...members:EntityArgument[]):void=>{this.#record();this.checkActual(kind,false,axiom,members);const before=this.manager.getOntologies().size;assert.throws(()=>this.evaluator(kind).isLocalOrThrow(axiom,signature(members)),UnsupportedLocalityError);assert.equal(this.manager.getOntologies().size,before);this.assertSharedEmpty(this.manager);};
  readonly checkAdditionalEntailment=(expected:boolean,premises:Iterable<InputAxiom>,goal:InputAxiom):void=>{
    this.#record();const source=[...premises],declared=new Map(source.map(axiom=>[E.structuralKey(axiom),axiom]));
    for(const axiom of [...source,goal])for(const entity of axiomSignature(axiom)){
      const iri=entity.iri,builtin=entity.entityType===OWLCode.Datatype?builtInDatatypeIRIs.has(iri):entity.entityType===OWLCode.Class?[E.IRI_THING,E.IRI_NOTHING].includes(iri):entity.entityType===OWLCode.ObjectProperty?[E.IRI_TOP_OBJECT_PROPERTY,E.IRI_BOTTOM_OBJECT_PROPERTY].includes(iri):entity.entityType===OWLCode.DataProperty?[E.IRI_TOP_DATA_PROPERTY,E.IRI_BOTTOM_DATA_PROPERTY].includes(iri):false;
      if(!builtin){const declaration:InputAxiom={axiomType:OWLCode.Declaration,entity};declared.set(E.structuralKey(declaration),declaration);}
    }
    const ownManager=new LocalityOntologyManager(),ontology=ownManager.createOntology(declared.values());
    try{const reasoner=createReasoner(ontology);try{assert.equal(reasoner.isConsistent(),true,'Entailment fixture must be consistent');assert.equal(reasoner.isEntailed(goal),expected);}finally{reasoner.dispose();}}finally{ownManager.removeOntology(ontology);}
  };
  readonly checkAdditionalUnsupported=this.undecided;
  readonly additionalExtract=(kind:LocalityKind,source:Iterable<InputAxiom>,...members:EntityArgument[]):Set<InputAxiom>=>new SourceEvaluatorModuleExtractor(kind,source,this.bottom,this.top).extract(signature(members));
  readonly checkExtension=(kind:LocalityKind,expression:E.ClassExpression,alwaysThing:boolean,alwaysNothing:boolean,...members:EntityArgument[]):void=>{
    this.#record();const complement=E.objectComplementOf(expression);
    const errors:unknown[]=[];for(const [expected,goal] of [[alwaysThing,E.subclassOf(E.owlThing(),expression)],[alwaysNothing,E.subclassOf(expression,E.owlNothing())],[alwaysNothing,E.subclassOf(E.owlThing(),complement)],[alwaysThing,E.subclassOf(complement,E.owlNothing())]] as const){try{this.checkActual(kind,expected,goal,members);}catch(error){errors.push(error);}}
    if(errors.length){const failure=new assert.AssertionError({message:'Source assertAll locality extension failed: '+errors.map(error=>error instanceof Error?error.message:String(error)).join('; '),actual:errors,expected:[],operator:'source assertAll'});throw failure;}
  };
  readonly sig=(...members:EntityArgument[]):Set<NormalizationEntity>=>new Set(signature(members));
  readonly xsd=(name:string):E.OWLDatatype=>E.datatype(E.XSD_NS+name);
  readonly lit=(lexical:string,name:string):E.OWLLiteral=>E.literal(lexical,E.XSD_NS+name);
  readonly min=(n:number,filler:E.ClassExpression):E.ClassExpression=>E.objectMinCardinality(n,this.r,filler);
  readonly max=(n:number,filler:E.ClassExpression):E.ClassExpression=>E.objectMaxCardinality(n,this.r,filler);
  readonly exact=(n:number,filler:E.ClassExpression):E.ClassExpression=>E.objectExactCardinality(n,this.r,filler);
  readonly additionalDatatype=(value:E.OWLDatatype):E.OWLDatatype=>E.datatype(value.iri);
  readonly additionalDataProperty=(name:string):E.OWLDataProperty=>E.dataProperty('urn:semantic-locality:additional#'+name);
  readonly additionalBuiltInValueUnion=builtInValueSpaces;
  readonly additionalExtraDataValues=():E.DataRange=>E.dataComplementOf(builtInValueSpaces());
  private assertSharedEmpty(manager:LocalityOntologyManager):void{for(const ontology of manager.getOntologies())assert.equal(ontology.getAxiomCount(),0);}
  readonly assertSharedOntologiesEmpty=(manager:LocalityOntologyManager):void=>{this.#record();this.assertSharedEmpty(manager);};
  dispose():void{try{this.bottom.dispose();}finally{this.top.dispose();}}
}
