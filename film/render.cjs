const {createCanvas,GlobalFonts,ImageData}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('InstrumentSerif-Regular.ttf','Inst')
GlobalFonts.registerFromPath('DMMono-Regular.ttf','DM')
const W=1920,H=1080,screen=createCanvas(W,H),c=screen.getContext('2d'),cloud=createCanvas(360,204),cc=cloud.getContext('2d'),smoke=fs.readFileSync('smoke.raw'),im=cc.createImageData(360,204),out=fs.readFileSync('output.txt','utf8').trimEnd().split('\n').slice(1)
const red='#ff302a',paper='#f7f1e8',grey='#b4a9a7',ink='#080608',pi=Math.PI
const sat=x=>Math.max(0,Math.min(x,1)),ease=x=>1-Math.pow(1-sat(x),4),smooth=x=>sat(x)**2*(3-2*sat(x))
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function txt(s,x,y,size,col=paper,font='DM',align='center',space=0){
 c.font=size+'px '+font;c.textAlign=align;c.fillStyle=col;c.letterSpacing=space+'px';c.fillText(s,x,y);c.letterSpacing='0px'
}
function glow(s,x,y,size,col){
 c.save();c.shadowColor='#f6121a88';c.shadowBlur=16;txt(s,x,y,size,col,'Inst');c.restore()
}
let seed=92
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const dust=Array.from({length:420},()=>[rand()*1920,rand()*1080,rand()*3,rand()*4])
function field(f,amp){
 for(let i=0;i<73440;i++){let b=smoke[f*73440+i];im.data[4*i]=Math.min(255,7+amp*b);im.data[i*4+1]=6+b*.022;im.data[i*4+2]=9+b*.06;im.data[i*4+3]=255}
 cc.putImageData(im,0,0);c.drawImage(cloud,0,0,W,H)
 for(let [x,y,r,v] of dust){rect(x+Math.sin(v+f*.009)*22,(y+2160-f*(.16+v*.12))%1080,r,r,'#fa62544a')}
}
function top(l,r,col=grey){
 txt(l,92,87,26,col,'DM','left',2);txt(r,1828,87,26,col,'DM','right',2)
}
function wipe(t,col){
 const a=ease(t/.18),b=ease((t-.085)/.21)
 if(a>b)rect(W*b,0,W*(a-b),H,col)
}
function chart(t,speed){
 let names=['Onefetch 3.6','Bloodfetch / release','Bloodfetch / optimized'],vals=speed?[.547,2.201,1.394]:[11977944,521032,343416],units=speed?['0.55 s','2.20 s','1.39 s']:['11.98 MB','521 kB','343 kB']
 top('BLOODFETCH   /   '+(speed?'03':'02'),speed?'ANOMALYCO/BLOOD  @  F3C1CCA':'LINUX   /   X86_64')
 c.save();c.translate(0,30*(1-ease(t*4)))
 txt(speed?'Time to JSON':'Binary size',170,310,162,paper,'Inst','left')
 for(let i=0;i<3;i++){
  let y=445+171*i,p=ease((t-.06*i)/.54),col=i==2?red:paper
  txt(names[i],179,y,44,col,'DM','left')
  txt(units[i],1740,y+3,75,col,'Inst','right')
  rect(180,y+32,1560,26,'#33252a')
  let width=1560*p*vals[i]/Math.max(...vals)
  rect(180,y+32,width,26,i==2?red:i==1?'#ab9291':paper)
  if(width>0)rect(179+width,y+23,3,44,col)
 }
 txt(speed?'7-run median   /   warm cache   /   different reports':'Executable only   /   Bloodfetch requires Git',178,992,32,grey,'DM','left')
 c.restore()
}
function terminal(t){
 top('BLOODFETCH   /   01','ANOMALYCO/BLOOD  @  F3C1CCA')
 c.save();let z=.94+.06*ease(t/.32)+.018*t;c.translate(960,540);c.scale(z,z);c.translate(-960,-540)
 const x=246,y=255
 txt('❯',x,y,46,red,'DejaVu Sans Mono','left')
 txt('bloodfetch'.slice(0,Math.floor(t*40)),x+54,y,49,paper,'DM','left')
 if(t<.42)rect(x+56+Math.min(10,Math.floor(t*40))*29,y-40,20,45,red)
 for(let i=0;i<13;i++){
  let p=ease((t-.25-.018*i)/.23),s=out[i],v=y+76+47*i
  c.globalAlpha=p
  let row=s.slice(23),pixel=s.slice(0,20)
  txt(pixel,x-24,v+16*(1-p),42,i>9?'#bd181f':red,'DejaVu Sans Mono','left')
  if(i==9){let w=838;rect(x+550,v-24,w,23,'#59515b');rect(x+550,v-24,w*.96,23,'#c7a6fd');rect(x+550,v-24,w*.94,23,red)}
  else if(i==1)rect(x+550,v-18,838,2,'#766465')
  else if(i>=2&&i<=8){
   txt(row.slice(0,13),x+550,v,35,red,'DM','left')
   txt(row.slice(13),x+901,v,35,paper,'DM','left')
  }else txt(row,x+550,v,35,i==10?red:paper,'DejaVu Sans Mono','left')
 }
 c.restore()
}
function frame(f){
 let t=f/60
 field(f,t<1.6||t>=8.65?.51:t<3.85?.23:.16)
 if(t<1.6){
  top('GIT REPOSITORY STATS','LINUX   /   X86_64')
  let k=ease(t/.36)
  c.save();c.translate(960,540);let z=.90+.10*k+.025*t;c.scale(z,z)
  glow(Math.round(343*(.88+.12*k))+' kB',0,118,406,red)
  txt('BLOODFETCH   /   OPTIMIZED BINARY',0,271,34,paper,'DM','center',4)
  c.restore()
 }else if(t<3.85)terminal(t-1.6)
 else if(t<6.15)chart(t-3.85,false)
 else if(t<8.65)chart(t-6.15,true)
 else {
  let k=ease((t-8.65)/.42)
  c.save();c.translate(960,540);let z=1.19-.19*k-.018*(t-8.65);c.scale(z,z)
  glow('BLOODFETCH',0,85,306,red)
  txt('GIT STATS.  WRITTEN IN BLOOD.',0,228,35,paper,'DM','center',4)
  c.restore()
 }
 for(let s of [1.6,3.85,8.65])wipe(t-s+.136,'#e91c20')
 if(t>=6.15&&t<6.25)rect(0,0,W,H,'rgba(255,36,26,'+(.34*(1-ease((t-6.15)*10)))+')')
 if(f>592)rect(0,0,W,H,'rgba(5,3,4,'+smooth((f-592)/8)+')')
}
if(process.argv[2]){for(let f of [55,178,320,460,570]){frame(f);fs.writeFileSync('/tmp/k'+f+'.png',screen.toBuffer('image/png'))}}
else (async()=>{for(let f=0;f<600;f++){frame(f);if(!process.stdout.write(screen.data()))await new Promise(ok=>process.stdout.once('drain',ok))}})()
