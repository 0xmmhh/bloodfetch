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
const mode=process.argv[2],pix=mode==='Pixel',press=mode==='Press'
function sw(t){
 event(t-.17,.32,(s,x,n,l,f)=>Math.pow(Math.sin(Math.PI*x),5)*(.61*l+.13*f))
}
function hit(t){
 event(t,.66,(s,x,n,l,f)=>.55*Math.sin(2*Math.PI*((press?68:47)*s+2.2*(1-Math.exp(-45*s))))*Math.exp(-8*s)+.33*f*Math.exp(-62*s)+.29*l*Math.exp(-10*s))
}
function tap(t,level=1){
 event(t,.049,(s,x,n,l,f)=>level*(.34*f*Math.exp(-97*s)+.12*n*Math.exp(-320*s)+.68*l*Math.exp(-75*s)))
 event(t+.025,.02,(s,x,n,l,f)=>level*.11*f*Math.exp(-140*s))
}
function type(t,len,n){for(let i=1;i<=n;i++)tap(t+i*len/n,.92+.23*Math.sin(i));hit(t+len+.02)}
const beats=pix?[.01,.92,2.1,4.35,6.35,8.35]:press?[.01,.65,1.3,2.37,4.4,6.4,8.4]:[.01,.86,2.32,4.76,6.62,8.48]
for(let t of beats){if(t>.2)sw(t);hit(t)}
if(pix){
 for(let i=0;i<42;i++)event(.92+i*.013,.023,(s,x,n,l,f)=>.072*Math.sign(f)*Math.exp(-100*s))
 type(2.1,.64,18); type(4.35,.34,16); type(6.35,.34,20)
}else if(press){
 for(let i=0;i<3;i++){for(let j=0;j<12;j++)tap(.65*i+.016*j,.39);type(beats[i+3],.38,[16,18,20][i])}
}else{
 event(.47,.27,(s,x,n,l,f)=>.31*(n-f)*Math.pow(Math.sin(x*3.14159),2)*(.66+.26*Math.cos(s*370)))
 type(2.32,.76,16);type(4.76,.36,18);type(6.62,.36,20)
}
event(0,10,(s,x,n,l,f)=>.035*l)
for(let i=0;i<mix.length;i++)mix[i]=.87*Math.tanh(mix[i]*1.3)
process.stdout.write(Buffer.from(mix.buffer))
