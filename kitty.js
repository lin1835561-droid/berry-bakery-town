const kittyPics=['@kittenposes','@washkit','@pawsalon'].map(src=>{const im=new Image();im.src=src;return im})
function startKitty(r){
 r.kitty??={fur:0,pose:0,delay:0,wet:false,clips:[],ink:[],foam:[],paint:0,tool:-1,history:[],droplets:0,wind:0}
 talk(390,true)
}
function checkKittens(list){
 if(!Array.isArray(list)||list.length>6)throw Error()
 for(const s of list){
  if(!s||![0,3,6,8].includes(s.fur)||!Array.isArray(s.clips)||s.clips.length>6||!Array.isArray(s.ink)||s.ink.length>300)throw Error()
  if(!Array.isArray(s.foam)||s.foam.length>96||!s.foam.every(m=>Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)&&onKitten(m[0],m[1])&&m[2]>=24&&m[2]<=41))throw Error()
  for(const [items,min,max] of [[s.clips,6,7],[s.ink,0,6]]){
   for(const mark of items){
    if(!Array.isArray(mark)||mark.length!==3||!mark.every(Number.isFinite))throw Error()
    const [i,x,y]=mark
    if(!Number.isInteger(i)||i<min||i>max||!onKitten(x,y))throw Error()
   }
  }
 }
}
function onKitten(x,y){
 return Math.hypot((x-768)/252,(y-352)/211)<=1||Math.hypot((x-768)/194,(y-583)/151)<=1
}
function kittyLook(g){return clone({fur:g.fur,clips:g.clips,ink:g.ink,foam:g.foam})}
function kittyRemember(g){
 g.history.push({...kittyLook(g),wet:g.wet})
 if(g.history.length>16)g.history.shift()
}
function kittyToolX(i){return 768+(i-(edition===67?1.5:edition===68?3.5:4))*(edition===67?269:159)}
function kittyDown(r,x,y){
 const g=r.kitty
 if(g.gallery){
  drag.slot=Math.floor((x-198)/380)+3*Number(y>=512)
  return x>=198&&x<1338&&y>178&&y<846?'catRecall':'catClose'
 }
 if(dist(x-1444,y-81)<72)return 'toNails'
 if(edition>=70){
  for(let i=0;i<=edition-69&&i<4;i++){
   if(dist(x-dayTabX(i),y-71)<66){drag.tab=i;return 'kittyTab'}
  }
  if(g.day?.mode)return dayDown(g.day,x,y)
 }
 if(dist(x-1279,y-78)<69)return 'catUndo'
 if(edition>=69){
  if(dist(x-1163,y-683)<80)return 'catPhoto'
  if(dist(x-1163,y-505)<80)return 'catAlbum'
  if(Math.abs(x-386)<70&&y>131&&y<793){
   drag.color=limit(Math.floor((y-131)/94),0,6);return 'catColor'
  }
 }
 if(y>793){
  const i=Array.from({length:edition===67?4:edition===68?8:9},(_,i)=>i).find(i=>Math.abs(x-kittyToolX(i))<(edition===67?129:79))
  if(i===undefined)return 'none'
  drag.kit=i;return 'catKit'
 }
 if(onKitten(x,y)){
  drag.kit=g.tool
  drag.clip=g.clips.findIndex(([,u,v])=>dist(x-u,y-v)<62)
  if(drag.clip>=0&&g.tool<0)return 'catClip'
  return 'catRub'
 }
 return 'none'
}
function catReact(g,pose,delay,line){
 g.pose=pose;g.delay=delay
 if(line!==undefined)talk(line,true)
}
function kittyStroke(g,p,x,y){
 if(!onKitten(x,y))return
 if(!p.applied){kittyRemember(g);p.applied=true}
 const k=p.kit
 if(k<=-1){g.pose=4;g.delay=700;return}
 if(k===0||k===1){
  if(!g.foam.some(([u,v])=>dist(x-u,y-v)<22)){
   if(g.foam.length>=96)g.foam.shift()
   g.foam.push([x,y,24+Math.random()*17])
  }
  g.pose=4;g.delay=620
 }else if(k===2||k===3){
  g.foam=g.foam.filter(([u,v])=>dist(u-x,v-y)>108)
  g.ink=g.ink.filter(([,u,v])=>dist(u-x,v-y)>75)
  g.wet=k===2;g.fur=g.wet?3:0
  if(k===2)g.droplets=880
  g.delay=0
 }else if(k===4){
  g.wet=false;g.foam=[];g.fur=6;g.wind=790
  g.pose=7;g.delay=790
 }else if(k===5){
  g.fur=8;g.wet=false;g.pose=4;g.delay=640
 }else if(k===8){
  if(!p.last||dist(x-p.last[0],y-p.last[1])>=9){
   g.ink.push([g.paint===6?Math.floor(g.ink.length/5)%6:g.paint,x,y])
   p.last=[x,y]
   if(g.ink.length>300)g.ink.shift()
  }
 }
}
function kittyMove(r,p,x,y){
 if(r.kitty.day?.mode)return dayMove(r.kitty.day,p,x,y)
 if(!p.moved||!['catRub','catKit','catColor'].includes(p.task))return
 if(p.task==='catColor'){p.kit=8;r.kitty.paint=p.color}
 if(p.kit===6||p.kit===7)return
 const steps=Math.ceil(dist(x-p.x,y-p.y)/12)
 for(let i=1;i<=steps;i++)kittyStroke(r.kitty,p,p.x+(x-p.x)*i/steps,p.y+(y-p.y)*i/steps)
}
function kittyUp(r,p){
 const g=r.kitty,{x,y,task,moved}=p
 if(task==='toNails'){r.kitty=null;delete r.catOrigin;r.nails=true;talk(277,true);return}
 if(task==='kittyTab')return daySwitch(g,p.tab)
 if(g.day?.mode)return dayUp(g.day,p)
 if(task==='catUndo'){
  if(g.history.length)Object.assign(g,g.history.pop())
  g.delay=g.droplets=g.wind=0;g.tool=-1;return
 }
 if(task==='catPhoto'){
  const list=street().kittens??=[]
  list.unshift(kittyLook(g));list.length=Math.min(6,list.length)
  r.flash=430;catReact(g,8,1330,404);save();return
 }
 if(task==='catAlbum'){g.gallery=true;return}
 if(g.gallery){
  const saved=task==='catRecall'&&street().kittens?.[p.slot]
  if(saved){kittyRemember(g);Object.assign(g,clone(saved));g.wet=g.fur===3;g.tool=-1;g.delay=0;talk(405,true)}
  g.gallery=false;return
 }
 if(task==='catClip'){
  kittyRemember(g)
  const [k]=g.clips.splice(p.clip,1)[0]
  if(moved&&onKitten(x,y))g.clips.push([k,x,y])
  return
 }
 if(task==='catColor'){
  g.tool=8;g.paint=p.color;talk(p.color===6?403:[279,280,282,283,284,285][p.color],true);return
 }
 if(task!=='catKit'&&task!=='catRub')return
 const k=p.kit
 if(k<0){
  if(dist(x-768,y-400)<60){g.foam=[];burst(x,y,'✦',9);catReact(g,5,1090,396)}
  else{burst(x,y,'♥',5);catReact(g,moved?4:1,1270,327)}
  return
 }
 if(k===6||k===7){
  if(moved&&!onKitten(x,y))return
  kittyRemember(g);g.tool=-1
  if(g.clips.length===6)g.clips.shift()
  g.clips.push([k,moved?x:k===6?619:915,moved?y:231])
  burst(x,y,'♥',3);catReact(g,8,1120,393+k);return
 }
 if(task==='catKit'&&k===8&&!moved){g.tool=g.tool===8?-1:8;talk(402,true);return}
 if(task==='catKit'&&!moved){
  kittyRemember(g);p.applied=true
  if(k===0||k===1){
   for(let i=-3;i<=3;i++)kittyStroke(g,p,768+45*i,k===0?205+4*i*i:464-4*i*i)
  }else{
   if(k===2||k===3)g.foam=[];if(k===2||k===3)g.ink=[]
   kittyStroke(g,p,768,420)
  }
 }else if(!p.applied)kittyStroke(g,p,x,y)
 g.tool=k===8?8:-1
 if(!p.applied)return
 const beard=g.foam.filter(([u,v])=>v>405&&v<507).length>=4
 if(k===1&&beard)catReact(g,1,980,395)
 else if(k===4)catReact(g,7,790,401)
 else if(k===5)catReact(g,4,690,398)
 else if(k!==8)talk([391,392,393,394][k],true)
}
const catBoxes=[[44,3,340,403],[454,0,333,403],[866,0,342,403],[25,423,370,382],[456,409,340,397],[863,410,351,396],[0,810,430,441],[434,820,428,431],[881,811,361,440]]
const washBoxes=[[65,1,286,422],[418,29,392,378],[839,1,398,413],[1,467,424,319],[425,423,404,406],[865,415,371,413],[3,860,414,334],[419,844,394,345],[827,828,420,422]]
function kittyPose(i,x,y,h){
 const [u,v,w,b]=catBoxes[i]
 c.drawImage(kittyPics[0],u,v,w,b,x-w*h/b/2,y-h/2,w*h/b,h)
}
function kittyProp(i,x,y,size,angle=0){
 const [u,v,w,h]=washBoxes[i],scale=size/Math.max(w,h)
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)
 c.drawImage(kittyPics[1],u,v,w,h,-w/2,-h/2,w,h);c.restore()
}
function streetKitty(r,offset){
 const x=offset+274,t=r.age%6300
 shadow(x,640,72)
 const last=street().kittens?.[0]
 if(last){
  drawKitten(last,last.fur,x,566,.245)
 }else kittyPose(t<3800?0:t<5100?8:4,x,563,162)
}
function drawKitten(g,pose,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);c.translate(-768,-435)
 kittyPose(pose,768,435,638)
 c.save();c.globalAlpha=.77
 for(const [i,u,v] of g.ink){
  oval(u,v,15,15,lacquer[[0,1,3,4,5,6][i]])
 }
 c.restore()
 for(const [u,v,r] of g.foam||[]){
  oval(u,v,r,r,'#c2edffec');oval(u,v-5,r*.92,r*.9,'#f2fdff')
  oval(u-r*.32,v-r*.4,r*.32,r*.26,'white')
  oval(u+r*.76,v+r*.4,r*.37,r*.37,'#def5ff')
 }
 for(const [i,u,v] of g.clips)kittyProp(i,u,v,144,u<768?-.28:.28)
 c.restore()
}
function kittyScene(r,dt){
 const g=r.kitty,p=drag,t=r.age*.005
 if(g.day?.mode)return dayScene(r,dt)
 c.drawImage(kittyPics[2],0,0,1536,1024)
 const blowing=g.wind>0
 for(const k of ['delay','wind','droplets'])g[k]=Math.max(0,g[k]-dt)
 if(blowing&&!g.wind&&g.fur===6)talk(397,true)
 shadow(768,737,233)
 const pose=g.delay?g.pose:g.fur
 drawKitten(g,pose,768+(pose===5?7*Math.sin(t*6):0),435,1)
 if(g.droplets){
  for(let i=0;i<21;i++){
   const u=(r.age+i*69)%520/520
   oval(768+253*Math.cos(i*4),217+508*u*u,7,14,'#58cef3a8')
  }
 }
 if(g.wind)for(let i=0;i<7;i++){
  const u=(r.age+115*i)%730/730
  rr(367+660*u,210+i*68+14*Math.sin(6*u),60,7,4,'#ffffffc0')
 }
 if(edition>=69){
  for(let i=0;i<7;i++){
   const y=178+i*94
   if(g.tool===8&&g.paint===i)oval(386,y,49,49,'#ffcd44')
   oval(386,y,41,41,'#fffae8')
   if(i<6)oval(386,y,33,33,lacquer[[0,1,3,4,5,6][i]])
   else kittyProp(8,386,y,64)
  }
  chip(1163,505,70);rr(1122,471,82,70,13,'#ec8790')
  label('♥',1163,505,52,'white')
  if(street().kittens?.length){
   oval(1206,466,24,24,'#098875');label(street().kittens.length,1206,466,27,'white')
  }
  chip(1163,683,70)
  rr(1117,656,92,62,12,'#19a89f');rr(1136,645,44,18,6,'#19a89f')
  oval(1163,685,24,24,'white');oval(1163,685,16,16,'#243859')
 }
 const count=edition===67?4:edition===68?8:9
 for(let i=0;i<count;i++){
  const x=kittyToolX(i)
  if(g.tool===i)chip(x,896,79,'#ffe9a6')
  shadow(x,975,71);kittyProp(i,x,893,edition===67?192:153)
 }
 if(p?.moved&&p.kit>=0){
  const i=p.kit
  if(i===2){
   for(let j=0;j<10;j++)oval(p.x-40+j*8,p.y+((r.age+j*45)%301)*.44,6,11,'#6ad0ff')
  }
  kittyProp(i,p.x+(i===8?64:i===4?85:0),p.y+(i===8?64:i===2?-62:0),i===8?155:192)
 }
 chip(1444,81,60);polishBottle(1,1444,81,.72)
 if(edition>=70&&!g.gallery)dayTabs(0)
 icon('undo',1279,78,52)
 if(g.gallery){
  rr(0,0,1536,1024,0,'#39233f99')
  rr(166,142,1204,734,60,'#ffd7bb','#fff7de',11)
  for(let i=0;i<6;i++){
   const x=388+i%3*380,y=345+Math.floor(i/3)*330,look=street().kittens?.[i]
   rr(x-173,y-153,346,306,42,'#fff9e6')
   if(look)drawKitten(look,look.fur,x,y,.433)
   else label('♡',x,y,117,'#f6cdbb')
  }
  label('×',1429,153,74,'white')
 }
 if(r.flash){c.globalAlpha=r.flash/550;rr(0,0,1536,1024,0,'#fffdf1');c.globalAlpha=1}
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}
