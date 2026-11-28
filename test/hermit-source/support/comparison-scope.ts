// Comparison factories share prepared extractors and oracle caches across dynamic children.
// Registration is lazy: metadata construction must not create a reasoner.
import {after} from 'node:test';
interface Scope {close():void}
const scopes=new Map<string,Scope>();
export function comparisonScope<Value extends Scope>(key:string,factory:()=>Value,guard:(value:Scope)=>value is Value):Value{
 const existing=scopes.get(key);if(existing!==undefined){if(!guard(existing))throw new Error('Comparison scope type mismatch');return existing;}
 const value=factory();scopes.set(key,value);return value;
}
after(()=>{const errors:unknown[]=[];for(const scope of scopes.values())try{scope.close();}catch(error){errors.push(error);}scopes.clear();if(errors.length>0)throw new AggregateError(errors,'Comparison factory cleanup failed');});
