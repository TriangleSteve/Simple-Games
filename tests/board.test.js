const assert=require('node:assert/strict'), R=require('../js/board.js');
let b=R.empty();for(let x=0;x<4;x++)b[15][x]={color:0,virus:x===0,link:x===3?1:null};b[14][3]={color:1,link:1};assert.equal(R.matches(b).size,4);assert.equal(R.remove(b,R.matches(b)),1);assert.equal(b[14][3].link,null);assert(R.gravity(b));assert.equal(b[15][3].color,1);
b=R.empty();b[12][2]={color:0,link:3};b[12][3]={color:1,link:3};b[14][2]={color:2,virus:true};assert(R.gravity(b));assert.equal(b[13][3].link,3);assert(!R.gravity(b));
b=R.empty();b[12][2]={color:0,link:4};b[13][2]={color:1,link:4};assert(R.gravity(b));assert.equal(b[14][2].color,1);assert.equal(b[13][2].color,0);
for(let level=1;level<=20;level++){b=R.seed(level);assert.equal(b.flat().filter(Boolean).length,Math.min(12+(level-1)*4,80));assert.equal(R.matches(b).size,0);assert(R.valid(b,{x:3,y:0,r:0,colors:[0,1]}));}console.log('Board tests passed.');
