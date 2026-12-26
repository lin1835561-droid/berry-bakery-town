// Pizza kitchen. Food positions are local to the baking stone, also used for slices and recipe thumbnails.
const pieY=579,pieX=768
function pieBase(){return {roll:0,sauce:[],cheese:[],bits:[]}}
function validPizzaBook(book){
 return Array.isArray(book)&&book.length<=6&&book.every(b=>b&&Number.isFinite(b.roll)&&b.roll>=0&&b.roll<=1&&
  ['sauce','cheese','bits'].every((key,j)=>Array.isArray(b[key])&&b[key].length<=[140,108,36][j]&&
  b[key].every(m=>Array.isArray(m)&&m.length===3&&m.every(Number.isInteger)&&Math.hypot(m[0],m[1])<=204&&m[2]>=0&&m[2]<=[1,359,7][j])))
}
function beginPizza(){
 tasting={pizza:true,base:pieBase(),age:0,oven:0,done:false,cut:false,angle:0,gone:[],flights:[],faces:[],tool:0,
  next:0,history:[],wants:[0,1,2],orders:false,party:0}
 talk(670,true)
}
function pieReset(r){
 Object.assign(r,{base:pieBase(),done:false,oven:0,cut:false,gone:[],tool:0,history:[],party:0,flights:[],faces:[],angle:0})
}
function pieRemember(r){
 r.history.push(clone(r.base))
 if(r.history.length>12)r.history.shift()
}
function pieFood(k,x,y,w){
 if(k>=4){sprite([1,3,2,10][k-4],x,y,w);return}
 c.save();c.translate(x,y);c.scale(w/80,w/80)
 oval(2,5,37,34,'#8f3a2444')
 if(k===0){
  oval(0,0,36,36,'#ae3125');oval(0,-3,33,32,'#e34b36')
  for(let i=0;i<9;i++)oval(Math.sin(7*i)*22,Math.cos(5*i)*22,4,3,'#ffac72')
 }else if(k===1){
  c.rotate(-.35)
  rr(-14,-10,28,46,9,'#fff3cf','#b27c56',4)
  c.beginPath();c.arc(0,0,35,pi,2*pi);c.closePath();c.fillStyle='#f9d5aa';c.fill()
  c.strokeStyle='#a36f51';c.lineWidth=4;c.stroke();oval(-10,-20,10,5,'#fff6d8')
 }else if(k===2){
  c.beginPath()
  for(let i=0;i<=48;i++){const a=pi*i/24,r=27+5*Math.sin(3*a);c.lineTo(r*Math.sin(a),r*Math.cos(a))}
  c.closePath();c.lineWidth=14;c.strokeStyle='#26814d';c.stroke();c.lineWidth=7;c.strokeStyle='#8fda5b';c.stroke()
 }else{
  c.beginPath();c.arc(0,0,24,0,2*pi);c.strokeStyle='#463445';c.lineWidth=17;c.stroke()
  oval(-14,-18,8,4,'#998693')
 }
 c.restore()
}
function piePaint(b,baked=false){
 const radius=130+98*b.roll
 c.save();c.scale(radius/228,radius/228)
 oval(0,9,228,229,baked?'#ad4b1d':'#dba46a')
 const shade=c.createRadialGradient(-25,-32,30,0,0,231)
 shade.addColorStop(0,baked?'#ffdf83':'#fff4c4');shade.addColorStop(.88,baked?'#f7b449':'#ffe4a7');shade.addColorStop(.95,baked?'#ffc967':'#ffeec5');shade.addColorStop(1,baked?'#dc7028':'#efb777')
 oval(0,0,228,228,shade)
 for(let i=0;i<51;i++){
  const a=i*2.4,r=201+16*Math.sin(i*4)
  oval(r*Math.cos(a),r*Math.sin(a),5+3*Math.cos(i),4,baked?'#ce762e99':'#ecc08a99')
 }
 c.save();c.beginPath();c.arc(0,0,199,0,pi*2);c.clip()
 for(const [x,y] of b.sauce){oval(x,y,46,46,baked?'#bb4222':'#e74a28');oval(x-4,y-4,38,38,baked?'#dd5732':'#ff6941')}
 for(const [x,y,a] of b.cheese){
  if(baked){oval(x,y,23,18,'#ffed9b');oval(x-4,y-3,14,9,'#fff5c8')}
  else{c.save();c.translate(x,y);c.rotate(a*.01745);rr(-18,-5,36,10,4,'#fff7ae','#f6c34c',2);c.restore()}
 }
 c.restore()
 for(const [x,y,k] of b.bits)pieFood(k,x,y,67)
 c.restore()
}
function pieAt(b,x,y,scale,baked=false){
 c.save();c.translate(x,y);c.scale(scale,scale);piePaint(b,baked);c.restore()
}
function pizzaDoor(){
 chip(482,80,65,'#fff4c9')
 const b=pieBase();b.roll=1
 for(let j=0;j<8;j++){const a=j*pi/4;b.bits.push([131*Math.sin(a),131*Math.cos(a),j%3?0:2])}
 b.bits.push([0,0,0]);pieAt(b,482,79,.24,true)
}
function pieShelf(i){return 201+162*i}
function pieSlot(x,y,r){return Math.floor(((Math.atan2(y-pieY,x-pieX)-r.angle+4*pi)%(2*pi))/(pi/3))}
function pizzaDown(r,x,y){
 if(dist(x-1440,y-73)<70)return 'pieClose'
 if(r.book){
  drag.recipe=r.book.findIndex((_,i)=>dist(x-358-i%3*410,y-335-Math.floor(i/3)*370)<165)
  return 'pieRecall'
 }
 if(dist(x-310,y-69)<65)return 'townEntry'
 if(r.oven||r.party)return 'none'
 if(dist(x-1270,y-76)<69)return 'pieNew'
 if(edition>=184){
  if(dist(x-1122,y-70)<61)return 'pieSave'
  if(dist(x-963,y-70)<64&&street().pizzas?.length)return 'pieBook'
 }
 if(edition>=183){
  if(dist(x-465,y-70)<68)return 'pieOrder'
  if(r.orders)for(let i=0;i<3;i++)if(dist(x-470-298*i+102,y-174)<57){drag.guest=i;return 'pieAsk'}
 }
 if(edition>=185&&r.done&&dist(x-768,y-69)<65)return 'pieParty'
 if(r.done){
  if(r.gone.length===6&&dist(x-768,y-pieY)<115)return 'pieNew'
  if(edition>=181&&dist(x-1300,y-725)<104&&!r.gone.length)return 'pieKnife'
  if(dist(x-pieX,y-pieY)<260){
   drag.part=pieSlot(x,y,r)
   if(r.gone.includes(drag.part))return 'none'
   return edition>=181&&!r.cut?'pieKnife':'pieServe'
  }
  if(y<337&&x>318&&x<1218){drag.guest=limit(Math.round((x-470)/298),0,2);return 'pieGuest'}
  return 'none'
 }
 if(dist(x-1310,y-433)<177)return 'pieOven'
 if(dist(x-1299,y-725)<82)return 'pieUndo'
 if(edition>=179&&y>828){
  const k=Math.round((x-201)/162)
  if(k>=0&&k<(edition>=180?8:4)){drag.ingredient=k;return 'pieBit'}
 }
 for(let i=0;i<Math.min(3,edition-175);i++)if(dist(x-188,y-276-i*222)<107){drag.tool=i;return 'pieTool'}
 if(dist(x-768,y-pieY)<247){
  drag.tool=r.tool
  drag.pick=r.base.bits.findLastIndex(([u,v])=>dist(x-768-u,y-pieY-v)<43)
  if(drag.pick>=0)return 'piePick'
  return 'pieRub'
 }
 return 'none'
}
function pieStroke(r,p,x,y){
 const b=r.base
 if(dist(x-pieX,y-pieY)>238)return
 if(!p.applied){pieRemember(r);p.applied=true}
 const u=x-pieX,v=y-pieY
 if(p.last&&dist(u-p.last[0],v-p.last[1])<15)return
 p.last=[u,v]
 if(p.tool===0){b.roll=Math.min(1,b.roll+.07);return}
 b.roll=1
 if(p.tool===1){
  if(b.sauce.length>=140)b.sauce.shift()
  const s=Math.min(1,191/(dist(u,v)||1))
  b.sauce.push([Math.round(u*s),Math.round(v*s),0])
 }else{
  for(let j=0;j<5;j++){
   const a=Math.random()*pi*2,z=Math.random()*62,X=u+z*Math.cos(a),Y=v+z*Math.sin(a)
   if(dist(X,Y)>194)continue
   if(b.cheese.length>=108)b.cheese.shift()
   b.cheese.push([Math.round(X),Math.round(Y),Math.floor(Math.random()*360)])
  }
 }
}
function pizzaMove(r,p,x,y){
 if(p.task==='pieServe'&&p.moved&&r.cut&&edition>=182&&r.base.cheese.length&&!p.pull&&dist(x-p.x0,y-p.y0)>96){
  p.pull=true;talk(687,true)
 }
 if(!p.moved||!['pieRub','pieTool'].includes(p.task))return
 const n=Math.min(64,Math.ceil(dist(x-p.x,y-p.y)/19))
 for(let i=1;i<=n;i++)pieStroke(r,p,p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
}
function bakePie(r){
 r.base.roll=1;r.oven=2930;talk(672,true)
}
function slicePie(r,p){
 r.cut=true;r.angle=p?.moved?Math.atan2(p.y-p.y0,p.x-p.x0):-pi/2
 burst(768,pieY,'✦',7);talk(686,true)
}
function pizzaUp(r,p){
 const {x,y,task,moved}=p,b=r.base
 if(task==='audio'){S.muted=!S.muted;audio.pause();save();return}
 if(task==='pieClose'){
  if(r.book){r.book=null;return}
  tasting=null;fx=[];audio.pause();dirty=true;return
 }
 if(task==='pieNew'){pieReset(r);talk(670,true);return}
 if(task==='pieUndo'){if(r.history.length)r.base=r.history.pop();return}
 if(task==='pieOven')return bakePie(r)
 if(task==='pieKnife')return slicePie(r,p)
 if(task==='pieTool'||task==='pieRub'){
  r.tool=p.tool
  if(!p.applied&&!moved){
   const n=task==='pieRub'?1:p.tool===0?6:20
   for(let j=0;j<n;j++){
    const a=2.4*j,z=39*Math.sqrt(j)
    pieStroke(r,p,n===1?x:768+z*Math.cos(a),n===1?y:pieY+z*Math.sin(a))
   }
  }
  if(task==='pieRub'&&moved&&dist(x-1310,y-433)<182)return bakePie(r)
  talk([671,moved?676:675,moved?678:677][p.tool],true);return
 }
 if(task==='pieBit'||task==='piePick'){
  const pick=task==='piePick'
  if(!pick&&moved&&dist(x-768,y-pieY)>262)return
  pieRemember(r)
  const k=pick?b.bits.splice(p.pick,1)[0][2]:p.ingredient
  if(pick&&(!moved||dist(x-768,y-pieY)>262))return
  b.roll=1
  const n=b.bits.length,a=2.4*n,z=60+30*(n%4)
  const u=moved?x-768:Math.cos(a)*z,v=moved?y-pieY:Math.sin(a)*z,s=Math.min(1,175/(dist(u,v)||1))
  if(n>=36)b.bits.shift()
  b.bits.push([Math.round(u*s),Math.round(v*s),k])
  talk(k<4?679+k:k===6?1:k===7?684:683,true);return
 }
 if(task==='pieServe'||task==='pieGuest'){
  if(r.gone.length===6){pieReset(r);talk(670,true);return}
  if(moved&&(y>362||x<275||x>1260)){if(p.pull)talk(688,true);return}
  const guest=p.guest??(moved?limit(Math.round((x-470)/298),0,2):r.next)
  const part=p.part??[0,1,2,3,4,5].find(i=>!r.gone.includes(i))
  givePizza(r,part,guest);return
 }
 if(task==='pieOrder'){r.orders=!r.orders;if(r.orders)talk(689+r.wants[0],true);return}
 if(task==='pieAsk'){talk(689+r.wants[p.guest],true);return}
 if(task==='pieSave'){
  const list=street().pizzas??=[],copy=clone(b)
  const j=list.findIndex(t=>JSON.stringify(t)===JSON.stringify(copy))
  if(j>=0)list.splice(j,1)
  list.unshift(copy);list.length=Math.min(6,list.length);save();talk(694,true);burst(963,90,'♥',6);return
 }
 if(task==='pieBook'){r.book=street().pizzas;return}
 if(task==='pieRecall'&&p.recipe>=0){const copy=clone(r.book[p.recipe]);pieReset(r);r.base=copy;r.book=null;talk(695,true);return}
 if(task==='pieParty'){
  if(!r.cut){r.cut=true;r.angle=-pi/2}
  const parts=[0,1,2,3,4,5].filter(i=>!r.gone.includes(i))
  if(!parts.length)return
  r.queue=parts.slice(0,3);r.party=3900;talk(696,true)
 }
}
function givePizza(r,part,i,group=false){
 if(part==null||r.gone.includes(part))return
 const bits=r.base.bits.filter(([x,y])=>!r.cut||pieSlot(x+768,y+pieY,r)===part).map(m=>m[2])
 const sour=bits.includes(6),hit=r.orders&&bits.includes(r.wants[i])
 const line=sour?615:bits.includes(7)?618:bits.some(k=>k>=4)?617:674
 if(r.cut)r.gone.push(part)
 else r.gone=[0,1,2,3,4,5]
 r.next=(i+1)%3
 r.flights.push({part,i,ms:0,line,hit,sour,group})
}
function pieTick(r,dt){
 r.age+=dt
 if(r.book)return
 if(r.oven){
  r.oven=Math.max(0,r.oven-dt)
  if(!r.oven){r.done=true;r.readyAt=r.age;talk(673,true);burst(768,430,'✦',8)}
 }
 if(edition>=181&&r.done&&!r.cut&&r.readyAt&&r.age-r.readyAt>2300&&now()-lastTalk>1900&&!r.party){r.readyAt=0;talk(685,true)}
 if(r.party){
  const before=r.party
  r.party=Math.max(0,before-dt)
  if(before>2510&&r.party<=2510&&r.queue.length===3)talk(697,true)
  if(before>920&&r.party<=920){
   r.queue.forEach((part,i)=>givePizza(r,part,i,true))
  }
  if(!r.party)talk(698,true)
 }
 for(const f of r.flights){
  const last=f.ms;f.ms+=dt
  if(last<555&&f.ms>=555){
   r.faces[f.i]={s:{i:f.sour?3:0},ms:900}
   if(!f.group)talk(f.line,true,juicePal[f.i])
   burst(470+298*f.i,190,f.sour?'✦':'♥',5)
  }
  if(last<2080&&f.ms>=2080&&f.hit){
   if(now()-lastTalk>1150)talk(693,true)
   burst(470+298*f.i,185,'♥',8);r.wants[f.i]=(r.wants[f.i]+1)%4
  }
 }
 r.flights=r.flights.filter(f=>f.ms<2200)
}
function piePiece(r,j,x,y,scale){
 const a=r.angle+j*pi/3
 c.save();c.translate(x,y);c.scale(scale,scale)
 c.translate(-145*Math.cos(a+pi/6),-145*Math.sin(a+pi/6))
 c.beginPath();c.moveTo(0,0);c.arc(0,0,250,a+.012,a+pi/3-.012);c.closePath();c.clip()
 piePaint(r.base,true);c.restore()
}
function pieCheesePull(r,j,x,y){
 if(edition<182||!r.base.cheese.length||!r.cut)return
 const a=r.angle+(j+.5)*pi/3,u=768+145*Math.cos(a),v=pieY+145*Math.sin(a)
 if(dist(u-x,v-y)<55)return
 for(let i=-1;i<=1;i++){
  c.beginPath();c.moveTo(u+i*25,v+i*20)
  c.quadraticCurveTo((x+u)/2+i*48,(y+v)/2+48+i*17,x+i*26,y)
  c.lineWidth=9-Math.abs(i)*4;c.strokeStyle='#ffe493';c.stroke()
  c.lineWidth=3;c.strokeStyle='#fff8d3';c.stroke()
 }
}
function piePin(x,y,a){
 c.save();c.translate(x,y);c.rotate(a)
 rr(-108,-12,216,24,12,'#9c5030')
 rr(-72,-33,144,66,16,'#d48c49','#995832',4)
 rr(-68,-29,136,44,12,'#f8be79');rr(-60,-20,120,7,3,'#ffe1ae');c.restore()
}
function pieToolArt(k,x,y){
 if(k===0)return piePin(x,y,-.57)
 if(k===1){
  oval(x,y+8,70,53,'#bd4135');oval(x,y-5,72,52,'#ffefca');oval(x,y-4,60,41,'#dc3623')
  oval(x-13,y-15,32,12,'#ff7a4d')
  c.save();c.translate(x,y);c.rotate(.73);rr(-8,-95,16,101,8,'#a4633d');oval(0,4,24,33,'#ffbf79');oval(0,7,18,23,'#ff5733');c.restore()
 }
 if(k===2){
  rr(x-65,y-12,130,71,12,'#ffc53d','#d78529',4)
  c.beginPath();c.moveTo(x-65,y-9);c.lineTo(x+28,y-68);c.lineTo(x+65,y-9);c.fillStyle='#fff19a';c.fill()
  for(const [u,v,s] of [[-30,18,14],[24,36,11],[42,9,8],[17,-28,9]])oval(x+u,y+v,s,s,'#e89528')
 }
}
function pieOvenArt(r){
 rr(1159,312,307,279,47,'#974731')
 rr(1159,300,307,271,47,'#ef7757','#ffdfaa',7)
 rr(1183,373,259,166,30,'#753b38')
 rr(1197,387,231,139,26,r.oven?'#ff9a34':'#473b47')
 for(let i=0;i<3;i++)chip(1220+i*91,336,20,i===1&&r.oven?'#77e4a8':'#fff6d4')
 rr(1233,375,156,16,8,'#ffe7b2')
 rr(1214,495,197,9,4,'#f0be9b')
 if(!r.oven){label('▶',1312,449,63,'#ffe7a6')}
 else rr(1200,544,224*(1-r.oven/2930),13,6,'#fff6a3')
}
function pieBoard(r,p){
 const b=r.base
 shadow(768,813,245)
 oval(768,588,280,265,'#994628')
 oval(768,577,280,265,'#eeb371')
 oval(768,577,264,250,'#f7cf92')
 oval(768,577,255,242,'#bc7b49')
 oval(768,577,251,238,'#ffe1ac')
 if(r.oven){
  const f=Math.min(1,(2930-r.oven)/660,r.oven/660)
  c.save();c.translate(768+544*f,pieY-121*f-135*Math.sin(pi*f))
  c.scale(1-.61*f,1-.76*f);piePaint(b,r.oven<1450);c.restore();return
 }
 if(!r.cut&&!r.gone.length)pieAt(b,768,pieY,1,r.done)
 if(r.cut){
  for(let i=0;i<6;i++){
   if(r.gone.includes(i)||p?.task==='pieServe'&&p.part===i&&p.moved)continue
   const a=r.angle+(i+.5)*pi/3
   piePiece(r,i,768+152*Math.cos(a),pieY+152*Math.sin(a),1)
  }
 }
 if(r.gone.length===6&&!r.flights.some(f=>f.ms<650))icon('plus',768,pieY,74,'#28ac99','white')
}
function pizzaScene(r,dt){
 pieTick(r,dt)
 const p=drag,t=r.age*.004
 c.drawImage(juiceArt,0,0,1536,1024)
 const mock={guests:r.faces,worn:[[],[],[]]}
 for(let i=0;i<3;i++){
  const x=470+298*i
  c.save();c.translate(x,226+Math.sin(t+i)*3);c.scale(.61,.61);c.translate(-beachX(i),-365)
  beachPal(mock,i,dt);c.restore()
  if(r.orders){
   chip(x-102,174,45);pieFood(r.wants[i],x-102,174,65)
   oval(x-68,211,7,7,'white')
  }
 }
 rr(0,340,1536,688,0,'#b7633e')
 for(let i=0;i<7;i++){
  rr(0,348+i*108,1536,104,6,i%2?'#eaa267':'#f0b178')
  for(let j=0;j<5;j++)rr((i*283+j*311)%1536,364+108*i+j*16,142,4,2,'#a4442724')
 }
 pieOvenArt(r)
 pieBoard(r,p)
 for(let j=0;j<Math.min(3,edition-175);j++){
  const y=276+222*j
  chip(188,y,96,r.tool===j&&!r.done?'#ffe787':'#fffae8');pieToolArt(j,188,y)
 }
 if(edition>=179){
  const count=edition>=180?8:4
  rr(110,845,162*count+19,168,58,'#db8252','#ffddad',6)
  for(let i=0;i<count;i++){
   chip(pieShelf(i),923,67,'#fff4df');pieFood(i,pieShelf(i),923,99)
  }
 }
 if(!r.done)icon('undo',1299,725,66,r.history.length?'#fff7d9':'#e8c7a0')
 else if(edition>=181){
  chip(1300,725,82,r.cut?'#faf1d6':'#ffed8d')
  c.save();c.translate(1300,725);c.rotate(.67)
  rr(-14,-84,28,100,13,'#0e9388');oval(0,22,49,49,'#6e797e');oval(0,22,44,44,'#eaf4f0')
  oval(0,22,10,10,'#6d939b');c.restore()
 }
 if(p?.task==='pieKnife'&&p.moved){
  c.beginPath();c.moveTo(p.x0,p.y0);c.lineTo(p.x,p.y);c.lineWidth=9;c.strokeStyle='#fff8db';c.stroke()
 }
 if(p?.task==='pieServe'&&p.moved){
  pieCheesePull(r,p.part,p.x,p.y)
  if(r.cut)piePiece(r,p.part,p.x,p.y,.91)
  else pieAt(r.base,p.x,p.y,.52,true)
 }
 for(const f of r.flights)if(f.ms<555){
  const z=f.ms/555,a=r.angle+(f.part+.5)*pi/3
  const x=768+(r.cut?145*Math.cos(a)*(1-z):0)+(470+298*f.i-768)*z
  const y=pieY+(r.cut?145*Math.sin(a)*(1-z):0)-347*z-85*Math.sin(pi*z)
  if(r.cut)piePiece(r,f.part,x,y,1-.81*z)
  else pieAt(r.base,x,y,.72-.57*z,true)
 }
 if(p?.moved){
  if(p.task==='pieTool'||p.task==='pieRub')pieToolArt(p.tool,p.x,p.y-28)
  if(p.task==='pieBit')pieFood(p.ingredient,p.x,p.y-20,98)
  if(p.task==='piePick')pieFood(r.base.bits[p.pick][2],p.x,p.y-20,98)
 }
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
 icon('plus',1270,76,55,'#25ab93','white');icon('close',1440,73,56)
 if(edition>=183){
  chip(465,70,51,r.orders?'#80e3b3':'#fff6db')
  rr(433,46,64,45,17,'white','#147966',4);oval(447,98,6,6,'#147966');pieFood(0,465,69,41)
 }
 if(edition>=184){
  icon('heart',1122,70,51,'#ed6580','white')
  if(street().pizzas?.length)icon('album',963,70,51)
 }
 if(edition>=185&&r.done&&r.gone.length<6){
  chip(768,69,57,'#ffdc85')
  for(let i=0;i<3;i++)toy(i,734+i*34,73,57)
 }
 if(r.book){
  rr(0,0,1536,1024,0,'#51342e99')
  rr(117,126,1302,791,64,'#fff0d0','#fffaf0',11)
  for(let i=0;i<6;i++){
   const x=358+i%3*410,y=335+Math.floor(i/3)*370
   chip(x,y,164,'#ffdaaa')
   if(r.book[i])pieAt(r.book[i],x,y,.63,true)
   else label('♡',x,y,83,'#fff6db')
  }
  icon('close',1440,73,56)
 }
}
