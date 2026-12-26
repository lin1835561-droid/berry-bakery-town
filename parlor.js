// The chair belongs to the shop. Only hairstyles, color choices and snapshots persist.
function chairLook(){
 return {locks:Array.from({length:9},(_,i)=>[2,-1,0,0,0,0]),bows:[-1,-1],flowers:[-1,-1],cat:false,scarf:-1}
}
function chairBook(){
 return street().parlor??={looks:[chairLook(),chairLook(),chairLook()],favorites:[-1,-1,-1],album:[]}
}
function validParlor(b){
 const num=(v,n,min=0)=>Number.isInteger(v)&&v>=min&&v<=n
 const list=(a,n,fn)=>Array.isArray(a)&&a.length===n&&a.every(fn)
 const tint=v=>num(v,7,-1)
 const valid=a=>a&&list(a.locks,9,l=>list(l,6,(v,i)=>i===0?num(v,4):i===1?tint(v):num(v,1)))&&list(a.bows,2,tint)&&list(a.flowers,2,tint)&&typeof a.cat==='boolean'&&tint(a.scarf)
 return list(b.looks,3,valid)&&list(b.favorites,3,tint)&&Array.isArray(b.album)&&b.album.length<=6&&b.album.every(p=>p&&num(p.id,3)&&(p.id===3?list(p.look,3,valid):valid(p.look)))
}
function startParlor(r){
 chairBook()
 r.parlor={id:0,age:0,tool:0,color:1,undo:[],flies:[],bubbles:[],action:'',until:0,next:5200}
 talk(721,true)
}
function parlorPattern(k,w){
 if(!k)return
 c.save();c.scale(w/70,w/70)
 if(k===1){c.rotate(-.65);for(let i=-3;i<=3;i++)rr(-80,i*18,160,7,3,'#fff9dfce')}
 else for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)oval(i*21+j%2*10,j*19,5,5,'#fff9df')
 c.restore()
}
const chairTools=Array.from({length:16},(_,i)=>[i<8?106+i%2*158:1272+i%2*158,224+Math.floor(i%8/2)*160,i<13?196+i:[219,224,225][i-13]])
function chairState(a){return chairBook().looks[a.id]}
function chairReact(a,action,line,ms=1300){
 a.action=action;a.until=a.age+ms;a.next=a.age+6700
 if(line)talk(line,true,[2,0,1][a.id])
}
function chairSwitch(a,id){
 Object.assign(a,{id,lost:0,beard:false,undo:[],bubbles:[],flies:[],wish:null,action:'',until:0,next:a.age+4800,game:false})
 const fav=chairBook().favorites[id]
 if(edition>=221&&fav>=0){a.color=fav;chairReact(a,'love',772)}
 else talk([721,751,753][id],true)
}
function chairRemember(a){
 a.undo.push({look:clone(chairState(a)),beard:a.beard})
 if(a.undo.length>22)a.undo.shift()
}
function chairWish(a){
 if(edition===219&&a.id===2){a.next=Infinity;chairReact(a,"ear",754);return}
 const f=chairBook().favorites[a.id]
 const kind=edition>=222&&a.id===1?0:edition>=223&&a.id===2?10:7
 const color=edition>=221&&f>=0?f:[1,5,3][a.id]
 a.wish={kind,color};a.next=Infinity
 talk(kind===0?773:kind===10?775:edition>=221&&f>=0?771:[767,768,769][a.id],true,[2,0,1][a.id])
}
function chairPhoto(a,group){
 const book=chairBook(),photo=group?{id:3,look:clone(book.looks)}:{id:a.id,look:clone(chairState(a))}
 book.album.unshift(photo);book.album.length=Math.min(6,book.album.length)
 a.flash=a.age+460;talk(group?780:749,true,[2,0,1][a.id]);save()
}
function parlorDown(a,x,y){
 const near=(u,v,r=68)=>dist(x-u,y-v)<r
 if(near(1440,72))return 'chairExit'
 if(a.gallery){
  drag.slot=chairBook().album.findIndex((_,i)=>Math.abs(x-344-i%3*424)<191&&Math.abs(y-343-Math.floor(i/3)*373)<166)
  return 'chairRecall'
 }
 if(a.group)return 'chairFinish'
 if(near(452,72))return 'chairUndo'
 for(let i=0;i<3&&edition>=211;i++)if((i!==2||edition>=212)&&near(620+i*152,72)){drag.guest=i;return 'chairPick'}
 if(edition>=210&&near(1080,72))return 'chairPhoto'
 if(edition>=210&&near(1240,72))return 'chairAlbum'
 if(a.wish&&near(1087,231,82))return 'chairAsk'
 if(edition>=218){
  drag.pop=a.bubbles.findIndex(b=>near(b.x,b.y,57))
  if(drag.pop>=0)return 'chairPop'
 }
 for(let i=0;i<chairTools.length;i++){
  const [u,v,n]=chairTools[i]
  if(edition>=n&&near(u,v,76)){drag.tool=i;return 'chairTool'}
 }
 if(y>838&&edition>=203){
  const col=Math.round((x-208)/160)
  if(col>=0&&col<8){drag.tint=col;return 'chairTint'}
 }
 if(x<330||x>1206||y<142||y>837)return 'none'
 if(edition>=213&&near(768,535,58))return 'chairNose'
 if(edition>=215&&Math.abs(x-768)>204&&Math.abs(x-768)<257&&y>410&&y<550)return 'chairEar'
 if(edition>=214&&Math.abs(x-768)>72&&Math.abs(x-768)<203&&y>482&&y<625)return 'chairCheek'
 drag.tool=a.tool
 return 'chairUse'
}
function chairApply(a,p,x,y){
 const k=p.tool,s=chairState(a)
 if(k>=13||x<360||x>1176||y<142||y>831)return
 const side=Number(x>768)
 if(!p.seen){p.seen=new Set();chairRemember(a)}
 if(k===1&&edition>=216&&y>534&&Math.abs(x-768)<175){p.special=a.beard?762:761;a.beard=true;return}
 if(edition>=217&&k===3&&a.beard&&y>495){
  a.beard=false;p.special=763;a.lost=a.age
  for(let i=0;i<12;i++)a.flies.push([768+i*17-93,608,a.age,i%2?1:-1])
  return
 }
 if((k===2||k===9)&&y>453)a.beard=false
 if(k===8){s.bows[side]=a.color;return}
 if(k===10){s.flowers[side]=a.color;return}
 if(k===11){s.cat=true;return}
 if(k===12){s.scarf=a.color;return}
 if(k===9){s.cat=false;s.flowers[side]=-1;s.bows[side]=-1;if(y>665)s.scarf=-1}
 const j=limit(Math.round((x-768)/69)+4,0,8)
 if(p.seen.has(j))return
 p.seen.add(j)
 const l=s.locks[j]
 if(k===0){l[2]=1;l[3]=0}
 if(k===1)l[4]=1
 if(k===2){l[4]=0;l[5]=1}
 if(k===3){l[5]=0;l[2]=0}
 if(k===4){if(l[0])a.flies.push([x,y,a.age,0]);l[0]=Math.max(0,l[0]-1)}
 if(k===5)l[0]=Math.min(4,l[0]+1)
 if(k===6)l[3]=1
 if(k===7)l[1]=a.color
 if(k===9){l[4]=0;l[5]=0;l[1]=-1}
}
function parlorMove(a,p,x,y){
 if(!p.moved)return
 if(p.task==='chairTint'){p.tool=7;a.color=p.tint}
 if(!['chairUse','chairTool','chairTint','chairNose','chairEar','chairCheek'].includes(p.task))return
 if(p.tool==null){if(dist(x-p.x0,y-p.y0)<45)return;p.tool=a.tool}
 if(p.task==='chairTool'||p.task==='chairTint'){chairApply(a,p,x,y);return}
 const n=Math.ceil(dist(x-p.x,y-p.y)/32)
 for(let i=1;i<=n;i++)chairApply(a,p,p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
}
function parlorUp(r,p){
 const a=r.parlor,b=chairBook(),{x,y,task,tool:k}=p
 if(task==='chairExit'){
  if(a.gallery)a.gallery=false
  else if(a.group){a.group=false;a.gallery=!!a.preview;a.preview=false}
  else {r.parlor=null;audio.pause();fx=[];save()}
  return
 }
 if(task==='chairFinish'){if(a.preview){a.preview=false;a.group=false;a.gallery=true;return}chairPhoto(a,true);a.group=false;a.gallery=true;return}
 if(task==='chairRecall'){
  const photo=b.album[p.slot];a.gallery=false
  if(!photo)return
  if(photo.id===3){a.preview=true;a.group=photo.look;return}
  chairSwitch(a,photo.id);chairRemember(a);b.looks[a.id]=clone(photo.look);talk(750,true,[2,0,1][a.id]);save();return
 }
 if(task==='chairPick'){
  if(a.id===p.guest)chairReact(a,'smile',[721,752,754][a.id])
  else chairSwitch(a,p.guest)
  return
 }
 if(task==='chairPhoto'){chairPhoto(a,false);return}
 if(task==='chairAlbum'){a.gallery=true;return}
 if(task==='chairAsk'){chairWish(a);return}
 if(task==='chairPop'){a.bubbles.splice(p.pop,1);burst(x,y,'✦',5);chairReact(a,'laugh',a.bubbles.length?765:766);return}
 if(task==='chairUndo'){
  const prev=a.undo.pop()
  if(prev){b.looks[a.id]=prev.look;a.beard=prev.beard;save()}
  return
 }
 if(task==='chairTint'){
  a.color=p.tint
  if(!p.moved){if(![7,8,10,12].includes(a.tool))a.tool=7;talk(279+p.tint,true);return}
 }
 if(task==='chairTool'){
  if(k===13){chairWish(a);return}
  if(k===14){a.game=true;a.challenge=(a.challenge??-1)+1;chairReact(a,['laugh','wink','ear'][a.challenge%3],777,3400);return}
  if(k===15){a.group=clone(b.looks);talk(779,true);return}
  a.tool=k
  if(!p.moved){talk(721+2*k,true);return}
 }
 if(!p.seen&&['chairNose','chairEar','chairCheek'].includes(task)){
  const act={chairNose:'laugh',chairEar:'ear',chairCheek:'wink'}[task]
  const match=a.game&&act===['laugh','wink','ear'][a.challenge%3]
  if(match)a.game=false
  chairReact(a,act,match?778:(act==='laugh'?755:act==='wink'?757:759)+Number(a.action===act))
  burst(x,y,act==='laugh'?'✦':'♥',4);return
 }
 if(task==='chairUse'&&!p.seen)chairApply(a,p,x,y)
 if(!p.seen)return
 const hit=a.wish&&a.wish.kind===k&&(k!==7||a.color===a.wish.color)
 if(k===7&&edition>=221)b.favorites[a.id]=a.color
 if(hit)a.wish=null
 if(k!==1)a.bubbles=[]
 if(edition>=218&&k===1){
  for(let i=0;i<4;i++)a.bubbles.push({x:405+240*i,y:370+i%2*105,t:a.age})
  a.bubbles=a.bubbles.slice(-4)
 }
 chairReact(a,hit?'love':k===3?'wind':k===2?'wet':k===11||p.special?'laugh':'smile',hit?(k===0?774:k===10?776:edition>=220?770:736):p.special||722+2*k)
 if(hit)burst(768,339,'♥',9)
 save()
}
const townPaths=new Map()
function chairLine(path,color,width=7,fill){
 let q=townPaths.get(path)
 if(!q){
  q=new Path2D(path)
  if(edition>=280&&typeof path==='string'&&path.length<400&&!/\.\d{4}/.test(path)){
   if(townPaths.size>=256)townPaths.delete(townPaths.keys().next().value)
   townPaths.set(path,q)
  }
 }
 if(fill){c.fillStyle=fill;c.fill(q)}
 c.strokeStyle=color;c.lineWidth=width;c.lineCap=c.lineJoin='round';c.stroke(q)
}
function chairBow(x,y,color,size=1){
 c.save();c.translate(x,y);c.scale(size,size)
 for(const i of [-1,1]){
  c.save();c.scale(i,1);chairLine('M0 0 Q55 -56 54 -13 L52 20 Q48 49 0 0Z','#a8475e',4,color)
  chairLine('M8 1 L29 -6','#fff8df99',6);c.restore()
 }
 oval(0,1,15,19,'#ffd577');oval(-3,-6,7,5,'white');c.restore()
}
function parlorIcon(k,x,y,z=1,tint=1){
 c.save();c.translate(x,y);c.scale(z,z)
 const ink='#704553',pink='#fa7382',teal='#38afa9',yellow='#ffbf4c',color=lacquer[tint]
 if(k===0){
  c.rotate(.54);rr(-10,-3,20,61,10,'#b86841');rr(-30,-57,60,77,26,'#cd7347');rr(-25,-52,50,65,21,'#ffbd6e')
  for(let i=0;i<9;i++)oval(-13+i%3*13,-36+Math.floor(i/3)*16,4,6,ink)
 }else if(k===1||k===5||k===7){
  const paint=k===1?pink:k===5?teal:color
  rr(-12,-39,24,22,5,ink);rr(-31,-27,62,75,17,paint,ink,4)
  if(k===1)chairLine('M-23 -51 H8 V-38',ink,9)
  else rr(-19,-51,38,17,6,yellow)
  oval(0,9,22,22,'#fff3dc');label(k===1?'○':k===5?'↑':'♥',0,10,32,paint)
 }else if(k===2){
  c.rotate(.42);chairLine('M7 45 V-18 Q6 -47 -24 -29',teal,16);rr(-48,-30,51,16,8,ink)
  for(let i=0;i<3;i++)oval(-40+i*14,3+i%2*10,4,10,'#44bdec')
 }else if(k===3){
  c.rotate(.32);rr(-10,0,22,48,8,ink);rr(-54,-19,45,28,9,teal);rr(-28,-33,76,58,25,pink)
  oval(18,-5,21,21,'#fff1d6');for(let j=-1;j<=1;j++)rr(13+j*9,-19,5,29,3,ink)
 }else if(k===4){
  chairLine('M-20 24 L25 -44 M21 24 L-25 -44','#648797',10)
  for(let j of [-1,1]){oval(j*21,32,17,19,pink);oval(j*21,32,8,9,'#fff8e1')}
  oval(0,0,7,7,yellow)
 }else if(k===6)chairLine('M-24 40 C-13 -6 40 2 27 -29 C13 -62 -34 -41 -22 -16 Q-13 1 1 -15',ink,14)
 else if(k===8)chairBow(0,0,color,.86)
 else if(k===9){c.rotate(-.4);rr(-38,-37,76,81,12,'#8de2e2','#319aaf',4);rr(-35,15,70,10,3,'white')}
 else if(k===10)artPetal(4,0,0,1,color)
 else if(k===11){kittyPose(0,0,0,103)}
 else if(k===12){chairLine('M-30 -12 L30 41',pink,29);chairLine('M34 -26 L-35 27',teal,34);chairLine('M-23 7 L-9 25','ivory',7)}
 else if(k===13){rr(-42,-32,84,60,20,teal);oval(-28,32,9,9,teal);label('♥',0,0,45,'white')}
 else if(k===14){oval(0,0,43,43,yellow);chairLine('M-25 -8 L-14 -15 -6 -8 M10 -11 L24 -11 M-18 9 Q2 29 19 8',ink,6)}
 else if(k===15){for(let i=-1;i<=1;i++){oval(i*31,Math.abs(i)*14,23,26,[yellow,pink,teal][1+i]);for(let j of [-1,1])oval(i*31+7*j,Math.abs(i)*14,3,4,ink)}}
 else if(k===16){rr(-42,-28,84,62,13,teal);rr(-20,-38,40,16,6,teal);oval(0,1,23,23,'white');oval(0,1,16,16,ink)}
 else {rr(-40,-34,80,68,12,pink);label('♥',0,1,48,'white')}
 c.restore()
}
function chairHair(s,i,front,t,wind,pet=0){
 const [length,tint,smooth,curl,foam,wet]=s.locks[i],n=i-4,f=Math.abs(n),side=Math.sign(n)
 if(front!==(f<3))return
 const x=n*59,y=234+f*f*6,shade=tint===-1&&pet?(pet===1?'#e4a056':'#ffeedf'):tint===-1?['#60333a','#794337','#603137'][i%3]:lacquer[tint]
 const end=front?y+55+length*25:440+length*66+f*12
 const sway=(smooth?3:14)*Math.sin(t*2+i)+wind*67,lean=(front?n*10:side*34)+sway
 c.save();c.translate(x,y-478);c.lineCap=c.lineJoin='round'
 if(pet&&front){
  const tip=38+length*18
  c.translate(0,26);c.rotate(-.12+sway*.003)
  const outline=pet===1?'#b06932':'#da997c'
  chairLine('M-31 8 Q-45 -21 4 -37 Q-5 -20 27 -21 Q52 18 10 '+tip+' Q-26 '+(tip-18)+' -31 8Z',outline,3,shade)
  chairLine(curl?'M-10 1 Q18 -16 12 10 Q0 34 -8 17':'M-13 1 Q-17 19 0 37',wet?'#67b8e7':'#fff9d880',7)
  if(wet)oval(9,tip+12,7,11,'#73d9f2')
  if(foam)for(let q=0;q<6;q++)bubbleDot(Math.sin(q*4)*33,22+Math.cos(q)*36,36+q*3)
  c.restore();return
 }
 const points=[]
 for(let j=0;j<=18;j++){
  const u=j/18,wave=curl?Math.sin(u*12)*23:Math.sin(u*5)*(smooth?4:15)
  points.push([u*lean+wave*u,(end-y)*u])
 }
 for(let j=0;j<3;j++){
  c.beginPath()
  points.forEach(([u,v],q)=>c[q?'lineTo':'moveTo'](u-(j===2?16:0),v))
  c.strokeStyle=[pet===1?'#ac602c':pet===2?'#d99680':'#55333b',shade,wet?'#559dce99':'#ffffff29'][j];c.lineWidth=[85,79,13][j];c.stroke()
 }
 if(wet)oval(lean,end-y+43+12*Math.sin(t*3),8,14,'#73d9f2')
 if(foam)for(let q=0;q<6;q++)bubbleDot(Math.sin(q*4)*33,22+Math.cos(q)*36,36+q*3)
 c.restore()
}
function chairPortrait(id,s,x,y,scale,t=0,act='',beard=false,gaze=0){
 if(edition>=288&&toys.naturalWidth)return fabricPal([2,0,1][id],s,x,y,scale*1.91,t,act,beard,gaze,false)
 if(edition>=268)return plushPortrait(id,s,x,y,scale,t,act,beard,gaze)
 c.save();c.translate(x,y);c.scale(scale,scale)
 const fur=['#ffdbb5','#cf8351','#fff4de'][id],inner=id===1?'#f6bc79':'#ffa899',ink='#522f3c'
 const laugh=act==='laugh',wiggle=act==='ear',wind=act==='wind'?Math.sin(12*t):0
 rr(-208,143,416,320,136,['#ff8b93','#57b5a9','#a885ce'][id],ink,6)
 for(let i=-2;i<=2;i++)oval(i*70,300-4*i*i,15,15,'#ffefc7')
 c.save()
 c.rotate(laugh?.06*Math.sin(23*t):.021*Math.sin(t*2+id));c.translate(0,laugh?8*Math.sin(25*t):3*Math.sin(3*t))
 if(id===0)oval(0,-76,256,260,'#5f3242')
 else oval(0,-48,242,223,fur)
 for(let i=0;i<9;i++)chairHair(s,i,false,t,wind)
 for(const side of [-1,1]){
  c.save()
  c.translate(side*(id===0?222:id===1?197:150),id===0?2:id===1?-171:-185)
  c.rotate(side*(.43+(wiggle?.48*Math.sin(t*19):.05*Math.sin(t*4))))
  const w=[46,90,65][id],h=[59,91,145][id],ey=id===2?-64:0
  oval(0,ey,w+6,h+6,ink);oval(0,ey,w,h,fur);oval(0,ey,w*.63,h*.69,inner);c.restore()
 }
 oval(0,0,229,215,ink);oval(0,0,223,209,fur)
 if(id)oval(0,87,112,90,'#fff1d4')
 for(let i=0;i<9;i++)chairHair(s,i,true,t,wind)
 for(const j of [-1,1]){
  const k=Number(j>0)
  oval(j*149,70,44,23,'#f5747f66')
  c.save();c.translate(j*94,10)
  if(act==='sour'){
   c.scale(j,1);chairLine('M31 -21 L-24 0 L31 19',ink,10)
  }else if(laugh||act==='sleepy'||act==='wet'||act==='wink'&&j===1||(t+id*.44)%3.7>3.52)chairLine('M-31 0 Q0 -25 31 0',ink,10)
  else if(act==='love')artPetal(5,0,0,.85,'#e94368')
  else {
   oval(gaze,0,33,43,ink);oval(gaze,12,25,25,'#83432d')
   oval(gaze,-5,26,30,'#422838');oval(gaze-9,-17,11,13,'white');oval(gaze+12,10,5,5,'ivory')
  }
  c.restore()
  if(s.flowers[k]>=0)artPetal(4,159*j,79,.87,lacquer[s.flowers[k]])
  if(s.bows[k]>=0)chairBow(181*j,-135,lacquer[s.bows[k]],1.23)
  if(s.cat)for(let q=-1;q<=1;q++)chairLine('M'+j*67+' '+(80+q*12)+' l'+j*102+' '+q*23,ink,5)
 }
 oval(0,55,id||s.cat?29:13,id||s.cat?20:8,id===1?ink:'#ed8382')
 if(act==='sour')chairLine('M-10 89 Q22 100 -1 111 Q23 123 -10 132',ink,8)
 else if(act==='cold')chairLine('M-34 105 l12 11 12 -11 12 11 12 -11 12 11',ink,7)
 else if(act==='wind'||act==='sleepy'||act==='wet')oval(0,111,18,23,ink)
 else if(laugh||act==='smile'||act==='love'){
  c.save();c.scale(1,laugh?1.15:1);chairLine('M-47 95 Q0 111 47 95 Q5 194 -47 95Z',ink,6,ink);oval(0,131,23,10,'#ff8793');c.restore()
 }else chairLine('M-32 101 Q0 136 32 101',ink,9)
 if(beard)for(let i=0;i<22;i++)bubbleDot(Math.sin(i*4)*(130-i*4),109+i*5,51)
 c.restore()
 if(s.scarf>=0){
  const color=lacquer[s.scarf]
  chairLine('M-155 169 Q-16 237 157 169',ink,73);chairLine('M-155 169 Q-16 237 157 169',color,66)
  chairBow(108,191,color,1.27)
 }
 c.restore()
}
function chairGroup(looks,x,y,z,t){
 c.save();c.translate(x,y);c.scale(z,z)
 rr(-685,-388,1370,790,54,'#ffe2a4','#fff6e3',20);c.clip()
 rr(-666,-367,1332,733,46,'#98dddf')
 for(let j=0;j<23;j++)artPetal(j%2?5:6,-598+j*54,-298+27*Math.sin(j),.53,lacquer[j%7])
 for(const i of [1,2,0])chairPortrait(i,looks[i],[0,-428,428][i],i?68:104,.8,t,'smile')
 rr(-670,338,1340,70,10,'#fff2da')
 c.restore()
}
function parlorScene(a,dt){
 a.age+=dt
 const t=a.age*.001,book=chairBook(),s=chairState(a),act=a.until>a.age?a.action:''
 c.drawImage(stylePics[1],0,0,1536,1024);rr(0,0,1536,1024,0,'#933e4369')
 rr(336,103,864,894,244,'#fac271','#fff7d5',14)
 const sky=c.createLinearGradient(0,135,0,795);sky.addColorStop(0,'#80d5d3');sky.addColorStop(1,'#fff3d9')
 rr(359,127,818,830,218,sky)
 for(let i=0;i<6;i++)for(const side of [-1,1])oval(768+side*419,297+94*i,11,12,'#fffddd')
 chairPortrait(a.id,s,768,478,1,t,act,a.beard,drag?limit((drag.x-768)/54,-7,7):0)
 rr(0,824,1536,200,0,'#cd805c');rr(0,832,1536,192,0,'#ffc991')
 if(edition>=203){
  for(let i=0;i<8;i++){
   const x=208+160*i,y=i===a.color?907:929
   chip(x,y,65,i===a.color?'#fffcc3':'#fff4e4');oval(x,y,51,51,lacquer[i]);oval(x-15,y-21,17,10,'#ffffff98')
   if(book.favorites[a.id]===i)label('♥',x,y,42,'#784253')
  }
 }else for(let i=0;i<11;i++)artPetal(4,110+i*132,923,.75,lacquer[i%7])
 chairTools.forEach(([x,y,v],i)=>{
  if(edition<v)return
  chip(x,y,70,i===a.tool?'#93f1d7':'#fffae7');parlorIcon(i,x,y,1,a.color)
 })
 icon('undo',452,72,52)
 for(let i=0;i<3&&edition>=211;i++){
  if(i===2&&edition<212)break
  const x=620+i*152
  chip(x,72,61,i===a.id?'#90f5d7':'#fff4d6');c.save();c.clip();chairPortrait(i,book.looks[i],x,78,.19,t);c.restore()
 }
 if(edition>=210){
  chip(1080,72,55);parlorIcon(16,1080,72)
  chip(1240,72,55);parlorIcon(17,1240,72)
  if(book.album.length){oval(1281,108,21,21,'#199682');label(book.album.length,1281,108,28,'white')}
 }
 if(a.lost&&a.age-a.lost>1700){
  if(!a.beard&&!a.gallery&&!a.group&&!drag&&now()-lastTalk>1550)chairReact(a,'wind',764)
  a.lost=0
 }
 if(edition>=219&&!a.wish&&!a.gallery&&!a.group&&!drag&&a.age>a.next&&now()-lastTalk>3000)chairWish(a)
 if(a.wish){
  chip(1087,231+5*Math.sin(3*t),69);oval(1038,302,10,10,'white')
  if(a.wish.kind===7)oval(1087,231,42,42,lacquer[a.wish.color])
  else parlorIcon(a.wish.kind,1087,231,1,a.wish.color)
 }
 if(a.game){
  const k=a.challenge%3
  label('✦',[768,913,528][k],[534,560,462][k],53+8*Math.sin(t*5),'#fff881')
 }
 a.flies=a.flies.filter(f=>a.age-f[2]<800)
 for(const [x,y,start,side] of a.flies){
  const u=(a.age-start)/800
  if(side)bubbleDot(x+side*410*u,y-230*u,37*(1-u))
  else{c.save();c.translate(x,y+490*u*u);c.rotate(u*7);rr(-11,-39,22,78,10,'#854939');c.restore()}
 }
 a.bubbles=a.bubbles.filter(b=>a.age-b.t<4900)
 for(const b of a.bubbles){b.y-=dt*.037;bubbleDot(b.x,b.y,41+3*Math.sin(4*t))}
 if(drag?.moved&&drag.tool<13)parlorIcon(drag.tool,drag.x,drag.y-58,1.3,a.color)
 if(a.group){
  rr(0,0,1536,1024,0,'#532b52af');chairGroup(a.group,768,522,1,t)
  if(!a.preview){chip(768,918,72);parlorIcon(16,768,918)}
 }
 if(a.gallery){
  rr(0,0,1536,1024,0,'#563553ba')
  for(let i=0;i<6;i++){
   const x=344+i%3*424,y=343+Math.floor(i/3)*373,photo=book.album[i]
   rr(x-191,y-164,382,328,32,'#fddeb2','#fff3df',11)
   if(!photo){label('♡',x,y,110,'#e2a376');continue}
   c.save();c.clip()
   if(photo.id===3)chairGroup(photo.look,x,y,.26,0)
   else chairPortrait(photo.id,photo.look,x,y+22,.43,0,'smile')
   c.restore()
  }
 }
 chip(1440,72,57);label('×',1440,72,68,'#217764')
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
 if(a.flash>a.age){c.save();c.globalAlpha=(a.flash-a.age)/460;rr(0,0,1536,1024,0,'white');c.restore()}
}

// Portraits share the salon's local coordinates so stickers and scarves still fit.
function plushTone(x,y,r,...colors){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 return g
}
function plushFlower(x,y,z){
 c.save();c.translate(x,y);c.scale(z,z)
 for(let k=0;k<6;k++){
  c.rotate(pi/3);oval(0,-22,14,22,'#e28445');oval(0,-24,13,20,'#fffdee')
 }
 oval(0,0,17,17,'#ffae25');oval(-4,-5,8,7,'#ffde63');c.restore()
}
function plushPortrait(id,s,x,y,scale,t,act,beard,gaze){
 const girl=id===0,bear=id===1,bun=id===2
 const ink='#45212a',hair='#622e24',edge=['#c06b47','#a35425','#d59474'][id]
 const fur=girl?['#fff1d5','#ffd5b1','#f39b72']:bear?['#ffe1a4','#eaa050','#b55b2a']:['#ffffff','#fff8ec','#e9bc9f']
 const dress=[['#ffac91','#f85f71','#bb3957'],['#8be1cf','#32ada6','#14717d'],['#edceff','#ae8ae5','#7955ac']][id]
 const happy=act==='laugh',blow=act==='wind',nap=act==='sleepy'||act==='wet',sour=act==='sour'
 const bob=Math.sin(t*2.7+id),sway=blow?Math.sin(12*t):0
 const edited=s.locks.map(([l,d,a,b,f,w])=>l!==2||d!==-1||a||b||f||w)
 const styled=edited.some(Boolean)
 const coat=()=>plushTone(-40,214,246,...dress)
 const tuft=()=>plushTone(-53,-202,312,'#b96235','#76331f','#45202a')
 const line=chairLine
 c.save();c.translate(x,y);c.scale(scale,scale)
 c.save();c.translate(0,bob*4)
 rr(-202,137,404,319,154,coat(),dress[2],5)
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  line('M8 195 Q67 286 148 184 L118 153Z','#c9775466',4,'#fff4cf')
  if(bear){
   rr(91,199,42,206,21,'#27768a');oval(112,274,15,15,'#ffbf43');oval(108,268,6,5,'#fff4c6')
  }else for(let j=0;j<3;j++)oval(52+48*j,292+14*(j%2),9,9,'#ffffff99')
  c.restore()
 }
 if(bear)chairBow(0,224,'#ff7a42',.96)
 else plushFlower(0,240,.57)
 c.restore()
 c.save()
 c.translate(0,happy?10*Math.sin(22*t):nap?10:bob*4)
 c.rotate((nap?.066:.028)*Math.sin(2*t+id)+gaze*.006+(happy?.055*Math.sin(18*t):0))
 if(girl){
  oval(0,-31,251,237,hair)
  if(!edited[0]&&!edited[8])for(const j of [-1,1]){
   c.save();c.translate(j*198,-180+5*bob*j);c.rotate(j*.5)
   oval(0,0,91,90,hair);oval(0,-3,87,86,plushTone(-29,-43,126,'#c97343','#804228','#4d2425'))
   line('M-63 8 Q-64 -55 -5 -63 M-30 1 Q-21 -45 32 -49','#ffbc7961',9)
   rr(-66,47,132,31,14,'#ed5267','#9d3843',4);c.restore()
  }
 }
 if(styled)for(let i=0;i<9;i++)if(edited[i])chairHair(s,i,false,t,sway,id)
 for(const j of [-1,1]){
  c.save()
  c.translate(j*(girl?211:bear?168:112),girl?46:bear?-161:-139)
  c.rotate(j*((bun?.27:.4)+(act==='ear'?.45*Math.sin(16*t):.045*Math.sin(t*3+j))+(bun&&j===1?.23:0)))
  const w=girl?42:bear?82:63,h=girl?49:bear?83:147,v=bun?-82:0
  oval(0,v,w+5,h+5,edge);oval(0,v,w,h,plushTone(-15,v-25,h+37,...fur))
  oval(0,v,w*.65,h*.69,bear?'#a85932':'#ed8c83')
  oval(0,v+7,w*.55,h*.61,bear?'#e08b4b':'#ffb9af')
  c.restore()
 }
 const head='M0 -222 C147 -222 211 -138 225 -34 C259 41 249 133 154 175 C76 209 -76 209 -154 175 C-249 133 -259 41 -225 -34 C-211 -138 -147 -222 0 -222Z'
 line(head,edge,5,plushTone(-29,-66,304,...fur))
 if(girl){
  line('M-222 24 Q-255 -41 -224 -144 C-190 -291 151 -315 220 -137 Q250 -53 219 17 Q199 -74 157 -105 Q160 -76 175 -59 Q108 -64 90 -130 Q69 -60 -27 -63 Q3 -84 4 -124 Q-44 -46 -143 -62 Q-108 -88 -105 -115 Q-191 -102 -222 24Z',hair,5,tuft())
  line('M-163 -145 Q-150 -171 -119 -180 M-92 -189 Q-64 -205 -29 -204 M59 -201 Q99 -197 129 -168','#ffbb796e',15)
  if(s.bows[0]<0){plushFlower(-179,-139,.89);plushFlower(-133,-127,.49)}
 }else if(bear){
  line('M-70 -202 Q-75 -264 -9 -218 Q20 -276 45 -215 Q82 -236 79 -193','#ae5c28',5,'#edaa58')
  line('M-47 -207 Q-21 -190 7 -207','#ffce7d',8)
 }else if(s.bows[1]<0){
  plushFlower(146,-173,1.04);plushFlower(96,-188,.59)
 }
 if(styled)for(let i=0;i<9;i++)if(edited[i])chairHair(s,i,true,t,sway,id)
 if(bear)oval(0,82,114,93,plushTone(-21,44,139,'#fff9dd','#ffe4ae','#f3b970'))
 for(const j of [-1,1]){
  const k=+(j>0),dx=j*(bear?111:102)
  c.save();c.translate(j*158,75);c.scale(1,.67)
  oval(0,0,62,60,plushTone(0,0,61,'#ff7777d9','#ff827e99','#ff788100'))
  for(let u=-1;u<=1;u++)oval(14*u,3-Math.abs(u)*6,3.6,4.4,'#fff5ccde')
  c.restore()
  c.save();c.translate(dx,23);c.scale(j,1)
  if(!nap)line('M-22 -58 Q-3 -71 18 -60',bear?'#964f29':'#985338',7)
  if(sour)line('M26 -22 L-22 1 L26 21',ink,10)
  else if(nap)line('M-26 1 Q0 22 30 -3 L37 -9',ink,9)
  else if(happy||act==='wink'&&j===1||(t+id*.51)%4.4>4.22)line('M-30 6 Q-5 -31 30 5',ink,10)
  else if(act==='love')artPetal(5,0,0,.85,'#e94368')
  else{
   c.translate(gaze*j,0)
   if(!bear)line('M21 -20 Q38 -20 41 -33',ink,6)
   oval(0,0,34,41,ink);oval(0,3,30,35,plushTone(0,27,45,'#ffbd5c','#99472c','#371b23'))
   oval(-1,-6,26,29,'#321b23')
   oval(-11*j,-16,11,12,'white');oval(14*j,10,5,5,'#fffdee')
  }
  c.restore()
  if(s.flowers[k]>=0)artPetal(4,159*j,79,.87,lacquer[s.flowers[k]])
  if(s.bows[k]>=0)chairBow(181*j,-135,lacquer[s.bows[k]],1.23)
  if(s.cat)for(let q=-1;q<=1;q++)line('M'+j*67+' '+(80+q*12)+' l'+j*102+' '+q*23,ink,5)
 }
 if(girl&&!s.cat)oval(0,65,10,6,'#e39271')
 else{
  c.save();c.translate(0,50);if(!bear)c.scale(.67,.67)
  line('M-33 -5 C-33 -27 33 -27 33 -5 Q30 13 0 22 Q-30 13 -33 -5Z',bear?ink:'#d76775',3,bear?'#542a23':'#ff9099')
  oval(-10,-10,10,4,'#ffffff88');c.restore()
 }
 if(sour)line('M-10 89 Q22 100 -1 111 Q23 123 -10 132',ink,8)
 else if(act==='cold')line('M-34 105 l12 11 12 -11 12 11 12 -11 12 11',ink,7)
 else if(blow||nap)oval(0,105,nap?10:19,nap?6:22,ink)
 else if(happy||act==='smile'||act==='love'){
  line('M-48 91 Q0 105 48 91 C39 162 -39 162 -48 91Z',ink,6,'#762734')
  oval(0,130,25,11,'#ff8993')
 }else if(girl)line('M-32 97 Q0 132 32 97',ink,8)
 else line('M0 69 L0 89 Q-18 121 -43 95 M0 89 Q18 121 43 95',ink,7)
 if(beard)for(let i=0;i<22;i++)bubbleDot(Math.sin(i*4)*(130-i*4),109+i*5,51)
 c.restore()
 if(s.scarf>=0){
  const color=lacquer[s.scarf]
  line('M-155 169 Q-16 237 157 169',ink,73);line('M-155 169 Q-16 237 157 169',color,66)
  chairBow(108,191,color,1.27)
 }
 c.restore()
}

// Street order is bear, rabbit, girl. The salon stores girl, bear, rabbit.
function walkingPal(who,x,y,w,act='',wave=false,style=null){
 const id=[1,2,0][who],look=street().parlor?.looks[id]||chairLook()
 const t=(tasting?.age||0)/1000,beat=Math.sin(t*3+id)
 if(edition>=288&&toys.naturalWidth)return fabricPal(who,look,x,y,w/512,t,act,false,0,true,style,wave)
 const cloth=['#f96273','#36b8a8','#bb95eb'][id],edge=['#ba4559','#237f82','#8653ac'][id]
 const paw=['#ffcfac','#eaa056','#fff9ec'][id],rim=['#bd794c','#ab5b31','#d89981'][id]
 c.save();c.translate(x,y);c.scale(w/531,w/531)
 const cy=-87+beat*2
 for(const j of [-1,1]){
  const step=wave?j*Math.sin(t*14)*10:0
  rr(j*55-29,99,58,120+step,29,paw,rim,3)
  oval(j*60,215+step,48,30,edge)
  oval(j*60,210+step,46,28,cloth)
  oval(j*60-13,200+step,14,6,'#fff5ddaa')
  c.save();c.translate(j*86,54)
  c.rotate(-j*(wave&&j===1?2.08+.39*Math.sin(t*13):.52+.08*beat))
  rr(-23,-3,46,98,23,paw,rim,3)
  rr(-28,-12,56,63,24,cloth,edge,3)
  oval(0,89,28,27,rim);oval(0,88,26,25,paw)
  c.restore()
 }
 if(id!==1){
  chairLine('M-74 51 L-125 145 Q0 185 125 145 L74 51Z',edge,3,cloth)
  chairLine('M-112 136 Q0 168 112 136','#fff4d4',8)
 }
 plushPortrait(id,look,0,cy,.535,t,act,false,0)
 if(style){
  if(style.head===1)crownAt(0,-216,128)
  if(style.head===2)prop(7,0,-211,223)
  if(style.head===3)prop(5,0,-212,116)
  if(style.shades)prop(8,0,cy+13,206)
  if(style.pearls)for(let k=-5;k<=5;k++)oval(k*10,50-k*k*.65,6,6,'#fff9e9')
 }
 c.restore()
}
function walkingOutfit(who,x,y,w,act='',wave=false,style=who===2?styleState():null){
 if(style&&style.fit>=0)return styledDoll(x,y,w,style)
 walkingPal(who,x,y,w,act,wave,style)
}
function homePal(r,bed){
 const s=styleState(),look=r.looks[r.who],k=r.meal
 if(r.who===2&&s.fit>=0){
  if(r.chew)dollSnack(r)
  else homeDoll(r,bed)
  return
 }
 const pose=r.chew?tastePose(r):-1
 const act=bed&&r.night?'sleepy':r.hug?'love':pose<0?r.jump?'laugh':'':pose<2?'wind':pose===3?'sour':pose===4?'wink':pose===5?'laugh':'smile'
 c.save()
 if(pose===3)c.rotate(.06*Math.sin(r.age*.035))
 if(pose===1)c.translate(0,4*Math.sin(r.age*.034))
 walkingOutfit(r.who,0,0,bed?360:531,act,!!r.jump,r.who===2?{...s,head:bed||look.hat!==undefined?0:s.head,shades:!bed&&!look.glasses&&!r.chew&&s.shades}:null)
 if(pose===0){
  const u=limit((3300-r.chew)/600,0,1)
  c.translate(85*(1-u),-32+124*(1-u))
  if(r.drink){
   c.rotate(-u*.83)
   rr(-45,-16,90,101,19,'#eafbff','#89ccdf',5)
   rr(-39,5,78,74,16,r.drink.color)
   rr(-47,-18,94,13,6,'#fff')
  }else sprite(k,0,0,132-85*u)
 }
 c.restore()
}
