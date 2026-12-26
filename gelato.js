const icePics=['@gelatos','@bunnyfaces','@seastand'].map(src=>{const pic=new Image();pic.src=src;return pic})
function openIce(){
 tasting={salon:true,age:0,flash:0,twirl:0,gelato:true,blend:0,spots:[],stack:[],cup:6,drop:[],past:[],want:0,bite:0,pose:0,brush:-1,smile:0}
 fx=[];talk(424,true)
}
function iceCart(offset,age){
 c.save();c.translate(offset+1410,530)
 shadow(0,108,104)
 for(const x of [-57,57]){
  oval(x,84,27,27,'#915151');oval(x,84,19,19,'#fff7cf');oval(x,84,8,8,'#53c6c7')
 }
 rr(-90,5,180,73,16,'#60c8be','#ffefce',6)
 rr(-102,-9,204,25,10,'#ff888c')
 iceArt(6,0,-3,103);iceArt(4,0,-57,93);iceArt(0,0,-105+4*Math.sin(age*.005),96)
 label('♥',0,49,39,'#fff7cc');c.restore()
}
function iceY(i){return 514-i*100}
function iceTarget(x,y){return dist((x-462)/254,(y-370)/230)<1}
function iceDown(r,x,y){
 if(r.beach)return beachDown(r,x,y)
 if(edition>=79&&!r.recipes&&dist(x-544,y-69)<68)return 'beach'
 if(edition>=76){
  const action=shakeDown(r,x,y)
  if(action)return action
 }
 if(dist(x-1440,y-76)<74)return 'iceUndo'
 if(edition>=75&&dist(x-735,y-212)<105)return 'wish'
 if(iceTarget(x,y))return 'bunny'
 if(y>790){
  drag.flavor=limit(Math.floor((x-64)/235),0,5)
  return 'scoop'
 }
 if(x<234&&y>468){drag.cup=y<632?6:7;return 'cup'}
 if(edition>=74&&x>1284&&y>=165){
  drag.topping=limit(Math.floor((y-165)/154),0,3);return 'icing'
 }
 drag.loose=r.drop.find(d=>dist(d.x-x,d.y-y)<84)
 if(drag.loose)return 'loose'
 if(Math.abs(x-1000)<151&&y>134){
  if(y>602)return 'serve'
  drag.layer=r.stack.findLastIndex((s,i)=>Math.abs(y-iceY(i))<89)
  if(drag.layer>=0){
   if(r.brush>=0){drag.topping=r.brush;return 'icing'}
   return 'layer'
  }
 }
 return 'none'
}
function iceRemember(r){
 r.past.push(clone({cup:r.cup,stack:r.stack,drop:r.drop,want:r.want}))
 if(r.past.length>12)r.past.shift()
}
function icePaint(r,p,x,y){
 const i=r.stack.findLastIndex((s,j)=>dist(x-1000,y-iceY(j))<100)
 if(i<0)return
 if(!p.done){iceRemember(r);p.done=true}
 const s=r.stack[i],u=x-1000,v=y-iceY(i)
 if(p.topping===0)s.cherry=true
 else if(p.topping===1){
  for(let k=0;k<5;k++)s.marks.push([1,u+Math.random()*38-19,v+Math.random()*38-19])
 }else s.marks.push([p.topping,u,v])
 if(s.marks.length>150)s.marks.splice(0,s.marks.length-150)
}
function iceMove(r,p,x,y){
 if(r.beach)return beachMove(r,p,x,y)
 if(edition>=77&&p.task==='napkin'){
  const n=Math.ceil(dist(x-p.x,y-p.y)/24)
  for(let i=1;i<=n;i++)shakeWipe(r,p,p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
  return
 }
 if(p.task!=='icing'||!p.moved)return
 const n=Math.ceil(dist(p.x-x,p.y-y)/8)
 for(let i=1;i<=n;i++)icePaint(r,p,p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
}
function iceFall(r,s){
 if(r.drop.length>=3)r.drop.shift()
 const x=[337,520,703].find(x=>!r.drop.some(d=>d.x===x))
 r.drop.push({s,x,y:679,t:540})
 talk(434,true);burst(x,648,'★',4)
}
function iceEat(r,s){
 const liked=s.i===r.want
 r.pose=s.i===3?5:s.i===2?4:liked?3:s.cherry?7:6
 r.bite=2000;r.snack=s
 if(edition>=77){
  const i=r.spots.length%6
  if(r.spots.length===6)r.spots.shift()
  r.spots.push({x:462+(i%2?1:-1)*(58+21*Math.floor(i/2)),y:416-13*i,i:s.i})
 }
 if(edition>=75){
  talk(s.i===3?441:s.i===2?440:liked?443:s.cherry?447:r.stack.length?445:446,true)
  if(liked)r.want=(r.want+1)%6
 }else talk(425+s.i,true)
 burst(462,340,liked?'♥':'✦',7)
}
function iceUp(r,p){
 if(r.beach)return beachUp(r,p)
 if(p.task==='beach'){if(edition>=142)r.iceOrigin=true;return seasideStart(r)}
 if(edition>=76&&shakeUp(r,p))return
 const {task,x,y,moved}=p
 if(task==='iceUndo'){
  if(r.past.length)Object.assign(r,r.past.pop())
  r.bite=0;r.brush=-1;return
 }
 if(task==='wish'){r.want=(r.want+1)%6;talk(425+r.want,true);return}
 if(task==='cup'){iceRemember(r);r.cup=p.cup;talk(431+p.cup-6,true);return}
 if(task==='icing'){
  if(!moved&&!p.done){
   if(p.topping>=2)r.brush=r.brush===p.topping?-1:p.topping
   else r.brush=-1
   if(r.stack.length){
    const v=iceY(r.stack.length-1)
    if(p.topping===0)icePaint(r,p,1000,v)
    else for(let j=-68;j<=68;j+=7)icePaint(r,p,1000+j,v+Math.sin(j*.08)*16)
   }
  }
  talk(435+p.topping,true);return
 }
 if(task==='bunny'||task==='serve'){
  if(!r.stack.length){r.smile=1090;talk(edition>=75?444:424,true);return}
  iceRemember(r);iceEat(r,r.stack.pop());return
 }
 if(!['scoop','layer','loose'].includes(task))return
 iceRemember(r);r.brush=-1
 let s
 if(task==='scoop')s={i:p.flavor,marks:[]}
 if(task==='layer')s=r.stack.splice(p.layer,1)[0]
 if(task==='loose'){s=p.loose.s;r.drop=r.drop.filter(d=>d!==p.loose)}
 if(iceTarget(x,y)||task==='layer'&&!moved){iceEat(r,s);return}
 if(moved&&Math.abs(x-1000)>201){iceFall(r,s);return}
 r.stack.push(s)
 if(r.stack.length>4)iceFall(r,r.stack.shift())
 else talk(r.stack.length===4?433:425+s.i,true)
 burst(1000,iceY(r.stack.length-1),'✦',4)
}
function iceBall(s,x,y,size){
 c.save();c.translate(x,y);c.scale(size/220,size/220)
 iceArt(s.i,0,0,220)
 c.save();c.beginPath();c.ellipse(0,0,96,86,0,0,Math.PI*2);c.clip()
 for(const [j,[i,u,v]] of s.marks.entries()){
  if(i===1){
   c.save();c.translate(u,v);c.rotate(j*2.3)
   rr(-9,-4,18,8,4,['#fff48b','#ff6071','#efecff','#4bcccd'][j%4]);c.restore()
  }else oval(u,v,11,11,i===2?'#773b30':'#ea4167')
 }
 c.restore()
 if(s.cherry)iceArt(8,20,-84,96)
 c.restore()
}
function iceTool(i,x,y){
 if(i===0)return iceArt(8,x,y,102)
 if(i===1){
  for(let j=0;j<20;j++){
   c.save();c.translate(x+Math.sin(j*7)*38,y+(j%5-2)*17);c.rotate(j*1.4)
   rr(-10,-5,20,10,5,lacquer[j%7]);c.restore()
  }
  return
 }
 const color=i===2?'#894136':'#f44969'
 rr(x-8,y-56,16,34,8,color)
 rr(x-22,y-35,44,22,8,'#f4c070')
 rr(x-33,y-21,66,75,18,color)
 rr(x-32,y-5,64,39,7,'#fff2cf')
 label('♥',x,y+15,32,color)
}
function iceScene(r,dt){
 if(r.beach)return beachScene(r,dt)
 const p=drag,t=r.age*.004
 c.drawImage(icePics[2],0,0,1536,1024)
 r.bite=Math.max(0,r.bite-dt);r.smile=Math.max(0,r.smile-dt)
 const f=(2000-r.bite)/2000
 const pose=r.sip?1:r.bite?f<.23?1:f<.43?2:r.pose:r.smile?7:p?.task==='scoop'&&iceTarget(p.x,p.y)?1:0
 const shake=pose===4?8*Math.sin(13*t):0
 shadow(462,564,168)
 c.save();c.beginPath();c.rect(0,0,850,571);c.clip()
 iceBunny(pose,462+shake,351+4*Math.sin(t)+(pose===3?-9*Math.abs(Math.sin(t*3)):0));c.restore()
 if(!r.sip&&r.bite&&f<.23){
  const a=f/.23
  iceBall(r.snack,1000-538*a,514-138*a-154*Math.sin(a*Math.PI),179-125*a)
 }
 if(edition>=75){
  oval(735,212,99,83,'#fffcf1');oval(658,278,17,17,'#fffcf1');oval(625,300,10,10,'#fffcf1')
  iceArt(r.want,735,212,113)
 }
 for(let i=0;i<2;i++){
  chip(133,547+i*154,70,r.cup===i+6?'#ffe68a':'#fff7ec')
  iceArt(i+6,133,547+i*154,115)
 }
 if(edition>=74)for(let i=0;i<4;i++){
  chip(1400,242+i*154,68,r.brush===i?'#ffe68a':'#fff7ec')
  iceTool(i,1400,242+i*154)
 }
 shadow(1000,770,116)
 if(!r.blend)iceArt(r.cup,1000,651,264)
 if(!r.blend)for(const [j,s] of r.stack.entries()){
  if(p?.task==='layer'&&p.moved&&j===p.layer)continue
  iceBall(s,1000+Math.sin(t*2)*j*j,iceY(j),227)
 }
 for(const d of r.drop){
  d.t=Math.max(0,d.t-dt)
  if(p?.loose===d&&p.moved)continue
  const a=d.t/540
  shadow(d.x,d.y+66,72)
  iceBall(d.s,d.x+(1000-d.x)*a,d.y-239*a-140*Math.sin(a*Math.PI),158)
 }
 rr(44,797,1448,217,58,'#ecae90','#fff7d7',8)
 for(let i=0;i<6;i++){
  const x=181+i*235
  rr(x-110,810,220,190,49,'#ffefd9','#ce8568',5)
  shadow(x,973,77);iceArt(i,x,907,184)
 }
 if(p?.moved){
  if(p.task==='scoop')iceArt(p.flavor,p.x,p.y,171)
  if(p.task==='layer')iceBall(r.stack[p.layer],p.x,p.y,178)
  if(p.task==='loose')iceBall(p.loose.s,p.x,p.y,166)
  if(p.task==='icing')iceTool(p.topping,p.x+55,p.y-64)
  if(p.task==='serve'&&r.stack.length)iceBall(r.stack.at(-1),p.x,p.y,171)
 }
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69);icon('undo',1440,76,56)
 if(edition>=79&&!r.recipes){chip(544,69,57);toy(0,544,69,103)}
 if(edition>=76)shakeTools(r,dt)
}
function iceArt(i,x,y,w,pic=0){
 const [a,b,u,v]=(pic?bunnyCrops:[[16,22,398,376],[426,19,398,371],[838,21,398,370],[16,405,398,361],[423,405,405,365],[838,404,398,365],[67,778,292,453],[421,788,406,448],[843,812,383,400]])[i]
 const s=w/Math.max(u,v)
 c.drawImage(icePics[pic],a,b,u,v,x-u*s/2,y-v*s/2,u*s,v*s)
}
const bunnyCrops=Array.from({length:9},(_,i)=>[i%3*418,Math.floor(i/3)*418,418,415])
function iceBunny(pose,x,y){
 c.save();c.translate(x,y);c.scale(1.12,1.12);c.translate(-209,-207)
 if(pose===4)for(const j of [32,386])label('❄',j,145,47,'#d9fdff')
 c.beginPath()
 c.moveTo(105,135);c.bezierCurveTo(14,39,116,-67,191,91)
 c.lineTo(221,91);c.bezierCurveTo(296,-64,403,22,311,133)
 c.bezierCurveTo(359,209,379,278,322,301)
 if(pose===3){
  c.bezierCurveTo(373,223,379,298,352,327)
  c.lineTo(319,360)
 }else c.quadraticCurveTo(pose===4?315:357,372,330,408)
 c.lineTo(336,415);c.lineTo(86,415)
 if(pose===3){c.lineTo(103,359);c.bezierCurveTo(16,293,58,223,95,301)}
 else c.quadraticCurveTo(pose===4?98:52,372,95,301)
 c.bezierCurveTo(46,271,56,218,105,135)
 c.closePath();c.clip();iceArt(pose,209,207,418,1);c.restore()
}
