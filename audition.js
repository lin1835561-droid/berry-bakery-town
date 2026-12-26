function voiceSample(id,who){
 if(S.muted){$('castStatus').textContent='游戏已静音。请先点左上小喇叭打开声音。';return}
 const preview=$('castPreview')
 preview.pause()
 preview.src=characterClip(id,who)
 preview.preservesPitch=true
 preview.playbackRate=Number($('speechRate').value)
 const line={48:'A lemon? Again?',443:'My favorite!',242:'One more hug!',397:'So fluffy!',423:'Sweet dreams!',469:'All aboard the train!',13:'So sour!',33:'So sweet!'}[id]
 $('castStatus').textContent=line
 preview.play().catch(e=>{if(e.name!=='AbortError')$('castStatus').textContent='请再点一次试听。'})
}
function loadCastPanel(){
 const panel=$('castPanel')
 panel.hidden=false
 const grid=$('castGrid')
 const names=['小熊','小兔','女娃娃','小猫','引导员','列车长']
 const ids=[48,443,242,397,423,469]
 for(const [i,name] of names.entries()){
  const btn=document.createElement('button'),pic=document.createElement('canvas')
  btn.type='button'
  pic.width=pic.height=120
  const dest=pic.getContext('2d')
  const sheet=i===0||i===1||i===2?toys:i===3?kittyPics[0]:i===4?petalArt:railPics[1]
  const draw=()=>{
   if(i<3){
    const w=sheet.width/3,h=sheet.height/2
    dest.drawImage(sheet,i*w+3,3,w-6,h-6,2,2,116,116)
   }else if(i===3){
    dest.drawImage(sheet,...catBoxes[0],15,6,90,108)
   }else if(i===4)dest.drawImage(sheet,5,10,404,395,10,10,100,100)
   else dest.drawImage(sheet,0,20,120,80)
  }
  if(sheet.complete&&sheet.naturalWidth)draw()
  else sheet.addEventListener('load',draw,{once:true})
  btn.append(pic,document.createTextNode(name))
  btn.onclick=()=>{
   const mode=$('castLine').value
   voiceSample(i<3&&mode!=='own'?Number(mode):ids[i],i<3?i:undefined)
  }
  grid.append(btn)
 }
 panel.addEventListener('toggle',()=>{if(!panel.open)$('castPreview').pause()})
 $('castLine').onchange=()=>{$('castPreview').pause();$('castStatus').textContent='点头像试听。'}
 $('speechRate').onchange=()=>{$('castPreview').playbackRate=Number($('speechRate').value)}
 $('family').addEventListener('close',()=>{$('castPreview').pause();$('castPanel').open=false})
}
