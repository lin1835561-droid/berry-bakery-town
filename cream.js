const portraits=new Image()
portraits.src='@giggle'
const creamLines={18:'A little cream on my nose!',19:'All clean!',59:'Wipe, wipe, wipe!',73:'That tickles!',75:'On my cheek!',76:'A fluffy mustache!',77:'Pink!',78:'White!',79:'Brown!',80:'On my hat!',81:'A little more cream?',82:'Yum! Cream!'}
function creamMood(r,id,pose){
 r.line=id;r.pose=pose;r.age=0;talk(id,true)
}
function creamPlay(){
 tasting={painting:true,dots:[dot(9,768,455,97,S.cream)],history:[],wipe:false,age:0,color:S.cream}
 creamMood(tasting,18,1)
}
function portraitHit(x,y){
 return Math.hypot((x-750)/292,(y-430)/203)<1||Math.hypot((x-655)/180,(y-212)/122)<1
}
function paintStart(r,x,y){
 if(x>1320&&y<200)return 'taste'
 if(x<350&&y>155&&y<785){
  r.color=limit(Math.round((y-272)/196),0,2);r.wipe=false
  creamMood(r,[78,77,79][r.color],0);return 'palette'
 }
 if(dist(x-1300,y-665)<116){
  if(r.history.length){r.dots=r.history.pop();r.pose=0;r.line=0}
  return 'palette'
 }
 if(dist(x-1300,y-387)<132){
  r.wipe=true;creamMood(r,59,0)
 }else if(!portraitHit(x,y))return 'palette'
 r.history.push(r.dots.slice());if(r.history.length>15)r.history.shift()
 paintAt(r,x,y)
 return 'paint'
}
function paintAt(r,x,y){
 if(r.wipe){
  r.dots=r.dots.filter(m=>dist(m.x-x,m.y-y)>82)
  return
 }
 if(!portraitHit(x,y))return
 const m=r.dots.at(-1)
 if(m&&m.color===r.color&&dist(x-m.x,y-m.y)<11)return
 if(r.dots.length>=800)r.dots.shift()
 r.dots.push(dot(9,x,y,76,r.color))
}
function paintStroke(r,p,x,y,d){
 const n=Math.ceil(d/10)
 for(let i=1;i<=n;i++)paintAt(r,p.x+(x-p.x)*i/n,p.y+(y-p.y)*i/n)
 p.x=x;p.y=y
}
function paintFinish(r,p){
 if(r.wipe){
  if(!r.dots.length){r.wipe=false;creamMood(r,19,2);burst(768,484,'✦',9)}
  else if(p.moved||portraitHit(p.x,p.y))creamMood(r,73,2)
  return
 }
 const lip=r.dots.filter(m=>m.y>460&&m.y<555)
 if(p.y>450&&p.y<570&&lip.some(m=>m.x<705)&&lip.some(m=>m.x>830))creamMood(r,76,2)
 else if(p.y<268)creamMood(r,80,1)
 else if(Math.abs(p.x-768)>123)creamMood(r,r.line===75?73:75,2)
 else if(p.y>480)creamMood(r,82,3)
 else creamMood(r,18,1)
}
function faceScene(r,dt){
 r.age+=dt
 const painting=drag?.task==='paint'
 const pose=painting?(r.wipe?2:Math.abs(drag.x-768)>125?2:1):r.age>2650?0:r.pose
 const bob=pose===2?Math.sin(r.age*.023)*6:0
 c.fillStyle='#482415bb';c.fillRect(0,0,1536,1024)
 rr(312,36,912,913,112,'#fff3ce','#efb779',10)
 c.save();c.beginPath();c.roundRect(327,51,882,881,100);c.clip()
 c.fillStyle='#ffdcad';c.fillRect(325,48,890,890)
 const w=portraits.width/2,h=portraits.height/2
 const [nx,ny]=[[366,315],[948,316],[368,935],[963,941]][pose]
 const a=pose%2*w,b=Math.floor(pose/2)*h
 c.translate(0,bob)
 c.drawImage(portraits,a+3,b+3,w-6,h-6,768-(nx-a-3)*1.31,455-(ny-b-3)*1.31,(w-6)*1.31,(h-6)*1.31)
 for(const m of r.dots)sprite(9,m.x,m.y,m.w,m.w,0,m.color)
 c.restore()
 for(let i=0;i<3;i++){
  const y=272+196*i
  chip(192,y,86,!r.wipe&&r.color===i?'#44b99b':'#fff5d9');sprite(9,192,y,147,143,0,i)
 }
 chip(1300,387,98,r.wipe?'#44b99b':'#fff5d9')
 const moving=painting&&r.wipe
 c.save();c.translate(moving?drag.x:1300,moving?drag.y:387);c.rotate(-.24)
 rr(-75,-57,150,114,21,'#fffef9','#e9d3b1',5);rr(-62,-44,124,88,14,'#fffbeb','#88d6cc',4)
 label('♥',0,1,49,'#df7772');c.restore()
 icon('undo',1300,665,66)
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
 rr(370,819,796,99,50,'#fffae8','#ffd494',5)
 label(creamLines[r.line]||creamLines[81],768,870,48)
}
