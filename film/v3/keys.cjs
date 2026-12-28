const T=require('./timeline.json')
module.exports=['blood','opencode','bloodshot','bloodfetch'].map((name,i)=>{
 const cd='cd '+(i?'../':'')+name, run='bloodfetch'
 let tick=T.repos[i]+1
 function keys(s){
   return Array.from(s,(_,j)=>{
     let f=tick
     tick+=([1,1,2,1,1,1,2,1,1,1][j%10])
     return f
   })
 }
 const a=keys(cd),enter=tick+1
 tick=enter+3
 const b=keys(run)
 return {cd,run,a,b,enter,show:tick+1,name}
})
