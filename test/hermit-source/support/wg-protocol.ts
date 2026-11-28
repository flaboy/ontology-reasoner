import type {WGSourceDocument} from './wg-registry.ts';
export type WGWorkerInput={readonly positive:boolean;readonly useDisjunctionLearning:boolean;readonly premise:WGSourceDocument|null}&({readonly mode:'consistency';readonly conclusion:null}|{readonly mode:'entailment';readonly conclusion:WGSourceDocument});
export type WGWorkerMessage={phase:'ready'}|{phase:'result';status:'pass'|'assertion-failure'|'adapter-error'|'runtime-error';assertions:0|1;error?:string;actual?:boolean;expected?:boolean};
function document(value:unknown):WGSourceDocument|null{if(value===null)return null;if(value===null||typeof value!=='object'||!('format'in value)||!('source'in value)||typeof value.source!=='string'||!['FUNCTIONAL','OWLXML','RDFXML'].some(format=>format===value.format))throw new TypeError('Invalid WG source document');const format=value.format;if(format!=='FUNCTIONAL'&&format!=='OWLXML'&&format!=='RDFXML')throw new TypeError('Invalid WG serialization');return {format,source:value.source};}
export function wgWorkerInput(value:unknown):WGWorkerInput{
 if(value===null||typeof value!=='object'||!('mode'in value)||!('positive'in value)||!('useDisjunctionLearning'in value)||!('premise'in value)||!('conclusion'in value)||(value.mode!=='consistency'&&value.mode!=='entailment')||typeof value.positive!=='boolean'||typeof value.useDisjunctionLearning!=='boolean')throw new TypeError('Invalid WG worker input');
 const common={positive:value.positive,useDisjunctionLearning:value.useDisjunctionLearning,premise:document(value.premise)},conclusion=document(value.conclusion);
 if(value.mode==='consistency'){if(conclusion!==null)throw new TypeError('Consistency input must not have a conclusion');return {...common,mode:'consistency',conclusion:null};}
 if(conclusion===null)throw new TypeError('Entailment input requires a conclusion');return {...common,mode:'entailment',conclusion};
}
export function wgWorkerMessage(value:unknown):WGWorkerMessage{
 if(value===null||typeof value!=='object'||!('phase'in value))throw new TypeError('Invalid WG worker message');if(value.phase==='ready')return {phase:'ready'};
 if(value.phase!=='result'||!('status'in value)||!('assertions'in value)||(value.assertions!==0&&value.assertions!==1)||(value.status!=='pass'&&value.status!=='assertion-failure'&&value.status!=='adapter-error'&&value.status!=='runtime-error'))throw new TypeError('Invalid WG worker outcome');
 if('error'in value&&typeof value.error!=='string'||'actual'in value&&typeof value.actual!=='boolean'||'expected'in value&&typeof value.expected!=='boolean')throw new TypeError('Invalid WG worker details');
 return {phase:'result',status:value.status,assertions:value.assertions,...('error'in value&&typeof value.error==='string'?{error:value.error}:{}),...('actual'in value&&typeof value.actual==='boolean'?{actual:value.actual}:{}),...('expected'in value&&typeof value.expected==='boolean'?{expected:value.expected}:{})};
}
