// Procedural sound design: air, impacts, switch clicks, and chart ticks.
const sr=48000, mix=new Float32Array(sr*10)
let seed=897
const noise=()=>2*(seed=seed*16807%2147483647)/2147483647-1
function event(t,len,fn){
 let at=Math.round(sr*t),lp=0,f=0
 for(let i=0;i<sr*len&&at+i<mix.length;i++){
  const n=noise();lp+=.04*(n-lp);f+=.37*(n-f)
  mix[at+i]+=fn(i/sr,i/(sr*len),n,lp,f)*Math.min(1,i/22,(sr*len-i)/100)
 }
}
for(let t of [.01,1.61,3.85,6.15,8.65]){
 if(t>1) event(t-.26,.52,(s,x,n,l,f)=>Math.pow(Math.sin(Math.PI*x),6)*(.92*l+.09*f)*(.75+.25*Math.sin(74*s*s)))
 event(t,.86,(s,x,n,l,f)=>.55*Math.sin(2*Math.PI*(43*s+2.2*(1-Math.exp(-45*s))))*Math.exp(-6*s)+.26*f*Math.exp(-65*s)+.32*l*Math.exp(-8*s))
}
for(let i=0;i<10;i++)event(1.63+i*.025,.026,(s,x,n,l,f)=>.17*(n-l)*Math.exp(-230*s))
for(let t of [3.89,6.21])for(let i=0;i<12;i++)event(t+i*i*.0035,.026,(s,x,n,l,f)=>.135*f*Math.exp(-202*s))
event(0,10,(s,x,n,l,f)=>.043*l)
for(let i=0;i<mix.length;i++)mix[i]=.87*Math.tanh(mix[i]*1.3)
process.stdout.write(Buffer.from(mix.buffer))
