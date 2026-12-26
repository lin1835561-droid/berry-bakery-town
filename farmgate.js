function atFarmDoor(x){return x>=481&&x<1041}
function drawFarmDoor(r,p,offset){
 c.save();c.translate(offset,0)
 const over=p?.moved&&p.y<655&&(p.task==='friend'||p.task==='push')
 const t=r.age%8800
 const step=t<1800?t/1800:t<4000?1:t<5800?1-(t-4000)/1800:0
 const x=703+step*130
 const pose=over&&atFarmDoor(p.x)?4:t<1800||t>=4000&&t<5800?7+Math.floor(t/175)%2:t<3050?1:t>7000?3:0
 shadow(x,625,56)
 plush(2,pose,x,626,122,t<4000?1:-1)
 if(over){
  const u=atFarmDoor(p.x)?768:p.x<481?265:1270
  oval(u,631,117,15,'#fff6acbb')
  for(const s of [-1,1])label('✦',u+s*101,509+14*Math.sin(r.age*.008+s),54,'#fff396')
 }
 c.restore()
}
function byGuest(r,x,y){
 return dist(x-r.guest.x,(y-r.guest.y)*.86)<106
}
function serveGuest(r,p){
 const g=r.guest,{task,x,y,moved}=p
 if(task==='guest'){
  if(moved){
   g.x=limit(x,572,1020)
   g.y=limit(y,213,270)
  }
  g.hug=1300;burst(g.x,g.y-87,'♥',4);talk(moved?198:327,true,g.who)
  return true
 }
 if(!moved||!byGuest(r,x,y))return false
 if(task==='water'){
  g.wet=2200;g.chew=0;burst(g.x,g.y-66,'✦',7);talk(252,true);save();return true
 }
 let k
 if(task==='plot'&&p.plot>=0){
  const a=crops()[p.plot]
  if(a[1]!==4)return false
  k=a[0];a[1]=2
 }else if(task==='sow')k=p.seed
 else return false
 g.meal=k;g.chew=3300;g.hug=g.wet=0
 talk(phrase[k],true);save();return true
}
function drawGuest(r,dt){
 const g=r.guest,p=drag,held=p?.task==='guest'&&p.moved
 const x=held?p.x:g.x,y=held?p.y-35:g.y
 const before=g.chew
 for(const key of ['chew','wet','hug'])g[key]=Math.max(0,g[key]-dt)
 if(before>2180&&g.chew<=2180){
  talk([0,33,13,68][g.meal],true,g.who)
  burst(x,y-67,['','♥','✦','♪'][g.meal],6)
 }
 const k=g.meal,react=g.chew>0&&g.chew<=2180
 if(!held)shadow(x,y+97,93)
 c.save()
 c.translate(x+(g.wet?6*Math.sin(g.wet*.033):0),y-(g.hug?16*Math.abs(Math.sin(g.hug*.009)):0))
 if(g.who===2&&g.chew){
  c.scale(.456,.456);dollSnack(g)
 }else{
  if(react&&k===2)c.rotate(.105*Math.sin(g.chew*.032))
  if(react&&g.who===1)quadrant(bunnyArt,k,0,0,225)
  else if(react&&k===2)cell(tastePic,4,0,0,225)
  else if(react)cell(flavors,k===1?2:5,0,0,225)
  else if(g.who===2)styledDoll(0,0,235)
  else toy(g.who,0,0,235)
  if(g.chew>2510){
   const u=(g.chew-2510)/790
   sprite(k,46*u,57*u-12,90*u+20)
  }
 }
 if(r.garden?.crown[g.who])flowerCrown(r.garden.crown[g.who],0,-84,.52)
 if(g.wet)for(let i=0;i<12;i++){
  const v=(2200-g.wet+i*157)%710/710
  oval(Math.cos(i*4)*90,-120+222*v*v,5,10,'#68d8ff','#e4ffff',2)
 }
 c.restore()
}
