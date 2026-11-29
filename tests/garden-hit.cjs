const assert=require('node:assert/strict');
const {positions,center,openSpot,hit}=require('../js/garden-hit.js');
const plants=[{seed:109,bloom:true},{seed:42,bloom:false},{seed:57,bloom:false}];
positions.slice(0,3).forEach(([x,y],i)=>assert.deepEqual(hit(x,y-13.3,plants),{kind:'ping',index:i}));
assert.deepEqual(hit(106+(225+109%35-200)*.225,171-65.2,plants),{kind:'ping',index:0});
// Soil inside the old first plant's large invisible SVG viewport must still plant.
assert.deepEqual(hit(70,150,plants),{kind:'soil'});
assert.deepEqual(hit(200,235,plants),{kind:'soil'});
assert.deepEqual(hit(200,275,plants),{kind:'outside'});
assert.deepEqual(hit(5,80,plants),{kind:'outside'});
const full=positions.map(()=>({seed:1,bloom:false}));
positions.forEach(([x,y],i)=>assert.deepEqual(hit(x,y-13.3,full),{kind:'ping',index:i}));
console.log('PASS: leaf centers, blossom target, formerly blocked soil, outside bowl, all 12 pings');

// Saved tap coordinates must drive both rendering and picking, including after reload.
const placed=JSON.parse(JSON.stringify([{seed:5,bloom:false,gardenPosition:[250,180]}]));
assert.deepEqual(center(placed[0],0),[250,180]);
assert.deepEqual(hit(250,180,placed),{kind:'ping',index:0});
assert.deepEqual(hit(106,157,placed),{kind:'soil'});
assert.deepEqual(center({gardenPosition:[999,999]},0),center({},0));
const next=openSpot(placed);
assert.equal(hit(...next,placed).kind,'soil');
console.log('PASS: saved tap location, legacy fallback, old slot released, open placement');
