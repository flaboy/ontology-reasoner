import {Semantic as S} from './SemanticVocabulary.mjs';
// Strict Manchester object-property frames. Unsupported frames are rejected.
import * as E from './OWLExpressions.mjs';
import type {InputAxiom,OntologyDocument,NormalizationAxiom} from '../structural/normalization-model.mjs';
export interface ManchesterPropertyDocument extends OntologyDocument {getAxioms():InputAxiom[];getOntologyID():string|null}
export function readManchesterPropertyFrames(source:string):ManchesterPropertyDocument {
 const prefixes=new Map<string,string>([['owl',E.OWL_NS],['rdf',E.RDF_NS],['rdfs',E.RDFS_NS],['xsd',E.XSD_NS]]),axioms:InputAxiom[]=[];
 let ontologyIRI:string|null=null,current:E.OWLObjectProperty|null=null;
 const iri=(value:string):string=>{const text=value.trim();if(/^<[^<>\s]+>$/.test(text))return text.slice(1,-1);if(!/^(?:[A-Za-z_][\w.-]*:|:)?[A-Za-z_][\w.-]*$/.test(text))throw new SyntaxError('Unsupported Manchester entity name');const colon=text.indexOf(':'),prefix=colon<0?'':text.slice(0,colon),namespace=prefixes.get(prefix);if(namespace===undefined)throw new SyntaxError('Unknown Manchester prefix');return namespace+text.slice(colon+1);};
 const role=(value:string):E.ObjectPropertyExpression=>{const inverse=/^inverse\s*\(\s*(.*?)\s*\)$/.exec(value.trim());return inverse?E.objectInverseOf(E.objectProperty(iri(inverse[1]!))):E.objectProperty(iri(value));};
 for(const raw of source.split(/\r?\n/)){
  const line=raw.trim();if(!line||line.startsWith('#'))continue;
  const prefix=/^Prefix:\s*([\w.-]*):\s*<([^<>\s]+)>$/.exec(line);if(prefix){prefixes.set(prefix[1]!,prefix[2]!);continue;}
  const ontology=/^Ontology:\s*<([^<>\s]+)>$/.exec(line);if(ontology){if(ontologyIRI!==null)throw new SyntaxError('Repeated Manchester ontology header');ontologyIRI=ontology[1]!;current=null;continue;}
  const property=/^ObjectProperty:\s*(.+)$/.exec(line);if(property){current=E.objectProperty(iri(property[1]!));axioms.push({axiomType:S.Declaration,entity:current});continue;}
  if(current===null)throw new SyntaxError('Manchester property frame required');
  const field=/^(SubPropertyOf|InverseOf|Characteristics):\s*(.+)$/.exec(line);if(!field)throw new SyntaxError('Unsupported Manchester frame field');
  for(const value of field[2]!.split(/\s*,\s*/)){
   if(field[1]==='SubPropertyOf')axioms.push({axiomType:S.SubObjectPropertyOf,subProperty:current,superProperty:role(value)});
   else if(field[1]==='InverseOf')axioms.push({axiomType:S.InverseObjectProperties,firstProperty:current,secondProperty:role(value)});
   else {
    const kinds:Readonly<Record<string,NormalizationAxiom['axiomType']>>={Transitive:S.TransitiveObjectProperty,Functional:S.FunctionalObjectProperty,InverseFunctional:S.InverseFunctionalObjectProperty,Reflexive:S.ReflexiveObjectProperty,Irreflexive:S.IrreflexiveObjectProperty,Symmetric:S.SymmetricObjectProperty,Asymmetric:S.AsymmetricObjectProperty};
    const kind=kinds[value];if(kind===undefined)throw new SyntaxError('Unsupported Manchester property characteristic');
    switch(kind){case S.TransitiveObjectProperty:case S.FunctionalObjectProperty:case S.InverseFunctionalObjectProperty:case S.ReflexiveObjectProperty:case S.IrreflexiveObjectProperty:case S.SymmetricObjectProperty:case S.AsymmetricObjectProperty:axioms.push({axiomType:kind,property:current});break;default:throw new SyntaxError('Invalid property characteristic');}
   }
  }
 }
 const unique=[...new Map(axioms.map(axiom=>[E.structuralKey(axiom),axiom])).values()];return {getAxioms:()=>unique.slice(),getOntologyID:()=>ontologyIRI};
}
