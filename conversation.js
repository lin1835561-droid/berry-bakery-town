const talkIcons=['happy','sleepy','milk','berry','blue','lemon','yes','no','ask','drink']
function conversationDown(a,x,y){
 const hit=(u,v,r=64)=>dist(x-u,y-v)<r
 const take=(key,who)=>{drag.keyTalk=key;drag.chatWho=who;return true}
 if(hit(79,392))return take('toggle')
 if(!a.chat)return false
 if(y>797){
  const k=Math.round((x-105)/147)
  return take(k>=0&&k<talkButtons().length?talkButtons()[k]:'nothing')
 }
 if(y>147&&y<466){
  const i=limit(Math.round((x-322)/446),0,2)
  return take('select',i)
 }
 if(y>=470&&y<788)return take('drink',limit(Math.round((x-322)/446),0,2))
 return false
}
function talkButtons(){return edition===251?['hello']:talkIcons.slice(0,edition===252?2:edition===253?6:edition===254?8:10)}
function closeTalk(a){
 a.chat=null;a.queue=[];a.asks=false;a.next=a.age+8500
}
function conversationUp(a,p){
 const key=p.keyTalk
 if(key==='toggle'){
  if(a.chat){closeTalk(a);if(edition>=265)morningSay(a,a.who,867);return}
  if(a.toast||a.cups.some(d=>d.sip))return
  morningNewAction(a);a.asks=false
  a.chat={last:'milk',turn:0,met:!!a.met};a.met=true
  talkAnswer(a,'hello');return
 }
 if(!a.chat||key==='nothing')return
 if(p.chatWho!=null)a.who=p.chatWho
 const word=key==='select'?(edition>=253?'offer':'hello'):key
 talkAnswer(a,word)
}
function talkAnswer(a,word){
 const chat=a.chat,i=a.who
 if(!chat||a.cups.some(d=>d.sip))return
 morningNewAction(a);a.asks=false
 const say=(line,face='smile')=>{morningSay(a,i,line);morningFace(a,i,face,1750)}
 const brief=S.quiet
 chat.turn++;chat.show=word;chat.until=a.age+3100

 if(word==='bye'){closeTalk(a);say(edition>=265?867:845);return}
 if(edition>=265&&word==='hello'&&chat.turn===1&&chat.met){
  say(868,'love');if(!brief)morningLater(a,i,850,2260)
 }else if(word==='hello'){
  say(846)
  if(!brief)morningLater(a,i,847,1700)
 }else if(word==='sleepy')say(849,'sleepy')
 else if(word==='happy')say(848,'laugh')
 else if(word==='ask'){
  const choice=['berry','milk','blue'][i]
  chat.last=choice;chat.show=choice
  say([855,801,830][i],'love')
  if(!brief)morningLater(a,i,854,1900)
 }else if(word==='offer'){
  chat.last='milk';chat.show='milk'
  say(edition>=254?851:850)
 }else if(word==='no'){
  say(853,'wink');chat.show='no'
  if(!brief)morningLater(a,i,850,1520)
 }else if(word==='drink'){
  morningDrink(a,i)
 }else if(word==='unknown'){
  say(edition>=263?865:857,'wind')
  if(!brief&&edition>=263)morningLater(a,i,857,1720)
 }else{
  const target=word==='yes'||word==='more'?chat.last:word
  const tool=['milk','berry','blue','lemon','stir','ice'].indexOf(target)
  if(tool<0)return
  chat.last=target;chat.show=target
  if(a.cups[i].level===0&&tool>0&&tool!==4)a.cups[i].level=2
  morningAdd(a,i,tool)
  if(word==='yes'||word==='more'&&edition>=260||brief&&tool===0){
   a.queue=[]
   say(word==='yes'?852:word==='more'?862:861)
  }

 }
}
function talkGlyph(k,x,y,z=1){
 c.save();c.translate(x,y);c.scale(z,z)
 const j=['milk','berry','blue','lemon','stir','ice'].indexOf(k)
 if(j>=0)morningTool(j,0,0,.79)
 else if(k==='drink')morningGlass({...morningCup(),level:3},1,-4,0,.34)
 else if(k==='happy'||k==='sleepy'){
  oval(0,0,46,46,'#ffca50')
  for(const s of [-1,1]){
   c.save();c.translate(s*18,-7)
   if(k==='happy')chairLine('M-9 0 Q0 -15 9 0','#633838',6)
   else chairLine('M-9 0 Q0 12 9 0','#633838',6)
   c.restore()
  }
  if(k==='happy')chairLine('M-16 10 Q0 33 16 10','#633838',6)
  else oval(0,19,8,10,'#703e32')
 }else if(k==='yes')label('✓',0,1,84,'#0c9474')
 else if(k==='no')label('×',0,2,88,'#db595c')
 else if(k==='unknown'||k==='ask')label('?',0,2,73,'#357d9e')
 else{
  rr(-39,-28,78,50,17,'#167d86');oval(-22,29,8,8,'#167d86')
  for(let j=-1;j<=1;j++)oval(j*20,-3,5,6,'white')
 }
 c.restore()
}
function drawConversation(a){
 const chat=a.chat
 chip(79,392,56,chat?'#ffdb85':'#fff7e4');talkGlyph('hello',79,392)
 if(!chat)return
 rr(26,803,1484,195,67,'#a3e1d6','#fff0d1',8)
 const keys=talkButtons()
 keys.forEach((key,j)=>{
  const x=105+j*147
  chip(x,900,62,key===chat.show&&a.age<chat.until?'#ffdb85':'#fff8de')
  talkGlyph(key,x,900)
 })
 if(a.age<chat.until){
  const x=morningX(a.who)+153
  chip(x,244,60);talkGlyph(chat.show,x,244,.88);oval(x-44,302,10,10,'white')
 }
}
