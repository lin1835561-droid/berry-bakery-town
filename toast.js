function readyToast(a){
 return !a.busy&&!a.toast&&a.cups.some(Boolean)&&!a.guests.some(g=>g&&g.ms<2030)
}
function toastBadge(a){
 const x=1279,y=69
 chip(x,y,54,'#ffdf89')
 for(const s of [-1,1]){
  c.save();c.translate(x+s*21,y+4);c.rotate(-s*(.21+.12*Math.sin(a.age*.005)))
  rr(-16,-18,32,43,7,s>0?'#e76881':'#41b7be','#fff',4)
  rr(-17,-22,34,8,3,'#fff')
  c.restore()
 }
 label('✦',x,y-32,27,'#8d5134')
}
function startToast(a){
 if(!readyToast(a))return
 const slots=[0,1,2].filter(i=>a.cups[i])
 a.toast={ms:0,slots,one:slots.length===1}
 talk(slots.length===1?636:634,true)
}
function serveJuice(a,cup,from,to,group=false,lead=false){
 const taste=cup.list.concat(cup.rim||[])
 const kind=edition>=154?[617,618,616,615][floatFlavor(cup)]:cup.ice?616:taste.includes(2)?615:taste.includes(10)?618:617
 const hit=a.order&&a.orders&&drinkMatches(cup,a.order[to])
 a.guests[to]={cup,ms:0,from,kind,hit,group,lead}
 a.last=cup;a.stain[to]=null
}
function tickToast(a,dt){
 const b=a.toast,old=b.ms
 b.ms+=dt
 if(old<1670&&b.ms>=1670){
  playMallet(6);talk(635,true)
  burst(978,435,'✦',14);burst(978,470,'♥',6)
 }
 if(b.ms<2710)return
 const slots=b.one?[0,1,2]:b.slots
 // Let a distinctive taste speak once. All friends still react to their own cups.
 const lead=b.one?b.slots[0]:slots.find(i=>a.cups[i].ice||a.cups[i].list.includes(2)||a.cups[i].rim?.includes(2))??slots[0]
 for(const i of slots){
  const cup=a.cups[b.one?b.slots[0]:i]
  serveJuice(a,b.one?{...cup,small:true}:cup,i,i,true,i===lead)
 }
 a.cups.fill(null);a.toast=null
}
function raiseGlasses(a,t){
 const {slots,ms,one}=a.toast
 const smooth=f=>{f=limit(f);return f*f*(3-2*f)}
 const spread=smooth((ms-120)/710)
 const lift=smooth((ms-870)/800)-smooth((ms-1920)/790)
 const together=one?[0,1,2]:slots
 for(const [j,i] of together.entries()){
  const side=j-(together.length-1)/2
  const cup=a.cups[one?slots[0]:i]
  const origin=one?juiceX(slots[0])*(1-spread)+juiceX(i)*spread:juiceX(i)
  const arc=one?Math.sin(spread*pi)*(i===slots[0]?30:108):0
  const x=origin*(1-lift)+(978+side*(one?118:155))*lift
  const y=638-arc-lift*(128+23*Math.abs(side))-35*Math.sin(lift*pi)
  const scale=(one?1-.32*spread:1)*(1-.18*lift)
  c.save();c.translate(x,y);c.rotate(-side*lift*.16);c.scale(scale,scale)
  juiceCup(cup,0,0,t);c.restore()
 }
}
