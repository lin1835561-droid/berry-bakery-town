const groceryLists=[[4,5,6],[1,3,2],[10,4,1],[5,2,3]]
function listComplete(m){
 return groceryLists[m.list].every(k=>S.basket.includes(k))
}
function listTouch(r,x,y){
 if(dist(x-320,y-93)<75)return 'listToggle'
 if(!S.market.show||y>178)return
 if(dist(x-845,y-95)<65)return 'listNext'
 const i=Math.round((x-458)/125)
 if(i>=0&&i<3&&Math.abs(x-458-125*i)<63){drag.want=groceryLists[S.market.list][i];return 'listWord'}
}
function listAction(r,p){
 const m=S.market
 r.hint=0;r.wish=0;r.praise=0
 if(p.task==='listToggle'){
  m.show=!m.show
  if(m.show)talk(192,true)
  else audio.pause()
 }else if(p.task==='listNext'){
  m.list=(m.list+1)%groceryLists.length;talk(193,true)
 }else{
  r.want=p.want;r.hint=1700
  talk(({4:184,1:130,5:185,3:131,10:186,2:187,6:188})[p.want],true)
 }
 save()
}
function drawList(r,dt){
 const m=S.market
 if(m.show){
  rr(312,36,600,139,32,'#8043215e')
  rr(312,28,600,139,32,'#fff9df','#dfa659',6)
  for(const [i,k] of groceryLists[m.list].entries()){
   const x=458+i*125,got=S.basket.includes(k)
   oval(x,96,55,55,got?'#b5ebc3':'#ffe7b8')
   sprite(k,x,94,104)
   if(got){oval(x+36,128,22,22,'#12896b');label('✓',x+36,129,31,'#fff')}
  }
  chip(845,95,48,listComplete(m)?'#ffdd79':'#d3f3e7')
  label('›',845,89,76,'#207e71')
  if(r.hint>0){
   r.hint-=dt
   const [,x,y]=stock.find(a=>a[0]===r.want)
   c.save();c.strokeStyle='#fff4a6';c.lineWidth=8
   c.beginPath();c.arc(x,y,92+7*Math.sin(r.hint*.009),0,2*pi);c.stroke();c.restore()
  }
  if(r.praise>0){
   r.praise-=dt
   if(r.praise<=0&&listComplete(m)&&!drag&&audio.ended)talk(194,true)
  }
 }
 chip(320,93,70,m.show?'#ffdf99':'#fff1c7')
 rr(283,47,74,91,9,'#149783')
 rr(290,53,60,77,5,'white')
 rr(303,40,34,18,6,'#ffb54b')
 for(let j=0;j<3;j++){
  const y=72+j*21
  label('✓',304,y,19,'#ed6b67');rr(316,y-3,25,6,3,'#65bea6')
 }
}
