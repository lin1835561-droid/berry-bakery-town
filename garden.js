const petalArt=new Image(),gardenArt=new Image()
petalArt.src='@petalkit';gardenArt.src='@gardenview'
function petal(k,x,y,w,angle=0){
 const [a,b,u,v]=[[5,10,404,395],[412,4,418,397],[832,7,415,394],[6,411,390,372],[413,409,408,373],[836,407,410,371],[7,801,397,430],[410,800,404,425],[839,788,406,456]][k]
 c.save();c.translate(x,y);c.rotate(angle)
 c.drawImage(petalArt,a,b,u,v,-w/2,-w*v/u/2,w,w*v/u)
 c.restore()
}
function enterGarden(r){
 r.garden??={beds:[[0,3],[1,2],[2,0]],water:[0,0,0],choice:2,flowers:[],bow:0,who:r.guest.who,
  crown:[null,null,null],present:null,joy:0,bee:[325,209],nectar:1,marks:[],eat:0,buzz:0,visit:-1}
 talk([351,356,360][r.room-6],true)
}
const potX=[232,574,916],beeX=[142,344,546]
function gardenDown(r,x,y){
 const n=r.room,g=r.garden
 if(y>790){
  const i=Math.floor((x-50)/232)
  if(i<0||i>4)return 'none'
  drag.pick=i
  if(n===6&&i===3)drag.wet=new Set()
  return 'supply'
 }
 if(n===6){
  if(x>1100)return 'bunch'
  drag.index=potX.findIndex(u=>Math.abs(x-u)<171)
  return drag.index<0?'none':'plant'
 }
 if(n===7){
  if(x<235&&y>240)return 'undoFlower'
  return x<909?'bunch':'recipient'
 }
 if(dist(x-g.bee[0],y-g.bee[1])<111)return 'bee'
 if(x<640){drag.index=beeX.findIndex(u=>Math.abs(x-u)<105);return 'bloom'}
 if(x>1115)return 'recipient'
 return y<314?'jar':'toast'
}
function growFlower(g,i){
 const a=g.beds[i]
 if(!a[1])a[0]=g.choice
 a[1]=Math.min(3,a[1]+1);g.water[i]=920
 if(a[1]===3)burst(potX[i],235,'✦',5)
}
function smear(g,x,y){
 if(!g.nectar||Math.abs(x-878)>139||Math.abs(y-475)>116)return
 if(g.marks.length<240&&(!g.marks.length||dist(x-g.marks.at(-1)[0],y-g.marks.at(-1)[1])>10))g.marks.push([x,y])
}
function gardenMove(r,p,x,y){
 if(!p.moved)return
 const g=r.garden
 if(r.room===8&&p.task==='bee'){
  g.bee=[limit(x,65,1460),limit(y,85,615)]
  return
 }
 const brush=r.room===8&&(p.task==='jar'||p.pick===3)
 if(!brush&&!p.wet)return
 const steps=Math.ceil(dist(x-p.x,y-p.y)/14)
 for(let j=1;j<=steps;j++){
  const u=p.x+(x-p.x)*j/steps,v=p.y+(y-p.y)*j/steps
  if(brush)smear(g,u,v)
  else if(v>120&&v<659)potX.forEach((z,i)=>{
   if(Math.abs(u-z)<151&&!p.wet.has(i)){growFlower(g,i);p.wet.add(i)}
  })
 }
}
function addFlower(g,k){
 if(g.flowers.length===7)g.flowers.shift()
 g.flowers.push(k);talk(352+k,true)
}
function gardenUp(r,p){
 const g=r.garden,{task,x,y,pick,index,moved}=p
 if(r.room===6){
  if(pick<3){
   g.choice=pick
   const i=potX.findIndex(u=>Math.abs(x-u)<170)
   if(moved&&i>=0&&y<655){g.beds[i]=[pick,1];talk(245,true)}
   else talk(352+pick,true)
  }else if(p.wet||pick===4){
   if(pick===4)g.rain=950; if(!moved||pick===4)potX.forEach((_,i)=>growFlower(g,i))
   talk(pick===4?249:246,true)
  }else if(task==='plant'){
   const a=g.beds[index],other=potX.findIndex(u=>Math.abs(x-u)<170)
   if(moved&&other>=0&&other!==index&&y<655){
    ;[g.beds[index],g.beds[other]]=[g.beds[other],a];talk(199,true)
   }else if(a[1]===3){
    addFlower(g,a[0]);a[1]=1;burst(1290,358,'♥',5)
   }else{growFlower(g,index);talk([0,245,247,248][a[1]],true)}
  }else if(task==='bunch'){
   if(edition>=59)return visitBarn(r,7)
   if(g.flowers.length){g.bow=(g.bow+1)%4;talk(164+g.bow,true)}
   else talk(355,true)
  }
  return
 }
 if(r.room===7){
  if(task==='undoFlower'){g.flowers.pop();return}
  if(pick<3){addFlower(g,pick);return}
  if(pick===3){g.bow=(g.bow+1)%4;talk(357,true);return}
  if(task==='recipient'||pick===4){
   g.who=(g.who+1)%3;g.present=null;g.joy=0;talk(198,true,g.who);return
  }
  if(task!=='bunch')return
  if(!g.flowers.length){addFlower(g,g.choice);return}
  if(moved&&x<895){g.flowers.unshift(g.flowers.pop());talk(356,true);return}
  const head=moved&&y<330
  if(head)g.crown[g.who]=g.flowers.splice(0)
  else g.present={flowers:g.flowers.splice(0),bow:g.bow}
  g.joy=2300;burst(1160,198,'♥',12);talk(head?359:358,true)
  return
 }
 if(task==='bee'||task==='bloom'||pick<3){
  if(task==='bee'&&moved&&x>1115){
   g.buzz=2000;g.bee=[1154,170];talk(365,true);return
  }
  const i=pick<3?pick:task==='bloom'&&index>=0?index:task==='bee'&&moved?limit(Math.round((x-142)/202),0,2):(g.visit+1)%3
  g.buzz=0;g.bee=[beeX[i]+30,305];g.visit=i;g.nectar=Math.min(3,g.nectar+1)
  g.pollen=1100;burst(beeX[i],340,'✦',4);talk(g.nectar===3?362:361,true)
 }else if(task==='recipient'){
  g.who=(g.who+1)%3;g.eat=g.buzz=0;talk(198,true,g.who)
 }else if(task==='toast'||pick===4){
  if(task==='toast'&&moved&&x<1100)return
  if(!g.marks.length){talk(366,true);return}
  g.eat=2600;g.buzz=0;g.nectar--;g.marks=[];talk(364,true);burst(1270,233,'♥',8)
 }else if(task==='jar'||pick===3){
  if(!g.nectar){talk(360,true);burst(g.bee[0],g.bee[1],'✦',5);return}
  if(!moved)for(let i=0;i<65;i++)smear(g,764+i*3.6,476+67*Math.sin(i*.21))
  talk(363,true)
 }
}

function flowerCrown(list,x,y,s){
 for(let i=-2;i<=2;i++)petal(list[(i+2)%list.length],x+58*i*s,y+9*i*i*s,92*s,i*.23)
}
function wrappedFlowers(list,bow,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 petal(8,0,74,331)
 const pos=[[0,-98],[-85,-68],[85,-68],[-63,-165],[63,-165],[0,-30],[0,-206]]
 for(let i=list.length-1;i>=0;i--){
  const [a,b]=pos[i]
  petal(list[i],a,b,list.length<4?155:138,i*.58)
 }
 // Recolour the stitched bow inside its silhouette, keeping the two tails.
 c.save();c.beginPath()
 const seam=[[901,991],[970,994],[1032,1017],[1104,995],[1160,996],[1164,1098],[1111,1109],[1156,1184],[1092,1206],[1056,1104],[1004,1104],[976,1209],[902,1189],[949,1111],[902,1099]]
 seam.forEach(([a,b])=>c.lineTo((a-1042)*331/406,74+(b-1016)*331/406))
 c.closePath();c.clip()
 c.filter='hue-rotate('+[-334,-123,65,-63][bow]+'deg) saturate(1.5)'
 petal(8,0,74,331);c.restore()
 c.restore()
}
function sprig(k,x,y,size,stage=3){
 const h=[0,45,121,195][stage]*size
 rr(x-9*size,y-h,18*size,h+8,8,'#529240')
 for(const a of [-1,1]){
  c.save();c.translate(x,y-h*.37);c.rotate(a*.59)
  oval(-a*39*size,0,47*size,20*size,'#77b637')
  oval(-a*36*size,5*size,32*size,4*size,'#509131')
  c.restore()
 }
 if(stage>=2)petal(k,x,y-h,(stage===3?219:80)*size)
}
function gardenFriend(g,x,y,w){
 c.save();c.translate(x,y-(g.joy?18*Math.abs(Math.sin(g.joy*.006)):0))
 if(g.buzz)c.rotate(.09*Math.sin(g.buzz*.025))
 if(g.eat&&g.eat<2010||g.joy>640||g.buzz&&Math.sin(g.buzz*.012)>0){
  if(g.who===2)partyDress(2,w)
  else if(g.who===1)quadrant(bunnyArt,1,0,0,w)
  else cell(flavors,2,0,0,w)
 }else if(g.who===2)styledDoll(0,0,w)
 else toy(g.who,0,0,w)
 if(g.crown[g.who])flowerCrown(g.crown[g.who],0,-w*.368,w/480)
 if(g.buzz){
  petal(4,0,-29,97,.16*Math.sin(g.buzz*.009))
  for(const sign of [-1,1])label('✦',sign*139,-68+22*Math.cos(tasting.age*.01),46,'#fff3a0')
 }
 if(g.eat>2000)petal(6,0,100*(g.eat-2000)/600,195*(g.eat-2000)/600)
 c.restore()
}
function gardenSupply(n,g,i,x,y,w){
 if(i<3){
  petal(i,x,y,w)
  return
 }
 if(n===6)prop(i===3?1:4,x,y,w*1.42)
 if(n===7){
  if(i===3)velvetBow((g.bow+1)%4,x,y,w*1.29)
  else toy((g.who+1)%3,x,y,w*1.18)
 }
 if(n===8)petal(i===3?7:6,x,y,w*1.14)
}
function gardenScene(r,dt){
 const g=r.garden,n=r.room,p=drag,t=r.age*.004
 if(n!==7)g.joy=0
 if(n!==8)g.buzz=g.eat=0
 for(const k of ['pollen','joy','eat','buzz','rain'])g[k]=Math.max(0,(g[k]||0)-dt)
 c.drawImage(gardenArt,0,0,1536,1024)
 if(n===6){
  g.beds.forEach(([k,stage],i)=>{
   const x=potX[i]
   shadow(x,610,127);petal(3,x,512,273)
   if(stage)sprig(k,x,438,1,stage)
   g.water[i]=Math.max(0,g.water[i]-dt)
   if(g.water[i])for(let j=0;j<10;j++)oval(x+85*Math.sin(j*42),146+(920-g.water[i]+j*51)%420*.69,5,10,'#51bbef')
  })
  shadow(1290,616,134)
  wrappedFlowers(g.flowers,g.bow,1290,391,.98)
  if(g.rain)prop(4,585,103,236)
  if(p?.task==='plant'&&p.moved&&g.beds[p.index][1]===3)petal(g.beds[p.index][0],p.x,p.y-35,166)
 }else if(n===7){
  shadow(564,632,187);shadow(1176,610,196)
  gardenFriend(g,1176,378,467)
  if(g.present)wrappedFlowers(g.present.flowers,g.present.bow,1150,506,.55)
  if(g.joy)label('♥',963,210+15*Math.sin(t),75,'#ff4664')
  icon('undo',144,438,68)
  const moving=p?.task==='bunch'&&p.moved
  if(moving&&p.x>895&&p.y<330&&g.flowers.length)flowerCrown(g.flowers,1176,196,.95)
  else wrappedFlowers(g.flowers,g.bow,moving?p.x:566,moving?p.y:398,moving?.84:1.11)
 }else{
  for(let i=0;i<3;i++){
   const x=beeX[i]
   petal(3,x,553,188);sprig(i,x,501,.79)
  }
  gardenFriend(g,1290,421,391)
  if(!g.buzz){
   const [x,y]=g.bee
   petal(4,x,y+10*Math.sin(t*2),152,.1*Math.sin(t*3))
   if(g.pollen)for(let i=0;i<8;i++){
    const f=limit((1100-g.pollen-i*43)/750)
    oval(x+(872-x)*f, y+(191-y)*f-107*Math.sin(pi*f),9,9,'#ffb600')
   }
  }
  petal(5,878,182,222)
  rr(991,104,54,152,27,'#fff6d6','#b67538',5)
  for(let i=0;i<3;i++)oval(1018,224-44*i,17,17,g.nectar>i?'#ffab0a':'#dac6a5')
  const held=p?.task==='toast'&&p.moved
  c.save()
  if(held)c.translate(p.x-878,p.y-475)
  shadow(878,635,166);petal(6,878,475,371)
  for(const [x,y] of g.marks)oval(x,y,22,20,'#ce6f07')
  for(const [x,y] of g.marks)oval(x,y-4,20,17,'#ffa800')
  for(let i=0;i<g.marks.length;i+=6)oval(g.marks[i][0]-6,g.marks[i][1]-11,7,3,'#ffeb83')
  c.restore()
  if(p?.task==='jar'&&p.moved)petal(7,p.x+43,p.y+36,180)
 }
 for(let i=0;i<5;i++){
  const x=166+232*i
  if(n===6&&g.choice===i)chip(x,889,88,'#fff3ad')
  shadow(x,967,82)
  gardenSupply(n,g,i,x,883,142)
 }
 if(p?.task==='supply'&&p.moved)gardenSupply(n,g,p.pick,p.x,p.y-25,163)
}
