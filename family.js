function invite(r){
 if(r.age<4400||!S.platter.length||r.asked||S.quiet||drag)return
 r.asked=true
 const k=r.next?3:1
 if(S.platter.some(m=>m.k===k)){r.wish=k;talk(k===1?130:131,true)}
}
function wishBubble(r){
 if(r.wish&&r.age>4400&&r.age<9300){
  const x=r.next?1328:211
  chip(x,265,81);fruitPic(r.wish,0,x,265,124)
  oval(x+(r.next?-79:79),320,17,17,'#fffae9')
 }
}
function showRecipe(b,x,y){
 const list=[...b.ingredients,...b.marks.map(m=>m.k)]
 const kinds=[...new Set(list)].slice(0,6)
 kinds.forEach((k,i)=>sprite(k,x+(i-(kinds.length-1)/2)*43,y,46))
}
function roleChange(r,i){
 const newRole=(r.roles[i]+1)%3
 const previous=r.roles.findIndex(a=>a===newRole)
 if(previous>=0)r.roles[previous]=r.roles[i]
 r.roles[i]=newRole
 r.customer=r.roles.indexOf(2);if(r.customer<0)r.customer=1
 r.helper=r.roles[0]===0
 talk(132,true)
}
