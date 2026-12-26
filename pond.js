function checkTank(a){
 if(!a||!Array.isArray(a.ids)||a.ids.length>6||new Set(a.ids).size!==a.ids.length||
 !a.ids.every(i=>Number.isInteger(i)&&i>=0&&i<6)||!Array.isArray(a.decor)||a.decor.length>12||
 !a.decor.every(d=>Array.isArray(d)&&d.length===3&&[7,8].includes(d[0])&&Number.isFinite(d[1])&&d[1]>=245&&d[1]<=1291&&Number.isFinite(d[2])&&d[2]>=320&&d[2]<=690))throw Error()
}
function pondGate(r){
 const x=1001,y=415
 oval(x,y+4,131,62,'#8dac50');oval(x,y,128,60,'#ffe3a0');oval(x,y,119,53,'#36bcd2');oval(x,y+7,114,45,'#79e3ed')
 for(let i=0;i<5;i++)oval(x-78+i*33,y+36+7*Math.sin(i),15,7,'#b5a077')
 pondToy(0,x-39+18*Math.sin(r.age*.002),y+4,93)
 pondToy(4,x+53,y-20+5*Math.sin(r.age*.006),92,1,0,.81)
 petal(0,x-95,y-29,53)
}
function enterPond(r){
 const tank=edition>=62?(street().tank??={ids:[],decor:[]}):{ids:[],decor:[]}
 r.pond??={tank,time:0,fish:Array.from({length:6},(_,id)=>({id,x:315+id%3*466,y:334+Math.floor(id/3)*254,dir:1,joy:0})),
  rings:[],food:[],bubbles:[],boat:{x:1030,y:545,dir:1},mama:{x:626,y:358,dir:1},
  ducks:Array.from({length:3},(_,i)=>({x:480-135*i,y:382,dir:1})),who:r.guest.who,hat:false,rain:0}
 r.rain=0;r.flight=[];pondMode(r.pond,1)
}
function pondMode(a,n){
 a.song=[];a.mode=n;fx=[];a.food=[];a.rings=[];a.bubbles=[]
 talk([350,367,375,379][n],true)
}
function pondTools(a){
 return a.mode===1?[0,1,2,'food','bubble',...(edition>=62?[6]:[])]:a.mode===2?[6,7,8,'food','back']: [4,3,5,'friend','rain']
}
function pondSlot(a,i){return 768+(i-(pondTools(a).length-1)/2)*239}
const pondPages=Math.min(3,edition-60)
function pondTab(i){return 768+(i-(pondPages+1)/2)*187}
function visibleFish(a){return a.fish.filter(f=>a.tank.ids.includes(f.id)===(a.mode===2))}
function nearestFish(a,x,y,range=Infinity){
 let best=null
 for(const f of visibleFish(a)){
  const d=dist(f.x-x,f.y-y)
  if(d<range){best=f;range=d}
 }
 return best
}
function pondDown(a,x,y){
 if(edition>=66&&a.mode===1&&dist(x-1110,y-95)<76)return 'concert'
 if(edition>=64&&a.mode===3&&dist(x-1084,y-90)<76)return 'moon'
 if(dist(x-300,y-68)<75)return 'bank'
 if(dist(x-1425,y-86)<76)return 'pondHome'
 for(let i=1;i<=pondPages;i++)if(dist(x-pondTab(i),y-99)<87){drag.tab=i;return 'pondTab'}
 if(y>=798){
  drag.item=pondTools(a).find((_,i)=>Math.abs(x-pondSlot(a,i))<119)
  return 'dock'
 }
 if(a.mode===3){
  drag.duck=a.ducks.find(b=>dist(b.x-x,b.y-y)<75)
  if(drag.duck)return 'duck'
  if(dist(x-a.boat.x,y-a.boat.y+148)<81)return 'boat'
  if(dist(x-a.mama.x,y-a.mama.y)<112)return 'mama'
  if(dist((x-a.boat.x)/250,(y-a.boat.y+54)/192)<1)return 'boat'
  if(a.night){a.path=[];a.destination=null;nightPath(a,x,y);return 'light'}
  return 'lake'
 }
 drag.bubble=a.bubbles.find(b=>dist(b.x-x,b.y-y)<b.s+27)
 if(drag.bubble)return 'pop'
 if(a.mode===2){
  drag.decoration=a.tank.decor.slice().reverse().find(d=>dist(d[1]-x,d[2]-y)<79)
  if(drag.decoration)return 'arrange'
 }
 if(a.mode===1&&a.tank.ids.length===6&&dist(x-768,y-468)<135){drag.tab=2;return 'pondTab'}
 if(a.mode===2&&!a.tank.ids.length&&dist(x-768,y-468)<135){drag.item=6;return 'dock'}
 drag.fish=nearestFish(a,x,y,110)
 return drag.fish?'fish':'lake'
}
function ripple(a,x,y){
 a.rings.push({x,y,age:0})
 if(a.rings.length>23)a.rings.shift()
}
function pondMove(a,p,x,y){
 if(!p.moved)return
 if(edition>=66&&p.task==='pop')return sweepKeys(a,p,x,y)
 if(p.task==='light'){
  const steps=Math.ceil(dist(x-p.x,y-p.y)/30)
  for(let i=1;i<=steps;i++)nightPath(a,p.x+(x-p.x)*i/steps,p.y+(y-p.y)*i/steps)
  return
 }
 if(p.task==='boat'||p.task==='mama'){
  const b=a[p.task]
  if(p.task==='boat'){a.destination=null;a.path=[]}
  if(Math.abs(x-b.x)>8)b.dir=Math.sign(x-b.x)
  b.x=limit(x,210,1326);b.y=limit(y,p.task==='boat'?445:260,616)
  ripple(a,b.x,b.y+62)
 }else if(p.item===6&&a.mode===1&&!p.catchFish){
  const count=Math.ceil(dist(x-p.x,y-p.y)/35)
  for(let j=1;j<=count&&!p.catchFish;j++)p.catchFish=nearestFish(a,p.x+(x-p.x)*j/count,p.y+(y-p.y)*j/count,104)
 }else if(p.task==='lake'&&dist(x-p.x,y-p.y)>10)ripple(a,x,y)
}
function transferFish(a,f,into){
 if(!f)return
 if(into)a.tank.ids.push(f.id)
 else a.tank.ids=a.tank.ids.filter(i=>i!==f.id)
 burst(f.x,f.y,'✦',6);talk(into?375:376,true);save()
}
function pondUp(r,p){
 const a=r.pond,{x,y,task,item,moved}=p
 if(task==='bank')return pondMode(a,0)
 if(task==='pondHome'){goNest();tasting.zone=1;talk(315,true);return}
 if(task==='pondTab')return pondMode(a,p.tab)
 if(task==='dock'&&item===undefined)return
 if(a.mode===3)return duckUp(a,p)
 if(task==='concert'){
  a.song=a.notes?.length?a.notes.slice():[0,2,4,5,4,2,0];a.beat=0
  return
 }
 if(edition>=66&&task==='pop'){
  if(!p.playing)rainbowNote(a,p.bubble)
  return
 }
 if(task==='pop'){
  a.bubbles=a.bubbles.filter(b=>b!==p.bubble);burst(x,y,'✦',4);talk(104,true);return
 }
 if(task==='arrange'||item===7||item===8){
  const d=p.decoration
  if(d)a.tank.decor.splice(a.tank.decor.indexOf(d),1)
  if(!d||moved&&y<790){
   const k=d?d[0]:item
   if(a.tank.decor.length>=12)a.tank.decor.shift()
   a.tank.decor.push([k,moved?limit(x,245,1291):316+a.tank.decor.length%6*176,moved?limit(y,320,690):667])
   talk(370+k,true)
  }
  save();return
 }
 if(item===6){
  if(a.mode===2)return pondMode(a,1)
  const f=p.catchFish||nearestFish(a,x,y)
  if(!f)return pondMode(a,2)
  transferFish(a,f,true)
  if(a.tank.ids.length===6)pondMode(a,2)
  return
 }
 if(item==='back'){
  const f=visibleFish(a).at(-1)
  if(!f)return pondMode(a,1)
  return transferFish(a,f,false)
 }
 if(task==='fish'){
  if(a.mode===2&&moved&&(x<174||x>1362||y>775||y<200))return transferFish(a,p.fish,false)
  if(moved&&edition>=65){p.fish.vx=p.fish.vy=0;p.fish.x=limit(x,a.mode===2?248:134,a.mode===2?1288:1402);p.fish.y=limit(y,a.mode===2?300:276,a.mode===2?652:694)}
  else if(moved){p.fish.x=limit(x,246,1290);p.fish.y=limit(y,294,658)}
  p.fish.joy=1280;talk(368+p.fish.id%3,true);return
 }
 const u=moved?limit(x,285,1251):768,v=moved?limit(y,311,620):460
 if(item==='bubble'){
  for(let i=0;i<9;i++)a.bubbles.push({x:limit(u+(i%5-2)*149,120,1420),y:limit(v+114-Math.floor(i/5)*187,310,740),key:i,s:39+i%3*13})
  a.bubbles=a.bubbles.slice(-24);talk(373,true)
 }else if(item==='food'||item<3){
  const target=visibleFish(a).find(f=>f.id%3===item)
  if(!target&&item<3&&edition>=62)return pondMode(a,2)
  if(!visibleFish(a).length)return pondMode(a,1)
  a.food.push({x:u,y:v,kind:item,life:6000})
  if(a.food.length>8)a.food.shift()
  talk(item==='food'?371:368+item,true)
 }else{
  a.scare={x,y,t:850};ripple(a,x,y);talk(372,true)
 }
}
function duckUp(a,p){
 const {task,item,x,y,moved}=p,b=a.boat
 if(task==='moon'){
  a.night=!a.night;a.light=null;a.path=[];a.destination=null;a.rain=0
  talk(a.night?387:251,true);return
 }
 if(task==='light'){a.light=null;talk(388,true);return}
 if(item==='rain'){a.rain=a.rain?0:6800;talk(a.rain?249:251,true);return}
 if(item==='friend'){a.who=(a.who+1)%3;talk(198,true,a.who);return}
 if(item===4&&a.ducks.length<6){
  a.ducks.push({x:moved?limit(x,100,1410):a.mama.x,y:moved?limit(y,280,690):a.mama.y+81,dir:1});talk(380,true);return
 }
 if(item===3||task==='mama'){
  for(const d of a.ducks)d.seat=0
  a.hat=false;talk(381,true);return
 }
 if(item===5||task==='boat'&&!moved||item===4){
  a.smile=1950
  const full=a.ducks.every(d=>d.seat)
  a.ducks.forEach((d,i)=>d.seat=full?0:i+1);a.hat=false;talk(full?384:383,true);return
 }
 if(task==='duck'){
  const d=p.duck
  if(d.seat===7)a.hat=false
  if(moved&&dist(x-b.x,y-b.y+145)<101&&!a.hat){d.seat=7;a.hat=true;talk(386,true)}
  else if(moved&&dist(x-b.x,y-b.y)>245||!moved&&d.seat){
   d.seat=0;d.x=limit(x,110,1426);d.y=limit(y,257,699);talk(384,true)
  }else{
   d.seat=[1,2,3,4,5,6].find(k=>!a.ducks.some(q=>q.seat===k&&q!==d));talk(382,true)
  }
  ripple(a,x,y);return
 }
 if(task==='lake'){b.dir=x>b.x?1:-1;a.destination=[limit(x,246,1290),limit(y,445,615)]}
 ripple(a,b.x,b.y);talk(385,true)
}

const lakeArt=new Image(),pondArt=new Image()
lakeArt.src='@lakeside';pondArt.src='@pondkit'
const lakeRects=[[4,33,406,327],[432,6,373,390],[816,17,433,370],[9,398,400,410],[432,433,283,362],[759,485,493,308],[4,830,394,373],[398,834,427,354],[844,801,406,403]]
function pondToy(i,x,y,w,dir=1,angle=0,crop=1){
 const [u,v,b,h]=lakeRects[i]
 c.save();c.translate(x,y);c.rotate(angle);c.scale(dir,1)
 c.drawImage(pondArt,u,v,b,h*crop,-w/2,-w*h/b*crop/2,w,w*h/b*crop);c.restore()
}
function waterRing(x,y,w,alpha){
 c.beginPath();c.ellipse(x,y,w,w*.29,0,0,pi*2);c.lineWidth=5;c.strokeStyle='rgba(255,255,255,'+alpha+')';c.stroke()
}
function lakeBubble(x,y,s){
 oval(x,y,s,s,'#bdf8ff50');c.lineWidth=4;c.strokeStyle='#faffffd4';c.stroke()
 oval(x-s*.33,y-s*.46,s*.23,s*.13,'white')
}
function pondTool(a,k,x,y,w){
 if(typeof k==='number')pondToy(k,x,y,k===4?w*.79:w)
 else if(k==='food')farmToy(4,x,y,w)
 else if(k==='rain')prop(4,x,y,w*1.17)
 else if(k==='back')icon('undo',x,y,71)
 else if(k==='bubble'){
  lakeBubble(x-22,y+11,49);lakeBubble(x+39,y-40,31);lakeBubble(x+47,y+43,19)
 }else toy((a.who+1)%3,x,y,w*1.1)
}
function swimPond(a,dt){
 const tank=a.mode===2,t=a.time*.001,p=drag
 if(tank){
  rr(145,198,1246,568,88,'#39adc9e8','#fff9e2',16)
  c.save();c.clip()
  for(let i=0;i<47;i++)oval(145+i*28,742+13*Math.cos(i*4),39,27,['#ffce98','#fbe6c0','#eda686'][i%3])
  for(let i=0;i<14;i++)lakeBubble(205+i*85+16*Math.sin(t+i),737-(t*65+133*i)%545,7+i%4*3)
  for(const d of a.tank.decor)if(!(p?.decoration===d&&p.moved))pondToy(d[0],d[1],d[2],163)
  c.restore()
  rr(185,296,14,140,7,'#ffffff7a');rr(205,270,12,81,6,'#ffffff7a')
 }
 if(a.scare)a.scare.t-=dt
 for(const food of a.food){
  food.life-=dt
  for(let i=0;i<9;i++)oval(food.x+Math.sin(i*4)*36,food.y+24*Math.cos(i*7+t),9,7,'#ffc44d')
 }
 const fish=visibleFish(a)
 if(edition>=65)swimSchool(a,fish,dt,p)
 else for(const f of fish){
  const i=f.id,kind=i%3,meal=a.food.find(m=>m.life>0&&(m.kind==='food'||m.kind===kind))
  let x=768+475*Math.sin(.47*t+1.05*i),y=330+i%2*220+84*Math.sin(t*.86+i*4)
  let speed=dt*.163
  if(meal){x=meal.x;y=meal.y;speed=dt*.44}
  else for(const other of fish){
   if(other===f)continue
   const dx=f.x-other.x,dy=f.y-other.y,d=dist(dx,dy)
   if(d<152){x+=dx*(152-d)*.052;y+=(dy||Math.sign(i-other.id)*20)*(152-d)*.055}
  }
  if(a.scare?.t>0&&dist(a.scare.x-f.x,a.scare.y-f.y)<335){
   x=f.x+(f.x<a.scare.x?-400:400);y=f.y+(f.y<a.scare.y?-145:145);speed=dt*.64
  }
  const dx=x-f.x,dy=y-f.y,d=dist(dx,dy)||1
  if(Math.abs(dx)>9)f.dir=Math.sign(dx)
  f.x=limit(f.x+dx*Math.min(1,speed/d),tank?255:135,tank?1281:1401)
  f.y=limit(f.y+dy*Math.min(1,speed/d),tank?309:256,tank?646:714)
  f.joy=Math.max(0,f.joy-dt)
  if(meal&&dist(meal.x-f.x,meal.y-f.y)<77){
   meal.life=0;f.joy=1460;burst(meal.x,meal.y,'♥',4);talk(14)
  }
  if(p?.moved&&(p.fish===f||p.catchFish===f))continue
  const w=kind===1?146:177
  oval(f.x,f.y+57,w*.41,15,'#13649133')
  pondToy(kind,f.x,f.y,w,f.dir,.095*Math.sin(t*5+i)+.3*dy/d*f.dir)
  if(f.joy)label('♥',f.x,f.y-86,50,'#ff4774')
 }
 a.food=a.food.filter(m=>m.life>0)
 for(const b of a.bubbles){b.y-=dt*.047;if(edition>=66)musicBubble(b);else lakeBubble(b.x,b.y,b.s)}
 a.bubbles=a.bubbles.filter(b=>b.y>198)
 if(!fish.length)pondToy(tank?6:7,768,468,227,1,.12*Math.sin(t))
 if(edition>=65&&p?.moved&&p.fish)drawSwimmer(p.fish,p.x,p.y)
 else if(p?.moved&&p.fish)pondToy(p.fish.id%3,p.x,p.y,167,p.fish.dir)
 if(p?.moved&&p.decoration)pondToy(p.decoration[0],p.x,p.y,183)
}
function duckLake(a,dt){
 const m=a.mama,b=a.boat,t=a.time*.003,p=drag
 a.rain=Math.max(0,a.rain-dt)
 if(p?.task!=='mama'){
  m.x+=dt*.092*m.dir
  if(m.x>1375)m.dir=-1;else if(m.x<155)m.dir=1
 }
 waterRing(m.x,m.y+68,117,.8);pondToy(3,m.x,m.y,201,m.dir,.04*Math.sin(t),.81)
 if(edition>=64)spaceDucks(a,dt)
 let lead=m
 for(const [i,d] of a.ducks.entries()){
  if(d.seat||p?.duck===d&&p.moved)continue
  const dx=lead.x-d.x,dy=lead.y-d.y,l=dist(dx,dy)||1
  const step=limit(l-(lead===m?162:115),0,dt*.305)
  d.x+=dx*step/l;d.y+=dy*step/l
  if(Math.abs(dx)>20)d.dir=Math.sign(dx)
  waterRing(d.x,d.y+49,67,.72);pondToy(4,d.x,d.y+7*Math.sin(t*2+i),103,d.dir,.08*Math.cos(t+i),.81)
  lead=d
 }
 a.smile=Math.max(0,(a.smile||0)-dt)
 if(a.night&&!a.light&&!a.destination&&a.path.length){
  a.destination=a.path.shift()
  if(Math.abs(a.destination[0]-b.x)>6)b.dir=Math.sign(a.destination[0]-b.x)
 }
 if(a.destination){
  const dx=a.destination[0]-b.x,dy=a.destination[1]-b.y,d=dist(dx,dy)
  if(d<2){
   a.destination=null
   if(a.night&&!a.path.length){a.smile=1550;burst(b.x,b.y-147,'✦',10);talk(389,true)}
  }
  else{
   const u=Math.min(1,dt*.46/d)
   b.x+=u*dx;b.y+=u*dy
   if(Math.floor(a.time/135)!==Math.floor((a.time-dt)/135))ripple(a,b.x-b.dir*178,b.y+81)
  }
 }
 const x=b.x,y=b.y+7*Math.sin(t)
 waterRing(x,y+87,244,.7)
 if(a.hat||a.smile>0){
  c.save();c.translate(x,y-125)
  if(a.who===2)partyDress(2,277)
  else if(a.who===1)quadrant(bunnyArt,1,0,0,269)
  else cell(flavors,2,0,0,270)
  c.restore()
 }else if(a.who===2)styledDoll(x,y-125,277);else toy(a.who,x,y-125,277)
 for(const d of a.ducks)if(d.seat){
  const seat=d.seat
  d.x=x+[0,-132,132,-183,183,-79,79,0][seat]
  d.y=y+[0,-94,-94,-82,-82,-73,-73,-253][seat]
  if(!(p?.duck===d&&p.moved))pondToy(4,d.x,d.y,seat===7?94:71,d.x<x?1:-1,0,.81)
 }
 pondToy(5,x,y+39,476,b.dir,.027*Math.sin(t))
 if(p?.duck&&p.moved)pondToy(4,p.x,p.y-34,130)
 if(a.rain){
  rr(0,0,1536,797,0,'#36467a26')
  for(let i=0;i<81;i++)rr(i*397%1536,(a.time*.52+i*97)%760,5,22,3,'#eefeffb0')
  if(Math.floor(a.time/114)!==Math.floor((a.time-dt)/114))ripple(a,203+(a.time*81)%1102,345+(a.time*73)%395)
 }
}
function pondScene(r,dt){
 const a=r.pond,p=drag
 a.time+=dt
 c.drawImage(lakeArt,0,0,1536,1024)
 if(a.mode===3&&a.night)twilight(a)
 for(const q of a.rings){q.age+=dt;waterRing(q.x,q.y,11+q.age*.22,limit(1-q.age/777))}
 a.rings=a.rings.filter(q=>q.age<777)
 if(a.mode===3){
  duckLake(a,dt)
  if(a.night)fireflies(a)
  if(edition>=64)lightSwitch(a)
 }
 else swimPond(a,dt)
 if(edition>=66&&a.mode===1)playSchool(a,dt)
 for(let i=1;i<=pondPages;i++){
  const x=pondTab(i)
  chip(x,99,73,i===a.mode?'#ffcd52':'#fff6dd')
  pondToy([0,0,7,5][i],x,99,117)
 }
 pondTools(a).forEach((k,i)=>{
  const x=pondSlot(a,i)
  shadow(x,973,83)
  if(k==='bubble')chip(x,904,76,'#3eabca')
  pondTool(a,k,x,904,154)
 })
 if(p?.task==='dock'&&p.moved&&p.item!==undefined){
  if(p.catchFish)pondToy(p.catchFish.id%3,p.x,p.y,120)
  pondTool(a,p.item,p.x+(p.item===6?37:0),p.y,194)
 }
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60)
 chip(300,68,54);sprite(1,300,66,87)
 c.save();c.translate(1427,87);c.scale(.7,.7);c.translate(-1378,-127);houseBadge();c.restore()
}
