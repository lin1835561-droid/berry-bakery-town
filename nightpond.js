function nightPath(a,x,y){
 const last=a.path.at(-1)
 const point=[limit(x,246,1290),limit(y,445,615)]
 if(!last||dist(point[0]-last[0],point[1]-last[1])>26){
  if(a.path.length<180)a.path.push(point)
 }
 a.light=[x,y]
}
function twilight(a){
 const t=a.time*.001
 rr(0,0,1536,792,0,'#110d55a8')
 for(let i=0;i<36;i++){
  const x=(i*433+48)%1510,y=15+i*79%171
  c.save();c.globalAlpha=.65+.32*Math.sin(3*t+i);label('✦',x,y,13+i%5*4,'#fff7b6');c.restore()
 }
 oval(1240,91,62,62,'#fff2aa');oval(1257,75,44,44,'#ffef99')
 for(let i=0;i<13;i++)oval(1240+Math.sin(t*2+i)*13,221+i*27,55-i*3,4,'#ffeeb433')
}
function firefly(x,y,w){
 const glow=c.createRadialGradient(x,y,0,x,y,w)
 glow.addColorStop(0,'#fff79ddd');glow.addColorStop(1,'#ffea4300')
 oval(x,y,w,w,glow);oval(x,y,w*.17,w*.17,'#fff8aa')
}
function fireflies(a){
 const t=a.time*.001
 for(let i=0;i<19;i++){
  const u=a.light?.[0]??(156+(i*313)%1230)
  const v=a.light?.[1]??(240+(i*67)%454)
  const x=u+Math.cos(t*1.7+i*2.5)*(44+5*i)
  const y=v+Math.sin(t*2+i*2.5)*(42+3*i)
  firefly(x,y,28+10*Math.sin(4*t+i))
 }
 for(const [i,[x,y]] of a.path.entries()){
  firefly(x,y,29)
  if(i%3===0)label('✦',x,y,31,'#fffadb')
 }
}
function lightSwitch(a){
 chip(1084,90,62,a.night?'#fff3cb':'#26376b')
 if(a.night){
  for(let i=0;i<10;i++)oval(1084+39*Math.sin(i*pi/5),90+39*Math.cos(i*pi/5),5,5,'#f29e2d')
  oval(1084,90,29,29,'#ffb916')
 }else{
  oval(1081,90,37,37,'#ffed92');oval(1097,77,32,32,'#26376b')
  label('✦',1112,82,28,'#fffbe0')
 }
}
function spaceDucks(a,dt){
 const flock=a.ducks.filter(d=>!d.seat&&drag?.duck!==d)
 for(let i=0;i<flock.length;i++)for(let j=0;j<i;j++){
  const u=flock[i],v=flock[j],dx=u.x-v.x||1,dy=u.y-v.y||1
  const l=dist(dx,dy)
  if(l>=109)continue
  const f=(109-l)*Math.min(.48,dt*.012)/l
  u.x=limit(u.x+f*dx,81,1455);v.x=limit(v.x-f*dx,81,1455)
  u.y=limit(u.y+f*dy,266,722);v.y=limit(v.y-f*dy,266,722)
 }
}
