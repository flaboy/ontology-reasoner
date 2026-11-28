import test from 'node:test';
import assert from 'node:assert/strict';
import {cpSync,mkdtempSync,mkdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

test('the published CLI entry executes from a physical node_modules installation without TypeScript stripping there',()=>{
 const root=fileURLToPath(new URL('../../',import.meta.url)),metadata:unknown=JSON.parse(readFileSync(join(root,'package.json'),'utf8'));
 assert(metadata!==null&&typeof metadata==='object'&&'bin'in metadata);const bin=metadata.bin;
 assert(bin!==null&&typeof bin==='object'&&'dl-js-reasoner'in bin);const entry=bin['dl-js-reasoner'];assert(typeof entry==='string');
 const temporary=mkdtempSync(join(tmpdir(),'reasoner-installed-cli-'));
 try{
  const installed=join(temporary,'node_modules/@flaboy/ontology-reasoner');mkdirSync(installed,{recursive:true});
  cpSync(join(root,'package.json'),join(installed,'package.json'));cpSync(join(root,'lib'),join(installed,'lib'),{recursive:true});cpSync(join(root,'bin'),join(installed,'bin'),{recursive:true});
  const result=spawnSync(process.execPath,[join(installed,entry),'--help'],{cwd:temporary,encoding:'utf8',timeout:10000});
  assert.equal(result.error,undefined);assert.equal(result.status,0,result.stderr);assert.match(result.stdout,/Usage:|USAGE:|usage:/);assert.doesNotMatch(result.stderr,/ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING/);
 }finally{rmSync(temporary,{recursive:true,force:true});}
});
