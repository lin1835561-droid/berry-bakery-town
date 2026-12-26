const flavors=new Image()
flavors.src="@flavors"
const stories={
 1:[0,'#ff9b93',[[0,'A strawberry!'],[64,'Sniff, sniff!'],[65,'A big bite!'],[33,'So sweet!']]],
 3:[3,'#a4bdff',[[2,'Blueberries!'],[66,'On my nose!'],[67,'Catch it!'],[68,'My tongue is blue!']]],
 10:[6,'#efaa72',[[6,'Chocolate!'],[65,'A big bite!'],[69,'Crunch, crunch!'],[70,'A chocolate mustache!'],[71,'Wipe my mouth, please!'],[19,'All clean!']]]
}
let previousSnack=null
function snack(food){
 tasting={food,step:0,ms:0,again:previousSnack===food}
 previousSnack=food;reaction=0;help=0
 speakSnack(tasting)
}
function lineFor(r){
 if(r.step===0&&r.again)return [72,'Another one!']
 if(r.step===3&&r.food===1&&r.again)return [74,'So juicy!']
 if(r.step===5&&r.helped)return [16,'Thank you!']
 return stories[r.food][2][r.step]
}
function speakSnack(r){
 const [id]=lineFor(r)
 talk(id,true)
 if(r.step===3)burst(808,335,r.food===1?'♥':'✦',10)
 if(r.step===5)burst(881,492,'✦',7)
}
function snackScene(r,dt){
 const [base,color,lines]=stories[r.food],times=[1330,r.food===1?2070:1460,r.food===10?2040:1110,2380,4600,1610]
 const holding=drag?.task==='cloth'
 if(!holding)r.ms+=dt
 if(r.ms>=times[r.step]){
  r.step++;r.ms=0
  if(r.step===lines.length){tasting=null;dirty=true;return}
  speakSnack(r)
 }
 const s=r.step,p=r.ms/times[s],blue=r.food===3,strawberry=r.food===1
 c.fillStyle='#47220ca1';c.fillRect(0,0,1536,1024)
 const light=c.createRadialGradient(768,391,24,768,431,595)
 light.addColorStop(0,'#ffffe1');light.addColorStop(1,color)
 oval(768,512,509,490,'#fff4da');oval(768,512,496,478,light)
 const bounce=Math.sin(pi*p),sniff=strawberry&&s===1
 const dy=sniff?16*Math.sin(4*pi*p):s===2?(blue?-55*bounce:16*Math.sin(4*pi*p)):s===3?-22*Math.sin(3*pi*p)*(1-p):0
 const dx=s===3&&blue?24*Math.sin(4*pi*p):0
 if(s===5)cell(tastePic,7,768,462,745)
 else cell(flavors,base+[0,0,1,2,2][s],768+dx,462+dy,745)
 if(s===3&&strawberry){
  for(let i=0;i<4;i++)label('♥',768+(i%2?1:-1)*(342+24*Math.sin(pi*p*3+i)),650-i*81-p*151,44,'#de475f')
 }
 if(s===4){
  let x=holding?drag.x:1265,y=holding?drag.y:675+10*Math.sin(p*pi*6)
  if(!holding)chip(x,y,119)
  c.save();c.translate(x,y);c.rotate(-.22)
  rr(-90,-75,180,150,22,'#fffdf6','#ead2aa',5)
  rr(-76,-61,152,122,15,'#fffaf1','#8dd5cf',5)
  label('♥',0,3,59,'#de736d');c.restore()
 }
 rr(350,819,836,97,49,'#fffae8','#ffd494',5)
 label(lineFor(r)[1],768,869,49)
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
}
function touchSnack(r,p){
 if(r.step===4&&(dist(p.x-844,p.y-535)<220||(p.task==='cloth'&&!p.moved))){
  r.helped=true;r.ms=4600
 }else if(r.step===3&&dist(p.x-843,p.y-510)<295&&!r.tickled){
  r.tickled=true;burst(p.x,p.y,'♥',5)
  if(r.ms>1450&&r.food!==10){talk(73,true);r.ms=820}
 }
}
