function beginPrep(k){
 tasting={prep:k,age:0,amount:0,finish:0,auto:false,shake:0,tapped:false,hit:-1000}
 talk(k===5?95:k===4&&S.ingredients.includes(4)?100:phrase[k],true)
}
function prepDown(r,x,y){
 if(x>1330&&y<200)return 'exit'
 return x>330&&x<1270&&y>201&&y<945&&!r.finish?'prep':'wait'
}
function prepMotion(r,p,x,y,d){
 if(!p.moved||r.finish)return
 if(r.prep===6){
  r.shake=limit(x-768,-195,195)
  r.amount=Math.min(1,r.amount+Math.abs(x-p.x)/620)
  r.hit=r.age
 }else if(r.prep===5&&r.tapped&&Math.abs(x-p.x0)>74){r.amount=1}
}
function prepUp(r,p){
 if(p.task==='exit'){back();return}
 if(p.task!=='prep'||r.finish)return
 if(r.prep===5){
  if(r.tapped||p.moved){r.amount=1}
  else {r.tapped=true;r.hit=r.age;talk(97,true)}
 }else if(r.prep===6){
  if(!p.moved)r.amount=Math.min(1,r.amount+.34)
  r.hit=r.age;talk(101)
 }else if(!p.moved)r.auto=true
}
function eggDrawing(r){
 const u=limit(r.finish/550),fall=u*u
 const x=768,y=450+Math.max(0,1-(r.age-r.hit)/200)*24
 if(u>0){
  const h=202*fall
  oval(x,659,136*fall,49*fall,'#fffce3bf')
  if(u<1)oval(x,452+h/2,21,25+h/2,'#fffbe599')
  const rad=43-10*fall
  const g=c.createRadialGradient(x-13,436+h,4,x,450+h,45)
  g.addColorStop(0,'#ffea74');g.addColorStop(1,'#f38a09')
  oval(x,450+h,45,rad,g);oval(x-13,438+h,11,6,'#fffad4aa')
 }
 const split=new Path2D('M 0 -105 L 9 -80 L -14 -50 L 15 -26 L -8 2 L 11 26 L -11 48 L 7 78 L 0 113')
 for(const side of [-1,1]){
  c.save();c.translate(x+side*u*118,y-35*u);c.rotate(side*u*.55)
  const mask=new Path2D(split);mask.lineTo(180*side,160);mask.lineTo(180*side,-160);mask.closePath()
  c.clip(mask);sprite(5,0,0,278)
  if(r.tapped||u){c.strokeStyle='#874931';c.lineWidth=6;c.stroke(split)}
  c.restore()
 }
}
function pourMilk(r,dt){
 const active=drag?.task==='prep'&&!r.finish
 const angle=r.auto?2.2:active?limit(1.93+(540-drag.y)/440,1.6,2.45):0
 if(angle&&dt){
  if(!r.amount)talk(99,true)
  r.amount=limit(r.amount+dt*(angle-1.35)/1380)
 }
 const x=990,y=428
 if(r.amount){
  const a=Math.sqrt(r.amount)
  oval(768,660,241*a,85*a,'#fffdf4')
  oval(723,632,81*a,16*a,'#ffffff')
 }
 if(angle){
  const X=x-143*Math.sin(angle),Y=y-143*Math.cos(angle)
  c.beginPath();c.moveTo(X,Y);c.bezierCurveTo(X-45,Y+15,788,610,790,658);c.strokeStyle='#fffdf8';c.lineWidth=28+11*(angle-1.7);c.lineCap='round';c.stroke()
  for(let i=0;i<6;i++){
   const u=(r.age/470+i*.17)%1
   oval(790+(i%2?1:-1)*u*83,654-44*Math.sin(u*pi),6,9,'#fff')
  }
 }
 c.save();c.translate(x,y);c.rotate(-angle)
 if(!angle&&!r.amount)sprite(4,0,0,343)
 else{
  c.save();c.beginPath();c.rect(-150,-99,300,260);c.clip();sprite(4,0,0,343);c.restore()
  rr(-46,-137,92,46,9,'#f8eddb','#c39f79',3)
  oval(0,-137,48,10,'#fffdf7')
 }
 c.restore()
 if(angle||r.amount){oval(1190,693,58,18,'#558cc8');oval(1190,678,58,18,'#a8dbff')}
}
function sift(r){
 const active=drag?.task==='prep'
 const x=768+(active?r.shake:Math.sin(r.age/43)*34*limit(1-(r.age-r.hit)/400))
 if(r.amount){
  for(let i=0;i<11;i++)oval(768+Math.sin(i*2.41)*131*r.amount,674+Math.cos(i)*17,92*r.amount,38*r.amount,'#fffbed')
  if(r.age-r.hit<500)for(let i=0;i<98;i++){
   const a=(r.age/460+i*.431)%1
   oval(x+Math.sin(i*5)*125,483+190*a,3+i%4,3+i%4,'#fffdf3dc')
  }
 }
 c.save();c.translate(x,421)
 rr(115,-9,190,33,16,'#bb5b33','#703c28',5);rr(143,-6,152,17,9,'#ed9458')
 oval(0,31,145,56,'#7a969b')
 for(let i=-125;i<=125;i+=10)rr(i,5,4,34+41*Math.sqrt(1-i*i/16000),2,'#d2e4df')
 rr(-156,-23,312,67,25,'#57afa4','#216660',5)
 oval(0,0,156,42,'#b8f0d9');oval(0,0,143,33,'#387872')
 oval(0,0,137,31,'#fffaf1');oval(-23,-13,81,28*(1-r.amount)+2,'#fffaf1')
 c.restore()
}
function prepScene(r,dt){
 r.age+=dt
 c.drawImage(shop,0,0,1536,1024)
 c.save();c.translate(768,738);c.scale(1.21,1.16);c.translate(-768,-755);bowl();c.restore()
 if(r.prep===5)eggDrawing(r)
 if(r.prep===4)pourMilk(r,dt)
 if(r.prep===6)sift(r)
 if(!r.tapped&&!r.amount&&!drag&&r.age>2050){
  guide(r.prep===4?990:768,441,149,r.age)
  if(!r.hint){talk(r.prep===5?96:r.prep===4?99:101);r.hint=true}
 }
 if(r.amount>=1){
  if(!r.finish){talk(r.prep===5?98:r.prep===4?103:102,true);burst(766,635,'✦',5)}
  r.finish+=dt
  if(r.finish>1050&&drag?.task!=='prep'){
   S.ingredients.push(r.prep);S.mix*=.48;tasting=null;save()
  }
 }
 icon('close',1440,94);icon(S.muted?'off':'sound',165,60)
}
