function careTool(tool,x,y,angle=0,dirty=false){
 c.save();c.translate(x,y);c.rotate(angle)
 if(tool==='sip')cell(molds,7,0,0,165)
 else{
  rr(-79,-63,158,132,19,'#e3bb8a')
  rr(-79,-68,158,129,19,'#fffaf0','#f6d9ae',4)
  rr(-67,-56,134,105,12,'#fffff6','#62c6ba',4)
  label('♥',0,0,60,'#ee7368')
  if(dirty)for(let i=0;i<7;i++)oval(39+18*Math.cos(i),25+13*Math.sin(i*4),9,6,'#874126bf')
 }
 c.restore()
}
function careMove(r,p,x,y){
 if(!r.last||p.task!=='wipe'||!p.moved)return
 // Sample the full stroke even on a slow device.
 const n=Math.max(1,Math.ceil(dist(x-p.x,y-p.y)/38))
 for(let i=1;i<=n;i++){
  const a=p.x+(x-p.x)*i/n,b=p.y+(y-p.y)*i/n
  r.bits=r.bits.filter(([u,v])=>dist(u-a,v-b)>97)
 }
 if(!r.bits.length&&!r.tidy){
  r.tidy=true;burst(768,725,'✦',8);r.reply=136
 }
}
function careUp(r,p){
 const cup=p.task==='sip'
 const match=g=>g&&g.t>=1550&&(cup?g.k===2:g.k===10||g.k===9)
 let j=p.moved?(r.trio?seatAt(p.x):Number(p.x>=768)):r.guests.findIndex(match)
 if(j<0)j=r.next
 if(p.moved&&dist(p.x-(r.trio?seatX[j]:j?1060:492),p.y-298)>255)return
 const g=r.guests[j]
 if(r.care[j]||g&&g.t<1550)return
 const helped=match(g)
 if(helped)r.guests[j]=null
 r.care[j]={tool:p.task,t:0,before:helped?g.k:0,helped,x:p.moved?p.x:p.x0,y:p.moved?p.y:p.y0}
 r.next=r.trio?nextSeat(j):1-j
}
function careFace(r,j,dt){
 const a=r.care[j],x=r.trio?seatX[j]:j?1060:492
 if(!a)return
 a.t+=dt
 const u=limit(a.t/300),v=limit((a.t-300)/960),back=limit((a.t-1260)/340)
 const cup=a.tool==='sip',w=Math.sin(pi*v)
 if(back<1){
  const mix=(from,to,home)=>(from*(1-u)+to*u)*(1-back)+home*back
  careTool(a.tool,mix(a.x,x+(r.trio?0:j?-24:52)+(cup?18:64*Math.sin(4*pi*v)),cup?148:1388),
    mix(a.y,r.trio?(cup?321:255):cup?411-14*w:339,544)-48*Math.sin(pi*back),cup?-.57*w:.24*Math.cos(4*pi*v),a.helped&&v>.45)
 }else{
  burst(x,297,a.helped?'♥':'✦',9)
  r.reply=cup?(a.helped?50:150):(a.helped?19:73)
  r.care[j]=null
 }
}
function careTray(r){
 for(const [tool,x] of [['sip',148],['wipe',1388]]){
  const held=drag?.task===tool
  const needed=r.guests.some(g=>g?.t>=1550&&(tool==='sip'?g.k===2:g.k===10||g.k===9))
  const y=544+(needed?8*Math.sin(r.age*.006):0)
  shadow(x,627,85);chip(x,y,89,needed?'#ffec94':'#fff9df')
  if(r.care.some(a=>a?.tool===tool))continue
  if(!held)careTool(tool,x,y,tool==='wipe'?-.17:0)
  else careTool(tool,drag.x,drag.y-22,-.15,tool==='wipe'&&r.last&&r.bits.length<23)
 }
 const busy=r.guests.some(g=>g&&!g.spoken)
 if(busy||S.muted||!(audio.paused||audio.ended||now()-lastTalk>2600))return
 if(r.reply){talk(r.reply,true);r.reply=0;return}
 const g=r.guests.find(g=>g&&!g.asked&&g.t>g.spoken+2000&&[2,9,10].includes(g.k))
 if(g&&!S.quiet&&!drag){g.asked=true;talk(g.k===2?49:71,true)}
}

function carePortrait(r,j,dt){
 const a=r.care[j],x=j?1060:492
 if(!a?.before||a.t>520)return tastingCake(r,j,dt)
 if(a.before!==2)quadrant(crumbsPic,j+(a.before===10?2:0),x,274,465)
 else if(j)quadrant(bunnyArt,2,x,279,478)
 else cell(tastePic,4,x,275,463)
}
