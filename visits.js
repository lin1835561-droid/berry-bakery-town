// A parcel carries a snapshot, never a reference into an album.
function travelBox(){return street().travel??={bag:[],shelf:[],thanks:[],last:[null,null,null]}}
function validTravel(b){
 const good=g=>{
  if(!g||!Number.isInteger(g.wrap)||g.wrap<0||g.wrap>4)return false
  const d=g.data
  switch(g.kind){
   case 0:return [0,4,5,7].includes(d)
   case 1:return types.includes(d)
   case 2:return validDrawing(d)
   case 3:return validPizzaBook([d])
   case 4:return validParlor({looks:[chairLook(),chairLook(),chairLook()],favorites:[-1,-1,-1],album:[d]})
   case 5:return [0,1,2].includes(d)
   default:return false
  }
 }
 return b&&Array.isArray(b.bag)&&b.bag.length<=4&&b.bag.every(good)&&
  Array.isArray(b.shelf)&&b.shelf.length<=6&&b.shelf.every(good)&&
  Array.isArray(b.last)&&b.last.length===3&&b.last.every(g=>g===null||good(g))&&
  Array.isArray(b.thanks)&&b.thanks.length<=3&&b.thanks.every(i=>[0,1,2].includes(i))
}
function visitEntry(r){
 if(r.plaza&&!r.rail&&!r.slide)return [318,79]
 if(r.nest&&!r.music&&!r.mail&&!r.paper)return [615,75]
 if(edition>=228&&r.nest&&r.paper&&!r.exhibit&&!r.wings&&!r.replay)return [422,69]
 if(edition>=229&&r.pizza&&!r.book&&!r.oven&&!r.party)return [618,69]
 if(edition>=230&&r.parlor&&!r.parlor.group&&!r.parlor.gallery)return [80,922]
}
function visitSource(r){
 const out=[0,4,5,7].map(data=>({kind:0,data,wrap:0}))
 if(edition>=227)S.basket.forEach((data,index)=>out.push({kind:1,data,index,wrap:0}))
 const st=street()
 const works=[]
 const add=(kind,data)=>works.push({kind,data,wrap:0})
 if(edition>=228){
  if(st.drawing?.some(l=>l.dots.length))add(2,st.drawing)
  for(const art of st.artworks||[])if(JSON.stringify(art)!==JSON.stringify(st.drawing))add(2,art)
 }
 if(edition>=229){
  if(r.pizza&&!r.gone.length&&r.base.roll)add(3,r.base)
  for(const pie of st.pizzas||[])add(3,pie)
 }
 if(edition>=230)for(const photo of st.parlor?.album||[])add(4,photo)
 return works.concat(out)
}
function visitDown(r,x,y){
 if(r.visit){drag.visit=r.visit;return true}
 const pos=visitEntry(r)
 if(pos&&dist(x-pos[0],y-pos[1])<59){drag.openVisit=true;return true}
 return false
}
function visitSave(v){
 save()
 if(!disk)v.error=2500
}
function visitBasket(i,k){
 const m=S.market,match=m&&m.key===S.basket.join(',')&&m.checked.length===S.basket.length
 if(i<0)S.basket.push(k)
 else S.basket.splice(i,1)
 if(match){
  if(i<0){m.checked.push(false);m.bags?.push(false)}
  else{m.checked.splice(i,1);m.bags?.splice(i,1)}
  m.paid=false;m.key=S.basket.join(',')
 }
}
function visitTell(v,id,host=false){
 talk(id,true,host?[2,0,1][v.host]:2)
}
function visitUp(r,p){
 if(!r)return
 const box=travelBox()
 if(p.openVisit){
  const list=visitSource(r)
  const key=r.pizza?3:r.parlor?4:r.paper?2:0
  const page=Math.max(0,Math.floor(list.findIndex(g=>g.kind===key)/4))
  r.visit={host:-1,age:0,page,selected:0,wrap:0,tab:'pack',error:0}
  if(edition>=227&&r.plaza&&S.basket.length)r.visit.page=Math.floor(list.findIndex(g=>g.kind===1)/4)
  talk(781,true);return
 }
 const v=r.visit
 if(!v||p.visit!==v)return
 const {x0,y0,x,y,moved}=p,near=(u,w,d=72)=>dist(x0-u,y0-w)<d
 const slot=(y,step=265,n=4)=>Array.from({length:n},(_,i)=>768+(i-(n-1)/2)*step).findIndex(u=>near(u,y,115))
 const bag=box.bag
 if(near(1434,86)){
  if(v.zoom){v.zoom=null;return}
  if(v.tab!=='pack'){v.knock=0;v.tab='pack';v.host=-1;v.flight=null;v.action='';v.reward=null;return}
  r.visit=null;audio.pause();fx=[];return
 }
 if(v.zoom){v.zoom=null;return}
 if(near(117,84)){S.muted=!S.muted;audio.pause();save();return}
 if(v.flight||v.knock)return
 if(v.reward){v.reward=null;return}
 if(edition>=231&&near(520,85)){v.tab='doors';v.host=-1;talk(791,true);return}
 if(near(313,85)){v.tab='pack';v.host=-1;return}
 if(edition>=235&&near(728,85)){v.tab='shelf';v.host=-1;talk(799,true);return}
 if(edition>=234&&near(1242,85)&&box.thanks.length){
  if(bag.length>=4){v.error=1300;return}
  const data=box.thanks.shift()
  v.reward={kind:5,data,wrap:0};bag.push(v.reward);talk(798,true);visitSave(v);return
 }
 if(v.tab==='doors'){
  const i=Math.abs(y0-421)<214? [350,768,1186].findIndex(u=>Math.abs(x0-u)<177):-1
  if(i>=0){v.host=i;v.knock=700;talk(791,true)}
  return
 }
 const j=slot(812),picked=bag[j]
 if(v.tab==='shelf'){
  const i=box.shelf.findIndex((_,i)=>near(366+i%3*402,310+Math.floor(i/3)*230,110))
  if(i>=0){
   if(moved&&y>678){
    if(bag.length===4){v.error=1200;return}
    bag.push(box.shelf.splice(i,1)[0]);talk(781,true);visitSave(v)
   }else{v.zoom=box.shelf[i];talk(800,true)}
  }else if(picked){
   if(box.shelf.length===6){v.error=1200;return}
   box.shelf.push(bag.splice(j,1)[0]);talk(799,true);visitSave(v)
  }
  return
 }
 if(v.tab==='guest'){
  if(edition>=232&&x0<367&&y0>170&&y0<673){
   v.wrap=(v.wrap+1)%5;talk(793,true);return
  }
  if(picked){
   if(edition>=232&&(moved&&x<383&&y<670||!moved&&v.wrap&&picked.wrap!==v.wrap)){
    picked.wrap=v.wrap||1;talk(794,true);visitSave(v);return
   }
   if(moved&&(y>671||x<390||x>1180))return
   v.selected=j
   if(edition>=233){
    // Commit before the flight. Closing during the animation cannot duplicate a gift.
    v.flight={item:bag.splice(j,1)[0],t:0,j}
    box.last[v.host]={...v.flight.item,wrap:0}
    if(edition>=234&&!box.thanks.includes(v.host))box.thanks.push(v.host)
    visitSave(v);visitTell(v,795)
   }else {v.zoom=picked;talk([782,783,786,788,790][picked.kind],true)}
  }else if(near(768,415,235)||near(1203,444,155)){
   if(box.last[v.host])v.zoom=box.last[v.host]
   visitTell(v,792,true)
  }
  return
 }
 const src=visitSource(r)
 if(near(132,413,90)||near(1404,413,90)){
  const count=Math.ceil(src.length/4)
  v.page=(v.page+(x0<750?-1:1)+count)%count;return
 }
 if(picked){
  if(moved&&y>665){
   const to=limit(Math.round((x-370.5)/265),0,bag.length-1)
   bag.splice(to,0,bag.splice(j,1)[0]);visitSave(v);return
  }
  if(picked.kind===1&&S.basket.length===12){v.error=1300;return}
  if(picked.kind===1)visitBasket(-1,picked.data)
  if(picked.kind===5&&!moved){v.zoom=picked;talk(798,true);return}
  bag.splice(j,1);talk(picked.kind===1?784:782,true);visitSave(v);return
 }
 const i=slot(413)
 if(i<0)return
 const gift=src[i+4*v.page]
 if(!gift)return
 if(moved&&y<655){v.zoom=gift;return}
 if(bag.length>=4){v.error=1400;return}
 if(gift.kind===1)visitBasket(gift.index)
 bag.push({kind:gift.kind,data:clone(gift.data),wrap:0})
 v.page=Math.min(v.page,Math.max(0,Math.ceil(visitSource(r).length/4)-1))
 burst(370+265*(bag.length-1),804,'✦',5)
 talk([781,783,785,787,789][gift.kind],true);visitSave(v)
}
function visitPack(x,y,z=1){
 c.save();c.translate(x,y);c.scale(z,z)
 chairLine('M-23 -38 Q0 -87 23 -38','#78433e',12)
 rr(-53,-46,106,112,35,'#167e83','#673e45',5)
 rr(-48,-46,96,98,33,'#49cdb6')
 rr(-40,0,80,55,17,'#ffc460','#894c42',5)
 rr(-37,4,74,15,7,'#ff9274')
 artPetal(5,0,-18,.41,'#fff2d1')
 oval(0,30,7,7,'#754455');c.restore()
}
function visitParcel(x,y,w,color){
 c.save();c.translate(x,y);c.scale(w/160,w/160)
 const paint=['#59b6a5','#ef6c88','#8e81cd','#f9ad3c','#54b4cc'][color]
 rr(-72,-42,144,113,16,paint,'#874758',5)
 for(let i=0;i<8;i++)oval(-52+34*(i%4),13+Math.floor(i/4)*35,7,7,'#ffffff80')
 rr(-80,-55,160,41,11,paint,'#874758',5)
 rr(-13,-52,26,123,3,'#ffefab')
 chairBow(0,-59,'#ffcb58',.93);c.restore()
}
function visitItem(g,x,y,w,open=false){
 if(!g)return
 if(g.wrap&&!open)return visitParcel(x,y,w*.85,g.wrap)
 const d=g.data
 if(g.kind===0)prop(d,x,y,w*.88)
 if(g.kind===1)sprite(d,x,y,w*.86)
 if(g.kind===2)drawPaper({lines:d},x,y,w/1324)
 if(g.kind===3)pieAt(d,x,y,w/509,true)
 if(g.kind===4){
  if(d.id===3)chairGroup(d.look,x,y,w/1370,0)
  else{
   rr(x-w*.48,y-w*.44,w*.96,w*.9,w*.08,'#b8e3da','#fff8e3',6)
   c.save();c.clip();chairPortrait(d.id,d.look,x,y+w*.07,w/842,0,'smile');c.restore()
  }
 }
 if(g.kind===5){
  c.save();c.translate(x,y);c.scale(w/185,w/185)
  chairLine('M-38 -61 L-21 65 0 45 21 65 38 -61','#da5369',18)
  oval(0,-9,62,62,'#ffb132');oval(0,-14,54,54,'#fff0ae')
  artPetal([5,6,4][d],0,-14,.97,['#ec6383','#e98d35','#9273c8'][d]);c.restore()
 }
}
function visitPal(i,x,y,z,t,action){
 const look=street().parlor?.looks[i]||chairLook()
 c.save();c.translate(x,y);c.scale(z,z);chairPortrait(i,look,0,0,1,t,action);c.restore()
}
function visitDoor(x,y,w,i,t,knock=false){
 c.save();c.translate(x+(knock?6*Math.sin(38*t):0),y);c.scale(w/358,w/358)
 rr(-179,-212,358,439,150,'#915549','#fff2ba',11)
 rr(-156,-191,312,400,135,['#f28a87','#53b5a4','#8a84d7'][i])
 for(let j=-2;j<=2;j++)rr(j*52,-115,5,270,3,'#70314d29')
 oval(0,-43,116,116,'#ffefc7');oval(0,-43,103,103,'#ffcb8b')
 c.save();c.clip();visitPal(i,0,-39,.365,t,'smile');c.restore()
 oval(103,107,27,27,'#975645');oval(103,101,21,21,'#ffda58');oval(97,95,6,6,'ivory')
 artPetal(i+4,-34,124,.74,'#fff3ba');c.restore()
}
function visitLayer(r,dt){
 const v=r.visit,pos=visitEntry(r)
 if(!v){
  if(!pos)return
  const [x,y]=pos,n=street().travel?.bag.length
  chip(x,y,51,'#ffedc7');visitPack(x,y,.64)
  if(n){oval(x+39,y+27,21,21,'#dc4768');label(n,x+39,y+26,27,'white')}
  return
 }
 const b=travelBox()
 v.age+=dt;v.error=Math.max(0,v.error-dt)
 const t=v.age*.001
 c.save()
 rr(0,0,1536,1024,0,'#542431ac')
 rr(26,26,1484,972,79,'#ffe7bc','#fff6d9',10)
 c.save();c.clip()
 const sky=c.createLinearGradient(0,145,0,681)
 sky.addColorStop(0,'#91dacf');sky.addColorStop(1,'#fff3c4')
 rr(26,142,1484,552,0,sky)
 for(let j=0;j<18;j++)artPetal(4,63+j*86,186+(j%2)*12,.4,'#ffffff84')
 rr(26,660,1484,345,0,'#bb6e4e')
 for(let i=0;i<4;i++)rr(26,666+i*85,1484,80,0,'#ecad70')
 if(v.tab==='pack'){
  const src=visitSource(r),pages=Math.ceil(src.length/4)
  v.page=limit(v.page,0,pages-1)
  for(let i=0;i<4;i++){
   const g=src[v.page*4+i],x=370.5+i*265
   rr(x-119,267,238,284,38,g?'#fffdf1':'#c5ded3','#fff9e9',6)
   if(!g)continue
   visitItem(g,x,410,208)
   if(g.kind===1)tool(0,x+80,523,68)
   else if(g.kind>=2){oval(x+81,522,28,28,'#ea6f85');label('♥',x+81,522,33,'white')}
  }
  if(pages>1){
   for(const i of [-1,1]){chip(768+i*636,413,64);label(i===1?'›':'‹',768+i*636,405,101,'#248a83')}
   for(let i=0;i<pages;i++)oval(768+35*(i-(pages-1)/2),601,11,11,i===v.page?'#197b77':'#fffdf1')
  }
 }else if(v.tab==='doors'){
  for(let i=0;i<3;i++)visitDoor(350+i*418,421,337,i,t,v.knock&&v.host===i)
  if(v.knock){
   v.knock=Math.max(0,v.knock-dt)
   if(!v.knock){v.tab='guest';visitTell(v,792,true)}
  }
 }else if(v.tab==='guest'){
  const f=v.flight,i=v.host
  if(f){
   const old=f.t;f.t+=dt
   if(old<1220&&f.t>=1220){
    v.action=f.item.kind===1&&f.item.data===2?'laugh':'love'
    visitTell(v,v.action==='laugh'?615:796,true);burst(745,419,'♥',8)
   }
   if(f.t>3050){v.flight=null;v.action='';if(edition>=234)visitTell(v,797,true)}
  }
  c.save();rr(31,144,1474,515,0,'#ffffff10');c.clip()
  visitPal(i,768,414,.74,t,v.action||'smile');c.restore()
  if(edition>=232){
   chip(226,418,127,v.wrap?'#fff2af':'#fff7db')
   visitParcel(226,409,178,v.wrap)
   for(let j=0;j<5;j++)oval(142+j*42,585,j===v.wrap?19:13,j===v.wrap?19:13,['#59b6a5','#ef6c88','#8e81cd','#f9ad3c','#54b4cc'][j])
  }
  if(f){
   const u=Math.min(1,f.t/950)
   visitItem(f.item,(370.5+265*f.j)*(1-u)+768*u,812-210*u-130*Math.sin(u*pi),161+50*u,f.t>=1220)
  }else if(b.last[i]){
   rr(1045,300,316,288,44,'#fff1ce','#fffaf3',9)
   visitItem(b.last[i],1203,444,260)
  }
 }else{
  for(let i=0;i<6;i++){
   const x=366+i%3*402,y=310+Math.floor(i/3)*230
   rr(x-184,y-102,368,199,22,'#fff5d5')
   rr(x-189,y+87,378,24,10,'#bd7655')
   visitItem(b.shelf[i],x,y-5,185,true)
  }
 }
 rr(198,679,1140,288,83,v.error?'#df615e':'#268b85','#fff2c6',10)
 for(let i=0;i<4;i++){
  const x=370.5+265*i
  rr(x-117,703,234,232,43,'#fff3d3')
  if(b.bag[i])visitItem(b.bag[i],x,812,194)
  else label('＋',x,815,75,'#edc589')
 }
 visitPack(118,826,1.08)
 if(v.error)label('!',1415,822,86,'#c93c42')
 c.restore()
 icon(S.muted?'off':'sound',117,84,47)
 chip(313,85,57,v.tab==='pack'?'#90e9cf':'#fff7db');visitPack(313,85,.72)
 if(edition>=231){chip(520,85,57,v.tab==='doors'?'#90e9cf':'#fff7db');visitDoor(520,85,72,1,t)}
 if(edition>=235){
  chip(728,85,57,v.tab==='shelf'?'#90e9cf':'#fff7db')
  for(let i=-1;i<=1;i++)artPetal(5+i,728+i*27,73,.36,lacquer[2*i+3])
  rr(687,93,82,13,6,'#a66447')
 }
 if(b.thanks.length&&edition>=234){chip(1242,85,57);visitParcel(1242,89+6*Math.sin(4*t),89,1)}
 if(v.zoom||v.reward){
  rr(0,0,1536,1024,0,'#462038ac');chip(768,502,387)
  visitItem(v.zoom||v.reward,768,507,620,true)
 }
 if(drag?.visit===v&&drag.moved){
  const j=Math.round((drag.x0-370.5)/265)
  if(j>=0&&j<4){
   const item=drag.y0>680?b.bag[j]:v.tab==='pack'?visitSource(r)[v.page*4+j]:null
   visitItem(item,drag.x,drag.y-60,166)
  }
 }
 chip(1434,86,54);label('×',1434,86,69,'#23867c')
 c.restore()
}
