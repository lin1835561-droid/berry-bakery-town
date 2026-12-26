// Coordinates are canvas pixels. Resolve targets from a single snapshot before moving any fish.
function schoolStep(a,fish,dt,held){
 const tank=a.mode===2,left=tank?248:134,right=1536-left,top=tank?300:276,bottom=tank?652:694
 const t=a.time/1000,sec=dt/1000
 for(const f of fish){
  if(f.vx===undefined){
   f.course=f.x>768?-1:1;f.vx=f.course*65;f.vy=0;f.yaw=f.course;f.pitch=0
   f.phase=f.id;f.cool=0;f.turns=0;f.dir=f.course
  }
  f.joy=Math.max(0,f.joy-dt);f.cool=Math.max(0,f.cool-dt)
  f.goal=null
 }
 for(const m of a.food){
  if(m.life<=0)continue
  const candidates=fish.filter(f=>f!==held&&!f.goal&&(m.kind==='food'||m.kind===f.id%3))
  let eater=candidates.find(f=>m.owner===f.id)
  if(!eater){
   const cost=f=>dist(m.x-f.x,m.y-f.y)+Math.max(0,(f.x-m.x)*f.dir)*.24
   eater=candidates.sort((u,v)=>cost(u)-cost(v))[0]
  }
  if(eater){m.owner=eater.id;eater.goal=m}
 }
 for(const f of fish){
  if(f===held){f.vx=f.vy=0;continue}
  const i=f.id,m=f.goal
  if(f.x<left+83)f.course=1
  if(f.x>right-83)f.course=-1
  const panic=a.scare?.t>0&&dist(a.scare.x-f.x,a.scare.y-f.y)<339
  const pace=105+13*(i%3)+26*Math.sin(1.62*t+i*2.1)+17*Math.sin(.77*t+3*i)
  let vx=f.course*pace,vy=(top+(bottom-top)*(i<3?.22:.78)+65*Math.sin(.81*t+2.3*i)-f.y)*.85
  if(f.joy>910){vx*=.22;vy*=.25}
  if(m){
   const dx=m.x-f.x,dy=m.y-f.y
   vx=limit(dx*2.4,-308,308);vy=limit(dy*2.15,-166,166)
  }
  if(panic){
   if(!f.fleeing){
    f.course=f.x<left+150?1:f.x>right-150?-1:f.x<a.scare.x?-1:1
    f.escape=f.y<a.scare.y?-1:1
   }
   vx=f.course*340;vy=110*f.escape
  }
  f.fleeing=panic
  for(const b of fish){
   if(b===f||b===held)continue
   const dx=f.x-b.x,dy=f.y-b.y
   const gap=dist(dx*.78,dy)
   if(gap>218)continue
   const passing=f.course!==b.course
   const side=Math.abs(dy)>14?Math.sign(dy):i<b.id?-1:1
   const force=limit((204-gap)/117)
   vy+=side*force*(m?26:passing?158:104)
   if(!passing&&dx*f.course<0&&!m&&!panic)vx*=1-.83*force
  }
  if(f.x<left+75&&vx<0||f.x>right-75&&vx>0)vx*=limit(Math.min(f.x-left,right-f.x)/75)
  f.wantX=vx;f.wantY=limit(vy,-185,185)
 }
 for(const f of fish){
  if(f===held)continue
  const m=f.goal,gain=1-Math.exp(-sec*(f.fleeing?7:m?5.5:3.35))
  f.vx+=(f.wantX-f.vx)*gain;f.vy+=(f.wantY-f.vy)*gain
  f.x=limit(f.x+f.vx*sec,left,right);f.y=limit(f.y+f.vy*sec,top,bottom)
  if(f.x===left||f.x===right)f.vx=0
  if(f.y===top||f.y===bottom)f.vy=0
  if(Math.abs(f.vx)>24&&Math.sign(f.vx)!==f.dir&&!f.cool){
   f.dir=Math.sign(f.vx);f.cool=620;f.turns++
  }
  const yawTarget=Math.abs(f.vx)<36&&Math.abs(f.vy)>50?0:f.dir
  f.yaw+=limit(yawTarget-f.yaw,-sec*5.6,sec*5.6)
  f.pitch+=(limit(f.vy/(115+Math.abs(f.vx)),-.46,.46)*f.yaw-f.pitch)*(1-Math.exp(-sec*6))
  f.phase+=sec*(3.2+dist(f.vx,f.vy)*.025)
  if(m&&dist(m.x-f.x,m.y-f.y)<68){
   m.life=0;f.joy=1460;f.goal=null;burst(m.x,m.y,'♥',4);talk(14)
  }
 }
 // A local spacing correction handles slow encounters at the edge of the tank.
 for(let pass=0;pass<2;pass++)for(let i=0;i<fish.length;i++)for(let j=0;j<i;j++){
  const u=fish[i],v=fish[j]
  if(u===held||v===held)continue
  const dx=u.x-v.x,dy=u.y-v.y||1,d=dist(.8*dx,dy)
  if(d>=138)continue
  const step=Math.min(95*sec,(138-d)*.24)/d
  const sx=dx*step,sy=dy*step
  u.x=limit(u.x+sx,left,right);u.y=limit(u.y+sy,top,bottom)
  v.x=limit(v.x-sx,left,right);v.y=limit(v.y-sy,top,bottom)
 }
}
const swimArt=new Image()
swimArt.src='@swimposes'
const swimFrames=[
 [12,35,405,324],[463,14,360,344],[878,14,344,337],
 [30,380,398,416],[481,380,332,416],[896,380,322,416],
 [0,807,446,404],[451,807,375,404],[868,807,373,404]
]
function drawSwimmer(f,x,y){
 const kind=f.id%3,side=Math.abs(f.yaw),pose=side<.23?2:side<.74?1:0
 const [u,v,w,h]=swimFrames[3*kind+pose]
 const scale=[.412,.35,.389][kind]*(f.id<3?1:.93)
 c.save();c.translate(x,y);c.rotate(f.pitch+.026*Math.sin(f.phase))
 c.scale(pose===2?1:Math.sign(f.yaw),1)
 c.drawImage(swimArt,u,v,w,h,-w*scale/2,-h*scale/2,w*scale,h*scale)
 c.restore()
}
function swimSchool(a,fish,dt,p){
 const held=p?.moved&&(p.fish||p.catchFish)
 const steps=Math.max(1,Math.ceil(dt/17))
 for(let j=0;j<steps;j++)schoolStep(a,fish,dt/steps,held)
 for(const f of fish){
  if(f===held)continue
  oval(f.x,f.y+62,62,11,'#13649126')
  drawSwimmer(f,f.x,f.y)
  if(f.joy)label('♥',f.x,f.y-86,50,'#ff4774')
 }
}
