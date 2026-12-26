const bunnyArt=new Image()
bunnyArt.src='@bunny'
function dishIcon(x,y){
 chip(x,y,78)
 oval(x,y+9,68,42,'#289b95');oval(x,y+3,65,40,'#fafff0');oval(x,y+4,54,31,'#ffdfab')
 fruitPic(1,1,x-23,y-10,57,-.28);fruitPic(2,2,x+18,y-6,59);fruitPic(3,0,x,y+16,39)
}
function openDish(add=false){
 if(add){
  const {k,parts}=tasting
  if(S.platter.length+parts.length>12){talk(26,true);openDish();return}
  remember()
  for(const f of parts){
   const slots=[]
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const x=768+(i-1.5)*(j===1?178:149),y=733+(j-1)*116
    slots.push({x,y,space:Math.min(200,...S.platter.map(m=>dist(x-m.x,y-m.y)))})
   }
   const {x,y}=slots.sort((a,b)=>b.space-a.space)[0]
   S.platter.push({k,cut:f.cut,x,y})
  }
  save()
 }
 tasting={dish:true,guests:[null,null],next:S.room.likes[0]>S.room.likes[1]?1:0,age:0}
 talk(110,true)
}
function dishDown(r,x,y){
 if(dist(x-156,y-711)<117)return 'board'
 const i=S.platter.findLastIndex(m=>dist(x-m.x,y-m.y)<84)
 if(i>=0){drag.index=i;return 'offer'}
 if(y<490&&x>185&&x<1350)return 'invite'
 return 'wait'
}
function dishUp(r,p){
 const {x,y,index}=p
 if(p.task==='board'){cutFruit();return}
 if(p.task==='invite'){r.next=x<768?0:1;talk(111,true);burst(x,y,'♥',4);return}
 if(p.task!=='offer')return
 const piece=S.platter[index]
 if(!piece)return
 if(!p.moved||y<490&&x>150&&x<1386){
  const j=p.moved?Number(x>=768):r.next
  remember();S.room.likes[j]++;S.platter.splice(index,1);save()
  r.guests[j]={...piece,t:0,fromX:x,fromY:y};r.next=1-j
  r.age=0;r.empty=false;r.asked=false;r.wish=0
 }else if(dist((x-768)/454,(y-735)/239)<1){
  remember();S.platter.splice(index,1)
  S.platter.push({...piece,x:limit(x,394,1142),y:limit(y,545,919)});save()
 }
}
function quadrant(img,k,x,y,w){
 const a=img.width/2,b=img.height/2
 c.drawImage(img,k%2*a+4,Math.floor(k/2)*b+4,a-8,b-9,x-w/2,y-w/2,w,w)
}
function guest(r,j,dt){
 const g=r.guests[j],x=j?1060:492
 if(g){
  const prev=g.t;g.t+=dt
  if(prev<505&&g.t>=505){
   burst(x-146,206,g.k===2?'✦':'♥',7)
   talk([0,113,114,68][g.k],true,j)
  }
  if(prev<2400&&g.t>=2400&&r.age>=2380&&S.platter.length)talk(112,true)
  if(g.t>3600)r.guests[j]=null
 }
 const k=g&&g.t>=505&&g.t<3500?g.k:0
 const t=g?.t||0
 const shake=k===2?13*Math.sin(t*.041)*limit(1-(t-505)/1050):0
 const bounce=k===1?-12*Math.abs(Math.sin(t*.007)):0
 shadow(x,487,201)
 if(j)quadrant(bunnyArt,k,x+shake,279+bounce,478)
 else if(k===2)cell(tastePic,4,x+shake,275,463)
 else if(k)cell(flavors,k===1?2:5,x,284+bounce,463)
 else quadrant(puffBear,0,x,259,471)
 if(g&&t<505){
  const u=t/505
  fruitPic(g.k,g.cut,g.fromX*(1-u)+(x+(j?12:48))*u,g.fromY*(1-u)+292*u-105*Math.sin(pi*u),136*(1-u*.86))
 }
}
function dishScene(r,dt){
 r.age+=dt
 c.drawImage(partyRoom,0,0,partyRoom.width*.83,partyRoom.height,0,0,1536,1024)
 guest(r,0,dt);guest(r,1,dt);invite(r);wishBubble(r)
 shadow(768,935,544)
 const glaze=c.createRadialGradient(751,708,128,768,735,482)
 glaze.addColorStop(0,'#fffdf6');glaze.addColorStop(.84,'#fff5db');glaze.addColorStop(1,'#efd0a0')
 const rim=c.createLinearGradient(280,0,1260,0)
 rim.addColorStop(0,'#328978');rim.addColorStop(.33,'#ade6ce');rim.addColorStop(.75,'#6ac5b5');rim.addColorStop(1,'#378b7e')
 for(const [y,w,h,color] of [[761,507,251,'#11675e'],[741,512,254,rim],[733,500,248,'#fff7d4'],[734,465,223,'#ecb872'],[735,458,217,glaze]])oval(768,y,w,h,color)
 const moving=drag?.task==='offer'&&drag.moved
 for(let i=0;i<56;i++){
  const a=i*pi/28
  oval(768+482*Math.cos(a),734+234*Math.sin(a),4.5,3.5,'#d4a86c')
 }
 S.platter.forEach((m,i)=>{
  if(moving&&i===drag.index)return
  const size=157-m.cut*16
  shadow(m.x,m.y+size*.34,size*.36);fruitPic(m.k,m.cut,m.x,m.y,size,.21*Math.sin(i*3))
 })
 c.save();c.translate(-326,172);boardButton();c.restore()
 if(moving){
  const m=S.platter[drag.index]
  if(m)fruitPic(m.k,m.cut,drag.x,drag.y-24,165)
 }
 if(!S.platter.length){
  if(r.age>2610&&!r.empty){r.empty=true;talk(116,true)}
  guide(156,711,83,r.age)
 }else if(r.age>4300&&!S.quiet&&!drag){
  const m=S.platter[0],u=((r.age-4300)%3200)/1800
  if(u<1)oval(m.x+(r.next?1060-m.x:492-m.x)*u,m.y+(288-m.y)*u,19,19,'#ffd46cce')
 }
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
}
