const dayPics=['@kittenacts','@catkit','@catroom'].map(src=>{const pic=new Image();pic.src=src;return pic})
function dayTabX(i){return 768+(i-Math.min(3,edition-69)/2)*156}
function daySwitch(g,mode){
 const d=g.day??={bowl:[],floor:[],chew:0,tip:0,cat:460,face:1,jump:0,toy:null,night:false,cover:false,rest:0,peek:0,stars:[],hum:0}
 d.mode=mode
 talk([390,406,412,418][mode],true)
}
function dayTabs(mode){
 for(let i=0;i<=Math.min(3,edition-69);i++){
  const x=dayTabX(i)
  if(i===mode)oval(x,71,65,65,'#ffab50')
  chip(x,71,56,i===mode?'#fff4b1':'#fffaef')
  if(i)dayItem([0,0,3,6][i],x,71,99)
  else kittyProp(0,x,71,94)
 }
}
function dayDown(d,x,y){
 const at=(a,b,w,h=w)=>dist((x-a)/w,(y-b)/h)<1
 if(d.mode===1){
  if(at(768,696,196,103))return 'dish'
  drag.loose=d.floor.find(m=>at(m.x,m.y,76))
  if(drag.loose||at(513,900,145,116)||at(1023,900,145,116)){
   drag.food=drag.loose?.i??(x<768?1:2);return 'snack'
  }
  if(at(768,422,246,277))return 'beg'
 }
 if(d.mode===2){
  if(edition>=169){const task=trailControl(d,x,y);if(task)return task}
  if(y>788&&Math.abs(x-768)<493)drag.kind=limit(Math.round((x-768)/330)+1,0,2)
  else if(d.toy&&at(d.toy.x,d.toy.y,110))drag.kind=d.toy.kind
  else if(at(d.cat,552,190,200))return 'leap'
  else if(y>150)drag.kind=d.toy?.kind??0
  else return 'none'
  return 'toy'
 }
 if(d.mode===3){
  if(at(1230,868,150,149))return 'lamp'
  if(at(300,885,170,135)||d.cover&&at(907,608,231,140))return 'quilt'
  if(at(768,560,405,206))return 'pat'
  if(y>142)return 'spark'
 }
 return 'none'
}
function dayMove(d,p,x,y){
 if(p.task==='toy'&&p.moved){
  if(edition>=169)traceToy(p,x,y)
  const ms=Math.max(16,now()-(p.when??p.t))
  p.speed=limit((x-p.x)/ms,-1.45,1.45)
  p.when=now()
 }
}
function dayFeed(d,meal,x,y){
 d.bites=meal;d.from=[x,y];d.chew=1760
 talk(new Set(meal).size>1?409:406+meal[0],true)
 burst(930,362,'♥',5)
}
function dayUp(d,p){
 const {task,x,y,moved}=p
 if(edition>=169&&d.mode===2&&routeToy(d,p))return
 const near=dist((x-768)/260,(y-402)/232)<1
 if(task==='snack'){
  if(p.loose)d.floor=d.floor.filter(m=>m!==p.loose)
  if(moved&&near||!moved&&p.loose)dayFeed(d,[p.food],x,y)
  else{
   if(d.bowl.length>=6)d.bowl.shift()
   d.bowl.push(p.food);burst(768,669,'✦',3)
   talk(new Set(d.bowl).size>1?409:406+p.food,true)
  }
 }
 if(task==='dish'||task==='beg'){
  if(!d.bowl.length){d.ask=1030;talk(411,true);return}
  if(task==='dish'&&moved&&!near){
   d.tip=750
   for(const i of d.bowl.splice(0)){
    if(d.floor.length===6)d.floor.shift()
    const j=[0,1,2,3,4,5].find(n=>!d.floor.some(m=>m.j===n))
    d.floor.push({i,j,x:768+(j%2?1:-1)*(307+Math.floor(j/2)*124),y:679-48*(j%3===2)})
   }
   talk(410,true)
  }else dayFeed(d,d.bowl.splice(0),768,641)
 }
 if(task==='leap'){d.jump=620;talk(417,true)}
 if(task==='toy'){
  const k=p.kind,fromShelf=p.y0>788
  const u=moved||!fromShelf?limit(x,110,1426):d.cat<768?1110:426
  const v=moved||!fromShelf?limit(y,242,672):409
  d.toy={kind:k,x:u,y:v,vx:moved&&now()-p.when<150?p.speed*.68:0,vy:-.32,age:0}
  talk(413+k,true)
 }
 if(task==='quilt'){
  d.cover=moved?y<761&&Math.abs(x-768)<467:!d.cover
  if(d.cover){talk(419,true);burst(890,566,'♥',5)}
  else d.peek=1360
 }
 if(task==='lamp'){
  d.dreamTime=0
  d.night=!d.night;d.rest=0;d.peek=0;d.hum=0
  talk(d.night?(edition>=175&&(street().kitTrail||d.path)?667:420):421,true)
 }
 if(task==='pat'){
  d.peek=1270;burst(611,438,'♥',4);talk(d.night?423:418,true)
 }
 if(task==='spark'){
  d.stars.push({x,y,t:0})
  if(d.stars.length>10)d.stars.shift()
  if(edition>=175&&d.night&&(street().kitTrail||d.path)&&y<330){d.dreamTime=0;talk(668,true)}else talk(422)
  burst(x,y,'★',5)
 }
}
function dayMeal(d,t,dt){
 const p=drag
 d.chew=Math.max(0,d.chew-dt);d.ask=Math.max(0,(d.ask||0)-dt);d.tip=Math.max(0,d.tip-dt)
 const a=1760-d.chew
 shadow(768,682,220)
 if(d.chew){
  const crunchy=d.bites.includes(1)
  const pose=a<380?0:a>1170?2:crunchy&&Math.floor(a/152)%2?0:1
  dayAct(pose,768,427+Math.sin(a*.03)*6,534)
  if(a<410){
   const f=1-(1-a/410)**2
   dayBite(d.bites[0],768+(d.from[0]-768)*(1-f),416+(d.from[1]-416)*(1-f)-65*Math.sin(f*Math.PI),110-f*82)
  }
 }else if(p?.task==='snack'&&p.y<600||d.ask)dayAct(0,768,425,534)
 else kittyPose(0,768,426+3*Math.sin(t),534)
 for(const m of d.floor)if(p?.loose!==m)dayBite(m.i,m.x,m.y,110)
 const move=p?.task==='dish'&&p.moved
 const x=move?p.x:768,y=move?p.y:696
 shadow(768,759,170)
 dayItem(0,x,y,338,d.tip?1.2*Math.sin(d.tip/750*Math.PI):0)
 d.bowl.forEach((i,j)=>dayBite(i,x+((j%3)-1)*77,y-59-43*Math.floor(j/3),96))
 for(const i of [1,2]){
  const u=i===1?513:1023
  shadow(u,978,112);dayItem(i,u,896,203)
 }
 if(p?.task==='snack'&&p.moved)dayBite(p.food,p.x,p.y-29,134)
}
function dayBite(i,x,y,w){
 if(i===1)dayItem(1,x,y,w)
 else for(let j=0;j<5;j++){
  const u=x+(j%3-1)*w*.23+(j>2?w*.11:0),v=y+(j>2?-1:1)*w*.09
  oval(u,v,w*.168,w*.145,'#ad5849');oval(u,v-5,w*.16,w*.13,'#ed9275')
  oval(u-4,v-8,w*.07,w*.03,'#ffd3a8')
 }
}
function dayChase(d,t,dt){
 const p=drag,held=p?.task==='toy'&&p.moved
 d.jump=Math.max(0,d.jump-dt)
 if(held)d.toy={kind:p.kind,x:limit(p.x,95,1441),y:limit(p.y,222,690),age:0,vx:0,vy:0}
 if(edition>=169)animateTrail(d,p,dt)
 const b=d.toy
 let walking=false
 if(b&&!b.caught){
  if(!held&&b.age===0&&b.y>685)b.y=685
  if(!held&&!d.run){
   b.age+=dt
   if(b.kind===2)b.y+=(447+103*Math.sin(b.age*.005)-b.y)*(1-Math.exp(-dt*.007))
   else{
    b.vy+=dt*.002;b.y+=b.vy*dt
    if(b.y>671){b.y=671;b.vy=b.vy>.19?-b.vy*(b.kind ? .24 : .59):0}
   }
   if(b.kind===1&&b.age<1170)b.vx=.45*(b.x>d.cat?1:-1)
   b.x+=b.vx*dt;b.vx*=Math.exp(-dt*.002)
   if(b.x<100||b.x>1436){b.x=limit(b.x,100,1436);b.vx*=-.74}
  }
  const dx=b.x-d.cat
  if(Math.abs(dx)>67)d.face=Math.sign(dx)
  if(Math.abs(dx)>155){
   d.cat+=d.face*Math.min(Math.abs(dx)-155,dt*(d.jump ? .95 : .59))
   walking=true
  }
  if(Math.abs(dx)<315&&!d.jump){
   d.lift=limit(620-b.y,94,305);d.jump=620
  }
  if(d.jump>0&&d.jump<380&&Math.abs(dx)<204&&!held&&!d.run&&b.age>240){
   b.caught=true;burst(b.x,b.y,'★',7);talk(b.trail?663:416,true)
  }
 }
 d.cat=limit(d.cat,212,1324)
 const h=Math.sin(d.jump/620*Math.PI)
 const x=d.cat,y=707-h*(d.lift||177)
 shadow(x,705,177-66*h)
 c.save();c.translate(x,y);c.scale(d.face,1)
 const pose=d.jump?4:walking&&Math.sin(t*2.9)>-.41?5:3
 dayAct(pose,0,0,442,true)
 c.restore()
 if(b){
  if(b.caught){b.x=x+d.face*155;b.y=y-(d.jump?160:47)}
  if(!b.caught)shadow(b.x,721,61)
  dayItem(3+b.kind,b.x,b.y, b.kind===2?186:145,b.kind===0&&!b.caught?b.x/73:Math.sin(t)*.1)
 }
 for(let i=0;i<3;i++){
  const u=438+i*330
  shadow(u,980,96);dayItem(3+i,u,891,199)
 }
 if(edition>=169)trailButtons(d)
}
function dayPurr(){
 if(!soundContext||S.muted||S.paused||document.hidden)return
 const ctx=soundContext,v=ctx.createGain(),osc=ctx.createOscillator(),t=ctx.currentTime
 osc.frequency.value=93;osc.type='triangle'
 osc.connect(v);v.connect(ctx.destination)
 for(let j=0;j<15;j++){
  const a=t+j*.044
  v.gain.setValueAtTime(0,a)
  v.gain.linearRampToValueAtTime(.074*Math.sin((j+1)/16*Math.PI),a+.016)
  v.gain.linearRampToValueAtTime(0,a+.043)
 }
 osc.start(t);osc.stop(t+.67)
}
function dayBed(d,t,dt){
 d.peek=Math.max(0,d.peek-dt)
 d.rest+=dt
 const asleep=d.night&&!d.peek&&d.rest>1510
 if(asleep&&dt){
  d.hum-=dt
  if(d.hum<=0){dayPurr();d.hum=2340}
 }
 if(d.night){
  rr(0,0,1536,1024,0,'#232557b8')
  if(edition>=175)dreamPath(d,dt)
  for(let j=0;j<14;j++)label('✦',106+j*101,181+(j*113)%218,32+13*Math.sin(t+j),'#fff6c2')
 }
 for(const s of d.stars){
  s.t+=dt
  label('★',s.x,s.y-s.t*.085,62-49*s.t/3000,'#ffdb57')
 }
 d.stars=d.stars.filter(s=>s.t<3000)
 shadow(768,756,395)
 dayItem(6,768,535,740)
 dayAct(d.peek?8:asleep?7:d.rest<1500?6:8,768,508+5*Math.sin(t*.55),658)
 const moving=drag?.task==='quilt'&&drag.moved
 if(!moving){
  if(d.cover)dayQuilt(4*Math.sin(t*.55))
  else dayItem(7,300,876,262)
 }
 if(d.night)rr(0,330,1536,694,0,dayShade())
 if(asleep){
  for(let j=0;j<3;j++){
   const u=(t*.11+j/3)%1
   label('z',532+63*u,393-u*154,24+34*u,'#fff9dc')
  }
 }
 if(!d.night){
  const glow=c.createRadialGradient(1230,811,15,1230,811,229)
  glow.addColorStop(0,'#fff7a7');glow.addColorStop(1,'#ffe29500');oval(1230,811,229,229,glow)
 }
 c.save();if(d.night)c.filter='brightness(65%)';dayItem(8,1230,852,242);c.restore()
 if(moving)dayItem(7,drag.x,drag.y,375)
}
function dayQuilt(rise){
 c.save();c.translate(0,rise)
 c.beginPath()
 c.moveTo(682,666);c.bezierCurveTo(773,597,758,453,859,406)
 c.bezierCurveTo(930,373,1052,402,1084,489)
 c.bezierCurveTo(1102,546,1080,614,1121,676)
 c.bezierCurveTo(1059,737,954,673,874,703)
 c.quadraticCurveTo(759,733,682,666)
 c.closePath()
 const silk=c.createLinearGradient(0,394,0,717)
 for(const [p,color] of [[0,'#d2edff'],[.38,'#99cbef'],[.78,'#75a5d8'],[1,'#5186be']])silk.addColorStop(p,color)
 c.shadowColor='#552c5766';c.shadowBlur=15;c.shadowOffsetY=9;c.fillStyle=silk;c.fill()
 c.shadowColor='transparent';c.lineWidth=13;c.strokeStyle='#f8e6cf';c.stroke()
 c.clip()
 c.lineWidth=3;c.strokeStyle='#ffffff47'
 for(let i=-6;i<7;i++){
  c.beginPath();c.moveTo(890+i*89,380);c.lineTo(1250+i*89,740)
  c.moveTo(890+i*89,380);c.lineTo(530+i*89,740);c.stroke()
 }
 for(const [x,y,s] of [[871,465,45],[995,477,60],[837,562,55],[949,589,39],[1044,569,41],[782,644,39],[895,653,48],[1035,651,52]]){
  label('★',x,y+4,s,'#b99260');label('★',x,y,s,'#ffe595')
 }
 c.beginPath();c.moveTo(688,680);c.bezierCurveTo(796,595,766,453,892,397)
 c.strokeStyle='#ffefdb';c.lineWidth=31;c.stroke()
 c.lineWidth=3;c.setLineDash([7,7]);c.strokeStyle='#d0a788';c.stroke()
 c.restore()
}
function dayShade(){
 const g=c.createLinearGradient(0,330,0,760)
 g.addColorStop(0,'#241e6700');g.addColorStop(1,'#241e674b');return g
}
function dayScene(r,dt){
 const d=r.kitty.day,t=r.age*.005
 c.drawImage(dayPics[2],0,0,1536,1024)
 if(d.mode===1)dayMeal(d,t,dt)
 if(d.mode===2)dayChase(d,t,dt)
 if(d.mode===3)dayBed(d,t,dt)
 dayTabs(d.mode)
 chip(1444,81,60);polishBottle(1,1444,81,.72)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}
function dayAct(i,x,y,size,feet=false){
 const [u,v,w,h]=[[52,24,315,383],[470,24,315,383],[888,24,315,383],[6,481,396,310],[424,441,418,346],[854,449,394,347],[0,904,415,259],[418,917,407,246],[830,907,419,256]][i]
 const s=size/(i<3?h:w)
 c.drawImage(dayPics[0],u,v,w,h,x-w*s/2,y-h*s*(feet?1:.5),w*s,h*s)
}
function dayItem(i,x,y,size,a=0){
 const [u,v,w,h]=[[31,114,381,277],[448,142,342,215],[878,29,322,381],[49,476,365,312],[433,510,393,270],[866,433,372,376],[4,848,412,357],[419,866,410,328],[867,824,339,385]][i]
 const s=size/Math.max(w,h)
 c.save();c.translate(x,y);c.rotate(a)
 c.drawImage(dayPics[1],u,v,w,h,-w*s/2,-h*s/2,w*s,h*s)
 c.restore()
}
