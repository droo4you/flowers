/* Version 1 game balance. These tiers do not describe conservation, price, or biology. */
(function(root){'use strict';const bands=[{name:'Familiar',weight:7.5,ids:['esseriana','gigantea','moranensis','agnata','ehlersiae','gracilis','rotundiflora','primuliflora']},{name:'Unusual',weight:4,ids:['cyclosecta','emarginata','aphrodite','johanna','debbertiana','moctezumae','rectifolia','heterophylla']},{name:'Rare encounter',weight:2,ids:['gypsicola','laueana','mim','medusina']}];
const entries=bands.flatMap(b=>b.ids.map(id=>({id,tier:b.name,weight:b.weight}))).filter(e=>!root.PING_CATALOG||root.PING_CATALOG.some(p=>p.id===e.id&&p.referenceReady!==false));
function day(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);}
function progress(pings){const seen=new Set();let repeats=0;for(const p of pings){if(seen.has(p.species))repeats++;else{seen.add(p.species);repeats=0;}}return{seen,repeats,guaranteed:entries.some(e=>!seen.has(e.id))&&repeats>=4};}
function pool(pings){const p=progress(pings);return p.guaranteed?entries.filter(e=>!p.seen.has(e.id)):entries;}
function odds(pings){const eligible=pool(pings),sum=eligible.reduce((n,e)=>n+e.weight,0);return entries.map(e=>({...e,chance:eligible.includes(e)?e.weight/sum:0}));}
function draw(pings,r=Math.random()){const eligible=pool(pings),sum=eligible.reduce((n,e)=>n+e.weight,0);let target=Math.max(0,Math.min(1-Number.EPSILON,r))*sum;for(const e of eligible){target-=e.weight;if(target<0)return e.id;}return eligible.at(-1).id;}
function discover(catalog,pings,r=Math.random()){const id=draw(pings,r);return catalog.find(c=>c.id===id);}
function slots(pings){const u=progress(pings).seen.size,n=pings.length;return u>=20||n>=60?6:u>=10||n>=25?4:u>=5||n>=10?2:1;}
const api={version:1,entries,day,progress,odds,draw,discover,slots};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PingRules=api;
})(typeof window!=='undefined'?window:globalThis);
