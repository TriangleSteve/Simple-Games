/* Original synthesized arcade loop, no external assets or network requests. */
const ArcadeMusic=(()=>{
 const melody=[72,76,79,76,74,77,81,77,71,74,79,74,72,76,79,84,81,77,74,77,79,76,72,76,74,71,67,71,72,76,74,72];
 const bass=[48,50,43,48,53,48,43,48];let step=0,nextTime=0,timer=null,context=null,master=null;
 function note(midi,time,length,volume,type){const o=context.createOscillator(),g=context.createGain();o.type=type;o.frequency.value=440*Math.pow(2,(midi-69)/12);g.gain.setValueAtTime(.001,time);g.gain.linearRampToValueAtTime(volume,time+.012);g.gain.exponentialRampToValueAtTime(.001,time+length);o.connect(g);g.connect(master);o.start(time);o.stop(time+length+.01);}
 function tick(){if(!context||context.state!=='running')return;if(nextTime<context.currentTime)nextTime=context.currentTime+.03;while(nextTime<context.currentTime+.15){note(melody[step%32],nextTime,.16,.045,'triangle');if(step%2===0)note(bass[Math.floor(step/4)%8]+(step%4===2?7:0),nextTime,.29,.035,'triangle');if(step%4===2)note(melody[step%32]-12,nextTime,.1,.012,'square');step=(step+1)%32;nextTime+=.19;}}
 function start(ctx){if(timer!==null)return;context=ctx;master=context.createGain();master.gain.value=.8;master.connect(context.destination);nextTime=context.currentTime+.04;tick();timer=setInterval(tick,60);}
 function stop(){if(timer!==null){clearInterval(timer);timer=null;}if(master){master.gain.value=0;master.disconnect();master=null;}}
 return {start,stop};
})();
