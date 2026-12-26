const bowArt=new Image()
bowArt.src='@bows'
// Scene coordinates follow the resting bear. Other poses use a different head angle.
const bowSites=[[795,407,164,-.055],[619,196,125,-.53],[941,143,123,.38],[730,108,139,-.31]]
function velvetBow(k,x,y,w,angle=0){
 c.save();c.translate(x,y);c.rotate(angle)
 c.shadowColor='#40131577';c.shadowBlur=6;c.shadowOffsetY=5
 c.drawImage(bowArt,32+768*(k%2),k<2?99:550,704,400,-w/2,-w*.273,w,w*.546)
 c.restore()
}
function bowTarget(x,y){
 let site=-1,best=1
 bowSites.forEach(([a,b],i)=>{
  const score=dist((x-a)/(i?125:165),(y-b)/(i?124:98))
  if(score<best){site=i;best=score}
 })
 return site
}
function dressBear(r,p){
 if(p.moved){
  const site=bowTarget(p.x,p.y)
  if(site<0)return
  r.site=site
  if(r.tint<0)r.tint=0
  talk(site===0?168:site===3?80:169,true)
 }else{
  r.tint=(r.tint+1)%4
  talk(164+r.tint,true)
 }
 r.wear=2;r.showOff=0;r.bounce=410
 const [x,y]=bowSites[r.site]
 burst(x+58,y-21,'♥',4)
}
function showBow(r,dt){
 r.bounce=Math.max(0,r.bounce-dt)
 const [x,y,w,a]=bowSites[r.site]
 if(drag?.task==='dress'&&drag.moved){
  const target=bowTarget(drag.x,drag.y)
  if(target>=0){
   const [u,v]=bowSites[target]
   oval(u,v,72,50,'#ffe89780')
  }
  velvetBow(Math.max(0,r.tint),drag.x,drag.y-18,157,a)
 }else if(r.wear===2)velvetBow(r.tint,x,y,w*(1+.1*Math.sin(pi*r.bounce/410)),a)
}
