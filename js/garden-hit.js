/* A single hit map for the whole garden, independent of SVG path/viewport hit boxes. */
(function(root){'use strict';
const positions=[[106,171],[276,160],[195,210],[170,131],[294,203],[77,205],[246,216],[140,219],[303,145],[207,165],[104,132],[254,125]];
function center(p,index){const v=p.gardenPosition;if(Array.isArray(v)&&v.length===2&&v.every(Number.isFinite)&&((v[0]-200)/170)**2+((v[1]-170)/79)**2<=1)return v;const old=positions[index%positions.length];return[old[0],old[1]-13.325];}
function openSpot(plants){
 const candidates=positions.map((_,i)=>center({},i));
 for(let y=115;y<=225;y+=18)for(let x=65;x<=335;x+=22)if(((x-200)/145)**2+((y-170)/59)**2<1)candidates.push([x,y]);
 let best=candidates[0],score=-Infinity;
 for(const point of candidates){const nearest=plants.length?Math.min(...plants.map((p,i)=>{const c=center(p,i);return((point[0]-c[0])/28)**2+((point[1]-c[1])/24)**2;})):Infinity;if(nearest>score){score=nearest;best=point;}}
 return best;
}
function hit(x,y,plants){let best=null,distance=Infinity;
 plants.forEach((p,i)=>{const [px,py]=center(p,i);const leaf=((x-px)/28)**2+((y-py)/24)**2;
 const flower=p.bloom?((x-(px+((225+p.seed%35)-200)*.225))/13)**2+((y-(py-51.75))/13)**2:Infinity;
 const d=Math.min(leaf,flower);if(d<=1&&d<distance){best=i;distance=d;}});
 if(best!==null)return{kind:'ping',index:best};
 if(((x-200)/167)**2+((y-170)/76)**2<=1)return{kind:'soil'};
 return{kind:'outside'};
}
const api={positions,center,openSpot,hit};if(typeof module!=='undefined')module.exports=api;else root.PingGardenHit=api;
})(typeof window!=='undefined'?window:globalThis);
