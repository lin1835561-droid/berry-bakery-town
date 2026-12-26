const plazaPic=new Image(),kitPic=new Image()
plazaPic.src='@plaza';kitPic.src='@kit'
const kitRects=[[40,9,642,499],[930,6,445,501],[157,533,455,478],[912,518,448,503]]
function tool(k,x,y,w){
 const [a,b,d,h]=kitRects[k]
 c.drawImage(kitPic,a,b,d,h,x-w/2,y-w*h/d/2,w,w*h/d)
}
function toolChip(k,x,y,r){
 chip(x,y,r,'#fff4d4');tool(k,x,y,r*1.42)
}
function townButton(x,y){
 chip(x,y,51,'#fff2ce')
 c.save();c.translate(x,y)
 for(const side of [-1,1]){
  c.save();c.translate(16*side,side*5)
  rr(-15,-7,30,28,4,'#ffc66d');rr(-6,4,12,17,3,'#884727')
  c.beginPath();c.moveTo(-21,-5);c.lineTo(0,-27);c.lineTo(21,-5);c.closePath()
  c.fillStyle=side>0?'#199f84':'#ea5359';c.fill();c.restore()
 }
 c.restore()
}
function checkTown(s){
 if(s.visited!==undefined&&typeof s.visited!=='boolean')throw Error()
 const a=s.street
 if(a===undefined)return
 if(!a||typeof a!=="object"||(a.chosen!==undefined&&typeof a.chosen!=="boolean"))throw Error()
 if(edition>=125)for(const key of ['homeTune','giftTune']){
  const tune=a[key]
  if(tune!==undefined&&(!Array.isArray(tune)||tune.length>24||!tune.every(k=>Number.isInteger(k)&&k>=0&&k<8)))delete a[key]
 }
 if(edition>=139&&a.drinks!==undefined&&!validDrinks(a.drinks))delete a.drinks
 if(edition>=130)validateScores(a)
 if(edition>=119)for(const key of ['drawing','reply']){
  if(a[key]!==undefined&&!validDrawing(a[key]))delete a[key]
 }
 if(edition>=116&&a.letter!==undefined&&!validLetter(a.letter))delete a.letter
 if(edition>=113&&a.cards!==undefined&&!validCards(a.cards))delete a.cards
 if(edition>=110&&a.pearls!==undefined&&!goodPearls(a.pearls))delete a.pearls
 if(edition>=92&&a.songs!==undefined)checkTrainSongs(a.songs)
 if(edition>=78&&a.gelatos!==undefined)iceBookCheck(a.gelatos)
 if(edition>=249&&a.morning!==undefined&&!validMorning(a.morning))delete a.morning
 if(edition>=226&&a.travel!==undefined&&!validTravel(a.travel))delete a.travel
 if(edition>=196&&a.parlor&&!validParlor(a.parlor))delete a.parlor
 if(edition>=193&&a.artworks!==undefined&&!(Array.isArray(a.artworks)&&a.artworks.length<=6&&a.artworks.every(validDrawing)))delete a.artworks
 if(edition>=184&&a.pizzas!==undefined&&!validPizzaBook(a.pizzas))delete a.pizzas
 if(edition>=172&&a.kitTrail!==undefined&&!validKitTrail(a.kitTrail))delete a.kitTrail
 if(edition>=69&&a.kittens!==undefined)checkKittens(a.kittens)
 if(edition>=62&&a.tank!==undefined)checkTank(a.tank)
 if(edition>=52&&a.crops!==undefined)checkCrops(a.crops)
 if(edition>=49&&a.style!==undefined)checkStyle(a.style)
 if(!Array.isArray(a.friends)||a.friends.length!==3||!a.friends.every(x=>Number.isFinite(x)&&x>=100&&x<=1436)||
 ![0,1,2].includes(a.who)||!Number.isFinite(a.cart)||a.cart<148||a.cart>1388)throw Error()
}
function street(){
 return S.street??={friends:[265,838,554],who:2,cart:1170}
}
function toPlaza(speak=true){
 if(edition>=142)return leaveForStreet(speak)
 modal='';fx=[];street();S.visited=false
 tasting={plaza:true,age:0,hop:0}
 if(speak){talk(195,true);save()}
}
function enterDoor(right){
 if(edition>=142&&tasting?.plaza&&!tasting.rail)rememberPlace('street')
 S.visited=true;fx=[];tasting=null
 if(right){openMarket();return}
 S.room.wide=true
 if(edition>=29){
  const a=street(),x=S.room.offset+704
  if(a.chosen)S.room.people[a.who]=x
  if(a.chosen){
   const near=[0,1,2].filter(i=>i!==a.who&&Math.abs(S.room.people[i]-x)<240)
   near.forEach((i,j)=>{S.room.people[i]=x+(j?310:-310)})
  }
 }
 talk(196,true);save()
}
function friendAt(x,y){
 const a=street()
 let best=Infinity,who=-1
 for(let i=0;i<3;i++){
  const d=dist(x-a.friends[i],(y-829)*.74)
  if(d<125&&d<best){best=d;who=i}
 }
 return who
}
function plazaDown(x,y){
 if(tasting.rail)return railDown(tasting,x,y)
 if(edition>=82&&dist(x-1426,y-96)<95)return 'station'
 if(edition>=52&&edition<57&&tasting.side&&dist(x-1458,y-488)<87)return 'toFarm'
 if(edition>=49&&dist(x-(tasting.side?78:1458),y-488)<83)return 'turn'
 const a=street()
 if(edition>=36&&edition<47&&atHouse(x,y))return "homeDoor"
 if(edition>=35&&dist(x-1422,y-878)<104)return 'picnic'
 if(edition>=30&&dist(x-a.cart,y-852)<141)return 'push'
 if(edition>=29){
  drag.who=friendAt(x,y)
  if(drag.who>=0)return 'friend'
 }
 return 'street'
}
function moveFriend(a,i,x){
 const slots=[135,381,627,873,1119,1365]
 const held=a.friends.map((v,j)=>j===i?NaN:v)
 const free=slots.filter(v=>held.every(u=>!Number.isFinite(u)||Math.abs(u-v)>194)&&
   (edition<30||Math.abs(a.cart-v)>195)&&(edition<35||v<1260))
 const pos=free.sort((u,v)=>Math.abs(u-x)-Math.abs(v-x))[0]
 if(pos!==undefined)a.friends[i]=pos
}
function townRelease(r,p){
 const {task,x,y,moved,who}=p
 if(task==='audio'){S.muted=!S.muted;audio.pause();save();return}
 if(task==='station')return boardTrain(r)
 if(r.rail)return railUp(r,p)
 if(r.farm)return farmUp(r,p)
 if(r.salon)return salonUp(r,p)
 if(r.nest)return nestUp(r,p)
 if(r.counter)return counterUp(r,p)
 const a=street()
 if(edition>=287&&task==='street'&&moved&&p.y0<655&&Math.abs(y-p.y0)>Math.abs(x-p.x0))return
 if(edition>=49&&laneRelease(r,p))return
 if(edition>=36&&(task==='homeDoor'||atHouse(x,y))){
  if(task==='friend'){a.who=who;a.chosen=true}
  if(edition>=142)rememberPlace('street')
  return goNest()
 }
 if(task==='picnic'){
  if(edition>=142)streetSide=!!r.side
  const i=friendAt(x,y)
  startSharing(217);tasting.picnic=true;tasting.next=i===1?1:0
  if(edition>=48)seatThree(tasting,i<0?a.who:i)
  return
 }
 if(task==='friend'){a.who=who;a.chosen=true}
 if(y<(edition>=47?655:644)&&(task!=='street'||!moved||p.y0<645)){enterDoor(x>=768);return}
 if(task==='friend'){
  if(moved)moveFriend(a,who,x)
  r.hop=600;talk(moved?199:198,true,who)
 }else if(task==='push'){
  if(!moved){enterDoor(true);return}
  a.cart=limit(x,148,edition>=35?1180:1388)
  for(let i=0;i<3;i++)if(Math.abs(a.friends[i]-a.cart)<200)moveFriend(a,i,a.friends[i])
  talk(edition>=31?203:200,true)
 }else if(edition>=29&&y>=645){moveFriend(a,a.who,x);r.hop=600;talk(199,true)}
 save()
}
function plazaScene(r,dt){
 r.age+=dt;r.hop=Math.max(0,r.hop-dt)
 const a=street(),p=drag
 if(r.rail)return railScene(r,dt)
 if(edition>=49)laneScene(r,p,dt)
 else c.drawImage(plazaPic,0,0,1536,1024)
 if(edition===47||edition===48)laneGlow(r,p)
 else if(edition<47&&p?.moved&&p.y<644){
  const x=p.x<768?432:1115
  oval(x,606,126,24,'#fff7a2cc')
  label('✦',x,423,60+10*Math.sin(r.age*.01),'#fff9ae')
 }
 if(edition>=29)for(const i of [0,1,2]){
  const held=p?.task==='friend'&&p.who===i&&p.moved
  const x=held?p.x:a.friends[i],y=held?p.y-28:826-(i===a.who?Math.abs(Math.sin(r.hop*.01))*28:0)
  shadow(x,y+132,119)
  if(edition>=269){
   const wave=held||i===a.who&&r.hop>0
   const greet=edition>=272&&!S.quiet&&!p&&r.age%18000>2500+i*2200&&r.age%18000<3630+i*2200
   walkingOutfit(i,x,y,290,wave?'laugh':greet?['smile','ear','wink'][i]:'',wave||greet)
  }else if(i===2&&edition>=49)styledDoll(x,y,290)
  else toy(i,x,y,290)
  if(i===a.who&&!held)label('♥',x,edition>=269?624:edition>=50&&i===2&&styleState().head?632:674+5*Math.sin(r.age*.004),45,'#e94152')
 }
 if(edition>=30){
  const held=p?.task==='push'&&p.moved
  const x=held?limit(p.x,125,1411):a.cart,y=held?limit(p.y,154,880):860
  shadow(x,y+106,137)
  if(edition>=31)tool(0,x,y,275)
  else sprite(14,x,y,252)
  S.basket.slice(-4).forEach((k,i)=>sprite(k,x-49+i*40,y-78-12*(i%2),75))
  if(S.basket.length){oval(x+88,y+22,29,29,'#fffbde');label(S.basket.length,x+88,y+21,34)}
 }
 if(edition>=35){
  const held=p?.task==='picnic'&&p.moved
  const x=held?p.x:1422,y=held?p.y-32:878
  shadow(x,y+83,103);cake(x,y,196,S.marks)
 }
 if(edition>=36&&edition<47)houseBadge()
 if(edition>=82){chip(1426,96,83);trainEngine(1426,99,152)}
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60)
}
