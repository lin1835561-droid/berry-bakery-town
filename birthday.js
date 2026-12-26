const partyRoom=new Image(),puffBear=new Image()
partyRoom.src='@party';puffBear.src='@puff'
const wax=['#f14c69','#2cbca8','#9466dc','#ff982a']
function candle(x,y,k,lit,t,size=1){
 c.save();c.translate(x,y);c.scale(size,size)
 oval(0,0,25,6,'#75361243')
 rr(-16,-121,32,123,8,wax[k],'#ffead7',2)
 c.save();c.beginPath();c.rect(-15,-118,30,116);c.clip()
 for(let j=0;j<6;j++){
  c.beginPath();c.moveTo(-18,-j*26);c.lineTo(18,-j*26-19);c.lineWidth=10;c.strokeStyle='#fff9e9';c.stroke()
 }
 rr(-12,-120,6,120,3,'#ffffff59');rr(9,-120,7,120,3,'#50150032');c.restore()
 oval(0,-119,15,5,'#ffe8d8');rr(-2,-135,4,17,2,'#783c22')
 if(lit){
  c.translate(0,-132);c.rotate(.14*Math.sin(t*.008+x));c.scale(1,1+.1*Math.sin(t*.013+x))
  let g=c.createRadialGradient(0,-19,3,0,-19,82)
  g.addColorStop(0,'#ffec78da');g.addColorStop(1,'#ffbc3100')
  oval(0,-19,82,82,g)
  c.beginPath();c.moveTo(0,-53);c.bezierCurveTo(-5,-36,-31,-11,0,0);c.bezierCurveTo(20,-4,17,-24,0,-53);c.fillStyle='#ff9b28';c.fill()
  oval(0,-17,9,16,'#fffed3')
 }
 c.restore()
}
function partyButton(){
 chip(1063,539,62,'#fff2cf')
 candle(1041,573,1,true,0,.39);candle(1086,573,2,true,0,.39);candle(1063,579,0,true,0,.55)
}
function birthday(){
 tasting={party:true,night:false,shade:0,pull:0,ball:{x:151,y:313,color:0,v:0,pop:0},gift:-1,tint:-1,site:0,bounce:0,wear:-1,sticks:[],age:0,blow:0,cheer:0,asked:false}
 dressAgain(tasting)
 talk(tasting.sticks.length?176:tasting.wear>=0?[175,174,173][tasting.wear]:37,true)
}
function lights(r){return r.sticks.some(s=>s.lit)}
function insertStick(r,k,x=768,y=660){
 if(r.sticks.length>=6){talk(88);return}
 const slots=[]
 for(let i=572;i<=970;i+=12)for(let j=579;j<=765;j+=12){
  if(!underIcing(i,j))continue
  const space=Math.min(180,...r.sticks.map(s=>dist(i-s.x,(j-s.y)*.58)))
  slots.push({x:i,y:j,score:dist(i-x,j-y)+Math.max(0,108-space)*2.6})
 }
 const best=slots.sort((a,b)=>a.score-b.score)[0]
 if(!best)return
 r.sticks.push({x:best.x,y:best.y,k,lit:true})
 r.cheer=0;r.age=0;r.asked=false
 talk(82+r.sticks.length,true)
}
function partyDown(r,x,y){
 const toy=partyToy(r,x,y)
 if(toy)return toy
 if(dist(x-1320,y-338)<93)return 'partyCake'
 if(x<360&&y>480){drag.tint=(x>209?1:0)+(y>721?2:0);return 'place'}
 if(dist(x-1320,y-800)<92)return 'remove'
 if(dist(x-1320,y-568)<109)return 'relight'
 if(x>505&&x<1035&&y<360)return 'helpBlow'
 return 'wind'
}
function snuff(r,s){
 s.lit=false;s.smoke=850;partyMemory(r)
 if(!lights(r)){
  r.cheer=3200;r.blow=0;talk(92,true)
  for(const x of [300,1200])burst(x,200,'★',12)
 }
}
function wind(r,p,x,y,d){
 if(r.blow||!p.moved)return
 const steps=Math.ceil(d/16)
 for(let i=1;i<=steps;i++)for(const s of r.sticks){
  if(s.lit&&dist(s.x-p.x-(x-p.x)*i/steps,(s.y-152-p.y-(y-p.y)*i/steps)*.57)<66){
   snuff(r,s);p.swept=true
  }
 }
}
function partyUp(r,p){
 const {x,y,task}=p
 if(playToy(r,p))return
 if(task==='partyCake')return startSharing()
 if(r.blow||p.swept)return
 if(task==='place'){
  if(!p.moved||dist((x-768)/360,(y-650)/235)<1)insertStick(r,p.tint,p.moved?x:768,p.moved?y:660)
 }else if(task==='remove'){
  r.sticks.pop();r.cheer=0
 }else if(task==='relight'||task==='helpBlow'&&!lights(r)){
  if(!r.sticks.length)return insertStick(r,0)
  for(const s of r.sticks){s.lit=true;s.smoke=0}
  r.age=0;r.asked=false;r.cheer=0;talk(93,true)
 }else if(task==='helpBlow'){
  r.blow=2240;talk(91,true)
 }else if(task==='wind'&&!p.moved){
  const s=r.sticks.find(s=>dist(s.x-x,s.y-150-y)<62)
  if(s){if(s.lit)snuff(r,s);else{s.lit=true;s.smoke=0;r.cheer=0;talk(93,true)}}
  else if(underIcing(x,y))insertStick(r,r.sticks.length%4,x,y)
 }
}
function partyScene(r,dt){
 r.age+=dt;const celebrating=r.cheer>0;r.cheer=Math.max(0,r.cheer-dt)
 if(celebrating&&!r.cheer&&!drag)talk(94)
 if(r.blow){
  r.blow=Math.max(0,r.blow-dt)
  for(const s of r.sticks)if(s.lit&&r.blow<=700-Math.abs(s.x-768)*2)snuff(r,s)
 }else if(lights(r)&&r.asked===true&&r.age>5300&&!drag&&!r.open&&(S.muted||audio.paused||audio.ended)){r.asked=2;talk(90)}
 else if(lights(r)&&!r.asked&&r.age>2600&&!drag&&!r.open&&(S.muted||audio.paused||audio.ended)){r.asked=true;talk(89)}
 const pose=r.blow?(r.blow>1030?1:2):r.cheer?3:0
 c.drawImage(partyRoom,0,0,1536,1024)
 const w=puffBear.width/2,h=puffBear.height/2
 const hop=r.cheer?Math.abs(Math.sin(r.cheer*.008))*24:0
 shadow(768,501,230)
 c.drawImage(puffBear,w*(pose%2)+5,h*Math.floor(pose/2)+3,w-10,h-8,520,pose===3?45-hop:10,496,496)
 if(pose===0){
  if(r.wear>=0&&(edition<22||r.wear!==2))costume(r.wear)
  if(edition>=22)showBow(r,dt)
 }
 cake(768,736,588,S.marks)
 for(const s of [...r.sticks].sort((a,b)=>a.y-b.y)){
  candle(s.x,s.y,s.k,s.lit,r.age)
  if(s.smoke>0){
   s.smoke=Math.max(0,s.smoke-dt)
   const u=1-s.smoke/850
   c.globalAlpha=1-u
   for(let j=0;j<3;j++)oval(s.x+Math.sin(u*7+j)*9,s.y-137-u*90-j*10,6+u*11,6+u*9,'#fff8eea8')
   c.globalAlpha=1
  }
 }
 if(pose===2){
  for(let i=-1;i<2;i++){
   const u=(1030-r.blow)%365/365
   c.beginPath();c.moveTo(816+i*15,357+u*64);c.lineTo(816+i*80,400+u*82)
   c.lineWidth=7;c.lineCap='round';c.strokeStyle='#fffde9ac';c.stroke()
  }
 }
 partyToys(r,dt)
 tray(48,493,325,459)
 for(let i=0;i<4;i++){
  const x=132+i%2*153,y=612+Math.floor(i/2)*210
  chip(x,y,72);candle(x,y+50,i,false,0,.83)
 }
 sliceBadge(1320,338);chip(1320,568,82);candle(1320,629,3,true,r.age,.77)
 icon('undo',1320,800,67)
 if(drag?.task==='place'&&drag.moved)candle(drag.x,drag.y,drag.tint,true,r.age)
 if(r.cheer){
  for(let j=0;j<88;j++){
   let f=(3200-r.cheer)/2500
   c.save();c.translate((j*349+64)%1536+55*Math.sin(j+f*6),-30-j%6*72+f*(1140+j%5*112));c.rotate(f*12+j)
   rr(-6,-11,12,22,3,[...wax,'#ffeb69','#fff7ee'][j%6]);c.restore()
  }
 }
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
}
