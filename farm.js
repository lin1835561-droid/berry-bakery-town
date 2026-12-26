const orchard=new Image()
orchard.src='@orchard'
const sprouts=new Image()
sprouts.src='@sprouts'
const rowX=[286,768,1248]
function checkCrops(a){
 if(!Array.isArray(a)||a.length!==3||!a.every(p=>Array.isArray(p)&&p.length===2&&[1,2,3].includes(p[0])&&Number.isInteger(p[1])&&p[1]>=0&&p[1]<=4))throw Error()
}
function crops(){return street().crops??=[[1,4],[2,2],[3,0]]}
function openFarm(){
 crops();fx=[];tasting={farm:true,age:0,seed:3,pour:[0,0,0],rain:0,flight:[],shake:0,pet:0,chick:0}
 if(edition>=57)tasting.guest={who:street().who,x:625,y:263,meal:0,chew:0,wet:0,hug:0}
 talk(305,true);save()
}
function farmArrow(r){
 chip(1458,488,63,'#fff5c9')
 sprite(1,1436,484,78)
 label('❯',1487+4*Math.sin(r.age*.004),485,55,'#138477')
}
function plotAt(x,y){return y>=302&&y<743?rowX.findIndex(a=>Math.abs(a-x)<236):-1}
function farmDown(r,x,y){
 if(r.pond?.mode)return pondDown(r.pond,x,y)
 if(r.unpack)return packDown(r,x,y)
 if(edition>=53){
  if(r.room)return barnDown(r,x,y)
  if(x<245&&y>=120&&y<340){drag.room=1;return 'visit'}
  if(x>1328&&y>=195&&y<350){drag.room=2;return 'visit'}
  const i=barnMenu(x,y)
  if(i>=0){drag.room=i+1;return 'visit'}
 }
 if(dist(x-300,y-66)<69)return 'farmBack'
 if(dist(x-1434,y-96)<92)return 'farmHome'
 if(edition>=61&&dist((x-1001)/138,(y-415)/74)<1)return 'pondGate'
 if(r.guest&&byGuest(r,x,y))return 'guest'
 if(y>740){
  if(x<607){drag.seed=limit(1+Math.floor(x/201),1,3);return 'sow'}
  if(x<902){drag.wet=new Set();return 'water'}
  if(x<1148)return 'cloud'
  return 'harvest'
 }
 if(y<346&&!(y>301&&x>585&&x<956&&crops()[1][1]===4)){
  if(x<542)return 'cow'
  if(x>1064)return 'hen'
  if(x>938)return 'sun'
  return 'mill'
 }
 drag.plot=plotAt(x,y)
 return 'plot'
}
function farmFly(r,k,x,y,u,v){
 r.flight.push({k,x,y,u,v,t:0})
 if(r.flight.length>14)r.flight.shift()
}
function advanceCrop(r,j){
 const a=crops()[j]
 if(!a[1]){a[0]=r.seed;a[1]=1}
 else a[1]=Math.min(4,a[1]+1)
 r.pour[j]=1050
 burst(rowX[j],501,a[1]===4?'♥':'✦',4)
}
function farmMove(r,p,x,y){
 if(r.pond?.mode)return pondMove(r.pond,p,x,y)
 if(r.room)return barnMove(r,p,x,y)
 if(!p.moved||p.task!=='water')return
 const n=Math.max(1,Math.ceil(dist(x-p.x,y-p.y)/40))
 for(let i=1;i<=n;i++){
  const j=plotAt(p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
  if(j<0||p.wet.has(j))continue
  p.wet.add(j);advanceCrop(r,j)
 }
}
function collectFarm(r,k,x,y){
 if(S.basket.length>=12){if(edition>=56)unpack(r);r.shake=850;talk(314,true);return false}
 const m=S.market
 if(m&&m.key===S.basket.join(',')&&m.checked.length===S.basket.length){
  m.checked.push(false);m.bags?.push(false);m.paid=false;m.key=[...S.basket,k].join(',')
 }
 S.basket.push(k);farmFly(r,k,x,y,1310,836)
 talk([0,309,310,311,312,313,319][k],true)
 return true
}
function farmUp(r,p){
 if(r.pond?.mode)return pondUp(r,p)
 if(edition>=142&&!r.room&&['visit','pondGate'].includes(p.task))r.viaYard=true
 if(p.task==='pondGate')return enterPond(r)
 if(r.unpack)return packUp(r,p)
 if(edition>=56&&(p.task==="cart"||p.task==="harvest"&&!p.moved))return unpack(r)
 if(r.room)return barnUp(r,p)
 if(r.guest&&serveGuest(r,p))return
 if(p.task==='visit')return visitBarn(r,p.room)
 const {x,y,task,moved}=p
 if(task==='farmBack'){
  toPlaza(false);if(edition<142)tasting.side=true;save();return
 }
 if(task==='farmHome'||task==='harvest'&&!moved){goNest();tasting.zone=1;talk(315,true);return}
 const j=plotAt(x,y)
 if(task==='sow'){
  r.seed=p.seed
  if(moved&&j>=0){crops()[j]=[r.seed,1];burst(rowX[j],541,'✦',5);talk(306,true)}
  else talk(phrase[r.seed],true)
 }else if(task==='plot'&&p.plot>=0){
  const a=crops()[p.plot],u=rowX[p.plot]
  if(a[1]===4){
   if(moved&&y<344&&(x<542||x>1064)){
    r.pet=x<542?1:2;r.love=1450;burst(x,y,'♥',8);talk(316,true);a[1]=2
   }else if(moved&&j>=0&&j!==p.plot){
    const beds=crops();[beds[j],beds[p.plot]]=[beds[p.plot],beds[j]];talk(306,true)
   }else if(!moved||x>1130&&y>720){
    if(collectFarm(r,a[0],u,427))a[1]=2
   }
  }else if(!moved){
   advanceCrop(r,p.plot);talk(a[1]===1?306:a[1]===2?308:307,true)
  }
 }else if(task==='water'){
  if(!moved)rowX.forEach((_,i)=>advanceCrop(r,i))
  if(!moved||p.wet.size)talk(307,true)
 }else if(task==='cloud'||task==='sun'){
  r.rain=task==='sun'||r.rain?0:3300;r.nextRain=2800
  talk(r.rain?317:318,true)
 }else if(task==='cow'||task==='hen'||task==='mill'){
  const k=task==='cow'?4:task==='hen'?5:6
  if(task==='hen'&&moved&&j>=0){r.chick=3200;r.chickX=x;talk(320,true)}
  else collectFarm(r,k,k===4?417:k===5?1194:780,236)
 }else if(task==='harvest'&&moved&&S.basket.length){
  const k=S.basket.at(-1)
  if(j>=0&&k<=3){crops()[j]=[k,1];talk(306,true)}
  if(x>1320&&y<205){goNest();tasting.zone=1;return}
 }
 save()
}
function farmPlant(r,i){
 const [k,level]=crops()[i],x=rowX[i],t=r.age*.004
 if(!level){
  for(let j=-1;j<=1;j++)oval(x+j*70,578,24,13,'#422411')
  return
 }
 if(level===1){
  for(let j=-1;j<=1;j++)oval(x+j*70,568,14,9,'#ffdf96')
  return
 }
 if(level===4){
  const w=k===2?290:267
  shadow(x,591,170)
  c.save();c.translate(x,601);c.rotate(.022*Math.sin(t+i))
  c.drawImage(sprouts,(k-1)*sprouts.width/3,0,sprouts.width/3,sprouts.height,-w/2,-w,w,w)
  c.restore()
 }else{
  const y=level===2?509:437
  rr(x-10,y,20,578-y,10,'#3d943e')
  for(const side of [-1,1]){
   c.save();c.translate(x,y+30);c.rotate(side*.62)
   oval(side*57,0,68,32,'#328644');oval(side*57,-7,63,28,'#80c644')
   rr(side>0?4:-94,-5,90,6,3,'#bfe65d');c.restore()
  }
  if(level===3)styleSticker(2,x,y,133)
 }
 if(r.pour[i])for(let j=0;j<13;j++){
  const u=x+Math.sin(j*5)*120,v=355+(r.age*.33+j*47)%208
  oval(u,v,6,11,'#9be3ff')
 }
}
function farmScene(r,dt){
 if(r.pond?.mode)return pondScene(r,dt)
 if(r.room){barnScene(r,dt);if(edition>=56)drawPack(r);return}
 r.age+=dt
 const t=r.age*.004,p=drag
 for(const k of ['shake','rain','chick','love'])r[k]=Math.max(0,(r[k]||0)-dt)
 if(r.rain&&r.nextRain>0&&r.rain<r.nextRain){
  rowX.forEach((_,i)=>{if(crops()[i][1])advanceCrop(r,i)})
  r.nextRain-=1020;save()
 }
 c.drawImage(orchard,0,0,1536,1024)
 if(r.rain){
  rr(0,0,1536,765,0,'#35679f38')
  for(let i=0;i<62;i++)rr(i*371%1530,87+(r.age*.55+i*127)%636,6,22,3,'#b6edffce')
  prop(4,777,115,279)
 }
 for(let i=0;i<3;i++){r.pour[i]=Math.max(0,r.pour[i]-dt);farmPlant(r,i)}
 if(edition>=61)pondGate(r)
 if(r.guest)drawGuest(r,dt)
 if(r.love)label('♥',r.pet===1?421:1194,120+17*Math.sin(t*3),81,'#eb435c')
 if(r.chick&&edition>=56){
  const x=limit(r.chickX+(3200-r.chick)*.13,90,1410)
  plush(2,r.chick<670?3:7+Math.floor(r.age/160)%2,x,663,121,1)
 }else if(r.chick){
  const x=limit(r.chickX+(3200-r.chick)*.08,90,1420),y=677-Math.abs(Math.sin(t*3))*25
  shadow(x,y+49,66);oval(x,y,49,54,'#ffcf44');oval(x,y-34,43,38,'#ffe077')
  for(const a of [-1,1])oval(x+18*a,y-41,6,8,'#632d26')
  oval(x,y-24,13,7,'#f78331')
 }
 for(let i=1;i<=3;i++){
  const x=i*201-100
  chip(x,886,85,i===r.seed?'#ffda62':'#fff3d7')
  sprite(i,x,884,132)
 }
 prop(1,748,871,232,r.pour.some(v=>v>0)?-.29:0)
 prop(4,1019,864,196)
 const bx=1323+11*Math.sin(r.shake*.05)
 tool(0,bx,879,293)
 S.basket.slice(-4).forEach((k,i)=>sprite(k,bx-60+i*42,799-11*(i%2),84))
 chip(bx+85,916,35,r.shake?'#ffd3a1':'#fff9db');label(S.basket.length,bx+85,916,33)
 for(const f of r.flight){
  f.t+=dt;const u=limit(f.t/737)
  sprite(f.k,f.x+(f.u-f.x)*u,f.y+(f.v-f.y)*u-164*Math.sin(pi*u),124-50*u)
 }
 r.flight=r.flight.filter(f=>f.t<737)
 if(p?.moved){
  if(p.task==='water')prop(1,p.x+81,p.y-78,180,-.55)
  if(p.task==='sow')sprite(p.seed,p.x,p.y-33,142)
  if(p.task==='plot'&&crops()[p.plot]?.[1]===4)sprite(crops()[p.plot][0],p.x,p.y-22,162)
  if(p.task==='hen'||p.task==='cow'||p.task==='mill')sprite(p.task==='hen'?5:p.task==='cow'?4:6,p.x,p.y,130)
  if(p.task==='harvest'&&S.basket.length)sprite(S.basket.at(-1),p.x,p.y,120)
 }
 if(edition>=53)drawBarnMenu(r)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(300,66)
 c.save();c.translate(1434,96);c.scale(.76,.76);c.translate(-1378,-127);houseBadge();c.restore()
 if(edition>=56)drawPack(r)
}
