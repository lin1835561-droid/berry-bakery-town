const ovenPic=new Image(),tastePic=new Image(),molds=new Image()
ovenPic.src="@oven";tastePic.src="@taste";molds.src="@molds"
let tasting=null,lastTick=0,phaseTime=0,servedShape=-1,liftAt=0,doorPos=0,fromX=0,fromY=0
const phases=['choose','pour','flow','open','load','close','cook','ready','mitt','turn','release']
const limit=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
function checkKitchen(x){
 const valid=n=>[-1,0,1,2,undefined].includes(n)
 if(!valid(x.shape)||x.book.some(b=>!valid(b.shape)))throw Error()
 if(x.baked===undefined)x.baked=x.mode==='cake'?x.ingredients.slice():[]
 if(!Array.isArray(x.baked)||x.baked.length>50||x.baked.some(v=>!types.includes(v)))throw Error()
 if(x.kitchen){
 const {level,drops}=x.kitchen
 if(level!==undefined&&(!Number.isFinite(level)||level<0||level>1))throw Error()
 if(drops!==undefined&&(!Array.isArray(drops)||drops.length>36||drops.some(s=>![s.x,s.y,s.r].every(Number.isFinite)||s.r<0||s.r>88)))throw Error()
 const {phase,shape,elapsed}=x.kitchen
 if(!phases.includes(phase)||![0,1,2].includes(shape)||!Number.isFinite(elapsed)||elapsed<0||elapsed>100000||x.mode!=='mix')throw Error()
 }
 return x
}
function cell(img,k,x,y,w,h=w){
 const a=img.width/3,b=img.height/3
 if(img===molds&&k>=3){
  const topY=[0,0,0,420,420,420,821,813,795][k],bottomY=[0,0,0,800,801,789,1245,1245,1245][k]
  c.drawImage(img,k%3*a+3,topY,a-6,bottomY-topY,x-w/2,y-h/2+(topY-Math.floor(k/3)*b)/b*h,w,(bottomY-topY)/b*h)
  return
 }
 const trim=img===tastePic?4:3
 c.drawImage(img,(k%3)*a+trim,Math.floor(k/3)*b+trim,a-2*trim,b-2*trim,x-w/2,y-h/2,w,h)
}
function startTaste(){
 tasting={step:S.tasted?8:0,ms:0,drink:false}
 S.tasted=true;reaction=0;help=0;talk(tasting.step===8?48:1,true)
}
function tasteScene(dt){
 const r=tasting
 if(r.pizza)return pizzaScene(r,dt)
 if(r.farm)return farmScene(r,dt)
 if(r.salon)return salonScene(r,dt)
 if(r.nest)return nestScene(r,dt)
 if(r.plaza)return plazaScene(r,dt)
 if(r.counter)return counterScene(r,dt)
 if(r.market)return marketScene(r,dt)
 if(r.sharing)return sharingScene(r,dt)
 if(r.sale)return saleScene(r,dt)
 if(r.dish)return dishScene(r,dt)
 if(r.cutting)return cutScene(r,dt)
 if(r.prep)return prepScene(r,dt)
 if(r.party)return partyScene(r,dt)
 if(r.painting)return faceScene(r,dt)
 if(r.food)return snackScene(r,dt)
 if(drag?.task!=='water')r.ms+=dt
 const times=[850,680,540,410,1460,2500,1180,1360,1270]
 if(r.ms>=times[r.step]){
 r.ms=0;r.step=r.step===8?0:r.step+1
 if(r.step===8){tasting=null;dirty=true;return}
 if(r.step===4){talk(13,true);burst(706,294,'✦',12)}
 if(r.step===5)talk(49,true)
 if(r.step===6){talk(r.drink?16:14,true);burst(997,522,'•',6)}
 if(r.step===7){talk(50,true);burst(925,370,'♥',5)}
 }
 const p=r.ms/times[r.step]
 c.fillStyle='#47220ca1';c.fillRect(0,0,1536,1024)
 const light=c.createRadialGradient(768,391,24,768,431,595)
 light.addColorStop(0,'#ffffe1');light.addColorStop(1,r.step===4?'#ffb336':'#ffc476')
 oval(768,512,509,490,'#fff4da');oval(768,512,496,478,light)
 const shiver=r.step===4?Math.sin(40*p)*12*(1-p):0
 cell(tastePic,r.step,768+shiver,462-(r.step===3?36*Math.sin(pi*p):0),770)
 rr(350,819,836,97,49,'#fffae8','#ffd494',5)
 const words=['A lemon!','Hmm…','Just a taste…','Oh!','So sour!','Water, please!','Sip, sip…','Much better!','A lemon? Again?']
 label(words[r.step],768,869,49)
 if(r.step===5){
 const take=drag?.task==='water'
 let x=take?drag.x:1265,y=take?drag.y:684+Math.sin(p*pi*5)*9
 if(!take)chip(x,y,128)
 cell(molds,7,x,y,202)
 }
 icon('close',1440,94)
 icon(S.muted?'off':'sound',165,60)
}
function changePhase(phase,voice){
 S.kitchen.phase=phase;S.kitchen.elapsed=0;phaseTime=0
 if(voice!==undefined)talk(voice,true)
 save()
}
function beginOven(){
 remember();fx=[];S.kitchen={phase:'choose',shape:0,elapsed:0};phaseTime=0;doorPos=0;talk(38);save()
}
function shapePath(k){
 const a=new Path2D()
 if(!k)a.ellipse(0,0,1,1,0,0,2*Math.PI)
 if(k===1){a.moveTo(0,1);a.bezierCurveTo(-.29,.57,-1.04,.03,-.98,-.54);a.bezierCurveTo(-.94,-1.1,-.35,-1.14,0,-.72);a.bezierCurveTo(.34,-1.14,.96,-1.1,.98,-.54);a.bezierCurveTo(1.04,.03,.29,.57,0,1)}
 if(k===2)for(let j=0;j<10;j++){let a0=Math.PI*j/5-Math.PI/2,r=j%2?.64:1.04;a.lineTo(Math.cos(a0)*r,Math.sin(a0)*r)}
 a.closePath();return a
}
const forms=[0,1,2].map(shapePath)
function pan(x,y,w,k,level=0,rise=0){
 shadow(x,y+w*.28,w*.58)
 cell(molds,k+3,x,y,w,w*.72)
 if(!level)return
 const cocoa=S.ingredients.includes(10),berry=S.ingredients.includes(1)
 const fill=batterShade()
 let h=w*(.05+.10*level+.17*rise)
 c.save();c.translate(x,y+w*.04-h);c.scale(w*(.28+.11*level),w*(.13+.083*level))
 const path=forms[k]
 for(let i=0;i<14*rise;i++){
 c.save();c.translate(0,(14*rise-i)*.052);c.fillStyle=cocoa?'#793c21':'#da7224';c.fill(path);c.restore()
 }
 const g=c.createRadialGradient(-.35,-.3,0,0,0,1)
 g.addColorStop(0,rise>.55?(cocoa?'#df9a65':'#ffda75'):'#fff2bf')
 g.addColorStop(.7,rise>.55?(cocoa?'#974424':'#efa037'):fill)
 g.addColorStop(1,rise>.55?'#af5124':fill)
 c.fillStyle=g;c.fill(path);c.clip(path)
 for(let j=0;j<50;j++)oval(Math.sin(j*203)*.92,Math.cos(j*323)*.93,.011,.019,'#7d3d1029')
 c.restore()
}
function drawDoor(f){
 c.save();c.translate(766,605);c.scale(1,1-1.2*f)
 rr(-331,-343,662,343,40,'#732715','#fca857',7);rr(-277,-285,554,252,32,'#352017')
 c.restore()
}
function door(f,show){
 const H=338-405*f
 if(H<0){drawDoor(f);return}
 if(H<4)return
 c.save();c.translate(766,605);c.scale(1,H/338)
 let path=new Path2D();path.roundRect(-325,-338,650,344,42);path.roundRect(-282,-256,564,221,35)
 const g=c.createLinearGradient(0,-338,0,6)
 g.addColorStop(0,'#ff7860');g.addColorStop(.14,'#ed2c21');g.addColorStop(1,'#ad120b')
 c.fillStyle=g;c.fill(path,'evenodd');c.lineWidth=5;c.strokeStyle='#a72a13';c.stroke(path)
 rr(-282,-256,564,221,35,show?'#feaa361f':'#2b090bb8','#6f2413',8)
 c.beginPath();c.moveTo(-170,-250);c.lineTo(-230,-42);c.lineTo(-148,-42);c.lineTo(-88,-250);c.closePath();c.fillStyle='#fff4d924';c.fill()
 let metal=c.createLinearGradient(0,-327,0,-278)
 metal.addColorStop(0,'#994622');metal.addColorStop(.36,'#fff3bb');metal.addColorStop(.65,'#f1b852');metal.addColorStop(1,'#8c3717')
 rr(-213,-322,426,46,23,metal,'#8f3218',3)
 c.restore()
}
function guide(x,y,r,t){
 c.save();c.globalAlpha=.64+.28*Math.sin(t/210);c.lineWidth=7;c.strokeStyle='#fff6b2';c.shadowColor='#ff9d15';c.shadowBlur=10
 c.beginPath();c.arc(x,y,r+Math.sin(t/240)*7,0,2*Math.PI);c.stroke();c.restore()
}
function steam(x,y,t){
 for(let j=0;j<5;j++){
 let v=(t/1550+j*.2)%1
 c.beginPath();c.moveTo(x+j*48-96,y-v*125);c.bezierCurveTo(x+j*48-66,y-28-v*125,x+j*48-123,y-28-v*125,x+j*48-91,y-54-v*125)
 c.strokeStyle='rgba(255,255,240,'+(.62*(1-v))+')';c.lineWidth=10;c.lineCap='round';c.stroke()
 }
}
function cakeOut(k){
 S.candles=null;S.baked=[...S.ingredients];S.shape=k;S.mode='cake';S.mix=0;S.marks=[]
 S.ingredients.filter(i=>[1,2,3,10].includes(i)).slice(0,8).forEach((i,j)=>{
 const a=j*2.4;S.marks.push(dot(i,768+Math.cos(a)*88,666+Math.sin(a)*54,80))
 })
 S.ingredients=[];S.kitchen=null;burst(788,631,'★',15);talk([47,45,46][k],true);save()
}
function pourBowl(x,y,a,w){
 c.save();c.translate(x,y);c.rotate(a);sprite(7,0,0,w,w*.83)
 oval(0,-w*.105,w*.377,w*.113,batterShade())
 oval(-w*.13,-w*.13,w*.11,w*.016,'#fff1c5');c.restore()
}
function bakeScene(t,dt){
 let b=S.kitchen,q=b.phase,k=b.shape
 phaseTime+=dt
 b.elapsed=Math.min(60000,b.elapsed+dt)
 const d=b.elapsed
 if(q==='flow'&&d>=1500)changePhase('open',40)
 if(q==='cook'&&d>=4350){ding();changePhase('ready',52);burst(765,217,'✦',13)}
 if(q==='release'&&d>=1300){cakeOut(k);return}
 const open=['load','close','mitt','turn','release'].includes(q)
 const doorDrag=drag?.task==='door'&&drag.moved
 const target=doorDrag?limit((drag.y-300)/336):Number(open)
 doorPos+=(target-doorPos)*Math.min(1,dt/125)
 c.drawImage(ovenPic,0,0,1536,1024)
 let inside=['close','cook','ready','mitt'].includes(q)
 if(inside){
 const f=q==='close'?limit(d/410):1
 let growth=q==='cook'?limit(d/3650):['ready','mitt'].includes(q)?1:0
 pan(768+(fromX-768)*(1-f),501+(fromY-501)*(1-f),285+125*(1-f),k,b.level??1,growth*(.48+.52*(b.level??1)))
 }
 door(doorPos,inside)
 const cue=phaseTime>900&&!drag
 if(q==='choose'){
 for(let i=0;i<3;i++){let x=350+418*i;pan(x,851,325,i)}
 }else if(q==='pour'){playPour(t,dt,b)
 }else if(q==='flow'){
 let f=q==='flow'?limit(d/1500):0
 pan(970,849,432,k,f)
 const picked=false
 let x=picked?drag.x:369,y=picked?drag.y-40:817
 if(q==='flow'){
 x=fromX+(758-fromX)*limit(f*5);y=fromY+(520-fromY)*limit(f*5)
 const a=limit((f-.16)*5)
 if(f>.26&&f<.94){
 c.beginPath();c.moveTo(865,602);c.bezierCurveTo(912,634,889,764,949,811-50*f);c.lineWidth=42*Math.sin(pi*(f-.26)/.68)+5;c.lineCap='round';c.strokeStyle=batterShade();c.stroke()
 }
 pourBowl(x,y,.98*a,340)
 }else{pourBowl(x,y,0,373);if(cue)guide(x,y,155,t)}
 }else if(q==='open'||q==='load'){
 const held=drag?.task==='tray'
 pan(held?drag.x:768,held?drag.y-34:848,413,k,b.level??1)
 if(cue&&q==='load')guide(768,835,155,t)
 }else if(q==='mitt'||q==='ready'){
 steam(766,406,t)
 const m=drag?.task==='mitt'
 cell(molds,6,m?drag.x:1190,m?drag.y:843,257)
 if(cue&&q==='mitt')guide(1190,840,141,t)
 }else if(q==='turn'){
 pan(768,847,429,k,b.level??1,.48+.52*(b.level??1));steam(768,725,t)
 cell(molds,6,1052,839,197)
 if(cue)guide(768,825,150,t)
 }else if(q==='release'){
 const p=limit(d/1150)
 if(p>.41)cell(molds,k,768,830,406,303)
 c.save();c.translate(768,835-208*Math.sin(pi*p*.72));c.rotate(pi*limit(p*2.3));c.globalAlpha=limit((1-p)*3);cell(molds,3+k,0,0,407,283);c.restore()
 }
 if(cue&&['open','ready','close'].includes(q))guide(768,q==='close'?635:309,52,t)
 if(q==='cook'){
 const p=limit(d/4350)
 for(let i=0;i<7;i++)oval(588+60*i,824,17,17,i/7<p?'#fffaaf':'#9f592b')
 steam(768,536,t)
 }
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);icon('undo',1475,60)
}
function specialDown(x,y){
 if(y<120&&x<230)return 'audio'
 if(tasting?.pizza)return pizzaDown(tasting,x,y)
 if(tasting?.farm)return farmDown(tasting,x,y)
 if(tasting?.salon)return salonDown(tasting,x,y)
 if(tasting?.nest)return nestDown(tasting,x,y)
 if(tasting?.plaza)return plazaDown(x,y)
 if(tasting?.counter)return counterDown(tasting,x,y)
 if(tasting?.market)return marketDown(tasting,x,y)
 if(tasting?.sharing)return sliceDown(tasting,x,y)
 if(tasting?.sale)return S.room.sale===1?'scanner':S.room.sale===3?'change':'shop'
 if(tasting?.dish)return dishDown(tasting,x,y)
 if(tasting?.cutting)return cuttingDown(tasting,x,y)
 if(tasting?.prep)return prepDown(tasting,x,y)
 if(tasting?.party)return partyDown(tasting,x,y)
 if(tasting?.painting)return paintStart(tasting,x,y)
 if(tasting?.food)return tasting.step===4&&dist(x-1265,y-675)<155?'cloth':'taste'
 if(tasting)return x>1020&&y>392&&tasting.step===5?'water':'taste'
 if(y<128&&x>1370)return 'exit'
 switch(S.kitchen.phase){
 case 'choose':return 'pick'
 case 'pour':return pourTarget(x,y)
 case 'open':case 'ready':case 'close':return 'door'
 case 'load':return 'tray'
 case 'mitt':return 'mitt'
 case 'turn':return 'flip'
 default:return 'wait'
 }
}
function specialUp(p){
 const {task,x,y,x0,y0,moved}=p
 if(task==='viewDish')return openDish()
 if(task==='openBoard')return cutFruit()
 if(task==='birthday')return birthday()
 if(task==='audio'){S.muted=!S.muted;audio.pause();save();return}
 if(tasting){
 if(tasting.prep)return prepUp(tasting,p)
 if(x>1330&&y<200){if(tasting.fromNest)return goNest(tasting.fromNest);if(tasting.picnic)return toPlaza();tasting=null;audio.pause();return}
 if(tasting.sharing)return sliceUp(tasting,p)
 if(tasting.sale)return saleUp(tasting,p)
 if(tasting.dish)return dishUp(tasting,p)
 if(tasting.cutting)return cuttingUp(tasting,p)
 if(tasting.party){const r=tasting;partyUp(r,p);partyMemory(r);return}
 if(tasting.painting){
  if(task==='paint')paintFinish(tasting,p)
  return
 }
 if(tasting.food)return touchSnack(tasting,p)
 if(task==='water'&&tasting.step===5&&(!moved||dist(x-768,y-470)<320)){tasting.ms=2500;tasting.drink=true}
 return
 }
 if(!S.kitchen)return
 const q=S.kitchen.phase
 if(task==='exit'){S.kitchen=null;audio.pause();save();return}
 if(task==='pick'&&y>635){
 S.kitchen.shape=limit(Math.round((x-350)/418),0,2);changePhase('pour',39)
 }else if(['bowl','wipe','continue'].includes(task)&&q==='pour'){stopPour(p)

 }else if(task==='door'&&x0>351&&x0<1168&&y0>160&&y0<736){
 if(q==='open')changePhase('load',10)
 if(q==='ready')changePhase('mitt',43)
 if(q==='close')changePhase('cook',42)
 }else if(task==='tray'&&(!moved||(x>300&&x<1236&&y<716))){
 fromX=x;fromY=y-34;changePhase('close',41)
 }else if(task==='mitt'&&(!moved||y<732)){changePhase('turn',44)}
 else if(task==='flip'&&y>594)changePhase('release',53)
}
function underIcing(x,y){
 if(!(S.shape>=0))return dist((x-768)/232,(y-674)/110)<=1.05
 return c.isPointInPath(forms[S.shape],(x-768)/216,(y-670)/115)
}


let soundContext
function unlockSounds(){
 if(!window.AudioContext||S.muted)return
 try{
  if(!soundContext||soundContext.state==='closed')soundContext=new AudioContext()
  if(soundContext.state!=='running')soundContext.resume().catch(()=>{})
 }catch{}
}
function ding(){
 if(!soundContext||S.muted)return
 const ctx=soundContext
 for(const [i,hz] of [988,1318,1976].entries()){
 const osc=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+i*.09
 osc.frequency.value=hz;v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.0001,t+.88)
 osc.connect(v).connect(ctx.destination);osc.start(t);osc.stop(t+.9)
 }
}
