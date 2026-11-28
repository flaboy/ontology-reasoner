// Translated from HermiT 94bdca96647789de51d9f8c47a20f4b0bb22d076; LGPL-3.0-or-later.
// Inputs, expected values, conditions and assertion semantics follow the pinned source; Java runtime plumbing and diagnostics use typed TS adapters.
import {sourceTest, sourceModuleFixture, assertEquals, type InputAxiom, assertTrue, sourceStream, sourceAxiomEquals, NativeSyntacticModuleExtractor, SyntacticLocalityEvaluator, sourceFullScanStar, sourceFullScan, type NormalizationEntity, assertDoesNotThrow, axiomSignature, assertFalse, SourceEvaluatorModuleExtractor, type LocalityEvaluator, NativeSemanticModuleExtractor, LocalityOntologyManager} from "../../../../../../support/harness.ts";

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:49
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#bottomIncludesGlobalAxiomForEmptySignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":49,"endLine":54,"sha256":"dc75f64e3603b4213cce52f53e21c6acc657df2739b1e82006949ec2d6098935","assertions":1,"configuration":{}}, () => {
  const {sub, df, a, Collections, extract, LocalityClass} = sourceModuleFixture();

        let global = sub(df.getOWLThing(), a);
        assertEquals(Collections.singleton(global),
                extract(LocalityClass.BOTTOM, Collections.singleton(global)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:56
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#topIncludesGlobalAxiomForEmptySignature()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":56,"endLine":61,"sha256":"fe974331731eb3e1473f7a09f6073025500bb36b548666ffe12615a0309d3ae9","assertions":1,"configuration":{}}, () => {
  const {sub, a, df, Collections, extract, LocalityClass} = sourceModuleFixture();

        let global = sub(a, df.getOWLNothing());
        assertEquals(Collections.singleton(global),
                extract(LocalityClass.TOP, Collections.singleton(global)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:63
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#globalBottomAxiomStartsTheSignatureClosure()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":63,"endLine":69,"sha256":"9a33dd489689c3946c5c38de9710c86af235fa9baae3d35da339c677767f9e61","assertions":1,"configuration":{}}, () => {
  const {sub, df, a, b, Arrays, extract, LocalityClass} = sourceModuleFixture();

        let global = sub(df.getOWLThing(), a);
        let dependent = sub(a, b);
        let axioms = new Set<InputAxiom>(Arrays.asList(global, dependent));
        assertEquals(axioms, extract(LocalityClass.BOTTOM, axioms));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:71
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#globalTopAxiomStartsTheSignatureClosure()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":71,"endLine":77,"sha256":"6de98ceb15362d6e3abaae2c8ca5c07795600790dc59b0b0d892695f39737aac","assertions":1,"configuration":{}}, () => {
  const {sub, a, df, b, Arrays, extract, LocalityClass} = sourceModuleFixture();

        let global = sub(a, df.getOWLNothing());
        let dependent = sub(b, a);
        let axioms = new Set<InputAxiom>(Arrays.asList(global, dependent));
        assertEquals(axioms, extract(LocalityClass.TOP, axioms));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:79
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#starKeepsAxiomsNonLocalUnderBothLocalities()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":79,"endLine":84,"sha256":"6c906ac9f298447415b7ad4ec89b0d1df31855d576b6b0d388de98fcdab231e4","assertions":1,"configuration":{}}, () => {
  const {sub, df, Collections, extract, LocalityClass} = sourceModuleFixture();

        let contradiction = sub(df.getOWLThing(), df.getOWLNothing());
        assertEquals(Collections.singleton(contradiction),
                extract(LocalityClass.STAR, Collections.singleton(contradiction)));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:86
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#unknownSeedEntityDoesNotCauseNullPointerException()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":86,"endLine":93,"sha256":"c20e272a6ec6411641b5ee40af0b50f3ad7fa8a4d046820fd3a5cfa53d9972ae","assertions":2,"configuration":{}}, () => {
  const {sub, a, b, extract, LocalityClass, Collections, unknown} = sourceModuleFixture();

        let unrelated = sub(a, b);
        assertTrue(extract(LocalityClass.BOTTOM,
                Collections.singleton(unrelated), unknown).size === 0);
        assertTrue(extract(LocalityClass.TOP,
                Collections.singleton(unrelated), unknown).size === 0);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:95
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#unknownSeedEntityDoesNotSuppressGlobalAxioms()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":95,"endLine":100,"sha256":"0afd8348a871789a4dfcfd0c80a11be9f02debfae27705459ff3453a8bd0a9f5","assertions":1,"configuration":{}}, () => {
  const {sub, df, a, Collections, extract, LocalityClass, unknown} = sourceModuleFixture();

        let global = sub(df.getOWLThing(), a);
        assertEquals(Collections.singleton(global),
                extract(LocalityClass.BOTTOM, Collections.singleton(global), unknown));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:102
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#axiomFilterAlsoAppliesToGlobalAxioms()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":102,"endLine":113,"sha256":"a5a268863a8a5efe3035c32168d6c7a196edfc322c19a17adcd0006ee058a793","assertions":2,"configuration":{}}, () => {
  const {sub, df, a, b, Arrays, SyntacticLocalityModuleExtractor, LocalityClass, Stream, Optional, Collectors} = sourceModuleFixture();

        let global = sub(df.getOWLThing(), a);
        let dependent = sub(a, b);
        let axioms = new Set<InputAxiom>(Arrays.asList(global, dependent));
        let extractor =
                new SyntacticLocalityModuleExtractor(LocalityClass.BOTTOM, sourceStream(axioms), df);
        let result = extractor.extract(Stream.empty(),
                Optional.of(axiom => !sourceAxiomEquals(axiom, global))).collect(Collectors.toSet());
        assertTrue(result.size === 0);
        assertEquals(axioms, extractor.extract(Stream.empty()).collect(Collectors.toSet()));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:115
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#cachedGlobalAxiomsAreFilteredPerInvocation()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":115,"endLine":125,"sha256":"b05f9b887d2ab8794644ddd25e5d09613c3a807f31e5b1eff4ded756b5b68a93","assertions":2,"configuration":{}}, () => {
  const {sub, df, a, SyntacticLocalityModuleExtractor, LocalityClass, Stream, Optional, Collectors, Collections} = sourceModuleFixture();

        let global = sub(df.getOWLThing(), a);
        let extractor =
                new SyntacticLocalityModuleExtractor(LocalityClass.BOTTOM, Stream.of(global), df);
        let rejectAll: (axiom:InputAxiom)=>boolean = axiom => {void axiom; return false;};
        assertTrue(extractor.extract(Stream.empty(), Optional.of(rejectAll))
                .collect(Collectors.toSet()).size === 0);
        assertEquals(Collections.singleton(global),
                extractor.extract(Stream.empty()).collect(Collectors.toSet()));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:127
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#indexedExtractionMatchesIndependentFullScanFixpoint()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":127,"endLine":161,"sha256":"f8269f462c8a9f805ef6fa6067139c362b3964e9b29a21488aa08da6e7c9705e","assertions":96,"configuration":{}}, () => {
const {df, sub, a, b, c, d, e, unknown}=sourceModuleFixture();
const base=new Set<InputAxiom>([sub(df.getOWLThing(),a),sub(a,b),sub(b,c),sub(c,d),sub(e,df.getOWLNothing()),sub(df.getOWLThing(),df.getOWLNothing()),sub(a,a)]);
const choices=[a,b,c,e,unknown];
for(const kind of ['BOTTOM','TOP','STAR'] as const){
 const extractor=new NativeSyntacticModuleExtractor(kind,base,true);
 for(let mask=0;mask<(1<<choices.length);mask++){
  const seed=new Set<NormalizationEntity>();
  for(let bit=0;bit<choices.length;bit++)if((mask&(1<<bit))!==0){const entity=choices[bit];if(entity===undefined)throw new RangeError('Missing source choice');seed.add(entity);}
  const actual=extractor.extract(seed);
  const expected=kind==='STAR'?sourceFullScanStar(base,seed):sourceFullScan(base,seed,kind==='BOTTOM'?SyntacticLocalityEvaluator.BOTTOM:SyntacticLocalityEvaluator.TOP);
  assertEquals(expected,actual);
 }
}

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:702
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#oldConstructorStillWorksWithoutAnonymousIndividuals()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":702,"endLine":709,"sha256":"91d0d47e1e3a4d855e6310c89753d89d5e97e509a9e77d5a780f1fbcb21c5ada","assertions":2,"configuration":{}}, () => {
  const {sub, a, b, SyntacticLocalityModuleExtractor, LocalityClass, Stream, df, Collectors} = sourceModuleFixture();

        let axiom = sub(a, b);
        let extractor = assertDoesNotThrow(
                () => new SyntacticLocalityModuleExtractor(LocalityClass.BOTTOM,
                        Stream.of(axiom), df));
        assertTrue(extractor.extract(Stream.empty()).collect(Collectors.toSet()).size === 0);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:711
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#oldConstructorKeepsAnonymousGroupsInEveryModule()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":711,"endLine":728,"sha256":"40a74a586a205d7dd30c5999f18ee922ee265d22de98ec00f9ebfd56880b5b05","assertions":7,"configuration":{}}, () => {
const {df, a}=sourceModuleFixture();
const x=df.getOWLAnonymousIndividual('no-factory');
const p=df.getOWLDataProperty('urn:locality-module:regression#p');
const group=new Set<InputAxiom>([df.getOWLClassAssertionAxiom(a,x),df.getOWLDataPropertyAssertionAxiom(p,x,df.getOWLLiteral(1))]);
assertTrue(new NativeSyntacticModuleExtractor('TOP',group,true).extract([]).size===0);
// The pinned source supplies df in both constructors, despite its comment.
// Preserve that argument and the contradictory raw expectation for adjudication.
for(const kind of ['BOTTOM','TOP','STAR'] as const){
 const extractor=assertDoesNotThrow(()=>new NativeSyntacticModuleExtractor(kind,group,true));
 assertEquals(group,extractor.extract([]));
}

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:730
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#suppliedFactoryEnablesSharedAnonymousWitnesses()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":730,"endLine":743,"sha256":"6636d9b28db7223244a855bc2d331afa4d468d5b6726e38d29931914cb3f52b1","assertions":2,"configuration":{}}, () => {
  const {df, IRI, SyntacticLocalityModuleExtractor, LocalityClass, Stream, Arrays, Collectors} = sourceModuleFixture();

        let x = df.getOWLAnonymousIndividual("shared-factory-witness");
        let i = df.getOWLNamedIndividual(IRI.create("urn:locality-module:regression#i"));
        let p = df.getOWLDataProperty(IRI.create("urn:locality-module:regression#p"));
        let anchor = df.getOWLClassAssertionAxiom(df.getOWLObjectOneOf(i), x);
        let data = df.getOWLDataPropertyAssertionAxiom(p, x, df.getOWLLiteral(1));
        let extractor = assertDoesNotThrow(
                () => new SyntacticLocalityModuleExtractor(LocalityClass.BOTTOM,
                        Stream.of(anchor, data), df));
        // Together, these axioms entail p(i, 1); neither may be dropped independently.
        assertEquals(new Set(Arrays.asList(anchor, data)),
                extractor.extract(Stream.of(i, p)).collect(Collectors.toSet()));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:745
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#noModuleContainsTestsAnAnonymousGroupAsAWhole()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":745,"endLine":764,"sha256":"0dc26085e8cb141d4ddeaa4ce20e342b4703a19899f26a6fb532ce55d8dd60c8","assertions":5,"configuration":{}}, () => {
const {df, a}=sourceModuleFixture();
const x=df.getOWLAnonymousIndividual('group-tautology');
const thing=df.getOWLClassAssertionAxiom(df.getOWLThing(),x),typed=df.getOWLClassAssertionAxiom(a,x);
const alone=new NativeSyntacticModuleExtractor('STAR',[thing],true);
assertTrue(alone.noModuleContains(thing));
const together=new NativeSyntacticModuleExtractor('STAR',[thing,typed],true);
assertTrue(together.extract([a]).has(thing));
assertFalse(together.noModuleContains(thing));
assertFalse(together.tautologies().size!==0);
const groupSignature=new Set<NormalizationEntity>();for(const axiom of [thing,typed])for(const entity of axiomSignature(axiom))groupSignature.add(entity);
assertEquals(groupSignature,together.seedSignature(thing));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:766
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#anonymousIndividualsDoNotTurnExtractionIntoAFullRescan()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":766,"endLine":800,"sha256":"1b1848aaa4b5df43617fb0d81d906fe8d4bcade754aa054ae8f3ac267ebf133c","assertions":2,"configuration":{}}, () => {
const {df, named, sub}=sourceModuleFixture();
const n=200,base:InputAxiom[]=[];
for(let k=0;k<n;k++)base.push(sub(named('Chain'+k),named('Chain'+(k+1))));
base.push(df.getOWLClassAssertionAxiom(named('Other'),df.getOWLAnonymousIndividual('full-rescan')));
const calls=[0];
const counting:LocalityEvaluator={isLocal:(axiom,signature)=>{calls[0]=(calls[0]??0)+1;return SyntacticLocalityEvaluator.BOTTOM.isLocal(axiom,signature);}};
const extractor=new SourceEvaluatorModuleExtractor('BOTTOM',base,counting,SyntacticLocalityEvaluator.TOP);
assertEquals(new Set(base),extractor.extract([named('Chain0')]));
assertTrue((calls[0]??0)<=4*(n+1));

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:802
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#noModuleContainsAgreesWithItsDefinitionForEveryLocalityClass()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":802,"endLine":832,"sha256":"83c59671488fd79e576abce9482701fde5c023baf505723190927f04187d54d2","assertions":27,"configuration":{}}, () => {
const {df, sub, a, b, c, d, e}=sourceModuleFixture();
const i=df.getOWLNamedIndividual('urn:locality-module:regression#tautology-i');
const axioms:InputAxiom[]=[sub(a,df.getOWLThing()),sub(df.getOWLNothing(),b),sub(a,b),sub(c,df.getOWLObjectUnionOf(c,d)),df.getOWLEquivalentClassesAxiom(e,e),df.getOWLClassAssertionAxiom(a,i),df.getOWLClassAssertionAxiom(df.getOWLThing(),i),df.getOWLDeclarationAxiom(a)];
for(const kind of ['BOTTOM','TOP','STAR'] as const){
 const extractor=new NativeSyntacticModuleExtractor(kind,axioms,true),expected=new Set<InputAxiom>();
 for(const axiom of axioms){
  const byDefinition=extractor.extract(axiomSignature(axiom),candidate=>sourceAxiomEquals(axiom,candidate)).size===0;
  assertEquals(byDefinition,extractor.noModuleContains(axiom));
  if(byDefinition)expected.add(axiom);
 }
 assertEquals(expected,extractor.tautologies());
}

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:834
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#semanticExtractorIsAutoCloseable()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":834,"endLine":847,"sha256":"010026b50ed8197767e9c7e64ad6a45f579ae4e332df848437a1a60f7c569a62","assertions":3,"configuration":{}}, () => {
const {sub, a, b}=sourceModuleFixture();
const ownManager=new LocalityOntologyManager(),before=ownManager.getOntologies().size,axiom=sub(a,b);
const extractor=new NativeSemanticModuleExtractor('STAR',[axiom],ownManager);
try{
 assertEquals(before+2,ownManager.getOntologies().size);
 assertEquals(new Set([axiom]),extractor.extract([a,b]));
}finally{extractor.close();}
assertEquals(before,ownManager.getOntologies().size);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:849
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#annotationOnlyAnonymousIndividualDoesNotRequireFactory()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":849,"endLine":858,"sha256":"b408b6e9ba5737929185780a0e0003186effc9b4ac776db28ec03524e5875724","assertions":2,"configuration":{}}, () => {
  const {df, SyntacticLocalityModuleExtractor, LocalityClass, Stream, Collectors} = sourceModuleFixture();

        let x = df.getOWLAnonymousIndividual("annotation-only");
        let annotation = df.getOWLAnnotationAssertionAxiom(
                df.getRDFSLabel(), x, df.getOWLLiteral("label"));
        let extractor = assertDoesNotThrow(
                () => new SyntacticLocalityModuleExtractor(LocalityClass.BOTTOM,
                        Stream.of(annotation), df));
        assertTrue(extractor.extract(Stream.empty()).collect(Collectors.toSet()).size === 0);

});

// src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java:860
sourceTest({"id":"org.semanticweb.owlapi.modularity.locality.LocalityModuleExtractorRegressionTest#unsupportedAnonymousGraphIsRetainedConservativelyWithFactory()","file":"src/test/java/org/semanticweb/owlapi/modularity/locality/LocalityModuleExtractorRegressionTest.java","startLine":860,"endLine":870,"sha256":"ce0ea453ab4cde22683dfc282b1b4bb1ffdcf2fa51509d075345c1fdfe826032","assertions":2,"configuration":{}}, () => {
  const {df, SyntacticLocalityModuleExtractor, LocalityClass, Stream, Collections, Collectors} = sourceModuleFixture();

        let x = df.getOWLAnonymousIndividual("unsupported-x");
        let y = df.getOWLAnonymousIndividual("unsupported-y");
        let different = df.getOWLDifferentIndividualsAxiom(x, y);
        let extractor = assertDoesNotThrow(
                () => new SyntacticLocalityModuleExtractor(LocalityClass.BOTTOM,
                        Stream.of(different), df));
        assertEquals(Collections.singleton(different),
                extractor.extract(Stream.empty()).collect(Collectors.toSet()));

});
