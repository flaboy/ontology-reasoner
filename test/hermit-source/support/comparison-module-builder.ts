// HermiT ModuleCases named bases and hand-computed expectations; LGPL-3.0-or-later.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import type {InputAxiom,NormalizationEntity} from '../../../lib/structural/normalization-model.mjs';
import type {LocalityKind} from '../../../lib/modularity/Locality.mjs';
import {compareOwlApiObjects} from './owlapi-renderer.ts';
import {render} from './comparison-vocabulary.ts';
export class ComparisonNamedOntology {
  readonly name:string;readonly axioms=new Map<string,InputAxiom>();
  constructor(name:string){this.name=name;}
  add(label:string,axiom:InputAxiom):this{this.axioms.set(label,axiom);return this;}
  base():Set<InputAxiom>{return new Set(new Map([...this.axioms.values()].map(axiom=>[E.structuralKey(axiom),axiom])).values());}
  select(...labels:(string|readonly string[])[]):Set<InputAxiom>{
    const selected=new Map<string,InputAxiom>();for(const values of labels)for(const label of typeof values==='string'?[values]:values){const axiom=this.axioms.get(label);if(axiom===undefined)throw new RangeError(label);selected.set(E.structuralKey(axiom),axiom);}return new Set(selected.values());
  }
  labels(module:ReadonlySet<InputAxiom>):string{
    const names=new Set<string>();for(const axiom of module){const key=E.structuralKey(axiom),label=[...this.axioms].find(([,value])=>E.structuralKey(value)===key)?.[0]??render(axiom);names.add(label);}return '['+[...names].sort().join(', ')+']';
  }
  toString():string{return this.name+' {'+[...this.axioms].map(([label,axiom])=>label+': '+render(axiom)).join('; ')+'}';}
}
export class ComparisonModuleCase {
  readonly id:string;readonly ontology:ComparisonNamedOntology;readonly signature:Set<NormalizationEntity>;readonly type:LocalityKind;readonly expected:Set<InputAxiom>;
  constructor(ontology:ComparisonNamedOntology,signature:Set<NormalizationEntity>,kind:LocalityKind,expected:Set<InputAxiom>){
    this.ontology=ontology;this.signature=signature;this.type=kind;this.expected=expected;
    this.id=ontology.name+':'+kind.toLowerCase()+':['+[...signature].sort(compareOwlApiObjects).map(render).join(', ')+']';
  }
}
export class ComparisonModuleBuilder {
  readonly cases:ComparisonModuleCase[]=[];
  expect(ontology:ComparisonNamedOntology,signature:Set<NormalizationEntity>,bottom:string,top:string,star:string):void{
    for(const [kind,labels]of [['BOTTOM',bottom],['TOP',top],['STAR',star]] as const)this.cases.push(new ComparisonModuleCase(ontology,signature,kind,ontology.select(labels===''?[]:labels.split(','))));
  }
}
export class ComparisonAdCase {
  readonly ontology:ComparisonNamedOntology;readonly type:LocalityKind;
  readonly atoms=new Set<Set<InputAxiom>>();readonly dependencies=new Map<Set<InputAxiom>,Set<Set<InputAxiom>>>();readonly tautologies:Set<InputAxiom>;
  constructor(ontology:ComparisonNamedOntology,kind:LocalityKind,groups:string,deps:string,tautologies:string){
    this.ontology=ontology;this.type=kind;const byLabel=new Map<string,Set<InputAxiom>>();
    for(const group of groups.split('|')){const atom=ontology.select(group.split(','));this.atoms.add(atom);for(const label of group.split(','))byLabel.set(label,atom);}
    for(const atom of this.atoms)this.dependencies.set(atom,new Set());
    if(deps!=='')for(const entry of deps.split('|')){const parts=entry.split('>'),label=parts[0],targets=parts[1];if(label===undefined||targets===undefined)throw new Error('Invalid expected dependency');const atom=byLabel.get(label);if(atom===undefined)throw new Error('Unknown expected dependency atom');const values=new Set<Set<InputAxiom>>();if(targets!=='')for(const target of targets.split(',')){const dependency=byLabel.get(target);if(dependency===undefined)throw new Error('Unknown expected dependency target');values.add(dependency);}this.dependencies.set(atom,values);}
    this.tautologies=ontology.select(tautologies===''?[]:tautologies.split(','));
  }
  id():string{return this.ontology.name+':'+this.type.toLowerCase();}
}
