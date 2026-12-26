const railPics=['@railview','@locomotive'].map(src=>{const im=new Image();im.src=src;return im})
function trainEngine(x,y,w){
 const pic=railPics[1],h=w*pic.height/pic.width
 c.save();c.translate(x-w/2,y-h/2);c.scale(w/1536,h/1024)
 const outline=new Path2D('M 113 707 L 118 227 Q 0 260 42 156 Q 86 -24 535 45 Q 635 53 594 202 L 567 220 L 567 366 H 841 Q 851 192 979 234 Q 1046 259 1050 364 H 1130 L 1099 150 Q 965 12 1237 12 Q 1480 10 1383 138 L 1354 150 L 1310 353 Q 1380 335 1409 438 Q 1495 395 1469 568 Q 1454 618 1407 596 L 1364 694 Q 1419 697 1395 741 L 1518 924 Q 1525 957 1281 955 L 1264 920 Q 1124 1111 966 890 L 903 890 Q 734 1121 568 890 L 505 890 Q 311 1143 158 834 L 74 827 L 74 718 Z')
 c.clip(outline);c.drawImage(pic,0,0,1536,1024);c.restore()
}
function boardTrain(r){
 r.rail={riders:[0,2,1],track:0,speed:0,travel:0,stop:-1,skip:0}
 fx=[];talk(469,true)
}
function trainStop(x,y){
 const col=Math.round((x-218)/220),row=Math.round((y-221)/214)
 if(col<0||col>5||row<0||row>1||dist(x-218-220*col,y-221-214*row)>107)return -1
 return row*6+col
}
function railDown(r,x,y){
 const a=r.rail
 if(a.dark&&a.sky.book)return songDown(a.sky,x,y)
 if(dist(x-310,y-69)<71)return 'leaveTrain'
 if(a.travel)return 'fastTrip'
 if(edition>=84&&y>877&&Math.abs(x-768)<244){
  drag.rate=limit(Math.round((x-768)/161)+1,0,2);return 'railRate'
 }
 if(edition>=88){
  const task=nightDown(a,x,y)
  if(task)return task
 }
 if(edition>=85){
  const task=freightDown(a,x,y)
  if(task)return task
 }
 drag.dest=trainStop(x,y)
 if(drag.dest>=0)return 'pickStop'
 if(y>537){
  drag.seat=limit(Math.round((x-232)/308),0,2)
  return x>=1008?'engine':edition>=83?'rider':'none'
 }
 return 'none'
}
function railArrive(r){
 const n=r.rail.stop
 if(edition>=142)rememberPlace('station')
 else delete r.rail
 if(n===0)return goNest()
 if(n===1||n===2)return enterDoor(n===2)
 if(n===3||n===4)return openSalon(n===3)
 if(n===5){openSalon(true);startKitty(tasting);return}
 if(n===9||n===10){openIce();if(n===10)seasideStart(tasting);return}
 openFarm()
 if(n===7)visitBarn(tasting,6)
 if(n===8)enterPond(tasting)
 if(n===11)visitBarn(tasting,2)
}
function railUp(r,p){
 const a=r.rail
 if(p.task==='leaveTrain'){delete r.rail;fx=[];return}
 if(p.task==='fastTrip')return railArrive(r)
 if(p.task==='railRate'){
  a.speed=[0,.18,.69][p.rate]
  talk([487,486,485][p.rate],true)
  return
 }
 if(p.task==='engine'&&edition>=83){
  a.skip=930;talk(482,true);burst(1360,608,'♪',6);return
 }
 if(edition>=88&&skyUp(a,p))return
 if(p.task==='cargoToggle')a.dark=false
 if(edition>=85&&freightUp(a,p))return
 let n=p.dest
 if(p.task==='rider'){
  const j=limit(Math.round((p.x-232)/308),0,2),v=a.riders
  street().who=v[p.seat];street().chosen=true;save()
  if(p.moved&&p.y>537&&j!==p.seat){
   ;[v[j],v[p.seat]]=[v[p.seat],v[j]]
   talk(483,true);burst(232+308*j,659,'♥',4);return
  }
  n=a.dark?-1:trainStop(p.x,p.y)
  if(n<0){talk(484,true);burst(p.x,p.y,'♥',4);return}
 }else if(p.task!=='pickStop')return
 a.stop=n;a.travel=1
 talk(470+n,true)
}
function railMedal(n,x,y){
 c.save();c.translate(x,y)
 if(n===0){
  c.beginPath();c.arc(0,0,82,0,Math.PI*2);c.clip()
  c.drawImage(plazaPic,506,68,522,522,-84,-84,168,168)
 }
 if(n===1){cake(0,8,154,[]);sprite(1,0,-37,75)}
 if(n===2){tool(0,0,7,153);sprite(1,12,-34,62)}
 if(n===3)polishBottle(1,0,0,1.23)
 if(n===4)dressArt(0,0,-4,167)
 if(n===5)kittyPose(0,0,0,166)
 if(n===6)plush(0,0,0,76,148,1)
 if(n===7){petal(0,-22,4,108);petal(2,37,-14,85)}
 if(n===8)pondToy(0,0,0,160)
 if(n===9){iceArt(6,0,24,122);iceArt(0,0,-33,102)}
 if(n===10){toy(1,-27,-3,126);iceArt(7,36,34,78);iceArt(4,36,1,79)}
 if(n===11)plush(2,0,0,73,135,1)
 c.restore()
}
function railRider(i,x,y){
 if(i===2)styledDoll(x,y,222)
 else toy(i,x,y,222)
}
function carriage(a,i,x,y,hidden){
 const color=['#f07881','#ffbb53','#63c5bd'][i]
 c.save();c.translate(x,y)
 rr(121,51,69,16,8,'#734639')
 if(a.goods)freightCargo(a,i,0,0)
 else if(!hidden)railRider(a.riders[i],0,-55)
 rr(-137,0,274,98,29,color,'#834b39',5)
 rr(-144,-10,288,26,12,'#ffe5b5','#af724f',4)
 c.save();c.setLineDash([6,7]);c.strokeStyle='#fff5ce';c.lineWidth=3;c.strokeRect(-114,25,228,51);c.restore()
 if(a.dark){
  const lit=a.sky.lit.some((t,k)=>t>0&&k%3===i)
  if(lit)firefly(0,46,115)
  for(let j=-2;j<=2;j++)firefly(j*50,5,lit?33:17)
 }
 label(['♥','★','♥'][i],0,51,51,'#fff6d3')
 for(const u of [-84,84]){
  oval(u,99,41,41,'#713a38');oval(u,99,32,32,'#ffda85')
  c.save();c.translate(u,99);c.rotate(a.track/41)
  for(let j=0;j<4;j++){rr(-4,-31,8,62,4,'#cd774e');c.rotate(Math.PI/4)}
  oval(0,0,11,11,'#fff1ca');c.restore()
 }
 c.restore()
}
function railScene(r,dt){
 const a=r.rail,p=drag
 if(a.travel){
  a.travel+=dt
  if(a.travel>1420&&!p)return railArrive(r)
 }
 a.skip=Math.max(0,a.skip-dt)
 const speed=a.travel?Math.min(2,a.travel*.002):a.speed
 a.track+=dt*speed
 c.drawImage(railPics[0],0,0,1536,1024)
 const offset=a.track%1536
 for(const u of [-offset,1536-offset])c.drawImage(railPics[0],0,846,1536,62,u,846,1537,62)
 if(a.dark)nightBackdrop(a,r.age,dt)
 else if(a.goods)freightScenery(r,a,dt)
 else for(let n=0;n<12;n++){
  const x=218+220*(n%6),y=221+214*Math.floor(n/6)
  const lit=a.stop===n||p?.task==='rider'&&trainStop(p.x,p.y)===n
  if(lit)oval(x,y,107,107,'#ffbc25')
  chip(x,y,95,lit?'#ffedac':'#fffae9')
  railMedal(n,x,y)
 }
 const start=1550*(a.travel/1420)**2
 c.save();c.translate(start,0)
 for(let i=0;i<3;i++){
  const held=p?.task==='rider'&&p.seat===i&&p.moved
  carriage(a,i,232+308*i,731+Math.sin(a.track*.03+i)*3,held)
 }
 if(a.skip||speed)for(let i=0;i<5;i++){
  const f=(r.age/1320+i/5)%1
  c.globalAlpha=.89*(1-f)
  oval(1387-f*148,555-f*141,16+19*f,15+16*f,'white')
 }
 c.globalAlpha=1
 trainEngine(1240,706+(a.skip?5*Math.sin(r.age*.033):0),521)
 c.restore()
 if(edition>=84){
  for(let i=0;i<3;i++){
   const x=607+i*161
   chip(x,950,58,a.speed===[0,.18,.69][i]?'#ffe483':'#fff9ec')
   if(!i)rr(x-22,928,44,44,8,'#df6661')
   else for(let j=0;j<i;j++){
    const u=x+(j-(i-1)/2)*31
    c.beginPath();c.moveTo(u-13,924);c.lineTo(u+20,950);c.lineTo(u-13,976);c.closePath();c.fillStyle='#159e91';c.fill()
   }
  }
 }
 if(p?.task==='rider'&&p.moved)railRider(a.riders[p.seat],p.x,p.y)
 if(edition>=88)nightControls(a)
 if(edition>=85)freightControls(a)
 if(edition>=92&&a.dark)songControls(a.sky)
 icon('gear',60,60);icon(S.muted?'off':'sound',165,60);townButton(310,69)
}
