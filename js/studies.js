/* Photo-derived visual recipes; numerical ranges are artistic, not botanical measurements. */
(() => {
'use strict';
const recipes=[
 {id:'mim',name:'Mad Madam Mim',status:'Named hybrid · label supplied',description:'Broad violet spoons flare down around a pale growing center. Curled rims and gaps between leaves give the rosette its open, sculptural shape.',count:11,width:.53,tip:.23,curl:.17,wave:0,colors:['#c4d19a','#b997b5','#73516f'],rim:'#d3b7d1',point:false},
 {id:'pink',name:'Pink ruffled study',status:'Identity unconfirmed · photo study',description:'Wide salmon leaves lift into uneven folds. A narrow golden lip catches the light above the peach-pink surface.',count:12,width:.62,tip:.38,curl:.23,wave:.15,colors:['#d9c48b','#ec9b9c','#bd6977'],rim:'#f4cc9e',point:false},
 {id:'star',name:'Chartreuse star study',status:'Identity unconfirmed · photo study',description:'Pointed leaves spread into a star, with raised boat-like edges and tightly folded new growth at the center.',count:10,width:.44,tip:.06,curl:.27,wave:.05,colors:['#eff0a0','#cfdc68','#8fa944'],rim:'#f8eab0',point:true}
];
let seed=41;
const ns='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));parent.append(n);return n;}
function rng(s){return ()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}
let renderSerial=0;
// Smooth a sampled blade into a closed cubic outline. Parameters describe a
// growing rosette, not a botanical reconstruction or a population distribution.
function contour(points){
 let d=`M${points[0][0]} ${points[0][1]}`;
 for(let i=0;i<points.length;i++){
  const a=points[(i-1+points.length)%points.length],b=points[i],c=points[(i+1)%points.length],e=points[(i+2)%points.length];
  d+=` C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`;
 }return d+'Z';
}
function render(svg,p,s){
 svg.replaceChildren();const random=rng(s),defs=el('defs',{},svg),prefix='ping'+(++renderSerial)+'-';
 const shadow=el('radialGradient',{id:prefix+'shadow'},defs);
 el('stop',{offset:0,'stop-color':'#39432f','stop-opacity':'.22'},shadow);el('stop',{offset:1,'stop-color':'#39432f','stop-opacity':0},shadow);
 const scale=p.displayScale||1;
 el('ellipse',{cx:200,cy:230,rx:155*scale,ry:112*scale,fill:`url(#${prefix}shadow)`},svg);
 const plant=el('g',{transform:`translate(200 208) scale(1 ${p.perspective??.88})`},svg);
 const count=p.count+(p.countJitter?Math.floor(random()*(p.countJitter*2+1))-p.countJitter:0);
 const phase=random()*360,narrow=['linear','strap'].includes(p.shape);
 for(let i=0;i<count;i++){
  const age=i/(count-1),mature=p.matureFraction??.56;
  // Most outer blades are mature; only the inner cohort tapers into new growth.
  const growth=age<mature?1-age*.16: .91-.77*Math.pow((age-mature)/(1-mature),.82);
  const len=143*scale*growth*(1-(p.lengthJitter??.14)/2+random()*(p.lengthJitter??.14)),w=len*p.width*(1-(p.widthJitter??.12)/2+random()*(p.widthJitter??.12));
  const angle=phase+i*(p.divergence??137.508)+(random()-.5)*(p.angleJitter??10);
  const bend=len*(p.bend??(narrow?.13:.035))*(.45+random()*.7)*(random()<.5?-1:1);
  const g=el('g',{transform:`rotate(${angle})`},plant),id=prefix+i;
  const radial=el('radialGradient',{id,cx:'.48',cy:'.54',r:'.52'},defs);
  const body=age>.8?p.colors[0]:p.colors[1];
  el('stop',{offset:0,'stop-color':p.colors[0]},radial);
  el('stop',{offset:p.edgeStart??.72,'stop-color':body},radial);
  el('stop',{offset:1,'stop-color':age>.85?body:p.colors[2]},radial);
  const left=[],right=[],inner=[],innerLeft=[];
  // Independent blade halves and tip curvature break the repeated petal silhouette.
  // Enabled per recipe so unrelated studies retain their existing geometry.
  const skew=p.asymmetry?(random()-.5)*p.asymmetry:0;
  const tipBend=p.tipBend?(random()-.5)*len*p.tipBend:0;
  const foldPhase=p.foldVariation?random()*Math.PI*2:0;
  // A shallow projected surface: mature blades lie flatter, new blades lift.
  const cup=(p.cup??.13)*(.88+random()*.24),lift=(p.centerLift??.19)*Math.pow(age,3);
  const theta=angle*Math.PI/180;
  const project=(x,y,z)=>[x-Math.sin(theta)*z,y-Math.cos(theta)*z];
  const power=p.widthPosition??(narrow?.9:1.45),tipPower=p.tipPower??(p.point?.95:.52),curl=p.curl??.1;
  const samples=p.tipStyle==='rounded-strap'?48:24;
  for(let j=0;j<=samples;j++){
   const u=j/samples;
   // Keep a ribbon's width through its distal blade, then close with a short
   // elliptical cap instead of tapering the entire leaf to a needle.
   const capStart=.91;
   const cap=u>capStart?Math.sqrt(Math.max(0,1-Math.pow((u-capStart)/(1-capStart),2))):1;
   const half=p.tipStyle==='rounded-strap'
    ? w*Math.pow(Math.sin(Math.PI*u/2),.72)*cap
    : w*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(u,power))),tipPower);
   const wave=1+(p.wave||0)*Math.sin(u*Math.PI*5)*(u>.25?1:0);
   const x=bend*Math.sin(u*Math.PI*.65)+tipBend*u*u*u,y=-len*u;
   const arch=Math.sin(Math.PI*u),raised=len*lift*Math.pow(u,1.4);
   const edgeRise=half*cup*arch*(1+(.2+(p.foldVariation??0))*Math.sin(u*9+i+foldPhase));
   const leftHalf=half*wave*(1+skew*arch),rightHalf=half*wave*(1-skew*arch);
   left.push(project(x-leftHalf,y,raised+edgeRise*.85));
   right.push(project(x+rightHalf,y,raised+edgeRise));
   inner.push(project(x+rightHalf*(1-curl-cup*.22),y,raised+edgeRise*.25));
   innerLeft.push(project(x-leftHalf*(1-curl*.7-cup*.16),y,raised+edgeRise*.2));
  }
  const d=contour([...right,...left.reverse()]);
  const clip=el('clipPath',{id:id+'clip'},defs);el('path',{d},clip);
  const delay=i*.085,paint=el('g',{class:'paint',style:`animation-delay:${delay+.85}s`},g);
  el('path',{d,fill:'#253225',opacity:'.18',transform:`translate(${1+lift*7} ${3+lift*12})`},paint);
  el('path',{d,fill:`url(#${id})`},paint);
  const light=el('linearGradient',{id:id+'light',x1:0,y1:0,x2:1,y2:0},defs);
  el('stop',{offset:0,'stop-color':'#fffce8','stop-opacity':'.16'},light);
  el('stop',{offset:.45,'stop-color':'#fffce8','stop-opacity':0},light);
  el('stop',{offset:1,'stop-color':'#243525','stop-opacity':'.15'},light);
  el('path',{d,fill:`url(#${id}light)`},paint);
  // Broad, soft trough shading models the concave blade, not a drawn vein.
  const trough=el('linearGradient',{id:id+'trough',x1:0,y1:0,x2:1,y2:0},defs);
  [[0,'#fffbe0',.22],[.2,'#fffbe0',0],[.48,'#263c29',cup*.85],[.76,'#263c29',0],[1,'#fffbe0',.28]].forEach(([offset,color,opacity])=>el('stop',{offset,'stop-color':color,'stop-opacity':opacity},trough));
  el('path',{d,fill:`url(#${id}trough)`},paint);
  el('path',{d:contour([...left.slice().reverse(),...innerLeft.reverse()]),fill:p.rim,opacity:'.3','clip-path':`url(#${id}clip)`},paint);
  el('path',{d:contour([...right,...inner.reverse()]),fill:p.rim,opacity:'.58','clip-path':`url(#${id}clip)`},paint);
  el('path',{d,fill:'none',stroke:p.rim,'stroke-width':narrow?.45:.75,opacity:'.8'},paint);
  const dew=el('g',{'clip-path':`url(#${id}clip)`},paint);
  for(let j=0;j<(p.dots??150);j++)el('circle',{cx:(random()*2-1)*w+bend*.5,cy:-random()*len,r:.22+random()*.35,fill:'#fffde9',opacity:.12+random()*.3},dew);
  el('path',{d,fill:'none',stroke:p.colors[2],'stroke-width':.55,pathLength:1,class:'outline',style:`animation-delay:${delay}s`},g);
 }
}
function prepareGrowth(svg){
 let last=0;svg.querySelectorAll('.paint,.outline').forEach(node=>{const delay=parseFloat(node.style.animationDelay||'0')*1.25;node.style.animationDelay=delay+'s';if(node.classList.contains('paint'))last=Math.max(last,delay);});
 svg.style.setProperty('--rosette-ready',(last+2.2)+'s');svg.classList.add('growing');
}
window.PingRenderer={render,prepareGrowth};
const container=document.getElementById('studies');
if(!container)return;
recipes.forEach((p,i)=>{const card=document.createElement('article');const small=document.createElement('small');small.textContent=p.status;card.append(small);const svg=el('svg',{viewBox:'0 0 400 400',role:'img','aria-label':p.name+' generated leaf study'},card);const h=document.createElement('h2');h.textContent=p.name;card.append(h);const text=document.createElement('p');text.textContent=p.description;card.append(text);const replay=document.createElement('button');replay.textContent='Watch grow';replay.addEventListener('click',()=>render(svg,p,seed+i));card.append(replay);container.append(card);p.svg=svg;render(svg,p,seed+i);});
function drawAll(){recipes.forEach((p,i)=>render(p.svg,p,seed+i));}
document.getElementById('replay').addEventListener('click',drawAll);
document.getElementById('vary').addEventListener('click',()=>{seed+=19;drawAll();});
})();
