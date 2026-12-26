const juiceArt=new Image()
juiceArt.src='@juicebar'
const juiceFood=[1,3,2,10,4],juicePal=[0,2,1]
function juiceDoor(x,y){return dist(x-959,y-567)<76}
function juiceX(i){return 650+328*i}
function openJuice(r){
 r.juicing=true
 r.juice??={jar:[],cups:[null,null,null],guests:[null,null,null],stain:[],busy:0,age:0,target:0}
 if(edition>=139)r.juice.order??=[0,1,2]
 fx=[];talk(608,true)
}
function addJuice(a,k){
 if(a.jar.length>=6){talk(610,true);burst(248,688,'✦',6);return}
 a.jar.push(k);a.drop=320
 talk(k===4?622:phrase[k],true)
}
function juiceDown(a,x,y){
 if(a.menu){
  if(dist(x-1440,y-78)<76)return 'closeMenu'
  const i=Math.round((x-348)/420)+3*Math.round((y-343)/370)
  if(i>=0&&i<street().drinks.length&&Math.abs(x-348-i%3*420)<194&&Math.abs(y-343-Math.floor(i/3)*370)<165){
   drag.recipe=i;return 'pickDrink'
  }
  return 'none'
 }
 if(dist(x-1440,y-78)<74)return 'juiceExit'
 if(edition>=145){
  if(a.toast)return dist(x-310,y-69)<70?'townEntry':'none'
  if(edition>=151&&!a.busy&&a.cups.some(Boolean)&&dist(x-989,y-69)<62)return 'picnicDrinks'
  if(readyToast(a)&&dist(x-1279,y-69)<66)return 'clink'
 }
 if(a.order){
  if(a.orders&&y>118&&y<258){const slot=a.order.findIndex((_,i)=>dist(x-juiceX(i)+118,y-192)<70);if(slot>=0){drag.j=slot;return 'askDrink'}}
  if(dist(x-675,y-68)<67&&!a.busy)return 'saveDrink'
  if(dist(x-858,y-68)<67&&street().drinks?.length&&!a.busy)return 'openMenu'
  if(dist(x-1121,y-68)<69)return 'orderMode'
 }
 if(dist(x-310,y-69)<70)return 'townEntry'
 if(y>805){
  const i=Math.round((x-149)/205)
  if(i>=0&&i<=6){drag.pick=i;return 'pantry'}
 }
 if(x<487||dist(x-485,y-78)<68){
  if(a.busy)return 'none'
  if(dist(x-485,y-78)<68)return 'undoFruit'
  if(y>173)return 'blend'
 }
 const i=Math.round((x-650)/328)
 if(i<0||i>2)return 'none'
 drag.j=i
 if(edition>=148&&a.cups[i]?.rim?.length&&dist(x-juiceX(i)+68,y-496)<65)return 'unpin'
 return y>=498?'glass':y>104?'guest':'none'
}
function blendJuice(a,j){
 if(a.busy)return
 if(!a.jar.length){talk(612,true);burst(149,903,'✦',4);return}
 if(j==null)j=a.cups.findIndex(v=>!v)
 if(j<0||a.cups[j]){talk(j<0?623:621,true,juicePal[Math.max(0,j)]);return}
 a.busy=2250;a.target=j;talk(610,true)
 if(soundContext&&!S.muted&&!S.paused){
  const ctx=soundContext,t=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain()
  osc.type='triangle'
  osc.frequency.setValueAtTime(66,t);osc.frequency.linearRampToValueAtTime(178,t+.29)
  osc.frequency.linearRampToValueAtTime(122,t+.85);osc.frequency.linearRampToValueAtTime(63,t+1.1)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.04,t+.12)
  gain.gain.linearRampToValueAtTime(0,t+1.1)
  if(musicState.bus){osc.connect(gain).connect(musicState.bus);osc.start(t);osc.stop(t+1.12)}
 }
}
function juiceUp(r,p){
 const a=r.juice,{x,y,moved,task,pick,j}=p
 if(task==='picnicDrinks')return takeDrinks(a)
 if(task==='clink')return startToast(a)
 if(a.order&&menuUp(a,p))return
 if(task==='townEntry')return toPlaza()
 if(task==='juiceExit'){r.juicing=false;fx=[];talk(177,true);return}
 if(task==='undoFruit'){a.jar.pop();if(!a.jar.length)a.rim=null;return}
 const i=limit(Math.round((x-650)/328),0,2)
 if(task==='blend'){
  if(moved&&x<465&&y>805){a.jar.pop();if(!a.jar.length)a.rim=null;return}
  blendJuice(a,moved&&x>488?i:null);return
 }
 if(task==='unpin'){
  const k=a.cups[j]?.rim?.pop()
  if(k){talk(phrase[k],true);burst(juiceX(j)-65,489,'✦',4)}
  return
 }
 if(task==='pantry'){
  if(edition>=148&&moved&&pick<4&&y>394&&y<800&&Math.abs(x-juiceX(i))<150&&a.cups[i]){
   const rim=a.cups[i].rim??=[]
   if(rim.length===3)rim.shift()
   rim.push(juiceFood[pick]);talk(phrase[juiceFood[pick]],true)
   burst(juiceX(i)-65,483,'✦',5);return
  }
  if(pick===6){
   if(moved)a.stain[i]=null
   else a.stain=[]
   talk(620,true,juicePal[i]);burst(juiceX(i),363,'✦',6);return
  }
  if(pick===5){
   if(moved&&x>500&&a.cups[i])a.cups[i].ice=true
   else if(!a.busy)a.ice=!a.ice
   else return
   talk(moved&&x>500&&a.cups[i]||a.ice?613:178,true);return
  }
  if(!a.busy)addJuice(a,juiceFood[pick])
  return
 }
 if(task!=='guest'&&task!=='glass')return
 const to=moved?i:j
 const cup=a.cups[j]
 if(!cup){
  if(a.jar.length&&!a.busy)blendJuice(a,j)
  else if(a.stain[j])talk(619,true,juicePal[j])
  else talk(614,true,juicePal[j])
  return
 }
 if(moved&&y>=500&&to!==j){
  if(a.busy&&a.target===to)return
  ;[a.cups[j],a.cups[to]]=[a.cups[to],a.cups[j]]
  return
 }
 if(a.guests[to]?.ms<870)return
 a.cups[j]=null
 if(edition>=145)return serveJuice(a,cup,j,to)
 const sour=cup.list.includes(2),kind=cup.ice?616:sour?615:cup.list.includes(10)?618:617
 const hit=a.order&&a.orders&&drinkMatches(cup,a.order[to])
 a.guests[to]={cup,ms:0,from:j,kind,hit}
 a.last=cup
 a.stain[to]=null
}
function juiceColor(list){
 const colors={1:[242,64,91],2:[255,202,36],3:[110,72,186],4:[255,249,216],10:[132,65,36]}
 return 'rgb('+[0,1,2].map(j=>Math.round(list.reduce((n,k)=>n+colors[k][j],0)/list.length)).join(',')+')'
}
function juiceCube(x,y,w){
 c.save();c.translate(x,y);c.rotate(.21)
 rr(-w/2,-w/2,w,w,w*.21,'#83dfefcd','#f0fdff',w*.07)
 rr(-w*.33,-w*.32,w*.5,w*.13,w*.06,'#fff')
 oval(w*.19,w*.15,w*.1,w*.1,'#c9faff');c.restore()
}
function glassShape(x,y,w,h){
 c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x+w/2,y-h/2)
 c.lineTo(x+w*.38,y+h*.4);c.quadraticCurveTo(x+w*.36,y+h*.5,x+w*.28,y+h*.5)
 c.lineTo(x-w*.28,y+h*.5);c.quadraticCurveTo(x-w*.36,y+h*.5,x-w*.38,y+h*.4);c.closePath()
 c.fillStyle='#c0edff89';c.fill();c.strokeStyle='#558fa5';c.lineWidth=13;c.stroke()
 c.strokeStyle='#f6ffff';c.lineWidth=8;c.stroke();c.clip()
}
function juiceLiquid(y,w,h,color,t){
 rr(-w/2,y,w,h,0,color)
 for(let j=0;j<15;j++){
  const x=(j/14-.5)*w
  oval(x,y+3*Math.sin(j+t),w/18,9,'#fff3d9')
  oval(x*.8,y+12+(j*47+t*12)%Math.max(13,h*.5-y-20),3+j%4,4+j%3,'#ffffff83')
 }
}
function juiceCup(cup,x,y,t,level=1){
 c.save();c.translate(x,y)
 if(cup){
  c.beginPath();c.moveTo(10,55);c.lineTo(58,-149);c.lineTo(99,-168)
  c.strokeStyle='#ec5868';c.lineJoin='round';c.lineWidth=18;c.stroke()
  c.setLineDash([10,13]);c.strokeStyle='#fff3d2';c.stroke();c.setLineDash([])
 }
 glassShape(0,0,189,197)
 if(cup){
  juiceLiquid(82-level*150,194,196,juiceColor(cup.list),t)
  if(cup.ice){juiceCube(-20,-49,41);juiceCube(26,-32,46)}
  sprite(cup.list[0],0,20,84)
 }
 rr(-62,-74,14,126,7,'#ffffff9c')
 c.restore()
 if(edition>=154)floatScoops(cup,x,y,t,level)
 if(cup?.rim?.length){
  c.save();c.translate(x-58,y-77);c.rotate(-.28+.05*Math.sin(t*2))
  rr(-5,-cup.rim.length*43-15,10,cup.rim.length*43+43,5,'#b87435','#fff0cf',3)
  cup.rim.forEach((k,i)=>sprite(k,0,-25-42*i,70,70,i%2?.25:-.18))
  c.restore()
 }
}
function blender(a){
 const t=a.age*.005,b=a.busy,spin=b>1100
 const pour=b>0&&b<=1100?Math.min(1,b/255,(1100-b)/255):0
 const angle=pour*1.88
 const x=244+(juiceX(a.target)-364)*pour+(spin?4*Math.sin(t*12):0),y=412-116*pour
 shadow(250,760,175)
 rr(68,584,358,177,64,'#207981')
 rr(68,568,358,175,64,'#45c6b6','#f4ffec',7)
 rr(92,590,310,36,18,'#a5f4df')
 chip(246,675,52,spin?'#e66c4f':'#ffd05a')
 label('▶',249,674,45,'#9d5428')
 if(pour>.93){
  const u=juiceX(a.target)
  const lipX=x+148*Math.cos(angle)+176*Math.sin(angle)
  const lipY=y+148*Math.sin(angle)-176*Math.cos(angle)
  const end=720-150*limit((820-b)/553)
  c.save();c.lineCap='round';c.lineWidth=24+3*Math.sin(t*8)
  c.strokeStyle=juiceColor(a.jar);c.beginPath();c.moveTo(lipX,lipY-5)
  c.quadraticCurveTo(u+10,lipY+22,u,end);c.stroke();c.restore()
 }
 c.save();c.translate(x,y);c.rotate(angle)
 rr(-202,-109,95,214,42,'#33a7a2','#fff9de',8)
 rr(-183,-79,62,145,26,'#f0faf2')
 c.save();glassShape(0,0,300,355)
 if(a.jar.length&&b){
  const fill=limit((2250-b)/920)*limit((b-300)/545)
  if(fill){
   c.save();c.rotate(-angle)
   const top=174-fill*294+32*pour
   juiceLiquid(top,536,550,juiceColor(a.jar),t*5)
   c.restore()
  }
 }
 a.jar.forEach((k,j)=>{
  const size=spin?102*limit((b-1160)/1040):b?0:110
  if(!size)return
  const u=spin?79*Math.sin(t*5+j*2):(j%2?50:-50)
  const v=spin?27+99*Math.cos(t*3+j):114-103*Math.floor(j/2)-(j===a.jar.length-1?a.drop||0:0)
  sprite(k,u,v,size,size,spin?t*7:.13*Math.sin(j*21))
 })
 if(a.ice&&(!b||spin))juiceCube(6,-108,69)
 rr(-105,-134,14,215,7,'#ffffff91');c.restore()
 c.beginPath();c.moveTo(100,-172);c.lineTo(182,-193);c.lineTo(132,-113)
 c.fillStyle='#d5f6f9';c.fill();c.lineWidth=6;c.strokeStyle='#ffffff';c.stroke()
 rr(-163,-202,286,46,21,'#248e8a','#fff7db',5)
 rr(-69,-224,138,32,14,'#54d5bd')
 c.restore()
}
function juiceScene(a,dt){
 a.age+=dt;a.call=Math.max(0,(a.call||0)-dt)
 a.drop=Math.max(0,(a.drop||0)-dt)
 const t=a.age*.004,p=drag
 if(a.busy){
  const old=a.busy
  a.busy=Math.max(0,old-dt)
  if(old>1100&&a.busy<=1100)talk(611,true)
  if(!a.busy){
   a.cups[a.target]={list:a.jar,ice:a.ice}
   if(a.rim?.length){a.cups[a.target].rim=a.rim;a.rim=null}
   a.jar=[];a.ice=false;burst(juiceX(a.target),576,'✦',5)
  }
 }
 c.drawImage(juiceArt,0,0,1536,1024)
 if(a.menu)return drinkMenu(a)
 if(a.toast)tickToast(a,dt)
 const flying=[]
 for(let i=0;i<3;i++){
  const x=juiceX(i),g=a.guests[i]
  if(g){
   const old=g.ms;g.ms+=dt
   if(old<600&&g.ms>=600){
    a.stain[i]=juiceColor(g.cup.list)
    if(!g.group||g.lead)talk(g.kind,true,juicePal[i])
    burst(x,257,g.kind===616?'❄':g.kind===615?'✦':'♥',6)
   }
   if(g.hit&&old<2030&&g.ms>=2030){
    if(now()-lastTalk>1150)talk(629,true,juicePal[i])
    burst(x,221,'♥',10);a.order[i]=(a.order[i]+1)%6
   }
   if(g.ms<945)flying.push([i,g])
   if(g.ms>2920)a.guests[i]=null
  }
  const ms=g?.ms||0
  const mock={guests:[null,null,null]}
  if(g)mock.guests[i]={ms:ms<600?0:Math.min(2450,ms+250),s:{i:g.kind===616?2:g.kind===615?3:0}}
  c.save();c.beginPath();c.rect(x-174,110,348,398);c.clip()
  c.translate(x,332+4*Math.sin(t+i));c.scale(.81,.81);c.translate(-beachX(i),-365)
  if(ms<600||!g)mock.guests[i]=null
  beachPal(mock,i,0);c.restore()
  if(a.stain[i]&&!g){
   const y=[360,311,371][i]+4*Math.sin(t+i),u=x+[30,0,0][i]
   c.save();c.translate(u,y)
   for(const dir of [-1,1]){
    c.save();c.scale(dir,1);c.rotate(-.16)
    oval(14,1,16,7,a.stain[i]);oval(17,-1,7,2,'#ffffff85');c.restore()
   }
   c.restore()
   oval(u+22,y+11,5,7,a.stain[i])
  }
 }
 blender(a)
 for(let i=0;i<3;i++){
  const x=juiceX(i),busy=a.busy&&i===a.target&&a.busy<820
  oval(x,741,131,40,['#35b7aa','#ed8299','#a490dd'][i])
  oval(x,733,119,33,'#fffbdd')
  if(a.toast&&(a.toast.one||a.cups[i]))continue
  if(edition>=145&&!a.cups[i]&&!busy&&flying.some(([,g])=>g.from===i))continue
  if(p?.task==='glass'&&p.j===i&&p.moved&&a.cups[i])continue
  juiceCup(busy?{list:a.jar,ice:a.ice}:a.cups[i],x,638,t,busy?limit((820-a.busy)/553):1)
 }
 if(a.toast)raiseGlasses(a,t)
 for(const [i,g] of flying){
  const f=limit(g.ms/470),u=juiceX(g.from)+(juiceX(i)-46-juiceX(g.from))*f
  c.save();c.translate(u,638-[146,190,132][i]*f);c.rotate(-.21*f);const scale=g.cup.small ? .68 : 1-.19*f;c.scale(scale,scale)
  juiceCup(g.cup,0,0,t,limit((945-g.ms)/545));c.restore()
 }
 rr(27,811,1482,197,63,'#fff0d2','#fffaf1',8)
 for(let j=0;j<7;j++){
  const x=149+205*j
  oval(x,942,85,30,'#edce99')
  if(j<5)sprite(juiceFood[j],x,905,150)
  else if(j===5)juiceCube(x,904,103)
  else nestTools('cloth',x,902)
 }
 if(p?.moved&&p.task==='glass'&&a.cups[p.j])juiceCup(a.cups[p.j],p.x,p.y,t)
 if(p?.moved&&p.task==='pantry'){
  if(p.pick===6)nestTools('cloth',p.x,p.y)
  else if(p.pick===5)juiceCube(p.x,p.y,94)
  else sprite(juiceFood[p.pick],p.x,p.y-23,133)
 }
 if(a.order&&!a.toast)orderBar(a,p)
 if(edition>=145&&readyToast(a))toastBadge(a)
 if(edition>=151&&!a.toast&&!a.busy&&a.cups.some(Boolean))picnicBadge()
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
 if(a.jar.length&&!a.busy)icon('undo',485,78,54)
 icon('close',1440,78,56)
}
function validDrinks(list){
 return Array.isArray(list)&&list.length<=6&&list.every(d=>d&&typeof d.ice==='boolean'&&
  (d.rim===undefined||Array.isArray(d.rim)&&d.rim.length<=3&&d.rim.every(k=>[1,2,3,10].includes(k)))&&
  Array.isArray(d.list)&&d.list.length>=1&&d.list.length<=6&&d.list.every(k=>juiceFood.includes(k)))
}
function drinkMatches(cup,k){
 if(k===5)return !!cup.ice
 if(k===3)return cup.list.includes(10)&&cup.list.includes(4)
 return cup.list.includes(juiceFood[k])||!!cup.rim?.includes(juiceFood[k])
}
function menuUp(a,p){
 const {task,x,y}=p
 if(task==='askDrink'){sayOrder(a,p.j);return true}
 if(task==='orderMode'){
  a.orders=!a.orders
  if(a.orders)sayOrder(a,0)
  else audio.pause()
  return true
 }
 if(task==='closeMenu'){a.menu=false;return true}
 if(task==='openMenu'){a.menu=true;talk(631,true);return true}
 if(task==='pickDrink'){
  const d=street().drinks[p.recipe]
  a.rim=d.rim?.slice();a.jar=d.list.slice();a.ice=d.ice;a.drop=260;a.menu=false
  talk(632,true);return true
 }
 if(task==='saveDrink'||task==='glass'&&p.moved&&dist(x-675,y-68)<94){
  const cup=task==='glass'?a.cups[p.j]:a.jar.length?{list:a.jar,ice:a.ice,rim:a.rim}:a.cups.find(Boolean)||a.last
  if(!cup){talk(612,true);return true}
  const d={list:cup.list.slice(),ice:!!cup.ice}
  const list=street().drinks??=[]
  if(cup.rim?.length)d.rim=cup.rim.slice()
  const found=list.findIndex(t=>t.ice===d.ice&&t.list.join()===d.list.join()&&String(t.rim)===String(d.rim))
  if(found>=0)list.splice(found,1)
  list.unshift(d);if(list.length>6)list.pop()
  save();talk(630,true);burst(860,75,'♥',6)
  return true
 }
 if(task==='guest'&&a.orders&&(!a.cups[p.j]||y<211)){
  sayOrder(a,p.j);return true
 }
 return false
}
function sayOrder(a,i){
 const k=a.order[i]
 a.asked=i;a.call=1310
 talk(k===5?633:624+k,true,juicePal[i])
}
function orderBar(a,p){
 chip(675,68,52,'#ff8193')
 label('♥',675,70,61,'white')
 if(street().drinks?.length)icon('album',858,68,52)
 chip(1121,68,54,a.orders?'#63d1a6':'#fff9e9')
 rr(1088,42,66,48,18,'#fff','#36876f',4)
 oval(1104,93,7,7,'#36876f')
 sprite(1,1121,65,45)
 if(!a.orders)return
 a.order.forEach((k,i)=>{
  const x=juiceX(i)-118,y=192+5*Math.sin(a.age*.004+i)
  const highlight=a.call>0&&a.asked===i
  chip(x,y,highlight?62:54,highlight?'#fff4a8':'#fffef5')
  oval(x+38,y+52,10,10,'white');oval(x+54,y+67,6,6,'white')
  if(k===5)juiceCube(x,y,59)
  else if(k===3){sprite(4,x+13,y,76);sprite(10,x-14,y+6,68)}
  else sprite(juiceFood[k],x,y,83)
 })
}
function drinkMenu(a){
 rr(0,0,1536,1024,0,'#70403177')
 rr(93,116,1350,808,60,'#ffe7bf','#fff9e8',12)
 street().drinks.forEach((cup,i)=>{
  const x=348+i%3*420,y=343+Math.floor(i/3)*370
  rr(x-190,y-166,380,336,42,'#f3b47c')
  rr(x-190,y-175,380,336,42,'#fffaf0','#eca96c',5)
  c.save();c.translate(x,y-33);c.scale(.72,.72);juiceCup(cup,0,0,a.age*.004);c.restore()
  cup.list.forEach((k,j)=>sprite(k,x+(j-(cup.list.length-1)/2)*54,y+103,65))
  if(cup.ice)juiceCube(x+108,y-85,54)
 })
 icon('close',1440,78,58);icon('gear',60,60);icon(S.muted?'off':'sound',165,60)
}
