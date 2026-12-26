const deliveryArt=new Image()
if(edition>=55)deliveryArt.src='@delivery'
const barnArt=new Image(),barnKit=new Image()
barnArt.src='@stable';barnKit.src='@barnkit'
const barnBoxes=[[17,9,406,422],[440,0,360,434],[850,17,368,412],[9,442,418,399],[432,435,381,406],[846,432,368,387],[1,875,404,354],[408,869,409,371],[819,822,435,432]]
const barnCount=edition===53?2:edition===54?4:Math.min(8,Math.max(5,edition-52))
function farmToy(i,x,y,w,angle=0){
 const [a,b,u,v]=barnBoxes[i]
 c.save();c.translate(x,y);c.rotate(angle)
 c.drawImage(barnKit,a,b,u,v,-w/2,-w*v/u/2,w,w*v/u);c.restore()
}
function icePop(x,y,w,flavors,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(w/100,w/100)
 rr(-11,49,22,85,10,'#d99457','#ffe5ac',4)
 rr(-51,-78,102,158,42,'#f9f3cd','#fff7ea',6)
 c.save();c.clip()
 flavors.forEach((k,i)=>{
  const h=160/flavors.length
  rr(-51,80-(i+1)*h,102,h+1,0,['#f5ece3','#ff697a','#ffda58','#9074dc','#fff7d4','#e6ac53','#dbbe83','#e7c59c','#f29958','#fee9c7','#884727'][k])
 })
 rr(-36,-51,13,90,7,'#ffffff8c');oval(0,-60,17,6,'#ffffff8c')
 c.restore();c.restore()
}
function barnX(i){return 768+(i-(barnCount-1)/2)*178}
function barnMenu(x,y){
 if(Math.abs(y-724)>63)return -1
 for(let i=0;i<barnCount;i++)if(Math.abs(x-barnX(i))<78)return i
 return -1
}
function drawBarnMenu(r){
 for(let i=0;i<barnCount;i++){
  const x=barnX(i),y=724
  chip(x,y,62,r.room===i+1?'#ffd15c':'#fff7dd')
  if(i>=5)petal([0,8,4][i-5],x,y,105)
  else if(i===3)icePop(x,y-9,47,[1,4,3],.25)
  else farmToy([0,2,8,0,3][i],x,y,100)
 }
}
function newMud(){return [[-123,90],[100,46],[58,171],[-48,156],[-116,-60],[132,-43]]}
function visitBarn(r,n){
 r.barn??={mud:newMud(),chicks:0,crack:0,grain:0,turn:0,fruit:[],ice:0,who:2,cargo:[],orders:0,truck:366}
 fx=[];r.room=n;r.flight=[];r.rain=0;r.shake=0
 const a=r.barn
 if(edition>=56)wakeBarn(r)
 a.food=a.wave=a.hop=a.love=a.flour=a.wiggle=a.chill=a.splash=0
 if(n>=6)return enterGarden(r)
 talk([350,321,328,332,336,344][n],true)
}
function trayItems(n){
 return [[],['brush','mud','wheat','milk'],['nest','wheat','egg','music'],['wheat','mill','flour','dust'],[1,2,3,4,10,'freeze'],[]][n]
}
function trayX(n,i){return 133+1030*(i+.5)/trayItems(n).length}
function barnDown(r,x,y){
 const n=r.room,a=r.barn
 if(dist(x-300,y-68)<69)return 'yard'
 if(dist(x-1427,y-87)<77)return 'barnExit'
 const menu=barnMenu(x,y)
 if(menu>=0){drag.room=menu+1;return 'visit'}
 if(dist(x-1383,y-878)<130)return 'cart'
 if(n>=6)return gardenDown(r,x,y)
 if(n===5)return courierDown(a,x,y)
 if(y>788){
  const i=trayItems(n).findIndex((v,i)=>Math.abs(x-trayX(n,i))<Math.min(130,517/trayItems(n).length))
  if(i<0)return 'none'
  drag.tool=trayItems(n)[i];return 'tray'
 }
 if(n===1&&dist(x-(a.cx??765),y-402)<298)return 'animal'
 if(n===2){
  drag.chick=Array.from({length:a.chicks},(_,i)=>i).find(i=>dist(x-(a.flock?.[i]?.x??eggX(i)),y-(a.flock?.[i]?.y??583))<80)
  if(drag.chick!==undefined)return 'chick'
  if(x>850&&y>310)return 'hatch'
  return 'animal'
 }
 if(n===3){
  if(x>1086&&y>439)return 'takeFlour'
  if(x>804)return 'crank'
  return 'grind'
 }
 if(n===4){
  if(x>960&&y>163)return 'customer'
  if(x<425)return 'popUndo'
  if(a.ice===1)return 'servePop'
  return 'blend'
 }
 return 'none'
}
function eggX(i){return 235+152*i}
function scrubBarn(r,p,x,y){
 const a=r.barn
 const before=a.mud.length
 a.mud=a.mud.filter(([u,v])=>dist(x-(a.cx??768)-u*(a.face??1),y-394-v-(a.pose===6?68:0))>101)
 if(a.mud.length!==before){
  p.cleaned=true;burst(x,y,'✦',3)
  if(!a.mud.length){a.love=1550;talk(324,true)}
 }
}
function millTurn(a,amount){
 if(!a.grain){a.grain=1;talk(333,true)}
 if(a.turn>=1)return
 a.turn=Math.min(1,a.turn+amount)
 if(a.turn>=1){a.flour=1200;burst(1205,518,'✦',9);talk(335,true)}
}
function barnMove(r,p,x,y){
 if(r.room>=6)return gardenMove(r,p,x,y)
 if(!p.moved)return
 const a=r.barn,d=dist(x-p.x,y-p.y)
 if(p.task==='tray'&&p.tool==='brush'){
  const n=Math.max(1,Math.ceil(d/32))
  for(let j=1;j<=n;j++)scrubBarn(r,p,p.x+(x-p.x)*j/n,p.y+(y-p.y)*j/n)
 }
 if(p.task==='crank'&&d>0){
  const delta=Math.atan2(y-373,x-961)-Math.atan2(p.y-373,p.x-961)
  millTurn(a,Math.min(.26,Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)))/6.28))
 }
 if(p.task==='animal'&&d>1)a.hop=390
 if(p.task==='blend'&&a.fruit.length&&d>0)a.wiggle=500
 if(p.task==='drive')a.truck=limit(x,344,1230)
}
function hatchEgg(a){
 a.crack++
 if(a.crack===3){
  a.crack=0;a.chicks=Math.min(6,a.chicks+1);a.hop=1000
  burst(eggX(a.chicks-1),537,'♥',6);talk(329,true)
 }else{a.wiggle=560;talk(328,true)}
}
function freezePop(a){
 if(!a.fruit.length){talk(337,true);return}
 if(!a.ice){a.ice=.01;talk(339,true);burst(709,383,'❄',10)}
}
function servePop(a){
 if(a.ice!==1)return
 a.flavor=a.fruit.every(k=>k===4)?4:a.fruit.includes(2)?2:a.fruit.includes(3)?3:a.fruit.includes(10)?10:1
 a.chill=2450;a.fruit=[];a.ice=0
 talk(a.flavor===4?340:a.flavor===2?341:a.flavor===3?343:a.flavor===10?70:342,true,a.who)
 burst(1190,269,'❄',10)
}
function barnUp(r,p){
 const {x,y,moved,task,tool}=p,a=r.barn,n=r.room
 if(task==='visit')return visitBarn(r,p.room)
 if(task==='yard')return visitBarn(r,0)
 if(task==='barnExit'||task==='cart'){
  goNest();tasting.zone=1;talk(315,true);return
 }
 if(n>=6)return gardenUp(r,p)
 if(n===5)return courierUp(r,p)
 if(task==='none')return
 if(edition>=56&&n<=2)reactBarn(r,p)
 if(task==='animal'){
  a.hop=970;a.love=900;talk(moved?327:n===1?325:328,true)
  if(n===2&&!moved)hatchEgg(a)
 }else if(task==='chick'){
  a.follow=p.chick;a.hop=1300;talk(330,true)
 }else if(task==='hatch')hatchEgg(a)
 else if(task==='takeFlour'||tool==='flour'){
  if(a.turn>=1){
   if(collectFarm(r,6,1188,523)){a.grain=a.turn=0;save()}
  }else millTurn(a,.36)
 }else if(task==='grind'||task==='crank'||tool==='mill'){
  if(!moved||task!=='crank'){if(a.grain&&a.turn<.64)talk(334,true);millTurn(a,.36)}
 }else if(task==='customer'){
  if(a.ice===1)servePop(a)
  else {a.who=(a.who+1)%3;a.chill=0;talk(349,true)}
 }else if(task==='popUndo'){
  a.ice=0;a.fruit.pop()
 }else if(task==='blend'||tool==='freeze')freezePop(a)
 else if(task==='servePop'&&(!moved||x>=928))servePop(a)
 else if(task==='tray'){
  if(tool==='brush'){
   if(!moved&&a.mud.length){a.mud.splice(0,2);talk(a.mud.length?322:324,true)}
   if(!a.mud.length)a.love=1600
  }else if(tool==='mud'){
   a.mud=newMud();a.hop=670;talk(323,true)
  }else if(tool==='wheat'){
   if(n===3){if(a.turn<1)a.grain=1;talk(333,true)}
   else{a.love=1260;a.hop=930;a.food=995;talk(326,true)}
  }else if(tool==='nest')hatchEgg(a)
  else if(tool==='music'){a.hop=2200;talk(330,true)}
  else if(tool==='egg'||tool==='milk'){
   if(collectFarm(r,tool==='egg'?5:4,x,y)){a.love=940;save()}
  }else if(tool==='dust'){a.flour=1800;a.wiggle=1200;talk(334,true)}
  else if(typeof tool==='number'&&(!moved||dist(x-671,y-408)<283)){
   if(a.ice||a.fruit.length===6){a.fruit=[];a.ice=0}
   a.fruit.push(tool);a.wiggle=620;talk(tool===4?338:phrase[tool],true)
  }
 }
}
function barnTool(k,x,y,w=145){
 const id={brush:6,wheat:4,milk:5,nest:7,mill:8}
 if(id[k]!==undefined)farmToy(id[k],x,y,w)
 else if(typeof k==='number')sprite(k,x,y,w*.88)
 else if(k==='egg'||k==='flour')sprite(k==='egg'?5:6,x,y,w)
 else if(k==='mud'){
  oval(x,y+29,w*.49,27,'#824933')
  for(let i=0;i<5;i++)oval(x+38*Math.sin(i*4),y-13*Math.cos(i),25,22,'#a55c3a')
 }else{
  chip(x,y,w*.42,k==='freeze'?'#52aae0':'#ed9976')
  label(k==='freeze'?'❄':k==='dust'?'✦':'♫',x,y,w*.57,'white')
 }
}
function barnScene(r,dt){
 const a=r.barn,n=r.room,p=drag
 r.age+=dt;r.shake=Math.max(0,r.shake-dt)
 for(const k of ['hop','wiggle','flour','food','love','chill','wave'])a[k]=Math.max(0,(a[k]||0)-dt)
 const t=r.age*.005,bob=6*Math.sin(t)+Math.abs(Math.sin(a.hop*.01))*Math.min(40,a.hop*.08)
 if(n>=6)gardenScene(r,dt)
 else c.drawImage(barnArt,0,0,1536,1024)
 if(edition>=56&&n<=2)liveBarn(r,dt)
 else if(n===1){
  shadow(768,639,260)
  farmToy(0,768,394-bob,472,.028*Math.sin(t))
  for(const [x,y] of a.mud){
   oval(768+x,394+y-bob,30,24,'#804323e8');oval(750+x,408+y-bob,16,15,'#995734')
   oval(800+x,375+y-bob,8,8,'#874627')
  }
  if(a.food)farmToy(4,768,435,110*a.food/990)
 }else if(n===2){
  shadow(503,562,211);farmToy(1,503,364-bob,324)
  farmToy(7,1043+10*Math.sin(a.wiggle*.03),440,318)
  if(a.crack){
   c.beginPath();c.moveTo(1038,312);c.lineTo(1054,337);c.lineTo(1039,353)
   if(a.crack===2){c.lineTo(1060,372);c.lineTo(1044,396)}
   c.strokeStyle='#925534';c.lineWidth=6;c.stroke()
  }
  for(let i=0;i<a.chicks;i++){
   const held=p?.task==='chick'&&p.chick===i&&p.moved
   const x=held?p.x:eggX(i)+(a.follow===i?Math.sin(t)*24:0),y=held?p.y:582-31*Math.abs(Math.sin(t+i))*(a.hop?2:.3)
   farmToy(2,x,y,113,.12*Math.sin(t+i))
   if(a.follow===i)label('♥',x,y-81,40,'#f15d61')
  }
  if(a.food)for(let i=0;i<24;i++)oval(226+i*32,631+13*Math.cos(i),9,5,'#ffd355')
 }else if(n===3){
  shadow(742,649,341)
  farmToy(8,733+12*Math.sin(a.wiggle*.02),399,472)
  if(a.grain&&a.turn<1)farmToy(4,649,182,148*(1-a.turn*.55))
  chip(965,377,101,'#ffefcd')
  c.save();c.translate(965,377);c.rotate(a.turn*2*pi)
  rr(-14,-87,28,98,11,'#bd8350');oval(0,0,27,27,'#854f36')
  oval(0,-78,36,36,'#d54232');oval(-6,-89,15,9,'#ffb296');c.restore()
  rr(501,639,510,24,12,'#91603d')
  if(a.turn)rr(501,639,510*a.turn,24,12,'#ffe390')
  if(a.turn>=1){chip(1220,525,122);sprite(6,1220,525,200)}
  if(a.flour)for(let i=0;i<51;i++)oval(720+280*Math.sin(i*7),610-(r.age*.22+i*47)%360,6+i%11,6+i%11,'#fffdf0cd')
 }else if(n===4){
  if(a.ice&&a.ice<1)a.ice=Math.min(1,a.ice+dt/1180)
  icon('undo',282,417,72)
  shadow(675,616,164)
  const carry=p?.task==='servePop'&&p.moved
  icePop(carry?p.x:675,carry?p.y:350,carry?160:230,a.fruit,.05*Math.sin(a.wiggle*.02))
  if(a.ice)for(let i=0;i<Math.ceil(a.ice*9);i++)label('❄',675+187*Math.sin(i*.698+t*.33),359+198*Math.cos(i*.698+t*.33),44,'#e6ffff')
  shadow(1176,622,223)
  c.save();c.translate(1176+(a.chill?6*Math.sin(t*9):0),405)
  if(!a.chill){if(a.who===2)styledDoll(0,0,428);else toy(a.who,0,0,428)}
  else if(a.who===2)partyDress(({1:2,2:3,3:4,4:2,10:5})[a.flavor],427)
  else if(a.flavor===4)toy(a.who,0,0,427)
  else if(a.flavor===10)quadrant(crumbsPic,2+a.who,0,0,394)
  else if(a.who===1)quadrant(bunnyArt,a.flavor,0,0,405)
  else if(a.flavor===2)cell(tastePic,4,0,0,404)
  else cell(flavors,a.flavor===1?2:5,0,0,405)
  c.restore()
 }else if(n===5)courierScene(r,dt)
 if(a.love)for(let i=0;i<3;i++)label('♥',(n===1?768:501)+126*(i-1),127+22*Math.sin(t+i),54,'#ed4966')
 drawBarnMenu(r)
 if(n<5)trayItems(n).forEach((k,i)=>{
  const x=trayX(n,i)
  shadow(x,959,99)
  if(!(p?.moved&&p.tool===k))barnTool(k,x,880)
 })
 const bx=1380+12*Math.sin(r.shake*.04)
 tool(0,bx,884,231)
 S.basket.slice(-3).forEach((k,i)=>sprite(k,bx-49+i*47,828,72))
 chip(bx+75,932,32,r.shake?'#ffa169':'#fff9dc');label(S.basket.length,bx+75,933,31)
 if(p?.moved&&p.task==='tray')barnTool(p.tool,p.x,p.y,165)
 for(const f of r.flight){
  f.t+=dt;const u=limit(f.t/750)
  sprite(f.k,f.x+(1380-f.x)*u,f.y+(815-f.y)*u-143*Math.sin(pi*u),125-u*47)
 }
 r.flight=r.flight.filter(f=>f.t<750)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60)
 chip(300,68,54);sprite(1,300,66,87)
 c.save();c.translate(1427,87);c.scale(.7,.7);c.translate(-1378,-127);houseBadge();c.restore()
}
function cargoItems(){return S.basket.length?S.basket:[1,2,3,4,5,6]}
function cargoPoint(i){return [130+182*(i%6),846+106*Math.floor(i/6)]}
function courierWish(a){const items=cargoItems();return items[a.orders%items.length]}
function courierDown(a,x,y){
 if(y>=785){
  drag.idx=cargoItems().findIndex((k,i)=>{const [u,v]=cargoPoint(i);return dist(u-x,v-y)<81})
  return drag.idx<0?'none':'load'
 }
 if(y<340)return 'client'
 if(dist(x-a.truck,y-497)<149)return 'drive'
 if(dist(x-a.truck+242,y-490)<133)return 'unload'
 return 'road'
}
function courierUp(r,p){
 const a=r.barn,{task,x,y,moved}=p
 if(task==='load'){
  if(moved&&dist(x-a.truck+147,y-488)>328)return
  if(a.cargo.length===5){talk(314,true);return}
  const k=cargoItems()[p.idx];a.cargo.push(k);talk(phrase[k],true)
 }else if(task==='unload'){
  a.cargo.pop();talk(345,true)
 }else if(task==='drive'||task==='road'){
  if(!a.cargo.length){a.truck=350;talk(345,true);return}
  if(!moved)a.truck=task==='drive'?1230:limit(x,344,1230)
  if(a.truck>1030){
   const accepted=a.cargo.includes(courierWish(a))
   a.wave=1900;a.orders++;a.parcel=a.cargo.slice();a.cargo=[];a.truck=350
   burst(1230,302,accepted?'♥':'✦',accepted?14:6);talk(accepted?348:347,true,(a.orders+2)%3)
  }else talk(346,true)
 }else if(task==='client')talk(phrase[courierWish(a)],true)
}
function courierScene(r,dt){
 const a=r.barn,p=drag,x=a.truck,t=r.age*.007
 c.drawImage(deliveryArt,0,0,1536,1024)
 if(a.wave&&a.parcel){
  const f=limit((1900-a.wave)/900)
  a.parcel.forEach((k,i)=>sprite(k,881+52*i+165*f,466-158*f-100*Math.sin(pi*f),78))
 }
 const who=(a.orders+(a.wave?2:0))%3
 const y=263-22*Math.abs(Math.sin(a.wave*.01))
 if(who===2)styledDoll(1214,y,292);else toy(who,1214,y,292)
 chip(943,215,98)
 if(a.wave)label('♥',943,211,99,'#f14663');else sprite(courierWish(a),943,215,134)
 if(a.cargo.length)label('➜',1277,492,85+8*Math.sin(t),'#fffbdb')
 shadow(x,620,175)
 rr(x-292,520,246,18,9,'#8d5834')
 for(const u of [-280,-164]){oval(x+u,561,39,39,'#4e382c');oval(x+u,561,21,21,'#ffcb64')}
 a.cargo.forEach((k,i)=>sprite(k,x-287+i%3*63,466-63*Math.floor(i/3),97))
 rr(x-331,474,221,67,14,'#b77337','#854727',5)
 for(let i=0;i<4;i++)rr(x-313+54*i,482,13,50,5,'#efb45a')
 farmToy(3,x,487,268,.018*Math.sin(t))
 cargoItems().forEach((k,i)=>{const [u,v]=cargoPoint(i);sprite(k,u,v,105)})
 if(p?.task==='load'&&p.moved&&p.idx>=0)sprite(cargoItems()[p.idx],p.x,p.y,133)
}
