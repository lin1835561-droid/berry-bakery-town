const blends=[[0,1],[0,2],[1,2]]
function creamPair(k){return blends[k-3]||[k]}
function chocolateCream(m){return m.k===9&&creamPair(m.color).includes(2)}
function stripedCream(pen,color){
 const [a,b]=creamPair(color)
 for(const k of [a,b]){
  if(!icingCache[k]){
   c.save();c.globalAlpha=0;sprite(9,0,0,1,1,0,k);c.restore()
  }
 }
 pen.drawImage(icingCache[a],0,0)
 pen.save();pen.translate(66,66)
 pen.beginPath()
 for(let i=0;i<3;i++){
  pen.moveTo(0,0)
  pen.quadraticCurveTo(39,-16,94,0)
  pen.arc(0,0,94,0,pi/3)
  pen.quadraticCurveTo(30,27,0,0)
  pen.rotate(2*pi/3)
 }
 pen.clip();pen.drawImage(icingCache[b],-66,-66);pen.restore()
}
function creamChoice(x,y){
 if(y<693||y>823||x<1108||x>1484)return -1
 return Math.round((x-1170)/125)
}
function paletteDrop(p){
 const a=p.swatch,b=creamChoice(p.x,p.y)
 if(p.moved&&b<0&&!inside(p.x,p.y))return
 const mix=b>=0&&a!==b
 S.cream=mix?3+blends.findIndex(pair=>pair.includes(a)&&pair.includes(b)):a
 if(p.moved&&b<0){remember();cream(p.x,p.y)}
 talk(mix?170+S.cream-3:[78,77,79][a],true)
 burst(p.x,p.y,'✦',5);save()
}
function palettePreview(){
 if(S.cream>=3){
  chip(1174,625,54,'#ffe5a0');sprite(9,1174,625,102,100,0,S.cream)
 }
 if(drag?.task==='swatch'&&drag.moved){
  const b=creamChoice(drag.x,drag.y)
  if(b>=0&&b!==drag.swatch)oval(1170+b*125,760,58,58,'#ffdd5988')
  sprite(9,drag.x,drag.y-47,124,120,0,drag.swatch)
 }
}
function partyMemory(r){
 if(edition<24)return
 const outfit={wear:r.wear,site:r.site,tint:r.tint,gift:r.gift}
 const candles=edition>=25?{shape:S.shape,sticks:r.sticks.map(({x,y,k,lit})=>({x,y,k,lit}))}:undefined
 if(JSON.stringify(S.outfit)===JSON.stringify(outfit)&&JSON.stringify(S.candles)===JSON.stringify(candles))return
 S.outfit=outfit;S.candles=candles;save()
}
function dressAgain(r){
 if(edition>=24&&S.outfit)Object.assign(r,S.outfit)
 if(edition>=25&&S.candles?.shape===S.shape)r.sticks=clone(S.candles.sticks)
}
function checkExtras(x){
 const o=x.outfit
 if(o!=null){
  if(![-1,0,1,2].includes(o.wear)||![-1,0,1,2].includes(o.gift)||![0,1,2,3].includes(o.site)||![-1,0,1,2,3].includes(o.tint)||o.wear===2&&o.tint<0)throw Error()
  x.outfit={wear:o.wear,gift:o.gift,tint:o.tint,site:o.site}
 }
 for(const item of [x,...x.book]){
  const d=item.candles
  if(d==null)continue
  if(![-1,0,1,2].includes(d.shape)||!Array.isArray(d.sticks)||d.sticks.length>6||
    !d.sticks.every(s=>s&&Number.isFinite(s.x)&&s.x>=572&&s.x<=970&&Number.isFinite(s.y)&&s.y>=579&&s.y<=765&&[0,1,2,3].includes(s.k)&&typeof s.lit==='boolean'))throw Error()
 }
}
function shelfCake(b,i){
 const x=448+320*(i%3),y=452+298*Math.floor(i/3)
 cake(x,y,291,b.marks,b.shape??-1)
 if(edition>=25&&b.candles)for(const s of b.candles.sticks)candle(x+(s.x-768)*.49,y+(s.y-736)*.49,s.k,s.lit,0,.49)
}
