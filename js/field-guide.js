(() => {
'use strict';
const returnLink=document.getElementById('return-to-pingdom');try{const from=new URL(document.referrer);if(from.origin===location.origin&&['/','/index.html','/cabinet.html'].includes(from.pathname)){returnLink.href=from.pathname+from.search;returnLink.textContent=from.pathname.endsWith('cabinet.html')?'← Back to your collection':'← Back to your pingdom';}}catch{}returnLink.hidden=!location.hash;
const catalog=window.PING_CATALOG,$=id=>document.getElementById(id);let selected=0,seed=71;
function text(tag,value,parent){const n=document.createElement(tag);n.textContent=value;parent.append(n);return n;}
function link(label,url,parent){const a=text('a',label,parent);a.href=url;return a;}
function draw(){const p=catalog[selected];window.PingRenderer.render($('drawing'),p.recipe,seed);$('drawing').setAttribute('aria-label',p.name+' illustrative growing-rosette drawing');$('seed').textContent='Individual seed '+seed+' · leaf study only';}
function renderOwnership(){const p=catalog[selected],owned=PingOwnership.has(p.id),copies=PingOwnership.digital().filter(x=>x.species===p.id);$('digital-status').textContent=copies.length?copies.length+' in your collection':'Not collected digitally yet';$('real-ownership').setAttribute('aria-pressed',String(owned));$('real-ownership').textContent=owned?'Owned in real life':'I own this plant';$('pingdom-links').replaceChildren();for(const bowl of [...new Set(copies.map(x=>x.bowl))])link(bowl<0?'View in nursery':'Open Pingdom '+(bowl+1),bowl<0?'cabinet.html?view=collection':'./?bowl='+bowl,$('pingdom-links'));}
$('real-ownership').onclick=()=>{try{PingOwnership.set(catalog[selected].id,!PingOwnership.has(catalog[selected].id));renderOwnership();}catch{$('ownership-note').textContent='Could not save on this device. Please enable browser storage.';}};
window.addEventListener('storage',renderOwnership);
function choose(index,updateHash=true){selected=index;const p=catalog[index];$('plant-position').textContent=(index+1)+' / '+catalog.length+' · Swipe to explore';document.querySelectorAll('#chooser button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));$('kind').textContent=p.kind+' / '+p.stage;$('plant-name').textContent=p.name;$('nickname').hidden=p.nicknameType.startsWith('Cultivar name');$('nickname').textContent=p.nickname+' · '+p.nicknameType;$('photo').replaceChildren();$('credit').replaceChildren();
 document.querySelector('.specimen').id=p.id;document.querySelectorAll('.profile-section').forEach(d=>d.open=false);$('browse-pingdex').open=false;renderOwnership();
 document.title=p.name+' · Pingdex';
 $('photo-label').textContent=p.photo?.label||'Reference photo';
 if(p.photo){const img=document.createElement('img');img.loading=updateHash?'eager':'lazy';img.alt=p.name+' — photograph: '+p.photo.author;img.src=p.photo.url;const dims=window.PING_PHOTO_SIZES[img.getAttribute('src')];if(dims){img.width=dims[0];img.height=dims[1];img.srcset=p.photo.url.replace('.webp','-600.webp')+' '+dims[2]+'w, '+p.photo.url+' '+dims[0]+'w';img.sizes='(max-width: 700px) 44vw, 480px';}img.decoding='async';img.referrerPolicy='no-referrer';img.addEventListener('error',()=>{img.remove();text('p','Photo could not load here. Open the credited source below.',$('photo'));},{once:true});$('photo').append(img);link('Photo: '+p.photo.author,p.photo.page,$('credit'));text('span',' · ',$('credit'));link(p.photo.license,p.photo.licenseUrl,$('credit'));text('span',' · '+p.photo.caption,$('credit'));}
 else {const box=text('div','',$('photo'));box.className='placeholder';text('b',p.photoReview?.status||'Reference photo pending',box);text('p',p.photoNote,box);link('View the reference source',p.photoReview?.url||p.sources[0].url,box);text('span','Photo search reviewed '+p.photoReviewed,$('credit'));}
 $('recognition-traits').replaceChildren();p.recognition.traits.forEach(trait=>text('li',trait,$('recognition-traits')));
 $('recognition-sources').replaceChildren();p.recognition.sources.forEach(source=>link(source.label,source.url,$('recognition-sources')));
 $('identity-note').hidden=!p.recognition.identityNote;$('identity-note').textContent=p.recognition.identityNote||'';
 $('lookalike').replaceChildren();$('lookalike').hidden=!p.recognition.compare;
 if(p.recognition.compare){const c=p.recognition.compare,other=catalog.find(x=>x.id===c.id);text('h4','Often confused with '+other.name,$('lookalike'));text('p',c.text,$('lookalike'));link(c.source.label,c.source.url,$('lookalike'));const b=text('button','Compare '+other.name.replace('Pinguicula ',''),$('lookalike'));b.addEventListener('click',()=>choose(catalog.indexOf(other)));}
 $('size-basis').textContent=p.size.basis;$('size-growing').textContent=p.size.growing;$('size-resting').textContent=p.size.resting;$('size-source').replaceChildren();link(p.size.source.label,p.size.source.url,$('size-source'));
 $('fact').textContent=p.fact;$('facts').replaceChildren();for(const [label,key] of [['Origin / breeder','origin'],['Parentage','parentage'],['Leaves','leaf'],['Flowers','flower'],['Cultivation availability','availability'],['Wild conservation','conservation']]){text('dt',label,$('facts'));text('dd',p[key],$('facts'));}
 $('boundaries').textContent=p.lock;$('confidence').textContent=p.confidence+' · reviewed '+p.reviewed;$('render-note').textContent=p.renderNote;$('photo-context').textContent=p.photo?.note||'';$('photo-context').hidden=!p.photo?.note;$('sources').replaceChildren();p.sources.forEach(s=>link(s.label,s.url,$('sources')));draw();if(updateHash)history.replaceState(null,'','#'+p.id);
}
catalog.forEach((p,i)=>{const b=document.createElement('button');text('span',p.kind+(p.referenceReady===false?' · Reference pending':''),b);text('b',p.name.replace('Pinguicula ',''),b);b.addEventListener('click',()=>{choose(i);document.querySelector('.specimen').scrollIntoView({block:'start'});});$('chooser').append(b);});
$('reroll').addEventListener('click',()=>{seed+=19;draw();});$('replay').addEventListener('click',draw);
function step(direction){choose((selected+direction+catalog.length)%catalog.length);}
$('previous-plant').addEventListener('click',()=>step(-1));
$('next-plant').addEventListener('click',()=>step(1));
const swipe=$('swipe-plants');let gesture=null;
swipe.addEventListener('pointerdown',e=>{
 if(!e.isPrimary){gesture=null;return;}
 if(e.pointerType==='mouse'||e.target.closest('a,button'))return;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
});
swipe.addEventListener('pointermove',e=>{
 if(!gesture||e.pointerId!==gesture.id)return;
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
 if(Math.abs(dy)>18&&Math.abs(dy)>Math.abs(dx))gesture=null;
});
swipe.addEventListener('pointerup',e=>{
 if(!gesture||e.pointerId!==gesture.id)return;
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;
 if(Math.abs(dx)>=50&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);
});
swipe.addEventListener('pointercancel',()=>{gesture=null;});
swipe.addEventListener('keydown',e=>{
 if(e.target!==swipe)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}
});
$('new-collection').addEventListener('click',()=>{choose(10);document.querySelector('.specimen').scrollIntoView({block:'start'});});
function openLinkedProfile(){
 const index=catalog.findIndex(p=>p.id===location.hash.slice(1));
 if(index<0)return false;
 choose(index);
 requestAnimationFrame(()=>document.querySelector('.specimen').scrollIntoView({block:'start',behavior:'instant'}));
 return true;
}
if(!openLinkedProfile()){choose(0,false);$('browse-pingdex').open=true;document.title='The Pingdex · Room to grow';}
window.addEventListener('hashchange',openLinkedProfile);
})();
