const sandPics=['@sandtoys','@sandshore'].map(src=>{const img=new Image();img.src=src;return img})
function openSand(r){
 r.onSand=true
 r.sand??={blocks:[],holes:[],past:[],tide:0,crabX:1270,goal:1270,hop:0,age:0}
 if(edition>=104)r.sand.boat??={x:510,y:211,path:[],trail:[],aboard:false}
 if(edition>=107)r.sand.gems??={strand:[],cargo:null,crown:null,next:0}
 fx=[];talk(509,true)
}
function sandTools(){return edition===99?[3,0,1,2,4]:[3,0,1,2,4,5,6,7]}
function sandX(i){return 768+(i-(sandTools().length-1)/2)*177}
function rememberSand(s){
 s.past.push(clone({blocks:s.blocks,holes:s.holes,gems:s.gems}))
 if(s.past.length>12)s.past.shift()
}
function sandDown(s,x,y){
 if(dist(x-1440,y-76)<76)return 'toPicnic'
 if(dist(x-1268,y-76)<74)return 'sandUndo'
 if(s.tide)return 'none'
 if(s.gems){
  const i=s.gems.strand.findIndex((_,i)=>dist(x-pearlPos(s,i).x,y-pearlPos(s,i).y)<39)
  if(i>=0){drag.bead=i;return 'bead'}
 }
 if(y>=805){
  const i=sandTools().findIndex((k,j)=>Math.abs(x-sandX(j))<89)
  if(i<0)return 'none'
  drag.mold=sandTools()[i];return 'sandMold'
 }
 if(s.boat&&dist(x-s.boat.x,y-s.boat.y)<91)return 'sail'
 if(!s.boat?.aboard&&edition>=101&&dist(x-s.crabX,y-334)<86)return 'crab'
 if(edition>=101&&y<240)return 'highTide'
 if(y<243)return 'none'
 drag.piece=s.blocks.findLast(b=>dist(x-b.x,y-b.y)<(b.i<3?116:73))
 return drag.piece?'shiftSand':'digSand'
}
function sandDig(s,p,x,y){
 if(y<300||y>782)return
 if(p.prev&&dist(x-p.prev.x,y-p.prev.y)<34)return
 if(!p.done){rememberSand(s);p.done=true}
 p.prev={x,y}
 const i=s.blocks.findLastIndex(b=>dist(x-b.x,y-b.y)<85)
 if(i>=0){s.blocks.splice(i,1);burst(x,y,'✦',4)}
 s.holes.push({x,y})
 if(s.holes.length>160){
  // Keep the inlet while extending a densely sampled river.
  const j=s.holes.findIndex((m,i,a)=>i>0&&i<a.length-1&&dist(a[i-1].x-a[i+1].x,a[i-1].y-a[i+1].y)<64)
  s.holes.splice(j<0?0:j,1)
 }
 if(s.boat)fillRiver(s)
}
function sandMove(s,p,x,y){
 if(s.boat&&p.task==='highTide'&&p.moved&&y>=300){
  p.task='digSand'
  if(p.y>300)sandDig(s,p,x,303)
 }
 if(!p.moved||p.task!=='digSand'&&p.mold!==4)return
 const n=Math.ceil(dist(x-p.x,y-p.y)/21)
 for(let i=1;i<=n;i++)sandDig(s,p,p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
}
function sandUp(r,p){
 const s=r.sand,{x,y,task,moved}=p
 if(task==='toPicnic'){
  r.onSand=false
  if(edition>=110&&s.gems.strand.length){
   pearlBox().pattern=s.gems.strand.slice();save();talk(541,true)
  }else talk(459,true)
  return
 }
 if(task==='sandUndo'){
  s.tide=0;s.flight=null;s.dance=0
  if(s.past.length){
   Object.assign(s,s.past.pop())
   if(s.boat){fillRiver(s);dockBoat(s)}
  }
  return
 }
 if(task==='bead'){useBead(s,p);return}
 if(task==='sail'){sailRiver(s,p);return}
 if(task==='highTide'){s.flight=null;rememberSand(s);if(s.boat)dockBoat(s);s.tide=2350;talk(518,true);sandSound();return}
 if(task==='crab'){
  if(s.boat&&moved&&dist(x-s.boat.x,y-s.boat.y)<130){
   s.boat.aboard=true;burst(s.boat.x,s.boat.y,'✦',6);talk(525,true);return
  }
  s.goal=moved?limit(x,104,1432):s.crabX>768?287:1249;s.hop=950;talk(519,true);return}
 if(task==='digSand'||p.mold===4){
  if(!p.done)sandDig(s,p,task==='digSand'?x:760,task==='digSand'?y:674)
  const wet=s.boat&&s.holes.at(-1)?.depth
  talk(wet?(wet>6?521:520):513,true);return
 }
 if(s.gems&&p.piece?.i===6&&!moved&&!p.piece.open){
  rememberSand(s);takePearl(s,p.piece,false);return
 }
 if(task!=='shiftSand'&&task!=='sandMold')return
 rememberSand(s)
 if(p.piece){
  s.blocks.splice(s.blocks.indexOf(p.piece),1)
  if(!moved||y>815){talk(514,true);burst(x,y,'✦',6);return}
 }
 const i=p.piece?.i??(p.mold===3?2:p.mold)
 const top=s.blocks.findLast(b=>b.i<3)
 const num=s.blocks.filter(b=>b.i<3).length
 const auto=i===5&&top?[top.x+44,top.y-180]:i>=6?[410+s.blocks.length*143%789,712]:[768+[0,-257,257,-508,508][num%5],561+82*(Math.floor(num/5)%2)]
 const u=limit(moved?x:auto[0],113,1423),v=limit(moved?y:auto[1],i>=5?264:358,i>=5?742:676)
 if(s.blocks.length>=32)s.blocks.shift()
 s.blocks.push({...p.piece,i,x:u,y:v,grow:p.mold===3?500:240})
 if(s.gems&&i===6&&!p.piece)talk(531,true)
 else talk([510,511,512,0,0,515,516,517][i],true)
 burst(u,v,'✦',4)
}
function sandSound(){
 const ctx=soundContext
 if(!ctx||S.muted||S.paused||!musicState.bus)return
 const len=Math.round(ctx.sampleRate*2.35),b=ctx.createBuffer(1,len,ctx.sampleRate)
 const values=b.getChannelData(0)
 let l=0,h=0
 for(let i=0;i<len;i++){
  const noise=Math.random()*2-1
  l+=(noise-l)*.117;h+=(noise-h)*.022
  const f=i/len
  values[i]=(l-h)*.27*Math.sin(Math.PI*f)**1.4*(.8+.2*Math.sin(f*31))
 }
 const src=ctx.createBufferSource()
 src.buffer=b;src.connect(musicState.bus);src.start()
}
function sandWave(s,dt){
 const f=1-s.tide/2350
 const height=Math.sin(Math.PI*f)**2
 const edge=x=>275+height*571+Math.sin(x*.022+f*14)*12
 if(f<.6){
  s.blocks=s.blocks.filter(b=>b.y>edge(b.x))
  s.holes=s.holes.filter(b=>b.y>edge(b.x))
 }
 c.save();c.beginPath();c.moveTo(0,241)
 for(let x=0;x<=1540;x+=10)c.lineTo(x,edge(x))
 c.lineTo(1536,241);c.closePath();c.clip()
 const wash=c.createLinearGradient(0,240,0,Math.max(343,edge(0)))
 wash.addColorStop(0,'#0aa7b600');wash.addColorStop(.25,'#0ba6bab8')
 wash.addColorStop(.65,'#43c6caca');wash.addColorStop(1,'#beefe9d8')
 rr(0,240,1536,645,0,wash)
 for(let row=0;row<9;row++){
  const y=260+row*58+29*Math.sin(5*f+row)
  for(let j=0;j<8;j++){
   const x=(j*217+row*67+f*157)%1790-153
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+71,y-24,x+123,y-9)
   c.lineWidth=3+row%4;c.strokeStyle='#d9ffff50';c.stroke()
  }
 }
 c.restore()
 for(let j=0;j<178;j++){
  const x=j*9,w=11+5*Math.sin(53*j+17*f)
  oval(x,edge(x)+4*Math.sin(j),w+4,w,'#f4fffcbe')
  oval(x+6,edge(x)-21-23*Math.sin(j*2),w*.34,w*.32,'#f4fffc9a')
 }
 s.tide=Math.max(0,s.tide-dt)
}
function sandArt(i,x,y,w,a=0){
 const [u,v,b,h]=[[42,30,334,376],[414,70,421,318],[856,64,375,337],[27,441,377,392],[490,420,270,418],[888,437,328,388],[14,865,397,355],[420,843,400,380],[823,866,417,354]][i]
 const scale=w/Math.max(b,h)
 c.save();c.translate(x,y);c.rotate(a)
 c.drawImage(sandPics[0],u,v,b,h,-scale*b/2,-scale*h/2,scale*b,scale*h)
 c.restore()
}
function sandScene(s,dt){
 const p=drag
 s.age+=dt
 c.drawImage(sandPics[1],0,0,1536,1024)
 for(const m of s.holes){
  oval(m.x,m.y,34,23,'#ffdf95')
  oval(m.x,m.y-5,31,20,'#c4803e')
  oval(m.x,m.y-2,28,15,'#de9c58')
 }
 if(s.boat)drawRiver(s)
 for(const b of s.blocks){
  if(p?.piece===b&&p.moved)continue
  b.grow=Math.max(0,b.grow-dt)
  const w=[292,345,235,185,164,172,119,128][b.i]
  if(b.i<3)shadow(b.x,b.y+104,w*.43)
  if(b.i===6&&b.open){
   const t=Math.min(1,(s.age-b.open)/400)
   sandArt(6,b.x,b.y-24*t,108,.05)
   oval(b.x,b.y+11,48,18,'#bb5a6e')
   oval(b.x,b.y+9,38,14,'#ffb8bc')
   c.save();c.translate(b.x,b.y+20);c.scale(1,.45)
   sandArt(6,0,0,111,Math.PI);c.restore()
  }
  else if(b.grow>240)sandArt(3,b.x,b.y,252,Math.PI)
  else sandArt(b.i,b.x,b.y,b.grow?w*(1+.06*Math.sin(Math.PI*b.grow/240)):w,b.i===5 ? .033*Math.sin(s.age*.004):0)
 }
 if(s.gems){
  for(const m of s.blocks){
   if(p?.piece===m&&p.moved)continue
   if(m.i===6&&!m.open)sparkPearl(m.x+26,m.y-40,s.age)
   if(m.jewel!=null)pearl(m.x,m.y-45,29,m.jewel)
  }
 }
 if(s.tide)sandWave(s,dt)
 if(edition>=101&&!s.boat?.aboard){
  const speed=dt*.49,dx=s.goal-s.crabX
  s.crabX+=limit(dx,-speed,speed)
  s.hop=Math.max(0,s.hop-dt)
  const x=p?.task==='crab'&&p.moved?limit(p.x,100,1436):s.crabX
  const y=p?.task==='crab'&&p.moved?limit(p.y,110,760):337-(s.hop?Math.abs(Math.sin(s.hop*.012))*36:0)
  shadow(x,y+55,66)
  const pose=crabDance(s,x,y)
  sandArt(8,pose.x,pose.y,166,pose.angle+Math.sin(s.age*(Math.abs(dx)>1 ? .018:.003))*.092)
  if(s.gems?.crown!=null)crabCrown(pose.x,pose.y+14,s.gems.crown)
 }
 if(s.boat)paintBoat(s,dt,p)
 rr(24,815,1488,203,58,'#fff0cde8','#fff9ef',8)
 sandTools().forEach((k,i)=>{
  const x=sandX(i)
  shadow(x,979,63);sandArt(k,x,910,153,k===4 ? .29:0)
 })
 if(p?.moved&&(p.piece||p.task==='sandMold')){
  const i=p.piece?.i??p.mold
  sandArt(i,p.x,p.y-22,i<=2?233:155,i===4 ? .56:0)
 }
 if(s.gems){showStrand(s,p);pearlFlight(s)}
 chip(1440,76,59);iceArt(7,1440,94,73);iceArt(0,1440,56,69)
 icon('undo',1268,76,54);icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}

// Recompute connections from the sea so a second stroke can join a dry ditch.
function fillRiver(s){
 const queue=[]
 for(const m of s.holes){
  m.depth=m.y<=368?1:0
  m.parent=-1
  if(m.depth)queue.push(m)
 }
 for(const a of queue){
  const i=s.holes.indexOf(a)
  for(const b of s.holes){
   if(b.depth||dist(a.x-b.x,a.y-b.y)>66)continue
   b.depth=a.depth+1;b.parent=i;queue.push(b)
  }
 }
}
function drawRiver(s){
 if(!s.holes.some(m=>m.depth))return
 c.save();c.lineCap='round'
 const parents=new Set(s.holes.map(m=>m.parent))
 for(const [width,color] of [[78,'#c08849'],[70,'#9be6dd'],[57,'#42bfce']]){
  const bank=c.createLinearGradient(0,215,0,338)
  bank.addColorStop(0,'#42bfce00');bank.addColorStop(1,color)
  c.lineWidth=width;c.strokeStyle=bank;c.beginPath()
  for(const m of s.holes){
   if(!m.depth)continue
   const a=s.holes[m.parent]
   c.moveTo(m.x,m.y);c.lineTo(a?.x??m.x,a?.y??237)
  }
  c.stroke()
  for(const m of s.holes){
   if(!m.depth)continue
   if(m.parent<0){
    c.fillStyle=bank;c.beginPath()
    c.moveTo(m.x-width/2,m.y)
    c.quadraticCurveTo(m.x-width/2,270,m.x-103,226)
    c.lineTo(m.x+103,226)
    c.quadraticCurveTo(m.x+width/2,270,m.x+width/2,m.y)
    c.fill()
   }
   if(m.depth>2&&!parents.has(s.holes.indexOf(m))){
    oval(m.x,m.y,width*.5+48,width*.5+17,color)
   }
  }
 }
 for(const m of s.holes){
  if(!m.depth)continue
  const k=Math.sin(s.age*.004-m.depth)
  oval(m.x+9*k,m.y-8,7+4*k,2,'#eaffffb0')
  oval(m.x-12,m.y+9,3,3,'#f4ffff85')
 }
 c.restore()
}
function dockBoat(s){
 if(s.gems?.cargo!=null){stringPearl(s,s.gems.cargo,true);s.gems.cargo=null}
 Object.assign(s.boat,{path:[],x:510,y:211,trail:[]})
}
function sailRiver(s,p){
 const b=s.boat
 if(p.moved&&!b.aboard&&dist(p.x-s.crabX,p.y-337)<123){
  b.aboard=true;talk(525,true);return
 }
 if(p.moved&&b.aboard&&p.y>300&&!s.holes.some(m=>m.depth&&dist(m.x-p.x,m.y-p.y)<84)){
  b.aboard=false;s.crabX=s.goal=limit(p.x,104,1432);s.hop=900
  burst(s.crabX,330,'✦',5);talk(526,true);return
 }
 if(b.returning&&b.path.length)return
 if(b.y>250&&b.trail?.length){
  b.returning=true
  b.path=[...b.trail].reverse().concat([{x:510,y:211}])
  b.trail=[];talk(s.gems?.cargo!=null?532:524,true);return
 }
 let end,score=-Infinity
 for(const m of s.holes){
  if(!m.depth)continue
  const value=p.moved?-dist(p.x-m.x,p.y-m.y):m.depth
  if(value>score){score=value;end=m}
 }
 if(!end){
  b.path=[{x:p.moved?limit(p.x,130,1400):b.x<768?1160:510,y:211}]
  talk(522,true);return
 }
 const route=[]
 for(let m=end;m;m=s.holes[m.parent])route.unshift({x:m.x,y:m.y})
 route.unshift({x:route[0].x,y:211})
 b.returning=false;b.path=route;b.trail=[];talk(523,true)
}
function paintBoat(s,dt,p){
 const b=s.boat,held=p?.task==='sail'&&p.moved
 if(!held&&b.path.length){
  const m=b.path[0],d=dist(m.x-b.x,m.y-b.y),step=dt*.38
  if(d<=step){
   b.x=m.x;b.y=m.y;b.path.shift()
   if(!b.returning)b.trail.push(m)
   if(!b.path.length){
    const shell=s.gems&&s.gems.cargo==null&&m.y>250&&s.blocks.findLast(a=>a.i===6&&!a.open&&dist(a.x-b.x,a.y-b.y)<164)
    if(shell){rememberSand(s);takePearl(s,shell,true)}
    else if(b.returning&&s.gems?.cargo!=null){
     rememberSand(s);s.flight={x:b.x,y:b.y,k:s.gems.cargo,start:s.age};stringPearl(s,s.gems.cargo);s.gems.cargo=null
    }else if(m.y>250){burst(b.x,b.y,'✦',5);talk(527,true)}
   }
  }else{b.x+=(m.x-b.x)*step/d;b.y+=(m.y-b.y)*step/d}
 }
 const x=held?p.x:b.x,y=held?p.y:Math.min(748,b.y)
 const phase=s.age*.004
 c.save();c.translate(x,y+4*Math.sin(phase))
 oval(0,35,82,12,'#0e819766')
 for(let j=0;j<3;j++)oval(67*Math.sin(phase+j*2),40+j*5,14,2,'#e6ffffbb')
 c.rotate(.065*Math.sin(phase))
 rr(-9,-91,9,122,4,'#99503d')
 c.beginPath();c.moveTo(-14,-84);c.quadraticCurveTo(-66,-44,-66,-10);c.lineTo(-14,-10);c.closePath()
 c.fillStyle='#ff795b';c.fill();c.strokeStyle='#fff6dc';c.lineWidth=5;c.stroke()
 c.beginPath();c.moveTo(6,-76);c.lineTo(60,-11);c.lineTo(6,-11);c.closePath()
 c.fillStyle='#fff9df';c.fill()
 if(b.aboard){
  sandArt(8,24,-20,91,.1*Math.sin(phase*2))
  if(s.gems?.crown!=null)crabCrown(24,-20,s.gems.crown,.58)
 }
 if(s.gems?.cargo!=null)pearl(-36,-20,26,s.gems.cargo)
 c.beginPath();c.moveTo(-77,1);c.lineTo(77,1);c.quadraticCurveTo(56,42,37,38);c.lineTo(-37,38);c.quadraticCurveTo(-62,38,-77,1)
 c.fillStyle='#faad24';c.fill();c.strokeStyle='#cb682d';c.lineWidth=4;c.stroke()
 rr(-80,-5,160,12,6,'#fffcde')
 for(const dx of [-38,0,38]){oval(dx,20,10,10,'#fff4d3');oval(dx,20,6,6,'#267e98')}
 c.restore()
}

function pearlPos(s,i){
 const u=i-(s.gems.strand.length-1)/2
 return {x:768+u*73,y:84-u*u*3}
}
function sparkPearl(x,y,t){
 c.save();c.translate(x,y);c.rotate(.18*Math.sin(t*.005))
 const w=13+6*Math.sin(t*.006)
 c.beginPath();c.moveTo(0,-w*1.4)
 for(let i=0;i<4;i++){c.quadraticCurveTo(1,-1,w*1.4,0);c.rotate(Math.PI/2)}
 c.fillStyle='#fffde0';c.shadowBlur=10;c.shadowColor='#ffab19';c.fill();c.restore()
}
function pearl(x,y,r,k){
 const g=c.createRadialGradient(x-r*.35,y-r*.44,0,x,y,r)
 g.addColorStop(0,'white');g.addColorStop(.37,['#ffdfef','#dcfaff','#fff7bd'][k])
 g.addColorStop(.8,['#ef71a0','#37a9d7','#f99c26'][k]);g.addColorStop(1,'#fff2de')
 oval(x,y+3,r+2,r+2,'#994e4150');oval(x,y,r,r,g)
 oval(x-r*.35,y-r*.45,r*.19,r*.15,'white')
}
function crabCrown(x,y,k,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale)
 c.beginPath();c.moveTo(-28,-54);c.lineTo(-36,-88);c.lineTo(-14,-76)
 c.lineTo(0,-102);c.lineTo(14,-76);c.lineTo(36,-88);c.lineTo(28,-54);c.closePath()
 c.fillStyle='#ffdc45';c.fill();c.lineWidth=4;c.strokeStyle='#df8312';c.stroke()
 pearl(0,-74,15,k);c.restore()
}
function showStrand(s,p){
 const a=s.gems.strand
 if(!a.length)return
 if(a.length>1){
  c.beginPath();c.moveTo(pearlPos(s,0).x,pearlPos(s,0).y)
  a.forEach((_,i)=>c.lineTo(pearlPos(s,i).x,pearlPos(s,i).y))
  c.strokeStyle='#e69631';c.lineWidth=9;c.stroke()
 }
 a.forEach((k,i)=>{
  if(s.flight&&i===a.length-1&&p?.bead!==i)return
  const at=pearlPos(s,i),held=p?.bead===i&&p.moved
  pearl(held?p.x:at.x,held?p.y:at.y,held?44:32,k)
 })
}
function stringPearl(s,k,silent=false){
 const a=s.gems.strand
 if(a.length>=9)a.shift()
 a.push(k)
 if(!silent){burst(768,86,'✦',6);talk(a.length===3?533:528+k,true)}
}
function takePearl(s,m,byBoat){
 const k=s.gems.next++%3
 m.open=s.age||1;burst(m.x,m.y,'✦',9)
 if(byBoat){s.gems.cargo=k;talk(528+k,true)}
 else {s.flight={x:m.x,y:m.y,k,start:s.age};stringPearl(s,k)}
}
function useBead(s,p){
 const g=s.gems,k=g.strand[p.bead]
 if(k==null)return
 const tower=s.blocks.findLast(m=>m.i<3&&dist(m.x-p.x,m.y-p.y)<152)
 const crab=s.boat.aboard?s.boat:{x:s.crabX,y:337}
 const crown=dist(crab.x-p.x,crab.y-p.y)<137
 if(!p.moved||(!tower&&!crown)){talk(528+k,true);return}
 rememberSand(s)
 s.flight=null;g.strand.splice(p.bead,1)
 const old=crown?g.crown:tower.jewel
 if(old!=null)g.strand.push(old)
 if(crown){g.crown=k;s.dance=s.age}
 else tower.jewel=k
 burst(p.x,p.y,'✦',6);talk(crown?534:535,true)
}
function crabDance(s,x,y){
 if(!s.dance||s.age-s.dance>1170)return {x,y,angle:0}
 const t=(s.age-s.dance)/1170,beat=t*Math.PI*4
 return {x:x+41*Math.sin(beat),y:y-39*Math.abs(Math.sin(beat)),angle:.31*Math.sin(beat*1.5)}
}
function pearlFlight(s){
 const f=s.flight
 if(!f)return
 const t=Math.min(1,(s.age-f.start)/650)
 if(t>=1){s.flight=null;return}
 const target=pearlPos(s,s.gems.strand.length-1)
 const u=t*t*(3-2*t)
 const x=f.x+(target.x-f.x)*u,y=f.y+(target.y-f.y)*u-52*Math.sin(t*Math.PI)
 pearl(x,y,32+15*Math.sin(t*Math.PI),f.k)
 sparkPearl(x+27,y-21,s.age)
}
