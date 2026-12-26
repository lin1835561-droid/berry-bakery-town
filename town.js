const wide=new Image(),toys=new Image()
wide.src='@wide';toys.src='@shoptoys'
const roomDefaults=()=>({wide:true,offset:0,people:[1015,2020,666],roles:[0,1,2],floor:[],hat:0,helper:false,fallen:false,likes:[0,0],sale:0,customer:1})
function checkRoom(x){
 const r=x.room??=roomDefaults()
 const between=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b
 const list=(a,n,fn)=>Array.isArray(a)&&a.length===n&&a.every(fn)
 if(![undefined,0,1,2].includes(r.paid)||!between(r.offset,0,1536)||!list(r.people,3,n=>between(n,0,3072))||!list(r.roles,3,n=>[0,1,2].includes(n))||!list(r.likes,2,n=>between(n,0,1e9))||![0,1,2,3,10].includes(r.hat)||![0,1,2,3,4].includes(r.sale)||![0,1,2].includes(r.customer)||!Array.isArray(r.floor)||r.floor.length>36||!r.floor.every(m=>m&&types.includes(m.k)&&between(m.x,0,3072)&&between(m.y,0,1024)))throw Error()
 if(![r.wide,r.helper,r.fallen].every(v=>typeof v==='boolean'))throw Error()
}
function toy(i,x,y,w){
 if(edition>=271&&i>=0&&i<3)return walkingPal(i,x,y,w)
 const a=toys.width/3,b=toys.height/2
 c.drawImage(toys,i%3*a+3,i<3?3:b+3,a-6,b-6,x-w/2,y-w/2,w,w)
}
function awning(x=278,y=60){
 chip(x,y,44);rr(x-24,y-11,48,33,5,'#37a389');rr(x-7,y+1,14,22,3,'#ffe9bd')
 for(let i=0;i<5;i++)rr(x-29+11.5*i,y-22,12,21,5,i%2?'#ffe2b9':'#e35546')
}
function roomScene(t,dt){
 const r=S.room,p=drag
 if(p?.task==='carry'&&p.moved&&dt){
  const step=p.x<112?-dt:p.x>1424?dt:0
  r.offset=limit(r.offset+step,0,1536)
 }
 c.drawImage(wide,-r.offset,0,3072,1024)
 for(let i=0;i<3;i++){
  const held=p?.task==='person'&&p.who===i&&p.moved
  const x=held?p.x:r.people[i]-r.offset,y=held?p.y:813
  if(x< -190||x>1726)continue
  shadow(x,974,148);if(edition>=50&&i===2)styledDoll(x,y,339);else toy(i,x,y,339)
  if(i===0&&r.hat)sprite(r.hat,x-20,y-150,91)
  {
   chip(x+101,y+53,38)
   sprite([15,11,14][r.roles[i]],x+101,y+53,62)
  }
 }
 for(const m of r.floor)if(!(p?.task==='carry'&&p.pick===m&&p.moved))sprite(m.k,m.x-r.offset,m.y,127)
 if(p?.task==='carry'&&p.moved)sprite(p.k,p.x,p.y-60,144)
 rr(598,36,340,20,10,'#55312188');rr(598+r.offset/1536*170,36,170,20,10,'#fff7d6')
 for(const side of [-1,1]){
  if(side===-1?r.offset<10:r.offset>1526)continue
  chip(768+side*704,560,43);label(side===1?'›':'‹',768+side*704,552,73,'#287e67')
 }
 chip(1420,918,87);sprite(14,1420,912,158,131)
 S.basket.slice(-4).forEach((k,i)=>sprite(k,1373+i*30,906,54))
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60)
 chip(1445,80,59);cake(1445,82,104,S.marks)
 if(edition>=176&&!tasting)pizzaDoor()
 if(r.floor.length){chip(1302,80,49);label('✦',1302,80,56,'#168576')}
}
function openBench(mode){
 S.room.wide=false;S.mode=mode;modal='';save()
}
function roomDown(p){
 const {x,y}=p,r=S.room
 if(edition>=176&&dist(x-482,y-80)<78)return 'pizzaDoor'
 if(y<150||x>1310&&y>810||Math.abs(y-560)<80&&(x<126||x>1410))return 'nav'
 const X=r.offset+x
 const pick=r.floor.findLast(m=>dist(m.x-X,m.y-y)<74)
 if(pick){p.k=pick.k;p.pick=pick;return 'carry'}
 if(X<378&&y>356&&y<579){p.k=1;return 'carry'}
 if(y>685){
  const i=r.people.findLastIndex(v=>Math.abs(v-X)<125)
  if(i>=0){p.who=i;return 'person'}
 }
 return 'walk'
}
function roomMove(p,x,y){
 if(p.task==='walk')S.room.offset=limit(S.room.offset+p.x-x,0,1536)
}
function roomUp(p){
 const r=S.room,{x,y,moved,task,k}=p,X=x+r.offset
 if(task==='pizzaDoor')return beginPizza()
 if(task==='nav'){
  if(y<144&&x<238){S.muted=!S.muted;audio.pause()}
  else if(x>1360&&y<160)openBench('cake')
  else if(y<150&&x>1220&&r.floor.length){remember();r.floor=[];talk(136)}
  else if(y>810&&x>1310){modal='basket';talk(30)}
  else if(Math.abs(y-560)<80)r.offset=x>768?1536:0
 }else if(task==='person'){
  if(moved)r.people[p.who]=limit(X,130,2942)
  else {roleChange(r,p.who);burst(x,y,'✦')}
 }else if(task==='carry'&&(moved||p.pick)){
  remember()
  if(p.source==='basket')S.basket.splice(p.index,1)
  if(p.pick)r.floor.splice(r.floor.indexOf(p.pick),1)
  if(y>801&&x>1290||!moved){pack(k);talk(119,true)}
  else if(y<680&&X>882&&X<1880){openBench(X<1387?'mix':'cake');add(k,768,675)}
  else if(r.floor.length<36)r.floor.push({k,x:limit(X,68,3004),y:limit(y,200,944)})
  else pack(k)
 }else if(!moved){
  if(X<385){modal='fridge';talk(29)}
  else if(X<883&&y>425){openBench('mix');if(!S.ingredients.length)S.ingredients=[6];beginOven()}
  else if(X<1388)openBench('mix')
  else if(X<1885)openBench('cake')
  else if(X<2268){openBench('cake');modal='album';page=0}
  else if(X<2590){openBench('cake');startSale()}
  else {openBench('cake');if(S.platter.length)openDish();else birthday()}
 }
 save()
}
function saleScene(r,dt){
 const b=S.room,s=b.sale
 r.age+=dt
 c.fillStyle='#402008ae';c.fillRect(0,0,1536,1024)
 tray(139,111,1258,826)
 const phrases=["Let's wrap it up!",'Scan the box!','Two coins, please!',"Here's your change!",'See you soon!']
 rr(395,145,746,98,45,'#fffaf0');label(phrases[s],768,193,52)
 toy(b.customer,311,341,239)
 toy(5,1113,511,395)
 label('2',1113,429,44,'#ffeda1')
 if(s===0){cake(475,590,524,S.marks);toy(3,785,775,228)}
 else{
  toy(3,574,566,470)
  rr(480,641,192,77,8,'white')
  for(let i=0;i<29;i++)rr(496+i*5.5,650,1+i%4,57,0,'#3c2521')
 }
 if(s===1){
  const held=drag?.task==='scanner'
  toy(4,held?drag.x:855,held?drag.y:803,209)
  if(held)rr(481,651+Math.sin(r.age/100)*22+20,192,6,3,'#ff4c4c')
 }else if(s===2){
  for(let i=b.paid||0;i<3;i++)sprite(11,846+i*156,802,154)
  if(b.paid===2)icon('check',856,800,65,'#218770','white')
 }else if(s===3)sprite(11,drag?.task==='change'?drag.x:1031,drag?.task==='change'?drag.y:792,188)
 else if(s===4)icon('check',1014,791,76,'#218770','white')
 if(!drag&&r.age>2000)guide(...[[508,580,206],[851,805,106],[1158,804,78],[1031,792,98],[1014,791,85]][s],r.age)
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
}
function startSale(){
 tasting={sale:true,age:0}
 talk([120,121,123,124,125][S.room.sale],true)
}
function saleUp(r,p){
 const b=S.room,{x,y,x0,y0,moved}=p
 if(x0<435&&y0<465){b.customer=(b.customer+1)%3;talk(132,true);save();return}
 if(b.sale===0&&x0<946&&y0>329){b.sale=1;talk(121,true)}
 else if(b.sale===1&&(!moved||dist(x-575,y-666)<265)){
  ding();b.sale=2;b.paid=0;talk(123,true)
 }else if(b.sale===2&&y0>685&&x0>722){
  if(b.paid===2&&x0<1005){b.paid=0;b.sale=4;S.pays++;talk(125,true);burst(316,311,'♥');save();return}
  if(x0<768+(b.paid||0)*156)return
  b.paid++;burst(1090,531,'★',4)
  if(b.paid>=3){b.sale=3;talk(124,true)}else talk(24,true)
 }else if(b.sale===3&&(!moved||x<729)){
  b.sale=4;S.pays++;b.paid=0;talk(125,true);burst(316,311,'♥')
 }else if(b.sale===4){b.sale=0;tasting=null;openBench('cake')}
 r.age=0;save()
}
function benchExtras(){
 awning()
 if(S.room.hat)sprite(S.room.hat,728,113,118)
 if(S.mode==='mix'&&S.room.helper){
  for(const x of [484,1052]){
   oval(x,778,62,50,'#ab5625');oval(x,767,61,48,'#dc9153')
   for(const dx of [-26,0,26])oval(x+dx,741,17,15,'#efb071')
  }
 }
 if(S.mode==='cake'&&S.room.fallen)icon('undo',768,904,54)
 if(S.mode==='cake'&&S.loose.length){chip(1083,928,44);label('✦',1083,927,49,'#208473')}
}
function spillUp(p){
 if(S.room.fallen||p.moved&&Math.abs(p.x-768)>267){
  remember();S.room.fallen=!S.room.fallen
  talk(S.room.fallen?128:129,true);burst(768,738,'✦');save()
 }
}
function drawWork(){
 if(!S.room.fallen)return cake(768,736,588,S.marks)
 c.save();c.translate(769,716);c.rotate(-.35)
 cake(0,0,514,[])
 S.marks.forEach((m,i)=>toppings([m],-739+Math.sin(i*3)*88,-726+Math.cos(i*5)*73))
 c.restore()
}
function familyInfo(){
 const info=$('info')
 if(edition>=286){info.textContent='本机已收藏 '+S.book.length+' 件作品。';return}
 info.textContent='本机已收藏 '+S.book.length+' 件作品，送出 '+S.served+' 次，收银 '+S.pays+' 次。小熊和小兔各收到 '+S.room.likes.join('、')+' 块水果。'
}
