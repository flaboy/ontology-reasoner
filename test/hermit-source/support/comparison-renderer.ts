// OWLAPI SimpleRenderer extension for the fixed comparison fixtures.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {InputAxiom} from '../../../lib/structural/normalization-model.mjs';
import {isRule} from '../../../lib/structural/normalization-model.mjs';
import {owlApiAxiomText,owlApiObjectText,compareOwlApiObjects} from './owlapi-renderer.ts';
import {AdapterNotSupportedError} from './model-factory.ts';
function isRecord(value:unknown):value is Record<string,unknown>{return value!==null&&typeof value==='object'&&!Array.isArray(value);}
function record(value:unknown):Record<string,unknown>{if(!isRecord(value))throw new TypeError('Expected renderer object');return value;}
function array(value:unknown):unknown[]{if(!Array.isArray(value))throw new TypeError('Expected renderer operands');return value;}
export function comparisonObjectText(value:unknown):string{
 if(typeof value==='string')return owlApiObjectText(E.owlClass(value));
 return owlApiObjectText(value);
}
function annotationText(value:unknown):string{const item=record(value);return 'Annotation('+array(item.annotations??[]).map(annotationText).join('')+comparisonObjectText(item.property)+' '+comparisonObjectText(item.value)+')';}
function ordered(values:readonly unknown[]):string{return [...new Map(values.map(value=>[E.structuralKey(value),value])).values()].sort(compareOwlApiObjects).map(comparisonObjectText).join(' ');}
function swrlAtomText(value:unknown):string {
 const atom=record(value);switch(atom.type){
  case 'ClassAtom':return 'ClassAtom('+comparisonObjectText(atom.classExpression)+' '+comparisonObjectText(atom.arg)+')';
  case 'ObjectPropertyAtom':case 'DataPropertyAtom':return String(atom.type)+'('+comparisonObjectText(atom.property)+' '+comparisonObjectText(atom.arg1)+' '+comparisonObjectText(atom.arg2)+')';
  default:throw new AdapterNotSupportedError('Unported comparison SWRL rendering '+String(atom.type));
 }
}
export function comparisonAxiomText(axiom:InputAxiom):string {
 if(isRule(axiom))return 'DLSafeRule(Body('+axiom.body.map(swrlAtomText).join(' ')+') Head('+axiom.head.map(swrlAtomText).join(' ')+'))';
 let body:string;
 switch(axiom.axiomType){
  case 'Declaration':{const names:Record<NormalizationEntityKind,string>={Class:'Class',ObjectProperty:'ObjectProperty',DataProperty:'DataProperty',NamedIndividual:'NamedIndividual',Datatype:'Datatype',AnnotationProperty:'AnnotationProperty'};body='Declaration('+names[axiom.entity.entityType]+'('+comparisonObjectText(axiom.entity)+'))';break;}
  case 'AnnotationAssertion':body='AnnotationAssertion('+[axiom.property,axiom.subject,axiom.value].map(comparisonObjectText).join(' ')+')';break;
  case 'SubAnnotationPropertyOf':body='SubAnnotationPropertyOf('+comparisonObjectText(axiom.subProperty)+' '+comparisonObjectText(axiom.superProperty)+')';break;
  case 'AnnotationPropertyDomain':body='AnnotationPropertyDomain('+comparisonObjectText(axiom.property)+' '+comparisonObjectText(axiom.domain)+')';break;
  case 'AnnotationPropertyRange':body='AnnotationPropertyRange('+comparisonObjectText(axiom.property)+' '+comparisonObjectText(axiom.range)+')';break;
  case 'EquivalentObjectProperties':case 'DisjointObjectProperties':case 'EquivalentDataProperties':case 'DisjointDataProperties':body=axiom.axiomType+'('+ordered(axiom.properties)+')';break;
  case 'SubObjectPropertyChainOf':body='SubObjectPropertyOf(ObjectPropertyChain('+axiom.propertyChain.map(comparisonObjectText).join(' ')+') '+comparisonObjectText(axiom.superProperty)+')';break;
  case 'InverseObjectProperties':{const first=axiom.firstProperty??axiom.property1,second=axiom.secondProperty??axiom.property2;if(first===undefined||second===undefined)throw new TypeError('Missing inverse property');body='InverseObjectProperties('+comparisonObjectText(first)+' '+comparisonObjectText(second)+')';break;}
  case 'FunctionalObjectProperty':case 'InverseFunctionalObjectProperty':case 'ReflexiveObjectProperty':case 'IrreflexiveObjectProperty':case 'SymmetricObjectProperty':case 'AsymmetricObjectProperty':case 'TransitiveObjectProperty':case 'FunctionalDataProperty':body=axiom.axiomType+'('+comparisonObjectText(axiom.property)+')';break;
  case 'DatatypeDefinition':body='DatatypeDefinition('+comparisonObjectText(axiom.datatype)+' '+comparisonObjectText(axiom.dataRange)+')';break;
  default:body=owlApiAxiomText(axiom);
 }
 const annotations=record(axiom).annotations;if(annotations===undefined||array(annotations).length===0)return body;
 const index=body.indexOf('(');return body.slice(0,index+1)+array(annotations).map(annotationText).join(' ')+' '+body.slice(index+1);
}
type NormalizationEntityKind='Class'|'ObjectProperty'|'DataProperty'|'NamedIndividual'|'Datatype'|'AnnotationProperty';
