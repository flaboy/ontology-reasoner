import {Semantic as S} from '../owl/SemanticVocabulary.mjs';
// OWLAPI dee53400 anonymous assertion units and exact forest roll-up, Apache-2.0.
import * as E from '../owl/OWLExpressions.mjs';
import {isRule} from '../structural/normalization-model.mjs';
import type {InputAxiom,NormalizationEntity} from '../structural/normalization-model.mjs';
import type {RuleArgument} from '../owl/SWRLModel.mjs';
import {axiomSignature,entityKey} from './Signature.mjs';
import type {LocalityEvaluator} from './Locality.mjs';
export function classAnonymousIndividuals(value:E.ClassExpression):Set<string>{
  const result=new Set<string>(),individual=(value:E.Individual)=>{if(value instanceof E.OWLAnonymousIndividual)result.add(value.nodeId);};
  const visit=(value:E.ClassExpression):void=>{switch(value.type){
    case S.ObjectOneOf:value.individuals.forEach(individual);break;
    case S.ObjectHasValue:individual(value.value);break;
    case S.ObjectComplementOf:visit(value.operand);break;
    case S.ObjectIntersectionOf:case S.ObjectUnionOf:value.operands.forEach(visit);break;
    case S.ObjectSomeValuesFrom:case S.ObjectAllValuesFrom:visit(value.filler);break;
    case S.ObjectMinCardinality:case S.ObjectMaxCardinality:case S.ObjectExactCardinality:visit(E.cardinalityFiller(value,false));break;
    default:break;
  }};visit(value);return result;
}
export function logicalAnonymousIndividuals(axiom:InputAxiom):Set<string>{
  const result=new Set<string>(),individual=(value:E.Individual)=>{if(value instanceof E.OWLAnonymousIndividual)result.add(value.nodeId);},expression=(value:E.ClassExpression)=>{for(const id of classAnonymousIndividuals(value))result.add(id);};
  if(isRule(axiom)){
    const argument=(value:RuleArgument)=>{if(value instanceof E.OWLAnonymousIndividual)result.add(value.nodeId);else if(value!==null&&typeof value==='object'&&'individual' in value&&value.individual instanceof E.OWLAnonymousIndividual)result.add(value.individual.nodeId);};
    for(const atom of [...axiom.head,...axiom.body])switch(atom.type){
      case 'ClassAtom':expression(atom.classExpression);argument(atom.arg);break;
      case 'ObjectPropertyAtom':case 'DataPropertyAtom':case 'SameAsAtom':case 'DifferentFromAtom':argument(atom.arg1);argument(atom.arg2);break;
      case 'DataRangeAtom':argument(atom.arg);break;
      case 'BuiltInAtom':atom.args.forEach(argument);break;
    }
    return result;
  }
  switch(axiom.axiomType){
    case S.ClassAssertion:individual(axiom.individual);expression(axiom.classExpression);break;
    case S.ObjectPropertyAssertion:case S.NegativeObjectPropertyAssertion:individual(axiom.subject);individual(axiom.object);break;
    case S.DataPropertyAssertion:case S.NegativeDataPropertyAssertion:individual(axiom.subject);break;
    case S.SameIndividual:case S.DifferentIndividuals:axiom.individuals.forEach(individual);break;
    case S.SubClassOf:expression(axiom.subClass);expression(axiom.superClass);break;
    case S.EquivalentClasses:case S.DisjointClasses:case S.DisjointUnion:axiom.classExpressions.forEach(expression);break;
    case S.ObjectPropertyDomain:case S.DataPropertyDomain:expression(axiom.domain);break;
    case S.ObjectPropertyRange:expression(axiom.range);break;
    case S.HasKey:expression(axiom.classExpression);break;
    default:break;
  }
  return result;
}
export function connectedAnonymousGroups(axioms:Iterable<InputAxiom>):Set<InputAxiom>[] {
  const pending=new Set(axioms),byIndividual=new Map<string,Set<InputAxiom>>(),ids=new Map<InputAxiom,Set<string>>();
  for(const axiom of pending){const names=logicalAnonymousIndividuals(axiom);ids.set(axiom,names);for(const name of names){let connected=byIndividual.get(name);if(connected===undefined){connected=new Set();byIndividual.set(name,connected);}connected.add(axiom);}}
  const groups:Set<InputAxiom>[]=[];
  for(const first of pending){pending.delete(first);const group=new Set([first]),seen=new Set<string>(),work=[...(ids.get(first)??[])];
    for(let index=0;index<work.length;index++){const name=work[index];if(name===undefined||seen.has(name))continue;seen.add(name);for(const axiom of byIndividual.get(name)??[])if(pending.delete(axiom)){group.add(axiom);work.push(...(ids.get(axiom)??[]));}}
    groups.push(group);
  }
  return groups;
}
export class ExtractionUnit {
  readonly originals:ReadonlySet<InputAxiom>;
  readonly signature:ReadonlySet<NormalizationEntity>;
  readonly localityAxiom:InputAxiom|null;
  readonly conservativelyNonLocal:boolean;
  constructor(originals:Iterable<InputAxiom>,localityAxiom:InputAxiom|null,conservative:boolean){
    this.originals=new Set(originals);const names=new Map<string,NormalizationEntity>();for(const axiom of this.originals)for(const entity of axiomSignature(axiom))names.set(entityKey(entity),entity);this.signature=new Set(names.values());this.localityAxiom=localityAxiom;this.conservativelyNonLocal=conservative;
  }
  isLocal(signature:Iterable<NormalizationEntity>,evaluator:LocalityEvaluator):boolean{return !this.conservativelyNonLocal&&this.localityAxiom!==null&&evaluator.isLocal(this.localityAxiom,signature);}
}
interface AnonymousEdge {readonly from:string;readonly to:string;readonly property:E.ObjectPropertyExpression}
export function compileAnonymousUnit(group:Iterable<InputAxiom>,factoryAvailable=true):ExtractionUnit {
  const originals=new Set(group),unsupported=()=>new ExtractionUnit(originals,null,true);if(!factoryAvailable)return unsupported();
  const at=new Map<string,E.ClassExpression[]>(),edges:AnonymousEdge[]=[];
  const conditions=(name:string):E.ClassExpression[]=>{let values=at.get(name);if(values===undefined){values=[];at.set(name,values);}return values;};
  for(const axiom of originals){
    if(isRule(axiom))return unsupported();
    switch(axiom.axiomType){
      case S.ClassAssertion:if(!(axiom.individual instanceof E.OWLAnonymousIndividual)||classAnonymousIndividuals(axiom.classExpression).size>0)return unsupported();conditions(axiom.individual.nodeId).push(axiom.classExpression);break;
      case S.DataPropertyAssertion:if(!(axiom.subject instanceof E.OWLAnonymousIndividual))return unsupported();conditions(axiom.subject.nodeId).push(E.dataHasValue(axiom.property,E.literal(E.assertionLiteral(axiom))));break;
      case S.ObjectPropertyAssertion:{
        const from=axiom.subject,to=axiom.object;
        if(from instanceof E.OWLAnonymousIndividual&&to instanceof E.OWLAnonymousIndividual){if(from.nodeId===to.nodeId)return unsupported();edges.push({from:from.nodeId,to:to.nodeId,property:axiom.property});conditions(from.nodeId);conditions(to.nodeId);}
        else if(from instanceof E.OWLAnonymousIndividual)conditions(from.nodeId).push(E.objectHasValue(axiom.property,to));
        else if(to instanceof E.OWLAnonymousIndividual)conditions(to.nodeId).push(E.objectHasValue(E.objectInverseOf(axiom.property),from));
        else return unsupported();break;
      }
      default:return unsupported();
    }
  }
  const root=at.keys().next().value;if(root===undefined)return unsupported();
  const visited=new Set<string>();
  const rollUp=(node:string,parent:string|null):E.ClassExpression|null=>{
    if(visited.has(node))return null;visited.add(node);const values=(at.get(node)??[]).slice();let parentLinks=0;
    for(const edge of edges)if(edge.from===node||edge.to===node){const child=edge.from===node?edge.to:edge.from;if(child===parent){if(++parentLinks>1)return null;continue;}
      const descendant=rollUp(child,node);if(descendant===null)return null;values.push(E.objectSomeValuesFrom(edge.from===node?edge.property:E.objectInverseOf(edge.property),descendant));}
    return E.objectIntersectionOf(values);
  };
  const tree=rollUp(root,null);if(tree===null||visited.size!==at.size)return unsupported();
  return new ExtractionUnit(originals,E.subclassOf(E.owlThing(),E.objectSomeValuesFrom(E.topObjectProperty(),tree)),false);
}
