function checkTrainSongs(list){
 if(!Array.isArray(list)||list.length>6)throw Error()
 for(const track of list){
  if(!track||![0,1,2].includes(track.instrument)||!Array.isArray(track.keys)||!track.keys.length||track.keys.length>20)throw Error()
  for(const pair of track.keys){
   if(!Array.isArray(pair)||pair.length!==2||!Number.isInteger(pair[0])||pair[0]<0||pair[0]>6||
    !Number.isInteger(pair[1])||pair[1]<100||pair[1]>2000)throw Error()
  }
 }
}
function musicTone(s,k){
 if(!soundContext||S.muted||S.paused||document.hidden)return
 const ctx=soundContext
 const start=Math.min(ctx.currentTime+.34,Math.max(ctx.currentTime,s.nextNote||0))
 s.nextNote=start+.074
 const hz=[262,294,330,349,392,440,494][k]
 const kind=s.instrument||0
 for(const [multiple,volume,span] of [
  [[1,.085,.63],[2,.027,.24]],
  [[2,.059,1.09],[3.01,.018,.61],[4.11,.019,.25]],
  [[.5,.087,.31],[1,.043,.14]]
 ][kind]){
  const osc=ctx.createOscillator(),v=ctx.createGain()
  osc.type=kind===2?'triangle':'sine'
  osc.frequency.value=hz*multiple
  if(kind===2)osc.frequency.exponentialRampToValueAtTime(hz*multiple*.48,start+.21)
  v.gain.setValueAtTime(.0001,start);v.gain.linearRampToValueAtTime(volume,start+.009)
  v.gain.exponentialRampToValueAtTime(.0001,start+span)
  osc.connect(v).connect(ctx.destination);osc.start(start);osc.stop(start+span+.01)
 }
}
function noteTime(s){
 const gap=s.stamp==null?420:limit(Math.round(s.clock-s.stamp),100,2000)
 s.stamp=s.clock
 s.gaps.push(gap)
 if(s.gaps.length>20)s.gaps.shift()
 s.gaps[0]=420
}
function songDown(s,x,y){
 if(s.book){
  const col=Math.floor((x-168)/400),row=Math.floor((y-165)/350)
  drag.index=row*3+col
  return col>=0&&col<3&&row>=0&&row<2?'playSaved':'hideSongs'
 }
 if(edition>=92&&dist(x-460,y-78)<66)return 'saveSong'
 if(edition>=92&&dist(x-612,y-78)<66)return 'showSongs'
 if(edition>=93&&dist(x-1086,y-78)<66)return 'instrument'
}
function songUp(s,p){
 if(p.task==='saveSong'){
  if(!s.notes.length){talk(503,true);burst(768,209,'♪',6);return true}
  const track={instrument:s.instrument||0,keys:s.notes.map((k,i)=>[k,s.gaps[i]])}
  const list=street().songs??=[]
  const old=list.findIndex(t=>JSON.stringify(t)===JSON.stringify(track))
  if(old>=0)list.splice(old,1)
  list.unshift(track);list.length=Math.min(6,list.length)
  save();burst(460,78,'♥',6);talk(504,true)
 }else if(p.task==='showSongs'){
  s.book=true;s.replay=[];s.stamp=null;talk(505,true)
 }else if(s.book){
  const track=p.task==='playSaved'&&street().songs?.[p.index]
  s.book=false
  if(track){
   s.notes=track.keys.map(pair=>pair[0]);s.gaps=track.keys.map(pair=>pair[1])
   s.instrument=track.instrument;s.replay=[...s.notes];s.beat=300;s.stamp=null
   s.dots=[];s.lit.fill(0);talk(501,true)
  }
 }else if(p.task==='instrument'){
  s.instrument=((s.instrument||0)+1)%3;musicTone(s,4);talk(506+s.instrument,true)
 }else return false
 return true
}
function songIcon(i,x,y){
 if(i===0){
  rr(x-38,y-25,76,51,8,'#563e59')
  for(let j=-2;j<=2;j++)rr(x+14*j-6,y-21,12,42,3,'#fff9f4')
  for(const j of [-1,0,2])rr(x+14*j-11,y-22,8,26,2,'#563e59')
 }else if(i===1){
  oval(x,y+25,11,13,'#984b1f')
  oval(x,y-5,27,33,'#ffbb37');rr(x-37,y+12,74,16,8,'#ed9236')
  oval(x-10,y-16,6,9,'#fff5ba')
 }else{
  rr(x-34,y-16,68,44,11,'#ef6681');oval(x,y-16,35,13,'#ffeea8')
  for(let j=-1;j<=1;j++)label('✦',x+j*20,y+10,23,'#fff3d7')
 }
}
function songControls(s){
 if(edition>=93){chip(1086,78,55);songIcon(s.instrument||0,1086,78)}
 chip(460,78,56);label('♥',460,79,72,'#ef6276')
 chip(612,78,56);rr(578,49,68,58,9,'#20aaac');label('♪',612,78,51,'white')
 const list=street().songs||[]
 if(list.length){oval(652,110,20,20,'#ed6483');label(list.length,652,110,26,'white')}
 if(!s.book)return
 rr(0,0,1536,1024,0,'#0e0d40b8')
 rr(148,145,1240,740,55,'#aa94dc','#fff5df',12)
 for(let i=0;i<6;i++){
  const x=368+i%3*400,y=340+Math.floor(i/3)*350,track=list[i]
  rr(x-188,y-160,376,320,43,'#fff7de')
  if(!track){label('♡',x,y,97,'#e9c2bd');continue}
  songIcon(track.instrument,x,y-98)
  for(let j=0;j<5;j++)rr(x-154,y+2+j*25,308,3,2,'#dac89f')
  const total=track.keys.reduce((sum,p)=>sum+p[1],0)
  let u=x-154
  for(const [k,ms] of track.keys){
   u+=295*(.5*ms/total+.5/track.keys.length)
   const v=y+114-k*17
   rr(u+7,v-40,4,40,2,'#796784');oval(u,v,12,10,bubblePaint[k])
  }
 }
 label('×',1452,140,85,'white')
}
