/* Botanical traits follow the catalog sources; geometry, scale and variation are artistic estimates. */
(()=>{'use strict';const NS='http://www.w3.org/2000/svg';let serial=0;
const profiles={
cyclosecta:{width:19,length:30,upper:.85,overlap:1.1,spur:44,throat:'#ece5ef',note:'Rounded, overlapping violet lobes; long spur.'},
esseriana:{width:14,length:27,upper:.82,spur:32,throat:'#f6eee5',patch:'#e5d08b',note:'Violet corolla with a pale throat and yellow marking.'},
gypsicola:{width:9,length:34,upper:.94,spread:58,spur:62,throat:'#f4edf4',note:'Long, narrow, separated lobes and an extended slender spur.'},
gigantea:{width:20,length:30,upper:.85,spur:24,throat:'#f0e9f2',note:'Broad pale lilac or white lobes.'},
emarginata:{width:15,length:27,upper:.68,notch:5,veins:1,spur:25,throat:'#f1ece7',note:'Pale lobes, irregular notched tips and branching purple veins.'},
laueana:{width:19,length:32,upper:.7,flat:.8,center:1.25,spur:70,throat:'#f1cbd1',note:'Red to cerise, broad lower lip, pale center and long spur.'},
moranensis:{width:20,length:32,upper:.82,spur:50,throat:'#eee3ed',note:'Broad lobes; color varies at species level, not within a named clone.'},
aphrodite:{width:15,length:34,upper:.78,spur:50,patch:'#e6d68c',throat:'#ece2ef',note:'Violet flowers become larger and pinker as they age; yellow throat.'},
johanna:{width:18,length:31,upper:.83,veins:.55,spur:35,hairs:true,throat:'#f3ebef',note:'Light purple with darker throat veining and pale hairs.'},
mim:{width:18,length:30,upper:.82,spur:34,throat:'#b493c0',note:'Deep grape-purple from the breeder description; silhouette remains provisional.'},
agnata:{width:17,length:24,upper:.9,spur:12,throat:'#f2eee9',edge:true,note:'Pale flower with blue-violet coloration and a short spur.'},
debbertiana:{width:16,length:27,upper:.85,veins:.7,spur:30,throat:'#daceac',note:'Mauve with purple veins and a buff-colored center.'},
ehlersiae:{width:17,length:28,upper:.83,spur:34,throat:'#f5e9ed',note:'Pink or documented white forms; gently rounded lobes.'},
moctezumae:{width:21,length:32,upper:.8,spur:58,throat:'#f1e2ed',note:'Broad pink-violet lobes and a long tubular spur.'},
rectifolia:{width:17,length:29,upper:.8,veins:.7,spots:true,spur:53,throat:'#e4edcf',note:'Mauve, purple veins and spots, with a greenish-white center.'},
medusina:{width:9,length:30,upper:.92,spread:58,spur:14,throat:'#eee9e7',edge:true,note:'Narrow white lobes with a faint lilac edge; short spur.'},
heterophylla:{width:17,length:27,upper:.78,overlap:1.12,spur:25,patch:'#cfda99',throat:'#f0ede8',note:'Whitish to lilac; overlapping lower lobes and yellow-green throat.'},
gracilis:{width:12,length:24,upper:.78,center:1.35,veins:.55,spur:18,patch:'#d2da92',throat:'#eee9ed',note:'White with purple throat markings and an elongated middle lower lobe.'},
rotundiflora:{width:15,length:25,upper:.85,spur:23,throat:'#f2ecef',note:'Pale purple to white; general silhouette remains provisional.'},
primuliflora:{width:19,length:28,upper:.87,spur:19,patch:'#e1cf70',hairs:true,throat:'#f0e7ec',note:'Pale purple surrounding a conspicuous hairy yellow palate.'}
};
const palettes={cyclosecta:['#9c73be','#b496ca'],esseriana:['#ae82c2'],gypsicola:['#9566b5'],gigantea:['#c8b4da','#f0e9e9'],emarginata:['#e3d9eb'],laueana:['#ce5366','#b94366'],moranensis:['#d595b7','#b37cbd','#f2e8ec'],aphrodite:['#9b61b2'],johanna:['#b38bcd'],mim:['#784488'],agnata:['#a5a9d9','#c0b5d9'],debbertiana:['#ba8db9'],ehlersiae:['#e1a4be','#f1e8e9'],moctezumae:['#cf8bb7','#ac7bbf'],rectifolia:['#bb94c4'],medusina:['#eee9ed'],heterophylla:['#d6c2e2','#ede8ec'],gracilis:['#f0ebeb'],rotundiflora:['#d8c9e3','#eee9ec'],primuliflora:['#c6a8d7']};
function el(tag,a,p){const e=document.createElementNS(NS,tag);for(const [k,v]of Object.entries(a))e.setAttribute(k,v);p.append(e);return e;}
function random(seed){let s=seed>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function render(svg,species,seed,{x=240,y=-22,scale=1,stem=true,animate=false,mature=false}={}){const p=profiles[species];if(!p)return;const rnd=random(seed),id='flower-'+(++serial),colors=palettes[species],base=colors[(seed>>>0)%colors.length],color=species==='aphrodite'&&mature?'#c18caf':base,defs=el('defs',{},svg),gradient=el('radialGradient',{id,cx:'.5',cy:'.15',r:'.95'},defs);[[0,p.throat],[.35,p.edge?'#ece9e5':color],[1,color]].forEach(([offset,c])=>el('stop',{offset,'stop-color':c},gradient));const g=el('g',{class:animate?'flower-animation':''},svg);
if(stem){const bend=(rnd()-.5)*45,stemPath=`M200 208 C${200+bend} 135 ${x+32} ${y+70} ${x} ${y+5}`;el('path',{d:stemPath,fill:'none',stroke:'#657c59','stroke-width':2.5,'stroke-linecap':'round',pathLength:1,class:'flower-stalk'},g);el('path',{d:stemPath,fill:'none',stroke:'#c1cc9c','stroke-width':.6,opacity:.7,pathLength:1,class:'flower-stalk'},g);}
const head=el('g',{transform:`translate(${x} ${y}) rotate(${(rnd()-.5)*12}) scale(${scale*(species==='aphrodite'&&mature?1.1:1)})`,class:'flower-head'},g);
// Oblique face view: nectar spur projects behind the corolla, never from its center.
el('path',{d:`M4 3 Q${p.spur*.55} 14 ${p.spur} -8 Q${p.spur*.52} 7 6 -4Z`,fill:color,stroke:'#79647d','stroke-width':.6,opacity:.88},head);
for(const a of [-35,10,45])el('path',{d:'M0 4Q-9 0-7-12Q1-6 3 3Z',transform:`rotate(${a})`,fill:'#78856b',stroke:'#5b7054','stroke-width':.5},head);
const angles=[-145,145,-(p.spread||52),p.spread||52,0];angles.forEach((angle,i)=>{const upper=i<2,length=p.length*(upper?p.upper:1)*(i===4?(p.center||1):1)*(.96+rnd()*.08),w=p.width*(upper?.83:1)*(p.overlap||1)*(.96+rnd()*.08),notch=p.notch?(i%2?p.notch:p.notch*.6):0;const lobe=el('g',{transform:`rotate(${angle})`},head);const d=`M-3 1 C${-w*.45} ${length*.26} ${-w*1.08} ${length*.65} ${-w*.78} ${length*.88} Q${-w*.52} ${length*(p.flat?.96:1.12)} 0 ${length-notch} Q${w*.53} ${length*(p.flat?.96:1.12)} ${w*.8} ${length*.88} C${w*1.07} ${length*.63} ${w*.42} ${length*.24} 3 1Z`;el('path',{d,fill:`url(#${id})`,stroke:color,'stroke-width':.8},lobe);el('path',{d:`M-2 5 Q${-w*.45} ${length*.5} ${-w*.44} ${length*.88}`,fill:'none',stroke:'#fff8ee','stroke-width':1,opacity:.32},lobe);
if(p.veins){for(const side of [-1,0,1]){const end=side*w*.5;el('path',{d:`M${side} 4 Q${side*w*.18} ${length*.35} ${end} ${length*.83}`,fill:'none',stroke:'#74467e','stroke-width':.6,opacity:p.veins},lobe);for(const f of [.4,.6])el('path',{d:`M${end*f} ${length*f} Q${end+side*2} ${length*(f+.05)} ${end+side*5} ${length*(f+.17)}`,fill:'none',stroke:'#74467e','stroke-width':.4,opacity:p.veins*.75},lobe);}}
if(p.spots)for(let k=0;k<6;k++)el('ellipse',{cx:(rnd()-.5)*w*.7,cy:6+rnd()*length*.45,rx:.55,ry:1,fill:'#784787',opacity:.65},lobe);
});
el('ellipse',{cx:0,cy:2,rx:6.5,ry:5,fill:'#5c4266',opacity:.8},head);el('path',{d:'M-7 5Q0-1 7 5Q5 14 0 16Q-5 13-7 5Z',fill:p.patch||p.throat,opacity:.95},head);if(p.hairs)for(let i=0;i<23;i++){const xx=(rnd()-.5)*10,yy=4+rnd()*9;el('path',{d:`M${xx} ${yy}l${(rnd()-.5)*2} -2`,stroke:'#fff8d9','stroke-width':.55},head);}return g;}
window.PingBlooms={render,profiles};})();
