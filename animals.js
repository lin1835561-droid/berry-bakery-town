const poseArt=['@calfposes','@henposes','@chickposes'].map(src=>{const im=new Image();im.src=src;return im})
// Optical centres and feet within the 418px cells. Keep feet planted on pose changes.
const posePins=[
 [[232,400],[210,400],[206,401],[222,401],[203,399],[200,401],[209,366],[192,377],[204,385]],
 [[221,409],[205,407],[203,406],[218,381],[201,389],[195,388],[219,395],[190,393],[209,385]],
 [[208,394],[196,395],[219,395],[200,372],[202,378],[208,378],[205,381],[208,389],[212,381]]
]
function plush(kind,pose,x,foot,size,dir){
 const [u,v]=posePins[kind][pose]
 c.save();c.translate(x,foot);c.scale(dir*size/418,size/418)
 c.drawImage(poseArt[kind],pose%3*418,Math.floor(pose/3)*418,418,418,-u,-v,418,418)
 c.restore()
}
function wakeBarn(r){
 Object.assign(r.barn,{cx:r.room===1?768:503,face:1,act:'',since:r.age,flock:[],follow:-1})
}
function reactBarn(r,p){
 const a=r.barn
 a.act=({wheat:'eat',mud:'oops',music:'dance',brush:'tickle',nest:'peek',egg:'peek',milk:'tickle'})[p.tool]||
  ({animal:p.moved?'tickle':'hello',hatch:'peek',chick:'parade'})[p.task]||''
 a.since=r.age
 if(a.act==='parade')a.leadX=limit(p.x,118,1418)
}
function approachPet(x,target,speed){
 return x+limit(target-x,-speed,speed)
}
function liveBarn(r,dt){
 const a=r.barn,p=drag,cow=r.room===1,home=cow?768:503
 const held=p?.moved&&(p.task==='animal'||p.task==='chick'||p.task==='tray'&&['wheat','brush','mud'].includes(p.tool))
 if(held)a.since=r.age
 const ms=r.age-a.since,beat=Math.floor(ms/160)%2
 const act=held?(p.tool==='wheat'?'seek':p.tool==='mud'?'oops':p.task==='chick'?'parade':'tickle'):a.act
 const sleep=ms>12500&&ms%20000>12500
 let pose=0,target=held&&p.tool==='brush'?a.cx:home,foot=cow?634:555
 if(act==='seek'){
  target=limit(p.x,cow?510:307,cow?1050:655)
  a.face=p.x<a.cx?-1:1
  pose=dist(p.x-a.cx,p.y-(cow?384:280))<200?2:1
 }else if(act==='eat'&&ms<3040){
  pose=ms<410?2:ms>2280?4:cow?3:(ms%590<390?3:1)
 }else if(act==='oops'&&ms<1900){
  pose=ms<890?5:1;target=ms<850?home-110:home;a.face=1
 }else if(act==='tickle'&&ms<1570)pose=4
 else if(act==='peek'&&ms<1920){pose=a.crack?1:ms<480?5:4;a.face=1;target=605}
 else if(act==='hello'&&ms<2020)pose=ms<670?2:ms<1210?1:4
 else if(act==='dance'&&ms<4000){pose=[4,8,2,7][Math.floor(ms/300)%4];a.face=Math.floor(ms/600)%2?1:-1}
 else if(act==='parade'&&ms<3900){pose=1;a.face=(held?p.x:a.leadX)<a.cx?-1:1}
 else if(sleep)pose=6
 else if(ms>3200){
  const t=ms%20000
  if(t>3700&&t<7700){
   target=home+(cow?163:115)
   pose=t<4620?7+beat:1;a.face=1
  }else if(t>=7700&&t<8640){pose=7+beat;a.face=-1}
  else if(t>10200)pose=cow?4:3
 }
 a.cx=approachPet(a.cx,target,dt*(act==='oops'?.42:.215))
 if(act==='seek'&&Math.abs(a.cx-target)>80)pose=7+beat
 if(a.cx>home+10&&act==='seek'&&target<a.cx-80)a.face=-1
 a.pose=pose
 const x=a.cx
 shadow(x,foot, cow?230:175)
 plush(cow?0:1,pose,x,foot,cow?514:416,a.face)
 if(pose===6)for(let i=0;i<3;i++){
  const progress=(r.age/2350+i/3)%1
  c.save();c.globalAlpha=Math.sin(pi*progress)
  label('z',x+147+progress*80,foot-270-progress*142,35+progress*35,'#fff9db');c.restore()
 }
 if(cow){
  for(const [u,v] of a.mud){
   const xx=x+u*a.face,yy=394+v+(pose===6?68:0)
   oval(xx,yy,30,24,'#804323e8');oval(xx-18,yy+14,16,15,'#995734');oval(xx+31,yy-16,8,8,'#874627')
  }
  if(act==='eat'&&ms<940)farmToy(4,x+55*a.face,388+45*(1-ms/940),158*(1-ms/970))
  return
 }
 farmToy(7,1043+10*Math.sin(a.wiggle*.03),440,318)
 if(a.crack){
  c.beginPath();c.moveTo(1038,312);c.lineTo(1054,337);c.lineTo(1039,353)
  if(a.crack===2){c.lineTo(1060,372);c.lineTo(1044,396)}
  c.strokeStyle='#925534';c.lineWidth=6;c.stroke()
 }
 if(act==='eat'&&ms<2300){
  for(let i=0;i<29-ms/90;i++)oval(177+i*42,631+14*Math.cos(i),9,6,'#ffd355','#ab601c',2)
  if(pose===3)for(let i=0;i<5;i++)oval(x+64+i*15,539+6*Math.cos(i),9,6,'#ffd355')
 }
 const parade=act==='parade'&&ms<3900,lead=held?p.x:a.leadX
 for(let i=0;i<a.chicks;i++){
  const b=a.flock[i]??={x:954,y:548,dir:-1}
  const picked=p?.task==='chick'&&p.chick===i&&p.moved
  const order=(i-(picked||held&&p.task==='chick'?p.chick:a.follow)+a.chicks)%a.chicks
  const time=r.age+i*370
  let end=eggX(i)+75*Math.sin(time*.001),base=586+14*Math.cos(time*.002),frame=0
  if(parade){end=limit(lead,95+(lead>768?132*(a.chicks-1):0),1440-(lead<=768?132*(a.chicks-1):0))+(lead>768?-132:132)*order}
  if(picked){b.x=p.x;b.y=p.y;frame=5}
  else{
   if(act==='eat'&&ms<2400)end=eggX(i)
   if(sleep)end=213+126*i
   if(Math.abs(end-b.x)>7)b.dir=Math.sign(end-b.x)
   b.x=approachPet(b.x,end,dt*.42);b.y=approachPet(b.y,base,dt*.26)
   if(act==='dance'&&ms<4000){frame=[4,2,8,7][Math.floor((ms+120*i)/250)%4];b.dir=Math.floor((ms+i*100)/500)%2?1:-1}
   else if(Math.abs(b.x-end)>8)frame=7+Math.floor(time/143)%2
   else if(sleep)frame=6
   else if(act==='eat'&&ms<2750)frame=ms>2300?4:(ms+170*i)%530<365?3:2
   else frame=[0,1,3,1,4,0][Math.floor(time/910)%6]
  }
  b.pose=frame
  if(!picked)shadow(b.x,b.y+58,58)
  plush(2,frame,b.x,b.y+58,145,b.dir)
  if(parade&&!order)label('♥',b.x,b.y-100,42,'#ef5068')
 }
}
