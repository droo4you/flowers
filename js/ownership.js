/* Physical ownership is species-level and independent of digital discoveries. */
(()=>{'use strict';const KEY='pings-real-collection-v1',DIGITAL='pings-cabinet-v1';
const valid=id=>window.PING_CATALOG.some(p=>p.id===id);
function digital(){try{return JSON.parse(localStorage.getItem(DIGITAL))?.pings||[];}catch{return [];}}
function list(){try{const saved=localStorage.getItem(KEY);if(saved!==null)return JSON.parse(saved).filter(valid);const legacy=[...new Set(digital().filter(p=>p.owned).map(p=>p.species))].filter(valid);localStorage.setItem(KEY,JSON.stringify(legacy));return legacy;}catch{return [];}}
function replace(ids){if(!Array.isArray(ids)||!ids.every(valid))throw Error('Invalid real-life collection');localStorage.setItem(KEY,JSON.stringify([...new Set(ids)]));}
function set(id,owned){const ids=new Set(list());if(owned&&valid(id))ids.add(id);else ids.delete(id);replace([...ids]);}
window.PingOwnership={list,set,replace,has:id=>list().includes(id),digital};})();
