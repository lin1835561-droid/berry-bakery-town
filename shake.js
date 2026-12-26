const shakeColors=[[246,130,156],[158,91,59],[144,223,171],[255,214,76],[177,134,230],[255,231,195]]
function iceBookCheck(list){
 if(!Array.isArray(list)||list.length>6)throw Error()
 for(const a of list){
  if(![6,7].includes(a?.cup)||!Array.isArray(a.stack)||!a.stack.length||a.stack.length>4)throw Error()
  for(const s of a.stack){
   if(!Number.isInteger(s?.i)||s.i<0||s.i>5||s.cherry!==undefined&&typeof s.cherry!=='boolean'||!Array.isArray(s.marks)||s.marks.length>150)throw Error()
   if(!s.marks.every(m=>Array.isArray(m)&&m.length===3&&[1,2,3].includes(m[0])&&m.slice(1).every(x=>Number.isFinite(x)&&Math.abs(x)<=120)))throw Error()
  }
 }
}
function shakeDown(r,x,y){
 if(r.recipes){
  drag.slot=Math.floor((x-183)/390)+3*Number(y>520)
  return x>=183&&x<1353&&y>=162&&y<875?'restoreShake':'closeShake'
 }
 if(edition>=78){
  if(dist(x-1226,y-73)<69)return 'saveShake'
  if(dist(x-765,y-68)<65)return 'bookShake'
 }
 if(edition>=77&&dist(x-124,y-230)<86)return 'napkin'
 if(dist(x-128,y-383)<81)return 'blender'
 if(r.blend&&Math.abs(x-1000)<178&&y>206&&y<787)return 'sip'
}
function shakeWipe(r,p,x,y){
 if(p.task!=='napkin')return
 r.spots=r.spots.filter(m=>dist(m.x-x,m.y-y)>92)
}
function shakeUp(r,p){
 const task=p.task
 if(task==='napkin'){
  if(!p.moved)r.spots=[]
  r.smile=1290;talk(r.spots.length?454:455,true);burst(450,377,'✦',7)
 }else if(task==='saveShake'){
  if(!r.stack.length){talk(448,true);return true}
  const list=street().gelatos??=[]
  const item=clone({cup:r.cup,stack:r.stack})
  const key=JSON.stringify(item)
  const old=list.findIndex(a=>JSON.stringify(a)===key)
  if(old>=0)list.splice(old,1)
  list.unshift(item)
  list.length=Math.min(6,list.length);save();talk(456,true);burst(1226,73,'♥',6)
 }else if(task==='bookShake'){
  r.recipes=true;talk(457,true)
 }else if(r.recipes){
  const a=task==='restoreShake'&&street().gelatos?.[p.slot]
  if(a){
   iceRemember(r);Object.assign(r,clone(a));r.blend=0;r.bite=0;r.brush=-1
   talk(458,true)
  }
  r.recipes=false
 }else if(task==='blender'){
  if(!r.stack.length){talk(448,true);burst(986,886,'★',6);return true}
  r.mix=r.stack.map(s=>s.i);r.blend=r.blend?0:1;r.brush=-1;r.bite=0
  talk(r.blend?449:450,true)
 }else if(task==='sip'||r.blend&&task==='bunny'){
  if(r.blend<1350){r.blend=1350;return true}
  iceRemember(r)
  r.sip=850
  const s=r.stack.pop()
  iceEat(r,s)
  if(!r.stack.length)r.blend=0
  talk(r.stack.length?451:452,true)
 }else{
  if(['scoop','loose','cup','iceUndo','icing'].includes(task))r.blend=0
  return false
 }
 return true
}
function shakeGlass(x,y,s,colors,level,t){
 c.save();c.translate(x,y);c.scale(s,s)
 const count=colors.length
 const rgb=[0,1,2].map(k=>Math.round(colors.reduce((sum,i)=>sum+shakeColors[i][k],0)/count))
 const milk='rgb('+rgb.join(',')+')'
 c.lineCap='round';c.lineWidth=23;c.strokeStyle='#ef6a83'
 c.beginPath();c.moveTo(-26,-65);c.lineTo(-98,-280);c.lineTo(-173,-305);c.stroke()
 c.lineCap="butt";c.setLineDash([12,14]);c.strokeStyle='#fff5da';c.stroke();c.setLineDash([])
 c.beginPath();c.moveTo(-140,-169);c.lineTo(140,-169);c.lineTo(99,165);c.lineTo(-99,165);c.closePath()
 c.fillStyle='#c6eeff77';c.fill();c.lineWidth=12;c.strokeStyle='#fffcf4';c.stroke();c.clip()
 const top=142-285*level
 rr(-137,top,274,362,18,milk)
 for(let i=0;i<15;i++){
  const u=(t*.18+i*.39)%1
  oval(-86+i*51%170,143-(143-top)*u,4+i%5,4+i%5,'#fffbef88')
 }
 for(let j=-6;j<=6;j++)oval(23*j,top+4*Math.sin(t+j),23,14,'#fff1d7')
 rr(-89,-131,19,219,10,'#ffffff77')
 label('♥',0,32,113,'#fff5d8')
 c.restore()
}
function shakeTools(r,dt){
 const t=r.age*.004
 r.sip=Math.max(0,(r.sip||0)-dt)
 chip(128,383,70,r.blend?'#ffd978':'#fff4df')
 shakeGlass(128,400,.27,[0],.87,t)
 if(edition>=77){
  chip(124,230,69);kittyProp(3,124,230,109)
  for(const m of r.spots){
   const color='rgb('+shakeColors[m.i].join(',')+')'
   oval(m.x,m.y,18,15,color);oval(m.x+15,m.y-14,8,8,color)
   oval(m.x-5,m.y-6,6,3,'#fffff4bb')
  }
  if(drag?.task==='napkin'&&drag.moved)kittyProp(3,drag.x,drag.y,167)
 }
 if(edition>=78){
  chip(1226,73,58);label('♥',1226,75,74,'#f25978')
  chip(765,68,54);rr(727,40,76,56,12,'#52b5a1')
  rr(734,45,27,43,5,'#ffefba');rr(769,45,27,43,5,'#ffefba')
  if(street().gelatos?.length){oval(802,104,21,21,'#ea657b');label(street().gelatos.length,802,104,27,'white')}
 }
 if(r.blend){
  const old=r.blend
  r.blend=Math.min(1600,r.blend+dt)
  if(old<1350&&r.blend>=1350)talk(453,true)
  const f=Math.min(1,r.blend/1350)
  if(!r.sip)shakeGlass(1000+(1-f)*16*Math.sin(t*12),578,1.09,r.mix,.22+.18*r.stack.length,t)
  if(f<1){
   r.stack.forEach((s,j)=>iceArt(s.i,1000+81*Math.sin(j*4+t*6)*(1-f),390+155*f+42*Math.cos(t*6+j),140*(1-f)))
  }
 }
 if(r.sip){
  const f=1-r.sip/850
  const a=Math.sin(f*Math.PI)
  shakeGlass(1000-438*a,578-13*a,1.09-.51*a,r.mix,.22+.18*(r.stack.length+1-f),t)
 }
 if(r.recipes){
  rr(0,0,1536,1024,0,'#43254199');rr(157,133,1222,771,48,'#f9cba4','#fff4e3',12)
  for(let i=0;i<6;i++){
   const x=378+390*(i%3),y=341+355*Math.floor(i/3)
   rr(x-182,y-165,364,328,35,'#fff9e7')
   const dish=street().gelatos?.[i]
   if(!dish){label('♡',x,y,117,'#f5c5ac');continue}
   c.save();c.translate(x,y+12);c.scale(.40,.40)
   iceArt(dish.cup,0,207,264)
   dish.stack.forEach((s,j)=>iceBall(s,0,iceY(j)-444,227))
   c.restore()
  }
  label('×',1450,149,77,'white')
 }
}
