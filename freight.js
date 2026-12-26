function freightSwitch(a){
 a.freight??={loads:[[],[],[]],kind:0,hello:0,served:0,flight:null,road:0}
 a.goods=!a.goods
 a.speed=0
 talk(a.goods?488:469,true)
}
function freightDown(a,x,y){
 if(dist(x-1428,y-951)<97)return 'cargoToggle'
 if(!a.goods)return
 if(dist(x-1157,y-351)<229)return edition>=86?'visitor':'none'
 if(edition>=87&&dist(x-1420,y-169)<98)return 'nextPet'
 if(y>525){
  if(x>1004)return 'engine'
  drag.car=limit(Math.round((x-232)/308),0,2)
  return 'unload'
 }
 if(y>=149&&x>64&&x<914){
  drag.fruit=limit(Math.round((x-239)/260),0,2)+1
  return 'load'
 }
 return 'none'
}
function freightPet(b){
 b.kind=(b.kind+1)%3;b.hello=1450;b.served=0;b.flight=null
 talk(493+b.kind,true)
}
function freightSend(a,j){
 const b=a.freight,k=b.loads[j].pop()
 if(!k){talk(492,true);burst(232+j*308,662,'✦',4);return}
 b.flight={k,x:232+j*308}
 b.served=2190;b.hello=0
 talk(k===2?441:496,true)
}
function freightUp(a,p){
 if(p.task==='cargoToggle'){freightSwitch(a);return true}
 if(!a.goods)return false
 const b=a.freight,{x,y,task,moved}=p
 const j=limit(Math.round((x-232)/308),0,2)
 if(task==='load'){
  const i=moved&&y>=510?j:p.fruit-1
  const list=b.loads[i]
  if(list.length===4){talk(490,true);burst(232+308*i,610,'★',4)}
  else{
   list.push(p.fruit)
   talk(list.length===4?490:phrase[p.fruit],true)
   burst(232+308*i,662,'♥',4)
  }
 }else if(task==='unload'){
  const l=b.loads[p.car]
  if(!l.length){talk(492,true);return true}
  if(moved&&y<530&&x<914){l.pop();talk(491,true)}
  else if(moved&&y>=530&&j!==p.car&&x<1004){
   const dest=b.loads[j]
   if(dest.length===4){const z=l.pop();l.push(dest.pop());dest.push(z);talk(465,true)}
   else{dest.push(l.pop());talk(464,true)}
  }else if(edition>=86)freightSend(a,p.car)
  else{l.pop();talk(491,true)}
 }else if(task==='visitor'){
  b.hello=1500;talk(493+b.kind,true);burst(1160,279,'♥',4)
 }else if(task==='nextPet')freightPet(b)
 else return false
 return true
}
function freightScenery(r,a,dt){
 const b=a.freight,p=drag
 b.road+=a.speed*dt
 b.hello=Math.max(0,b.hello-dt);b.served=Math.max(0,b.served-dt)
 if(edition>=87&&b.road>2700&&!p&&!b.served){b.road=0;freightPet(b)}
 for(let i=0;i<3;i++){
  const x=239+260*i
  shadow(x,464,118)
  rr(x-114,320,228,146,22,'#ce8557','#81492e',6)
  for(let j=0;j<5;j++)sprite(i+1,x+(j%3-1)*58+(j>=3?27:0),304-(j>=3?63:0)+Math.sin(r.age*.003+j)*5,112)
  for(let j=0;j<3;j++){
   rr(x-115,330+j*44,230,37,7,'#eba965','#985632',3)
   for(const side of [-1,1])oval(x+side*96,348+j*44,5,5,'#986043')
  }
  chip(x,392,49);sprite(i+1,x,386,76)
 }
 if(edition>=86){
  const t=2190-b.served
  const pose=b.served?t<430?2:t<1420?b.flight.k===2?5:3:4:b.hello?Math.floor(b.hello/380)%2?1:4:0
  const step=pose===5?11*Math.sin(t*.029):0
  shadow(1157,496,132)
  plush(b.kind,pose,1157+step,500-(b.hello?Math.abs(Math.sin(b.hello*.008))*28:0),340,1)
  if(b.served&&t<430){
   const f=t/430
   sprite(b.flight.k,b.flight.x+(1157-b.flight.x)*f,658-270*f-115*Math.sin(f*Math.PI),112-65*f)
  }
  if(edition>=87){chip(1420,169,79);plush((b.kind+1)%3,0,1420,231,137,1)}
 }
}
function freightCargo(a,i,x,y){
 const b=a.freight,p=drag
 b.loads[i].forEach((k,j)=>{
  if(p?.task==='unload'&&p.car===i&&p.moved&&j===b.loads[i].length-1)return
  sprite(k,x+(j%2-.5)*100,y-42-Math.floor(j/2)*87,135)
 })
}
function freightControls(a){
 const p=drag
 chip(1428,951,62)
 if(a.goods)trainEngine(1428,950,109)
 else{tool(0,1428,953,102);sprite(1,1436,932,54)}
 if(!a.goods||!p?.moved)return
 const k=p.task==='load'?p.fruit:p.task==='unload'?a.freight.loads[p.car].at(-1):0
 if(k)sprite(k,p.x,p.y-30,141)
}
