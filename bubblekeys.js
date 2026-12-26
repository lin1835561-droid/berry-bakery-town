const bubbleNotes=[262,294,330,392,440,523,587,659,784]
const bubblePaint=['#ff706e','#ffac50','#ffd951','#80df7b','#4edbbe','#60caff','#8785ff','#df91ff','#ff8dc3']
function rainbowNote(a,b){
 const idx=a.bubbles.indexOf(b)
 if(idx<0)return
 a.bubbles.splice(idx,1)
 burst(b.x,b.y,'♪',4);ripple(a,b.x,b.y)
 a.notes??=[]
 a.notes.push(b.key)
 soundKey(a,b.key)
 if(a.notes.length>12)a.notes.shift()
}
function soundKey(a,key){
 if(S.muted||!soundContext)return
 if(edition>=94)scoreDuck(1250)
 const ctx=soundContext,osc=ctx.createOscillator(),gain=ctx.createGain()
 const time=Math.min(ctx.currentTime+.35,Math.max(ctx.currentTime,a.nextNote||0))
 a.nextNote=time+.078
 osc.frequency.value=bubbleNotes[key]
 gain.gain.setValueAtTime(.001,time)
 gain.gain.linearRampToValueAtTime(.09,time+.012)
 gain.gain.exponentialRampToValueAtTime(.0001,time+.55)
 osc.connect(gain).connect(ctx.destination);osc.start(time);osc.stop(time+.56)
}
function sweepKeys(a,p,x,y){
 if(!p.playing){rainbowNote(a,p.bubble);p.playing=true}
 const n=Math.ceil(dist(x-p.x,y-p.y)/24)
 for(let j=1;j<=n;j++){
  const u=p.x+(x-p.x)*j/n,v=p.y+(y-p.y)*j/n
  const key=a.bubbles.find(b=>dist(b.x-u,b.y-v)<b.s+23)
  if(key)rainbowNote(a,key)
 }
}
function musicBubble(b){
 const {x,y,s,key}=b
 c.save();c.globalAlpha=.68
 oval(x,y,s,s,bubblePaint[key]);c.restore()
 lakeBubble(x,y,s);label('♪',x+4,y+6,s*.9,'white')
}
function playSchool(a,dt){
 chip(1110,95,62,'#fff3ca')
 label(a.song?.length?'♫':'♪',1110,92,76,'#138978')
 if(!a.song?.length)return
 a.beat-=dt
 if(a.beat>0)return
 a.beat=282
 const key=a.song.shift()
 soundKey(a,key)
 const group=visibleFish(a)
 const f=group[key%group.length]
 if(f){
  f.joy=640
  burst(f.x,f.y-37,'♪',3)
  ripple(a,f.x,f.y+46)
 }
}
