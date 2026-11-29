const assert=require('node:assert/strict');const R=require('../js/collection-rules.js');
const p=id=>({species:id});assert.equal(R.entries.length,20);assert.equal(new Set(R.entries.map(e=>e.id)).size,20);assert.equal(R.entries.reduce((n,e)=>n+e.weight,0),100);
const repeats=Array(5).fill(p('esseriana'));assert.equal(R.progress(repeats).repeats,4);assert(R.progress(repeats).guaranteed);for(let i=0;i<1000;i++)assert.notEqual(R.draw(repeats,i/1000),'esseriana');assert.equal(R.odds(repeats).find(e=>e.id==='esseriana').chance,0);assert(Math.abs(R.odds(repeats).reduce((n,e)=>n+e.chance,0)-1)<1e-12);assert.equal(R.progress([...repeats,p('mim')]).repeats,0);
const all=R.entries.map(e=>p(e.id));assert(!R.progress([...all,...repeats]).guaranteed);assert.equal(R.slots(Array(9).fill(p('esseriana'))),1);assert.equal(R.slots(Array(10).fill(p('esseriana'))),2);assert.equal(R.slots(Array(25).fill(p('esseriana'))),4);assert.equal(R.slots(Array(60).fill(p('esseriana'))),6);assert.equal(R.slots(all),6);
assert.equal(R.day(new Date('2026-11-02T07:59:59Z')),'2026-11-01');assert.equal(R.day(new Date('2026-11-02T08:00:00Z')),'2026-11-02');assert.equal(R.day(new Date('2026-07-02T06:59:59Z')),'2026-07-01');assert.equal(R.day(new Date('2026-07-02T07:00:00Z')),'2026-07-02');
const counts={};for(let i=0;i<10000;i++){const id=R.draw([], (i+.5)/10000);counts[id]=(counts[id]||0)+1;}for(const e of R.entries)assert.equal(counts[e.id],e.weight*100);console.log('PASS: weighted intervals, guarantee/reset, full catalog, duplicate unlocks, Pacific summer/winter reset');

// Resolve one encounter against the catalog without re-rolling for each candidate.
const rulesForDiscovery=require('../js/collection-rules.js');
const catalogForDiscovery=rulesForDiscovery.entries.map(e=>({id:e.id}));
for(let i=0;i<10000;i++){
 const found=rulesForDiscovery.discover(catalogForDiscovery,[],i/10000);
 if(!found||found.id!==rulesForDiscovery.draw([],i/10000))throw Error('Discovery did not resolve its single draw');
}
console.log('PASS: all 10,000 catalog discoveries resolve exactly one draw');
