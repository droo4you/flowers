/* Portable local saves. No account credentials or playground state are exported. */
(function(root){'use strict';
const keys={collection:'pings-cabinet-v1',realOwned:'pings-real-collection-v1',wishlist:'pings-partner-wishlist-v1',theme:'pings:theme'};
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
function validateCollection(s,ids){return !!(s&&s.version===1&&Array.isArray(s.pings)&&s.pings.length<=2000&&s.pings.every(p=>p&&ids.includes(p.species)&&integer(p.seed,0,4294967295)&&typeof p.uid==='string'&&p.uid.length>0&&p.uid.length<160&&integer(p.bowl,-1,5)&&['bloom','favorite','owned'].every(k=>p[k]===undefined||typeof p[k]==='boolean')&&(p.gardenPosition===undefined||(Array.isArray(p.gardenPosition)&&p.gardenPosition.length===2&&p.gardenPosition.every(Number.isFinite)&&((p.gardenPosition[0]-200)/170)**2+((p.gardenPosition[1]-170)/79)**2<=1)))&&new Set(s.pings.map(p=>p.uid)).size===s.pings.length&&Array.isArray(s.bowls)&&s.bowls.length===6&&s.bowls.every((b,i)=>b&&b.id===i&&['round','glass','wide'].includes(b.type)&&['cream','rose','green'].includes(b.color)&&integer(b.shelf,0,2)&&integer(b.rock,0,4294967295))&&['chalk','oak','sage'].includes(s.finish)&&['day','warm','violet'].includes(s.lighting)&&typeof s.day==='string'&&s.day.length<=32&&integer(s.draws,0,5)&&integer(s.gardens,0,1));}
function validLink(value){if(value===undefined||value==='')return true;if(typeof value!=='string'||value.length>2048)return false;try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)&&!!u.hostname&&!u.username&&!u.password;}catch{return false;}}
function parse(raw,ids){
 const data=typeof raw==='string'?JSON.parse(raw):raw;
 if(!data||typeof data!=='object')throw Error('Not a Pings backup.');
 const modern=data.format==='pings-backup';
 if(modern&&data.version!==2)throw Error('This backup version is not supported.');
 const collection=modern?data.collection:data;
 if(!validateCollection(collection,ids))throw Error('The collection contains invalid or unsupported plants or bowls.');
 const realOwned=modern?data.realOwned:(data.realOwned??[...new Set(collection.pings.filter(p=>p.owned).map(p=>p.species))]);
 if(!Array.isArray(realOwned)||!realOwned.every(id=>ids.includes(id)))throw Error('Invalid real-life collection.');
 const wishlist=modern?data.wishlist:undefined;
 if(modern&&(!Array.isArray(wishlist)||wishlist.length>2000||!wishlist.every(w=>w&&typeof w.name==='string'&&w.name.trim().length>0&&w.name.length<=160&&typeof w.note==='string'&&w.note.length<=1000&&validLink(w.url)&&['Dream plant','Would love','Curious about'].includes(w.priority))))throw Error('Invalid wishlist.');
 if(modern&&data.theme!==null&&!['light','dark'].includes(data.theme))throw Error('Invalid theme setting.');
 return{collection,realOwned:[...new Set(realOwned)],wishlist,theme:modern?data.theme:undefined,legacy:!modern};
}
function create(collection,realOwned,storage){const data={format:'pings-backup',version:2,exportedAt:new Date().toISOString(),collection,realOwned,wishlist:JSON.parse(storage.getItem(keys.wishlist)||'[]'),theme:storage.getItem(keys.theme)||null};return data;}
function restore(data,storage){const writes=[[keys.collection,JSON.stringify(data.collection)],[keys.realOwned,JSON.stringify(data.realOwned)]];if(data.wishlist!==undefined)writes.push([keys.wishlist,JSON.stringify(data.wishlist)]);if(data.theme!==undefined)writes.push([keys.theme,data.theme]);const before=writes.map(([k])=>[k,storage.getItem(k)]);try{for(const [k,v]of writes){if(v===null)storage.removeItem(k);else storage.setItem(k,v);}}catch(error){for(const [k,v]of before){try{if(v===null)storage.removeItem(k);else storage.setItem(k,v);}catch{}}throw error;}}
const api={keys,validateCollection,parse,create,restore};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PingBackup=api;
})(typeof window!=='undefined'?window:globalThis);
