// Motion is driven by the finger, in the same coordinate space as the table.
let swirl=0,spin=0,stirClock=0,spinDir=0,spinVoice=-8000,bubbles=[],pourClock=0
function stirBy(p,x,y,d){
 const t=now(), ax=p.x-768,ay=(p.y-698)*1.9,bx=x-768,by=(y-698)*1.9
 if(d<1)return
 const arc=limit(Math.atan2(ax*by-ay*bx,ax*bx+ay*by),-.7,.7)
 const speed=limit(arc*1000/Math.max(16,t-(p.stamp||p.t)),-12,12)
 p.stamp=t
 if(Math.abs(arc)>.018){
 spin=.54*spin+.46*speed
 const dir=Math.sign(arc)
 if(spinDir&&dir!==spinDir&&Math.abs(arc)>.13&&t-spinVoice>2700){talk(62);spinVoice=t}
 spinDir=dir;swirl+=arc*.52
 }
 if(Math.abs(spin)>5&&bubbles.length<23){
 if(!bubbles.length&&t-spinVoice>3800){talk(63);spinVoice=t}
 bubbles.push({a:swirl,r:65+Math.random()*145,w:6+Math.random()*11,life:1})
 }
}
function foam(){
 const t=now(),dt=limit((t-stirClock)/1000,0,.06)
 stirClock=t;swirl+=spin*dt;spin*=Math.exp(-dt*2.9)
 bubbles=bubbles.filter(b=>b.life>0)
 for(const b of bubbles){
 b.life-=dt*.65;b.a+=spin*dt
 const x=768+b.r*Math.cos(b.a),y=695+b.r*.37*Math.sin(b.a),r=b.w*Math.sqrt(Math.max(0,b.life))
 oval(x,y,r,r*.77,'#fffcea91');oval(x-r*.3,y-r*.36,r*.32,r*.19,'white')
 }
}
function batterShade(){return S.ingredients.includes(10)?'#ad6338':S.ingredients.includes(1)?'#f39891':S.ingredients.includes(3)?'#ad95cc':'#ffde8e'}
function addDrop(b,x,y,amount){
 const drops=b.drops,near=drops.find(d=>dist(x-d.x,y-d.y)<53)
 if(near){near.r=Math.min(88,near.r+amount*78);return}
 if(drops.length<36)drops.push({x,y,r:15})
 if(drops.length===1){talk(60);burst(x,y,'•',5)}
}
function wipeDrop(b,x,y){
 const count=b.drops.length
 b.drops=b.drops.filter(d=>dist(d.x-x,d.y-y)>d.r+44)
 if(b.drops.length!==count){talk(b.drops.length?59:19);burst(x,y,'✦',4)}
}
function drip(b,x,y){
 const shade=batterShade()
 for(const s of b.drops){
 shadow(s.x,s.y+8,s.r*1.18)
 oval(s.x,s.y,s.r,s.r*.38,shade);oval(s.x-s.r*.25,s.y-s.r*.14,s.r*.37,s.r*.06,'#fff9d698')
 oval(s.x+s.r*.84,s.y-14,10,6,shade);oval(s.x-s.r*.84,s.y+18,7,4,shade)
 }
 if(!b.drops.length)return
 const held=drag?.task==='wipe'
 const X=held?x:1393,Y=held?y:895
 c.save();c.translate(X,Y);c.rotate(-.16)
 rr(-80,-36,160,91,19,'#a06c47');rr(-80,-47,160,87,19,'#ffd969','#fff4bd',4)
 for(let j=0;j<14;j++)oval(-65+j*39%132,-30+j*27%56,5,4,'#df9c47')
 c.restore()
}
function playPour(t,dt,b){
 b.level??=0;b.drops??=[]
 const held=drag?.task==='bowl'&&drag.moved
 const tilt=held?limit((875-drag.y)/355,.12,1):0
 const x=held?limit(drag.x-94,185,1330):333,y=held?limit(drag.y-190,333,634):833
 const jet=x+131-tilt*22,hit=Math.abs(jet-970)<192
 const speed=tilt**1.35
 const dose=speed*dt*.00084
 if(held&&dose){
  if(hit&&b.level<1){
   const before=b.level;b.level=Math.min(1,b.level+dose)
   if(b.level===1){talk(58);burst(952,739,'★',8)}
   else if(before<.28&&b.level>=.28)talk(57)
   else if(before===0&&speed<.29)talk(56)
  }else{
   addDrop(b,hit?970+Math.sign(jet-970||1)*170:jet,hit?955:855,dose)
  }
  if(t-pourClock>450){save();pourClock=t}
 }
 const wipe=drag?.task==='wipe'
 if(wipe)wipeDrop(b,drag.x,drag.y)
 pan(970,849,432,b.shape,b.level)
 drip(b,drag?.x,drag?.y)
 if(held){
  const lipX=x+130*Math.cos(tilt)+29*Math.sin(tilt),lipY=y+130*Math.sin(tilt)-29*Math.cos(tilt)
  const dest=hit?838-b.level*39:850
  c.save();c.beginPath();c.moveTo(lipX,lipY);c.bezierCurveTo(jet+22,lipY+20,jet-14,dest-45,jet,dest)
  c.lineWidth=7+speed*39;c.lineCap='round';c.strokeStyle=batterShade();c.stroke();c.lineWidth=3;c.strokeStyle='#fff4d060';c.stroke()
  oval(jet,dest,13+speed*25,7+speed*9,batterShade())
  c.restore()
 }
 pourBowl(x,y,tilt,held?336:373)
 if(!drag&&phaseTime>900)guide(b.level>.04?767:333,b.level>.04?303:828,b.level>.04?60:157,t)
 if(b.level>.04&&!held)icon('check',1179,687,46,'#18785f','#fff')
}
function pourTarget(x,y){
 const b=S.kitchen
 if((b.drops||[]).length&&((x>1260&&y>732)||b.drops.some(d=>dist(d.x-x,d.y-y)<d.r+38)))return 'wipe'
 if(b.level>.04&&((x>405&&x<1130&&y<620)||dist(x-1179,y-687)<85||dist(x-970,y-849)<208))return 'continue'
 return Math.hypot((x-333)/205,(y-833)/155)<=1?'bowl':'wait'
}
function stopPour(p){
 const b=S.kitchen
 if(p.task==='wipe'){wipeDrop(b,p.x,p.y);save();return}
 if(p.task==='continue'){changePhase('open',40);return}
 if(!p.moved){b.level=1;fromX=333;fromY=820;changePhase('flow',39);return}
 if(b.level<=.04&&Math.abs(p.x-970)<207)b.level=.1
 if(b.level>.04&&b.level<1)talk(57)
 save()
}
