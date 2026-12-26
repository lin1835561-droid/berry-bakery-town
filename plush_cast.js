// Coordinates are in a 512px cell of the original plush toy sheet.
const fabricFaces=[
 [274,209,227,211,321,206,277,248,'#edac60','#ffe6b8'],
 [256,212,209,212,303,212,256,244,'#fff6e9','#fff6e9'],
 [260,203,213,203,306,203,259,227,'#ffd3af','#ffcca2']
]
function softPatch(x,y,w,h,color){
 c.save();c.translate(x,y);c.scale(w,h)
 const g=c.createRadialGradient(0,0,.64,0,0,1)
 g.addColorStop(0,color);g.addColorStop(1,color+'00')
 oval(0,0,1,1,g);c.restore()
}
// Reuse the original pile and stitching when a child dyes the fur.
const dyedCoats=new Map()
function dyedCoat(who,s,u,v){
 const key=who+':'+s.locks.map(l=>l[1]).join(',')
 if(dyedCoats.has(key))return dyedCoats.get(key)
 const layer=document.createElement('canvas');layer.width=layer.height=512
 const g=layer.getContext('2d')
 g.drawImage(toys,u*who+2,2,u-4,v-4,2,2,508,508)
 const [cx,cy]=fabricFaces[who]
 for(let i=0;i<9;i++){
  const dye=s.locks[i][1]
  if(dye<0)continue
  const n=i-4,f=Math.abs(n),col=lacquer[dye]
  g.save();g.translate(cx+n*(who===2?22:26),cy-(who===0?57:76)+f*f*3.65)
  g.rotate(n*.32);g.scale(38,f>=3?28:31)
  const grad=g.createRadialGradient(0,0,.18,0,0,1)
  grad.addColorStop(0,col);grad.addColorStop(1,col+'00')
  for(const mode of ['color','source-atop']){
   g.globalCompositeOperation=mode;g.globalAlpha=mode==='color'?.84:.29
   g.fillStyle=grad;g.fillRect(-1,-1,2,2)
  }
  g.restore()
 }
 g.globalCompositeOperation='destination-in';g.globalAlpha=1
 g.drawImage(toys,u*who+2,2,u-4,v-4,2,2,508,508)
 if(dyedCoats.size>=5)dyedCoats.delete(dyedCoats.keys().next().value)
 dyedCoats.set(key,layer);return layer
}
function fabricPal(who,s,x,y,z,t,act,beard,gaze,walk,style,wave){
 const [cx,cy,lx,ly,rx,ry,mx,my,fur,muzzle]=fabricFaces[who]
 const ink='#482226',nap=act==='sleepy'||act==='wet',happy=act==='laugh',sour=act==='sour'
 const beat=Math.sin(t*3+who),blink=(t+who*.65)%4.6>4.47
 c.save();c.translate(x,y);c.scale(z,z)
 c.rotate(wave?.052*Math.sin(t*10):act==='ear'?.09*Math.sin(t*14):act==='wink'?-.076:gaze*.005)
 c.translate(walk?-256:-cx,(walk?-256:-cy)+beat*2)
 c.lineCap=c.lineJoin='round'
 const u=toys.naturalWidth/3,v=toys.naturalHeight/2
 if(s.locks.some(l=>l[1]>=0))c.drawImage(dyedCoat(who,s,u,v),0,0)
 else c.drawImage(toys,u*who+2,2,u-4,v-4,2,2,508,508)
 for(const j of [-1,1]){
  const ex=j<0?lx:rx,ey=j<0?ly:ry
  if(nap||happy||sour||blink||act==='love'||act==='wink'&&j>0){
   softPatch(ex,ey,25,26,fur)
   c.save();c.translate(ex,ey);c.scale(j,1)
   if(sour)chairLine('M11 -10 L-10 1 L11 10',ink,5)
   else if(act==='love')artPetal(5,0,0,.49,'#ed4267')
   else chairLine(nap||blink&&!happy?'M-12 0 Q0 11 14 -2':'M-12 4 Q0 -13 13 4',ink,4.8)
   c.restore()
  }
  if(happy||sour||act==='love'||act==='wink')softPatch(ex+j*15,ey+24,20,11,'#ff9684')
  if(s.cat)for(let k=-1;k<=1;k++){
   c.save();c.translate(ex+j*4,ey+27+k*8);c.scale(j,1);chairLine('M0 0 l39 '+k*9,ink,2.6);c.restore()
  }
 }
 if(nap||happy||sour||['love','wind','cold','smile','wink'].includes(act)){
  c.save();c.translate(mx,my)
  softPatch(0,0,36,who===2?12:16,muzzle)
  if(sour)chairLine('M-4 -8 Q12 -4 0 0 Q12 6 -4 10',ink,4)
  else if(nap||act==='wind')oval(0,1,nap?5:10,nap?4:12,ink)
  else if(act==='cold')chairLine('M-17 2 l7 -5 7 5 7 -5 7 5 7 -5',ink,4)
  else{
   if(!happy)c.scale(.82,.78)
   chairLine('M-20 -5 Q0 0 20 -5 C19 21 -18 21 -20 -5Z',ink,3,'#762734')
   oval(0,9,10,4,'#ff94a0')
  }
  c.restore()
 }
 c.translate(cx,cy)
 // Tapered, overlapping locks retain the nine editable sections in saved looks.
 for(let i=0;i<9;i++){
  const [len,dye,smooth,curl,foam,wet]=s.locks[i]
  if(len===2&&!curl&&!wet){
   if(foam)for(let q=0;q<4;q++)bubbleDot((i-4)*26+Math.sin(q*4)*13,-96+(i-4)**2*3+q*11,14)
   continue
  }
  const n=i-4,f=Math.abs(n),side=f>=3
  const col=dye>=0?lacquer[dye]:['#d78b42','#ffe3cb','#773c2a'][who]
  c.save();c.translate(n*(who===2?23:26),-103+f*f*3.45)
  c.scale(n<0?-1:1,1)
  c.rotate((side?-.14:-.28)+(smooth?0:.04*Math.sin(t*3+i))+(act==='wind'?.32*Math.sin(t*12):0))
  const h=side?34+len*24:21+len*7
  c.scale(1,h/60)
  const fill=c.createLinearGradient(-17,0,19,0)
  const tint=(a,b)=>'rgb('+[1,3,5].map(k=>Math.min(255,Math.round(parseInt(col.slice(k,k+2),16)*a+b))).join(',')+')'
  fill.addColorStop(0,tint(.78,0));fill.addColorStop(.32,tint(.8,51));fill.addColorStop(.64,col);fill.addColorStop(1,tint(.74,0))
  chairLine(curl?'M-15 5 C-11 -20 23 -10 17 15 C12 36 34 35 24 51 C10 68 -24 49 -15 5Z':'M-15 4 C-11 -16 17 -10 17 8 Q13 39 24 57 Q-22 51 -15 4Z','#71342644',2,fill)
  chairLine('M-7 4 Q-10 19 -3 31',wet?'#acf4ff':'#ffffff70',5)
  if(curl)chairLine('M20 46 Q7 55 5 40 Q5 34 12 37','#71342688',3)
  c.restore()
  if(foam)for(let q=0;q<4;q++)bubbleDot(n*26+Math.sin(q*4)*13,-96+f*f*3+q*11,14)
 }
 for(let k=0;k<2;k++){
  const j=k?1:-1
  if(s.bows[k]>=0)chairBow(j*89,-66,lacquer[s.bows[k]],.67)
  if(s.flowers[k]>=0)artPetal(4,j*85,31,.72,lacquer[s.flowers[k]])
 }
 if(beard)for(let i=0;i<22;i++)bubbleDot(Math.sin(i*4)*(62-i*2),43+i*2,21)
 if(s.scarf>=0){
  const col=lacquer[s.scarf]
  chairLine('M-68 72 Q0 103 68 72','#76273455',30);chairLine('M-68 72 Q0 103 68 72',col,27)
  chairBow(47,86,col,.64)
 }
 if(style){
  if(style.head===1)crownAt(0,-151,128)
  if(style.head===2)prop(7,0,-147,223)
  if(style.head===3)prop(5,0,-148,116)
  if(style.shades)prop(8,0,0,206)
  if(style.pearls)for(let k=-5;k<=5;k++)oval(k*10,90-k*k*.65,6,6,'#fff9e9')
 }
 c.restore()
}
