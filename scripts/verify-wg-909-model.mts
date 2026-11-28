import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {verifyWG909SingletonModel} from '../test/fixtures/wg-909-model.mts';
import {sourceWGRegistry,selectWGDocument,expandWGProviders} from '../test/hermit-source/support/wg-registry.ts';
import {executeIsolatedProjectWG} from './wg-project.mts';
import type {IsolatedWGProjectOutcome} from './wg-project.mts';
import {createHash} from 'node:crypto';
import {readdirSync,readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const output=process.argv[2];assert(output&&process.argv.length===3,'An output report path is required');
const proof=verifyWG909SingletonModel(),descriptor=sourceWGRegistry().find(row=>row.identifier==='WebOnt-description-logic-909');assert(descriptor);
const premise=selectWGDocument(descriptor,'Premise');assert(premise&&createHash('sha256').update(premise.source).digest('hex')===proof.sourceSha256);
const rows=expandWGProviders('consistency',new Set([descriptor.identifier])).filter(row=>row.identifier===descriptor.identifier);assert.equal(rows.length,3);
const root=fileURLToPath(new URL('../',import.meta.url)),hash=createHash('sha256');
for(const path of readdirSync(root+'src',{recursive:true,encoding:'utf8'}).map(path=>path.replaceAll('\\','/')).filter(path=>path.endsWith('.mts')).sort()){hash.update('src/'+path+'\0');hash.update(readFileSync(root+'src/'+path));hash.update('\0');}
const verifierInputs=['scripts/verify-wg-909-model.mts','test/fixtures/singleton-object-model.mts','test/fixtures/wg-909-model.mts','test/native/wg-909-model.test.mts'].map(path=>({path,sha256:createHash('sha256').update(readFileSync(root+path)).digest('hex')}));
const results:{provider:string;originalExpected:false;reviewedExpected:true;outcome:IsolatedWGProjectOutcome}[]=[];
const report={scope:'Independent model proof and corrected project assertions; raw source InconsistencyTest/assumptions and raw failure reports unchanged',runtime:'bun'in process.versions?'bun':'node',implementationSha256:hash.digest('hex'),sourceReview:'wg-909-model-contracts-review.md',verifierInputs,complete:false,proof,results};
mkdirSync(dirname(resolve(output)),{recursive:true});const save=()=>writeFileSync(output,JSON.stringify(report,null,2)+'\n');save();
for(const row of rows){
 assert.equal(row.testType,'InconsistencyTest');assert.equal(row.positive,false);
 const outcome=await executeIsolatedProjectWG({mode:'consistency',positive:true,premise,conclusion:null,useDisjunctionLearning:row.useDisjunctionLearning});
 results.push({provider:row.provider,originalExpected:false,reviewedExpected:true,outcome});report.complete=results.length===rows.length;save();
}
if(results.some(row=>row.outcome.status!=='pass'))process.exitCode=1;
