import {INEQUALITY} from '../model/DLPredicate.mjs';
import {PERMANENT} from './DependencySet.mjs';
import type {DependencySet} from './DependencySet.mjs';
import type {Node} from './Node.mjs';
import {tupleKey} from './ExtensionTable.mjs';
import type {ArgumentPattern,ExtensionEntry,ExtensionView,TernaryTuple} from './ExtensionTable.mjs';
interface Member {readonly rank:number;readonly dependency:DependencySet;readonly born:number}
interface Group {readonly members:Map<Node,Member>;readonly dependency:DependencySet;readonly born:number}
type Undo={readonly kind:'group';readonly group:Group}|{readonly kind:'alias';readonly group:Group;readonly node:Node};
interface Snapshot {readonly undo:number;readonly old:number;readonly current:number}
/** Ordered clique facts without a pair per stored assertion. Merge aliases keep
 * their own derivations; checkpoints restore membership before node-pool reuse. */
export class InequalityGroups {
 readonly #groups=new Set<Group>();readonly #byNode=new Map<Node,Set<Group>>();readonly #undo:Undo[]=[];
 readonly #snapshots=new Map<number,Snapshot>();#old=0;#current=0;
 private index(node:Node,group:Group):void {let groups=this.#byNode.get(node);if(groups===undefined){groups=new Set();this.#byNode.set(node,groups);}groups.add(group);}
 private unindex(node:Node,group:Group):void {const groups=this.#byNode.get(node);groups?.delete(group);if(groups?.size===0)this.#byNode.delete(node);}
 get groupCount():number{return this.#groups.size;}
 get membershipCount():number{let count=0;for(const group of this.#groups)count+=group.members.size;return count;}
 add(nodes:readonly Node[],dependency:DependencySet):void {
  if(nodes.length<2)return;
  const unique=new Set(nodes);if(unique.size!==nodes.length||nodes.some(node=>!node.isActive()||!node.isAbstract()))throw new TypeError('A compact object inequality group needs different active abstract nodes');
  const born=this.#undo.length+1,group:Group={members:new Map(nodes.map((node,rank)=>[node,{rank,dependency:PERMANENT,born}])),dependency,born};
  this.#groups.add(group);for(const node of nodes)this.index(node,group);this.#undo.push({kind:'group',group});
 }
 /** Full pair derivation, including aliases. Orientation matches original
  * creation order and remains unchanged when a member is renamed by merging. */
 pair(left:Node,right:Node,active=false):{dependency:DependencySet;born:number;owner:Group}|null {
  if(left===right||active&&(!left.isActive()||!right.isActive()))return null;
  let found:{dependency:DependencySet;born:number;owner:Group}|null=null;
  for(const group of this.#byNode.get(left)??[]){const first=group.members.get(left),second=group.members.get(right);
   if(first===undefined||second===undefined||first.rank>=second.rank)continue;
   const born=Math.max(group.born,first.born,second.born);
   if(found===null||born<found.born)found={dependency:group.dependency.union(first.dependency).union(second.dependency),born,owner:group};
  }
  return found;
 }
 /** Returns a clash before mutating any group if two distinct members merge. */
 transfer(from:Node,into:Node,dependency:DependencySet):DependencySet|null {
  const groups=[...(this.#byNode.get(from)??[])];
  if(groups.length>0&&!into.isAbstract())throw new TypeError('Compact object inequalities cannot be transferred to a concrete node');
  for(const group of groups){const first=group.members.get(from),second=group.members.get(into);if(first&&second&&first.rank!==second.rank)return group.dependency.union(first.dependency).union(second.dependency).union(dependency);}
  for(const group of groups){const member=group.members.get(from);if(member===undefined)throw new Error('Missing compact inequality member');if(group.members.has(into))continue;
   group.members.set(into,{rank:member.rank,dependency:member.dependency.union(dependency),born:this.#undo.length+1});this.index(into,group);this.#undo.push({kind:'alias',group,node:into});
  }
  return null;
 }
 private inView(born:number,view:ExtensionView|'DELTA_NEW'):boolean {
  if(view==='TOTAL')return true;if(view==='DELTA_NEW')return born>this.#current;
  if(view==='EXTENSION_OLD')return born<=this.#old;
  if(view==='EXTENSION_THIS')return born<=this.#current;
  return born>this.#old&&born<=this.#current;
 }
 *iterate(pattern:ArgumentPattern=[],view:ExtensionView|'DELTA_NEW'='TOTAL'):IterableIterator<ExtensionEntry<TernaryTuple>> {
  if(pattern.slice(2).some(node=>node!=null))return;
  const left=pattern[0],right=pattern[1],groups=left!=null?this.#byNode.get(left)??[]:right!=null?this.#byNode.get(right)??[]:this.#groups;
  for(const group of groups){
   const firsts=left!=null?[left]:group.members.keys(),seconds=right!=null?[right]:group.members.keys();
   // A fresh iterator is needed for the right-hand side of every outer row.
   const rightNodes=right!=null?[right]:[...seconds];
   for(const a of firsts)for(const b of rightNodes){
    const pair=this.pair(a,b,true);if(pair===null||pair.owner!==group||!this.inView(pair.born,view))continue;
    const tuple:TernaryTuple=[INEQUALITY,a,b],key=tupleKey(tuple);
    yield {tuple,key,dependencySet:pair.dependency,isCore:true,index:-1};
   }
  }
 }
 /** A common ordered group proves all selected members different without
  * expanding its pair facts. Alias derivations are part of the certificate. */
 largestClique(nodes:readonly Node[]):{nodes:ReadonlySet<Node>;dependency:DependencySet}|null {
  const candidates=new Map<Group,Node[]>();let largest:Group|undefined,size=1;
  for(const node of nodes)for(const group of this.#byNode.get(node)??[]){let members=candidates.get(group);if(members===undefined){members=[];candidates.set(group,members);}members.push(node);if(members.length>size){largest=group;size=members.length;}}
  if(largest===undefined)return null;
  const selected=candidates.get(largest);if(selected===undefined)throw new Error('Missing inequality clique certificate');
  const ranks=new Set<number>(),members=new Set<Node>();let dependency=largest.dependency;
  for(const node of selected){const member=largest.members.get(node);if(member===undefined)throw new Error('Missing inequality certificate member');if(ranks.has(member.rank))continue;ranks.add(member.rank);members.add(node);dependency=dependency.union(member.dependency);}
  return members.size<2?null:{nodes:members,dependency};
 }
 propagate():boolean {const changed=this.#current!==this.#undo.length;this.#old=this.#current;this.#current=this.#undo.length;return changed;}
 hasDelta():boolean{return this.#current!==this.#undo.length;}
 checkpoint(level:number):void{this.#snapshots.set(level,{undo:this.#undo.length,old:this.#old,current:this.#current});}
 backtrack(level:number):void {
  const snapshot=this.#snapshots.get(level);if(snapshot===undefined)return;
  while(this.#undo.length>snapshot.undo){const undo=this.#undo.pop();if(undo===undefined)throw new Error('Missing compact inequality undo');
   if(undo.kind==='alias'){undo.group.members.delete(undo.node);this.unindex(undo.node,undo.group);}
   else{for(const node of undo.group.members.keys())this.unindex(node,undo.group);this.#groups.delete(undo.group);}
  }
  this.#old=snapshot.old;this.#current=snapshot.current;for(const key of this.#snapshots.keys())if(key>level)this.#snapshots.delete(key);
 }
 clear():void{this.#groups.clear();this.#byNode.clear();this.#undo.length=0;this.#snapshots.clear();this.#old=0;this.#current=0;}
}
