// Only crossings between places are remembered. Never persist live scene objects.
const waypoints=[]
let streetSide=false
function rememberPlace(kind,scene=tasting){
 if(scene?.plaza)streetSide=!!scene.side
 const item={kind,scene,wide:S.room.wide,mode:S.mode,visited:S.visited}
 // Sending a reply can alternate between home and beach indefinitely.
 if(waypoints.length>=8)waypoints.splice(1,1)
 waypoints.push(item)
}
function returnPlace(){
 const last=waypoints.pop()
 if(!last)return
 tasting=last.scene
 S.visited=last.visited
 if(edition>=148&&tasting?.market&&S.market?.key!==S.basket.join(',')){
  const previous=tasting
  openMarket()
  tasting.juice=previous.juice
 }
 if(!tasting){S.room.wide=last.wide;S.mode=last.mode}
 modal='';fx=[];audio.pause();dirty=true
 if(tasting?.rail){tasting.rail.travel=0;tasting.rail.stop=-1}
 save()
}
function leaveForStreet(speak){
 const side=streetSide
 waypoints.length=0
 modal='';fx=[];street();S.visited=false
 tasting={plaza:true,age:0,hop:0,side}
 if(speak){talk(195,true);save()}
}
function routeAction(){
 const r=tasting
 if(r?.parlor||modal||S.kitchen||r?.plaza||r?.unpack||r?.recall||r?.kitty?.gallery||r?.recipes||
    r?.card||r?.reply||r?.band||r?.mail||r?.paper||r?.music||r?.juicing||r?.counter)return
 if(r&&!r.market&&!r.salon&&!r.nest&&!r.farm)return
 if(r?.onSand)return 'sand'
 if(r?.farm&&r.viaYard&&(r.room||r.pond?.mode))return 'yard'
 if(r?.kitty&&r.catOrigin!==undefined)return 'cat'
 if(r?.beach&&r.iceOrigin)return 'ice'
 if(!r&&!S.room.wide&&waypoints.at(-1)?.kind==='street')return 'lobby'
 if(waypoints.length)return 'previous'
}
function followRoute(action){
 if(action!==routeAction())return
 if(action==='yard'){if(tasting.room)visitBarn(tasting,0);else tasting.pond.mode=0}
 else if(action==='sand')tasting.onSand=false
 else if(action==='cat'){tasting.kitty=null;tasting.nails=tasting.catOrigin;delete tasting.catOrigin}
 else if(action==='ice'){tasting.beach=false;tasting.iceOrigin=false}
 else if(action==='lobby'){S.room.wide=true;save()}
 else returnPlace()
 fx=[];dirty=true
}
function drawRoute(){
 if(!routeAction())return
 c.save()
 c.translate(60,169)
 chip(0,0,45,'#146f69')
 c.beginPath();c.moveTo(1,-18);c.lineTo(-19,0);c.lineTo(1,18)
 c.moveTo(-18,0);c.lineTo(20,0)
 c.strokeStyle='#fffbea';c.lineWidth=10;c.lineCap='round';c.lineJoin='round';c.stroke()
 c.restore()
}
