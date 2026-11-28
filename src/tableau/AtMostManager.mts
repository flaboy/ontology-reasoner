import {AtMostDataRange} from '../model/AtMostDataRange.mjs';
import type {DependencySet} from './DependencySet.mjs';
import {AtMostConcept} from '../model/AtMostConcept.mjs';
import {AtomicNegationConcept,AtomicRole,EQUALITY,INEQUALITY,internAnnotatedEquality} from '../model/DLPredicate.mjs';
import {GroundDisjunction,GroundDisjunctionHeaderCache,getHeader} from './GroundDisjunction.mjs';
import type {DisjunctShape} from './GroundDisjunction.mjs';
import type {HyperresolutionTableau} from './HyperresolutionManager.mjs';
import type {Node} from './Node.mjs';
import type {BinaryTuple,ExtensionEntry} from './ExtensionTable.mjs';
type MaximumEntry=ExtensionEntry<readonly [AtMostConcept|AtMostDataRange,Node]>;
function isMaximumEntry(entry:ExtensionEntry<BinaryTuple>):entry is MaximumEntry {
  const predicate=entry.tuple[0];return predicate instanceof AtMostConcept||predicate instanceof AtMostDataRange;
}

/** Checks live extensions, so merges, rollback, pruning and query deltas never
 * leave a retained witness count. Allocation depends on actual witnesses. */
export class AtMostManager {
  readonly tableau:HyperresolutionTableau;
  readonly #headers=new GroundDisjunctionHeaderCache();
  readonly #maximumEntries:MaximumEntry[]=[];
  #scanEnd=0;
  #scanAnchor:ExtensionEntry<BinaryTuple>|undefined;
  constructor(tableau:HyperresolutionTableau){this.tableau=tableau;}
  clear():void {
    this.#maximumEntries.length=0;this.#scanEnd=0;this.#scanAnchor=undefined;
  }
  private maximumLabels():MaximumEntry[] {
    const table=this.tableau.extensionManager.binaryTable,order=table.order;
    // Append-only storage can truncate and refill past the previous length.
    // The old final entry's identity detects that case even at the same size.
    if(this.#scanEnd>order.length||this.#scanEnd>0&&order[this.#scanEnd-1]!==this.#scanAnchor)this.clear();
    const end=order.length;
    for(let index=this.#scanEnd;index<end;index++){
      const entry=order[index];if(entry===undefined)throw new Error('Missing maximum-index input entry');
      if(isMaximumEntry(entry))this.#maximumEntries.push(entry);
    }
    this.#scanEnd=end;this.#scanAnchor=end===0?undefined:order[end-1];
    // Keep the original insertion order and start-of-pass activity snapshot.
    // Witnesses and their derivations are still read live on every application.
    return this.#maximumEntries.filter(entry=>table.isTupleActive(entry.tuple));
  }
  apply():boolean {
    let changed=false;
    const em=this.tableau.extensionManager;
    for(const label of this.maximumLabels()){
      const maximum=label.tuple[0],source=label.tuple[1];
      if(maximum instanceof AtMostDataRange){
        if(!source.isBlocked())this.applyDataMaximum(maximum,source,label.dependencySet);
        if(em.containsClash())return true;continue;
      }
      if(!(maximum instanceof AtMostConcept)||source.isBlocked())continue;
      let dependency=label.dependencySet;
      const role=maximum.onRole,negative=maximum.toConcept instanceof AtomicNegationConcept;
      const positive=maximum.toConcept instanceof AtomicNegationConcept?maximum.toConcept.atomicConcept:maximum.toConcept;
      const edges=role instanceof AtomicRole?em.ternaryTable.retrieve(role,[source,null]):em.ternaryTable.retrieve(role.inverseRole,[null,source]);
      const witnesses:Node[]=[],seen=new Set<Node>();
      const equality=internAnnotatedEquality(maximum.number,role,maximum.toConcept);
      for(const edge of edges){
        const target=role instanceof AtomicRole?edge.tuple[2]:edge.tuple[1];
        if(seen.has(target))continue;
        if(negative?em.containsConceptAssertion(positive,target):!em.containsConceptAssertion(positive,target))continue;
        seen.add(target);witnesses.push(target);let targetDependency=label.dependencySet.union(edge.dependencySet);
        if(!negative){const ds=em.getConceptAssertionDependencySet(positive,target);if(ds===null)throw new Error('Missing maximum filler derivation');targetDependency=targetDependency.union(ds);}
        dependency=dependency.union(targetDependency);
        // The source ordering guard also matches all Y variables equal. Its
        // annotated self equality can require NI even below the numeric bound.
        if(maximum.number>0&&!em.containsTuple([equality,target,target,source])){
          if(negative){
            const self=new GroundDisjunction(getHeader([{dlPredicate:positive,arity:1},{dlPredicate:equality,arity:3}],this.#headers),[target,target,target,source],targetDependency,[true,true]);
            if(!self.isSatisfied(this.tableau))this.tableau.addGroundDisjunction(self);
          }else if(em.addAssertion(equality,target,target,source,targetDependency))changed=true;
        }
        if(em.containsClash()||!source.isActive()||!target.isActive())return true;
        if(witnesses.length>maximum.number)break;
      }
      if(witnesses.length<=maximum.number)continue;
      const shapes:DisjunctShape[]=[],arguments_:Node[]=[],core:boolean[]=[];
      if(negative)for(const target of witnesses){shapes.push({dlPredicate:positive,arity:1});arguments_.push(target);core.push(true);}
      const clique=em.ternaryTable.groups.largestClique(witnesses);
      if(clique!==null)dependency=dependency.union(clique.dependency);
      const outside=clique===null?witnesses:witnesses.filter(node=>!clique.nodes.has(node));
      const pairs:Iterable<readonly [Node,Node]>={*[Symbol.iterator](){
        if(clique!==null){for(const left of clique.nodes)for(const right of outside)yield [left,right];}
        for(let first=0;first<outside.length;first++)for(let second=first+1;second<outside.length;second++){
          const left=outside[first],right=outside[second];if(left===undefined||right===undefined)throw new Error('Missing maximum witness');yield [left,right];
        }
      }};
      for(const [left,right]of pairs){
        const inequality=em.getAssertionDependencySet(INEQUALITY,left,right)??em.getAssertionDependencySet(INEQUALITY,right,left);
        if(inequality!==null){dependency=dependency.union(inequality);continue;}
        shapes.push({dlPredicate:equality,arity:3});arguments_.push(left,right,source);core.push(true);
      }
      if(shapes.length===0){em.setClash(dependency);return true;}
      const disjunction=new GroundDisjunction(getHeader(shapes,this.#headers),arguments_,dependency,core);
      if(!disjunction.isSatisfied(this.tableau))this.tableau.addGroundDisjunction(disjunction);
      if(em.containsClash())return true;
    }
    return changed;
  }
  private applyDataMaximum(maximum:AtMostDataRange,source:Node,initialDependency:DependencySet):void {
    const em=this.tableau.extensionManager,witnesses:Node[]=[],seen=new Set<Node>();let dependency=initialDependency;
    for(const edge of em.ternaryTable.retrieve(maximum.onRole,[source,null])){
      const target=edge.tuple[2];if(!target.isConcrete())throw new TypeError('Data maximum requires concrete successors');if(seen.has(target))continue;
      if(maximum.premiseDataRange!==null&&!em.containsDataRangeAssertion(maximum.premiseDataRange,target))continue;
      if(maximum.outsideDataRange!==null&&em.containsDataRangeAssertion(maximum.outsideDataRange,target))continue;
      seen.add(target);witnesses.push(target);dependency=dependency.union(edge.dependencySet);
      if(maximum.premiseDataRange!==null){const ds=em.getDataRangeAssertionDependencySet(maximum.premiseDataRange,target);if(ds===null)throw new Error('Missing data maximum premise derivation');dependency=dependency.union(ds);}
      if(witnesses.length>maximum.number)break;
    }
    if(witnesses.length<=maximum.number)return;
    const shapes:DisjunctShape[]=[],arguments_:Node[]=[],core:boolean[]=[];
    if(maximum.outsideDataRange!==null)for(const target of witnesses){shapes.push({dlPredicate:maximum.outsideDataRange,arity:1});arguments_.push(target);core.push(true);}
    for(let first=0;first<witnesses.length;first++)for(let second=first+1;second<witnesses.length;second++){
      const left=witnesses[first],right=witnesses[second];if(left===undefined||right===undefined)throw new Error('Missing data maximum witness');
      const inequality=em.getAssertionDependencySet(INEQUALITY,left,right)??em.getAssertionDependencySet(INEQUALITY,right,left);
      if(inequality!==null){dependency=dependency.union(inequality);continue;}
      shapes.push({dlPredicate:EQUALITY,arity:2});arguments_.push(left,right);core.push(true);
    }
    if(shapes.length===0){em.setClash(dependency);return;}
    const disjunction=new GroundDisjunction(getHeader(shapes,this.#headers),arguments_,dependency,core);
    if(!disjunction.isSatisfied(this.tableau))this.tableau.addGroundDisjunction(disjunction);
  }

}
