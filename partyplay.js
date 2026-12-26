function olderPartySave(){
 for(let i=edition-1;i>=18;i--){
  const value=localStorage.getItem('berrybakery-family-'+i)
  if(value!==null)return value
 }
}
function partyToy(r,x,y){
 if(edition>=22&&!r.blow&&!r.cheer&&!r.open){
  const site=r.wear===2?r.site:0
  const [a,b]=bowSites[site]
  // Keep the wider drop zone, but reserve the candle tops for blowing.
  if(site===0&&y>432&&r.sticks.some(s=>dist(s.x-x,s.y-150-y)<62))return 'wind'
  if(dist(x-a,(y-b)*1.5)<(site?87:99))return 'dress'
 }
 if(dist(x-370,y-184)<94)return 'cord'
 if(edition>=20&&!r.ball.pop&&dist(x-r.ball.x,(y-r.ball.y)*.86)<99)return 'balloon'
 if(edition>=21&&dist(x-1118,y-384)<100)return 'gift'
}
function playToy(r,p){
 const {task,x,y,moved}=p
 if(task==='dress'){
  if(edition>=24&&moved&&dist(x-1118,y-384)<125){
   r.wear=-1;r.site=0;r.tint=-1;r.showOff=0;talk(136,true);burst(1118,350,'✦',6)
  }else dressBear(r,p)
  return true
 }
 if(task==='cord'){
  r.night=!r.night;r.pull=1;r.hint=r.night&&lights(r)?1700:0
  talk(r.night?151:152,true)
 }else if(task==='balloon'){
  const b=r.ball
  if(!moved){
   b.pop=1250;burst(b.x,b.y,'★',12);talk(155,true)
  }else{
   b.x=limit(x,95,1180);b.y=limit(y,104,835);b.v=-440
   talk(154,true)
  }
 }else if(task==='gift'){
  if(moved&&dist(x-770,y-234)>315)return true
  r.site=0;r.tint=-1;r.gift=(r.gift+1)%3;r.open=2050;r.wear=-1;r.showOff=0
  talk(159,true);burst(1118,330,'★',9)
 }else return false
 return true
}
function partyToys(r,dt){
 r.shade=limit(r.shade+(r.night?1:-1)*dt/410)
 if(r.shade){
  c.save();c.globalAlpha=r.shade
  const lit=r.sticks.filter(s=>s.lit)
  const sky=c.createRadialGradient(777,455,40,777,455,830)
  sky.addColorStop(0,lit.length?'#47134832':'#181049a0');sky.addColorStop(1,'#100d40df')
  c.fillStyle=sky;c.fillRect(0,0,1536,1024)
  c.globalCompositeOperation='screen'
  for(const s of lit){
   const g=c.createRadialGradient(s.x,s.y-156,0,s.x,s.y-156,194)
   g.addColorStop(0,'#ffec96ee');g.addColorStop(.32,'#ff9e3755');g.addColorStop(1,'#ff9a2200')
   oval(s.x,s.y-156,194,194,g)
  }
  for(let i=0;i<15;i++)label('✦',243+(i*179)%1000,15+i*57%158,12+7*Math.sin(i+r.age*.003),'#ffed9b')
  c.restore()
 }
 if(r.hint>0){
  r.hint-=dt
  if(r.hint<=0&&lights(r)&&!drag&&audio.ended)talk(153,true)
 }
 r.pull=Math.max(0,r.pull-dt/460)
 const y=184+(drag?.task==='cord'?limit(drag.y-184,0,134):65*r.pull*r.pull)
 rr(366,-8,8,y,4,'#ffdb84','#a35a26',2)
 for(let i=12;i<y-54;i+=22)oval(370,i,7,7,'#fff2a8')
 c.save();c.translate(370,y);c.rotate(-.14)
 c.shadowBlur=15;c.shadowColor='#ffb936'
 label('★',0,6,173,'#be652a');label('★',0,0,170,'#ffce45');label('★',0,-3,139,'#ffea80')
 c.shadowBlur=0
 for(const x of [-17,17])oval(x,0,5,7,'#75371d')
 c.beginPath();c.arc(0,6,8,0,pi);c.strokeStyle='#8e4121';c.lineWidth=4;c.stroke()
 c.restore()
 if(edition>=20)partyBall(r,dt)
 if(edition>=21)partyGift(r,dt)
}
function partyBall(r,dt){
 const b=r.ball,held=drag?.task==='balloon'
 if(b.pop>0){
  b.pop=Math.max(0,b.pop-dt)
  if(b.pop)return
  b.color=(b.color+1)%3;b.y=444;b.v=-250;talk(156+b.color,true)
 }
 const t=dt/1000
 if(!held){
  b.v+=((305-b.y)*14-5*b.v)*t
  b.y=limit(b.y+b.v*t,105,860)
  b.x+=(151-b.x)*Math.min(1,t*3)
 }
 c.save()
 c.translate(held?drag.x:b.x,held?drag.y:b.y+9*Math.sin(r.age*.003))
 c.rotate(.09*Math.sin(r.age*.004))
 c.beginPath();c.moveTo(0,96);c.bezierCurveTo(33,120,-39,140,7,173);c.lineWidth=4;c.strokeStyle='#fff3c3';c.stroke()
 const [a,z]=[['#ff6677','#b90e46'],['#53caff','#2365b6'],['#ffe463','#ea8410']][b.color]
 const g=c.createRadialGradient(-24,-34,6,0,0,101)
 g.addColorStop(0,'#fff4de');g.addColorStop(.34,a);g.addColorStop(.87,z);g.addColorStop(1,a)
 oval(0,0,79,96,g);oval(0,98,12,7,z)
 oval(-33,-52,14,20,'#ffffffa5');oval(46,36,6,13,'#fffde478')
 c.restore()
}
function satin(x,y,w,h,light,dark){
 const g=c.createLinearGradient(x,y,x,y+h)
 g.addColorStop(0,light);g.addColorStop(1,dark)
 rr(x,y,w,h,10,g,dark,3)
}
function ribbon(x,y,size){
 c.save();c.translate(x,y);c.scale(size,size)
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.rotate(-.18)
  satin(0,-29,56,55,'#ff91a1','#c71c49')
  oval(34,-3,16,8,'#af1a42');c.restore()
 }
 satin(-13,-22,26,39,'#ff8290','#da2140');c.restore()
}
function costume(k){
 c.save()
 if(k===0){
  c.translate(713,134);c.rotate(-.29);c.scale(.89,.85)
  const gold=c.createLinearGradient(0,-110,0,7)
  gold.addColorStop(0,'#fff8a8');gold.addColorStop(1,'#ee8e09')
  c.beginPath();c.moveTo(-90,0)
  for(const [x,y] of [[-110,-96],[-52,-52],[0,-119],[52,-52],[110,-96],[90,0]])c.lineTo(x,y)
  c.fillStyle=gold;c.fill()
  for(const x of [-110,0,110])oval(x,x?-96:-119,13,13,'#ffdd56')
  satin(-96,-25,192,32,'#fff5ad','#f6ab1e')
  for(const x of [-58,0,58])oval(x,-10,12,12,x?'#19bfa5':'#e83763')
 }else if(k===1){
  c.translate(815,259);c.rotate(-.11)
  rr(-27,-9,54,14,6,'#fb5777')
  for(const x of [-68,68]){
   oval(x,0,56,51,'#ffbde238')
   c.beginPath();c.ellipse(x,0,57,51,0,0,2*pi)
   c.lineWidth=13;c.strokeStyle='#ff537d';c.stroke()
   oval(x-32,-29,10,6,'#fffcf7')
  }
 }else if(edition>=22)velvetBow(0,...bowSites[0])
 else ribbon(762,417,1.75)
 c.restore()
}
function partyGift(r,dt){
 if(r.open>0){
  r.open=Math.max(0,r.open-dt)
  if(r.open<600&&r.wear<0){r.wear=r.gift;r.tint=r.gift===2?0:-1;r.showOff=2600;partyMemory(r);talk(160+r.wear,true);burst(737,144,'✦',8)}
 }
 if(r.showOff>0){
  r.showOff-=dt
  if(r.showOff<=0&&!drag&&!r.blow&&!r.cheer&&audio.ended&&!S.quiet)talk(163,true)
 }
 const u=r.open?Math.sin(pi*r.open/2050):0
 const held=drag?.task==='gift'&&drag.moved
 c.save();c.translate(held?drag.x:1118,held?drag.y:394)
 shadow(0,72,115)
 satin(-74,-42,148,107,'#81f0dd','#109e96');rr(-14,-42,28,106,5,'#ffe484')
 c.translate(0,-44-102*u);c.rotate(-.31*u)
 satin(-83,-18,166,40,'#a3fcee','#18aba0');rr(-15,-18,30,40,3,'#ffe484')
 if(edition>=22)velvetBow(0,0,-25,117,-.045)
 else ribbon(0,-21,.92)
 c.restore()
 if(r.open>600&&r.open<1510){
  const u=(1510-r.open)/910
  const [x,y]=[[713,134],[815,259],edition>=22?[795,407]:[762,417]][r.gift]
  c.save()
  c.translate(1118+(x-1118)*u,342+(y-342)*u-105*Math.sin(u*pi))
  c.rotate(.28*Math.sin(u*2*pi));c.scale(.28+.72*u,.28+.72*u)
  c.translate(-x,-y);costume(r.gift);c.restore()
 }
}
