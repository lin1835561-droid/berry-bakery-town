function seasideStart(r){
 if(!r.sea)r.sea={plates:[[],[],[]],guests:[null,null,null],next:0,bubbles:[],spin:0,rot:0}
 const a=r.sea
 if(r.stack.length){
  for(const s of r.stack){
   const plate=a.plates[a.next]
   if(plate.length===4)plate.shift()
   plate.push(clone(s));a.next=(a.next+1)%3
  }
 }
 if(!a.plates.some(p=>p.length))a.plates=[[{i:0,marks:[]}],[{i:4,marks:[]}],[{i:3,marks:[]}]]
 r.beach=true;r.bite=r.sip=0;fx=[]
 talk(459,true)
}
function beachX(i){return 292+476*i}
function beachDown(r,x,y){
 if(r.onSand)return sandDown(r.sand,x,y)
 if(edition>=125){
  if(r.band)return bandDown(x,y)
  if(street().giftTune?.length&&dist(x-89,y-530)<75)return 'listenGift'
 }
 if(edition>=119){
  if(edition>=122&&r.reply&&!r.reply.closed)return liveDown(r.reply,x,y)
  if(r.reply)return dist(x-1437,y-71)<75?'closeReply':'unwrap'
  if(street().reply&&dist(x-1440,y-507)<87)return 'showReply'
 }
 if(edition>=113){
  if(r.card)return cardDown(r.card,x,y)
  if(dist(x-501,y-72)<74)return 'camera'
  if(street().cards?.length&&dist(x-1263,y-72)<72)return 'openCards'
 }
 if(edition>=151){const task=picnicDrinkDown(r.sea,x,y);if(task)return task}
 if(edition>=99&&dist(x-768,y-72)<80)return 'toSand'
 if(dist(x-1440,y-77)<77)return 'iceBack'
 if(edition>=157){
  const fruit=r.sea.bubbles.findLast(b=>b.k&&b.size>25&&dist(x-b.x,y-b.y)<b.size+18)
  if(fruit){drag.bub=fruit;return 'popSea'}
 }
 if(edition>=160&&r.sea.crowns){
  const j=r.sea.crowns.findIndex((h,i)=>h.length&&Math.abs(x-beachX(i))<116&&Math.abs(y-crownY(i))<67)
  if(j>=0){drag.hat=j;return 'hatSwap'}
 }
 if(edition>=110){
  const box=pearlBox()
  if(box.pattern.length&&dist(x-1055,y-75)<106){drag.from=-1;return 'necklace'}
  const i=box.worn.findIndex((a,j)=>a.length&&Math.abs(x-beachX(j))<108&&Math.abs(y-neckY(j))<52)
  if(i>=0){drag.from=i;return 'necklace'}
 }
 if(edition>=81){
  if(dist(x-87,y-270)<109)return 'pinwheel'
  if(Math.abs(x-1445)<84&&y>623&&y<947)return 'bubbleWand'
  const b=r.sea.bubbles.find(b=>!b.k&&dist(x-b.x,y-b.y)<b.size+23)
  if(b){drag.bub=b;return 'popSea'}
 }
 if(y<138)return 'none'
 drag.seat=limit(Math.round((x-292)/476),0,2)
 if(edition>=80&&dist(x-beachX(drag.seat),y-921)<86)return 'refill'
 return y<543?'pal':'sundae'
}
function beachBubble(a,x,y){
 if(a.bubbles.length>=26)a.bubbles.shift()
 a.bubbles.push({x,y,size:35+Math.random()*32,speed:.044+Math.random()*.043})
}
function beachMove(r,p,x,y){
 if(r.band){
  if(p.task==='bandKey'){
   const k=bandKey(x,y)
   if(k>=0&&k!==p.note){p.note=k;bandHit(r.band,k,true)}
  }
  return
 }
 if(r.onSand)return sandMove(r.sand,p,x,y)
 if(p.task==='pinwheel')r.sea.spin=Math.min(3,r.sea.spin+dist(p.x-x,p.y-y)*.013)
 if(p.moved&&p.task==='bubbleWand'&&(!p.lastBubble||dist(x-p.lastBubble.x,y-p.lastBubble.y)>80)){
  beachBubble(r.sea,x,y);p.lastBubble={x,y}
 }
}
function beachEat(a,i,k){
 const s=a.plates[i].pop()
 if(!s){talk(460,true);burst(beachX(i),678,'✦',3);return}
 a.guests[k]={s,ms:0,x:beachX(i),y:676}
 talk(s.i===3?441:s.i===2?440:i!==k?461:462,true,[0,2,1][k])
}
function beachUp(r,p){
 if(r.band)return bandUp(r,p)
 if(p.task==='listenGift')return startBand(r,false)
 if(r.onSand)return sandUp(r,p)
 if(edition>=119){
  if(edition>=122&&r.reply&&p.task==='liveStamp')return liveDrop(r.reply,p)
  if(edition>=122&&r.reply&&p.task==='resetLive'){startLive(r.reply);talk(587,true);return}
  if(p.task==='showReply'){r.reply={closed:true,age:0};talk(564,true);return}
  if(p.task==='closeReply'){r.reply=null;return}
  if(p.task==='unwrap'){
   if(r.reply.closed){r.reply.closed=false;r.reply.age=0;if(edition>=122)startLive(r.reply);talk(565,true);burst(768,340,'♥',9)}
   else{r.reply=null;talk(543,true)}
   return
  }
 }
 if(edition>=113&&r.card)return cardUp(r,p)
 if(p.task==='camera')return takeCard(r)
 if(p.task==='openCards')return readCard(r,street().cards.length-1)
 if(p.task==='toSand')return openSand(r)
 const a=r.sea,{seat,task,x,y,moved}=p
 if(task==='beachCup')return serveOnBeach(a,p)
 if(task==='necklace')return giftPearls(a,p)
 if(task==='iceBack'){r.beach=false;fx=[];talk(424,true);return}
 if(task==='pinwheel'){
  a.spin=3
  if(edition>=157&&!moved)fruitBubbles(a,-1)
  else talk(466,true)
  return
 }
 if(task==='bubbleWand'){
  if(!moved)for(let j=0;j<7;j++)beachBubble(a,255+j*167,612+108*Math.sin(j))
  talk(467,true);return
 }
 if(task==='hatSwap')return moveCrown(a,p)
 if(task==='popSea'){
  if(edition>=160&&p.bub.k&&p.moved)return releaseFruit(a,p)
  if(p.bub.k)return popFruit(a,p.bub)
  a.bubbles=a.bubbles.filter(b=>b!==p.bub)
  burst(x,y,'✦',6);talk(468,true);return
 }
 if(task==='refill'){
  const dish=street().gelatos?.[seat]
  a.plates[seat]=dish?clone(dish.stack):[{i:(a.next++%6),marks:[]}]
  talk(463,true);burst(beachX(seat),625,'♥',5);return
 }
 if(task==='pal')return beachEat(a,seat,seat)
 if(task!=='sundae')return
 if(edition>=154&&moved){
  const dest=coolerSlot(a,x,y)
  if(dest>=0&&floatDrop(a,seat,dest))return
 }
 const j=limit(Math.round((x-292)/476),0,2)
 if(moved&&y>=543&&seat!==j&&edition>=80){
  const b=a.plates
  if(!b[seat].length)return
  if(b[j].length>=4){
   const temp=b[j].pop()
   b[j].push(b[seat].pop());b[seat].push(temp)
   talk(465,true)
  }else{b[j].push(b[seat].pop());talk(464,true)}
  burst(beachX(j),625,'✦',5);return
 }
 beachEat(a,seat,j)
}
function beachPal(a,i,dt){
 const g=a.guests[i],x=beachX(i)
 if(g)g.ms+=dt
 const k=g?.s.i,t=g?.ms||0,active=t>445&&t<2560
 const sour=k===3,cold=k===2
 const u=x+(active&&(sour||cold)?Math.sin(t*.04)*9:0)
 const joy=a.joy?.i===i?a.joy.ms:0
 const lift=joy?Math.sin(joy*.009)**2*21:0
 const y=365-lift-(active&&!sour&&!cold?14*Math.abs(Math.sin(t*.006)):0)
 c.save();c.beginPath();c.rect(0,87,1536,484);c.clip()
 if(i===0){
  if(active&&sour)cell(tastePic,4,u,y,449)
  else if(active)cell(flavors,cold?5:2,u,y,449)
  else quadrant(puffBear,0,u,y,446)
 }else if(i===1){
  c.save();c.translate(u,y);partyDress(!g?-1:t<445?0:t<850?1:active?sour?3:cold?4:k===1?5:2:-1,464);c.restore()
 }else{
  c.save();c.translate(u,y+22);c.scale(.91,.91)
  iceBunny(!g?0:t<445?1:t<850?2:active?sour?5:cold?4:3:0,0,0);c.restore()
 }
 if(edition>=110&&!(drag?.task==='necklace'&&drag.from===i&&drag.moved)){
  const beads=(a.worn??pearlBox().worn)[i]
  if(beads.length)necklace(beads,u+[17,3,0][i],neckY(i)+y-365,i===1?97:144)
  if(joy)sparkPearl(u+81,y-62,joy)
 }
 c.restore()
 if(a.crowns?.[i]?.length&&!(drag?.task==='cardHat'&&drag.face===i&&drag.moved)&&!(drag?.task==='hatSwap'&&drag.hat===i&&drag.moved)){
  fruitCrown(a.crowns[i],u,crownY(i)+Math.max(-9,y-365),joy ? .11*Math.sin(joy*.018) : 0)
 }
 if(g?.cup)sipAtBeach(g,i,dt)
 else if(g&&t<445){
  const f=t/445
  if(g.fruit)sprite(g.fruit,g.x+(x-g.x)*f,g.y+([349,310,366][i]-g.y)*f-38*Math.sin(f*pi),109-73*f)
  else iceBall(g.s,g.x+(x-g.x)*f,g.y+(y-g.y)*f-109*Math.sin(f*Math.PI),145-98*f)
 }
 if(g&&t>=445&&t-dt<445)burst(x,y-90,cold?'❄':sour?'✦':'♥',6)
 if(edition>=157&&g?.cup&&t>=2530&&t-dt<2530)fruitBubbles(a,i,g.cup)
 if(g&&t>2640)a.guests[i]=null
}
function beachScene(r,dt){
 if(r.band)return bandScene(r,dt)
 if(r.onSand)return sandScene(r.sand,dt)
 if(r.reply)return replyScene(r,dt)
 if(r.card)return drawCard(r.card,dt)
 const a=r.sea,p=drag
 c.drawImage(icePics[2],0,0,1536,1024)
 for(let i=0;i<3;i++)beachPal(a,i,dt)
 rr(0,797,1536,227,0,'#fff3df')
 for(let j=0;j<20;j++)rr(j*86,797,43,227,0,'#fd909348')
 for(let j=0;j<3;j++)rr(0,797+j*86,1536,43,0,'#fd909348')
 for(let i=0;i<3;i++){
  const x=beachX(i),plate=a.plates[i]
  shadow(x,769,168)
  oval(x,708,172,87,['#77caca','#f693ab','#b099d9'][i])
  oval(x,695,166,83,'#fffaf0')
  oval(x,695,139,64,'#ffdeb1')
  for(const [j,s] of plate.entries()){
   if(a.tumble?.fallen===s)continue
   if(p?.task==='sundae'&&p.seat===i&&p.moved&&j===plate.length-1)continue
   iceBall(s,x+(j-(plate.length-1)/2)*57,665-21*(j%2),150)
  }
  if(edition>=80){
   chip(x,921,71)
   const recipe=street().gelatos?.[i]
   if(recipe)iceBall(recipe.stack.at(-1),x,920,95)
   else iceArt(a.next%6,x,921,100)
   oval(x+47,961,25,25,'#23ac9f');label('+',x+47,959,41,'white')
  }
 }
 if(edition>=151)drawCooler(a,p,dt)
 if(a.tumble)tumblingScoop(a,dt)
 if(p?.task==='sundae'&&p.moved){
  const s=a.plates[p.seat].at(-1)
  if(s)iceBall(s,p.x,p.y-32,160)
 }
 if(edition>=81){
  a.spin*=Math.exp(-dt*.00088);a.rot+=dt*.004*(a.spin+.05)
  rr(80,270,15,344,8,'#ce8658')
  c.save();c.translate(87,270);c.scale(.85,.85);c.rotate(a.rot)
  for(const col of ['#f56e87','#eea63d','#59c4ae','#9988db']){
   c.rotate(Math.PI/2)
   c.beginPath();c.moveTo(0,0);c.lineTo(0,-88);c.quadraticCurveTo(82,-88,0,0);c.fillStyle=col;c.fill()
   c.beginPath();c.moveTo(0,0);c.lineTo(0,-88);c.lineTo(-38,-40);c.fillStyle='#fff1c4';c.fill()
  }
  oval(0,0,16,16,'#ffbe3b');c.restore()
  const held=p?.task==='bubbleWand'&&p.moved
  const u=held?p.x:1445,v=held?p.y:737
  rr(1390,794,110,145,28,'#56c6cb','#30999e',6)
  rr(1383,778,124,32,12,'#9ee9f5');label('★',1445,868,63,'#fff2bf')
  rr(u-10,v-41,20,132,9,'#f98491')
  c.beginPath();c.arc(u,v-47,53,0,Math.PI*2);c.lineWidth=14;c.strokeStyle='#ff8699';c.stroke()
  for(const b of a.bubbles){
   if(b.k){
    if(edition>=160&&p?.bub===b&&p.moved)continue
    if(!driftFruit(a,b,dt))continue
   }else{b.y-=dt*b.speed;b.x+=dt*(a.spin*.053+.017*Math.sin(b.y*.02))}
   const g=c.createRadialGradient(b.x,b.y,0,b.x,b.y,b.size)
   g.addColorStop(0,'#fbf8ff25');g.addColorStop(.78,'#91f4ff61');g.addColorStop(.95,'#f8a8efd8');g.addColorStop(1,'#ffffff')
   if(b.k){oval(b.x,b.y,b.size*.94,b.size*.94,'#fff9f1cf');sprite(b.k,b.x,b.y,b.size*1.32)}
   oval(b.x,b.y,b.size,b.size,g);oval(b.x-b.size*.36,b.y-b.size*.49,12,7,'#fffef4')
  }
  if(a.pops?.length)popRings(a,dt)
  if(edition>=160)hatMotion(a,p,dt)
  a.bubbles=a.bubbles.filter(b=>b.y>82&&b.x<1590)
 }
 if(edition>=110){
  if(a.joy)a.joy.ms=Math.max(0,a.joy.ms-dt)
  const box=pearlBox()
  if(box.pattern.length){
   rr(940,12,230,117,47,'#fff2d6','#fffdf1',7)
   rr(949,21,212,98,40,'#b95767','#eda48a',5)
   necklace(box.pattern,1055,73,165)
  }
  if(p?.task==='necklace'&&p.moved){
   for(let i=0;i<3;i++)if(i!==p.from)sparkPearl(beachX(i),neckY(i),now())
   necklace(p.from<0?box.pattern:box.worn[p.from],p.x,p.y-18,192)
  }
 }
 if(edition>=113){
  if(edition>=119&&street().reply)envelope(1440,507,.37)
  if(edition>=125&&street().giftTune?.length){chip(89,530,59,'#ffe2a0');label('♫',89,528,68,'#9254a6')}
  cardCamera(501,72)
  if(street().cards?.length)icon('album',1263,72,55)
 }
 if(edition>=99){chip(768,72,64);sandArt(3,768,72,106)}
 chip(1440,77,59);iceArt(6,1440,96,76);iceArt(0,1440,57,69)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}

// The box keeps a pattern. Each friend can wear their own copy.
function goodPearls(box){
 const valid=a=>Array.isArray(a)&&a.length<=9&&a.every(k=>[0,1,2].includes(k))
 return box&&valid(box.pattern)&&Array.isArray(box.worn)&&box.worn.length===3&&box.worn.every(valid)
}
function pearlBox(){return street().pearls??={pattern:[],worn:[[],[],[]]}}
function neckY(i){return [502,393,514][i]}
function necklace(beads,x,y,width){
 if(!beads.length)return
 const n=beads.length,r=Math.min(19,width/(2*n)+2)
 c.save();c.translate(x,y)
 c.beginPath();c.moveTo(-width*.5,-width*.18);c.quadraticCurveTo(0,width*.46,width*.5,-width*.18)
 c.strokeStyle='#a65f39';c.lineWidth=7;c.stroke()
 c.strokeStyle='#ffdf83';c.lineWidth=4;c.stroke()
 beads.forEach((k,i)=>{
  const u=(i+.5)/n-.5
  pearl(width*u,width*(.14-1.28*u*u),r,k)
 })
 c.restore()
}
function giftPearls(a,p){
 const box=pearlBox(),from=p.from
 const to=p.moved?(p.y>140&&p.y<580?limit(Math.round((p.x-292)/476),0,2):-1):
  from<0?(box.worn.findIndex(v=>!v.length)+3)%3:-1
 if(to<0){
  if(from<0)return
  box.pattern=box.worn[from];box.worn[from]=[]
  talk(540,true);burst(1055,80,'✦',6)
 }else{
  if(from===to)return
  if(from<0)box.worn[to]=box.pattern.slice()
  else [box.worn[from],box.worn[to]]=[box.worn[to],box.worn[from]]
  a.joy={i:to,ms:1280}
  talk(from>=0&&box.worn[from].length?539:536+to,true)
  burst(beachX(to),neckY(to),'♥',7)
 }
 save()
}

function validCards(cards){
 const trio=(a,test)=>Array.isArray(a)&&a.length===3&&a.every(test)
 return Array.isArray(cards)&&cards.length<=6&&cards.every(d=>d&&
  (d.crowns===undefined||trio(d.crowns,h=>Array.isArray(h)&&h.length<=3&&h.every(k=>[1,2,3].includes(k))))&&
  goodPearls({worn:d.worn,pattern:[]})&&trio(d.faces,k=>Number.isInteger(k)&&k>=-1&&k<6)&&
  Array.isArray(d.stickers)&&d.stickers.length<=20&&d.stickers.every(o=>o&&[6,7,8].includes(o.k)&&
  Number.isFinite(o.x)&&o.x>=145&&o.x<=1391&&Number.isFinite(o.y)&&o.y>=207&&o.y<=703))
}
function takeCard(r){
 r.card={data:{worn:clone(pearlBox().worn),faces:r.sea.guests.map(g=>g?g.s.i:-1),stickers:[]},index:-1,flash:360}
 if(edition>=163&&r.sea.crowns?.some(h=>h.length))r.card.data.crowns=clone(r.sea.crowns)
 fx=[];talk(r.card.data.crowns?655:542,true)
}
function readCard(r,index){
 r.card={data:clone(street().cards[index]),index,flash:0}
 fx=[];talk(548,true)
}
function cardDown(card,x,y){
 if(edition>=116){
  if(card.sending)return 'waitPost'
  if(card.addressing){
   if(dist(x-1437,y-71)<75)return 'cancelPost'
   if(y>715&&Math.abs(x-768)<510){drag.to=limit(Math.round((x-768)/330)+1,0,2);return 'address'}
   return 'none'
  }
  if(dist(x-1056,y-72)<76)return 'writePost'
 }
 if(edition>=166&&card.index>=0&&card.data.crowns&&dist(x-761,y-70)<78)return 'wearAgain'
 if(dist(x-1437,y-71)<75)return 'exitCard'
 if(dist(x-1260,y-71)<73)return 'clearStamp'
 if(y>797){
  if(x>1180)return 'keepCard'
  if(x<290)return 'retake'
  if(x>414&&x<1107){drag.stamp=6+Math.floor((x-414)/231);return 'addStamp'}
 }
 if(y<154||y>766)return 'none'
 if(x<126||x>1410)return x<126?'previousCard':'nextCard'
 drag.markIndex=card.data.stickers.findLastIndex(o=>dist(x-o.x,y-o.y)<89)
 if(drag.markIndex>=0)return 'moveStamp'
 drag.face=limit(Math.floor((x-126)/428),0,2)
 if(edition>=166&&card.data.crowns?.[drag.face].length&&Math.abs(x-369-399*drag.face)<105&&
    Math.abs(y-81-crownY(drag.face)*1288/1536)<59)return 'cardHat'
 return 'pose'
}
function cardUp(r,p){
 const v=r.card,d=v.data,a=d.stickers,{x,y,task,moved}=p
 if(task==='cardHat'||task==='wearAgain')return cardHatDrop(r,p)
 if(task==='writePost'){v.addressing=true;talk(550,true);return}
 if(task==='cancelPost'){v.addressing=false;return}
 if(task==='address'){
  street().letter={data:clone(d),who:p.to,seal:-1}
  v.sending=1720;v.to=p.to;save();talk(551+p.to,true);return
 }
 if(task==='exitCard'){r.card=null;fx=[];return}
 if(task==='retake'){r.card=null;fx=[];talk(549,true);return}
 if(task==='keepCard'){
  const cards=street().cards??=[]
  if(v.index>=0)cards[v.index]=clone(d)
  else{cards.push(clone(d));if(cards.length>6)cards.shift()}
  save();r.card=null;talk(547,true);burst(1263,95,'♥',8);return
 }
 if(task==='previousCard'||task==='nextCard'){
  const n=street().cards?.length
  if(n>1&&v.index>=0)readCard(r,(v.index+n+(task==='nextCard'?1:-1))%n)
  return
 }
 if(task==='clearStamp'){a.pop();return}
 if(task==='pose'){
  const poses=[-1,0,3,2],i=p.face
  d.faces[i]=poses[(poses.indexOf(d.faces[i])+1)%poses.length]
  const k=d.faces[i]
  talk(k===-1?543:k===3?441:k===2?440:462,true,[0,2,1][i])
  burst(x,y,'♥',4);return
 }
 if(task!=='moveStamp'&&task!=='addStamp')return
 let k=p.stamp
 if(task==='moveStamp'){
  k=a.splice(p.markIndex,1)[0].k
  if(!moved||y>779)return
 }
 const spots=[[237,637],[1298,645],[581,241],[962,237],[777,685],[226,235],[1310,241]]
 const pos=spots[a.length%spots.length]
 const u=moved?limit(x,145,1391):pos[0],w=moved?limit(y,207,703):pos[1]
 if(a.length>=20)a.shift()
 a.push({x:u,y:w,k});talk(544+k-6,true);burst(u,w,'✦',4)
}
function cardCamera(x,y){
 chip(x,y,59)
 rr(x-26,y-41,50,25,10,'#217e87')
 rr(x-47,y-29,94,65,16,'#45bdbe','#267988',4)
 oval(x,y+3,26,26,'#fff7de');oval(x,y+3,19,19,'#23495d')
 oval(x-6,y-4,7,7,'#96e5fd');oval(x+32,y-16,5,5,'#ffe669')
}
function drawCard(v,dt){
 const p=drag,d=v.data
 c.drawImage(icePics[2],0,0,1536,1024)
 rr(0,0,1536,1024,0,'#24627686')
 cardPicture(v)
 if(v.inbox)return
 if(v.addressing){
  addressScene(v,dt);return
 }
 cardTools(v,dt)
}
function cardPicture(v){
 const d=v.data,p=drag
 rr(83,137,1370,646,36,'#96645180')
 rr(83,125,1370,646,36,'#fff9ea','#ffdec5',8)
 c.save();c.beginPath();c.rect(124,163,1288,566);c.clip()
 c.translate(124,81);c.scale(1288/1536,1288/1536)
 c.drawImage(icePics[2],0,0,1536,1024)
 const mock={crowns:d.crowns,worn:d.worn,guests:d.faces.map(i=>i<0?null:{s:{i},ms:1260})}
 for(let i=0;i<3;i++){
  beachPal(mock,i,0)
  oval(beachX(i),704,154,52,['#60bebe','#ff98b3','#ab9deb'][i])
  oval(beachX(i),693,144,48,'#fff4dd')
  iceBall({i:d.faces[i]<0?[0,4,3][i]:d.faces[i],marks:[]},beachX(i),654,143)
 }
 c.restore()
 for(const [i,o] of d.stickers.entries()){
  if(p?.task==='moveStamp'&&p.moved&&i===p.markIndex)continue
  sandArt(o.k,o.x,o.y,148,Math.sin(i*7+4)*.19)
 }
}
function cardTools(v,dt){
 const d=v.data,p=drag
 if(edition>=166)cardHatTools(v,p)
 if(edition>=116)envelope(1056,72,.39)
 if(v.index>=0&&street().cards.length>1){
  for(const dir of [-1,1]){
   chip(768+dir*694,441,50)
   label(dir<0?'‹':'›',768+dir*694,436,80,'#16735c')
  }
  street().cards.forEach((_,i)=>oval(768+(i-(street().cards.length-1)/2)*40,750,10,10,i===v.index?'#db5063':'#eac7a6'))
 }
 for(let j=0;j<3;j++){
  const x=529+j*231
  chip(x,897,85);sandArt(6+j,x,896,132)
 }
 cardCamera(191,897);icon('heart',1335,897,82,'#ff728b','white')
 icon('undo',1260,71,56);icon('close',1437,71,56)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
 if(p?.moved&&(p.task==='addStamp'||p.task==='moveStamp'))sandArt(p.stamp??d.stickers[p.markIndex].k,p.x,p.y-25,158)
 if(v.flash>0){
  v.flash=Math.max(0,v.flash-dt)
  c.save();c.globalAlpha=v.flash/480;rr(0,0,1536,1024,0,'white');c.restore()
 }
}

function validLetter(m){
 return m&&[0,1,2].includes(m.who)&&[-1,0,1,2].includes(m.seal)&&validCards([m.data])
}
function envelope(x,y,scale,who=-1){
 c.save();c.translate(x,y);c.scale(scale,scale)
 rr(-174,-107,348,228,28,'#97453165')
 rr(-174,-114,348,228,26,'#fff7d8','#d87459',10)
 c.lineWidth=7;c.strokeStyle='#eda676';c.beginPath()
 c.moveTo(-162,96);c.lineTo(0,-18);c.lineTo(162,96);c.stroke()
 c.beginPath();c.moveTo(-164,-96);c.lineTo(0,30);c.lineTo(164,-96)
 c.fillStyle='#ffdfa1';c.fill();c.stroke()
 if(who>=0){chip(0,6,83);toy(who,0,6,166)}
 else{oval(0,9,48,48,'#e75860');label('♥',0,13,66,'white')}
 c.restore()
}
function addressScene(v,dt){
 if(v.sending){
  v.sending=Math.max(0,v.sending-dt)
  const t=1-v.sending/1720
  rr(0,0,1536,1024,0,'#336e879d')
  const x=768+1072*t**4,y=629-372*Math.sin(t*Math.PI*.84)
  c.save();c.translate(x,y);c.rotate(-.18+.11*Math.sin(t*8))
  for(const dir of [-1,1]){
   c.save();c.scale(dir,1);c.translate(163,0);c.rotate(.49*Math.sin(t*20))
   for(let j=0;j<3;j++)oval(65-j*14,-55+j*42,104-j*15,31,'#fffdf1')
   c.restore()
  }
  envelope(0,0,1,v.to);c.restore()
  if(!v.sending){if(edition>=142){tasting.card=null;rememberPlace('post')}goNest();tasting.who=v.to;tasting.mail={closed:true,age:0};talk(554,true)}
  return
 }
 rr(161,755,1214,260,81,'#fff1cf','#fffdf2',8)
 for(let i=0;i<3;i++)envelope(438+330*i,881,.83,i)
 icon('close',1437,71,56)
}
function mailUp(r,p){
 if(p.task==='readLetter'){r.mail={closed:true,age:0};talk(561,true);return true}
 if(!r.mail)return false
 const m=street().letter
 if(p.task==='replyInk'){
  r.mail=null;r.paper=true;r.ink??=0
  talk(562,true);return true
 }
 if(p.task==='closeLetter'){r.mail=null;return true}
 if(p.task==='unseal'){
  r.mail.closed=false;r.mail.age=0;r.who=m.who
  talk(m.data.crowns?656:555+m.who,true);burst(768,510,'♥',9)
 }
 if(p.task==='stampLetter'){
  m.seal=p.seal;r.mail.age=0;save();talk(558+p.seal,true);burst(1284,620,'✦',8)
 }
 return true
}
function letterSeal(i,x,y,w){
 c.save();c.translate(x,y);c.scale(w/160,w/160)
 for(let j=0;j<15;j++){
  const a=j*2*Math.PI/15
  oval(63*Math.cos(a),63*Math.sin(a),17,17,'#fff7d6')
 }
 oval(0,0,68,68,['#ffacb2','#a1e1d7','#9dcfea'][i])
 if(i===0)label('♥',0,6,104,'#d53756')
 if(i===1){
  for(let j=0;j<6;j++){c.rotate(Math.PI/3);oval(0,31,16,25,'#fffaf0')}
  oval(0,0,19,19,'#ffb731')
 }
 if(i===2)sandArt(7,0,0,115)
 c.restore()
}
function mailScene(r,dt){
 const m=street().letter,v=r.mail
 v.age+=dt
 c.drawImage(nestArt,0,0,1536,1024);rr(0,0,1536,1024,0,'#49375270')
 if(v.closed){
  const lift=Math.abs(Math.sin(v.age*.004))
  shadow(768,858,332)
  toy(m.who,768,365-lift*16,584)
  envelope(768,628-lift*24,1.64)
  sparkPearl(1025,472,v.age)
 }else{
  cardPicture({data:m.data})
  if(edition>=119){
   chip(1290,71,57)
   drawPaper({lines:[]},1290,71,.073)
  }
  if(m.seal>=0)letterSeal(m.seal,1284,620,175+24*Math.max(0,1-v.age/450))
  rr(215,793,1106,215,76,'#fee6c3','#fff9e5',8)
  for(let i=0;i<3;i++)letterSeal(i,468+i*300,900,159)
 }
 icon('close',1437,71,56);icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}

function validDrawing(lines){
 return Array.isArray(lines)&&lines.length<=150&&lines.every(l=>l&&(l.mode===undefined||(edition>=186&&l.ink<7&&Number.isInteger(l.mode)&&l.mode>0&&l.mode<=6))&&Number.isInteger(l.ink)&&l.ink>=0&&l.ink<12&&
  Array.isArray(l.dots)&&l.dots.length<=(l.ink>=8?24:280)&&l.dots.every(pt=>Array.isArray(pt)&&pt.length===2&&
  Number.isFinite(pt[0])&&Math.abs(pt[0])<=626&&Number.isFinite(pt[1])&&Math.abs(pt[1])<=330))
}
function replyScene(r,dt){
 const v=r.reply
 v.age+=dt
 c.drawImage(icePics[2],0,0,1536,1024)
 if(edition>=122&&v.live)return liveScene(v)
 const lift=16*Math.sin(v.age*.005)
 for(let i=0;i<3;i++){
  const x=beachX(i)
  c.save();c.translate(x,246+lift*Math.cos(2*i));c.scale(.73,.73);c.translate(-x,-345)
  beachPal({guests:[0,1,2].map(()=>v.closed?null:{ms:1220,s:{i:0}})},i,0)
  c.restore()
 }
 if(edition>=122)rr(0,354,1536,676,0,'#f0b26c')
 if(v.closed){
  shadow(768,877,277)
  envelope(768,669+lift,1.58)
  sparkPearl(1020,541+lift,v.age)
 }else{
  drawPaper({lines:street().reply},768,710,.79)
  for(const dir of [-1,1])sparkPearl(768+dir*522,441+lift,v.age)
 }
 icon('close',1437,71,56);icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}

// Reply tokens are local to a play session. The original drawing stays intact.
function startLive(v){
 v.age=0;v.live=new Set();v.tokens=[];v.hats=[];v.bites=[];v.rain=null;v.rainbow=0
 const lines=street().reply
 for(let i=lines.length-1;i>=0&&v.tokens.length<48;i--){
  const line=lines[i]
  if(line.ink<8)continue
  for(const pt of line.dots){
   if(v.tokens.length>=48)break
   if(lines.slice(i+1).some(l=>l.ink===7&&erasedPoint(l.dots,pt)))continue
   v.live.add(pt);v.tokens.unshift({k:line.ink,x:768+.79*pt[0],y:710+.79*pt[1],until:0})
  }
 }
}
function erasedPoint(dots,[x,y]){
 return dots.some(([a,b],i)=>{
  const [u,v]=dots[i-1]??[a,b],dx=a-u,dy=b-v
  const f=limit(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1),0,1)
  return dist(x-u-f*dx,y-v-f*dy)<47
 })
}
function liveDown(v,x,y){
 if(dist(x-1437,y-71)<76)return 'closeReply'
 if(dist(x-1260,y-71)<72)return 'resetLive'
 drag.token=v.tokens.findLast(t=>dist(x-t.x,y-t.y)<79)
 if(drag.token)return 'liveStamp'
 if(y<400){
  drag.friend=limit(Math.round((x-292)/476),0,2)
  return 'liveStamp'
 }
 return 'none'
}
function liveDrop(v,p){
 const t=p.token
 if(!t){
  const i=p.friend
  v.hats[i]=null;v.bites[i]=v.age+1360
  burst(beachX(i),258,'♥',4);talk(543,true);return
 }
 const i=limit(Math.round((p.x-292)/476),0,2)
 if(p.moved&&p.y<402&&t.k!==9){
  if(t.k===11){v.bites[i]=v.age+1820;talk(581+i,true)}
  else{v.hats[i]=t.k;talk(t.k===8?584:585,true)}
  burst(beachX(i),211,'♥',6);t.until=v.age+720;return
 }
 if(p.moved){
  t.x=limit(p.x,321,1215);t.y=limit(p.y,479,941)
 }
 t.until=v.age+1520
 let line=576+t.k-8
 if(t.k===9){
  v.rain={x:t.x,y:t.y,end:v.age+2250}
  const flowers=v.tokens.filter(o=>o.k===10&&Math.abs(o.x-t.x)<136&&o.y>t.y-80)
  for(const o of flowers)o.bloom=v.age+3000
  if(flowers.length)line=580
  v.rainbow=v.age+4800
 }
 talk(line,true)
}
function liveScene(v){
 const p=drag
 if(v.rainbow>v.age&&v.rain&&v.age>v.rain.end-960){
  const grow=limit((v.age-v.rain.end+960)/670,0,1)
  if(!v.rain.said&&v.age>v.rain.end-250){
   v.rain.said=true
   if(now()-lastTalk>1550)talk(586,true)
  }
  c.save()
  for(let i=0;i<6;i++){
   c.beginPath();c.arc(768,463,431-i*18,Math.PI,Math.PI*(1+grow))
   c.strokeStyle=paintBox[i];c.lineWidth=19;c.stroke()
  }
  c.restore()
 }
 for(let i=0;i<3;i++){
  const x=beachX(i),bite=(v.bites[i]||0)-v.age
  const y=253+4*Math.sin(v.age*.004+i)-(bite>0?15*Math.abs(Math.sin(bite*.006)):0)
  c.save();c.translate(x,y);c.scale(.79,.79);c.translate(-x,-350)
  const guests=[null,null,null]
  if(bite>0)guests[i]={ms:1250,s:{i:0}}
  beachPal({guests},i,0)
  c.restore()
  if(v.hats[i]){
   c.save();c.translate(x+[94,50,-96][i],y-[105,149,108][i]+5*Math.sin(v.age*.009));c.rotate(.11*Math.sin(v.age*.006))
   printStamp(v.hats[i],0,0,112);c.restore()
  }
 }
 rr(0,390,1536,640,0,'#f4bc82')
 rr(0,390,1536,16,0,'#ffe2ac')
 for(let i=1;i<5;i++)rr(0,390+141*i,1536,6,0,'#e6a874')
 drawPaper({lines:street().reply,live:v.live},768,710,.79)
 if(v.rain&&v.age<v.rain.end){
  const r=v.rain
  for(let j=0;j<22;j++){
   const d=(v.age*.002+j*.271)%1
   oval(r.x+84*Math.sin(51*j)+8*d,r.y+15+d*(971-r.y),4,9,'#55c6ef')
  }
 }
 for(const t of v.tokens){
  const a=t.until-v.age,held=p?.token===t&&p.moved
  const rise=t.bloom>v.age?Math.sin((t.bloom-v.age)*Math.PI/3000):0
  const bounce=a>0&&t.k===8?34*Math.abs(Math.sin(a*.009)):0
  c.save();c.translate(held?p.x:t.x,(held?p.y-18:t.y)-bounce-rise*36)
  c.rotate(Math.sin(v.age*.005+t.x)*(a>0?.24:.04))
  printStamp(t.k,0,0,held?149:104+74*rise+(a>0?13:0))
  if(t.k===11&&a>0)sparkPearl(39,-37,v.age)
  c.restore()
 }
 icon('undo',1260,71,54);icon('close',1437,71,56)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}

// A short melody goes from the home xylophone to the picnic.
const shoreNotes=['#fb5f74','#f8853e','#f9bd34','#8ac54c','#28b69e','#32a7df','#8971dc','#d168ba']
function startBand(r,fresh){
 r.band={notes:street().giftTune.slice(),tempo:1,step:0,age:0,wait:600,playing:true,key:-1,pulse:0,dancer:-1}
 fx=[];talk(fresh?588:589,true)
}
function bandKey(x,y){return x>=104&&x<1432&&y>613&&y<867?Math.floor((x-104)/166):-1}
function bandDown(x,y){
 if(dist(x-1437,y-71)<80)return 'leaveBand'
 const k=bandKey(x,y)
 if(k>=0){drag.note=k;bandHit(tasting.band,k,true);return 'bandKey'}
 if(y>873){
  if(x>=543&&x<1008){drag.tempo=Math.floor((x-543)/155);return 'tempo'}
  if(x<512)return 'solo'
  if(x>1018)return 'chorus'
 }
 if(y>=138&&y<566){drag.dancer=limit(Math.round((x-292)/476),0,2);return 'dance'}
 return 'none'
}
function bandHit(a,k,manual){
 if(manual){a.playing=false;a.step=0;a.dancer=-1}
 a.key=k;a.pulse=340;a.lead=a.dancer>=0?a.dancer:k%3
 playMallet(k,street().giftVoice);burst(187+k*166,640,'♪',3)
}
function bandUp(r,p){
 const a=r.band
 if(p.task==='leaveBand'){r.band=null;fx=[];audio.pause();return}
 if(p.task==='tempo'){a.tempo=p.tempo;talk(590+a.tempo,true);a.wait=420;return}
 if(p.task==='solo'){a.playing=false;a.step=0;a.key=-1;talk(593,true);return}
 if(p.task==='chorus'||p.task==='dance'){
  a.dancer=p.task==='dance'?p.dancer:-1
  a.step=0;a.playing=true;a.wait=440;a.key=-1;talk(p.task==='dance'?594:589,true)
 }
}
function bandScene(r,dt){
 const a=r.band
 a.age+=dt;a.pulse=Math.max(0,a.pulse-dt)
 if(a.playing&&!S.paused&&!document.hidden&&!bell&&!$('family').open){
  a.wait-=dt
  const speech=(lastId<267||lastId>274)&&!audio.paused&&!audio.ended
  if(a.wait<=0&&!speech){
   if(a.step===a.notes.length){a.playing=false;talk(595,true);burst(768,235,'♥',8)}
   else{
    bandHit(a,a.notes[a.step++],false)
    if(edition>=130&&street().giftGaps){
     while(a.step<a.notes.length&&street().giftGaps[a.step]===0)bandHit(a,a.notes[a.step++],false)
     a.wait=a.step===a.notes.length?800:Math.max(65,street().giftGaps[a.step]*[1.6,1,.63][a.tempo])
    }else a.wait=a.step===a.notes.length?800:[675,430,265][a.tempo]
   }
  }
 }
 c.drawImage(icePics[2],0,0,1536,1024)
 for(let i=0;i<3;i++){
  const x=beachX(i),dance=a.pulse&&a.lead===i
  const swing=dance?Math.sin(Math.PI*a.pulse/340):0
  c.save();c.translate(x,353-swing*52)
  c.rotate((i===1?-.12:.12)*swing+.024*Math.sin(a.age*.004+i))
  c.scale(.87,.87);c.translate(-x,-355)
  const guests=[null,null,null]
  if(dance)guests[i]={ms:1300,s:{i:0}}
  beachPal({guests},i,0)
  c.restore()
  if(dance)label('♫',x+146,248-76*swing,76,shoreNotes[a.key])
 }
 rr(45,517,1446,492,75,'#f3bb7a','#ffebbd',10)
 rr(77,533,1382,69,32,'#fff5dc')
 const pitch=Math.min(79,1280/a.notes.length)
 a.notes.forEach((k,i)=>{
  const x=768+(i-(a.notes.length-1)/2)*pitch
  oval(x,566,19,19,shoreNotes[k])
  if(i===a.step-1){c.strokeStyle='#5e3c74';c.lineWidth=6;c.stroke()}
 })
 for(let i=0;i<8;i++){
  const x=113+166*i,y=614+(i===a.key&&a.pulse?13:0)
  rr(x,y+12,148,220,32,'#88462f')
  rr(x,y,148,220,32,shoreNotes[i],'#fff4cd',5)
  oval(x+74,y+28,9,9,'#fffbe9');oval(x+74,y+190,9,9,'#fffbe9')
  label('♪',x+74,y+104,i===a.key&&a.pulse?104:69,'white')
 }
 for(let i=0;i<3;i++){
  const x=620+i*155
  chip(x,934,53,i===a.tempo?'#1a9982':'#fff3dc')
  label('›'.repeat(i+1),x,927,57,i===a.tempo?'white':'#975333')
 }
 chip(330,931,58,'#ffd3dc');label('♪',330,927,70,'#c43e63')
 chip(1206,931,58,'#29a285');label('▶',1209,930,52,'white')
 icon('close',1437,71,56);icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}
