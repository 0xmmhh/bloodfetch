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
function key(frame,vol,hz,release){
 event(frame,.069,(s,x,n,l,f)=>vol*(.29*(f-l)*exp(-176*s)+.19*sin(tau*(hz*s+.32*(1-exp(-390*s))))*exp(-95*s)+.3*l*exp(-46*s)+.083*sin(tau*hz*2.35*s)*exp(-155*s)))
 event(frame+release,.026,(s,x,n,l,f)=>vol*.165*(f-l)*exp(-150*s))
}
hit(0,.82);air(T.one,.42,.29)
air(T.slash,.91,.2)
event(T.slash,.23,(s,x,n,l,f)=>.55*(n-f)*exp(-32*s)+.48*l*exp(-15*s))
hit(T.slash+1,.65,61)
for(let i of [78,84])event(i,.09,(s,x,n,l,f)=>.12*sin(tau*(500*s+7600*s*s))*exp(-41*s))
air(105,.59,.65)
event(T.count,.49,(s,x,n,l,f)=>.1*sin(tau*(246*s-205*s*s))*sin(Math.PI*x))
air(T.impact,.95,.25);hit(T.impact,1.26,43)
air(T.table,.39);hit(T.table,.42,70)
air(T.type,.35,.2)
T.keys.forEach((frame,i)=>key(frame,[.95,.76,.88,.65,.81,.97,.68,.78,.91,.69][i],390+noise()*96,1.15+.61*noise()))
key(T.enter,1.38,266,2.52)
for(let i of T.repos){air(i+1,.39,.19);hit(i+1,.39,61)}
event(0,10,(s,x,n,l,f)=>.021*l)
for(let i=0;i<buf.length;i++)buf[i]=.94*Math.tanh(buf[i]*1.3)
process.stdout.write(Buffer.from(buf.buffer))
