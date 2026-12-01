import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
import assert from 'node:assert/strict';
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {createReasoner} from '../../../lib/reasoner/Reasoner.mjs';
import {readManchesterPropertyFrames} from '../../../lib/owl/ManchesterFrames.mjs';
export function sourceInverseAnonymous(source:string,record:()=>void):void{
 const bigPart=E.objectProperty('http://example.org/hasBigPart'),partOf=E.objectProperty('http://example.org/partOf'),hasPart=E.objectProperty('http://example.org/hasPart'),reasoner=createReasoner(readManchesterPropertyFrames(source));
 try{for(const [property,expected]of [[bigPart,[bigPart]],[hasPart,[E.objectInverseOf(partOf),hasPart]],[partOf,[E.objectInverseOf(hasPart),partOf]]] as const){record();assert.deepEqual(new Set([...reasoner.getEquivalentObjectProperties(property).getEntities()].map(E.structuralKey)),new Set(expected.map(E.structuralKey)));}}
 finally{reasoner.dispose();}
}

export function sourceBadInverse(source:string,record:()=>void):void{
 const p1=E.objectProperty('http://example.org/hasBigPart'),p2=E.objectProperty('http://example.org/hasPart'),ontology=readManchesterPropertyFrames(source),reasoner=createReasoner(ontology);
 try{for(const axiom of ontology.getAxioms())console.log(JSON.stringify(axiom));record();assert.equal(reasoner.isEntailed({axiomType:OWLCode.EquivalentObjectProperties,properties:[p1,p2]}),false);console.log([...reasoner.getEquivalentObjectProperties(p1).getEntities()].map(E.structuralKey));}finally{reasoner.dispose();}
}
