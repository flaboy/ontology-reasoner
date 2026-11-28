// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, SourcePropertyCorpus, LocalityOntologyManager, SemanticLocalityEvaluator, SyntacticLocalityEvaluator, UnsupportedLocalityError, assertTrue, assertEquals} from "../../../../../../support/harness.ts";

// src/test/java/org/semanticweb/owlapi/modularity/locality/SyntacticLocalityPropertyHermitTest.java:126
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.SyntacticLocalityPropertyHermitTest#syntacticLocalityImpliesSemanticLocality()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/SyntacticLocalityPropertyHermitTest.java","startLine":126,"endLine":162,"sha256":"0ab6ad9ec3cd34604970a0867d1c25ae63536cb8a1b73223f4724597da2beb1d","assertions":3,"configuration":{}}, () => {
const generator=new SourcePropertyCorpus(20261018n),corpus=generator.axioms(300),signatures=generator.signatures();
const manager=new LocalityOntologyManager(),violations:string[]=[];let confirmed=0,unsupported=0;
for(const kind of ['BOTTOM','TOP'] as const){
 const syntactic=kind==='BOTTOM'?SyntacticLocalityEvaluator.BOTTOM:SyntacticLocalityEvaluator.TOP;
 const oracle=new SemanticLocalityEvaluator(kind,manager);
 try{for(const axiom of corpus)for(const sigma of signatures){
  if(!syntactic.isLocal(axiom,sigma))continue;
  try{if(oracle.isLocalOrThrow(axiom,sigma))confirmed++;else violations.push(kind+' claims local, but it is semantically NOT local: '+JSON.stringify(axiom)+' / '+JSON.stringify([...sigma]));}
  catch(error){if(error instanceof UnsupportedLocalityError)unsupported++;else throw error;}
 }}finally{oracle.dispose();}
}
assertTrue(violations.length===0,()=>violations.length+' violations of syntactic => semantic locality (seed 20261018):\n'+violations.slice(0,20).join('\n'));
assertTrue(confirmed>=50,()=> 'Only '+confirmed+' syntactically local cases were confirmed ('+unsupported+' unsupported); the corpus is too weak');
assertEquals(0,manager.getOntologies().size);

});
