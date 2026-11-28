// Source ExecutorService contract on the JavaScript agent. Native locality
// queries are synchronous, so queued calls are serialized by the agent, as the
// Java evaluator's synchronized method serializes accesses to its reasoner.
type Outcome<T>={ok:true;value:T}|{ok:false;error:unknown};
class SourceFuture<T>{
 readonly #outcome:Outcome<T>;
 constructor(outcome:Outcome<T>){this.#outcome=outcome;}
 get(timeoutMilliseconds:number):T{if(!Number.isFinite(timeoutMilliseconds)||timeoutMilliseconds<=0)throw new RangeError('Positive future timeout required');if(!this.#outcome.ok)throw this.#outcome.error;return this.#outcome.value;}
}
export class SourceLocalityExecutor{
 readonly #width:number;#shutdown=false;
 constructor(width:number){if(!Number.isSafeInteger(width)||width<1)throw new RangeError('Positive executor width required');this.#width=width;}
 async invokeAll<T>(calls:readonly (()=>T)[]):Promise<SourceFuture<T>[]>{
  if(this.#shutdown)throw new Error('Source executor has shut down');
  const outcomes:(Outcome<T>|undefined)[]=Array.from({length:calls.length});let next=0;
  const work=async()=>{while(next<calls.length){const index=next++,call=calls[index];if(call===undefined)throw new Error('Missing source call');await Promise.resolve();try{outcomes[index]={ok:true,value:call()};}catch(error){outcomes[index]={ok:false,error};}}};
  await Promise.all(Array.from({length:Math.min(this.#width,calls.length)},()=>work()));
  return outcomes.map(outcome=>{if(outcome===undefined)throw new Error('Missing source future');return new SourceFuture(outcome);});
 }
 shutdownNow():void{this.#shutdown=true;}
}
