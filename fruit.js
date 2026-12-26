const fruitArt=new Image()
fruitArt.src='@fruit'
const fruitMasks=[
 'M 67 121 Q 80 74 153 79 L 179 38 L 210 65 Q 307 -21 291 65 L 266 90 Q 340 74 368 145 L 331 153 Q 440 204 239 388 Q 150 466 70 243 Q 43 184 67 121',
 'M 91 108 L 122 82 L 113 52 L 191 69 Q 219 4 241 50 L 220 86 L 320 59 L 301 103 C 438 129 334 316 243 391 Q 206 420 164 383 Q -29 188 91 108',
 'M 59 274 Q 198 219 347 102 Q 402 364 236 370 Q 137 370 59 274',
 'M 55 276 C 5 48 238 26 339 97 Q 401 104 371 168 C 388 349 198 436 86 335 Q 12 346 55 276',
 '', 'M 28 223 Q 219 161 364 81 C 477 359 119 477 28 223',
 '', '', 'M 54 268 Q 190 183 339 91 Q 399 268 283 332 Q 141 394 54 268'
].map(s=>s?new Path2D(s):null)
function fruitPic(k,cut,x,y,w,a=0){
 const i=(k-1)*3+cut
 c.save();c.translate(x,y);c.rotate(a);c.scale(w/418,w/418);c.translate(-209,-209)
 if(fruitMasks[i])c.clip(fruitMasks[i])
 else {c.beginPath();c.ellipse(209,213,i===4?178:162,i===4?169:157,0,0,pi*2);c.clip()}
 cell(fruitArt,i,209,209,418)
 c.restore()
}
function boardButton(){
 chip(482,539,61,'#fff3d3')
 rr(435,509,94,66,14,'#e3a161','#aa693e',3)
 fruitPic(1,1,470,539,62,-.3);fruitPic(2,2,502,545,58)
}
function cutFruit(k=1){
 tasting={cutting:true,k,parts:[{x:769,y:687,cut:0}],age:0,trail:[]}
 talk(105,true)
}
function cuttingDown(r,x,y){
 if(x<342&&y>370){drag.choice=limit(Math.round((y-490)/202)+1,1,3);return 'chooseFruit'}
 if(dist(x-1328,y-809)<115)return 'cakeFruit'
 if(dist(x-1328,y-587)<90)return 'platter'
 if(dist(x-1328,y-382)<85)return 'redoFruit'
 if(x>325&&x<1190&&y>379)return 'slice'
 return 'wait'
}
function cutMove(r,p,x,y){
 r.trail.push({x,y,t:r.age});if(r.trail.length>28)r.trail.shift()
 const a=x-p.x,b=y-p.y
 for(const f of r.parts){
  const u=limit(((f.x-p.x)*a+(f.y-p.y)*b)/Math.max(1,a*a+b*b))
  if(dist(f.x-p.x-u*a,f.y-p.y-u*b)<(f.cut?131:190))f.hit=true
 }
}
function cuttingUp(r,p){
 if(p.task==='chooseFruit'||p.task==='redoFruit'){
  cutFruit(p.choice||r.k);talk(phrase[tasting.k],true);return
 }
 if(p.task==='platter')return openDish(true)
 if(p.task==='cakeFruit'){
  if(S.marks.length+r.parts.length>2400){talk(26);return}
  remember()
  r.parts.forEach((m,i)=>{
   const a=i*2*pi/r.parts.length+.35
   const d=r.parts.length===1?0:1
   S.marks.push({...dot(r.k,768+d*Math.cos(a)*119,674+d*Math.sin(a)*55,115-m.cut*12),cut:m.cut})
  })
  tasting=null;talk(108,true);save();return
 }
 if(p.task!=='slice')return
 const n=r.parts.length
 r.parts=r.parts.flatMap(m=>{
  if(!m.hit||m.cut===2)return [m]
  burst(m.x,m.y,'✦',5)
  return [-1,1].map(sign=>m.cut?
   {x:m.x,y:689+sign*117,cut:2}:{x:768+sign*191,y:689,cut:1})
 })
 for(const m of r.parts)delete m.hit
 if(n!==r.parts.length){talk(r.parts.length===2?106:r.parts.length===4?107:109,true);r.age=0;r.trail=[]}
}
function cutScene(r,dt){
 r.age+=dt;c.drawImage(shop,0,0,1536,1024)
 tray(350,439,831,506)
 rr(376,467,779,449,44,'#edb879','#d29453',6)
 for(let j=1;j<6;j++)rr(396,467+j*74,740,3,1,'#9f58251c')
 for(let i=1;i<=3;i++){
  const y=490+(i-1)*202
  chip(181,y,93,r.k===i?'#7ed8bb':'#fff6df');fruitPic(i,0,181,y,170)
 }
 for(const m of r.parts){
  const w=[421,317,220][m.cut]
  const x=m.x+(m.x-768)*.07*Math.sin(pi*limit(r.age/340))
  shadow(x,m.y+w*.35,w*.39)
  fruitPic(r.k,m.cut,x,m.y,w,(x-768)*.001)
 }
 if(r.age>2400&&r.parts.length===1&&!drag){
  const v=(r.age-2400)%2300/1450
  if(v<1)oval(768,520+v*320,19,19,'#fffef9e8')
 }
 r.trail=r.trail.filter(m=>r.age-m.t<250)
 for(const m of r.trail)oval(m.x,m.y,10,10,'#fff7c4')
 icon('undo',1328,382,62);dishIcon(1328,587);chip(1328,809,102)
 cake(1328,813,169,S.marks)
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
}
