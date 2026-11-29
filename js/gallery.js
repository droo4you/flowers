(() => {
'use strict';
const grid=document.getElementById('gallery');
let seed=71;
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
const cards=window.PING_CATALOG.map((p,i)=>{
 const card=make('article','ping-card');const pair=make('div','ping-pair');
 const ref=make('div','reference-pane');ref.append(make('span','pair-heading',p.photo?.label||'Reference photo'));
 const photoLink=make('a','reference-image');photoLink.href=p.photo?.page||p.sources[0].url;
 if(p.photo){const img=make('img');img.loading=i<2?'eager':'lazy';img.src=p.photo.url;const dims=window.PING_PHOTO_SIZES[p.photo.url];if(dims){img.width=dims[0];img.height=dims[1];img.srcset=p.photo.url.replace('.webp','-600.webp')+' '+dims[2]+'w, '+p.photo.url+' '+dims[0]+'w';img.sizes='(max-width: 700px) 44vw, 220px';}img.alt=p.name+' — photograph by '+p.photo.author;img.decoding='async';photoLink.append(img);img.addEventListener('error',()=>{img.remove();photoLink.append(make('span','photo-missing','Photo unavailable · open source ↗'));},{once:true});}
 else photoLink.append(make('span','photo-missing','View source photos ↗'));
 ref.append(photoLink);pair.append(ref);
 const drawing=make('div','drawing-pane');drawing.append(make('span','pair-heading','Code drawing'));
 const link=make('a','drawing-link');link.href='field-guide.html#'+p.id;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 400 400');svg.setAttribute('role','img');svg.setAttribute('aria-label',p.name+' illustrative leaf study');link.append(svg);drawing.append(link);pair.append(drawing);card.append(pair);
 const label=make('div','ping-label');const name=make('h2');const nameLink=make('a','',p.name.replace(/^Pinguicula\s*/,''));nameLink.href=link.href;name.append(nameLink);label.append(name,make('small','',p.kind));card.append(label);
 const credit=make('div','gallery-credit');if(p.photo){const author=make('a','',p.photo.author);author.href=p.photo.page;const license=make('a','',p.photo.license);license.href=p.photo.licenseUrl;credit.append(author,document.createTextNode(' · '),license,make('span','credit-note',p.photo.caption));}else credit.append(make('span','',p.photoReview?.note||'Matching reference photo still needed; original photos linked above.'));
 card.append(credit);grid.append(card);return {svg,p,i};
});
function draw(){cards.forEach(({svg,p,i})=>window.PingRenderer.render(svg,p.recipe,seed+i*17));}
document.getElementById('vary-all').addEventListener('click',()=>{seed+=19;draw();});draw();
})();
