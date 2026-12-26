const nestArt=new Image()
nestArt.src='@nest'
function atHouse(x,y){return edition>=47?x>=506&&x<1030&&y<655:dist(x-1378,y-127)<121}
function houseBadge(){
 chip(1378,127,94,'#fff5d7')
 c.save();c.translate(1378,130)
 rr(-47,-20,94,76,14,'#f8bc60','#ad6134',5)
 rr(-18,6,36,50,12,'#3ba99e')
 c.beginPath();c.moveTo(-58,-14);c.lineTo(0,-62);c.lineTo(58,-14)
 c.strokeStyle='#d94c41';c.lineJoin=c.lineCap='round';c.lineWidth=24;c.stroke()
 label('♥',0,-11,36,'#fff8e4');c.restore()
}
function goNest(previous){
 if(edition>=142&&tasting?.farm&&!previous)rememberPlace('harvest')
 const a=street()
 tasting=previous||{nest:true,age:0,who:a.chosen?a.who:0,zone:0,night:false,balls:[],foam:0,teeth:0,
  shine:0,jump:0,peek:0,shoot:0,meal:0,chew:0,hug:0}
 if(edition>=46&&!previous)setupPlay(tasting)
 S.visited=false;fx=[];save();talk(previous?220:219,true)
}
function pantryItems(){return S.basket.length?S.basket:[1,2,3,4,10]}
function nestSlot(i){return [152+138*(i%3),261+121*Math.floor(i/3)]}
function nestDown(r,x,y){
 if(dist(x-310,y-69)<68)return 'townEntry'
 if(edition>=116&&street().letter&&!r.paper&&!r.music){
  if(r.mail){
   if(dist(x-1437,y-71)<76)return 'closeLetter'
   if(r.mail.closed)return 'unseal'
   if(edition>=119&&dist(x-1290,y-71)<75)return 'replyInk'
   if(y>770&&Math.abs(x-768)<497){drag.seal=limit(Math.round((x-768)/300)+1,0,2);return 'stampLetter'}
   return 'none'
  }
  if(dist(x-(edition>=125?825:677),y-89)<90)return 'readLetter'
 }
 if(edition>=46&&(r.paper||r.music))return playDown(r,x,y)
 if(edition>=45&&dist(x-1430,y-106)<97)return 'invite'
 if(edition>=46){const task=playDown(r,x,y);if(task)return task}
 if(y>717){
  if(x<650){drag.pal=Math.min(2,Math.floor(x/214));return 'pal'}
  if(edition>=41&&x>1200)return 'brush'
  if(edition>=40&&x>981)return 'cloth'
  if(edition>=39&&x>700)return 'soap'
 }
 if(edition>=44&&r.night&&dist(x-767,y-222)<200)return 'stars'
 if(edition>=42&&dist(x-1225,y-236)<115)return 'lamp'
 const i=r.balls.findIndex(b=>dist(b.x-x,b.y-y)<b.w+28)
 if(i>=0){drag.ball=r.balls[i];return 'pop'}
 if(r.zone===1&&dist(x-464,y-141)<56)return 'door'
 if(r.zone===1&&x<530){
  drag.slot=pantryItems().findIndex((_,i)=>{const [a,b]=nestSlot(i);return dist(x-a,y-b)<70})
  if(drag.slot>=0)return 'snack'
 }
 if(x<509)return 'door'
 if(x<1041)return 'bath'
 return 'bed'
}
function nestBubbles(r,x,y,n){
 for(let i=0;i<n;i++)r.balls.push({x:768+(i%2?1:-1)*(163+Math.random()*110),y:y+Math.random()*80-40,w:24+Math.random()*33,v:60+Math.random()*100})
 r.balls=r.balls.slice(-28)
}
function nestMove(r,p,x,y,d){
 if(edition>=46&&playMove(r,p,x,y,d))return
 if(!p.moved||!['brush','cloth','soap'].includes(p.task))return
 const n=Math.max(1,Math.ceil(d/32))
 for(let i=1;i<=n;i++){
  const u=p.x+(x-p.x)*i/n,v=p.y+(y-p.y)*i/n
  if(dist(u-768,v-394)>202)continue
  p.hit=true
  if(p.task==='brush'&&Math.abs(v-426)<88&&Math.abs(u-768)<150){
   p.clean=true;r.teeth=Math.min(1,r.teeth+d/n/520)
  }
  if(p.task==='cloth')r.foam=Math.max(0,r.foam-d/n/400)
  if(p.task==='soap'&&r.zone===2){
   r.foam=Math.min(1,r.foam+d/n/320)
   if(r.balls.length<10)nestBubbles(r,u,v,2)
  }
 }
}
function nestUp(r,p){
 const {task,x,y,moved}=p
 if(edition>=116&&mailUp(r,p))return
 if(edition>=46&&playUp(r,p))return
 if(task==='invite'){birthday();tasting.fromNest=r;talk(241,true);return}
 if(task==='pal'){
  const same=r.who===p.pal
  r.who=p.pal;r.chew=r.teeth=r.foam=r.peek=r.hug=0
  if(!moved){
   if(same&&edition>=45){r.hug=1650;talk(242,true)}
   else talk(220,true)
   r.jump=700;return
  }
 }
 if(task==='stars'){r.shoot=1700;talk(240,true);return}
 if(task==='lamp'){r.night=!r.night;talk(r.night?236:237,true);return}
 if(task==='pop'){
  r.balls=r.balls.filter(b=>b!==p.ball);burst(x,y,'✦',5);talk(228);return
 }
 if(task==='snack'){
  if(moved&&dist(x-768,y-410)>(edition>=287?296:247))return
  const k=pantryItems()[p.slot]
  if(k===5||k===6){enterDoor(false);talk(224,true);return}
  if(edition>=47)return mouthful(r,k)
  r.meal=k;r.chew=3300;r.teeth=0;r.jump=550
  talk(phrase[k],true);return
 }
 if(['brush','cloth','soap'].includes(task)){
  if(moved&&!p.hit)return
  if(task==='soap'){
   r.zone=2;r.night=false;r.chew=0;r.foam=Math.min(1,r.foam+.42)
   nestBubbles(r,768,420,8);talk(r.foam>=1?229:227,true)
  }else if(task==='cloth'){
   if(r.zone===3)r.zone=2
   if(!moved)r.foam=Math.max(0,r.foam-.5)
   r.chew=0
   if(!r.foam){r.balls=[];burst(769,330,'✦',8)}
   talk(r.foam?230:231,true)
  }else{
   if(moved&&!p.clean)return
   if(r.zone===3)r.zone=2
   r.chew=0
   if(!moved)r.teeth=Math.min(1,r.teeth+.35)
   r.shine=1300;if(r.teeth===1)burst(768,380,'✦',5)
   talk(r.teeth===1?234:r.teeth<.5?232:233,true)
  }
  return
 }
 const old=r.zone
 r.chew=r.peek=r.hug=0;r.jump=640
 if(x<509&&edition>=37){
  r.zone=old===1&&task!=='pal'?0:1;r.night=false;talk(r.zone?221:222,true)
 }else if(x>=1041&&edition>=42){
  r.zone=3
  if(edition>=43&&old===3&&task==='bed'){r.peek=1450;talk(238,true)}
  else talk(235,true)
 }else if(edition>=38){
  r.zone=2;r.night=false
  if(old===2)nestBubbles(r,768,500,7)
  talk(old===2?226:225,true)
 }else talk(220,true)
}
function nestTools(k,x,y){
 c.save();c.translate(x,y)
 if(k==='soap'){
  c.rotate(-.22);rr(-78,-49,156,108,43,'#d85577');rr(-78,-56,156,99,42,'#ff99ab','#fff1e1',5)
  label('♥',0,-4,55,'#fff7ea')
  for(let i=0;i<3;i++)bubbleDot(25+i*24,-49-i%2*28,16+i*4)
 }else if(k==='cloth')careTool('wipe',0,0,-.14)
 else{
  c.rotate(-.19);rr(-44,-42,95,51,7,'#fffef3','#6fbad9',5)
  for(let j=0;j<5;j++)rr(-35+j*17,-39,8,35,4,'#aae2fc')
  rr(-54,0,191,24,12,'#148a8b');rr(52,-5,112,34,17,'#38c8ab')
  rr(74,1,72,7,4,'#b1ffe2')
 }
 c.restore()
}
function bubbleDot(x,y,w){
 oval(x,y,w,w,'#96e7ff94');c.strokeStyle='#fffcf3';c.lineWidth=3;c.stroke()
 oval(x-w*.37,y-w*.43,w*.24,w*.15,'white');oval(x+w*.34,y+w*.54,w*.23,w*.10,'#ffcdeb')
}
function nestScene(r,dt){
 r.age+=dt
 if(r.mail)return mailScene(r,dt)
 if(edition>=46)playTick(r,dt)
 const t=r.age*.004,p=drag
 if(r.chew>2180&&r.chew-dt<=2180)edition>=47?tasteWords(r):talk(({1:33,2:146,3:149,4:223,10:147})[r.meal],true)
 for(const key of ['shine','chew','jump','peek','shoot','hug'])r[key]=Math.max(0,r[key]-dt)
 c.drawImage(nestArt,0,0,1536,1024)
 if(r.zone===1){
  if(edition<46)label('×',464,141,54,'#733928')
  rr(63,176,456,519,58,'#c4f2e0','#60ad93',16)
  for(let i=0;i<4;i++)rr(84,311+i*121,413,14,7,'#f7fff5')
  pantryItems().forEach((k,i)=>{if(p?.task!=='snack'||!p.moved||p.slot!==i)sprite(k,...nestSlot(i),112)})
 }
 const bed=r.zone===3,x=bed?1243:768,y=(bed?433:392)-Math.sin(r.jump*.01)*r.jump*.056+4*Math.sin(t)
 c.save()
 if(bed||r.zone===2){
  c.beginPath();c.rect(490,80,1046,bed?446:441);c.clip()
 }else shadow(x,643,197)
 c.translate(x,y+(r.peek>700?340:0))
 if(r.hug)c.scale(1.16,1.16)
 const k=r.meal
 if(edition>=270)homePal(r,bed)
 else if(edition>=47&&r.chew&&r.who===2)dollSnack(r)
 else if(r.chew&&r.chew<2390&&r.who!==2&&k!==4){
  if(k===2)c.translate(11*Math.sin(t*11),0)
  if(k===10)quadrant(crumbsPic,r.who+2,0,0,458)
  else if(r.who)quadrant(bunnyArt,k,0,0,458)
  else if(k===2)cell(tastePic,4,0,0,458)
  else cell(flavors,k===1?2:5,0,0,458)
 }else{
  if(r.chew&&k===2)c.rotate(.13*Math.sin(t*9))
  if(edition>=50&&r.who===2)homeDoll(r,bed)
  else toy(r.who,0,0,bed?360:531)
 }
 if(r.hug)for(let i=-1;i<=1;i++)label('♥',150*i,-133+26*Math.sin(t+i),63,'#fa4561')
 if(bed&&r.night&&!r.peek){
  const sy=edition>=270?-51:edition>=50&&r.who===2&&styleState().fit>=0?-52:[-53,-36,-32][r.who]
  rr(-94,sy-10,188,20,9,'#7c5c9b')
  rr(-72,sy-29,144,58,28,'#aa86d2','#ffdeef',4)
  for(const dx of [-33,33]){
   c.beginPath();c.arc(dx,sy-6,14,.15,Math.PI-.15);c.strokeStyle='#583865';c.lineWidth=5;c.stroke()
  }
  label('✦',0,sy,19,'#fff3a4')
 }
 if(edition>=46)facePlay(r,bed)
 if(edition<46&&!bed&&r.teeth>0&&!r.chew&&(r.shine||p?.clean)){
  c.save();c.translate(0,[-22,-2,-12][r.who]);c.scale(.56,.56)
  rr(-77,13,154,54,26,'#844438')
  for(let i=0;i<6;i++)rr(-66+i*22,17,21,43,8,i<6*r.teeth?'#fffffa':'#ffdc89')
  c.restore()
 }
 if(!bed)for(let i=0;i<18*r.foam;i++)bubbleDot(36*(i%7-3),-101-34*Math.floor(i/7)+9*Math.sin(i),32)
 c.restore()
 if(r.zone===2)for(let i=0;i<13;i++)oval(576+32*i,518+6*Math.sin(i+t),35,18,i%2?'#fffef1':'#e1f8f8')
 if(r.chew>2250&&(edition<47||r.who!==2))sprite(k,768,418,45+112*(r.chew-2250)/1050)
 if(r.night){
  rr(0,0,1536,1024,0,'#231d61a8')
  oval(766,224,158,157,'#27316c');oval(730,175,63,63,'#ffe799');oval(757,151,55,55,'#27316c')
  for(let i=0;i<11;i++)label('✦',768+114*Math.cos(i*2),229+117*Math.sin(i*2),23+8*Math.sin(i+t),'#fff8bd')
  if(r.shoot)for(let i=0;i<8;i++)label('✦',1020-r.shoot*.31-i*19,357-r.shoot*.15-i*9,49-i*6,'#fff7b0')
  if(bed&&!r.peek)label('z Z',1370,335+18*Math.sin(t),44,'#fff8cb')
 }
 if(edition>=46)playProps(r)
 for(const b of r.balls){b.y-=dt*b.v/1000;b.x+=Math.sin(t+b.w)*dt*.025;bubbleDot(b.x,b.y,b.w)}
 r.balls=r.balls.filter(b=>b.y>-60)
 for(let i=0;i<3;i++){
  const held=p?.task==='pal'&&p.pal===i&&p.moved
  const u=105+i*214
  if(i===r.who)oval(u,932,102,29,'#fff2a0')
  if(!held){if(edition>=270)walkingOutfit(i,u,851,237);else if(edition>=50&&i===2)styledDoll(u,851,237);else toy(i,u,851,237)}
 }
 ;['soap','cloth','brush'].forEach((v,i)=>{
  if(edition<39+i)return
  const u=848+i*227
  shadow(u,932,89)
  if(p?.task!==v||!p.moved)nestTools(v,u,848)
 })
 if(p?.moved){
  if(p.task==='pal'){if(edition>=270)walkingOutfit(p.pal,p.x,p.y,239,'smile',true);else if(edition>=50&&p.pal===2)styledDoll(p.x,p.y,239);else toy(p.pal,p.x,p.y,239)}
  if(p.task==='snack')sprite(pantryItems()[p.slot],p.x,p.y,143)
  if(edition>=46&&p.task==='brush')brushingTool(p.x,p.y)
  else if(['soap','brush','cloth'].includes(p.task))nestTools(p.task,p.x,p.y)
 }
 if(edition>=45&&!r.paper&&!r.music){chip(1430,106,83,'#fff6dc');cake(1430,122,151,S.marks);candle(1430,84,0,true,r.age,.32)}
 if(edition>=46)playFront(r)
 if(edition>=116&&street().letter&&!r.paper&&!r.music){
  envelope(edition>=125?825:677,89+6*Math.sin(t),.44)
  if(street().letter.seal<0)sparkPearl(edition>=125?897:744,48,r.age)
 }
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}
