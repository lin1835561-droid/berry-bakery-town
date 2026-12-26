// Keep empty spaces until the panel closes so a second tap cannot remove a neighbour.
function unpack(r){
 r.unpack={slots:S.basket.map((_,i)=>i),history:[]}
}
function slotXY(i){return [480+i%4*192,326+Math.floor(i/4)*183]}
function packDown(r,x,y){
 if(dist(x-1155,y-155)<80||x<300||x>1236||y<78||y>938)return 'packClose'
 if(dist(x-416,y-845)<82)return 'putBack'
 if(dist(x-1105,y-845)<82)return 'packClose'
 drag.cell=r.unpack.slots.findIndex((v,i)=>{
  const [u,w]=slotXY(i)
  return v!==null&&Math.abs(x-u)<91&&Math.abs(y-w)<89
 })
 return drag.cell>=0?'removeOne':'none'
}
function packUp(r,p){
 const {slots,history}=r.unpack
 if(p.task==='packClose'){r.unpack=null;return}
 if(p.task==='putBack'&&history.length){
  const h=history.pop()
  S.basket=h.items;S.market=h.market;slots[h.cell]=h.cell
  talk(phrase[S.basket[h.index]],true);save()
 }
 if(p.task!=='removeOne')return
 const i=p.cell,index=slots.slice(0,i).filter(v=>v!==null).length
 const m=S.market
 history.push({items:S.basket.slice(),market:m?JSON.parse(JSON.stringify(m)):m,cell:i,index})
 if(m&&m.key===S.basket.join(',')&&m.checked.length===S.basket.length){
  m.checked.splice(index,1);m.bags?.splice(index,1);m.paid=false
  m.key=S.basket.filter((_,j)=>j!==index).join(',')
 }
 S.basket.splice(index,1);slots[i]=null
 burst(...slotXY(i),'✦',5);talk(178,true);save()
}
function drawPack(r){
 if(!r.unpack)return
 const {slots,history}=r.unpack
 rr(0,0,1536,1024,0,'#32203087')
 rr(302,84,932,854,80,'#ffebbf','#fffaf1',13)
 rr(355,218,826,566,55,'#e9b373')
 tool(0,625,152,150);label(S.basket.length+' / 12',806,155,61,'#76422b')
 chip(1155,155,54,'#e57458');label('×',1155,151,76,'white')
 let j=0
 for(let i=0;i<12;i++){
  const [x,y]=slotXY(i),full=slots[i]!=null
  rr(x-87,y-84,174,168,36,full?'#fff9df':'#d49a60')
  if(!full)continue
  const k=S.basket[j++]
  if(drag?.cell===i&&drag.moved)continue
  sprite(k,x-7,y,135)
  oval(x+55,y+51,30,30,'#e35c48');rr(x+37,y+46,36,10,5,'white')
 }
 c.save();if(!history.length)c.globalAlpha=.33
 icon('undo',416,848,60);c.restore()
 chip(1105,848,60,'#26ae91');label('✓',1105,850,75,'white')
 if(drag?.task==='removeOne'&&drag.moved)sprite(S.basket[slots.slice(0,drag.cell).filter(v=>v!=null).length],drag.x,drag.y-35,160)
}
