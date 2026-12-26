const stylePics=['@shops','@boutique','@dresses','@hand'].map(src=>{const img=new Image();img.src=src;return img})
const lacquer=['#ea354e','#ff89bf','#ff8334','#ffcf36','#35c99c','#459eec','#9569d8','#fffaf3']
const tips=[[352,460,-.73,83,90],[552,157,-.21,72,77],[751,80,0,77,81],[942,143,.16,69,78],[1096,289,.37,55,68]]
function freshStyle(){
 return {fit:-1,head:0,shades:false,pearls:false,ring:-1,nails:Array.from({length:5},()=>[-1,-1]),album:[]}
}
function styleState(){return street().style??=freshStyle()}
function checkStyle(s,photo=false){
 const valid=(v,n)=>Number.isInteger(v)&&v>=-1&&v<n
 if(!s||!valid(s.fit,6)||!valid(s.ring,6)||![0,1,2,3].includes(s.head)||
 ![s.shades,s.pearls].every(v=>typeof v==='boolean')||!Array.isArray(s.nails)||s.nails.length!==5||
 !s.nails.every(a=>Array.isArray(a)&&a.length===2&&valid(a[0],8)&&valid(a[1],6)))throw Error()
 if(s.pattern!==undefined&&![0,1,2].includes(s.pattern))throw Error()
 if(!photo){
  if(edition>=209)s.pattern??=0
  if(!Array.isArray(s.album)||s.album.length>6)throw Error()
  s.album.forEach(a=>checkStyle(a,true))
 }
}
function laneRelease(r,p){
 const {task,x,y,x0,y0,moved}=p
 const side=!!r.side
 if(edition>=52&&edition<57&&side&&(task==='toFarm'||task==='street'&&x0-x>100&&x0-x>Math.abs(y-y0)*1.17)){
  openFarm();return true
 }
 if(task==='turn'||task==='street'&&moved&&Math.abs(x-x0)>Math.max(100,Math.abs(y-y0)*1.17)){
  if(task==='turn'||(x>x0)===side){r.slide=(side?-1536:1536)+(task==='street'?limit(x-x0,-1536,1536):0);r.side=!side;talk(side?276:275,true)}
  return true
 }
 if(side&&y<655&&['friend','street','push'].includes(task)){
  if(task==='friend'){street().who=p.who;street().chosen=true}
  if(edition>=142)rememberPlace('street')
  if(edition>=57&&atFarmDoor(x)){
   openFarm();return true
  }
  if(edition>=67&&dist(x-274,y-567)<91){openSalon(true);startKitty(tasting);return true}
  if(edition>=73&&dist(x-1410,y-538)<123){openIce();return true}
  openSalon(x<768);return true
 }
 return false
}
function laneScene(r,p,dt){
 const side=!!r.side
 r.slide=(r.slide||0)*Math.exp(-dt*.015)
 if(Math.abs(r.slide)<1)r.slide=0
 let shift=r.slide
 if(p?.task==='street'&&p.moved&&Math.abs(p.x-p.x0)>Math.abs(p.y-p.y0))shift=limit(p.x-p.x0,side?0:-1536,side?1536:0)
 const offset=Math.round((side?-1536:0)+shift)
 c.drawImage(plazaPic,offset,0,1536,1024)
 if(offset)c.drawImage(stylePics[0],offset+1536,0,1536,1024)
 if(edition>=57&&offset)drawFarmDoor(r,p,offset+1536)
 else if(edition>=52&&edition<57&&side)farmArrow(r)
 if(edition>=67&&offset)streetKitty(r,offset+1536)
 if(edition>=73&&offset)iceCart(offset+1536,r.age)
 if(!offset)laneGlow(r,p)
 if(edition<57&&side&&p?.moved&&p.y<655&&p.task==='friend')oval(p.x<768?425:1120,609,110,22,'#fff6ac')
 const x=side?78:1458
 chip(x,488,59,'#fff4db');c.save();c.translate(x+6*Math.sin(r.age*.004),488);c.scale(side?-1:1,1)
 c.beginPath();c.moveTo(-14,-24);c.lineTo(14,0);c.lineTo(-14,24);c.strokeStyle='#148674';c.lineWidth=15;c.lineJoin=c.lineCap='round';c.stroke();c.restore()
 for(const i of [0,1])oval(751+i*34,673,11,11,i===Number(side)?'#0c8c80':'#fff9e0')
}
function openSalon(nails){
 if(edition>=209)styleState().pattern??=0
 styleState()
 tasting={salon:true,nails,age:0,color:1,sticker:-1,flash:0,twirl:0,recall:false,history:[]}
 fx=[];talk(nails?277:278,true);save()
}
function nailAt(x,y){
 return tips.findIndex(([a,b])=>dist(a-x,(b-y)*.86)<96)
}
function dressArt(k,x,y,w){
 if(k<0)return toy(2,x,y,w)
 c.drawImage(stylePics[2],k%3*512+11,k<3?3:515,484,505,x-w*.495,y-w*.465,w*.96,w*.975)
}
function crownAt(x,y,w){
 c.save();c.translate(x,y);c.scale(w/150,w/150)
 c.beginPath();c.moveTo(-63,31);c.lineTo(-76,-36);c.lineTo(-36,-5);c.lineTo(0,-53);c.lineTo(36,-5);c.lineTo(76,-36);c.lineTo(63,31);c.closePath()
 c.fillStyle='#ffce45';c.fill();c.strokeStyle='#d78726';c.lineWidth=6;c.stroke()
 rr(-67,22,134,14,7,'#ffed92')
 for(const j of [-1,0,1])oval(j*71,j?-35:-52,10,10,'#fff2a1')
 label('♥',0,3,36,'#eb4566');c.restore()
}
function styledDoll(x,y,w,s=styleState()){
 if(edition>=271&&s.fit<0)return walkingPal(2,x,y,w,'',false,s)
 dressArt(s.fit,x,y,w)
 c.save();c.translate(x,y);c.scale(w/500,w/500)
 if(s.head===1)crownAt(0,-210,155)
 if(s.head===2)prop(7,0,-232,224)
 if(s.head===3)prop(5,0,-209,117)
 if(s.shades)prop(8,0,s.fit<0?-46:-73,228)
 if(s.pearls)for(let j=-6;j<=6;j++){
  const a=j*10,b=(s.fit<0?35:14)-j*j*.81
  oval(a,b,8,8,'#e8ae69');oval(a,b-2,7,7,'#fff9eb')
 }
 c.restore()
}
function styleSticker(k,x,y,w){
 if(k===3){sprite(1,x,y,w);return}
 if(k===2){
  for(let j=0;j<5;j++)oval(x+w*.26*Math.cos(j*1.257),y+w*.26*Math.sin(j*1.257),w*.195,w*.195,'#fff9e1')
  oval(x,y,w*.18,w*.18,'#ffb12c');return
 }
 if(k===5){
  for(let j=-1;j<=1;j++)rr(x-w*.37,y+j*w*.23-w*.065,w*.74,w*.13,w*.055,'#ffeffa')
  return
 }
 label(['♥','★','','','✦'][k],x,y,w,k===0?'#ff375d':k===1?'#ffdd57':'white')
 if(k===4)label('✦',x+w*.23,y-w*.23,w*.41,'#fffaaa')
}
function polishBottle(i,x,y,w=1){
 c.save();c.translate(x,y);c.scale(w,w)
 rr(-20,-56,40,43,10,'#ac613c')
 rr(-17,-58,34,46,8,'#f8c46d')
 rr(-9,-54,7,39,3,'#fff3ac')
 rr(-42,-18,84,72,23,'#ffffff','#dbad96',3)
 rr(-37,-12,74,61,19,lacquer[i])
 rr(-27,-4,11,29,6,'#ffffffa8')
 oval(9,40,17,3,'#ffffff59');c.restore()
}
function salonDown(r,x,y){
 if(dist(x-310,y-69)<62)return 'styleExit'
 if(r.parlor)return parlorDown(r.parlor,x,y)
 if(r.gelato)return iceDown(r,x,y)
 if(r.kitty)return kittyDown(r,x,y)
 if(edition>=196&&!r.recall&&dist(x-445,y-76)<65)return 'parlor'
 if(edition>=209&&r.nails&&!r.recall&&dist(x-370,y-913)<70)return 'pattern'
 if(edition>=67&&!r.recall&&dist(x-1116,y-80)<77)return 'kitty'
 if(dist(x-1444,y-81)<72)return 'styleSwitch'
 if(dist(x-1279,y-78)<66)return 'revertStyle'
 if(r.recall){
  if(x>205&&x<1330&&y>193&&y<850){
   drag.slot=limit(Math.floor((x-205)/375),0,2)+3*Number(y>=517)
   return 'restoreLook'
  }
  return 'dismiss'
 }
 if(dist(x-1435,y-927)<75)return 'photo'
 if(dist(x-1240,y-927)<75)return 'gallery'
 if(r.nails){
  if(x<261&&y>143&&y<797){
   drag.pick=limit(Math.floor((y-143)/164),0,3)*2+Number(x>137)
   return 'polish'
  }
  if(x>1241&&y>169&&y<661){
   drag.pick=limit(Math.floor((y-169)/164),0,2)*2+Number(x>1384)
   return 'sticker'
  }
  if(dist(x-145,y-915)<102)return 'cotton'
  if(dist(x-1370,y-752)<98)return 'allTips'
  if(dist(x-922,y-389)<99)return 'ring'
  drag.painted=new Set()
  return 'polishing'
 }
 if(y>785&&x<1143){
  drag.pick=limit(Math.floor((x-12)/164)-1,-1,5);return 'outfit'
 }
 if(x<475&&y>240&&y<384){drag.pick=1;return 'wear'}
 if(x<475&&y>=384&&y<562){drag.pick=4;return 'wear'}
 if(x>1060&&y>240&&y<384){drag.pick=2;return 'wear'}
 if(x>1060&&y>=384&&y<562){drag.pick=5;return 'wear'}
 if(x<450&&y>=562){drag.pick=3;return 'wear'}
 if(x>1100&&y>=562)return 'surprise'
 return 'dance'
}
function styleRemember(r){
 const {album,...state}=styleState()
 r.history.push(clone(state))
 if(r.history.length>24)r.history.shift()
}
function changeTip(r,i,erase=false){
 if(i<0)return
 const s=styleState(),a=s.nails[i]
 if(erase)s.nails[i]=[-1,-1]
 else if(r.sticker>=0)a[1]=r.sticker
 else a[0]=r.color
 const [x,y]=tips[i];burst(x,y,'✦',4)
}
function salonMove(r,p,x,y){
 if(r.parlor)return parlorMove(r.parlor,p,x,y)
 if(r.gelato)return iceMove(r,p,x,y)
 if(r.kitty)return kittyMove(r,p,x,y)
 if(p.task!=='polishing'||!p.moved)return
 const n=Math.ceil(dist(x-p.x,y-p.y)/28)
 for(let i=1;i<=n;i++){
  const j=nailAt(p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
  if(j<0||p.painted.has(j))continue
  if(!p.painted.size)styleRemember(r)
  p.painted.add(j);changeTip(r,j)
 }
}
function salonUp(r,p){
 const {x,y,task,moved,pick}=p,s=styleState()
 if(task==='styleExit'){toPlaza(false);if(edition<142)tasting.side=!r.fromHouse;save();return}
 if(task==='parlor')return startParlor(r)
 if(r.parlor)return parlorUp(r,p)
 if(task==='pattern'){
  styleRemember(r);s.pattern=((s.pattern||0)+1)%3
  if(s.pattern&&s.nails.every(n=>n[0]<0))for(const n of s.nails)n[0]=r.color
  talk(s.pattern?746+s.pattern:231,true);save();return
 }
 if(task==='kitty'){if(edition>=142)r.catOrigin=r.nails;return startKitty(r)}
 if(r.gelato)return iceUp(r,p)
 if(r.kitty)return kittyUp(r,p)
 if(task==='styleSwitch'){openSalon(!r.nails);return}
 if(task==='revertStyle'){
  if(r.history.length)Object.assign(s,r.history.pop())
  r.recall=false;save();return
 }
 if(task==='photo'){
  const {album,...record}=s
  album.unshift(clone(record));if(album.length>6)album.pop()
  r.flash=480;talk(299,true);save();return
 }
 if(task==='gallery'){r.recall=true;return}
 if(r.recall){
  if(task==='restoreLook'&&s.album[p.slot]){
   styleRemember(r);Object.assign(s,clone(s.album[p.slot]));talk(302,true);save()
  }
  r.recall=false;return
 }
 if(task==='polish'||task==='sticker'){
  r.sticker=task==='polish'?-1:pick
  if(task==='polish')r.color=pick
  talk((task==='polish'?279:287)+pick,true)
  if(moved&&nailAt(x,y)>=0){styleRemember(r);changeTip(r,nailAt(x,y))}
 }else if(task==='polishing'){
  if(!moved&&nailAt(x,y)>=0){styleRemember(r);changeTip(r,nailAt(x,y))}
  if(p.painted.size||nailAt(x,y)>=0)talk(r.sticker<0?279+r.color:287+r.sticker)
 }else if(task==='cotton'){
  if(moved&&nailAt(x,y)<0)return
  styleRemember(r)
  if(moved)changeTip(r,nailAt(x,y),true)
  else {if(edition>=209)s.pattern=0;s.nails=freshStyle().nails;s.ring=-1}
  talk(231,true)
 }else if(task==='allTips'){
  styleRemember(r)
  for(let i=0;i<5;i++)changeTip(r,i)
  talk(303,true)
 }else if(task==='ring'){
  styleRemember(r);s.ring=(s.ring+2)%7-1;talk(304,true)
 }else if(task==='dance'){
  r.twirl=1400;burst(768,400,'♥',9);talk(302,true)
 }else if(['wear','outfit','surprise'].includes(task)){
  if(moved&&dist(x-768,(y-421)*.74)>337)return
  styleRemember(r)
  if(task==='outfit'){s.fit=pick;talk(pick<0?302:293+pick,true)}
  else if(task==='surprise'){
   s.fit=(s.fit+1+Math.floor(Math.random()*5))%6;s.head=Math.floor(Math.random()*4)
   s.pearls=Math.random()<.5;s.shades=Math.random()<.5;talk(302,true)
  }else{
   if(pick===4)s.shades=!s.shades
   else if(pick===5)s.pearls=!s.pearls
   else s.head=s.head===pick?0:pick
   talk([0,300,253,266,254,301][pick],true)
  }
  r.twirl=710;burst(768,345,'✦',7)
 }
 save()
}
function drawTips(r,s){
 c.drawImage(stylePics[3],0,0,1536,1024)
 tips.forEach(([x,y,angle,w,h],i)=>{
  const [paint,sticker]=s.nails[i]
  c.save();c.translate(x,y);c.rotate(angle)
  if(paint>=0){
   rr(-w/2,-h/2,w,h,Math.min(w,h)*.38,lacquer[paint],'#94414466',2)
   c.save();c.clip()
   if(edition>=209)parlorPattern(s.pattern,w)
   const gloss=c.createLinearGradient(-w*.5,0,w*.5,0)
   gloss.addColorStop(0,'#7d1b4726');gloss.addColorStop(.44,'#ffffff55');gloss.addColorStop(1,'#8b1c420f')
   rr(-w/2,-h/2,w,h,0,gloss);c.restore()
   oval(-w*.21,-h*.29,w*.12,h*.055,'#ffffffb0')
  }
  if(sticker>=0)styleSticker(sticker,0,2,w*.71)
  c.restore()
 })
 for(let i=0;i<8;i++){
  const x=74+125*(i%2),y=226+164*Math.floor(i/2)
  if(r.color===i&&r.sticker<0)chip(x,y,62,'#fff1af')
  polishBottle(i,x,y)
 }
 for(let i=0;i<6;i++){
  const x=1319+130*(i%2),y=251+164*Math.floor(i/2)
  chip(x,y,56,r.sticker===i?'#ffcc73':['#fff0df','#80bfda','#8ed6be','#fff8e5','#a18adf','#72acc9'][i])
  styleSticker(i,x,y,75)
 }
 if(edition>=209){chip(370,913,63);c.save();c.translate(370,913);rr(-35,-42,70,84,26,lacquer[r.color]);c.clip();parlorPattern(s.pattern===1?2:1,70);c.restore()}
 chip(145,915,81)
 c.save();c.translate(145,915);c.scale(.73,.73);careTool('wipe',0,0,-.13);c.restore()
 chip(1370,752,71,'#fff5d9')
 for(let i=-2;i<=2;i++)rr(1359+i*23,716+Math.abs(i)*11,19,70-Math.abs(i)*12,9,lacquer[r.color])
 c.save();c.translate(922,389);c.rotate(.10)
 rr(-86,-16,172,32,12,'#e8a23e','#b97424',4);rr(-82,-12,164,9,5,'#ffe799')
 chip(0,0,43,'#f9d65d');if(s.ring<0)oval(0,0,25,25,'#9eece7');else styleSticker(s.ring,0,0,54)
 c.restore()
 if(drag?.moved){
  if(drag.task==='polish')polishBottle(drag.pick,drag.x,drag.y-48,.75)
  if(drag.task==='sticker')styleSticker(drag.pick,drag.x,drag.y,79)
  if(drag.task==='cotton')careTool('wipe',drag.x,drag.y)
 }
}
function drawBoutique(r,s){
 c.drawImage(stylePics[1],0,0,1536,1024)
 const t=r.twirl*.008
 shadow(768,718,254)
 c.save();c.translate(768,438-24*Math.abs(Math.sin(t)));c.rotate(Math.sin(t)*.105)
 styledDoll(0,0,563,s);c.restore()
 rr(12,812,1146,196,65,'#fff4d9da','#fffaf0',6)
 for(let i=-1;i<6;i++){
  const x=94+(i+1)*164
  if(i===s.fit)chip(x,907,81,'#ffcf83')
  dressArt(i,x,902,174)
 }
 chip(277,659,70,'#fff4db');prop(5,277,656,106)
 chip(1252,659,70,'#ffe991');label('✦',1252,658,83,'#f47753')
 for(const [x,y] of [[361,305],[261,465],[1188,299],[1290,455]])label('✦',x+52,y-29,26+5*Math.cos(r.age*.005),'#fff9b9')
 if(drag?.moved){
  const {x,y,pick}=drag
  if(drag.task==='outfit')dressArt(pick,x,y,206)
  if(drag.task==='wear'){
   if(pick===1)crownAt(x,y,158)
   else if(pick===5)for(let i=-6;i<=6;i++)oval(x+i*11,y-i*i,9,9,'#fffbdd')
   else prop(pick===3?5:pick===4?8:7,x,y,143)
  }
 }
}
function salonScene(r,dt){
 const s=styleState()
 r.age+=dt;r.flash=Math.max(0,r.flash-dt);r.twirl=Math.max(0,r.twirl-dt)
 if(r.gelato)return iceScene(r,dt)
 if(r.kitty)return kittyScene(r,dt)
 if(r.parlor)return parlorScene(r.parlor,dt)
 if(r.nails)drawTips(r,s)
 else drawBoutique(r,s)
 if(edition>=196&&!r.recall){chip(445,76,58,'#ffe0ac');parlorIcon(0,445,76,1)}
 if(edition>=67){chip(1116,80,63);kittyPose(0,1116,80,113)}
 chip(1444,81,58)
 if(r.nails)crownAt(1444,82,84)
 else polishBottle(1,1444,80,.77)
 icon('undo',1279,78,52)
 chip(1240,927,64);rr(1205,893,73,65,9,'#f48d87')
 label('♥',1240,925,44,'#fff9d5')
 if(s.album.length){oval(1283,887,22,22,'#168874');label(s.album.length,1283,887,29,'white')}
 chip(1435,927,66);rr(1393,897,84,57,12,'#239b9a');rr(1411,886,41,18,6,'#239b9a')
 oval(1435,925,22,22,'#fff8d8');oval(1435,925,15,15,'#394561')
 if(r.flash>0){c.save();c.globalAlpha=r.flash/600;rr(0,0,1536,1024,0,'#fffde8');c.restore()}
 if(r.recall){
  rr(0,0,1536,1024,0,'#361832a6')
  rr(174,157,1188,728,68,'#ffdbad','#fffcdf',12)
  for(let i=0;i<6;i++){
   const x=391+375*(i%3),y=i<3?350:685,photo=s.album[i]
   rr(x-164,y-150,328,301,42,'#fff7e6')
   if(photo){
    styledDoll(x,y-30,235,photo)
    photo.nails.forEach(([color,k],j)=>{
     const a=x+(j-2)*53
     rr(a-21,y+86,42,49,17,lacquer[color]||'#ffc7ae')
     if(edition>=209&&color>=0&&photo.pattern){c.save();c.clip();c.translate(a,y+110);parlorPattern(photo.pattern,42);c.restore()}
     if(k>=0)styleSticker(k,a,y+109,32)
    })
   }else label('♡',x,y,106,'#f3d9be')
  }
  label('×',1410,173,76,'white')
 }
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}
function homeDoll(r,bed){
 const s=styleState(),look=r.looks[2]
 styledDoll(0,0,bed?360:531,{...s,head:bed||look.hat!==undefined?0:s.head,shades:!bed&&!look.glasses&&s.shades})
}
function partyDress(pose,w){
 const s=styleState()
 if(pose<0)return styledDoll(0,0,w,s)
 if(s.fit<0)return dollPose(pose,0,0,w)
 // Keep the outfit and line up the expression at the face, leaving the neckline free.
 styledDoll(0,0,w,{...s,shades:false})
 c.save();c.scale(w/500,w/500)
 c.beginPath();c.ellipse(3,-69,93,54,0,0,pi*2)
 if(pose===4){c.moveTo(27,-26);c.ellipse(4,-26,23,35,0,0,pi*2)}
 c.clip()
 dollPose(pose,3,-12,498)
 c.restore()
}
