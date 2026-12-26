function railNightSwitch(a){
 a.sky??={clock:0,gaps:[],notes:[],replay:[],dots:[],beat:0,lit:[0,0,0,0,0,0,0],moon:0}
 a.dark=!a.dark;a.goods=false
 a.sky.stamp=null;a.sky.replay=[];a.sky.moon=0
 talk(a.dark?497:498,true)
}
function starKey(x,y){
 const key=Math.round((x-192)/192)
 return key>=0&&key<7&&dist(x-(192+key*192),y-starY(key))<95?key:-1
}
function starY(i){return 292+88*Math.cos(i*Math.PI/3)}
function nightDown(a,x,y){
 if(dist(x-112,y-947)<78)return 'nightToggle'
 if(!a.dark||y>=545)return
 if(edition>=92){
  const task=songDown(a.sky,x,y)
  if(task)return task
 }
 if(edition>=90){
  if(dist(x-765,y-79)<71)return 'repeatStars'
  if(dist(x-930,y-79)<67)return 'clearStars'
 }
 if(dist(x-1390,y-103)<105)return 'moon'
 drag.lastStar=-1;return 'stardust'
}
function starPlay(a,key,record=true){
 const s=a.sky
 s.lit[key]=780
 if(edition>=91)musicTone(s,key)
 else soundKey(s,key)
 if(record){
  if(edition>=91)noteTime(s)
  s.replay=[];s.notes.push(key)
  if(s.notes.length>20)s.notes.shift()
 }
 burst(192+key*192,starY(key),'♪',3)
}
function starMark(a,p,x,y){
 const key=edition>=89?starKey(x,y):-1
 if(key>=0&&key!==p.lastStar)starPlay(a,key)
 p.lastStar=key
 const list=a.sky.dots,last=list.at(-1)
 if(!last||dist(last.x-x,last.y-y)>24){
  list.push({x,y,t:2480})
  if(list.length>96)list.shift()
 }
}
function skyMove(a,p,x,y){
 if(p.task!=='stardust'||!p.moved)return
 const count=Math.ceil(dist(x-p.x,y-p.y)/19)
 for(let i=0;i<count;i++)starMark(a,p,p.x+(x-p.x)*i/count,p.y+(y-p.y)*i/count)
}
function skyUp(a,p){
 const s=a.sky
 if(edition>=92&&a.dark&&songUp(s,p))return true
 if(p.task==='nightToggle')railNightSwitch(a)
 else if(p.task==='moon'){s.moon=2050;talk(499,true);burst(1389,109,'★',7)}
 else if(p.task==='repeatStars'){
  s.replay=s.notes.length?[...s.notes]:[0,0,4,4,5,5,4,3,3,2,2,1,1,0]
  s.stamp=null;s.beat=410;talk(501,true)
 }else if(p.task==='clearStars'){
  s.dots=[];s.gaps=[];s.stamp=null;s.notes=[];s.replay=[];s.lit.fill(0);talk(502,true)
 }else if(p.task==='stardust'){
  starMark(a,p,p.x,p.y)
  if(!p.moved&&p.lastStar<0)talk(500)
 }else return false
 return true
}
function nightBackdrop(a,t,dt){
 const s=a.sky
 s.clock+=dt
 rr(0,0,1536,1024,0,'#14134fc9')
 for(let n=0;n<54;n++){
  const x=(n*283+55)%1536,y=16+(n*157)%507
  label('✦',x,y,14+n%5*3+6*Math.sin(t*.002+n),'#fff8c3')
 }
 s.moon=Math.max(0,s.moon-dt)
 const size=73+13*Math.sin(s.moon*.007)
 firefly(1390,105,158)
 oval(1390,105,size,size,'#ffeb96')
 for(const x of [1362,1418]){
  oval(x,101,5,s.moon?2:9,'#75492e');oval(x,119,11,6,'#ffad83')
 }
 c.beginPath();c.arc(1390,116,12,.18,Math.PI-.18);c.lineWidth=5;c.strokeStyle='#824927';c.stroke()
 if(edition>=90){
  chip(765,79,60,s.replay.length?'#ffdc7a':'#fffce3');label('♫',765,77,74,'#258f94')
  chip(930,79,55);label('×',930,75,68,'#ed786d')
  if(s.replay.length){
   s.beat-=dt
   if(s.beat<=0&&dt){starPlay(a,s.replay.shift(),false);s.beat=edition>=91&&s.notes.length?(s.gaps[s.notes.length-s.replay.length]||420)*(a.speed>.5?.58:a.speed?1.35:1):a.speed>.5?194:a.speed?312:420}
  }
  const n=s.notes.length
  s.notes.forEach((k,j)=>oval(768+(j-(n-1)/2)*29,500-4*k,10,10,bubblePaint[k]))
 }
 if(edition>=89){
  for(let i=0;i<7;i++){
   const x=192+i*192,y=starY(i)
   s.lit[i]=Math.max(0,s.lit[i]-dt)
   const f=s.lit[i]/780
   firefly(x,y,90+45*f)
   label('★',x,y+7,149+24*f,'#fff6da')
   label('★',x,y+6,126+24*f,bubblePaint[i])
   label('♪',x,y+7,45,'#443568')
  }
 }
 for(const b of s.dots){
  b.t-=dt
  if(b.t>0){
   const f=b.t/2480
   firefly(b.x,b.y,36*f)
   label('✦',b.x,b.y,30*f,'#fff7b6')
  }
 }
 s.dots=s.dots.filter(b=>b.t>0)
}
function nightControls(a){
 chip(112,947,61)
 if(a.dark){
  for(let i=0;i<8;i++)oval(112+41*Math.cos(i*Math.PI/4),947+41*Math.sin(i*Math.PI/4),5,5,'#eda33a')
  oval(112,947,30,30,'#ffbd2e')
 }else{
  oval(112,947,49,49,'#443377')
  oval(108,944,34,34,'#ffe778');oval(124,933,30,30,'#443377');label('✦',133,946,31,'#fff3c6')
 }
}
