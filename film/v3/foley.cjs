const T=require('./timeline.json'),sr=48000,buf=new Float32Array(sr*10)
let seed=731
const noise=()=>2*(seed=seed*16807%2147483647)/2147483647-1
function event(frame,len,fn){
 let at=Math.round(sr*frame/60),lp=0,f=0
 for(let i=0;i<sr*len&&at+i<buf.length;i++){
  const n=noise();lp+=.048*(n-lp);f+=.37*(n-f)
  if(at+i>=0)buf[at+i]+=fn(i/sr,i/(sr*len),n,lp,f)*Math.min(1,i/20,(sr*len-i)/120)
 }
}
const tau=2*Math.PI,exp=Math.exp,sin=Math.sin
function air(frame,level,d=.32){
 event(frame-d*31,d,(s,x,n,l,f)=>level*Math.pow(sin(Math.PI*x),4)*(l+.134*f)*(.81+.19*sin(82*s*s)))
}
function hit(frame,level,base=51){
 event(frame,.7,(s,x,n,l,f)=>level*(.65*sin(tau*(base*s+2.42*(1-exp(-46*s))))*exp(-7*s)+.29*f*exp(-76*s)+.43*l*exp(-9*s)))
}
const seq=require('./keys.cjs')
// Short, damped key impacts. The press and return use different noise bands.
function key(frame,vol,enter=false){
 const amp=vol*(.82+.17*noise())
 let wood=0,body=0
 const rate=(enter?.085:.165)+noise()*.027
 event(frame,.035,(s,x,n,l,f)=>{
  wood+=rate*(n-wood)
  body+=.083*(wood-body)
  return amp*((.15*(f-wood)+.09*(n-f))*exp(-460*s)+.82*(wood-body)*exp(-208*s)+1.08*body*exp(-136*s))
 })
 event(frame+.65+.13*noise(),.014,(s,x,n,l,f)=>amp*.17*(f-l)*exp(-392*s))
}
hit(0,.8);air(T.one,.42,.29)
air(T.slash,.91,.2)
event(T.slash,.23,(s,x,n,l,f)=>.55*(n-f)*exp(-32*s)+.48*l*exp(-15*s))
hit(T.slash+1,.65,61)
air(T.impact,.97,.22);hit(T.impact,1.26,43)
for(let [n,time] of T.rows.entries()){
 air(time,n===2?.94:.29,.155)
 hit(time+1,n===2?1.07:.33,n===2?48:77)
}
for(let [i,q] of seq.entries()){
 air(T.repos[i],.24,.19)
 for(let [j,f] of [...q.a,...q.b].entries())key(f,.63+.15*noise())
 key(q.enter,1.14,true);key(q.show,1.28,true)
 air(q.show+1,.32,.16);hit(q.show+1,.36,62)
}
event(0,10,(s,x,n,l,f)=>.017*l)
for(let i=0;i<buf.length;i++)buf[i]=.94*Math.tanh(buf[i]*1.3)
process.stdout.write(Buffer.from(buf.buffer))
