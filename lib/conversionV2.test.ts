import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {runV2Schema,catalogV2Schema} from './conversion/v2.ts';
import {requireV2Review} from './conversion/dataV2.ts';
test('v2 schema round trip retains every reproduction field, including nested provenance',()=>{
 const original=JSON.parse(readFileSync('public/reader/conversion-v2/reference.json','utf8'));
 const parsed=runV2Schema.parse(original);assert.deepEqual(parsed,original);
 const result=spawnSync('python3',['scripts/run_conversion_v2.py','--stdin'],{input:JSON.stringify(parsed.inputs),encoding:'utf8',maxBuffer:8e6});
 assert.equal(result.status,0,result.stderr);assert.deepEqual(JSON.parse(result.stdout),original);
});
test('catalog and its embedded run retain exact input identity',()=>{
 const raw=JSON.parse(readFileSync('public/reader/conversion-v2/catalog.json','utf8'));
 const parsed=catalogV2Schema.parse(raw);assert.deepEqual(parsed.baseline,raw.baseline);
});
test('real v2 exact-use approval remains refused',()=>{
 assert.throws(()=>requireV2Review(),/v2 exact-use review pending/);
});
