// A picnic shares the three actual glasses with the juice bar, not a second inventory.
function picnicBadge(){
 const x=989,y=69
 chip(x,y,51,'#ace9ef')
 c.save();c.translate(x,y)
 oval(0,25,39,14,'#ffe2a1')
 c.rotate(.25)
 rr(-3,-28,6,64,3,'#96623c')
 for(let j=0;j<3;j++){
  const left=-41+j*27
  c.beginPath();c.moveTo(0,-33)
  c.quadraticCurveTo(left*.87,-32,left,0)
  c.quadraticCurveTo(left+14,13,left+27,0)
  c.quadraticCurveTo((left+27)*.87,-32,0,-33)
  c.fillStyle=j===1?'#fff9ed':'#f05a6d';c.fill()
 }
 c.restore()
}
function takeDrinks(a){
 if(a.busy||a.toast||!a.cups.some(Boolean))return
 rememberPlace('picnicDrinks')
 openIce();seasideStart(tasting)
 tasting.sea.drinks=a.cups
 tasting.sea.arrival=2200
 talk(637,true)
}
function coolerX(i){return beachX(i)-166}
function coolerSlot(a,x,y){
 if(!a.drinks||y<762||y>1010)return -1
 return a.drinks.findIndex((cup,i)=>Math.abs(x-coolerX(i))<82)
}
function picnicDrinkDown(a,x,y){
 if(edition>=157&&a.drinks){
  const handle=a.drinks.findIndex((cup,i)=>cup?.scoops?.length&&Math.abs(x-coolerX(i))<64&&y>=785-43*cup.scoops.length&&y<762)
  if(handle!==-1){drag.glass=handle;return 'beachCup'}
 }
 const i=coolerSlot(a,x,y)
 if(i>=0&&a.drinks[i]){drag.glass=i;return 'beachCup'}
}
function serveOnBeach(a,p){
 const {x,y,moved,glass}=p,cup=a.drinks[glass]
 if(!cup)return
 if(moved&&y>=543){
  const dest=coolerSlot(a,x,y)
  if(edition>=154&&y<758){
   const plate=limit(Math.round((x-292)/476),0,2)
   if(Math.abs(x-beachX(plate))<178)floatDrop(a,plate,glass)
   return
  }
  if(dest!==-1&&dest!==glass){
   ;[a.drinks[glass],a.drinks[dest]]=[a.drinks[dest],cup]
   talk(465,true);burst(coolerX(dest),831,'✦',5)
  }
  return
 }
 const i=moved?limit(Math.round((x-292)/476),0,2):glass
 if(a.guests[i]?.ms<850)return
 const taste=cup.list.concat(cup.rim||[])
 const flavor=edition>=154?floatFlavor(cup):cup.ice?2:taste.includes(2)?3:taste.includes(10)?1:0
 a.drinks[glass]=null
 a.guests[i]={cup,s:{i:flavor},ms:0,x:coolerX(glass),y:895}
 a.arrival=0
 talk(639,true)
}
function sipAtBeach(g,i,dt){
 const t=g.ms,k=g.s.i
 if(t<880){
  const f=limit(t/510),ease=f*f*(3-2*f)
  const u=g.x+(beachX(i)-54-g.x)*ease
  const y=g.y+([447,406,452][i]-g.y)*ease-95*Math.sin(ease*pi)
  c.save();c.translate(u,y);c.rotate(-.22*f);c.scale(.68,.68)
  juiceCup(g.cup,0,0,t*.005,limit((880-t)/430));c.restore()
 }
 if(t>=1090&&t-dt<1090)talk(k===3?615:k===2?616:k===1?618:617,true,juicePal[i])
}
function drawCooler(a,p,dt){
 if(!a.drinks)return
 if(a.arrival>0){
  a.arrival=Math.max(0,a.arrival-dt)
  if(!a.arrival&&now()-lastTalk>1850)talk(638,true)
 }
 for(let i=0;i<3;i++){
  const x=coolerX(i),cup=a.drinks[i]
  oval(x,956,75,29,'#be846d77')
  oval(x,950,74,27,['#45b4ad','#ee8197','#9978cf'][i])
  oval(x,947,62,20,'#fff4da')
  if(!cup||p?.task==='beachCup'&&p.moved&&p.glass===i)continue
  const jump=a.arrival?Math.sin(pi*limit((2200-a.arrival-i*150)/460))*38:0
  c.save();c.translate(x,887-jump);c.scale(.66,.66)
  juiceCup(cup,0,0,now()*.004);c.restore()
 }
 if(p?.task==='beachCup'&&p.moved){
  c.save();c.translate(p.x,p.y-36);c.scale(.8,.8)
  juiceCup(a.drinks[p.glass],0,0,now()*.004);c.restore()
 }
}
function floatFlavor(cup){
 const taste=cup.list.concat(cup.rim||[])
 const balls=cup.scoops||[]
 if(cup.ice||balls.some(s=>s.i===2))return 2
 if(taste.includes(2)||balls.some(s=>s.i===3))return 3
 return taste.includes(10)||balls.some(s=>s.i===1)?1:0
}
function floatScoops(cup,x,y,t,level){
 if(!cup?.scoops?.length)return
 const bounce=limit((cup.settle-now())/510)||0
 c.save();c.translate(x,y);c.scale(level,level)
 cup.scoops.forEach((s,i)=>{
  const wiggle=(i+1)*(Math.sin(t*1.4)*3+bounce*8*Math.sin(bounce*11))
  iceBall(s,wiggle,-97-i*65-24*bounce,124)
 })
 c.restore()
}
function floatDrop(a,i,j){
 const cup=a.drinks?.[j],plate=a.plates[i]
 if(!cup||!plate?.length)return false
 const scoops=cup.scoops??=[]
 const ball=plate.pop()
 if(scoops.length===3){
  const fallen=scoops.pop()
  plate.push(fallen)
  a.tumble={i,j,fallen,ms:0}
  talk(643,true)
 }else talk(640+scoops.length,true)
 scoops.push(ball);cup.settle=now()+510
 burst(coolerX(j),824-scoops.length*40,'✦',5)
 return true
}
function tumblingScoop(a,dt){
 const b=a.tumble
 b.ms+=dt
 const f=limit(b.ms/660)
 const x=coolerX(b.j)+(beachX(b.i)-coolerX(b.j))*f
 const y=732-67*f-152*4*f*(1-f)
 iceBall(b.fallen,x,y,86+64*f)
 if(f===1){a.tumble=null;burst(x,y,'✦',4)}
}
// Fruit bubbles are large, slow targets. Start at the mouth or the pinwheel,
// drift into the gaps between friends, then rise out of reach.
function fruitBubbles(a,i,cup){
 const fruit=cup?cup.list.concat(cup.rim||[]).filter(k=>k>=1&&k<=3):[]
 const fromFan=i<0
 const source=fromFan?87:beachX(i),y=fromFan?270:[365,307,362][i]
 const gaps=fromFan?[305,549,968]:i===2?[1040,866,1370]:i===1?[563,976,750]:[491,675,226]
 for(let j=0;j<3;j++){
  const k=[...new Set([...fruit,1,2,3])][j]
  const b={x:source,y,size:0,k,age:-j*210,start:source,base:y,goal:gaps[j],row:j}
  if(a.bubbles.length>=26)a.bubbles.shift()
  a.bubbles.push(b)
 }
 if(fromFan||now()-lastTalk>1160)talk(fromFan?645:644,true)
}
function driftFruit(a,b,dt){
 b.age+=dt
 if(b.age<=0)return false
 const t=b.age,f=1-(1-limit(t/1390))**3
 b.size=(59+4*Math.sin(t*.005+b.row))*limit(t/360)
 b.wind=limit((b.wind||0)+dt*a.spin*.043,0,125)
 b.x=b.start+(b.goal-b.start)*f+f*(17*Math.sin(t*.002+b.row)+b.wind)
 b.y=b.base+(475-119*b.row-b.base)*f-55*Math.sin(pi*f)-Math.max(0,t-2200)*.041
 return true
}
function popFruit(a,b){
 a.bubbles=a.bubbles.filter(it=>it!==b)
 a.pops??=[]
 if(a.pops.length>=6)a.pops.shift()
 a.pops.push({x:b.x,y:b.y,k:b.k,ms:0})
 burst(b.x,b.y,'✦',6)
 talk(645+b.k,true)
}
function popRings(a,dt){
 for(const b of a.pops){
  b.ms+=dt
  const f=limit(b.ms/540)
  c.save();c.globalAlpha=1-f
  c.strokeStyle=['','#ff7194','#ffc93d','#9577ff'][b.k];c.lineWidth=8-6*f
  c.beginPath();c.arc(b.x,b.y,56+79*f,0,2*pi);c.stroke()
  for(let n=0;n<6;n++){
   const angle=n*pi/3+.35,r=36+118*f
   sprite(b.k,b.x+r*Math.cos(angle),b.y+r*Math.sin(angle)+61*f*f,46-14*f)
  }
  c.restore()
 }
 a.pops=a.pops.filter(b=>b.ms<540)
}
