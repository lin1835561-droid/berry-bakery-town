const crumbsPic=new Image()
crumbsPic.src='@crumbs'
function sliceBadge(x,y,quarters=false){
 chip(x,y,76,'#fff6d5')
 c.save();c.translate(x,y)
 for(const col of [-1,1])for(const row of (quarters?[-1,1]:[0])){
  c.save();c.translate(col*6,row*6)
  c.beginPath();c.rect(col<0?-58:0,row<0?-55:row?0:-55,58,row?55:110);c.clip()
  for(const [v,color] of [[16,'#a74b20'],[11,'#fbb94c'],[5,'#fff9de'],[0,'#ff9294'],[-7,'#fff9de']])oval(0,v,51,36,color)
  c.restore()
 }
 fruitPic(1,1,-27,-17,35,-.4);fruitPic(1,1,26,-12,36,.4)
 c.restore()
}
function startSharing(voice=138){
 modal='';servedCake=null;fx=[]
 tasting={sharing:true,fromNest:tasting?.fromNest,picnic:!!tasting?.picnic,care:[null,null],bits:Array.from({length:23},(_,i)=>[768+Math.sin(i*4)*180,700+Math.cos(i)*70]),age:0,guests:[null,null],next:0,axis:'',offset:0,parts:[],whole:slicePart({axis:'',offset:0},0,0),last:false}
 if(edition>=48&&(tasting.fromNest||tasting.picnic))seatThree(tasting,tasting.fromNest?.who??street().who)
 talk(voice,true)
}
// Cake geometry uses coordinates on the original worktop, projected onto the plate.
function slicePart(r,col,row){
 const u=r.axis==='x'?r.offset:0,v=r.axis==='y'?r.offset:0
 const left=col>0?u:-1.2,right=col<0?u:1.2,top=row>0?v:-1.2,bottom=row<0?v:1.2
 const mx=(left+right)*.41,my=(top+bottom)*.41
 const marks=S.marks.filter(m=>{
  const x=(m.x-768)/232,y=(m.y-674)/110
  return (!col||(x<u?-1:1)===col)&&(!row||(y<v?-1:1)===row)
 })
 // Move a topping just inside its slice without touching the original cake.
 const decor=marks.map(m=>{
  const pad=m.w*.32
  const x=limit(m.x,768+left*232+pad,768+right*232-pad)
  const y=limit(m.y,674+top*110+pad,674+bottom*110-pad)
  return {...m,x,y}
 })
 const flavors=marks.map(m=>chocolateCream(m)?10:m.k)
 const k=[2,10,3,1].find(k=>flavors.includes(k))||[2,10,3,1].find(k=>S.baked.includes(k))||9
 return {col,row,left,right,top,bottom,marks:decor,k,mx,my,eaten:false}
}
function divideCake(r,axis,offset,quarters=false){
 r.axis=axis;r.offset=limit(offset,-.29,.29);r.age=0
 r.parts=[]
 for(const row of (axis==='y'||quarters?[-1,1]:[0]))
  for(const col of (axis==='x'||quarters?[-1,1]:[0]))r.parts.push(slicePart(r,col,row))
 talk(quarters?140:139,true)
}
function sliceCenter(m){return [768+m.col*35+m.mx*330,676+m.row*33+m.my*148]}
function sliceDown(r,x,y){
 if(r.care.some(a=>a&&dist(x-(a.tool==="sip"?148:1388),y-544)<106))return "wait"
 if(dist(x-148,y-544)<106)return "sip"
 if(dist(x-1388,y-544)<106)return "wipe"
 if(r.last&&dist(x-768,y-725)<123)return 'joinCake'
 if(dist(x-1336,y-808)<102)return 'joinCake'
 if(r.parts.length<4&&!r.parts.some(m=>m.eaten)&&dist(x-196,y-730)<104)return 'divide'
 if(y<465&&x>176&&x<1360)return 'chooseGuest'
 if(x<328||x>1208||y<456||y>972)return 'wait'
 if(!r.parts.length)return 'cutCake'
 let best=Infinity
 for(const m of r.parts){
  if(m.eaten)continue
  const [a,b]=sliceCenter(m)
  const d=dist(x-a,(y-b-27)*1.55)
  if(d<best){best=d;drag.slice=m}
 }
 return best<292?'servePiece':'wait'
}
function sliceUp(r,p){
 const {x,y,x0,y0,task,slice}=p
 if(task==='sip'||task==='wipe')return careUp(r,p)
 if(task==='joinCake'){return startSharing(145)}
 if(task==='chooseGuest'){r.next=r.trio?seatAt(x):Number(x>=768);burst(x,y,'♥',4);talk(111,true);return}
 if(task==='divide'){
  if(!r.parts.length)divideCake(r,'x',0)
  else if(r.parts.length===2&&!r.parts.some(m=>m.eaten))divideCake(r,r.axis,r.offset,true)
  else startSharing()
  return
 }
 if(task==='cutCake'){
  const axis=Math.abs(x-x0)>Math.abs(y-y0)?'y':'x'
  divideCake(r,axis,p.moved?(axis==='x'?((x+x0)/2-768)/330:((y+y0)/2-676)/148):0)
  return
 }
 if(task!=='servePiece'||!slice||slice.eaten)return
 if(p.moved&&y>=470){
  if(r.parts.length===2&&!r.parts.some(m=>m.eaten)&&
   (r.axis==='x'?Math.abs(x-x0)>210:Math.abs(y-y0)>125))divideCake(r,r.axis,r.offset,true)
  return
 }
 if(p.moved&&(x<160||x>1360||y<50))return
 const j=p.moved?(r.trio?seatAt(x):Number(x>=768)):r.next
 const [cx,cy]=sliceCenter(slice)
 r.care[j]=null
 slice.eaten=true
 r.guests[j]={t:0,k:slice.k,slice,fromX:p.moved?x:cx,fromY:p.moved?y-48:cy}
 r.next=r.trio?nextSeat(j):1-j;r.age=0;r.last=r.parts.every(m=>m.eaten)
 if(r.trio){talk(r.last?144:218,true);return}
 if(!r.guests[1-j])talk(r.last?144:j?142:141,true)
}
function cakeChunk(m,x,y,scale){
 c.save();c.translate(x-m.mx*330*scale,y-m.my*148*scale);c.scale(scale,scale)
 if(!m.layer)m.layer=bakeLayer(m)
 c.drawImage(m.layer,-360,-175)
 toppings(m.marks,-768*1.37,-674*1.37,1.37)
 c.restore()
}
function bakeLayer(m){
 const layer=document.createElement('canvas')
 layer.width=720;layer.height=445
 const c=layer.getContext('2d')
 c.translate(360,175)
 const path=forms[Math.max(0,S.shape)]
 const cocoa=S.baked.includes(10)
 const shade=c.createLinearGradient(-320,0,320,0)
 shade.addColorStop(0,cocoa?'#743721':'#d47a29');shade.addColorStop(.45,cocoa?'#be7851':'#ffce6a');shade.addColorStop(1,cocoa?'#69311c':'#cb6924')
 const face=c.createRadialGradient(-55,-18,17,0,0,336)
 face.addColorStop(0,cocoa?'#c98860':'#ffe3a3');face.addColorStop(.9,cocoa?'#a24c29':'#f9b653');face.addColorStop(1,cocoa?'#793617':'#d77824')
 for(let z=90;z>=0;z-=3){
  c.save();c.translate(0,z);c.scale(330,148)
  c.beginPath();c.rect(m.left,m.top,m.right-m.left,m.bottom-m.top);c.clip()
  c.fillStyle=z===0?face:z>83?'#99512d':z>=40&&z<55?'#fff8df':z>=33&&z<40?'#d9424f':shade
  c.fill(path);c.restore()
 }
 c.save();c.beginPath();c.rect(m.left*330,m.top*148,(m.right-m.left)*330,(m.bottom-m.top)*148);c.clip()
 c.scale(330,148);c.clip(path);c.scale(1/330,1/148)
 for(let i=0;i<410;i++){
  const a=i*2.4,d=Math.sqrt(i/409)
  c.beginPath();c.ellipse(330*d*Math.cos(a),148*d*Math.sin(a),1.6+i%3,1+i%2,0,0,2*pi)
  c.fillStyle=i%2?'#7a360b24':'#fffce855';c.fill()
 }
 c.restore()
 return layer
}
function tastingCake(r,j,dt){
 const g=r.guests[j],x=j?1060:492
 if(!g)return guest(r,j,dt)
 g.t+=dt
 if(!g.spoken&&g.t>=1550&&(S.muted||audio.ended||audio.paused||now()-lastTalk>2600)){
  g.spoken=g.t
  talk(({1:148,2:146,3:149,10:147,9:143})[g.k],true,j)
  burst(x-126,220,g.k===2?'✦':'♥',7)
 }
 const bounce=g.t<1550?Math.sin(g.t*.027)*7:0
 if(g.t<460){
  if(j)quadrant(bunnyArt,0,x,279,478);else quadrant(puffBear,0,x,259,471)
  const u=g.t/460
  cakeChunk(g.slice,g.fromX*(1-u)+(x+25)*u,g.fromY*(1-u)+295*u-68*Math.sin(pi*u),.52-.42*u)
 }else if(g.t<1550||g.k===9||g.k===10){
  quadrant(crumbsPic,j+(g.t>=1550&&g.k===10?2:0),x,274+bounce,465)
 }else if(j)quadrant(bunnyArt,g.k,x+(g.k===2&&g.t<3000?10*Math.sin(g.t*.04):0),279,478)
 else if(g.k===2)cell(tastePic,4,x+(g.t<3000?10*Math.sin(g.t*.04):0),275,463)
 else cell(flavors,g.k===1?2:5,x,284,463)
 if((g.k===1||g.k===3)&&g.spoken&&g.t>g.spoken+2600)r.guests[j]=null
}
function sharingScene(r,dt){
 r.age+=dt
 c.drawImage(partyRoom,0,0,partyRoom.width*.83,partyRoom.height,0,0,1536,1024)
 if(r.trio)trioScene(r,dt)
 else{carePortrait(r,0,dt);carePortrait(r,1,dt)}
 shadow(768,942,545)
 for(const [y,w,h,color] of [[754,511,239,'#0d7468'],[731,513,241,'#7fcfba'],[725,497,231,'#fff9e0'],[724,469,215,'#ecbd79'],[724,462,209,'#fff5dc']])oval(768,y,w,h,color)
 const parts=r.parts.length?r.parts:[r.whole]
 const moving=drag?.task==='servePiece'&&drag.moved
 for(const m of parts){
  if(m.eaten||moving&&m===drag.slice)continue
  const [a,b]=sliceCenter(m)
  cakeChunk(m,a,b,1)
 }
 if(!r.parts.length&&r.age>1450&&!drag){
  for(let i=-4;i<=4;i++)rr(763,669+i*34,10,20,5,'#fffdf7dc')
  oval(768,530+(r.age%1900)/1900*300,17,17,'#fffbeb')
 }
 if(drag?.task==='cutCake'){
  c.beginPath();c.moveTo(drag.x0,drag.y0);c.lineTo(drag.x,drag.y);c.lineWidth=10;c.strokeStyle='#fffcef';c.stroke()
 }
 if(moving)cakeChunk(drag.slice,drag.x,drag.y-60,.58)
 if(r.parts.length<4&&!parts.some(m=>m.eaten))sliceBadge(196,730,!!r.parts.length)
 if(r.parts.length)icon('undo',1336,808,73)
 if(r.last){
  for(const [x,y] of r.bits)oval(x,y,6,4,'#d8924d')
  if(r.age>1100){chip(768,725,91);cake(768,728,164,S.marks);guide(1336,808,79,r.age)}
 }
 careFace(r,0,dt);careFace(r,1,dt);if(r.trio)careFace(r,2,dt);careTray(r)
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
}
