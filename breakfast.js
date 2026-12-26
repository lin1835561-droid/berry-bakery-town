// One shared table, with a separate cup and a distinct voice for each friend.
function validMorning(list){
 return Array.isArray(list)&&list.length===3&&list.every(d=>d===null||d&&Number.isInteger(d.level)&&d.level>=1&&d.level<=4&&
  Array.isArray(d.fruit)&&d.fruit.length<=6&&d.fruit.every(k=>[1,2,3].includes(k))&&typeof d.mixed==='boolean'&&typeof d.ice==='boolean')
}
function morningEntry(r){
 if(r.visit){
  const v=r.visit
  if(v.tab==='guest'&&!v.flight&&!v.zoom&&!v.reward)return [941,83]
  return
 }
 if(r.nest&&!r.paper&&!r.music&&!r.mail&&r.zone!==1)return [460,72]
 if(edition>=250&&r.plaza&&!r.rail&&!r.slide)return [484,79]
}
const morningX=i=>322+446*i
const milkToolX=k=>151+k*185
function morningCup(){return {level:0,fruit:[],mixed:false,ice:false,melt:0,turn:0}}
function morningStart(r){
 const who=r.visit?.host??1
 const a=r.breakfast={who,origin:r.visit?'朋友客厅':r.plaza?'街道':'家中',age:0,tool:0,cups:[morningCup(),morningCup(),morningCup()],sips:[0,0,0],faces:[null,null,null],
  spills:[],queue:[],want:0,asks:false,next:6500,utter:null,cycle:[1,0,2],toolFx:null}
 morningSay(a,who,edition>=250?843:801)
 if(edition>=250)morningLater(a,who,844,1800)
}
function morningSay(a,i,line){
 a.utter={i,line,t:a.age}
 talk(line,true,[2,0,1][i])
}
function morningLater(a,i,line,delay){a.queue.push({i,line,time:a.age+delay})}
function morningFace(a,i,act,ms=1850){a.faces[i]={act,until:a.age+ms}}
function morningRequest(a,i){
 a.asks=true;a.who=i;a.want=a.cycle[i];a.next=Infinity
 morningSay(a,i,828+a.want)
}
function morningNewAction(a){
 a.queue=[];a.demo=null;a.next=a.age+7600
}
function breakfastDown(r,x,y){
 const a=r.breakfast
 if(!a){
  const e=morningEntry(r)
  if(!e||dist(x-e[0],y-e[1])>61)return false
  drag.meal='open';return true
 }
 const near=(u,v,d=61)=>dist(x-u,y-v)<d
 const set=(meal,i)=>{drag.meal=meal;drag.seat=i;return true}
 if(near(1441,73))return set('exit')
 if(edition>=266&&!a.chat&&near(79,625,68))return set('hide')
 if(a.hide){
  if(near(175,73))return set('sound')
  if(near(301,73))return set('again')
  if(y>810){
   for(let k=1;k<=3;k++)if(near(morningX(k-1),905,99))return set('pickFruit',k)
  }
  if(y>350&&y<=810)return set('lift',limit(Math.round((x-322)/446),0,2))
  return set('idle')
 }
 if(edition>=251&&conversationDown(a,x,y))return set('chat')
 if(near(175,73,54))return set('sound')
 if(near(301,73))return set('again')
 if(a.toast)return set('idle')
 if(edition>=245&&near(455,73))return set('ask')
 if(edition>=247&&near(615,73))return set('demo')
 if(edition>=248&&near(768,73))return set('toast')
 if(edition>=248&&near(923,73))return set('party')
 if(edition>=249&&near(1080,73))return set('save')
 if(edition>=249&&near(1240,73))return set('restore')
 const k=[236,239,240,241,242,243,238].findIndex((v,j)=>edition>=v&&near(milkToolX(j),906,91))
 if(k>=0){drag.utensil=k;return set('tool')}
 if(near(1435,904,78))return set('reset')
 if(a.asks&&near(morningX(a.who)+147,231,78))return set('request',a.who)
 if(edition>=238&&a.spills.some(s=>near(s.x,s.y,103)))return set('wipe')
 const i=limit(Math.round((x-322)/446),0,2)
 if(y<498)return set('pal',i)
 if(near(morningX(i),633,159)){drag.utensil=a.tool;return set('cup',i)}
 return set('table',i)
}
function breakfastMove(a,p,x,y){
 if(!a||!p.moved)return
 if(p.utensil===4&&p.meal==='cup'){
  const u=morningX(p.seat)
  if(dist(x-u,y-625)<174){
   const d=Math.atan2(y-625,x-u)-Math.atan2(p.y-625,p.x-u)
   p.arc=(p.arc||0)+Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))
   a.cups[p.seat].turn=p.arc
  }
 }
 if(p.utensil===6||p.meal==='wipe'){
  const n=a.spills.length
  a.spills=a.spills.filter(s=>dist(s.x-x,s.y-y)>111)
  if(a.spills.length<n)p.cleaned=true
 }
}
function milkSpill(a,i,x,y){
 a.spills.push({x:limit(x,105,1431),y:limit(y,556,755),color:milkColor(a.cups[i])})
 a.spills=a.spills.slice(-4);morningFace(a,i,'wind');morningSay(a,i,807)
 morningLater(a,i,808,1720)
}
function milkColor(d){
 if(!d.mixed&&edition>=242)return '#fff8e9'
 if(d.fruit.includes(3))return '#bea2e9'
 if(d.fruit.includes(1))return '#ffacba'
 if(d.fruit.includes(2))return '#ffe485'
 return '#fff8e9'
}
function morningAdd(a,i,k,arc=0){
 const d=a.cups[i],x=morningX(i)
 a.toolFx={i,k,t:a.age}
 if(k===0){
  if(d.level===4&&edition>=238){milkSpill(a,i,x+161,737);return}
  d.level=edition>=237?Math.min(4,d.level+2):4
  morningSay(a,i,802)
  if(edition>=237)morningLater(a,i,d.level===4?806:805,1630)
 }else if(k<=3){
  if(d.fruit.length>=6)d.fruit.shift()
  d.fruit.push([0,1,3,2][k]);d.mixed=edition<242
  morningSay(a,i,[0,810,813,816][k])
  if(d.level&&d.mixed&&k!==3)morningLater(a,i,k===1?811:814,1460)
 }else if(k===4){
  d.mixed=true;d.turn=0;morningSay(a,i,arc>5?820:819)
  morningLater(a,i,821,1600)
  if(d.level&&d.fruit.length&&!d.fruit.includes(2))morningLater(a,i,d.fruit.includes(3)?814:811,3220)
 }else if(k===5){
  d.ice=true;d.melt=a.age+14000;morningSay(a,i,822)
 }else{a.spills=[];morningSay(a,i,809)}
 burst(x,585,'✦',3)
}
function morningDrink(a,i,group=false){
 const d=a.cups[i]
 if(!d.level){if(!group)morningSay(a,i,edition>=237&&a.sips[i]?804:801);return}
 const sour=d.fruit.includes(2),purple=d.fruit.includes(3),berry=d.fruit.includes(1)
 const reply=sour?817:d.ice?823:purple?815:berry?812:803
 const answered=a.asks&&a.who===i
 const match=answered&&(a.want===0?!d.fruit.length:d.fruit.includes(a.want===1?1:3))
 if(answered){
  a.asks=false;a.cycle[i]=(a.cycle[i]+1)%3;a.next=a.age+8500
 }
 const delay=edition>=246&&answered&&!match&&!group?1500:0
 d.sip={start:a.age+delay,reply,group,match,sour,act:sour?'sour':d.ice?'cold':berry||purple?'love':'smile'}
 if(delay){morningSay(a,i,831);morningLater(a,i,832,1350);d.sip.start+=1220}
 a.sips[i]++
}
function breakfastUp(r,p){
 if(!r)return
 if(p.meal==='open'){morningStart(r);return}
 const a=r.breakfast
 if(!a||p.meal==='idle')return
 const {meal,seat:i,x,y,moved,utensil:k}=p
 if(edition>=251&&meal==='chat')return conversationUp(a,p)
 if(edition>=251&&a.chat&&!['sound','again'].includes(meal))closeTalk(a)
 if(meal==='exit'){
  r.breakfast=null;audio.pause();fx=[]
  if(edition>=250)talk(845,true,2)
  return
 }
 if(meal==='sound'){S.muted=!S.muted;audio.pause();save();return}
 if(meal==='again'){
  if(a.utter){
   morningSay(a,a.utter.i,a.utter.line)
   a.next=a.age+7200
   for(const q of a.queue)q.time+=1800
  }
  return
 }
 if(meal==='hide'||meal==='pickFruit'||meal==='lift'){
  if(edition>=267&&meal==='pickFruit'&&moved){
   if(y>=390&&y<800&&x>147&&x<1430){
    morningNewAction(a)
    const to=limit(Math.round((x-322)/446),0,2)
    const first=Math.floor(Math.random()*3)
    a.hide={k:i,from:to,to,start:a.age,open:[false,false,false],found:false,
     guesses:[first,(first+1)%3,(first+2)%3],due:a.age+3100}
    morningSay(a,to,868+i)
   }
   return
  }
  playHide(a,meal,i);return
 }
 if(meal==='reset'){morningStart(r);return}
 if(a.cups.some(d=>d.sip))return
 morningNewAction(a)
 const j=limit(Math.round((x-322)/446),0,2)
 if(meal==='ask'||meal==='request'){morningRequest(a,meal==='ask'?(a.who+1)%3:i);return}
 if(meal==='demo'){
  a.demo={t:a.age,i:a.who,k:a.asks?a.want:0}
  morningSay(a,a.who,834);morningLater(a,a.who,835,1470);morningLater(a,a.who,836,3380);return
 }
 if(meal==='toast'){a.toast={start:a.age};morningSay(a,1,837);return}
 if(meal==='party'){
  if(a.cups.some(d=>d.level)){
   morningSay(a,0,839);a.cups.forEach((d,l)=>morningDrink(a,l,true))
  }else morningSay(a,a.who,801)
  return
 }
 if(meal==='save'||meal==='restore'){
  const list=street().morning??=[null,null,null],d=a.cups[a.who]
  if(meal==='save'&&d.level){
   list[a.who]={level:d.level,fruit:d.fruit.slice(),mixed:d.mixed,ice:d.ice}
   save();morningSay(a,a.who,840);burst(1080,72,'♥',6)
  }else if(meal==='restore'&&list[a.who]){
   a.cups[a.who]={...morningCup(),...clone(list[a.who]),melt:a.age+14000}
   morningSay(a,a.who,842);burst(morningX(a.who),600,'♥',6)
  }else morningSay(a,a.who,d.level?841:801)
  return
 }
 if(meal==='wipe'||p.cleaned){
  if(!moved)a.spills=a.spills.filter(s=>dist(s.x-x,s.y-y)>111)
  morningSay(a,a.who,a.spills.length?808:809);return
 }
 if(meal==='pal'){
  if(!a.asks)a.who=i
  morningDrink(a,i);return
 }
 if(meal==='tool'){
  a.tool=k
  if(!moved){morningSay(a,a.who,[802,810,813,816,819,822,808][k]);return}
 }
 if(meal==='cup'&&moved&&y<490&&k!==4){if(!a.asks)a.who=i;morningDrink(a,i);return}
 if(meal==='cup'&&edition>=244&&moved&&i!==j&&y<800){
  const from=a.cups[i],to=a.cups[j]
  if(!from.level){morningSay(a,i,801);return}
  if(from.level>=2&&!to.level){
   const half=Math.floor(from.level/2)
   a.cups[j]={...clone(from),level:half,turn:0};from.level-=half
   a.share={i,j,t:a.age};morningSay(a,i,826);morningLater(a,j,827,1680)
  }else morningSay(a,i,825)
  return
 }
 if(meal==='table'){
  if(edition>=238&&a.tool===0)milkSpill(a,j,x,y)
  else if(a.tool===6){a.spills=[];morningSay(a,j,809)}
  return
 }
 if(meal==='cup'||meal==='tool'){
  const to=meal==='tool'?j:i
  if(meal==='tool'&&y>790)return
  if(!a.asks)a.who=to
  morningAdd(a,to,k,p.arc)
 }
}
function morningTick(a,dt){
 a.age+=dt
 const now=a.age
 const game=a.hide
 if(game?.guesses&&!game.found&&now>=game.due){
  revealFruit(a,game,game.guesses.shift())
  game.due=now+1730
 }
 const quiet=S.muted||audio.ended||audio.paused||now-(a.utter?.t||0)>4200
 if(quiet&&dt&&a.queue.length&&now>=a.queue[0].time){
  const q=a.queue.shift();morningSay(a,q.i,q.line)
 }
 if(a.demo&&now-a.demo.t>=4250)a.demo=null
 if(a.toast){
  const t=now-a.toast.start
  if(t>=1290&&!a.toast.clink){
   a.toast.clink=true;morningSay(a,0,838);burst(768,395,'✦',10)
  }
  if(t>=2670)a.toast=null
 }
 a.cups.forEach((d,i)=>{
  if(d.sip){
   const s=d.sip,time=now-s.start
   if(time>=550&&!s.done){
    s.done=true;d.level=Math.max(0,d.level-2)
    if(!d.level){d.fruit=[];d.ice=false;d.mixed=false}
    morningFace(a,i,s.act,2300)
    burst(morningX(i),348,s.sour?'✦':'♥',5)
    if(!s.group){
     morningSay(a,i,s.reply)
     if(edition>=246&&s.match)morningLater(a,i,833,1650)
     else if(s.sour)morningLater(a,(i+1)%3,818,1630)
     else if(edition>=237&&!d.level)morningLater(a,i,804,2050)
    }
   }
   if(time>1160)d.sip=null
  }else if(d.ice&&now>d.melt){
   d.ice=false
   if(quiet&&!a.queue.length&&!drag&&now-(a.utter?.t||0)>2300)morningSay(a,i,824)
  }
 })
 if(!a.hide&&!a.chat&&!S.quiet&&edition>=245&&quiet&&!a.asks&&!drag&&!a.queue.length&&!a.toast&&!a.demo&&now>a.next&&now-(a.utter?.t||0)>3000)morningRequest(a,a.who)
}
function morningTool(k,x,y,z=1,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z)
 if(k===0){
  rr(-41,-37,82,101,17,'#fdf9e9','#674857',5)
  rr(-41,-33,82,29,8,'#76cee2')
  chairLine('M-39 -35 L-12 -69 H29 L40 -35Z','#674857',5,'#daf4f8')
  rr(-17,-78,50,17,6,'#4d9dcc','#674857',4)
  oval(0,28,24,24,'#8dd7e1');artPetal(5,0,27,.4,'#fffaf2')
 }else if(k<4)sprite([0,1,3,2][k],0,0,122)
 else if(k===4){
  c.rotate(.4);rr(-9,-29,18,106,9,'#317496');rr(-6,-25,9,96,5,'#92cfe1')
  oval(0,-34,28,39,'#4089a6');oval(-3,-37,23,32,'#b1e3ee');oval(-7,-44,10,14,'#f4fbfe')
 }else if(k===5){
  c.rotate(-.24);rr(-44,-44,88,88,21,'#78cbe9','#4084b2',5)
  rr(-38,-40,67,66,16,'#c6effc');rr(-29,-33,42,13,7,'white');oval(14,9,9,9,'#fff9f2')
 }else parlorIcon(9,0,0,1.36)
 c.restore()
}
function morningGlass(d,i,x,y,z=1,tilt=0,t=0,stir=0){
 c.save();c.translate(x,y);c.rotate(tilt);c.scale(z,z)
 const color=['#ee7281','#159e98','#9377cc'][i]
 rr(53,-49,82,107,32,'#fff2cf',color,17)
 rr(-96,-96,192,205,43,'#cef4f8',color,8)
 c.save();c.clip()
 if(d.level){
  const level=88-d.level*42
  rr(-96,level,192,228,0,milkColor(d))
  oval(0,level,95,13,'#fffdf3')
  for(let j=0;j<5;j++)oval(-69+33*j,level+Math.sin(t*4+j)*6,5,5,'#fffaf0')
 }
 d.fruit.forEach((k,j)=>{
  const a=j*2.4+stir
  sprite(k,Math.cos(a)*(36+j*6),Math.max(-58,51-d.level*24)+Math.sin(a)*22,d.mixed?34:67)
 })
 if(d.ice)morningTool(5,-26,48-d.level*29,.72*limit((d.melt-t*1000)/3200,.1,1),t*.6)
 rr(-78,-68,14,127,8,'#ffffffad')
 c.restore()
 rr(-103,-104,206,21,10,'#fff9ec',color,6)
 rr(-75,97,150,17,8,color)
 c.restore()
}
function morningBadge(x,y,k){
 chip(x,y,54,'#fff6dd')
 if(k===0)morningGlass({...morningCup(),level:3},1,x-5,y,.33)
 if(k===1)label('↻',x,y,55,'#217771')
 if(k===2){rr(x-34,y-27,68,48,16,'#26a6a3');oval(x-23,y+28,7,7,'#26a6a3');label('?',x,y-1,43,'white')}
 if(k===3){oval(x,y,35,35,'#ffab4b');label('▶',x+3,y,34,'white')}
 if(k===4){morningGlass(morningCup(),0,x-20,y,.2,.38);morningGlass(morningCup(),1,x+18,y,.2,-.38)}
 if(k===5)parlorIcon(15,x,y,.79)
 if(k===6)artPetal(5,x,y,.85,'#f25276')
 if(k===7){rr(x-31,y-31,62,62,12,'#468fa3');artPetal(5,x,y,.59,'#fff1bf')}
}
function breakfastLayer(r,dt){
 const a=r.breakfast
 if(!a){
  const pos=morningEntry(r)
  if(pos)morningBadge(...pos,0)
  return
 }
 morningTick(a,dt)
 const t=a.age/1000,p=drag?.task==='breakfast'?drag:null
 c.save()
 c.drawImage(juiceArt,0,0,1536,1024)
 rr(0,0,1536,1024,0,'#fff2ca38')
 for(let i=0;i<3;i++){
  const x=morningX(i),face=a.faces[i],act=face&&a.age<face.until?face.act:''
  const blind=edition>=267&&a.hide&&(p?.meal==='pickFruit'&&p.moved||a.hide.guesses&&a.age-a.hide.start<2110)
  const speaking=a.utter?.i===i&&a.age-a.utter.t<1300&&!S.muted&&!audio.paused
  const look=street().parlor?.looks[i]||chairLook()
  chairPortrait(i,look,x+(act==='cold'?5*Math.sin(t*50):0),311,.505,t,blind?'sleepy':act||(speaking&&Math.sin(t*24)>0?'wind':''),false,p?limit((p.x-x)/42,-8,8):0)
  if(a.asks&&a.who===i){
   chip(x+147,231,63,'#fff8db');morningTool(a.want,x+147,231,.65)
   oval(x+104,293,10,10,'#fffeef')
  }
  if(speaking)for(let h=0;h<3;h++)rr(x-167+h*14,295-10*Math.sin(18*t+h),8,33+10*Math.sin(18*t+h),4,'#147b82')
 }
 rr(0,461,1536,566,0,'#bd6b4d')
 for(let j=0;j<6;j++)rr(0,469+j*96,1536,91,5,j%2?'#efac76':'#f4bc85')
 for(let i=0;i<3;i++){
  const x=morningX(i)
  oval(x,719,168,44,a.who===i?'#fff4b4':'#ffdec2')
  oval(x,719,141,33,'#ae593f40')
 }
 for(const s of a.spills){
  oval(s.x,s.y,80,32,s.color);oval(s.x-26,s.y-19,42,27,s.color);oval(s.x+61,s.y+33,19,10,s.color)
 }
 const holding=p?.moved&&p.meal==='cup'&&p.utensil!==4
 for(let i=0;i<3;i++){
  const d=a.cups[i],x=morningX(i),fx=a.toolFx?.i===i?a.toolFx:null,u=fx?(a.age-fx.t)/1000:4
  const sip=d.sip?Math.sin(pi*limit((a.age-d.sip.start)/1160,0,1)):0
  const up=a.toast?Math.sin(pi*limit((a.age-a.toast.start)/2670,0,1)):0
  const pull=holding&&p.seat===i
  const px=pull?p.x:x+(768-x)*up*.67,py=pull?p.y-41:633-232*sip-175*up
  const turn=fx?.k===4&&u<1.8?u*10:d.turn
  if(sip>0||up>0){
   for(const side of [-1,1])oval(px+side*63,py+34,30,36,['#ffdbb5','#cf8351','#fff4de'][i])
  }
  morningGlass(d,i,px,py,1-sip*.39-up*.32,-sip*.45+(1-i)*.34*up,t,turn)
  if(!sip&&!up&&!pull&&u<1.2){
   if(fx.k===0){
    chairLine('M'+(x+35)+' 468 Q'+x+' 481 '+x+' 561','#fffaf0',16)
    morningTool(0,x+119,450,.93,-1.18)
   }else if(fx.k===4)morningTool(4,x+24*Math.sin(turn),491,.93,2.92+.28*Math.sin(turn))
  }
 }
 if(a.share&&a.age-a.share.t<1050){
  const {i,j,t:start}=a.share,u=(a.age-start)/1050
  oval(morningX(i)+(j-i)*446*u,560-104*Math.sin(pi*u),20,26,'#fff6db')
 }
 rr(26,803,1484,195,67,'#fff0c7','#d28055',8)
 ;[236,239,240,241,242,243,238].forEach((v,k)=>{
  if(edition<v)return
  const x=milkToolX(k)
  chip(x,906,78,k===a.tool?'#9fe7d6':'#fffaf1')
  morningTool(k,x,906)
 })
 morningBadge(1435,904,1)
 icon('gear',60,60);icon(S.muted?'off':'sound',175,73,49)
 chip(301,73,53);label('♪',301,72,58,'#227e77')
 if(!a.hide)[245,247,248,248,249,249].forEach((v,k)=>{
  if(edition>=v)morningBadge([455,615,768,923,1080,1240][k],73,k+2)
 })
 if(!a.hide&&edition>=249&&street().morning?.[a.who])oval(1274,111,11,11,'#e75276')
 chip(1441,73,54);label('×',1441,73,65,'#21776e')
 if(edition>=266&&!a.chat){
  if(a.hide)drawHide(a,p)
  chip(79,625,58,'#fff5cc')
  if(a.hide)label('↩',79,625,66,'#16756e')
  else{
   morningTool(1,78,637,.56)
   hidingCup(79,604+6*Math.sin(t*3),0,.33)
  }
  if(a.hide){c.restore();return}
 }
 if(a.demo){
  const {i,k}=a.demo,u=limit((a.age-a.demo.t-880)/1920,0,1)
  const x=milkToolX(k)*(1-u)+morningX(i)*u,y=906-342*u-105*Math.sin(u*pi)
  c.save();c.globalAlpha=.82;chip(x,y,74,'#ffed94')
  morningTool(k,x,y,.9,k?0:-u*1.2)
  oval(x+42,y+53,35,26,'#ffa98f');rr(x+12,y,24,55,12,'#ffc8a6');c.restore()
 }
 if(p?.moved&&p.meal==='tool')morningTool(p.utensil,p.x,p.y-63,1.12)
 if(p?.moved&&p.meal==='cup'&&p.utensil===4)morningTool(4,p.x,p.y-65,1.1,pi)
 if(edition>=251)drawConversation(a)
 c.restore()
}

// Each lid carries its fruit along a curved path. Only the revealed fruit goes into a drink.
function playHide(a,meal,i){
 const h=a.hide
 if(a.toast||a.cups.some(d=>d.sip))return
 if(meal==='hide'&&h){
  a.hide=null;morningNewAction(a);audio.pause();return
 }
 if(meal!=='lift'){
  morningNewAction(a);a.asks=false
  const from=Math.floor(Math.random()*3),to=(from+1+Math.floor(Math.random()*2))%3
  const k=meal==='pickFruit'?i:1
  a.hide={k,from,to,start:a.age,open:[false,false,false],found:false}
  morningSay(a,from,868+k)
  morningLater(a,from,872,1900)
  return
 }
 if(!h||(h.guesses?!h.found:a.age-h.start<4200))return
 if(h.found){
  if(i===h.to){
   a.hide=null;morningNewAction(a);a.who=i;morningAdd(a,i,h.k)
  }
  return
 }
 revealFruit(a,h,i)
}
function revealFruit(a,h,i){
 if(h.open[i])return
 h.open[i]=a.age;morningNewAction(a)
 h.found=i===h.to
 morningFace(a,i,h.found?'laugh':'wind')
 morningSay(a,i,h.found?874:873)
 if(h.found){
  burst(morningX(i),540,'✦',9)
  morningLater(a,i,876,1550)
  morningLater(a,i,875,3250)
 }
}
function hidingCup(x,y,i,z=1){
 c.save();c.translate(x,y);c.scale(z,z)
 const edge='#703e48',color=['#ff8490','#52c9c0','#ffc757'][i]
 chairLine('M-119 63 L-90 -72 Q-86 -99 -59 -99 H59 Q86 -99 90 -72 L119 63Z',edge,7,color)
 oval(0,-94,79,13,'#fff2cb',edge,6)
 rr(-132,46,264,35,17,'#fff4d7',edge,7)
 rr(-80,-71,16,63,8,'#ffffff75')
 oval(0,-11,45,45,'#fff5d8')
 label(['♥','★','♪'][i],0,-12,59,edge)
 c.restore()
}
function drawHide(a,p){
 const h=a.hide,t=a.age-h.start
 const ease=u=>(1-Math.cos(pi*limit(u,0,1)))/2
 const slide=ease((t-2250)/1950),arc=h.guesses?0:Math.sin(pi*slide)
 chip(768,74,66,'#fff2cb')
 label(h.found?'♥':'?',862,71,68,h.found?'#ee5474':'#703e48')
 morningTool(h.k,768,74,.93)
 rr(0,459,1536,565,0,'#cb794e')
 rr(8,469,1520,548,38,'#f7c690')
 rr(22,794,1492,212,68,'#fff1c9','#c37955',8)
 for(let i=0;i<3;i++){
  const x=morningX(i)
  oval(x,700,169,50,'#fff7df');oval(x,701,141,32,'#dda06c')
  chip(x,901,79,h.k===i+1?'#a2e8d5':'#fffdf3')
  morningTool(i+1,x,901)
 }
 for(const id of h.guesses?[0,1,2]:[3-h.from-h.to,h.from,h.to]){
  const dest=id===h.from?h.to:id===h.to?h.from:id
  const x=morningX(id)+(dest-id)*446*slide
  const y=618+(id===h.from?-132:id===h.to?94:0)*arc
  const lift=h.open[dest]?ease((a.age-h.open[dest])/340):1-ease((t-1400)/700)
  if(id===h.from&&lift>.05){
   if(h.found)chip(x,652,85,'#fffbd7')
   morningTool(h.k,x,652+(h.found?9*Math.sin(t*.006):0),1.14)
   if(h.found)label('↓',x+111,649,69,'#16756e')
  }
  hidingCup(x-111*lift,y-112*lift,id,1-.50*lift)
  if(edition>=267&&p?.meal==='pickFruit'&&p.moved){
   if(Math.abs(p.x-x)<195&&p.y<800)oval(x,723,62,10,'#239d84')
  }else if(h.guesses&&!h.found&&t>2100&&h.guesses[0]===dest)label('↓',x,455+8*Math.sin(t*.01),70,'#137067')
  else if(!h.guesses&&t>=4200&&!h.open[dest]&&!h.found)label('?',x+100,y-90+7*Math.sin(t*.005),60,'#743848')
 }
 if(edition>=274&&!S.quiet&&!p&&t>6100&&!h.guesses&&!h.found&&t%5600<1900){
  const u=ease((t%5600)/1900),x=morningX(h.k-1)+(768-morningX(h.k-1))*u
  c.save();c.globalAlpha=.72;morningTool(h.k,x,905-290*u,.83)
  oval(x+27,951-290*u,29,24,'#ffbb86');rr(x+7,900-290*u,19,53,9,'#ffd4ac');c.restore()
 }
 if(edition>=267){
  if(p?.meal==='pickFruit'&&p.moved)morningTool(p.seat,p.x,p.y-56,1.14)
  else if(!h.guesses)for(let j=0;j<3;j++)label('↑',morningX(j)+128,886+10*Math.sin(t*.004),54,'#19766b')
 }
}
