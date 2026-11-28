import {Constant} from '../../../lib/model/Term.mjs';
import {clausifyKey} from '../../../lib/structural/OWLClausification.mjs';
// Port of AbstractStructuralTest.getDLClauses/toOrderedString/atomLexicalCompare.
// Formatting reads the real clausifier output; it does not rewrite clauses,
// identifiers, variable names, constants or the source's expected results.
import * as engine from '../../../lib/index.mjs';
import type {ModelTerm as Term} from '../../../lib/model/Term.mjs';
import type {Predicate} from '../../../lib/model/DLPredicate.mjs';
import type {Atom} from '../../../lib/model/Atom.mjs';
import type {Prefixes} from '../../../lib/Prefixes.mjs';
import {externalAxiom} from '../../../lib/owl/ExternalOntology.mjs';
import type {SourceModel} from './functional-model.ts';
import {AdapterNotSupportedError,EngineContractMismatchError} from './model-factory.ts';
import assert from 'node:assert/strict';
function required<T>(value:T|null|undefined):T {if(value===undefined||value===null)throw new EngineContractMismatchError('clausifier result is missing a structural field');return value;}
function termText(term:Term,prefixes:Prefixes):string {
  if(term.kind==='Variable')return required(term.name);
  if(term.kind==='Individual')return prefixes.abbreviateIRI(required(term.iri));
  if(term.kind==='Constant')return '"'+required(term.lexicalValue).replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"^^'+prefixes.abbreviateIRI(required(term.datatypeIRI));
  throw new AdapterNotSupportedError('unported structural term');
}
function predicateText(value:Predicate,prefixes:Prefixes):string {
  switch(value.kind){
    case 'AtomicConcept':case 'AtomicRole':case 'LiteralDataRange':case 'InternalDatatype':return prefixes.abbreviateIRI(required(value.iri));
    case 'AtomicNegationConcept':return 'not('+predicateText(required(value.atomicConcept),prefixes)+')';
    case 'AtomicNegationDataRange':return 'not('+predicateText(required(value.dataRange),prefixes)+')';
    case 'NegatedAtomicRole':return 'not('+predicateText(required(value.atomicRole),prefixes)+')';
    case 'InverseRole':return 'inv('+predicateText(required(value.inverseRole),prefixes)+')';
    case 'ConstantEnumeration':return '{ '+required(value.constants).map(constant=>termText(constant,prefixes)).join(' ')+' }';
    case 'AtLeastConcept':case 'AtLeastDataRange':return 'atLeast('+required(value.number)+' '+predicateText(required(value.onRole),prefixes)+' '+predicateText(('toConcept' in value?value.toConcept:value.toDataRange),prefixes)+')';
    case 'DatatypeRestriction':{
      const facets=required(value.facets);return prefixes.abbreviateIRI(required(value.datatypeIRI))+(facets.length?'['+facets.map(facet=>prefixes.abbreviateIRI(facet.facetIRI)+'='+termText(new Constant(facet.lexicalValue,facet.datatypeIRI??null),prefixes)).join(',')+']':'');
    }
    case 'NodeIDsAscendingOrEqual':return 'NodeIDsAscendingOrEqual';
    case 'Equality':return '==';case 'Inequality':return '!=';case 'NodeIDLessEqualThan':return '<=';
    case 'AnnotatedEquality':return '==@atMost('+required(value.cardinality)+' '+predicateText(required(value.onRole),prefixes)+' '+predicateText(required(value.toConcept),prefixes)+')';
  }
  throw new AdapterNotSupportedError('unported structural predicate '+value.kind);
}
function atomText(atom:Atom,prefixes:Prefixes):string {
  const predicate=atom.getDLPredicate(),args=Array.from({length:atom.getArity()},(_,index)=>termText(required(atom.getArgument(index)),prefixes));
  if(['Equality','Inequality','NodeIDLessEqualThan'].includes(predicate.kind))return args[0]+' '+predicateText(predicate,prefixes)+' '+args[1];
  if(predicate.kind==='AnnotatedEquality')return '['+args[0]+' == '+args[1]+']@atMost('+required(predicate.cardinality)+' '+predicateText(required(predicate.onRole),prefixes)+' '+predicateText(required(predicate.toConcept),prefixes)+')('+args[2]+')';
  return predicateText(predicate,prefixes)+'('+args.join(',')+')';
}
const compareText=(a:string,b:string)=>a<b?-1:a>b?1:0;
function orderedAtoms(atoms:Atom[],standard:Prefixes):Atom[]{
  const compare=(a:Atom,b:Atom):number=>{
    if(a===b)return 0;
    let result=compareText(predicateText(a.getDLPredicate(),standard),predicateText(b.getDLPredicate(),standard));if(result)return result;
    result=a.getArity()-b.getArity();if(result)return result;
    for(let index=0;index<a.getArity();index++){result=compareText(termText(required(a.getArgument(index)),standard),termText(required(b.getArgument(index)),standard));if(result)return result;}
    return 0;
  };
  const result:Atom[]=[];for(const atom of atoms.sort(compare))if(!result.length||compare(required(result[result.length-1]),atom)!==0)result.push(atom);return result;
}
export function structuralClauses(model:SourceModel):string[]{
  const ontology=new engine.OWLClausification({}).preprocessAndClausify({getAxioms:()=>model.getAxioms().map(externalAxiom),getOntologyID:()=>model.getOntologyID()}).dlOntology;
  const prefixes=new engine.Prefixes(),standard=new engine.Prefixes();prefixes.declareSemanticWebPrefixes();standard.declareSemanticWebPrefixes();
  const named=new Set<string>(),anonymous=new Set<string>();
  for(const individual of ontology.getAllIndividuals()){
    const iri=required(individual.iri),index=iri.lastIndexOf('#');
    if(!engine.Prefixes.isInternalIRI(iri)&&index!==-1)(individual.isAnonymous?.()?anonymous:named).add(iri.slice(0,index+1));
  }
  prefixes.declareInternalPrefixes(named,anonymous);const ontologyIRI=model.getOntologyID().ontologyIRI;if(ontologyIRI!==null)prefixes.declareDefaultPrefix(ontologyIRI+'#');
  const result:string[]=[];
  for(const clause of ontology.getDLClauses()){
    const head=orderedAtoms(Array.from({length:clause.getHeadLength()},(_,index)=>required(clause.getHeadAtom(index))),standard);
    const body=orderedAtoms(Array.from({length:clause.getBodyLength()},(_,index)=>required(clause.getBodyAtom(index))),standard);
    result.push(head.map(atom=>atomText(atom,prefixes)).join(' v ')+' :- '+body.map(atom=>atomText(atom,prefixes)).join(', '));
  }
  for(const atom of ontology.getPositiveFacts())result.push(atomText(atom,prefixes));
  for(const atom of ontology.getNegativeFacts())result.push('not '+atomText(atom,prefixes));
  return result;
}
export function assertStructuralStrings(name:string,actual:string[],expected:string[]):void {
  assert.equal(actual.slice().sort().join('\n'),expected.slice().sort().join('\n'),name);
}

/** Java source tests print atoms through STANDARD_PREFIXES, unlike the SDK diagnostic string. */
export function sourceKeyClause(key:Parameters<typeof clausifyKey>[0]){
  const nativeClause=clausifyKey(key),prefixes=new engine.Prefixes();prefixes.declareSemanticWebPrefixes();
  const rendered=(atom:Atom|undefined)=>({nativeAtom:required(atom),toString:()=>atomText(required(atom),prefixes)});
  return {nativeClause,getBodyLength:()=>nativeClause.getBodyLength(),getHeadLength:()=>nativeClause.getHeadLength(),
    getBodyAtom:(index:number)=>rendered(nativeClause.getBodyAtom(index)),getHeadAtom:(index:number)=>rendered(nativeClause.getHeadAtom(index))};
}
