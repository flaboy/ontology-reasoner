// HermiT SharedLocalityComparisonTest dynamicTests/check; LGPL-3.0-or-later.
import {AssertionError} from 'node:assert';
import {SourceLocalityCases} from './comparison-locality-cases.ts';
import type {ComparisonLocalityCase} from './comparison-case-builder.ts';
import {ComparisonLocalityImplementations} from './comparison-implementations.ts';
import type {SourceComparisonMetadata,SourceComparisonEntry,ComparisonOutcome} from './comparison-protocol.ts';
import {comparisonStrict} from './comparison-protocol.ts';
import {UnsupportedLocalityError} from '../../../lib/modularity/Locality.mjs';
import {render} from './comparison-vocabulary.ts';
import {comparisonScope} from './comparison-scope.ts';
export type ComparisonLocalityTable='shared'|'beyond';
interface Plan {name:string;kind:'BOTTOM'|'TOP';assertions:0;sourceComparison:SourceComparisonMetadata;implementationIndex:number;caseIndex:number}
function cases(table:ComparisonLocalityTable):readonly ComparisonLocalityCase[]{return table==='shared'?SourceLocalityCases.shared():SourceLocalityCases.beyondCalculus();}
export function comparisonLocalityPlan(table:ComparisonLocalityTable):Plan[]{
 // All semantic kernels are lazy: expanding the construction table invokes no reasoner.
 const implementations=new ComparisonLocalityImplementations(true),questions=cases(table),rows:Plan[]=[];
 try{for(const [implementationIndex,impl]of implementations.implementations.entries())for(const [caseIndex,c]of questions.entries())if(impl.supports(c.mode)){
  const sourceComparison:SourceComparisonMetadata={suite:table==='shared'?'locality-shared':'beyond-calculus',implementation:impl.name,caseId:c.id,category:c.category,reference:impl.reference,semantic:impl.semantic,policy:'reference-except-beyond-incomplete',expected:c.expected};
  rows.push({name:impl.name+'/'+c.id,kind:c.mode,assertions:0,sourceComparison,implementationIndex,caseIndex});
 }}finally{implementations.close();}return rows;
}
const plans=new Map<ComparisonLocalityTable,readonly Plan[]>();
export function executeComparisonLocality(table:ComparisonLocalityTable,index:number):SourceComparisonEntry {
 let plan=plans.get(table);if(plan===undefined){plan=comparisonLocalityPlan(table);plans.set(table,plan);}const row=plan[index];if(row===undefined)throw new RangeError('Unknown locality comparison instance');
 const c=cases(table)[row.caseIndex];if(c===undefined)throw new RangeError('Missing locality comparison question');
 const implementations=comparisonScope('locality-'+table,()=>new ComparisonLocalityImplementations(true),(value):value is ComparisonLocalityImplementations=>value instanceof ComparisonLocalityImplementations),impl=implementations.implementations[row.implementationIndex];if(impl===undefined)throw new RangeError('Missing locality comparison implementation');
 {
  let actual:boolean;
  try{actual=impl.isLocal(c.axiom,c.signature,c.mode);}catch(error){
   // Java catches RuntimeException and StackOverflowError, not failed assertions.
   if(!(error instanceof Error)||error instanceof AssertionError)throw error;
   const outcome:ComparisonOutcome=error instanceof UnsupportedLocalityError?'UNSUPPORTED':'ERROR';
   return {...row.sourceComparison,asserted:impl.reference,strict:comparisonStrict(),outcome,detail:error.name+': '+render(error.message)};
  }
  const outcome:ComparisonOutcome=actual===c.expected?'PASS':actual?'UNSOUND':'INCOMPLETE';
  const asserted=impl.reference&&!(outcome==='INCOMPLETE'&&!impl.semantic&&c.category==='beyond-calculus');
  const signature='['+[...c.signature].map(render).join(', ')+']';
  return {...row.sourceComparison,asserted,strict:comparisonStrict(),outcome,actual,detail:c.mode+' '+render(c.axiom)+' wrt '+signature+' expected '+(c.expected?'local':'NOT local')};
 }
}
