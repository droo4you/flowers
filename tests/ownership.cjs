const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const data=new Map([['pings-cabinet-v1',JSON.stringify({pings:[{species:'cyclosecta',owned:true},{species:'cyclosecta',owned:true}]})]]);
const ctx={window:{PING_CATALOG:[{id:'cyclosecta'},{id:'laueana'}]},localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('js/ownership.js','utf8'),ctx);const o=ctx.window.PingOwnership;
assert.equal(o.list().join(','),'cyclosecta'); // one-time migration, deduplicated
const digital=data.get('pings-cabinet-v1');o.set('laueana',true);
assert(o.has('laueana'));assert.equal(data.get('pings-cabinet-v1'),digital); // physical ownership doesn't award a discovery
 o.set('cyclosecta',false);assert(!o.has('cyclosecta'));assert.equal(o.list().join(','),'laueana'); // legacy flag doesn't resurrect ownership
 o.replace(['cyclosecta']);assert.equal(o.list().join(','),'cyclosecta');
 assert.throws(()=>o.replace(['unknown']));assert.equal(o.list().join(','),'cyclosecta');
 console.log('Ownership migration, independent state, removal persistence and backup validation passed.');
