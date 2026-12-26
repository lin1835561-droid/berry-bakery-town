// Each gesture stays a single, editable line, including mirrored copies.
const studioButtons=[
 [186,699],[187,701],[188,703],[189,705],[190,707],
 [190,708],[191,709],[192,712],[193,714],[193,715],[194,716]
].map(([v,say],i)=>({v,say,x:i===10?555:i<5?62:1474,y:i===10?65:206+i%5*140}))
function studioDown(r,x,y){
 if(r.exhibit){
  drag.slot=street().artworks.findIndex((_,i)=>Math.abs(x-334-i%3*434)<202&&Math.abs(y-368-Math.floor(i/3)*303)<136)
  return 'chooseArt'
 }
 const i=studioButtons.findIndex(b=>edition>=b.v&&dist(b.x-x,b.y-y)<64)
 if(i>=0){drag.toolId=i+1;return 'studio'}
 if(r.wings&&edition>=195&&x>137&&x<1399&&y>143&&y<820){
  r.target=[x,y];drag.startY=y;return 'flutter'
 }
 r.wings=null;r.replay=null
}
function studioUp(r,p){
 const k=p.toolId
 if(p.task==='flutter'){
  r.target=[p.x,p.y]
  talk(Math.abs(p.y-p.startY)<96?718:p.y<p.startY?719:720,true)
  return true
 }
 if(p.task==='chooseArt'){
  r.exhibit=false
  if(p.slot>=0){
   r.beforeClear=r.lines;r.lines=clone(street().artworks[p.slot])
   street().drawing=clone(r.lines);save();talk(699,true)
  }
  return true
 }
 if(p.task==='ink'&&r.mode&&r.mode<=4&&r.lines.at(-1)?.mode&&now()-lastTalk>1200)talk(698+2*r.mode,true)
 if(p.task!=='studio')return false
 r.replay=null
 const flying=r.wings
 r.wings=null
 let speech=studioButtons[k-1].say
 if(k<=6){
  r.mode=r.mode===k?0:k
  if(r.ink>=7)r.ink=0
  if(!r.mode)speech=699
 }else if(k===7){
  r.guide=((r.guide||0)+1)%4
  speech=[699,709,710,711][r.guide]
 }else if(k===10&&street().artworks?.length)r.exhibit=true
 else if(!r.lines.some(l=>l.dots.length)){
  talk(699,true);burst(359,919,'✦',5);return true
 }else if(k===8)r.replay={start:r.age}
 else if(k===9){
  const list=street().artworks??=[],art=clone(street().drawing)
  const j=list.findIndex(a=>JSON.stringify(a)===JSON.stringify(art))
  if(j>=0)list.splice(j,1)
  list.unshift(art);list.length=Math.min(6,list.length);save()
  burst(1474,766,'♥',7)
 }else if(k===10){burst(1474,626,'✦',4);return true}
 else if(k===11){
  if(flying)return true
  r.guide=0;r.target=null
  r.wings={start:r.age,at:r.age,x:768,y:481,trail:[]}
 }
 talk(speech,true);return true
}
function studioFrame(r){
 if(!r.replay)return r
 const total=r.lines.reduce((n,l)=>n+l.dots.length,0)
 let left=Math.floor(total*(r.age-r.replay.start)/limit(total*27,2600,9000))
 if(left>=total){r.replay=null;talk(713,true);return r}
 const lines=[]
 for(const l of r.lines){
  if(left<=0)break
  lines.push(left>=l.dots.length?l:{...l,dots:l.dots.slice(0,left)})
  left-=l.dots.length
 }
 return {lines}
}
function artPetal(k,x,y,size,color){
 c.save();c.translate(x,y);c.scale(size,size)
 if(k===4){
  for(let i=0;i<6;i++){c.rotate(pi/3);oval(0,-21,14,19,color)}
  oval(0,0,15,15,'#fff7dc');oval(0,0,10,10,'#ffb62f')
 }else{
  const shape=new Path2D(k===5?'M0 33 C-76 -16 -18 -52 0 -21 C18 -52 76 -16 0 33':'M0 -39 L12 -13 40 -10 20 10 25 37 0 24 -25 37 -20 10 -40 -10 -12 -13Z')
  c.lineJoin='round';c.lineWidth=9;c.strokeStyle=color;c.stroke(shape);c.fillStyle=color;c.fill(shape)
  oval(-10,-10,6,4,'#ffffff99')
 }
 c.restore()
}
// Cache completed ribbons by the source gesture, including vertical runs.
const artRibbons=new WeakMap()
function rainbowPaths(dots){
 const cached=artRibbons.get(dots)
 if(cached?.n===dots.length)return cached.paths
 const paths=paintBox.slice(0,6).map(()=>new Path2D())
 let nx=0,ny=1
 dots.forEach(([x,y],i)=>{
  const a=dots[Math.max(0,i-1)],b=dots[Math.min(i+1,dots.length-1)]
  const dx=b[0]-a[0],dy=b[1]-a[1],d=dist(dx,dy)
  if(d>0){
   const sign=i&&ny*dx-nx*dy<0?-1:1
   nx=-sign*dy/d;ny=sign*dx/d
  }
  paths.forEach((path,j)=>{
   const offset=10*(j-2.5)
   path[i?'lineTo':'moveTo'](x+nx*offset,y+ny*offset)
  })
 })
 artRibbons.set(dots,{n:dots.length,paths})
 return paths
}
function studioStroke(ink,dots,m){
 c.save();c.lineCap=c.lineJoin='round'
 const color=paintBox[ink]
 if(m===3&&dots.length>1){
  c.lineWidth=12
  rainbowPaths(dots).forEach((path,j)=>{c.strokeStyle=paintBox[j];c.stroke(path)})
 }else if(m>=4){
  let last
  for(const pt of dots){
   if(last&&dist(pt[0]-last[0],pt[1]-last[1])<75)continue
   artPetal(m,...pt,1,color);last=pt
  }
 }else{
  const copies=[0,2,6,6][m]
  for(let j=0;j<copies;j++){
   c.save()
   if(m===1&&j)c.scale(-1,1)
   if(m===2)c.rotate(j*pi/3)
   if(m===3)c.translate(0,(j-2.5)*10)
   c.strokeStyle=m===3?paintBox[j]:color;c.lineWidth=m===3?12:m===2?19:30
   c.beginPath();c.moveTo(...dots[0])
   for(const pt of dots)c.lineTo(...pt)
   if(dots.length===1)oval(...dots[0],c.lineWidth/2,c.lineWidth/2,c.strokeStyle)
   else c.stroke()
   c.restore()
  }
 }
 c.restore()
}
function studioTools(r){
 if(r.wings)studioFlight(r)
 if(!r.wings&&!r.replay&&(r.guide||r.mode===1||r.mode===2)){
  c.save();c.translate(768,481);c.setLineDash([3,21]);c.lineCap='round';c.lineWidth=7;c.strokeStyle='#64475f69'
  if(r.guide)c.stroke(new Path2D(['','M0 228 C-610 -191 -150 -355 0 -130 C150 -355 610 -191 0 228','M-390 -158 L-390 158 -198 0 Q110 -354 399 0 Q110 354 -198 0Z M235 -45 a23 23 0 1 0 1 0','M-330 -22 L0 -257 330 -22 -330 -22 M-247 -22 V237 H247 V-22 M-62 237 V60 H62 V237'][r.guide]))
  else if(r.mode===1)c.stroke(new Path2D('M0 -320 V320'))
  else{c.beginPath();c.arc(0,0,270,0,2*pi);c.stroke()}
  c.restore()
 }
 studioButtons.forEach(({x,y,v},i)=>{
  if(edition<v)return
  const k=i+1,on=k<=6?r.mode===k&&r.ink<7:k===7?r.guide:k===8?r.replay:k===11?r.wings:false
  c.save();c.translate(x,y);chip(0,0,51,on?'#90f3cb':'#fff6dd')
  if(k===1){oval(-17,0,11,24,'#ff7278');oval(17,0,11,24,'#ff7278');rr(-2,-32,4,64,2,'#773f47')}
  if(k===2)for(let j=0;j<6;j++){c.rotate(pi/3);rr(-4,0,8,36,4,paintBox[j]);oval(0,27,8,8,paintBox[j])}
  if(k===3)for(let j=0;j<6;j++){c.beginPath();c.arc(0,14,37-j*5,pi,2*pi);c.lineWidth=6;c.strokeStyle=paintBox[j];c.stroke()}
  if(k>=4&&k<=6)artPetal(k,0,0,.81,paintBox[[0,0,0,0,5,0,2][k]])
  if(k===7){c.setLineDash([3,10]);c.lineCap='round';c.strokeStyle='#287d92';c.lineWidth=7;c.stroke(new Path2D('M-34 25 Q0 -69 34 25'))}
  if(k===8)label(on?'Ⅱ':'▶',0,2,50,'#168f80')
  if(k===9){rr(-32,-32,64,64,14,'#d95686');artPetal(5,0,0,.56,'#fff7ec')}
  if(k===10){rr(-32,-25,64,50,9,'#9de4ed','#447377',5);oval(15,-10,8,8,'#ffbb33');c.fillStyle='#328771';c.fill(new Path2D('M-30 22 L-9 -9 8 12 16 4 32 22Z'))}
  if(k===11)studioBug(null,.116,1)
  c.restore()
 })
}
function studioShow(r){
 rr(0,0,1536,1024,0,'#493042b8')
 rr(84,174,1368,677,52,'#ffdfaa','#fff3dc',9)
 for(let i=0;i<6;i++){
  const x=334+i%3*434,y=368+Math.floor(i/3)*303,lines=street().artworks[i]
  rr(x-200,y-125,400,250,30,'#e8ae73')
  if(lines)drawPaper({lines},x,y,.295)
 }
 chip(1370,65,51);label('×',1370,65,65)
}
function studioBug(texture,scale,flap){
 c.save();c.scale(scale,scale)
 for(const side of [-1,1]){
  c.save();c.scale(side*flap,1)
  for(let lower=0;lower<2;lower++){
   const path=new Path2D(lower?'M8 22 C240 -42 286 153 180 203 S32 130 8 22':'M9 26 C30 -113 273 -291 290 -150 C313 16 177 93 9 26')
   c.fillStyle=lower?'#ff967b':'#21b8bc';c.fill(path)
   c.lineWidth=18;c.strokeStyle='#703f66';c.stroke(path)
   if(texture){
    c.save();c.clip(path);c.globalAlpha=.88
    c.drawImage(texture,0,lower?-15:-218,308,252)
    c.restore()
   }
   c.lineWidth=6;c.strokeStyle=lower?'#ff957a':'#52d3cf';c.stroke(path)
  }
  for(let j=0;j<4;j++)oval(259-j*j*5,-144+j*40,9,9,'#fff3b3')
  c.restore()
 }
 c.lineWidth=9;c.strokeStyle='#673452'
 c.stroke(new Path2D('M0 -68 Q-4 -121 -56 -138 M0 -68 Q4 -121 56 -138'))
 for(const x of [-57,57])oval(x,-138,12,12,'#ffb236')
 oval(0,30,32,103,'#673452')
 oval(0,-52,54,50,'#673452')
 for(const x of [-20,20])oval(x,-59,7,10,'ivory')
 c.lineWidth=5;c.strokeStyle='#ffce92';c.stroke(new Path2D('M-12 -39 Q0 -26 12 -39'))
 c.restore()
}
function studioFlight(r){
 const w=r.wings,t=(r.age-w.start)/1000,dt=Math.min(60,r.age-w.at)
 w.at=r.age
 if(!w.texture){
  w.texture=document.createElement('canvas');w.texture.width=630;w.texture.height=340
  const s=canvas.width/1536,h=canvas.height/1024
  w.texture.getContext('2d').drawImage(canvas,138*s,141*h,1260*s,680*h,0,0,630,340)
 }
 if(!w.spoke&&t>1.9){w.spoke=true;if(now()-lastTalk>1400)talk(717,true)}
 const [x,y]=r.target||[768+315*Math.sin(t*1.28),481+115*Math.sin(t*2.56)]
 const f=1-Math.exp(-dt/140)
 w.x+=(limit(x,319,1217)-w.x)*f;w.y+=(limit(y,285,684)-w.y)*f
 if(!w.trail.length||dist(w.x-w.trail.at(-1)[0],w.y-w.trail.at(-1)[1])>28)w.trail.push([w.x,w.y,t])
 w.trail=w.trail.filter(a=>t-a[2]<.95)
 rr(137,141,1262,680,32,'#ccf6f3ed')
 for(const [u,v,a] of w.trail)artPetal(6,u,v+35*(t-a),.35*(1-t+a),paintBox[Math.floor(a*10)%6])
 c.save();c.translate(w.x,w.y+10*Math.sin(t*5));c.rotate(.14*Math.cos(t*1.28))
 oval(0,128,138,20,'#24506621')
 studioBug(w.texture,.25+.43*Math.min(1,t*2),.76+.24*Math.cos(t*9))
 c.restore()
}
