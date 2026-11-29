(()=>{'use strict';
const $=id=>document.getElementById(id),C=PING_CATALOG,NS='http://www.w3.org/2000/svg',query=new URLSearchParams(location.search),demo=query.has('playground'),KEY='pings-cabinet-v1',PLAY='pings-playground-v1';
const fresh=()=>({version:1,rulesVersion:1,pings:[],bowls:Array.from({length:6},(_,id)=>({id,type:'round',color:'cream',shelf:Math.floor(id/2),rock:100+id})),finish:'chalk',lighting:'day',day:PingRules.day(),draws:0,gardens:0});
let state=fresh(),artById=new Map(),readyAt=new Map();
try{const saved=JSON.parse((demo?sessionStorage:localStorage).getItem(demo?PLAY:KEY));if(saved&&saved.version===1&&Array.isArray(saved.pings)&&Array.isArray(saved.bowls)&&saved.bowls.length===6&&saved.pings.every(p=>C.some(c=>c.id===p.species)))state=saved;else if(demo){state.bowls.forEach(b=>b.type='wide');}}catch{}
const maxBowls=demo?6:PingRules.slots(state.pings),requested=Number(query.get('bowl')||0),active=Number.isInteger(requested)&&requested>=0&&requested<maxBowls?requested:0,bowl=state.bowls[active],cap=()=>12;
function save(){renderDetails();try{(demo?sessionStorage:localStorage).setItem(demo?PLAY:KEY,JSON.stringify(state));}catch{$('garden-message').textContent='This browser could not save your garden.';}}
function resetDay(){if(state.day!==PingRules.day()){state.day=PingRules.day();state.draws=0;state.gardens=0;}}
function el(tag,attrs,parent){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));parent?.append(n);return n;}

function renderDetails(){
 if($('residents').hidden)return;
 const residents=state.pings.filter(p=>p.bowl===active);
 $('residents-count').textContent=residents.length?residents.length+' of 12 pings':'Nothing planted yet. Tap the soil to grow your first ping.';
 $('residents-list').replaceChildren();
 residents.forEach(p=>{
  const c=C.find(c=>c.id===p.species),row=document.createElement('li'),link=document.createElement('a');
  link.href='field-guide.html#'+c.id;
  const art=el('svg',{viewBox:'0 -110 400 510','aria-hidden':'true',focusable:'false'},link);
  PingRenderer.render(art,{...c.recipe,dots:25},p.seed);
  if(p.bloom)PingBlooms.render(art,p.species,p.seed,{x:225+p.seed%35,animate:false});
  const copy=document.createElement('span'),name=document.createElement('strong'),status=document.createElement('span'),more=document.createElement('span');
  name.textContent=c.name;status.textContent=p.bloom?'In bloom':'Rosette';more.textContent='Meet this ping';more.className='resident-link';
  copy.append(name,status,more);link.append(copy);row.append(link);$('residents-list').append(row);
 });
}
function label(p){const c=C.find(c=>c.id===p.species);$('plant-label').hidden=false;$('plant-name').textContent=c.name;$('plant-profile').href='field-guide.html#'+c.id;}
function flower(p,art,animate){PingBlooms.render(art,p.species,p.seed,{x:225+p.seed%35,animate});if(animate){const delay=Math.max(0,(readyAt.get(p.uid)||0)-performance.now())/1000;art.style.setProperty('--rosette-ready',delay+'s');const group=art.querySelector('.flower-animation');group.querySelectorAll('.flower-stalk').forEach(n=>n.style.animationDelay=delay+'s');group.querySelector('.flower-head').style.animationDelay=(delay+1.8)+'s';}}
function bloom(p){label(p);if(p.bloom){$('garden-message').textContent='Already blooming.';return;}window.PingAudio?.cue('bloom',matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.max(0,((readyAt.get(p.uid)||0)-performance.now())/1000)+1.8);p.bloom=true;flower(p,artById.get(p.uid),true);save();$('garden-message').textContent='Blooming…';}
function addArt(p,index,animate){const c=C.find(c=>c.id===p.species),[x,y]=PingGardenHit.center(p,index),art=el('svg',{x:x-45,y:y-71.675,width:90,height:115,viewBox:'0 -110 400 510',class:'ping',role:'button',tabindex:0,'aria-label':'Bloom '+c.name},plantLayer);PingRenderer.render(art,{...c.recipe,dots:45},p.seed);if(animate){PingRenderer.prepareGrowth(art);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){art.querySelectorAll('.paint,.outline').forEach(n=>n.style.animationDelay=(parseFloat(n.style.animationDelay||'0')+.18)+'s');art.style.setProperty('--rosette-ready',(parseFloat(art.style.getPropertyValue('--rosette-ready'))+.18)+'s');}readyAt.set(p.uid,performance.now()+parseFloat(art.style.getPropertyValue('--rosette-ready'))*1000);}if(p.bloom)flower(p,art,false);art.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();bloom(p);}};artById.set(p.uid,art);}
let svg,plantLayer,soilFeedback;
function plantingMark(p,index){
 const [x,y]=PingGardenHit.center(p,index),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const mark=el('g',{transform:`translate(${x} ${y})`,class:'planting-mark'+(reduced?' planting-mark--still':''),'aria-hidden':'true'},soilFeedback);
 el('ellipse',{cx:0,cy:0,rx:9,ry:4.5,fill:'#14251b',class:'soil-dimple'},mark);
 el('ellipse',{cx:0,cy:0,rx:11,ry:5.5,fill:'none',stroke:'#bcc79f','stroke-width':.85,class:'soil-ripple'},mark);
 if(!reduced)for(let i=0;i<7;i++){
  const angle=(i/7)*Math.PI*2+(p.seed%100)/100,reach=10+(p.seed>>>i)%7;
  el('circle',{cx:0,cy:0,r:.7+(i%3)*.25,fill:i%2?'#9aa67b':'#687854',class:'soil-grain',style:`--grain-x:${Math.cos(angle)*reach}px;--grain-y:${Math.sin(angle)*reach*.5}px;--grain-lift:${Math.sin(angle)*reach*.5-5}px;animation-delay:${i*12}ms`},mark);
 }
 setTimeout(()=>mark.remove(),reduced?600:1150);
}

function gardenTap(e){if(e.detail===0&&e.target.classList?.contains('ping'))return;const matrix=svg.getScreenCTM();if(!matrix)return;const point=svg.createSVGPoint();point.x=e.clientX;point.y=e.clientY;const local=point.matrixTransform(matrix.inverse()),residents=state.pings.filter(p=>p.bowl===active).slice(0,cap()),hit=PingGardenHit.hit(local.x,local.y,residents);if(hit.kind==='ping')bloom(residents[hit.index]);else if(hit.kind==='soil')plant([local.x,local.y]);}
function draw(){artById.clear();$('bowl-scene').replaceChildren();svg=el('svg',{viewBox:'0 35 400 270','aria-label':'Bowl '+(active+1)},$('bowl-scene'));svg.addEventListener('click',gardenTap);const defs=el('defs',{},svg),g=el('linearGradient',{id:'ceramic',x1:0,y1:0,x2:1,y2:1},defs),base={cream:'#f2f0e5',rose:'#dfc0be',green:'#b7c2a7'}[bowl.color];el('stop',{offset:0,'stop-color':base},g);el('stop',{offset:1,'stop-color':bowl.color==='cream'?'#c5cbbb':bowl.color==='rose'?'#b69f9b':'#8c9d81'},g);el('ellipse',{cx:200,cy:282,rx:150,ry:12,fill:'#536045',opacity:.08},svg);el('ellipse',{cx:200,cy:276,rx:68,ry:7,fill:'#c3cbb8'},svg);el('path',{d:bowl.type==='wide'?'M28 170C28 244 92 272 200 272C308 272 372 244 372 170Z':'M28 170C28 247 102 280 200 280C298 280 372 247 372 170Z',fill:bowl.type==='glass'?'#dce4d7aa':'url(#ceramic)',stroke:'#abb5a2','stroke-width':.6},svg);el('path',{d:'M36 187C47 232 96 258 145 264',fill:'none',stroke:'#fffdf4','stroke-width':1.3,opacity:.7},svg);const soil=el('ellipse',{cx:200,cy:170,rx:170,ry:79,fill:'#29352b',stroke:base,'stroke-width':6,class:'soil',role:'button',tabindex:0,'aria-label':'Plant a ping in the soil'},svg);soil.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();plant();}};const texture=el('g',{'pointer-events':'none'},svg);let r=bowl.rock;const rand=()=>{r=(Math.imul(r,1664525)+1013904223)>>>0;return r/4294967296;};for(let i=0;i<350;i++){const x=35+rand()*330,y=95+rand()*150;if(((x-200)/164)**2+((y-170)/74)**2<1)el('ellipse',{cx:x,cy:y,rx:1+rand()*2,ry:1,fill:rand()>.5?'#657257':'#17271e',opacity:.3+rand()*.2},texture);}const rx=145+bowl.rock%85;el('path',{d:`M${rx-25} 154Q${rx-19} 127 ${rx-3} 98Q${rx+1} 92 ${rx+8} 101Q${rx+30} 122 ${rx+38} 159Q${rx+2} 180 ${rx-25} 154Z`,fill:'#626e60',stroke:'#84907c','stroke-width':.6},texture);el('path',{d:`M${rx-3} 103L${rx-12} 153M${rx+8} 113L${rx+23} 156`,fill:'none',stroke:'#4e5d4c',opacity:.4},texture);const soilClip=el('clipPath',{id:'planting-soil-clip'},defs);el('ellipse',{cx:200,cy:170,rx:166,ry:75},soilClip);soilFeedback=el('g',{'clip-path':'url(#planting-soil-clip)','pointer-events':'none','aria-hidden':'true'},svg);plantLayer=el('g',{},svg);state.pings.filter(p=>p.bowl===active).slice(0,cap()).forEach((p,i)=>addArt(p,i,false));$('quiet-vessel').value=bowl.type;$('quiet-finish').value=bowl.color;}
function plant(location){resetDay();const resident=state.pings.filter(p=>p.bowl===active);if(resident.length>=cap()){$('garden-message').textContent='This Pingdom is full.';return;}const c=PingRules.discover(C,state.pings),seed=crypto.getRandomValues(new Uint32Array(1))[0],p={uid:Date.now().toString(36)+'-'+seed.toString(36),species:c.id,seed,bowl:active,gardenPosition:Array.isArray(location)?location:PingGardenHit.openSpot(resident),bloom:false,favorite:false,owned:state.pings.some(p=>p.species===c.id&&p.owned),encounterTier:PingRules.entries.find(e=>e.id===c.id).tier};state.pings.push(p);window.PingAudio?.cue('plant');plantingMark(p,resident.length);addArt(p,resident.length,true);save();label(p);$('garden-message').textContent='Growing…';}
const suffix=demo?'&playground':'';$('cabinet-link').href='cabinet.html?view=shelves'+suffix;$('collection-link').href='cabinet.html?view=collection'+(demo?'&playground':'');$('arrange-link').href='cabinet.html?bowl='+active+(demo?'&playground':'');if(demo){$('mode-label').textContent='A LITTLE GARDEN · PLAYGROUND';}
$('clear-bowl').onclick=()=>{state.pings.filter(p=>p.bowl===active).forEach(p=>{p.bowl=-1;delete p.gardenPosition;});readyAt.clear();draw();$('plant-label').hidden=true;save();$('garden-message').textContent='Cleared. Plants moved to My Pings.';};
$('plant').onclick=()=>plant();$('bowl-options').onclick=()=>togglePanel('options','bowl-options');
$('bowl-details').onclick=()=>{togglePanel('residents','bowl-details');renderDetails();};
function togglePanel(id,button){const open=$(id).hidden;for(const [panel,control] of [['options','bowl-options'],['residents','bowl-details']]){$(panel).hidden=true;$(control).setAttribute('aria-expanded','false');}$(id).hidden=!open;$(button).setAttribute('aria-expanded',String(open));}
for(const o of $('quiet-vessel').options)o.disabled=!demo&&((o.value==='glass'&&maxBowls<2)||(o.value==='wide'&&maxBowls<4));
$('quiet-vessel').onchange=e=>{bowl.type=e.target.value;state.pings.filter(p=>p.bowl===active).slice(cap()).forEach(p=>p.bowl=-1);draw();save();};$('quiet-finish').onchange=e=>{bowl.color=e.target.value;draw();save();};$('quiet-rocks').onclick=()=>{bowl.rock=crypto.getRandomValues(new Uint32Array(1))[0];draw();save();};resetDay();draw();save();
})();
