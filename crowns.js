function crownY(i){return [200,213,244][i]}
function fruitCrown(list,x,y,angle=0){
 c.save();c.translate(x,y);c.rotate(angle)
 oval(0,29,95,19,'#60352348')
 for(const side of [-1,1]){
  c.save();c.scale(side,1);c.rotate(-.38)
  oval(70,26,48,18,'#239873');oval(66,20,37,9,'#7bd46a')
  c.restore()
 }
 rr(-84,-1,168,32,16,'#d57d39','#fff4c7',5)
 rr(-81,1,162,19,10,'#ffd565')
 for(const j of [-2,-1,0,1,2])oval(j*32,14,6,6,'#fff7cd')
 list.forEach((k,j)=>{
  const u=j-(list.length-1)/2
  sprite(k,u*62,-23+Math.abs(u)*10,list.length===1?96:77,list.length===1?96:77,u*.32)
 })
 c.restore()
}
function fruitFriend(x,y){
 const i=limit(Math.round((x-292)/476),0,2)
 return Math.abs(x-beachX(i))<=205&&y>=96&&y<548?i:-1
}
function releaseFruit(a,p){
 const {x,y,bub:b}=p,i=fruitFriend(x,y)
 if(i<0)return popFruit(a,b)
 a.bubbles=a.bubbles.filter(it=>it!==b)
 burst(x,y,'✦',6)
 if(y<crownY(i)+72){
  const list=(a.crowns??=[[],[],[]])[i]
  if(list.length===3)list.shift()
  list.push(b.k);a.joy={i,ms:1120}
  talk(list.length===3?652:648+b.k,true)
 }else{
  a.guests[i]={fruit:b.k,s:{i:b.k===2?3:0},ms:0,x,y}
  talk(b.k===2?615:617,true,juicePal[i])
 }
}
function moveCrown(a,p){
 const i=p.hat,j=fruitFriend(p.x,p.y),hats=a.crowns
 if(p.moved&&j>=0){
  if(i===j)return
  ;[hats[i],hats[j]]=[hats[j],hats[i]]
  a.joy={i:j,ms:1120};talk(653,true);burst(beachX(j),crownY(j),'♥',6)
 }else{
  a.flyingHat={list:hats[i],x:p.moved?p.x:beachX(i),y:p.moved?p.y:crownY(i),ms:0}
  hats[i]=[];talk(654,true)
 }
}
function hatMotion(a,p,dt){
 if(p?.task==='hatSwap'&&p.moved)fruitCrown(a.crowns[p.hat],p.x,p.y,-.13)
 const h=a.flyingHat
 if(h){
  h.ms+=dt
  const f=limit(h.ms/830)
  c.save();c.globalAlpha=1-f*f
  fruitCrown(h.list,h.x+160*f,h.y-420*f,6*f);c.restore()
  if(f===1)a.flyingHat=null
 }
 if(p?.task==='popSea'&&p.bub.k&&p.moved){
  const i=fruitFriend(p.x,p.y)
  if(i>=0){
   const y=p.y<crownY(i)+88?crownY(i):[349,310,366][i]
   c.beginPath();c.arc(beachX(i),y,68+4*Math.sin(now()*.009),0,2*pi)
   c.strokeStyle='#fff3a9';c.lineWidth=8;c.stroke()
  }
  oval(p.x,p.y-20,63,63,'#fffde9bb');sprite(p.bub.k,p.x,p.y-20,108)
 }
}
function cardHatTools(v,p){
 const hats=v.data.crowns
 if(!hats)return
 if(v.index>=0){
  chip(761,70,60,'#a8f0db')
  c.save();c.translate(761,79);c.scale(.45,.45)
  fruitCrown(hats.find(h=>h.length)||[1],0,0);c.restore()
 }
 if(p?.task==='cardHat'&&p.moved)fruitCrown(hats[p.face],p.x,p.y-26,.1)
}
function cardHatDrop(a,p){
 const hats=a.card.data.crowns
 if(p.task==='wearAgain'){
  a.sea.crowns=clone(hats);a.card=null
  talk(657,true)
  hats.forEach((h,i)=>{if(h.length)burst(beachX(i),crownY(i),'♥',5)})
  return
 }
 const from=p.face,to=p.moved?limit(Math.round((p.x-369)/399),0,2):(from+1)%3
 if(from===to||p.moved&&(p.y<150||p.y>570))return
 ;[hats[from],hats[to]]=[hats[to],hats[from]]
 burst(369+399*to,230,'✦',5);talk(658,true)
}
