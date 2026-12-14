import test from 'node:test';
import assert from 'node:assert/strict';
import {collect,normalize} from './cpri-import-clinicaltrials.mjs';
function study(id='NCT12345678',date='2024-01-01'){
return {protocolSection:{identificationModule:{nctId:id,briefTitle:'Synthetic test'},statusModule:{studyFirstPostDateStruct:{date}},designModule:{studyType:'INTERVENTIONAL'},eligibilityModule:{eligibilityCriteria:'Synthetic criteria'}}};
}
function fake(pages, versions=['same','same']){
let p=0,v=0;
return async url=>({ok:true,json:async()=>url.endsWith('/version')?{dataTimestamp:versions[v++]}:pages[p++]});
}
test('pagination, counts and deterministic snapshots',async()=>{
const x=await collect(fake([{totalCount:2,studies:[study()],nextPageToken:'next'},{studies:[study('NCT12345679')]}]));
assert.equal(x.pages,2);assert.equal(x.rows.length,2);assert.equal(x.rows[0].hash,normalize(study()).hash);
});
test('reject incomplete retrieval',async()=>assert.rejects(collect(fake([{totalCount:2,studies:[study()]}])),/count mismatch/));
test('reject duplicate NCT',async()=>assert.rejects(collect(fake([{totalCount:2,studies:[study()],nextPageToken:'next'},{studies:[study()]}])),/Duplicate NCT/));
test('reject changed registry',async()=>assert.rejects(collect(fake([{totalCount:1,studies:[study()]}],['a','b'])),/changed during/));
test('reject out of range',()=>assert.throws(()=>normalize(study('NCT12345678','2019-01-01')),/outside/));
test('reject repeated page token',async()=>assert.rejects(collect(fake([{totalCount:3,studies:[study()],nextPageToken:'next'},{studies:[study('NCT12345679')],nextPageToken:'next'}])),/Repeated page token/));
