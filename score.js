// Each score has a tempo, tonic, instrument, chord roots and two original four-bar phrases.
const townScores={
 morning:[84,62,0,'04530415','024-4-2-135-3---420-2-4-310-0---'],
 square:[94,60,0,'05434154','024-745-42-120--245-674-542-120-'],
 oven:[88,62,1,'03540541','2-460-2-4-5-42--0-245-426-4210--'],
 shop:[108,60,1,'04150354','4-45-2-10-2-4---6-54-2-34-2-0---'],
 home:[76,60,0,'05341430','0-2-4--52-1-0---2-4-7--65-4-2---'],
 dream:[59,62,2,'03540310','7---4-2-5---4---2---0-1-2---0---'],
 salon:[91,65,2,'05320410','4-2-4-7-6-5-4---0-4-5-2-1-2-0---'],
 garden:[85,60,2,'35043054','5-4-2--42-1-0---7-5-4--52-4-2---'],
 farm:[101,62,1,'00340340','0-24-2-05-4-2---0-2454-24-2-0---'],
 lake:[68,65,2,'35043510','2--40---5--74---2--45---4--20---'],
 kitten:[82,63,0,'05341450','4-2-0--24--55---7-4-2--12--00---'],
 shore:[97,60,1,'03450340','0--24-5-4--20---4--57-6-5--42---'],
 train:[102,62,1,'04050340','0-0-24-54--12---4-4-56-74--20---'],
 party:[100,65,0,'03540340','2-4-5-7-6--54---4-2-1-0-2--10---']
}
const musicState={theme:'',step:0,at:0,hold:0,level:-1,played:0}
function scoreTheme(r){
 if(edition>=277&&r?.breakfast)return 'morning'
 if(r?.band||r?.music||r?.rail?.dark)return ''
 if(r?.kitty?.day?.night||r?.nest&&r.night)return 'dream'
 if(r?.kitty)return 'kitten'
 if(r?.gelato)return 'shore'
 if(r?.rail)return 'train'
 if(r?.plaza)return 'square'
 if(r?.pond?.mode)return 'lake'
 if(r?.farm)return r.room>=6?'garden':'farm'
 if(r?.nest)return 'home'
 if(r?.salon)return 'salon'
 if(r?.counter||r?.market)return 'shop'
 if(r?.party||r?.sharing||r?.dish)return 'party'
 return 'oven'
}
function pianoNote(ctx,bus,time,key,length,power,tone){
 const base=440*2**((key-69)/12)
 const timbre=tone===2?[1,3.01,.14]:tone===1?[1,2,.22]:[1,2,.095]
 for(const part of [0,1]){
  const osc=ctx.createOscillator(),vol=ctx.createGain()
  const duration=part?length*.48:length
  osc.type=!part&&tone===1?'triangle':'sine'
  osc.frequency.value=base*timbre[part]
  const top=power*(part?timbre[2]:1)
  vol.gain.setValueAtTime(.00001,time)
  vol.gain.linearRampToValueAtTime(top,time+(part ? .013 : .028))
  vol.gain.exponentialRampToValueAtTime(top*.27,time+duration*.41)
  vol.gain.exponentialRampToValueAtTime(.00001,time+duration)
  osc.connect(vol);vol.connect(bus)
  osc.start(time);osc.stop(time+duration+.01)
 }
}
function scoreBeat(ctx,bus,theme,n,time){
 const [bpm,root,tone,bass,melody]=townScores[theme]
 const half=30/bpm,step=n%64,beat=step%8
 const degree=Number(bass[Math.floor(step/8)])
 const pitch=k=>root+12*Math.floor(k/7)+[0,2,4,5,7,9,11][k%7]
 const ch=melody[step%32]
 if(beat===0||beat===4)pianoNote(ctx,bus,time,pitch(degree+(beat?4:0))-12,half*4,.046,0)
 if(beat===2||beat===6){
  pianoNote(ctx,bus,time,pitch(degree+2)-12,half*3,.022,tone)
  pianoNote(ctx,bus,time,pitch(degree+4)-12,half*3,.020,0)
 }
 if(ch&&ch!=='-'&&(step<32||beat%2===0)){
  const k=step>=32&&beat===4?degree+2:Number(ch)
  pianoNote(ctx,bus,time,pitch(k),half*(tone===1?2.6:4),.046,tone)
 }
 return half
}
function scoreDuck(ms){
 musicState.hold=Math.max(musicState.hold,now()+ms)
 musicLevel()
}
function musicLevel(){
 const a=musicState
 if(!a.bus)return
 const muted=!a.theme||S.muted||document.hidden||S.paused||bell||$('family').open
 const speaking=now()<a.hold||!audio.paused&&!audio.ended
 const level=muted?0:(S.musicVolume??.55)*(speaking ? .10 : 1)
 if(level===a.level)return
 const t=soundContext.currentTime
 a.bus.gain.cancelScheduledValues(t)
 a.bus.gain.setTargetAtTime(level,t,level===0||level<a.level ? .015 : .26)
 a.level=level
}
function scoreFrame(){
 if(!soundContext)return
 const ctx=soundContext,a=musicState,t=ctx.currentTime
 if(!a.bus){
  a.bus=ctx.createGain();a.bus.gain.value=0;a.bus.connect(ctx.destination)
 }
 const theme=scoreTheme(tasting)
 if(theme!==a.theme){
  a.theme=theme;a.step=0;a.at=t+.18
  a.bus.gain.cancelScheduledValues(t)
  a.level=NaN
 }
 musicLevel()
 if(!a.level||ctx.state!=='running')return
 if(a.at<t)a.at=t+.015
 while(a.at<t+.16){
  a.at+=scoreBeat(ctx,a.bus,theme,a.step++,a.at)
  a.played++
 }
}
function characterClip(id,who){
 const name=['bear','rabbit','doll'][who]
 const key=id+'-'+name
 return name&&alternateVoices[key]||sounds[id]
}
