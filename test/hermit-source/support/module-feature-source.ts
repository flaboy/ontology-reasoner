import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {LocalityOntologyManager} from '../../../lib/modularity/Locality.mjs';
import {SyntacticLocalityModuleExtractor,SemanticLocalityModuleExtractor} from '../../../lib/modularity/LocalityModuleExtractor.mjs';
import {ManchesterModuleExtractor} from '../../../lib/modularity/ManchesterModuleExtractor.mjs';
import {ToolsModuleExtractor} from '../../../lib/modularity/ToolsModuleExtractor.mjs';
import {FactOntologyModuleExtractor} from '../../../lib/modularity/FactModuleExtractor.mjs';
import type {InputAxiom} from '../../../lib/structural/normalization-model.mjs';
import {localityFactory as F} from './locality-factory.ts';
export interface SourceModuleFeatureObservation {implementation:string;probes:Record<string,boolean>;ontologiesCreated:number}
export function sourceModuleFeatureFixture(observe:(value:SourceModuleFeatureObservation)=>void=()=>{}){
 const prefix='urn:modularity-comparison#',A=E.owlClass(prefix+'A'),B=E.owlClass(prefix+'B'),C=E.owlClass(prefix+'C'),D=E.owlClass(prefix+'D'),I=E.namedIndividual(prefix+'i'),J=E.namedIndividual(prefix+'j');
 const LOGICAL=F.getOWLSubClassOfAxiom(A,B),UNRELATED=F.getOWLSubClassOfAxiom(C,D),DECL_A=F.getOWLDeclarationAxiom(A),DECL_B=F.getOWLDeclarationAxiom(B),DECL_C=F.getOWLDeclarationAxiom(C),LABEL_A=F.getOWLAnnotationAssertionAxiom(F.getRDFSLabel(),A.iri,F.getOWLLiteral('a')),LABEL_C=F.getOWLAnnotationAssertionAxiom(F.getRDFSLabel(),C.iri,F.getOWLLiteral('c')),ASSERT_I=F.getOWLClassAssertionAxiom(A,I),DIFFERENT=F.getOWLDifferentIndividualsAxiom(I,J);
 const base=():Set<InputAxiom>=>new Set([LOGICAL,UNRELATED,DECL_A,DECL_B,DECL_C,LABEL_A,LABEL_C,ASSERT_I,DIFFERENT]);
 const record=(implementation:string,module:Set<InputAxiom>,manager:LocalityOntologyManager):Set<InputAxiom>=>{
  const probes:Record<string,boolean>={};for(const [label,axiom]of Object.entries({LOGICAL,UNRELATED,DECL_A,DECL_B,DECL_C,LABEL_A,LABEL_C,ASSERT_I,DIFFERENT}))probes[label]=module.has(axiom);
  observe({implementation,probes,ontologiesCreated:manager.getOntologies().size});return module;
 };
 const probe=(semantic:boolean):Set<InputAxiom>=>{
  const manager=new LocalityOntologyManager();
  const extractor=semantic?new SemanticLocalityModuleExtractor('BOTTOM',base(),manager):new SyntacticLocalityModuleExtractor('BOTTOM',base(),true);
  let module:Set<InputAxiom>;try{module=extractor.extract([A]);}finally{if(extractor instanceof SemanticLocalityModuleExtractor)extractor.dispose();}
  return record(semantic?'modularity-semantic':'modularity-syntactic',module,manager);
 };
 const probeManchester=(skipModuleAnnotations=false):Set<InputAxiom>=>{const manager=new LocalityOntologyManager(),module=new ManchesterModuleExtractor(manager,base(),'BOTTOM',{skipModuleAnnotations}).extract([A]);return record(skipModuleAnnotations?'manchester-segmenter (skip annotations)':'manchester-segmenter',module,manager);};
 const probeTools=():Set<InputAxiom>=>{const manager=new LocalityOntologyManager(),module=new ToolsModuleExtractor(base()).extract([A],'BOTTOM');return record('owlapitools-decomposer',module,manager);};
 const probeFact=():Set<InputAxiom>=>{const manager=new LocalityOntologyManager(),ontology=manager.createOntology(base()),module=new FactOntologyModuleExtractor(ontology,'SYNTACTIC_STANDARD').extract([A],'BOTTOM');manager.removeOntology(ontology);return record('factplusplusad-modularizer',module,manager);};
 return {LOGICAL,ASSERT_I,DIFFERENT,DECL_A,LABEL_A,LABEL_C,probe,probeManchester,probeTools,probeFact};
}
