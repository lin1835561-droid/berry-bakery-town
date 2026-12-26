const orders=[[1,4,5],[3,2,6],[10,1,4]]
function counterItems(r){return r.clerk?orders[r.customer]:S.basket}
function packed(r){return r.clerk?r.bags:S.market.bags}
function scans(r){return r.clerk?r.scans:S.market.checked}
function openCounter(clerk=false,customer=0){
 const n=orders[customer].length
 tasting={counter:true,clerk,customer,bags:Array(n).fill(false),scans:Array(n).fill(false),
  scale:[],needle:0,rate:0,flash:0,beam:-1,paid:false,delivered:false,age:0}

 talk(clerk?212:204,true)
}
function counterSlot(i){return [193+228*(i%6),742+155*Math.floor(i/6)]}
function counterDown(r,x,y){
 if(dist(x-1440,y-86)<91)return 'shelves'
 if(dist(x-1240,y-86)<84)return 'counterHome'
 if(edition>=34&&dist(x-1005,y-86)<78)return 'switchRole'
 if(r.delivered)return 'nextBuyer'
 if(y>645){
  if(!counterItems(r).length&&Math.abs(y-802)<130&&x>380&&x<1120){
   drag.sample=limit(Math.round((x-500)/255),0,2)+1;return 'sample'
  }
  const i=counterItems(r).findIndex((k,i)=>{const [u,v]=counterSlot(i);return dist(x-u,(y-v)*1.18)<99})
  if(i>=0){drag.index=i;return 'goods'}
  return 'wait'
 }
 if(x<515)return 'tray'
 if(x<882)return 'gun'
 if(x<1220&&edition>=33)return 'paper'
 if(y>395)return 'payNow'
 return 'buyer'
}
function weight(r){
 const kinds=counterItems(r)
 return r.scale.reduce((s,i)=>s+({1:2,2:4,3:1,4:8,5:3,6:9,10:4})[kinds[i]],0)
}
function counterScan(r,i){
 if(i<0){talk(179,true);return}
 scans(r)[i]=true;r.beam=i;r.flash=560
 talk(122,true);burst(...counterSlot(i),'✦',4)
}
function weigh(r,i){
 const found=r.scale.indexOf(i)
 if(found>=0){r.scale.splice(found,1);talk(208,true);return}
 if(i<0){talk(204,true);return}
 packed(r)[i]=false
 r.scale.push(i)
 talk(weight(r)>=7?206:r.scale.length>1?207:205,true)
}
function packOne(r,i){
 if(i<0){talk(211,true);return}
 r.scale=r.scale.filter(j=>j!==i)
 const a=packed(r)
 a[i]=!a[i];talk(!a[i]?210:a.every(Boolean)?211:209,true)
 burst(1080,329,'♥',5)
}
function readyForCoin(r){
 return counterItems(r).length&&scans(r).every(Boolean)&&(!r.clerk||packed(r).every(Boolean))
}
function counterUp(r,p){
 const {task,x,y,index:i,moved}=p
 const goods=counterItems(r)
 if(task==='shelves'){openMarket();return}
 if(task==='counterHome'){toPlaza();return}
 if(task==='switchRole'){openCounter(!r.clerk);return}
 if(r.delivered){openCounter(true,(r.customer+1)%orders.length);talk(216,true);return}
 if(r.clerk&&r.paid&&task!=='paper'){talk(215,true);return}
 if(task==='sample'){
  remember();S.basket.push(p.sample);S.market.checked.push(false);S.market.bags.push(false)
  S.market.key=S.basket.join(',');S.market.paid=false;weigh(r,0)
 }else if(task==='goods'){
  if(moved&&y>635)return
  if(moved&&x>=515&&x<882)counterScan(r,i)
  else if(moved&&x>=882&&edition>=33)packOne(r,i)
  else if(!moved&&packed(r)[i])packOne(r,i)
  else if(!moved&&r.clerk&&!scans(r)[i])counterScan(r,i)
  else if(!moved&&r.clerk)packOne(r,i)
  else weigh(r,i)
 }else if(task==='tray'){
  if(r.scale.length)weigh(r,r.scale.at(-1))
  else if(goods.length)weigh(r,0)
  else talk(204,true)
 }else if(task==='gun'){
  const j=moved?goods.findIndex((k,j)=>{const [a,b]=counterSlot(j);return dist(x-a,y-b)<110}):scans(r).indexOf(false)
  if(j>=0)counterScan(r,j)
  else talk(readyForCoin(r)?180:179,true)
 }else if(task==='paper'){
  if(r.clerk&&r.paid&&(!moved||x>1170)){
   r.delivered=true;burst(1320,258,'♥',14);talk(215,true)
  }else{
   const j=packed(r).indexOf(false)
   if(goods.length)packOne(r,j<0?goods.length-1:j)
  }
 }else if(task==='payNow'){
  if(readyForCoin(r)){
   if(r.clerk){r.paid=true;talk(214,true)}
   else{S.market.paid=true;talk(181,true)}
   burst(1360,460,'★',9)
  }else talk(scans(r).includes(false)?179:edition>=33?209:204,true)
 }else if(task==='buyer'){
  if(r.clerk)talk(213,true)
  else if(edition>=34){openCounter(true);return}
 }
 save()
}
function dial(r,dt){
 const goal=1-Math.exp(-weight(r)/11)
 for(let t=dt;t>0;t-=12){
  const h=Math.min(t,12)*.001
  r.rate+=((goal-r.needle)*106-14*r.rate)*h
  r.needle+=r.rate*h
 }
 shadow(315,585,207);tool(1,315,408,326)
 const a=pi*(.76+1.48*r.needle)
 c.save();c.translate(318,454);c.rotate(a)
 c.beginPath();c.moveTo(-10,-8);c.lineTo(70,0);c.lineTo(-10,8);c.closePath()
 c.fillStyle='#c22a2b';c.fill();c.restore()
 oval(318,454,13,13,'#823527');oval(317,451,9,9,'#ffc05a')
 const n=r.scale.length
 r.scale.forEach((i,j)=>{
  const x=315+((j%3)-(Math.min(n,3)-1)/2)*72
  sprite(counterItems(r)[i],x,229-34*Math.floor(j/3),103)
 })
}
function counterScene(r,dt){
 r.age+=dt
 const goods=counterItems(r),bag=packed(r),seen=scans(r)
 c.drawImage(marketArt,0,0,1536,1024)
 c.fillStyle='#42181388';c.fillRect(0,0,1536,1024)
 tray(41,148,1454,853)
 rr(65,170,1406,448,53,'#ffebbc')
 rr(67,629,1402,349,42,'#72bba7')
 dial(r,dt)
 const moving=drag?.moved
 const gun=moving&&drag.task==='gun'
 const pack=moving&&drag.task==='paper'
 const coin=moving&&drag.task==='payNow'
 const buyer=r.clerk?r.customer:street().who
 toy(buyer,1332,304,260)
 if(!gun){shadow(692,566,140);tool(3,692,409,208)}
 if(edition>=33&& !r.delivered){
  const x=pack?drag.x:1052,y=pack?drag.y-26:425
  shadow(x,y+143,149)
  const items=goods.filter((_,i)=>bag[i])
  items.forEach((k,i)=>sprite(k,x+((i%3)-(Math.min(items.length,3)-1)/2)*64,y-133-25*Math.floor(i/3),104))
  tool(2,x,y,250)
 }
 if(!r.delivered&&!coin){
  const paid=r.clerk?r.paid:S.market.paid
  if(paid)icon('check',1342,508,67,'#208b69','#fff')
  else{
   if(readyForCoin(r))oval(1342,508,90,90,'#fffccd')
   sprite(11,1342,508,163)
  }
 }
 if(r.delivered){
  tool(2,1067,432,242);chip(720,804,96);label('›',720,793,110,'#167f67')
 }else{
  goods.forEach((k,i)=>{
   const [x,y]=counterSlot(i)
   chip(x,y,74,bag[i]?'#ffe29b':'#fffce3')
   if(!moving||drag.task!=='goods'||drag.index!==i){
    c.save();if(r.scale.includes(i)||bag[i])c.globalAlpha=.45
    sprite(k,x,y,133);c.restore()
   }
   if(seen[i]){oval(x+52,y+41,22,22,'#178961');label('✓',x+52,y+41,33,'white')}
   if(bag[i])tool(2,x-48,y-38,49)
  })
  if(!goods.length){
   for(let i=0;i<3;i++){chip(500+i*255,802,95);sprite(i+1,500+i*255,802,156)}
  }
 }
 if(r.flash>0){
  r.flash-=dt
  const [x,y]=counterSlot(r.beam)
  c.beginPath();c.moveTo(656,351);c.lineTo(x,y);c.strokeStyle='#ff5046bc';c.lineWidth=6;c.stroke()
 }
 if(moving&&drag.task==='goods')sprite(goods[drag.index],drag.x,drag.y-36,152)
 if(gun)tool(3,drag.x,drag.y-45,168)
 if(coin)sprite(11,drag.x,drag.y,160)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60)
 if(edition>=34){chip(1005,86,69);if(r.clerk)tool(0,1005,86,106);else tool(3,1005,86,86)}
 townButton(1240,86);icon('close',1440,86)
}
