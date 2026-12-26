const playArt=new Image()
playArt.src='@playthings'
const playRects=[[25,25,365,382],[395,22,438,382],[888,56,335,346],[22,442,374,350],[404,450,440,330],[877,412,342,410],[3,840,418,412],[422,825,413,372],[835,931,416,201]]
function prop(i,x,y,w,angle=0){
 const [u,v,a,b]=playRects[i]
 c.save();c.translate(x,y);c.rotate(angle);c.drawImage(playArt,u,v,a,b,-w/2,-w*b/a/2,w,w*b/a);c.restore()
}
function setupPlay(r){
 if(edition>=130){
  r.instrument=street().homeVoice??0
  r.gaps=street().homeGaps?.slice()??(street().homeTune||[]).map(()=>360)
 }
 if(edition>=119)r.lines=clone(street().drawing||[])
 Object.assign(r,{looks:[{},{},{}],sky:0,weather:0,rainbow:0,wet:0,plant:0,seed:1,grow:0,
  pour:0,duck:0,fly:0,pillow:0,jar:[],mixing:0,ready:false,mess:[],music:false,notes:edition>=125?[...(street().homeTune||[])]:[],song:[],beat:0,
  scrubs:[],twinkle:0,auto:0,clean:0})
}
const mouthY=[-8,-19,-36]
function playItems(r){
 const set=[[7,490,78,130],[8,656,78,142],[6,1451,340,135]]
 if(r.zone!==1)set.push([4,122,214,170])
 if(r.zone===1)set.push([2,1440,624,133])
 if(r.zone!==1)set.push([2,145,619,155],[1,375,623,191])
 if(r.zone!==3)set.push([0,r.duck?740+155*Math.sin(r.age*.002):977,521+9*Math.sin(r.age*.005),118])
 if(r.zone!==1)set.push([3,1350,590,163])
 if(r.plant===3&&r.zone!==1)set.push([5,145,427,132])
 return set
}
function musicKey(x,y){
 if(edition>=287&&x>=150&&x<=1386&&y>=317&&y<=826)return limit(Math.floor((x-198)/142),0,7)
 return x>=200&&x<1336&&y>=335&&y<819?Math.floor((x-200)/142):-1}
function hitKey(r,k,record=true){
 if(k<0)return
 if(record){
  if(r.duet){
   const d=r.duet
   if(d.phase!=='answer'){d.phase='answer';d.keys=[]}
   d.keys.push(k)
   d.wait=980
   if(d.keys.length>8)d.keys.shift()
  }
  r.song=[]
  if(edition>=130)appendTone(r,k)
  else{r.notes.push(k);r.notes=r.notes.slice(-24)}
 }
 r.key=k;r.glow=370
 playMallet(k,r.instrument);burst(270+142*k,378,'♪',4)
}
function playDown(r,x,y){
 if(r.paper)return paperDown(r,x,y)
 if(!r.music&&dist(x-1015,y-114)<105)return 'art'
 if(r.music){
  if(edition>=130){
   if(r.favorites){
    const j=Math.round((x-342)/426)+3*Math.round((y-391)/286)
    if(j>=0&&j<(street().favorites?.length||0)&&Math.abs(x-342-j%3*426)<194&&Math.abs(y-391-Math.floor(j/3)*286)<123){
     drag.tuneIndex=j;return 'restoreSong'
    }
    return 'closeSongs'
   }
   if(dist(x-279,y-899)<77)return 'changeInstrument'
   if(dist(x-431,y-899)<71&&r.notes.length)return 'saveFavorite'
   if(dist(x-580,y-899)<71&&street().favorites?.length)return 'openSongs'
  }
  if(edition>=133&&dist(x-273,y-229)<106)return 'duet'
  if(edition>=133&&!r.notes.length&&street().lastTune&&dist(x-965,y-900)<72)return 'undoTune'
  if(edition>=125&&r.notes.length&&dist(x-1181,y-899)<86)return 'giftTune'
  const k=musicKey(x,y)
  if(k>=0){drag.note=k;hitKey(r,k);return 'keys'}
  if(dist(x-750,y-900)<90)return 'listen'
  if(dist(x-965,y-900)<70)return 'erase'
  return edition<287||dist(x-1330,y-235)<84?'leaveMusic':'musicBlank'
 }
 if(r.zone===1&&dist(x-464,y-154)<49)return 'door'
 if(r.zone===1&&dist(x-1220,y-470)<185)return 'jar'
 for(const [i,u,v,w] of playItems(r).reverse()){
  if(dist(u-x,v-y)<w*.55+11){drag.item=i;return 'prop'}
 }
 if(r.night&&dist(x-767,y-222)<200)return 'stars'
 if(r.zone!==3&&dist(x-768,y-320)<165)return 'tickle'
}
function mouthHeight(r){if(edition>=270&&(r.who!==2||styleState().fit<0))return -32;return edition>=50&&r.who===2&&styleState().fit>=0?-52:mouthY[r.who]}
function mouthSpot(r){
 return r.zone===3?[1243,433+mouthHeight(r)*.68]:[768,392+mouthHeight(r)]
}
function brushAt(r,x,y,n){
 const [u,v]=mouthSpot(r)
 if(dist(x-u,(y-v)*1.32)>(edition>=287?139:110))return false
 if(r.teeth===1){r.teeth=0;r.twinkle=0}
 r.teeth=Math.min(1,r.teeth+n/415)
 r.scrubs.push({x:limit(x-u,-44,44),y:limit(y-v,-10,10),t:800})
 r.scrubs=r.scrubs.slice(-18)
 return true
}
function playMove(r,p,x,y,d){
 if(p.task==='flutter'){r.target=[x,y];return true}
 if(p.task==='ink'){tracePaper(r,x,y);return true}
 if(p.task==='keys'){
  const k=musicKey(x,y)
  if(k!==p.note){
   if(k>=0&&p.note>=0){
    const dir=Math.sign(k-p.note)
    for(let j=p.note+dir;j!==k;j+=dir){
     if(edition>=130)appendTone(r,j,true)
     else r.notes.push(j)
     if(edition>=127)playMallet(j,r.instrument)
    }
   }
   p.note=k;hitKey(r,k)
  }
  return true
 }
 if(!p.moved)return false
 if(p.task==='jar'){
  if(dist(x-1220,y-470)<180)p.spin=(p.spin||0)+d
  return true
 }
 if(p.task==='tickle'){
  if(d>2){r.jump=450;r.hug=450}
  return true
 }
 if(p.task==='brush'||p.task==='cloth'){
  const n=Math.max(1,Math.ceil(d/22))
  for(let i=1;i<=n;i++){
   const a=p.x+(x-p.x)*i/n,b=p.y+(y-p.y)*i/n
   if(p.task==='brush'){
    if(!p.finished&&brushAt(r,a,b,d/n)){
     p.hit=true;r.hug=r.jump=0;r.chew=0;r.peek=0;r.auto=0
     if(r.teeth>=1)p.finished=true
    }
   }else{
    const before=r.mess.length
    r.mess=r.mess.filter(m=>dist(m.x-a,m.y-b)>112)
    if(before!==r.mess.length)p.wiped=true
    const [u,v]=mouthSpot(r)
    if(dist(a-u,b-v)<187){r.looks[r.who].stain=null;r.wet=0;p.face=true}
   }
  }
  return p.task==='brush'
 }
 return false
}
function finishScrub(r){
 if(r.teeth>=1){
  r.twinkle=1370;r.looks[r.who].stain=null
  burst(...mouthSpot(r),'✦',4);talk(234,true)
 }else talk(r.teeth<.45?232:233)
}
function waterPot(r){
 if(r.plant===3)return
 r.plant++;r.grow=690
 talk([245,247,247,248][r.plant],true)
 if(r.plant===3)burst(144,430,'♥',8)
}
function addFruit(r,k){
 if(r.ready||r.jar.length>=5)r.jar=[]
 r.ready=false;r.mixing=0;r.jar.push(k);talk(phrase[k],true)
}
function drinkColor(r){
 const colors={1:[240,74,97],2:[255,207,51],3:[118,82,206],4:[255,250,232],10:[134,66,38]}
 return 'rgb('+[0,1,2].map(j=>Math.round(r.jar.reduce((s,k)=>s+colors[k][j],0)/r.jar.length)).join(',')+')'
}
function playUp(r,p){
 const {task,x,y,moved,item}=p
 const near=(u,v,w)=>dist(u-x,v-y)<w
 const look=r.looks[r.who]
 if(task==='art'){if(edition>=119)talk(562,true);r.paper=true;r.lines??=[];r.ink??=0;return true}
 if(r.paper){paperUp(r,p);return true}
 if(task==='musicBlank')return true
 if(edition>=130&&r.music&&tuneUp(r,p))return true
 if(edition>=125&&edition<130&&['keys','erase'].includes(task)){
  street().homeTune=task==='erase'?[]:r.notes.slice(-24);save()
 }
 if(task==='giftTune'){
  if(edition>=142)rememberPlace('tune')
  street().giftTune=r.notes.slice(-24)
  if(edition>=130){street().giftGaps=r.gaps.slice();street().giftVoice=r.instrument}
  save()
  openIce();seasideStart(tasting);tasting.fromHouse=true;startBand(tasting,true);return true
 }
 if(task==='keys')return true
 if(task==='leaveMusic'){r.music=false;r.song=[];return true}
 if(task==='erase'){r.notes=[];r.song=[];return true}
 if(task==='listen'){r.song=r.notes.length?[...r.notes]:[0,0,4,4,5,5,4,3,3,2,2,1,1,0];r.beat=680;talk(264,true);return true}
 if(task==='brush'){
  r.hug=r.jump=0
  if(!moved){
   r.peek=0;r.chew=0
   if(r.teeth>=1)r.teeth=0
   r.auto=880;talk(232,true)
  }else if(p.hit)finishScrub(r)
  else if(edition>=287&&dist(x-mouthSpot(r)[0],y-mouthSpot(r)[1])<200){
   r.peek=r.chew=0;r.auto=880;talk(232,true)
  }
  return true
 }
 if(task==='cloth'){
  if(!moved){r.mess=[];look.stain=null;r.wet=0}
  if(p.wiped&&!p.face){if(!r.mess.length)talk(231,true);return true}
 }
 if(task==='tickle'){
  if(moved){r.hug=900;talk(242,true)}
  else if(look.hat!==undefined||look.glasses){delete look.hat;look.glasses=false;burst(770,285,'✦',4)}
  else if(r.zone===2){nestBubbles(r,768,456,6);talk(226,true)}
  else {r.zone=2;talk(225,true)}
  return true
 }
 if(task==='pal'){r.auto=r.twinkle=r.wet=0;r.scrubs=[]}
 if(task==='snack'){
  const k=pantryItems()[p.slot]
  if(moved&&near(1220,470,210)&&k!==5&&k!==6){addFruit(r,k);return true}
  if(moved&&y<240&&x>542&&x<970){look.hat=10+k;talk(phrase[k],true);return true}
  if(moved&&near(1440,624,127)&&k<=3){r.seed=k;r.plant=1;r.zone=0;talk(245,true);return true}
 }
 if(task==='jar'){
  if(r.mixing>0)return true
  if(!r.jar.length){addFruit(r,4);return true}
  if(!r.ready){
   r.mixing=(p.spin||0)>220?540:1070;talk(258,true);return true
  }
  if(!moved||near(768,395,238)){
   const k=r.jar.includes(2)?2:r.jar.includes(3)?3:r.jar.includes(10)?10:1
   const line=k===2?259:k===3?261:260
   if(edition>=47){
    const color=drinkColor(r)
    mouthful(r,r.jar.every(v=>v===4)?4:k,{color,line})
    look.stain=color
   }else{
    look.stain=drinkColor(r);r.meal=k;r.chew=3200;r.jump=640
    talk(line,true)
   }
  }else{
   for(let i=0;i<12;i++)r.mess.push({x:limit(x+Math.sin(i*3)*103,50,1486),y:limit(y+Math.sin(i*7)*54,170,687),col:drinkColor(r)})
   r.mess=r.mess.slice(-48);talk(262,true)
  }
  r.jar=[];r.ready=false;return true
 }
 if(task!=='prop')return false
 const head=r.zone===3?near(1243,347,188):near(768,261,180)
 if(item===6){r.music=true;talk(263,true);if(edition>=127)playMallet(2)}
 if(item===7||item===8){
  const who=moved&&x<650&&y>715?Math.min(2,Math.floor(x/214)):r.who
  const a=r.looks[who]
  if(item===7)a.hat=a.hat===7?undefined:7
  else a.glasses=!a.glasses
  burst(...mouthSpot(r),'♥',4);talk(item===7?253:254,true)
 }
 if(item===0){
  if(moved&&head){look.hat=0;r.duck=0;talk(244,true)}
  else{if(look.hat===0)delete look.hat;r.zone=2;r.night=false;r.duck=1;r.fly=860;nestBubbles(r,x,482,5);talk(243,true)}
 }
 if(item===3){
  r.pillow=1080;r.peek=0
  if(moved&&!near(1276,552,226)){r.zone=0;r.jump=1500;r.hug=1100;talk(255,true);burst(765,282,'✦',10)}
  else{r.zone=3;talk(256,true)}
 }
 if(item===4){
  r.rainbow=0;r.nextWater=0
  if(moved&&near(145,535,190)&&r.zone!==1){r.sky=1;waterPot(r)}
  else r.sky=(r.sky+1)%3
  r.weather=4600
  if(!r.sky){r.rainbow=4600;talk(265,true)}
  else talk(248+r.sky,true)
  if(r.sky===1&&r.zone!==1&&r.plant>0&&r.plant<3)r.nextWater=1300
 }
 if(item===1){
  r.pour=1300;r.wet=0
  if(moved&&(head||near(768,411,221))){
   r.wet=1820;r.foam=0;r.balls=[];r.jump=620;talk(252,true)
  }else waterPot(r)
 }
 if(item===2){
  if(r.zone===1)r.zone=0
  if(r.plant===3){look.hat=5;r.plant=0;talk(266,true)}
  else if(!r.plant)waterPot(r)
  else {r.pour=1100;waterPot(r)}
 }
 if(item===5){
  r.plant=0
  if(moved&&head){look.hat=5;talk(266,true)}
  else if(moved&&near(768,408,200)){if(edition>=47)mouthful(r,r.seed);else{r.meal=r.seed;r.chew=3300;talk(phrase[r.seed],true)}}
  else{r.zone=1;r.pour=0;addFruit(r,r.seed)}
 }
 return true
}
function playTick(r,dt){
 if(!dt)return
 for(const k of ['rainbow','weather','wet','pour','fly','pillow','grow','twinkle','glow'])r[k]=Math.max(0,(r[k]||0)-dt)
 if(r.sky===1&&r.weather&&r.nextWater>0){
  r.nextWater-=dt
  if(r.nextWater<=0&&r.plant&&r.plant<3){waterPot(r);r.nextWater=1480}
 }
 if(r.mixing>0){
  r.mixing-=dt
  if(r.mixing<=0){r.ready=true;burst(1220,400,'✦',5)}
 }
 if(r.auto>0){
  r.auto-=dt
  const [x,y]=mouthSpot(r)
  if(r.teeth<1)brushAt(r,x+43*Math.sin(r.auto*.026),y,dt*.49)
  if(r.auto<=0){r.teeth=1;finishScrub(r)}
 }
 r.scrubs=r.scrubs.filter(b=>(b.t-=dt)>0)
 if(r.music&&r.duet&&dt)duetTick(r,dt)
 if(edition>=130&&r.music&&r.song.length){
  if(!dt||(!audio.paused&&!audio.ended&&(lastId===264||lastId===598)))return
  r.beat-=dt
  while(r.beat<=0&&r.song.length){
   hitKey(r,r.song.shift(),false)
   r.beat+=r.gaps[r.notes.length-r.song.length]??360
  }
 }else if(r.music&&r.song.length){
  r.beat-=dt
  if(r.beat<=0){hitKey(r,r.song.shift(),false);r.beat=360}
 }
}
function brushingTool(x,y){
 c.save();c.translate(x,y);c.rotate(.52);c.scale(.61,.61)
 nestTools('brush',5,22);c.restore()
}
function facePlay(r,bed){
 const look=r.looks[r.who],m=mouthHeight(r)
 c.save()
 if(bed)c.scale(.68,.68)
 if(!r.chew){
  if(look.hat!==undefined){
   const k=look.hat
   if(k>=10)sprite(k-10,0,-206,138)
   else prop(k,0,k===7?-182:-215,k===7?267:144,.09*Math.sin(r.age*.005))
  }
  if(look.glasses&&!(bed&&r.night))prop(8,0,edition>=270?-74:[-47,-60,-69][r.who],edition>=270?213:253)
  if(look.stain)for(let i=-4;i<=4;i++)oval(i*10,m+10+Math.cos(i)*4,10,6,look.stain)
 }
 if(edition>=273&&!bed&&!r.chew&&(r.auto>0||drag?.task==='brush'&&r.scrubs.length||r.twinkle>0)){
  c.save();c.translate(0,m)
  rr(-45,-13,90,31,15,'#813e42')
  rr(-39,-9,78,20,10,r.teeth>=1||r.twinkle?'#fffefa':'#ffeab8')
  for(let j=-1;j<=1;j++)chairLine('M'+(j*18)+' -8 v5','#dab7a9',1.6)
  if(r.teeth>0&&r.teeth<1)rr(-38,-8,76*r.teeth,17,8,'#fffefa')
  c.restore()
 }
 for(const b of r.scrubs)bubbleDot(b.x,m+b.y-22*(1-b.t/800),Math.min(13,b.t*.036))
 if(r.auto>0)brushingTool(31*Math.sin(r.auto*.026),m)
 if(r.twinkle>0)for(let i of [-1,1])label('✦',i*61,m+2,26+12*Math.sin(r.twinkle*.018),'#fffbb9')
 c.restore()
}
function playJar(r,x,y){
 c.save();c.translate(x+(r.mixing>0?Math.sin(r.age*.058)*8:0),y)
 shadow(0,166,140)
 rr(-108,71,216,95,30,'#13766c')
 rr(-108,62,216,92,30,'#50cdc0','#fff4c6',6)
 rr(62,-97,91,124,35,'#abdee8','#fff9e2',10)
 rr(83,-73,47,74,16,'#488582')
 rr(-110,-152,220,227,35,'#c4edf5','#fffdf0',9)
 if(r.jar.length){
  const h=54+27*r.jar.length
  if(r.ready||r.mixing>0)rr(-101,66-h,202,h,24,drinkColor(r))
  if(!r.ready)r.jar.forEach((k,i)=>{
   const t=r.mixing>0?r.age*.019+i*4:0
   sprite(k,r.mixing>0?65*Math.sin(t):i%2?48:-42,r.mixing>0?-45+58*Math.cos(t):20-69*Math.floor(i/2),79)
  })
  if(r.ready)for(let i=0;i<9;i++)oval(-80+20*i,76-h+5*Math.sin(i),12,9,'#fff3db')
 }else label('+',0,-32,84,'#53a9b3')
 rr(-114,-161,228,24,12,'#fffde9');rr(-89,-131,13,143,7,'#ffffff73')
 chip(0,107,36,r.ready?'#fff6a8':'#ff8468');label(r.ready?'♥':'▶',0,109,37,'#fffdf5')
 c.restore()
}
function playProps(r){
 const t=r.age*.004,p=drag
 drawPaper(r,1015,114,.151)
 if(r.zone===1){
  chip(464,154,37);label('×',464,154,54)
  if(!(p?.task==='jar'&&p.moved&&r.ready))playJar(r,1220,470)
 }else if(r.plant){
  const h=[0,50,105,162][r.plant]-Math.sin(r.grow*.009)*9
  rr(136,594-h,17,h,9,'#439e53')
  for(let i of [-1,1])oval(145+23*i,607-h,28,14,'#75bc44')
  if(r.plant===2)prop(5,145,512,102)
 }
 if(r.rainbow>0){
  c.save();c.globalAlpha=Math.min(1,r.rainbow/900)
  ;['#ff7374','#ffc04f','#fff8b1','#59d8b0','#6bbfff','#bd94ff'].forEach((col,i)=>{
   c.beginPath();c.arc(993,215,155-15*i,Math.PI,Math.PI*2);c.strokeStyle=col;c.lineWidth=16;c.stroke()
  });c.restore()
 }
 if(r.weather&&r.sky)for(let i=0;i<43;i++){
  const x=44+(i*197)%1450,y=138+(r.age*(r.sky===1?.53:.12)+91*i)%514
  if(r.sky===1)rr(x,y,6,20,3,'#89e5ffca')
  else label('❄',x+12*Math.sin(t+i),y,25,'white')
 }
 if(r.pour&&(r.zone!==1||r.wet)){
  const x=r.wet?mouthSpot(r)[0]:145,y=r.wet?284:516
  prop(1,x+107,y-118,161,-.55)
  for(let i=0;i<12;i++)oval(x+23*Math.sin(i*5),y-86+(i*33+r.age*.38)%149,6,12,'#83e6ff')
 }
 for(const [i,u,v,w] of playItems(r)){
  if(p?.moved&&p.task==='prop'&&i===p.item||i===1&&r.pour)continue
  const y=v-(i===0?Math.abs(Math.sin(r.fly*.007))*r.fly*.23:0)
  if(i===5)sprite(r.seed,u,y,w)
  else if(i===3&&r.pillow&&r.zone!==3){
   const f=r.pillow/1080
   prop(3,768+582*f,y-263*Math.sin(f*pi),w+85*(1-f),f*5)
  }else prop(i,u,y,w,i===4||i===0?.09*Math.sin(t):0)
 }
 for(const m of r.mess){oval(m.x,m.y,30,15,m.col);oval(m.x-10,m.y-6,8,3,'#ffffff99')}
}
function playFront(r){
 const p=drag
 if(p?.moved&&p.task==='prop'){
  if(p.item===5)sprite(r.seed,p.x,p.y,151)
  else prop(p.item,p.x,p.y,176,-.12)
 }
 if(p?.moved&&p.task==='jar'&&r.ready){
  c.save();c.translate(p.x,p.y);c.scale(.62,.62);playJar(r,0,0);c.restore()
 }
 if(r.paper){paperScene(r);return}
 if(!r.music)return
 rr(0,0,1536,1024,0,'#3b22487a')
 rr(114,151,1308,817,85,'#fbe1af','#fff9ed',14)
 rr(171,323,1194,508,56,'#904825')
 if(edition>=133){
  chip(273,230,86,'#fff7d7')
  toy(r.who,273,230-(r.duet?10*Math.abs(Math.sin(r.age*.008)):0),183)
  oval(349,192,31,31,'#278b9a');label('♫',349,193,37,'white')
 }else toy(r.who,273,232,196)
 if(edition>=287)chip(1330,235,56,'#fff6db')
 label('×',1330,235,82)
 const palette=['#fd706b','#ff9149','#ffcb52','#93cb54','#42c6b0','#59bdf3','#8d93ed','#c980da']
 if(r.duet){
  const d=r.duet
  d.keys.forEach((k,i)=>{
   const x=480+i*87,y=257-k*8
   oval(x,y,31,31,i===d.step-1&&d.phase!=='answer'?'#fffbe8':'#edb570')
   oval(x,y,23,23,palette[k])
  })
  if(d.phase==='answer'&&!d.keys.length)label('♪  ♪  ♪',758,229,62,'#9865cd')
 }else r.notes.slice(-16).forEach((k,i)=>label('♪',435+52*i,267-9*k,47,palette[k]))
 palette.forEach((col,i)=>{
  const x=205+142*i,h=445-i*23,y=577-h/2+(r.glow&&r.key===i?14:0)
  rr(x,y+16,129,h,35,'#602b20')
  rr(x,y,129,h,35,col,'#fff0d9',4)
  for(let v of [y+42,y+h-42])oval(x+64,v,14,14,'#fff2ca')
  label('♪',x+64,y+h/2,r.glow&&r.key===i?95:52,'#fffbe5')
 })
 if(edition>=130)scoreTools(r)
 if(edition>=125&&r.notes.length)envelope(1181,899,.43)
 chip(750,899,54,'#42b49b');label('▶',750,901,51,'white')
 if(edition>=133&&!r.notes.length&&street().lastTune)icon('undo',965,899,48,'#43a5a3','white')
 else {chip(965,899,47,'#f18c6c');label('↺',965,896,60,'white')}
 if(r.favorites)favoriteScene()
}
const paintBox=['#f05265','#ff9343','#f9c72c','#3bbb8d','#4baff0','#915bc0','#74452e','#fffaf0']
function paperDown(r,x,y){
 if(edition>=186){
  const tool=studioDown(r,x,y)
  if(tool)return tool
 }
 if(y<144){
  if(edition>=119&&dist(x-981,y-69)<79&&r.lines.some(l=>l.dots.length))return 'sendDrawing'
  if(edition>=119&&dist(x-772,y-69)<68)return 'freshPaper'
  if(x>1280)return 'pin'
  if(x>1090)return 'undoInk'
  return 'edge'
 }
 if(y>826){drag.color=limit(Math.floor((x-54)/119),0,11);return 'color'}
 if(x<143||x>1393)return 'edge'
 r.lines.push({ink:r.ink,dots:[],...(edition>=186&&r.mode&&r.ink<7?{mode:r.mode}:{})})
 if(r.lines.length>150)r.lines.shift()
 tracePaper(r,x,y)
 return 'ink'
}
function tracePaper(r,x,y){
 const l=r.lines.at(-1)
 if(!l||x<143||x>1393||y<152||y>810)return
 const prev=l.dots.at(-1),u=x-768,v=y-481
 if(l.dots.length>=(l.ink>=8?24:280))return
 if(l.mode>=4&&prev){
  const length=dist(u-prev[0],v-prev[1])
  for(let step=85;step<=length&&l.dots.length<48;step+=85)
   l.dots.push([prev[0]+step*(u-prev[0])/length,prev[1]+step*(v-prev[1])/length])
  return
 }
 if(!prev||dist(u-prev[0],v-prev[1])>(l.ink>=8?103:5))l.dots.push([u,v])
}
function paperUp(r,p){
 if(edition>=186&&studioUp(r,p))return
 if(p.task==='pin'){r.paper=false;burst(1015,114,'✦',6);talk(edition>=119?567:16,true)}
 if(p.task==='sendDrawing'){
   if(edition>=142)rememberPlace('drawing')
  street().reply=clone(r.lines)
  save();openIce();seasideStart(tasting);tasting.fromHouse=true
  tasting.reply={age:0,closed:true}
  talk(563,true);return
 }
 if(p.task==='freshPaper'&&r.lines.length){
  r.beforeClear=r.lines;r.lines=[];talk(566,true)
 }
 if(p.task==='undoInk'){
  if(!r.lines.length&&r.beforeClear){r.lines=r.beforeClear;r.beforeClear=null}
  else r.lines.pop()
 }
 if(p.task==='color'){
  r.ink=p.color
  if(edition>=119&&p.color<8)talk(568+p.color,true)
  if(p.moved&&p.y<810&&p.y>152){r.lines.push({ink:r.ink,dots:[],...(edition>=186&&r.mode&&r.ink<7?{mode:r.mode}:{})});if(r.lines.length>150)r.lines.shift();tracePaper(r,p.x,p.y)}
 }
 if(edition>=119&&['ink','color','undoInk','freshPaper','pin'].includes(p.task)){
  street().drawing=r.lines.map(l=>({...l,dots:l.dots.map(([x,y])=>[Math.round(x),Math.round(y)])}))
  save()
 }
}
function printStamp(i,x,y,w){
 if(i===11)sprite(1,x,y,w)
 else prop([0,4,5][i-8],x,y,w)
}
function drawPaper(r,x,y,scale){
 c.save();c.translate(x,y);c.scale(scale,scale)
 rr(-662,-358,1324,732,48,'#a65a32')
 rr(-662,-370,1324,732,48,'#f9c581','#ffe2ab',12)
 rr(-632,-341,1264,682,33,paintBox[7]);c.clip()
 if(!r.lines?.length&&scale<1){
  for(let i=0;i<6;i++){
   c.beginPath();c.arc(0,256,483-62*i,Math.PI,Math.PI*2)
   c.strokeStyle=paintBox[i];c.lineWidth=64;c.stroke()
  }
  prop(4,-351,188,442);prop(4,348,194,442)
 }
 for(const {ink,dots,mode} of r.lines||[]){
  if(edition>=186&&mode&&dots.length){studioStroke(ink,dots,mode);continue}
  if(!dots.length)continue
  if(ink>=8){
   for(const pt of dots){
    if(r.live?.has(pt))continue
    printStamp(ink,pt[0],pt[1],131)
   }
   continue
  }
  c.beginPath();c.moveTo(...dots[0]);c.lineCap=c.lineJoin='round'
  for(const pt of dots)c.lineTo(...pt)
  c.strokeStyle=paintBox[ink];c.lineWidth=ink===7?94:32;c.stroke()
  if(dots.length===1)oval(...dots[0],c.lineWidth/2,c.lineWidth/2,paintBox[ink])
 }
 c.restore()
}
function paperScene(r){
 rr(0,0,1536,1024,0,'#55334294');drawPaper(edition>=186?studioFrame(r):r,768,481,1)
 if(edition>=186)studioTools(r)
 if(edition>=119){
  icon('plus',772,69,50)
  if(r.lines.some(l=>l.dots.length))envelope(981,69,.38)
 }
 chip(1180,64,47);label('↶',1180,66,62)
 chip(1370,64,51,'#2aaf8c');label('✓',1370,66,62,'white')
 rr(42,849,1452,158,62,'#ffe1ac')
 for(let i=0;i<12;i++){
  const x=113+i*119,y=r.ink===i?903:932
  chip(x,y,53,r.ink===i?'#fffbd5':'#fff1db')
  if(i<8){
   oval(x,y,43,43,paintBox[i])
   if(i===7)careMini(x,y)
   else oval(x-11,y-18,15,8,'#ffffff80')
  }else printStamp(i,x,y,87)
 }
 if(edition>=193&&r.exhibit){studioShow(r);return}
 if(drag?.task==='color'&&drag.moved){
  const {x,y,color}=drag
  if(color>=8)printStamp(color,x,y,131)
  else oval(x,y,29,29,paintBox[color])
 }
}
function careMini(x,y){
 c.save();c.translate(x,y);c.rotate(-.48)
 rr(-29,-16,58,32,8,'#f08697');rr(0,-16,29,32,6,'#52bbca');c.restore()
}

// Instrument notes overlap instead of replacing the English audio element's src.
const mallets=new Set(),malletBuffers=new Map()
function stopMallets(){
 for(const source of mallets)source.stop()
 mallets.clear()
}
function playMallet(k,kind=0){
 if(S.muted||S.paused||bell||document.hidden||$('family').open)return
 if(edition<127)return talk(267+k,true)
 unlockSounds()
 const ctx=soundContext
 if(!ctx||ctx.state!=='running')return talk(267+k,true)
 const t=ctx.currentTime
 const hz=[523.25,587.33,659.26,698.46,783.99,880,987.77,1046.5][k]
 if(!hz)return
 while(mallets.size>=10){
  const head=mallets.values().next().value
  head.stop();mallets.delete(head)
 }
 const id=ctx.sampleRate+':'+k+':'+kind
 if(!malletBuffers.has(id))malletBuffers.set(id,malletBuffer(ctx,hz,kind))
 const src=ctx.createBufferSource()
 src.buffer=malletBuffers.get(id);src.connect(ctx.destination)
 src.onended=()=>{mallets.delete(src);src.disconnect()}
 mallets.add(src);src.start(t)
}
function malletBuffer(ctx,hz,kind){
 const len=Math.ceil(ctx.sampleRate*.68)
 const buf=ctx.createBuffer(1,len,ctx.sampleRate),samples=buf.getChannelData(0)
 const tau=2*Math.PI*hz
 for(let i=0;i<len;i++){
  const u=i/ctx.sampleRate,phase=tau*u
  samples[i]=Math.min(1,u/.0025)*Math.min(1,(.68-u)/.04)*(
   .30*Math.sin(phase)*Math.exp(-5.3*u)+.09*Math.sin(phase*2)*Math.exp(-14*u)+
   .066*Math.sin(phase*3.98)*Math.exp(-30*u)+.035*Math.sin(phase*6.1)*Math.exp(-60*u))
  const env=Math.min(1,u/.003)*Math.min(1,(.68-u)/.06)
  if(kind===1)samples[i]=env*(.23*Math.sin(phase)*Math.exp(-3.6*u)+.083*Math.sin(phase*2.75)*Math.exp(-6*u)+.04*Math.sin(phase*4.08)*Math.exp(-13*u))
  if(kind===2)samples[i]=env*(.43*Math.sin(phase*.46+8*(1-Math.exp(-55*u)))*Math.exp(-11*u)+.13*Math.sin(phase*1.33)*Math.exp(-29*u))
 }
 return buf
}

function validateScores(a){
 const voice=n=>[0,1,2].includes(n)
 const gaps=(g,notes)=>Array.isArray(g)&&g.length===notes?.length&&g.every(n=>Number.isInteger(n)&&n>=0&&n<=1800)
 for(const key of ['home','gift']){
  if(!voice(a[key+'Voice']))delete a[key+'Voice']
  if(!gaps(a[key+'Gaps'],a[key+'Tune']))delete a[key+'Gaps']
 }
 if(a.lastTune&&(!voice(a.lastTune.voice)||!Array.isArray(a.lastTune.notes)||a.lastTune.notes.length>24||
  !a.lastTune.notes.every(n=>Number.isInteger(n)&&n>=0&&n<8)||!gaps(a.lastTune.gaps,a.lastTune.notes)))delete a.lastTune
 if(!Array.isArray(a.favorites)||a.favorites.length>6||!a.favorites.every(t=>t&&voice(t.voice)&&Array.isArray(t.notes)&&
   t.notes.length>0&&t.notes.length<=24&&t.notes.every(n=>Number.isInteger(n)&&n>=0&&n<8)&&gaps(t.gaps,t.notes)))delete a.favorites
}
function appendTone(r,k,slide=false){
 const time=now(),gap=r.stamp==null?360:Math.round(time-r.stamp)
 r.gaps.push(slide?74:gap<34&&r.notes.at(-1)!==k?0:limit(gap,65,1800))
 r.stamp=time
 r.notes.push(k)
 if(r.notes.length>24){r.notes.shift();r.gaps.shift()}
 r.gaps[0]=360
}
function storeTune(r){
 street().homeTune=r.notes.slice(-24)
 if(edition>=130){street().homeGaps=r.gaps.slice();street().homeVoice=r.instrument}
 save()
}
function tuneUp(r,p){
 const a=street()
 if(p.task!=='keys')r.duet=null
 switch(p.task){
 case 'duet':{
  const n=r.duetRound||0
  r.duetRound=(n+1)%3;r.song=[];r.stamp=null
  r.duet={phase:'lead',keys:[[0,2,4],[5,6,7],[2,1,0]][n],step:0,wait:420}
  talk([602,605,606][n],true,r.who)
  return true
 }
 case 'undoTune':{
  const t=a.lastTune;r.notes=t.notes.slice();r.instrument=t.voice;r.gaps=t.gaps.slice()
  r.stamp=null;delete a.lastTune;storeTune(r);talk(607,true);return true
 }
 case 'keys':storeTune(r);return true
 case 'erase':
  if(edition>=133&&r.notes.length)a.lastTune={notes:r.notes.slice(),gaps:r.gaps.slice(),voice:r.instrument}
  r.notes=[];r.gaps=[];r.song=[];r.stamp=null;storeTune(r);return true
 case 'changeInstrument':
  r.instrument=(r.instrument+1)%3;r.song=[];r.stamp=null
  storeTune(r);talk([601,599,600][r.instrument],true);playMallet(4,r.instrument);return true
 case 'saveFavorite':{
  const list=a.favorites??=[]
  const track={notes:r.notes.slice(),gaps:r.gaps.slice(),voice:r.instrument}
  if(JSON.stringify(list.at(-1))!==JSON.stringify(track)){
   list.push(track);if(list.length>6)list.shift();save()
  }
  r.song=[];r.stamp=null;burst(431,875,'♥',6);talk(596,true);return true
 }
 case 'openSongs':
  r.song=[];r.favorites=true;r.stamp=null;talk(597,true);return true
 case 'closeSongs':r.favorites=false;return true
 case 'restoreSong':{
  const track=a.favorites[p.tuneIndex]
  r.favorites=false;r.notes=track.notes.slice();r.instrument=track.voice;r.gaps=track.gaps.slice()
  r.song=r.notes.slice();r.beat=100;r.stamp=null;storeTune(r);talk(598,true);return true
 }
 case 'leaveMusic':case 'listen':case 'giftTune':r.stamp=null;break
 }
 return false
}
function littleInstrument(i,x,y){
 c.save();c.translate(x,y)
 if(!i){
  for(let j=0;j<4;j++)rr(-37+j*19,-35+j*5,16,70-j*10,7,shoreNotes[j])
 }else if(i===1){
  oval(0,-29,11,13,'#b56a24');oval(0,28,10,11,'#ac5e21')
  c.beginPath();c.moveTo(-36,23);c.bezierCurveTo(-21,9,-35,-30,0,-30)
  c.bezierCurveTo(35,-30,21,9,36,23);c.fillStyle='#ffc531';c.fill()
  rr(-38,19,76,9,4,'#d77b27');oval(-12,-12,5,10,'#fff6bf')
 }else{
  rr(-36,-22,72,45,11,'#eb7667');oval(0,22,36,9,'#bc5643')
  oval(0,-20,36,13,'#fff7cd')
  for(let j=-1;j<=1;j++)oval(j*21,6,6,6,'#ffd86c')
 }
 c.restore()
}
function scoreTools(r){
 chip(279,899,52);littleInstrument(r.instrument,279,899)
 if(r.notes.length)icon('heart',431,899,50,'#ef6d83','white')
 if(street().favorites?.length)icon('album',580,899,49)
}
function favoriteScene(){
 rr(0,133,1536,891,0,'#37304ba8')
 rr(100,187,1336,693,66,'#fff1cd','#fffdf2',12)
 street().favorites.forEach((s,i)=>{
  const x=342+i%3*426,y=391+Math.floor(i/3)*286
  rr(x-190,y-128,380,246,34,'#ffd798')
  rr(x-190,y-134,380,246,34,'#fffdf4','#ecb982',5)
  littleInstrument(s.voice,x,y-77)
  s.notes.forEach((k,j)=>{
   const u=x-147+(j%12)*26,v=y+15+Math.floor(j/12)*70-k*6
   oval(u,v,11,11,shoreNotes[k])
  })
 })
 icon('close',1390,201,44)
}

function duetTick(r,dt){
 const d=r.duet
 if(d.phase==='answer'){
  if(!d.keys.length||drag?.task==='keys')return
  d.wait-=dt
  if(d.wait<=0){d.phase='echo';d.step=0;d.wait=115}
  return
 }
 if(!audio.paused&&!audio.ended)return
 d.wait-=dt
 if(d.wait>0)return
 if(d.step<d.keys.length){
  hitKey(r,d.keys[d.step++],false);d.wait=425
  return
 }
 if(d.phase==='lead'){
  d.phase='answer';d.keys=[];d.step=0;r.stamp=null
  talk(603,true,r.who)
 }else{
  r.duet=null;r.stamp=null;burst(279,223,'♥',7);talk(604,true,r.who)
 }
}
