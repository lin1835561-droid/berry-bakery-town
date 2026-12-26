const canvas=document.querySelector('canvas'), c=canvas.getContext('2d'), KEY='berrybakery-family-'+edition, $=id=>document.getElementById(id)
const defaults=()=>({mode:'cake',room:roomDefaults(),platter:[],shape:-1,kitchen:null,baked:[],marks:[],ingredients:[],mix:0,nose:false,loose:[],pays:0,served:0,basket:[],cream:0})
const fresh=()=>({...defaults(),book:[],quiet:false,muted:false,minutes:20,freeze:false,paused:false})
const types=[1,2,3,4,5,6,10],phrase={1:0,2:1,3:2,4:3,5:4,6:5,10:6},clone=x=>JSON.parse(JSON.stringify(x))
function validated(x){
 if(x?.speechRate!==undefined&&![.86,1].includes(x.speechRate))throw Error()
 if(x?.musicVolume!==undefined&&![0,.3,.55,.85].includes(x.musicVolume))throw Error()
 const arr=(a,n)=>Array.isArray(a)&&a.length<=n, num=(x,max)=>Number.isFinite(x)&&x>=0&&x<=max
 const mark=m=>m&&[undefined,0,1,2].includes(m.cut)&&[1,2,3,9,10].includes(m.k)&&num(m.x,1536)&&num(m.y,1024)&&num(m.w,220)&&Number.isInteger(m.color)&&num(m.color,edition>=23?5:2)
 const good=a=>arr(a,2400)&&a.every(mark)
 if(!x||!['cake','mix'].includes(x.mode)||!good(x.marks)||!good(x.loose)||!arr(x.ingredients,50)||!arr(x.basket,12)||![...x.ingredients,...x.basket].every(k=>types.includes(k))||!arr(x.book,60)||!x.book.every(b=>good(b.marks)&&arr(b.ingredients,50)&&b.ingredients.every(k=>types.includes(k)))||!num(x.mix,5000)||!num(x.pays,999999)||!num(x.served,999999)||!(edition>=23?[0,1,2,3,4,5]:[0,1,2]).includes(x.cream)||![0,10,15,20,30].includes(x.minutes)||!['paused','muted','freeze','nose'].every(k=>typeof x[k]==='boolean'))throw Error()
 if(x.platter===undefined)x.platter=[]
 if(!arr(x.platter,12)||!x.platter.every(m=>m&&[1,2,3].includes(m.k)&&[0,1,2].includes(m.cut)&&num(m.x,1536)&&num(m.y,1024)))throw Error()
 delete x.notes // Import gameplay only. The source save stays untouched.
 x.quiet??=false
 if(typeof x.quiet!=='boolean')throw Error()
 if(edition>=28)checkTown(x)
 if(edition>=26)checkMarket(x)
 checkExtras(x);checkRoom(x);return checkKitchen(x)
}
let S=fresh(),disk=true
for(let j=0;j<10;j++){
 let a=Math.PI+.16+j*.155
 S.marks.push({k:9,x:768+207*Math.cos(a),y:672+94*Math.sin(a),w:65,color:0,a:0})
}
try{const current=localStorage.getItem(KEY),raw=current??olderPartySave()??localStorage.getItem('berrybakery-family-17')??localStorage.getItem('berrybakery-family-16')??localStorage.getItem('berrybakery-family-15')??localStorage.getItem('berrybakery-1')
 if(raw){
  S=validated(JSON.parse(raw))
  if(!current)localStorage.setItem(KEY,JSON.stringify(S))
 }}catch{disk=false}
const undo=[],audio=new Audio(),now=()=>performance.now(),pi=Math.PI,dist=Math.hypot
let returns=[],servedCake=null,delivered=0
function returnFood(k,x,y){
 returns.push({k,x,y,time:now()});talk(26);burst(140,212,'✦',3)
}
function scatter(k,x,y){
 if(S.loose.length>=28){returnFood(k,x,y);return}
 let i=0
 while(i<28&&S.loose.some(m=>dist(m.x-x,m.y-y)<64)){
 x=465+(i%7)*92;y=950-Math.floor(i/7)*95;i++
 }
 S.loose.push(dot(k,x,y,101))
}
let drag=null,modal='',page=0,fx=[],reaction=0,face=13,lastTalk=-5000,lastId=-1,start=now(),bell=false,hold=0,help=0,awake=true
function save(){dirty=true;try{localStorage.setItem(KEY,JSON.stringify(S));disk=true}catch{disk=false}}
function remember(){undo.push(clone({...S,book:[]}));if(undo.length>22)undo.shift()}
function back(){if(undo.length){let {street,visited,outfit,book,quiet,muted,minutes,freeze,paused,musicVolume,speechRate}=S;S={...undo.pop(),street,visited,outfit,book,quiet,muted,minutes,freeze,paused,musicVolume,speechRate};save()}tasting=null;reaction=0;modal='';drag=null;audio.pause()}
function talk(i,force=false,who){
 if(edition>=287&&i===lastId&&((!audio.paused&&now()-lastTalk<420)||(edition>=288&&!force&&now()-lastTalk<1800))){
  const src=characterClip(i,who??(tasting?.nest?tasting.who:undefined))
  if(audio.getAttribute('src')===src)return
 }
 if(S.muted||S.paused||document.hidden||(edition<288&&!force&&lastId===i&&now()-lastTalk<1800))return
 if(edition>=94)scoreDuck(380)
 audio.pause()
 audio.src=edition>=95?characterClip(i,who??(tasting?.nest?tasting.who:undefined)):sounds[i]
 audio.playbackRate=edition>=97&&(i<267||i>274)?(S.speechRate??1):edition>=94?1:1.09;audio.preservesPitch=edition>=94;audio.play().catch(()=>{});lastTalk=now();lastId=i
}
function burst(x,y,symbol='★',n=9){
 if(edition>=276&&fx.length+n>64)fx.splice(0,fx.length+n-64)
 for(let i=0;i<n;i++)fx.push({x,y,vx:(Math.random()-.5)*300,vy:-Math.random()*310-70,t:now(),symbol,color:['#fff9cf','#ec5853','#ffbf24','#78e2ca'][i%4]})
}
function react(k){if(k===2){previousSnack=null;return startTaste()}if(stories[k])return snack(k);face=13;reaction=now()+1550;talk(14,true);burst(810,283,'♥')}
function rr(x,y,w,h,r,fill,line,sw=3){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(line){c.lineWidth=sw;c.strokeStyle=line;c.stroke()}
}
function oval(x,y,w,h,col){
 c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fillStyle=col;c.fill()
}
function label(t,x,y,size=35,col='#6b3824'){
 c.font='bold '+size+'px "Trebuchet MS","Segoe UI Symbol",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y)
}
function shadow(x,y,w){let g=c.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,'#68340a88');g.addColorStop(1,'#6c270000');c.save();c.translate(0,y*.76);c.scale(1,.24);oval(x,y,w,w,g);c.restore()}
const icingCache=[]
function sprite(k,x,y,w,h=w,a=0,color=0){
 const s=items.naturalWidth/4,t=items.naturalHeight/4
 c.save();c.translate(x,y);if(a)c.rotate(a)
 if(k===9){
 if(!icingCache[color]){
 const buf=document.createElement('canvas');buf.width=buf.height=132
 const pen=buf.getContext('2d')
 if(color>=3)stripedCream(pen,color)
 else{
 if(color)pen.filter=color===1?'sepia(.6) saturate(3.3) hue-rotate(285deg)':'sepia(1) saturate(3) hue-rotate(320deg) brightness(.48)'
 pen.drawImage(items,s+3,t*2+3,s-6,t-6,0,0,132,132)}
 icingCache[color]=buf
 }
 c.drawImage(icingCache[color],-w/2,-h/2,w,h);c.restore();return
}
 c.drawImage(items,(k%4)*s+3,Math.floor(k/4)*t+3,s-6,t-6,-w/2,-h/2,w,h);c.restore()
}
function chip(x,y,r=43,fill='#fffae9'){
 oval(x,y+6,r,r,'#7b3e2480');oval(x,y,r,r,fill);c.lineWidth=3;c.strokeStyle='#fff7d6';c.stroke()
}
const icons={
 gear:'M0 -13A13 13 0 1 1 -.1 -13 M0 -20V-25 M0 20V25 M20 0H25 M-20 0H-25 M14 14L18 18 M-14 14L-18 18 M14 -14L18 -18 M-14 -14L-18 -18',
 undo:'M-19 -6H5 C26 -6 26 19 5 19H-4 M-6 -19L-20 -6L-6 7',
 heart:'M0 20L-18 3C-35 -15 -11 -30 0 -13 C11 -30 35 -15 18 3Z',
 sound:'M-20 -6H-11L1 -17V17L-11 6H-20Z M10 -9Q19 0 10 9 M18 -16Q35 0 18 16',
 off:'M-20 -6H-11L1 -17V17L-11 6H-20Z M10 -8L25 8 M25 -8L10 8',
 close:'M-13 -13L13 13 M13 -13L-13 13',
 album:'M-20 -16H20V16H-20Z M-20 10L-6 -3L4 7L11 0L20 10 M9 -9H10',
 plus:'M-17 0H17 M0 -17V17',
 check:'M-19 0L-5 15L22 -16'}
function icon(name,x,y,r=42,bg='#fffae9',ink='#16735c'){
 chip(x,y,r,bg);c.save();c.translate(x,y);c.lineWidth=5.8;c.lineCap=c.lineJoin='round';c.strokeStyle=ink;c.stroke(new Path2D(icons[name]));c.restore()
}
function toppings(marks,ox=0,oy=0,scale=1){
 for(const m of marks)if(m.cut&&[1,2,3].includes(m.k))fruitPic(m.k,m.cut,ox+m.x*scale,oy+m.y*scale,m.w*scale,m.a);else sprite(m.k,ox+m.x*scale,oy+m.y*scale,m.w*scale,m.w*.93*scale,m.a||0,m.color)
}
function cake(x,y,w,marks,shape=S.shape){
 const scale=w/588;shadow(x,y+198*scale,w*.60);if(shape>=0)cell(molds,shape,x,y,w,484*scale);else sprite(0,x,y,w,504*scale);toppings(marks,x-768*scale,y-736*scale,scale)
}
function tray(x,y,w,h){
 rr(x,y+12,w,h,52,'#a7582f99');rr(x,y,w,h,52,'#ffedc5','#fffbe1',7);rr(x+12,y+12,w-24,h-24,42,'#fce2b1','#eebf82',3)
}
const slots=[[1,144,598],[3,338,598],[2,144,786],[10,338,786]]
const pantry=[[4,392,550],[5,642,550],[6,892,550],[1,1142,550],[3,392,790],[2,642,790],[10,892,790],[14,1142,790]]
const topBar=[[60,'gear'],[165,'sound'],[1160,'undo'],[1265,'album'],[1370,'heart'],[1475,'plus']]
function drawTools(){
 tray(44,498,394,385)
 for(const [k,x,y] of slots){shadow(x,y+55,80);sprite(k,x,y,k===3?157:181)}
 shadow(1280,682,147);sprite(S.mode==='mix'?15:8,1280,588,254,221)
 if(S.mode==='cake'){
  for(let i=0;i<3;i++){let x=1170+125*i;chip(x,760,53,creamPair(S.cream).includes(i)?'#46b99d':'#fff3d7');sprite(9,x,758,93,90,0,i)}
  if(edition>=23)palettePreview()
 }else{
  for(let i=0;i<3;i++){let x=1170+i*125;shadow(x,799,64);sprite(4+i,x,753,117)}
 }
 shadow(1320,955,140);sprite(S.mode==='mix'?0:7,1320,901,195,158)
 if(S.mode==='cake')sprite(15,1350,870,135)
 shadow(228,978,115);sprite(14,225,932,179,136)
 S.basket.forEach((k,i)=>sprite(k,182+(i%4)*29,917-22*Math.floor(i/4),50))
}
function bowl(){
 shadow(768,916,296);sprite(7,768,755,602,533)
 if(S.ingredients.length){
  c.save();c.beginPath();c.ellipse(768,692,247,103,0,0,pi*2);c.clip()
  oval(768,704,260,115,batterShade())
  foam();for(let i=0;i<7;i++){c.beginPath();c.ellipse(768,698,48+i*26,19+i*11,0,swirl+i,swirl+i+3);c.strokeStyle='#fff6d077';c.lineWidth=11;c.stroke()}
  S.ingredients.slice(-9).forEach((k,i)=>{const a=i*2.4+swirl,x=768+143*Math.cos(a),y=698+50*Math.sin(a)
   let sz=Math.max(0,102-S.mix/9)
   if(k===5){oval(x,y,sz*.48,sz*.32,'#ffffe3');oval(x,y,sz*.29,sz*.23,'#ffae16')}
   else if(k===4||k===6)oval(x,y,sz*.72,sz*.3,'#fffdeb')
   else sprite(k,x,y,sz)
  });c.restore()
 }
 if(drag?.stir)sprite(15,drag.x+41,drag.y-60,235)
 else if(liftAt>now()&&S.mix>30){const f=(liftAt-now())/1100;cell(molds,8,878,537+70*f,265);oval(791,617+(1-f)*107,8,13,'#ffe29b')}
 if(S.mix>350){c.strokeStyle='#ffe589';c.lineWidth=9;c.beginPath();c.roundRect(351,300,187,152,23);c.stroke()}
 if(now()<help)sprite(13,750,231,440)
}
function overlay(){
 if(!modal)return
 c.fillStyle='#42231180';c.fillRect(0,0,1536,1024);tray(198,142,1140,798)
 icon('close',1290,185)
 const titles={fridge:'Pick a treat',album:'My cakes',pay:'Little shop',basket:'My basket',serve:'Share a slice',new:'Bake another?',rest:'Good night!'}
 label(titles[modal],768,226,56)
 if(modal==='fridge'||modal==='basket'){
 const list=modal==='fridge'?pantry:S.basket.map((k,i)=>[k,402+i%4*244,372+Math.floor(i/4)*202])
 if(!list.length)sprite(14,768,574,384)
 for(const [k,x,y] of list){chip(x,y,modal==='fridge'?106:85);sprite(k,x,y,modal==='fridge'?184:146)}
 if(modal==='fridge'){label('Tap to pack   •   Drag to play',768,326,34); S.basket.forEach((k,i)=>sprite(k,1098+i%4*28,774-23*Math.floor(i/4),47))}
 }else if(modal==='album'){
 if(!S.book.length){icon('heart',768,500,85,'#f66b64','white');label('Save your first cake!',768,691,39)}
 S.book.slice(page*6,page*6+6).forEach(shelfCake)
 S.book.slice(page*6,page*6+6).forEach((b,i)=>showRecipe(b,448+320*(i%3),569+298*Math.floor(i/3)))
 if(page>0)label('◀',265,575,56)
 if(page*6+6<S.book.length)label('▶',1270,575,56)
 }else if(modal==='pay'){
 cake(548,558,442,S.marks);toy(4,773,805,162);sprite(11,1030,530,292);label('× '+S.pays,1030,741,46)
 }else if(modal==='serve'||modal==='new'){
 cake(768,511,453,S.marks)
 if(modal==='serve'){
  sliceBadge(475,508);label('Cut',475,634,38)
  toy(3,900,817,164);label('Gift',900,920,30)
 }else icon('check',900,826,62,'#27886c','#fff')
 icon('close',636,826,62)
 }
}
let dirty=true,latest=0
let townHiddenAt=null
function frame(){
 if(!awake)return
 if(edition>=282&&!dirty&&!drag&&now()-latest<15){requestAnimationFrame(frame);return}
 if(edition>=127&&mallets.size&&(S.muted||S.paused||bell||$('family').open))stopMallets()
 if(edition>=283&&$('family').open){
  lastTick=now();musicLevel();requestAnimationFrame(frame);return
 }
 if(edition>=94)scoreFrame()
 let t=now(),dt=bell||S.paused||$('family').open?0:Math.min(120,t-lastTick);lastTick=t
 if(!dirty&&!fingerGlow&&gearFinger===null&&!(S.mode==="mix"&&(Math.abs(spin)>.03||bubbles.length))&&!drag&&!S.kitchen&&!tasting&&t>liftAt&&!fx.length&&!returns.length&&!servedCake&&reaction<t&&help<t&&t-latest<520){requestAnimationFrame(frame);return}
 latest=t;dirty=false
 const covered=edition>=281&&!!tasting?.breakfast
 const opaque=edition>=281&&(covered||tasting?.plaza&&!tasting.rail||tasting?.nest)
 if(!opaque){
 c.drawImage(shop,0,0,1536,1024)
 if(S.room.wide){roomScene(t,dt)}else{
 if(reaction>t){sprite(face,750,231,433,426)}
 if(S.nose&&reaction<=t)sprite(9,825,299,91,77)
 drawTools()
 if(S.mode==='cake'){
 drawWork();partyButton();boardButton();if(S.platter.length)dishIcon(448,927)
 }else bowl()
 toppings(S.loose)
 if(servedCake){
 const f=Math.min(1,(t-delivered)/730)
 cake(768+585*f,736-399*f-300*Math.sin(pi*f),430-304*f,servedCake,servedShape)
 if(t-delivered>5500)servedCake=null
 }
 returns=returns.filter(r=>t-r.time<680)
 for(const r of returns){
 const f=(t-r.time)/680;sprite(r.k,r.x*(1-f)+140*f,r.y*(1-f)+214*f-128*Math.sin(f*pi),100-f*50)
 }
 for(const [x,id] of topBar){let red=id==='heart';icon(id==='sound'&&S.muted?'off':id,x,60,40,red?'#e75152':'#fffae9',red?'white':id==='undo'&&!undo.length?'#bda998':'#136653')}
 benchExtras()}
 if(edition>=26&&!S.kitchen&&!tasting)marketBadge()
 if(edition>=28&&!S.kitchen&&!tasting&&!modal)townButton(S.room.wide?321:541,70)
 if(!disk)label('⚠',60,152,46,'#c32')
 overlay()
 if(drag?.task!=='carry'&&drag?.k&&drag.moved){shadow(drag.x,drag.y,97);sprite(drag.k,drag.x,drag.y-45,164)}
 if(drag?.pipe&&t-drag.t>250&&inside(drag.x,drag.y))cream(drag.x,drag.y)
 if(drag?.pipe)sprite(8,drag.x+83,drag.y-85,211,211,0,S.cream)
 }
 if(S.kitchen)bakeScene(t,dt);else if(tasting&&!covered)tasteScene(dt)
 const breakfastFront=edition>=276&&!!tasting?.breakfast
 if(breakfastFront)breakfastLayer(tasting,dt)
 fx=fx.filter(p=>t-p.t<970)
 for(let p of fx){let f=(t-p.t)/1000;c.globalAlpha=1-f;label(p.symbol,p.x+f*p.vx,p.y+p.vy*f+212*f*f,45,p.color)}c.globalAlpha=1
 if(edition>=142&&!covered)drawRoute()
 if(edition>=226&&tasting&&!tasting.breakfast)visitLayer(tasting,dt)
 if(edition>=236&&tasting&&!breakfastFront)breakfastLayer(tasting,dt)
 if(edition>=287)fingerFeedback(t)
 if(S.paused||bell){c.fillStyle='#20234aab';c.fillRect(0,0,1536,1024);label('☾',768,366,168,'#fff4c0');label('Time to rest',768,527,69,'#fff4c0');if(!S.paused)icon('check',768,682,61);icon('gear',60,60)}
 if(S.minutes&&!S.paused&&!bell&&t-start>=S.minutes*60000){talk(22,true);S.paused=S.freeze;bell=true;cancel();save()}
 requestAnimationFrame(frame)
}
function inside(x,y){return underIcing(x,y)}
function dot(k,x,y,w,color=0){return {k,x,y,w,color,a:k===9?0:(Math.random()-.5)*.54}}
function add(k,x,y){
 if(S.mode==='mix'){
 if(S.ingredients.length>=50){returnFood(k,x,y);return}
 S.ingredients.push(k);S.mix*=.48;burst(768,680,'✦',4)
 }else{
 if(k===4||k===5||k===6){if(S.ingredients.length>=50){returnFood(k,x,y);return}S.mode='mix';S.ingredients.push(k);S.mix*=.48;talk(phrase[k]);return}
 if(!inside(x,y)){let a=S.marks.filter(m=>m.k!==9).length*2.4;x=768+137*Math.cos(a);y=674+70*Math.sin(a)}
 if(S.marks.length>=2400){returnFood(k,x,y);return}S.marks.push(dot(k,x,y,k===3?77:108))
 }
 talk(phrase[k])
}
function cream(x,y){
 if(!inside(x,y)||S.marks.length>=2400)return
 let last=S.marks.at(-1)
 if(last&&last.k===9&&last.color===S.cream&&dist(last.x-x,last.y-y)<10){last.w=Math.min(128,last.w+3);return}
 S.marks.push(dot(9,x,y,60,S.cream))
}
function keep(){
 if(S.book.length>=60){modal='album';page=0;talk(26);return}
 let b={shape:S.shape??-1,marks:clone(S.marks),ingredients:clone(S.baked)}
 if(edition>=25&&S.candles?.sticks.length)b.candles=clone(S.candles)
 if(JSON.stringify(b)!==JSON.stringify(S.book[0])){S.book.unshift(b);S.book.length=Math.min(60,S.book.length)}
 burst(1366,125,'♥',20);talk(20);save()
}
function playArea(x,y){
 return S.mode==='cake'?inside(x,y):dist((x-768)/304,(y-717)/238)<1
}
function feed(k,x,y){
 if(y<475&&x>550&&x<958){
 if(y<180&&[1,2,3,10].includes(k)){if(S.room.hat)pack(S.room.hat);S.room.hat=k;talk(127,true)}
 else if(k===9){S.nose=false;creamPlay()}else react(k)
 return true}
 if(x>1310&&y<458){talk(16);burst(1425,303,'♥');S.served++;return true}
 return false
}
function pack(k){
 if(S.basket.length<12){S.basket.push(k);burst(227,928,'✦');talk(phrase[k])}
 else{let l=S.basket.shift();S.basket.push(k);scatter(l,390,933);talk(26)}
}
function clickPanel(x,y){
 if(dist(x-1290,y-185)<69||x<198||x>1338||y<142||y>940){modal='';return}
 if(modal==='album'){
 if(x<318&&page>0){page--;return}
 if(x>1217&&page*6+6<S.book.length){page++;return}
 for(let i=0;i<6;i++)if(dist(x-448-320*(i%3),y-452-298*Math.floor(i/3))<152){
 let b=S.book[6*page+i];if(b){remember();S.room.fallen=false;S.shape=b.shape??-1;S.candles=b.candles?clone(b.candles):null;S.marks=clone(b.marks);S.baked=clone(b.ingredients);S.mode='cake';S.mix=0;modal='';talk(20);save()}return}
 }else if(modal==='pay'&&dist(x-773,y-805)<105){modal='';startSale()}
 else if(modal==='pay'&&dist(x-1030,y-530)<184){remember();S.pays++;talk(24);burst(1210,330);modal='';save()}
 else if(['serve','new'].includes(modal)){
 if(modal==='serve'&&y>320&&y<715&&x>326&&x<1030)return startSharing()
 if(dist(x-636,y-826)<83){modal='';return}
 if(dist(x-900,y-826)<83){
 remember()
 S.candles=null
 if(modal==='serve'){S.room.fallen=false;servedShape=S.shape;S.shape=-1;servedCake=clone(S.marks);delivered=now();S.served++;talk(16);burst(1424,300,'♥',19);S.marks=[];S.baked=[];S.mode='cake';S.mix=0}
 else {const {pays,served,basket,platter,room}=S;room.fallen=false;Object.assign(S,defaults(),{pays,served,basket,platter,room});talk(34)}
 modal='';save()}}
}
function action(x,y){
 if(modal){clickPanel(x,y);return}
 if(y<119){
 let hit=topBar.find(([xx])=>Math.abs(xx-x)<51)?.[1]
 if(hit==='sound'){S.muted=!S.muted;audio.pause();talk(23)}
 if(hit==='undo')back()
 if(hit==='album'){modal='album';page=0}
 if(hit==='heart'){if(S.mode==='cake')keep();else talk(8)}
 if(hit==='plus')modal='new'
 if(hit)return}
 if(y<476){
 if(x<260){modal='fridge';talk(29)}
 else if(x<547){
 if(y<293||S.mode!=='mix'){remember();S.mode='mix';talk(7)}
 else if(!S.ingredients.length){modal='fridge';talk(29)}
 else beginOven()
 }else if(x<950){
 if(S.nose){remember();S.nose=false;talk(19)}
 else if(S.mode==='mix'){S.room.helper=!S.room.helper;talk(S.room.helper?35:125,true)}
 else {
 const foods=[...S.baked,...S.marks.map(m=>m.k)]
 react(foods.includes(2)?2:foods.reverse().find(k=>stories[k]))
 }}
 else if(x<1177){modal='album';page=0}
 else if(S.mode==='mix'){burst(442,383);talk(S.ingredients.length?9:7,true)}
 else if(x<1310){modal='pay';talk(17)}
 else{modal='serve';talk(21)}
 }else if(x<450&&y>=870){modal='basket';talk(30)}
 else if(x>1080&&y>828){remember();S.mode=S.mode==='mix'?'cake':'mix';talk(S.mode==='mix'?7:12)}
 else if(x>1080&&y>690&&S.mode==='cake'){S.cream=Math.max(0,Math.min(2,Math.round((x-1170)/125)));talk(12);burst(x,y,'✦',4)}
 else if(x>1080&&S.mode==='mix'){talk(8);burst(767,682,'✦',4)}
 else if(x>1080){talk(12);burst(774,622,'✦',4)}
}
function coords(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*1536/r.width,(e.clientY-r.top)*1024/r.height]}
let gearFinger=null
function clearGear(){clearTimeout(hold);gearFinger=null}
// A short slide on a chunky object still counts as a tap. Keep strokes and instruments precise.
const tapFriendly=new Set(['snack','brush','cloth','soap','pal','prop','shelfItem','bagItem','coin','sow','plot','water','cloud','harvest','cart','rider','friend','push','street','breakfast','tickle'])
const cancelOnSlide=new Set(['townEntry','marketEntry','farmBack','farmHome','barnExit','yard','backShop','takeHome','leaveMusic','leaveBand','leaveTrain','closeLetter','closeReply','exitCard','audio','turn','station','erase','clearStars','clearStamp','pickStop','visit','pondGate','exit'])
function toddlerTravelLimit(p){
 if(p.task==='breakfast'&&['exit','reset','restore','save','sound','open'].includes(p.meal))return 84
 return cancelOnSlide.has(p.task)?84:Infinity
}
let fingerGlow=null,gearTime=0
function fingerFeedback(t){
 if(gearFinger!==null){
  c.save();c.beginPath();c.arc(60,60,47,-pi/2,2*pi*limit((t-gearTime)/850)-pi/2)
  c.strokeStyle='#24aa86';c.lineWidth=8;c.lineCap='round';c.stroke();c.restore()
 }
 const a=fingerGlow
 if(!a)return
 const u=(t-a.t)/330
 if(u>=1){fingerGlow=null;return}
 c.save();c.globalAlpha=.8*(1-u)
 c.beginPath();c.arc(a.x,a.y,24+45*u,0,pi*2);c.lineWidth=6;c.strokeStyle='#fffdf4';c.stroke()
 c.lineWidth=2;c.strokeStyle='#238879';c.stroke();c.restore()
}
function down(e){
 unlockSounds()
 const spare=edition>=287&&e.pointerType==='touch'&&!drag&&gearFinger===null
 if(edition>=127&&!spare&&!e.isPrimary&&!S.paused&&!bell&&!$('family').open){
  const [x,y]=coords(e)
  if(tasting?.nest&&tasting.music&&!tasting.favorites){
   const k=musicKey(x,y)
   if(k>=0){hitKey(tasting,k);storeTune(tasting)}
  }else if(tasting?.band){
   const k=bandKey(x,y)
   if(k>=0)bandHit(tasting.band,k,true)
  }else if(tasting?.rail?.dark&&!tasting.rail.sky.book){
   const k=starKey(x,y)
   if(k>=0)starPlay(tasting.rail,k)
  }
  return
 }
 if(drag||(!spare&&!e.isPrimary)||e.button!==0||gearFinger!==null)return
 let [x,y]=coords(e);canvas.setPointerCapture(e.pointerId)
 if(dist(x-60,y-60)<60){gearFinger=e.pointerId;gearTime=now();hold=setTimeout(openFamily,850);return}
 if(bell||S.paused){if(!S.paused&&dist(x-768,y-682)<95){bell=false;start=now()}return}
 drag={x,y,x0:x,y0:y,id:e.pointerId,t:now()}
 if(edition>=287&&e.pointerType==='touch'){
  drag.touch=true
  fingerGlow={x,y,t:drag.t}
 }
 if(edition>=236&&tasting&&breakfastDown(tasting,x,y)){drag.task='breakfast';return}
 if(edition>=226&&tasting&&visitDown(tasting,x,y)){drag.task='visitBag';return}
 if(edition>=142&&dist(x-60,y-169)<52&&routeAction()){
  drag.task='route';drag.route=routeAction();return
 }
 if(S.kitchen||tasting){drag.task=specialDown(x,y);return}
 if(modal){
 const list=modal==='fridge'?pantry:modal==='basket'?S.basket.map((k,i)=>[k,402+i%4*244,372+Math.floor(i/4)*202]):[]
 let j=list.findIndex(([,a,b])=>dist(x-a,y-b)<110)
 if(j>=0){drag.k=list[j][0];drag.source=modal;drag.index=j}
 else drag.panel=true
 return}
 if(edition>=28&&dist(x-(S.room.wide?321:541),y-70)<61){drag.task='townEntry';return}
 if(edition>=26&&dist(x-(S.room.wide?1130:410),y-76)<74){drag.task='marketEntry';return}
 if(S.room.wide){drag.task=roomDown(drag);return}
 if(dist(x-278,y-60)<56){drag.task='home';return}
 if(S.room.hat&&dist(x-728,y-113)<73){drag.task='hat';return}
 if(S.mode==='cake'&&dist(x-768,y-906)<127){drag.task='spill';return}
 if(S.loose.length&&S.mode==='cake'&&dist(x-1083,y-928)<48){drag.task='tidy';return}
 let j=S.loose.findLastIndex(m=>dist(x-m.x,y-m.y)<m.w*.55)
 if(j!==-1){remember();drag.k=S.loose.splice(j,1)[0].k;drag.loose=true;return}
 if(S.mode==='cake'&&S.platter.length&&dist(x-448,y-927)<83){drag.task='viewDish';return}
 if(S.mode==='cake'&&dist(x-482,y-539)<65){drag.task='openBoard';return}
 if(S.mode==='cake'&&dist(x-1063,y-539)<67){drag.task='birthday';return}
 if(edition>=23&&S.mode==='cake'&&creamChoice(x,y)>=0){drag.swatch=creamChoice(x,y);drag.task='swatch';return}
 if(y<477)return
 let list=S.mode==='mix'?[...slots,[4,1170,753],[5,1295,753],[6,1420,753]]:slots
 let k=list.find(([,a,b])=>dist(x-a,y-b)<96)?.[0]
 if(k){drag.k=k;return}
 if(x>1110&&y<687){drag.k=S.mode==='mix'?15:9;return}
 if(S.mode==='cake'&&playArea(x,y)){
 remember()
 let n=S.marks.findLastIndex(m=>m.k!==9&&dist(x-m.x,y-m.y)<m.w*.46)
 if(n>=0){drag.piece=S.marks.splice(n,1)[0];drag.k=drag.piece.k;drag.placed=true;return}
 drag.pipe=true;cream(x,y);talk(12)
 }else if(S.mode==='mix'&&playArea(x,y)){remember();drag.stir=true;if(!S.ingredients.length){S.ingredients=[6];talk(5)}else talk(8)}
}
function move(e){
 if(gearFinger===e.pointerId){const [x,y]=coords(e);if(dist(x-60,y-60)>77)clearGear();return}
 if(!drag||drag.id!==e.pointerId)return
 const p=drag,[x,y]=coords(e),d=dist(x-p.x,y-p.y)
 const travel=dist(x-p.x0,y-p.y0)
 if(p.touch&&travel>toddlerTravelLimit(p))p.slidOff=true
 if(travel>(p.touch&&tapFriendly.has(p.task)?42:14))p.moved=true
 if(p.task==='breakfast'){breakfastMove(tasting?.breakfast,p,x,y);p.x=x;p.y=y;return}
 if(p.task==='route'||p.task==='visitBag'){p.x=x;p.y=y;return}
 if(tasting?.pizza){pizzaMove(tasting,p,x,y);p.x=x;p.y=y;return}
 if(tasting?.rail?.dark){skyMove(tasting.rail,p,x,y);p.x=x;p.y=y;return}
 if(tasting?.farm){farmMove(tasting,p,x,y);p.x=x;p.y=y;return}
 if(tasting?.salon){salonMove(tasting,p,x,y);p.x=x;p.y=y;return}
 if(tasting?.nest){nestMove(tasting,p,x,y,d);p.x=x;p.y=y;return}
 if(tasting?.sharing&&p.task==='wipe')careMove(tasting,p,x,y)
 if(p.task==='paint'&&tasting?.painting)return paintStroke(tasting,p,x,y,d)
 if(p.task==='wind'&&tasting?.party)wind(tasting,p,x,y,d)
 if(p.task==='slice'&&tasting?.cutting)cutMove(tasting,p,x,y)
 if(p.task==='prep'&&tasting?.prep)prepMotion(tasting,p,x,y,d)
 if(p.source&&p.moved){
  modal=''
  if(S.room.wide&&p.k!==14)p.task='carry'
 }
 if(S.room.wide&&p.task)roomMove(p,x,y)
 if((p.k===9||p.k===15)&&p.moved&&playArea(x,y)){
 if(p.k===9)p.beforePipe=clone(S.marks)
 remember();p.pipe=p.k===9;p.stir=p.k===15;p.k=0;talk(p.pipe?12:8)}
 if(p.pipe){
 for(let n=1;n<=Math.min(70,Math.ceil(d/9));n++){let f=n/Math.min(70,Math.ceil(d/9));cream(p.x+(x-p.x)*f,p.y+(y-p.y)*f)}
 }
 if(p.stir&&playArea(x,y)){
 stirBy(p,x,y,d);let before=S.mix;S.mix=Math.min(5000,S.mix+Math.min(d,120))
 if(before<350&&S.mix>=350){talk(9);burst(447,342)}
 if(d>53&&S.mix>640&&Math.random()<.32)burst(x,y,'•',4)
 }
 p.x=x;p.y=y
}
function release(e){
 if(e.pointerId===gearFinger)clearGear()
 if(!drag||drag.id!==e.pointerId)return
 move(e)
 const p=drag;drag=null
 if(p.slidOff){dirty=true;return}
 if(p.touch&&!p.moved&&tapFriendly.has(p.task)){p.x=p.x0;p.y=p.y0}
 const {x,y,k}=p
 if(p.task==='breakfast')return breakfastUp(tasting,p)
 if(p.task==='visitBag')return visitUp(tasting,p)
 if(p.task==='route'){if(dist(p.x-60,p.y-169)<60)followRoute(p.route);return}
 if(p.task==='townEntry'){toPlaza();return}
 if(tasting?.pizza)return pizzaUp(tasting,p)
 if(tasting?.farm||tasting?.salon||tasting?.nest||tasting?.plaza||tasting?.counter){townRelease(tasting,p);return}
 if(p.task==='marketEntry'){if(edition>=142)rememberPlace('bakery');openMarket();return}
 if(tasting?.market){marketUp(tasting,p);return}
 if(S.room.wide&&!tasting&&!S.kitchen&&p.task){
  roomUp(p);return
 }
 if(p.task==='swatch')return paletteDrop(p)
 if(p.task==='home'){S.room.wide=true;save();return}
 if(p.task==='hat'){remember();pack(S.room.hat);S.room.hat=0;save();return}
 if(p.task==='tidy'){remember();S.loose=[];talk(136);save();return}
 if(p.task==='spill'){spillUp(p);return}
 if(p.task){specialUp(p);return}
 if(p.stir)liftAt=now()+1100
 if(p.panel){clickPanel(x,y);return}
 if(p.pipe||p.stir){if(p.pipe&&x>550&&x<958&&y<475){if(p.beforePipe)S.marks=p.beforePipe;feed(9,x,y)}save();return}
 if(!k){action(p.x0,p.y0);save();return}
 if(!p.loose&&!p.placed)remember()
 if(p.source==='basket')S.basket.splice(p.index,1)
 if(k===14){modal='basket';return}
 if(S.room.wide&&p.source==='basket')openBench('cake')
 if(k===9||k===15){if(k!==9||!feed(k,x,y))action(p.x0,p.y0);save();return}
 if(p.source==='fridge'&&!p.moved){pack(k);burst(x,y,'★',5);save();return}
 modal=''
 if(p.piece?.cut&&(!p.moved||inside(x,y))){
  S.marks.push({...p.piece,x:p.moved?x:p.x0,y:p.moved?y:p.y0})
 }
 else if(!p.moved&&p.placed){add(k,p.x0,p.y0)}
 else if(!p.moved)add(k,768+Math.cos(S.marks.length*2.4)*143,674+Math.sin(S.marks.length*2.4)*73)
 else if(S.mode==='mix'&&[4,5,6].includes(k)&&S.ingredients.length<50&&playArea(x,y)){
  beginPrep(k);return
 }
 else if(feed(k,x,y)){}
 else if(x<440&&y>=860)pack(k)
 else if(playArea(x,y)||dist((x-768)/268,(y-674)/145)<1)add(k,x,y)
 else if(x<260&&y<458){talk(19)}
 else {scatter(k,Math.min(1460,Math.max(68,x)),Math.max(475,Math.min(y,953)));talk(phrase[k])}
 save()
}
function cancel(e){
 if(e?.type==='pointercancel'&&e.pointerId!==drag?.id&&e.pointerId!==gearFinger)return
 if(tasting?.cutting)for(const m of tasting.parts)delete m.hit
 clearGear()
 if(drag?.placed||drag?.loose)back()
 drag=null;save()
}
function openFamily(){
 if(edition>=97){$('speechRate').value=String(S.speechRate??1);$('castStatus').textContent='点头像试听。'}
 if(edition>=94){$('scoreChoice').hidden=false;$('scoreVolume').value=String(S.musicVolume??.55)}
 cancel();familyInfo();$('quiet').checked=S.quiet;$('minutes').value=S.minutes;$('freeze').checked=S.freeze;$('msg').textContent=disk?'':'当前浏览器不允许保存。请导出备份。';$('family').showModal();audio.pause()
}
$('resume').onclick=()=>{if(edition>=97){$('castPreview').pause();S.speechRate=+$('speechRate').value}if(edition>=94)S.musicVolume=+$('scoreVolume').value;S.quiet=$('quiet').checked;S.minutes=+$('minutes').value;S.freeze=$('freeze').checked;S.paused=bell=false;start=now();$('family').close();save()}
$('backup').onclick=()=>{let a=document.createElement('a');a.download='berry-bakery.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
$('restore').onclick=()=>$('input').click()
$('input').onchange=async e=>{try{let f=e.target.files[0];if(f.size>24000000)throw Error()
 const data=validated(JSON.parse(await f.text()));if(confirm('用备份替换当前进度和收藏吗？')){localStorage.setItem(KEY,JSON.stringify(data));S=data;disk=true;familyInfo();$('quiet').checked=S.quiet;modal='';undo.length=0;tasting=null;save();$('minutes').value=S.minutes;$('freeze').checked=S.freeze;$('msg').textContent='已恢复收藏和进度。'}}
 catch{$('msg').textContent='备份格式不对或本机空间不足，原进度已保留。'}e.target.value=''}
canvas.addEventListener('pointerup',()=>dirty=true);canvas.addEventListener('pointerdown',()=>dirty=true);canvas.onpointerdown=down;canvas.onpointermove=move;canvas.onpointerup=release;canvas.onpointercancel=cancel
canvas.oncontextmenu=e=>e.preventDefault()
if(edition>=275){
 canvas.addEventListener('lostpointercapture',e=>{
  if(drag?.id===e.pointerId||gearFinger===e.pointerId)cancel()
 })
 window.addEventListener('blur',()=>{if(drag||gearFinger!==null)cancel()})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(edition>=279)townHiddenAt=now();if(edition>=127)stopMallets();audio.pause();if(edition>=97)$('castPreview').pause();if(edition>=94)musicLevel();cancel();awake=false}else if(!awake){
 if(edition>=279&&townHiddenAt!==null){start+=now()-Math.max(start,townHiddenAt);townHiddenAt=null}
 lastTick=now();awake=true;dirty=true;requestAnimationFrame(frame)
}})
window.addEventListener('pagehide',cancel)
if(edition>=97)loadCastPanel()
if(edition>=94){
 audio.addEventListener('ended',()=>scoreDuck(200))
 canvas.addEventListener('pointerup',()=>{if(!S.muted)unlockSounds();musicLevel()})
}
if(edition>=28&&!S.kitchen&&!S.visited)toPlaza(false)
if(edition>=284){
 c.fillStyle='#fff0cf';c.fillRect(0,0,1536,1024)
 for(let i=0;i<3;i++)walkingPal(i,435+333*i,526,410,'smile',true)
}
Promise.all([...(edition>=136?[juiceArt.decode()]:[]),...(edition>=99?sandPics.map(pic=>pic.decode()):[]),...(edition>=82?railPics.map(pic=>pic.decode()):[]),...(edition>=73?icePics.map(pic=>pic.decode()):[]),...(edition>=70?dayPics.map(pic=>pic.decode()):[]),...(edition>=67?kittyPics.map(pic=>pic.decode()):[]),...(edition>=65?[swimArt.decode()]:[]),...(edition>=61?[lakeArt.decode(),pondArt.decode()]:[]),...(edition>=58?[petalArt.decode(),gardenArt.decode()]:[]),...(edition>=56?poseArt.map(a=>a.decode()):[]),...(edition>=55?[deliveryArt.decode()]:[]),...(edition>=53?[barnArt.decode(),barnKit.decode()]:[]),...(edition>=52?[orchard.decode(),sprouts.decode()]:[]),...(edition>=49?stylePics.map(a=>a.decode()):[]),...(edition>=47?[dollArt.decode()]:[]),...(edition>=46?[playArt.decode()]:[]),...(edition>=28?[plazaPic.decode(),kitPic.decode(),marketArt.decode()]:[]),crumbsPic.decode(),wide.decode(),toys.decode(),bunnyArt.decode(),fruitArt.decode(),partyRoom.decode(),puffBear.decode(),portraits.decode(),flavors.decode(),items.decode(),shop.decode(),molds.decode(),tastePic.decode(),ovenPic.decode()]).then(frame).catch(e=>{
 if(edition<285)throw e
 console.error(e.message)
 rr(470,728,596,138,64,'#167669')
 label('↻  Try again',768,798,60,'white')
 canvas.onpointerdown=()=>location.reload()
 canvas.onpointerup=null
})
