import {Semantic as OWLCode} from '../../../lib/owl/SemanticVocabulary.mjs';
// OWLAPI control result constructors. They contain only explicit source inputs;
// expected nodes use the same native container semantics as production queries.
import * as E from '../../../lib/owl/OWLExpressions.mjs';
import {Node,NodeSet} from '../../../lib/reasoner/Node.mjs';
import {externalClassExpression,externalObjectProperty} from '../../../lib/owl/ExternalOntology.mjs';
import {SourceNode,SourceNodeSet} from './query-results.ts';
import type {ResultNode,ResultNodeSet} from './query-results.ts';
const members=(value:unknown):unknown[]=>value instanceof Set?[...value]:Array.isArray(value)?value:[value];
function namedClass(value:unknown):E.OWLClass{const result=externalClassExpression(value);if(result.type!==OWLCode.OWLClass)throw new TypeError('Expected named class control');return result;}
function wrap<T>(node:Node<T>,decode:(value:unknown)=>T):ResultNode{return {getEntities:()=>new Set<unknown>(node.getEntities()),contains:value=>node.contains(decode(value)),isEmpty:()=>node.isEmpty(),getSize:()=>node.getSize(),getRepresentativeElement:()=>node.getRepresentativeElement()};}
function wrapSet<T>(nodes:NodeSet<T>,decode:(value:unknown)=>T):ResultNodeSet{return {getNodes:()=>new Set([...nodes.getNodes()].map(node=>wrap(node,decode))),getFlattened:()=>new Set<unknown>(nodes.getFlattened()),containsEntity:value=>nodes.containsEntity(decode(value)),isEmpty:()=>nodes.isEmpty()};}
export class SourceClassNode extends SourceNode {
 readonly native:Node<E.OWLClass>;
 constructor(value:unknown){const node=new Node(members(value).map(namedClass));super(wrap(node,namedClass));this.native=node;}
}
export class SourceObjectPropertyNode extends SourceNode {
 readonly native:Node<E.ObjectPropertyExpression>;
 constructor(value:unknown){const node=new Node(members(value).map(externalObjectProperty));super(wrap(node,externalObjectProperty));this.native=node;}
}
export class SourceClassNodeSet extends SourceNodeSet {
 constructor(values:Iterable<unknown>){const nodes=[...values].map(value=>{if(!(value instanceof SourceClassNode))throw new TypeError('Expected class control node');return value.native;});super(wrapSet(new NodeSet(nodes),namedClass));}
}
export class SourceObjectPropertyNodeSet extends SourceNodeSet {
 constructor(values:Iterable<unknown>){const nodes=[...values].map(value=>{if(!(value instanceof SourceObjectPropertyNode))throw new TypeError('Expected object property control node');return value.native;});super(wrapSet(new NodeSet(nodes),externalObjectProperty));}
}
