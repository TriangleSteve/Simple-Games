/* Pure game rules. The board contains virus cells or capsule halves with a shared link ID. */
(function(root){
'use strict';
const W=8,H=16,DIR=[[1,0],[0,1],[-1,0],[0,-1]];
function empty(){return Array.from({length:H},()=>Array(W).fill(null));}
function cells(p){const [dx,dy]=DIR[p.r];return [[p.x,p.y,p.colors[0]],[p.x+dx,p.y+dy,p.colors[1]]];}
function valid(b,p){return cells(p).every(([x,y])=>x>=0&&x<W&&y>=0&&y<H&&!b[y][x]);}
function matches(b){const hit=new Set();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=b[y][x];if(!c)continue;for(const [dx,dy] of [[1,0],[0,1]]){let xx=x,yy=y,run=[];while(xx<W&&yy<H&&b[yy][xx]?.color===c.color){run.push(yy*W+xx);xx+=dx;yy+=dy;}if(run.length>=4)run.forEach(i=>hit.add(i));}}return hit;}
function partner(b,x,y){const c=b[y][x];if(!c||c.virus||!c.link)return null;for(const [dx,dy] of DIR){let xx=x+dx,yy=y+dy;if(b[yy]?.[xx]?.link===c.link)return [xx,yy];}return null;}
function remove(b,hit){let viruses=0;for(const i of hit){let x=i%W,y=Math.floor(i/W),c=b[y][x];if(c.virus)viruses++;const p=partner(b,x,y);if(p)b[p[1]][p[0]].link=null;b[y][x]=null;}return viruses;}
function gravity(b){let moved=false;const seen=new Set();for(let y=H-1;y>=0;y--)for(let x=0;x<W;x++){let c=b[y][x];if(!c||c.virus||seen.has(c))continue;const p=partner(b,x,y), group=[[x,y,c]];if(p)group.push([p[0],p[1],b[p[1]][p[0]]]);group.forEach(a=>seen.add(a[2]));if(group.every(([xx,yy])=>yy+1<H&&(!b[yy+1][xx]||group.some(([gx,gy])=>gx===xx&&gy===yy+1)))){group.forEach(([xx,yy])=>b[yy][xx]=null);group.forEach(([xx,yy,v])=>b[yy+1][xx]=v);moved=true;}}return moved;}
function seed(level,rng=Math.random){const b=empty(),n=Math.min(12+(level-1)*4,80),top=Math.max(4,10-Math.floor((level-1)/2));let count=0;while(count<n){let x=Math.floor(rng()*W),y=top+Math.floor(rng()*(H-top));if(b[y][x])continue;const colors=[0,1,2].sort(()=>rng()-.5);for(const color of colors){b[y][x]={color,virus:true};if(!matches(b).size){count++;break;}b[y][x]=null;}}return b;}
const api={W,H,DIR,empty,cells,valid,matches,partner,remove,gravity,seed};if(typeof module!=='undefined')module.exports=api;else root.Rules=api;
})(globalThis);
