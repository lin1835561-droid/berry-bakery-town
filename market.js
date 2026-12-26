const marketArt=new Image()
marketArt.src='@market'
const stock=[[1,173,315],[3,390,322],[2,604,320],[10,818,313],[4,216,542],[5,491,548],[6,775,542]]
const wishes=[4,1,5,3,10,2,6]
function marketBadge(){
 const x=S.room.wide?1130:410
 c.save();c.translate(x,76);chip(0,0,61,'#fff6d4')
 sprite(1,3,-20,52);sprite(4,26,-21,46)
 rr(-25,-7,63,29,8,'#1ca998','#08675e',3)
 for(let i=-14;i<=28;i+=14)rr(i,-2,6,17,3,'#baf7d7')
 c.beginPath();c.moveTo(-43,-25);c.lineTo(-31,-25);c.lineTo(-23,21);c.lineTo(32,21)
 c.strokeStyle='#136954';c.lineWidth=7;c.lineCap='round';c.stroke()
 for(const i of [-14,25])oval(i,31,8,8,'#643e28')
 c.restore()
}
function checkMarket(x){
 const m=x.market
 if(m==null)return
 if(m.bags!==undefined&&(!Array.isArray(m.bags)||m.bags.length!==m.checked?.length||!m.bags.every(v=>typeof v==='boolean')))throw Error()
 if(edition>=27&&((m.list!==undefined&&![0,1,2,3].includes(m.list))||(m.show!==undefined&&typeof m.show!=='boolean')))throw Error()
 if(!Array.isArray(m.checked)||m.checked.length>12||!m.checked.every(v=>typeof v==='boolean')||
    typeof m.paid!=='boolean'||typeof m.key!=='string'||m.key.length>36||
    !Number.isInteger(m.ask)||m.ask<0||m.ask>=wishes.length)throw Error()
}
function openMarket(){
 const key=S.basket.join(',')
 if(S.market?.key!==key||S.market?.checked.length!==S.basket.length)
  S.market={key,checked:S.basket.map(()=>false),paid:false,ask:S.market?.ask??0,list:S.market?.list??0,show:S.market?.show??true}
 if(edition>=28)S.visited=true
 if(edition>=32)S.market.bags??=S.basket.map(()=>false)
 if(edition>=27){S.market.list??=0;S.market.show??=true}
 tasting={market:true,age:0,flash:0,flight:null,hat:0,heart:0,wish:0,coin:0}
 talk(177,true);save()
}
function marketSlot(i){return [134+154*(i%6),792+132*Math.floor(i/6)]}
function marketDown(r,x,y){
 if(edition>=136){
  if(r.juicing)return juiceDown(r.juice,x,y)
  if(juiceDoor(x,y))return 'juiceDoor'
 }
 if(edition>=28&&dist(x-1060,y-68)<64)return 'townEntry'
 if(edition>=32&&dist(x-1106,y-887)<88)return 'counterEntry'
 if(edition>=34&&dist(x-1450,y-887)<84)return 'cashierEntry'
 if(edition>=27){const action=listTouch(r,x,y);if(action)return action}
 if(dist(x-1440,y-90)<98)return 'backShop'
 if(dist(x-1230,y-100)<93)return 'takeHome'
 if(x>1010&&y<505)return 'ask'
 if(x>1020&&y>=505&&y<773)return 'scan'
 if(x>1020&&y>=773)return S.market.paid?'takeHome':'coin'
 if(y>=718){
  drag.slot=S.basket.findIndex((k,i)=>{const [a,b]=marketSlot(i);return dist(x-a,y-b)<82})
  return drag.slot<0?'empty':'bagItem'
 }
 const a=stock.find(([k,u,v])=>dist(x-u,y-v)<115)
 if(a){drag.food=a[0];return 'shelfItem'}
 return 'empty'
}
function marketFly(r,k,x,y,u,v){
 r.flight={k,x,y,u,v,t:0}
}
function marketAsk(r){
 r.wish=6200
 talk(({4:184,1:130,5:185,3:131,10:186,2:187,6:188})[wishes[S.market.ask]],true)
}
function marketScan(r,i){
 const m=S.market
 if(m.paid){talk(181);return}
 if(i>=0&&m.checked[i]){burst(...marketSlot(i),'✓',3);talk(122,true);return}
 if(i<0)i=m.checked.indexOf(false)
 if(i<0){talk(S.basket.length?180:179,true);return}
 m.checked[i]=true;r.flash=570
 const [x,y]=marketSlot(i)
 marketFly(r,S.basket[i],x,y,1180,606)
 burst(1185,626,'✦',5);talk(122,true)
 if(m.checked.every(Boolean))r.request=1250
}
function marketUp(r,p){
 const {x,y,task,moved,slot}=p,m=S.market
 if(edition>=136&&r.juicing)return juiceUp(r,p)
 if(task==='townEntry')return toPlaza()
 if(edition>=136&&(task==='juiceDoor'||moved&&juiceDoor(x,y)&&['shelfItem','bagItem'].includes(task))){
  const k=task==='bagItem'?S.basket[slot]:p.food
  if(task!=='juiceDoor'&&!juiceFood.includes(k)){talk(612,true);return}
  openJuice(r)
  if(task!=='juiceDoor'){
   if(r.juice.busy||r.juice.jar.length>=6){burst(257,460,'✦',3);return}
   if(task==='bagItem'){
    S.basket.splice(slot,1);m.checked.splice(slot,1);m.bags?.splice(slot,1)
    m.key=S.basket.join(',');m.paid=false;r.request=0;save()
   }
   addJuice(r.juice,k)
  }
  return
 }
 if(task==='counterEntry'||task==='cashierEntry')return openCounter(task==='cashierEntry')
 if(edition>=27&&task.startsWith('list'))return listAction(r,p)
 const complete=edition>=27&&listComplete(m)
 const shelf=task==='shelfItem'
 if(task==='audio'){S.muted=!S.muted;audio.pause()}
 else if(task==='backShop'||task==='takeHome'){
  if(edition>=142){
   if(task==='backShop'&&waypoints.length)return returnPlace()
   if(task==='takeHome')rememberPlace('groceries')
  }
  tasting=null;fx=[];audio.pause()
  if(task==='takeHome'){openBench(S.mode);if(S.basket.length)modal='basket';talk(182,true)}
  dirty=true
 }else if(task==='ask')marketAsk(r)
 else if(task==='scan')marketScan(r,-1)
 else if(task==='coin'){
  if(m.paid)talk(181,true)
  else if(!S.basket.length)talk(191,true)
  else if(m.checked.includes(false)){r.flash=800;talk(179,true)}
  else if(!moved||x>1020&&y>475&&y<800){
   r.coin=750;m.paid=true;r.request=0;talk(181,true);burst(1310,707,'★',10)
  }
 }else if(shelf||task==='bagItem'){
  const k=shelf?p.food:S.basket[slot]
  const scan=x>1020&&y>=505&&y<773
  if(moved&&x>1010&&y<505){
   if(r.wish>0&&k===wishes[m.ask]){
    r.hatTime=0
    r.wish=0;r.heart=1700;m.ask=(m.ask+1)%wishes.length
    burst(1220,226,'♥',9);talk(189,true)
   }else{r.hat=k;r.hatTime=2350;talk(190,true);burst(1210,214,'✦',4)}
  }else if(shelf){
   if(moved&&y<708&&!scan){talk(phrase[k],true);return}
   if(S.basket.length>=12){if(edition>=287)r.returnHint=2600;talk(183,true);burst(912,790,'✦',4);return}
   remember();m.paid=false;S.basket.push(k);m.checked.push(false);m.bags?.push(false)
   if(scan)marketScan(r,S.basket.length-1)
   else{
    marketFly(r,k,p.x0,p.y0,...marketSlot(S.basket.length-1))
    talk(phrase[k],true)
   }
  }else if(moved&&x<1010&&y<706){
   const [,u,v]=stock.find(a=>a[0]===k)
   marketFly(r,k,x,y,u,v)
   remember();S.basket.splice(slot,1);m.checked.splice(slot,1);m.bags?.splice(slot,1);r.request=0
   m.paid=false
   talk(178,true)
  }else if(scan||!moved)marketScan(r,slot)
 }
 if(edition>=27&&m.show&&!complete&&listComplete(m)){
  r.praise=2250;r.hint=0;burst(617,148,'★',10)
 }
 m.key=S.basket.join(',');save()
}
function marketScene(r,dt){
 if(edition>=136&&r.juicing)return juiceScene(r.juice,dt)
 const m=S.market
 r.age+=dt
 c.drawImage(marketArt,0,0,1536,1024)
 for(const [k,x,y] of stock){
  shadow(x,y+83,101)
  if([1,2,3,5].includes(k)){
   oval(x,y+45,97,27,'#a85824')
   sprite(k,x-37,y-9,115);sprite(k,x+37,y-7,117);sprite(k,x,y+19,136)
   const g=c.createLinearGradient(x-95,y,x+95,y)
   g.addColorStop(0,'#a44e19');g.addColorStop(.42,'#ffce7d');g.addColorStop(1,'#ad551d')
   rr(x-89,y+53,178,39,18,g,'#b46223',2)
   for(let i=-4;i<=4;i++)rr(x+i*19-5,y+54,10,35,5,'#94450c49')
   for(const v of [55,72,85])rr(x-91+(v-55)*.25,y+v,182-(v-55)*.5,6,3,'#ffcc73a6')
   rr(x-97,y+44,194,14,7,g,'#874419',2)
   rr(x-91,y+46,182,4,2,'#ffde96')
  }else sprite(k,x,y+5,k===10?168:195)
 }
 // A shallow counter basket with a separate space for every item.
 rr(32,719,957,296,43,'#974528')
 rr(32,706,957,296,43,'#178c80','#ffefbe',7)
 rr(49,723,923,261,31,'#fff1ce')
 for(let i=0;i<12;i++){
  const [x,y]=marketSlot(i)
  oval(x,y+6,66,51,m.checked[i]?'#96e1bb':'#f1d7a3')
  oval(x,y,66,51,m.checked[i]?'#c2f5da':'#fff9e5')
  const k=S.basket[i]
  if(k&&!(r.flight?.u===x&&r.flight.v===y)&&!(drag?.task==='bagItem'&&drag.slot===i&&drag.moved)){
   sprite(k,x,y-4,114)
   if(m.bags?.[i])tool(2,x-41,y-35,42)
   if(m.checked[i]){oval(x+44,y+31,19,'#168b66');label('✓',x+44,y+32,27,'#fff')}
  }
 }
 const count=m.checked.filter(Boolean).length
 label(m.paid?'✓':count+' / '+S.basket.length,1377,560,39,'#215841')
 r.flash=Math.max(0,r.flash-dt)
 if(r.flash)rr(1137,632+Math.sin(r.flash*.018)*18,91,7,4,'#8affd8')
 if(r.request>0){
  r.request-=dt
  if(r.request<=0&&!m.paid&&count===S.basket.length&&!drag&&lastId===122)talk(180,true)
 }
 const ready=S.basket.length&&count===S.basket.length&&!m.paid
 const y=888+(ready?Math.sin(r.age*.006)*10:0)
 if(m.paid&&!r.coin){chip(1280,887,94);cake(1280,892,165,S.marks)}
 else{
  if(ready)oval(1280,y,103,103,'#fff2ab')
  if(drag?.task!=='coin'&&!r.coin)sprite(11,1280,y,196)
  if(r.coin>0){r.coin=Math.max(0,r.coin-dt);sprite(11,1280,732+r.coin*.21,130)}
 }
 if(r.hatTime>0){r.hatTime-=dt;sprite(r.hat,1205,209,121,121,.22)}
 if(r.heart>0){r.heart-=dt;label('♥',1040,228,93,'#ef5367')}
 if(r.wish>0){
  c.save();if(edition>=28)c.translate(0,74)
  r.wish-=dt;chip(1030,157,87);oval(1072,248,15,15,'#fff9e7');sprite(wishes[m.ask],1030,154,129);c.restore()
 }
 if(r.flight){
  const f=r.flight,t=limit((f.t+=dt)/440)
  sprite(f.k,f.x+(f.u-f.x)*t,f.y+(f.v-f.y)*t-86*Math.sin(pi*t),117)
  if(t===1)r.flight=null
 }
 if(r.returnHint>0){
  r.returnHint=drag||S.basket.length<12?0:r.returnHint-dt
  if(r.returnHint>0&&!S.quiet){
   const k=S.basket.at(-1),[x,y]=marketSlot(11),target=stock.find(q=>q[0]===k)
   if(target){
    const u=limit((2400-r.returnHint)/1700),f=(1-Math.cos(u*pi))/2
    const a=x+(target[1]-x)*f,b=y+(target[2]-y)*f
    c.save();c.globalAlpha=.84
    chip(a,b,68,'#fff3ba');sprite(k,a,b,103)
    oval(a+45,b+47,31,25,'#ffa37b');rr(a+20,b,20,51,9,'#ffd2a6');c.restore()
   }
  }
 }
 if(drag?.moved){
  const k=drag.food||S.basket[drag.slot]||(drag.task==='coin'&&!m.paid?11:0)
  if(k)sprite(k,drag.x,drag.y-55,154)
 }
 if(edition>=136){
  chip(959,567,73,'#fff4ce')
  shakeGlass(961,580,.27,[0],.94,r.age*.004)
  sprite(1,996,540,58)
 }
 if(edition>=28)townButton(1060,68)
 if(edition>=32)toolChip(1,1106,887,75)
 if(edition>=34)toolChip(3,1450,887,71)
 if(edition>=27)drawList(r,dt)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60)
 chip(1230,100,71);cake(1230,102,127,S.marks)
 icon('close',1440,90)
}
