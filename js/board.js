/* Pure game rules. The board contains virus cells or capsule halves with a shared link ID. */
(function(root){
'use strict';
const W=8,H=16,DIR=[[1,0],[0,1],[-1,0],[0,-1]];
function empty(){return Array.from({length:H},()=>Array(W).fill(null));}
function cells(p){const [dx,dy]=DIR[p.r];const x=p.x-Math.min(0,dx),y=p.y-Math.min(0,dy);return [[x,y,p.colors[0]],[x+dx,y+dy,p.colors[1]]];}
function valid(b,p){return cells(p).every(([x,y])=>x>=0&&x<W&&y>=0&&y<H&&!b[y][x]);}
function matches(b){const hit=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=b[y][x];if(!c)continue;for(const [dx,dy] of [[1,0],[0,1]]){let xx=x,yy=y,run=[];while(xx<W&&yy<H&&b[yy][xx]?.color===c.color){run.push(yy*W+xx);xx+=dx;yy+=dy;}if(run.length>=4)run.forEach(i=>hit.add(i));}}return hit;}
function partner(b,x,y){const c=b[y][x];if(!c||c.virus||!c.link)return null;for(const [dx,dy] of DIR){let xx=x+dx,yy=y+dy;if(b[yy]?.[xx]?.link===c.link)return [xx,yy];}return null;}
function remove(b,hit){let viruses=0;for(const i of hit){let x=i%W,y=Math.floor(i/W),c=b[y][x];if(c.virus)viruses++;const p=partner(b,x,y);if(p)b[p[1]][p[0]].link=null;b[y][x]=null;}return viruses;}
function gravity(b){let moved=false;const seen=new Set();for(let y=H-1;y>=0;y--)for(let x=0;x<W;x++){let c=b[y][x];if(!c||c.virus||seen.has(c))continue;const p=partner(b,x,y), group=[[x,y,c]];if(p)group.push([p[0],p[1],b[p[1]][p[0]]]);group.forEach(a=>seen.add(a[2]));if(group.every(([xx,yy])=>yy+1<H&&(!b[yy+1][xx]||group.some(([gx,gy])=>gx===xx&&gy===yy+1)))){group.forEach(([xx,yy])=>b[yy][xx]=null);group.forEach(([xx,yy,v])=>b[yy+1][xx]=v);moved=true;}}return moved;}
// Anchor the bounding box, not either colored half. Kick only when blocked.
function rotated(b,p,dir){for(const [dx,dy] of [[0,0],[-1,0],[1,0],[0,-1]]){const q={...p,r:(p.r+dir+4)%4,x:p.x+dx,y:p.y+dy};if(valid(b,q))return q;}return null;}
function allowed(b,x,y,color){for(const [dx,dy] of [[1,0],[0,1]])for(let offset=-3;offset<=0;offset++){let count=0;for(let i=0;i<4;i++){const xx=x+(offset+i)*dx,yy=y+(offset+i)*dy;if(xx<0||xx>=W||yy<0||yy>=H){count=-100;break;}if((xx===x&&yy===y)||b[yy][xx]?.color===color)count++;}if(count>=3)return false;}return true;}
function shuffle(a,rng){for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function seed(level,rng=Math.random){const n=4*(Math.min(20,Math.max(0,level))+1),top=Math.max(4,11-Math.floor(level/2));const positions=[];for(let y=top;y<H;y++)for(let x=0;x<W;x++)positions.push([x,y]);for(let attempt=0;attempt<24;attempt++){const b=empty();let count=0;for(const [x,y] of shuffle(positions.slice(),rng)){for(const color of shuffle([0,1,2],rng)){if(allowed(b,x,y,color)){b[y][x]={color,virus:true};count++;break;}}if(count===n)return b;}}// Guaranteed terminating fallback: a randomized three-color repeating pattern.
const b=empty(),palette=shuffle([0,1,2],rng);for(const [x,y] of shuffle(positions.slice(),rng).slice(0,n))b[y][x]={color:palette[(x+y)%3],virus:true};return b;}
const api={W,H,DIR,empty,cells,valid,matches,partner,remove,gravity,seed,rotated,allowed};if(typeof module!=='undefined')module.exports=api;else root.Rules=api;
})(globalThis);
