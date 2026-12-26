const dollArt=new Image()
dollArt.src='@doll'
// All six poses share the same foot line and face center.
function dollPose(index,x,y,w){
 const col=index%3,row=Math.floor(index/3)
 c.drawImage(dollArt,512*col+[281,257,232][col]-202,row?527:10,404,476,
  x-w*.404,y-w*.445,w*.808,w*.952)
}
function mouthful(r,k,drink=null){
 r.meal=k;r.chew=3300;r.jump=0;r.hug=0;r.teeth=0;r.scrubs=[]
 r.auto=r.twinkle=r.peek=0;r.drink=drink
 if(r.zone===3){r.zone=0;r.night=false}
 r.looks[r.who].stain=null
 talk(drink?drink.line:phrase[k],true)
}
function tasteWords(r){
 const k=r.meal
 if(!r.drink)talk(({1:33,2:13,3:68,4:14,10:70})[k],true)
 const look=r.looks[r.who]
 if(r.drink||k===4||k===10)look.stain=r.drink?.color||(k===4?'#fff9ea':'#804025')
 if(k===1)burst(765,247,'♥',6)
 if(k===2)burst(752,230,'✦',5)
 if(k===3)burst(770,270,'♪',4)
}
function tastePose(r){
 if(r.chew>2700)return 0
 if(r.chew>2180)return 1
 return ({1:2,2:3,3:4,4:2,10:5})[r.meal]??2
}
function dollSnack(r){
 const index=tastePose(r),k=r.meal,t=3300-r.chew
 c.save()
 if(index===1)c.translate(Math.sin(t*.031)*4,6*Math.sin(t*.035))
 if(index===3){
  const u=Math.min(1,r.chew/1300)
  c.translate(9*Math.sin(t*.046)*u,2)
  c.rotate(-.095+u*.054*Math.sin(t*.022))
 }else if(index===2)c.translate(0,-Math.abs(Math.sin(t*.005))*17)
 else if(index===4)c.rotate(.062*Math.sin(t*.006))
 else if(index===5)c.rotate(.07)
 if(edition>=50)partyDress(index,531)
 else dollPose(index,0,0,531)
 if(index===2&&(k===4||r.drink)){
  for(let j=-3;j<=3;j++)oval(j*9,mouthHeight(r)+Math.cos(j)*3,10,6,r.drink?.color||'#fffdf1')
 }
 if(index===0){
  const u=limit(t/600,0,1),w=125-79*u
  c.translate(70*(1-u),-25+121*(1-u))
  if(r.drink){
   c.rotate(-u*.83)
   rr(-45,-16,90,101,19,'#eafbff','#89ccdf',5)
   rr(-39,5,78,74,16,r.drink.color)
   rr(-47,-18,94,13,6,'#ffffff')
  }else sprite(k,0,0,w)
 }
 c.restore()
}
function laneGlow(r,p){
 const glow=.4+.18*Math.sin(r.age*.004)
 c.save();c.globalAlpha=glow
 for(const [x,y,s] of [[769,375,55],[630,296,41],[901,296,41]]){
  const light=c.createRadialGradient(x,y,0,x,y,s)
  light.addColorStop(0,'#fff8ae');light.addColorStop(1,'#fff9a500')
  oval(x,y,s,s,light)
 }
 c.restore()
 if(p?.moved&&p.y<655){
  const door=p.x<506?282:p.x<1030?769:1265
  oval(door,615,101,20,'#fff7a2cc')
  label('✦',door,419,62+11*Math.sin(r.age*.013),'#fff9ae')
 }
}
const seatX=[330,1206,768]
function seatAt(x){return x<549?0:x>987?1:2}
function nextSeat(j){return [2,0,1][j]}
function seatThree(r,j){
 r.trio=true;r.next=j
 r.guests[2]=null;r.care[2]=null
}
function trioScene(r,dt){
 for(const j of [0,2,1]){
  const x=seatX[j],g=r.guests[j],a=r.care[j]
  const t=g?(g.t+=dt):0
  const k=g?.k??(a&&a.t<540?a.before:0)
  const phase=g?t<470?0:t<1550?1:2:k?2:-1
  if(g&&!g.spoken&&phase===2&&(S.muted||audio.ended||audio.paused||now()-lastTalk>2400)){
   g.spoken=t;talk(({1:148,2:146,3:149,10:147,9:143})[k],true,j)
   burst(x-105,208,k===2?'✦':'♥',5)
  }
  const bob=phase===1?Math.sin(t*.032)*8:5*Math.sin(r.age*.004+j)
  const dx=k===2&&phase===2&&t<3110?Math.sin(t*.04)*9:0
  shadow(x,455,154)
  c.save();c.translate(x+dx,262+bob)
  if(j===2){
   const pose=phase<2?phase:({1:2,2:3,3:4,9:2,10:5})[k]
   if(edition>=50)partyDress(pose,405)
   else if(phase===-1)toy(2,0,0,406)
   else dollPose(pose,0,0,405)
   if(phase===2&&k===9)for(let i=-3;i<=3;i++)oval(i*7,-29+Math.cos(i)*2,9,5,'#fffef3')
  }else if(phase===1||phase===2&&(k===9||k===10))quadrant(crumbsPic,j+(phase===2&&k===10?2:0),0,0,394)
  else if(j===1)quadrant(bunnyArt,phase===2?k:0,0,0,405)
  else if(phase!==2)quadrant(puffBear,0,0,0,400)
  else if(k===2)cell(tastePic,4,0,0,402)
  else cell(flavors,k===1?2:5,0,0,402)
  c.restore()
  if(phase===0){
   const u=t/470
   cakeChunk(g.slice,g.fromX*(1-u)+x*u,g.fromY*(1-u)+(j===2?242:294)*u-68*Math.sin(pi*u),.49-.39*u)
  }
  if(g?.spoken&&(k===1||k===3)&&t>g.spoken+2600)r.guests[j]=null
  if(!r.last&&(drag?.task==='servePiece'&&drag.moved?seatAt(drag.x)===j:r.next===j))
   label('♥',x,51+6*Math.sin(r.age*.005),47,'#ef4768')
 }
}
