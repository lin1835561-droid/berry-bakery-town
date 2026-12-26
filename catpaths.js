// Represent a path as bounded canvas coordinates. Timing is based on distance,
// so a slow finger or different touch sampling rate won't stall the chase.
function validKitTrail(path){
 return path&&[0,1,2].includes(path.kind)&&Array.isArray(path.points)&&path.points.length>=2&&path.points.length<=160&&
  path.points.every(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(Number.isInteger)&&pt[0]>=100&&pt[0]<=1436&&pt[1]>=224&&pt[1]<=682)&&trailLength(path.points)>100
}
function trailLength(points){
 let sum=0
 for(let i=1;i<points.length;i++)sum+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])
 return sum
}
function traceToy(p,x,y){
 if(!p.points)p.points=[[Math.round(limit(p.x0,100,1436)),Math.round(limit(p.y0,224,682))]]
 const points=p.points,[u,v]=points.at(-1)
 x=Math.round(limit(x,100,1436));y=Math.round(limit(y,224,682))
 if(dist(x-u,y-v)<23)return
 if(points.length===160)p.points=points.filter((_,i)=>i%2===0)
 p.points.push([x,y])
}
function trailPoint(points,f){
 let want=trailLength(points)*limit(f)
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],[u,v]=points[i],len=dist(u-x,v-y)
  if(!len)continue
  if(want<=len)return [x+(u-x)*want/len,y+(v-y)*want/len]
  want-=len
 }
 return points.at(-1)
}
function beginTrail(d,path,line,reverse=false){
 const points=path.points.slice()
 if(reverse)points.reverse()
 d.path=path
 d.run={points,ms:0,duration:limit(trailLength(points)/.62,1650,6500)}
 d.toy={kind:path.kind,x:points[0][0],y:points[0][1],vx:0,vy:0,age:0,trail:true}
 talk(line,true)
}
function threadLine(points,kind,night=false){
 if(!points?.length)return
 c.save();c.lineJoin='round';c.lineCap='round'
 c.beginPath()
 for(const [x,y] of points)c.lineTo(x,y)
 c.strokeStyle=night?'#9ab9ff55':'#fff9e5';c.lineWidth=night?10:17;c.stroke()
 c.strokeStyle=night?'#ffedaf':['#ed6991','#29a99b','#9474d8'][kind]
 c.lineWidth=night?3:10;c.stroke()
 if(!night){
  c.setLineDash([3,20]);c.lineWidth=4;c.strokeStyle='#fff7cf';c.stroke()
  for(const pt of [points[0],points.at(-1)]){
   oval(...pt,18,18,'#fffbee');oval(...pt,11,11,'#f8b432')
  }
 }
 c.restore()
}
function animateTrail(d,p,dt){
 if(p?.task==='toy'&&p.moved){
  d.run=null
  return threadLine(p.points,p.kind)
 }
 const run=d.run
 if(!run)return
 run.ms+=dt
 const f=limit(run.ms/run.duration)
 threadLine(run.points,d.toy.kind)
 const [x,y]=trailPoint(run.points,f)
 d.toy.x=x;d.toy.y=y;d.toy.age=run.ms
 if(f===1)d.run=null
}
function trailControl(d,x,y){
 if(!d.path&&!street().kitTrail)return
 if(dist(x-1354,y-890)<99)return 'runAgain'
 if(edition>=172){
  if(d.path&&dist(x-182,y-890)<96)return 'keepTrail'
  if(dist(x-1202,y-72)<69)return 'backTrail'
  if(street().kitTrail&&dist(x-1320,y-225)<75)return 'useTrail'
 }
}
function routeToy(d,p){
 const a=d.path||street().kitTrail
 if(p.task==='keepTrail'){
  street().kitTrail=clone(a);save();talk(664,true);burst(182,853,'♥',7);return true
 }
 if(p.task==='useTrail'){beginTrail(d,clone(street().kitTrail),666);return true}
 if(p.task==='backTrail'){beginTrail(d,a,665,true);return true}
 if(p.task==='runAgain'){beginTrail(d,a,edition>=172?666:662);return true}
 if(p.task!=='toy')return false
 if(p.moved&&p.points?.length>1&&trailLength(p.points)>100){
  beginTrail(d,{kind:p.kind,points:p.points},659+p.kind);return true
 }
 d.run=null
 if(edition>=172&&!p.moved&&p.y0>788&&a){
  beginTrail(d,{kind:p.kind,points:a.points},659+p.kind);return true
 }
 return false
}
function trailButtons(d){
 const path=d.path||street().kitTrail
 if(!path)return
 chip(1354,890,78,'#159d92')
 c.beginPath();c.moveTo(1334,850);c.lineTo(1396,890);c.lineTo(1334,930);c.closePath()
 c.fillStyle='#fffbe7';c.fill()
 if(edition<172)return
 if(d.path)icon('heart',182,890,76,'#ed6485','white')
 icon('undo',1202,72,54,'#ffe7a1')
 if(street().kitTrail){
  chip(1320,225,61,'#fff9e5')
  dayItem(3+street().kitTrail.kind,1320,225,97)
  label('♥',1360,259,42,'#ec517a')
 }
}
function dreamPath(d,dt){
 const path=street().kitTrail||d.path
 if(!path)return
 const points=path.points.map(([x,y])=>[x,155+(y-224)*.32])
 threadLine(points,path.kind,true)
 d.dreamTime=(d.dreamTime||0)+dt
 const n=limit(Math.round(trailLength(points)/90),4,18)
 for(let i=0;i<=n;i++){
  const [x,y]=trailPoint(points,i/n)
  label('✦',x,y,32+8*Math.sin(d.dreamTime*.004+i),'#ffefae')
 }
 const f=d.dreamTime/6500%1,[x,y]=trailPoint(points,f)
 const glow=c.createRadialGradient(x,y,0,x,y,72)
 glow.addColorStop(0,'#ffed99');glow.addColorStop(1,'#ffe58b00')
 oval(x,y,72,72,glow);dayItem(3+path.kind,x,y,76,.19*Math.sin(f*pi*4))
 if(d.dreamTime>=4600&&d.dreamTime-dt<4600&&!d.peek&&now()-lastTalk>2100)talk(669,true)
}
