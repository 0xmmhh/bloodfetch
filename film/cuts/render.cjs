const {createCanvas,GlobalFonts,ImageData}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('InstrumentSerif-Regular.ttf','Inst')
GlobalFonts.registerFromPath('DMMono-Regular.ttf','DM')
const W=process.argv[2]==='Press'?1080:1920,H=process.argv[2]==='Press'?1920:1080,screen=createCanvas(W,H),c=screen.getContext('2d'),cloud=createCanvas(360,204),cc=cloud.getContext('2d'),smoke=fs.readFileSync('smoke.raw'),im=cc.createImageData(360,204)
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
for(const [id,name] of Object.entries({anton:'Anton',jersey10:'Arcade',silkscreen:'Pix'}))GlobalFonts.registerFromPath('/tmp/'+id+'.ttf',name)
const ff=process.argv[2]||'Crimson',repos=['blood','opencode','bloodshot'].map(name=>({...require('./'+name+'.json'),name,rows:fs.readFileSync(name+'.txt','utf8').trimEnd().split('\n').slice(1)}))
const count=n=>n.toLocaleString('en-US'),black='#09090b',white='#fff9ed',scarlet='#ff1641'
function line(x,y,x1,y1,w,color){c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=color;c.stroke()}
function zoom(x,y,z,draw){c.save();c.translate(x,y);c.scale(z,z);draw();c.restore()}
function put(s,x,y,size,col,font,align='left'){txt(s,x,y,size,col,font,align)}
function cmd(s,time,len,x,y,size,col,bg){
 const v=s.slice(0,Math.floor(s.length*sat(time/len)))
 put('❯',x,y,size,col,'DejaVu Sans Mono')
 put(v,x+size*.94,y,size,bg,'DM')
 if(time<len+.12)rect(x+size*.94+c.measureText(v).width+5,y-size*.77,size*.49,size*.87,col)
}
function wipe(t,color){
 const a=ease(t/.18),b=ease((t-.085)/.21)
 if(a>b)rect(W*b,0,W*(a-b),H,color)
}
function terminal(t,r,index){
 const start=index===0,local=start?t:t+.43,stage=ease((local-.63)/.32)
 const tone=r.name==='opencode'?'#ff875f':red
 const suffix=(start?'bloodfetch ':'bloodfetch ')+r.name
 const len=start?.76:.36
 const n=start?t:t+.01
 const pan=start?stage:1
 c.save()
 c.translate(960,540);c.scale(1.02+.018*t,1.02+.018*t);c.translate(-960,-540)
 const x=207,y=197
 zoom(x+(1-pan)*222,y+(1-pan)*379,1+(1-pan)*1.13,()=>cmd(suffix,n,len,0,0,54,red,paper))
 for(let i=0;i<13;i++){
  const p=ease((n-len-.011*i)/.17),s=r.rows[i],v=y+86+50*i+(1-p)*25
  const row=s.slice(23),glyph=s.slice(0,20)
  c.globalAlpha=p
  put(glyph,x-24,v,45,i>9&&tone===red?'#c21528':tone,'DejaVu Sans Mono')
  const X=x+606
  if(i==9){let w=870,pct=r.languages[0].lines/r.lines,second=r.languages[1].lines/r.lines;rect(X,v-24,w,23,'#706c78');rect(X,v-24,w*(pct+second),23,'#c7a6fd');rect(X,v-24,w*pct,23,tone)}
  else if(i==1)rect(X,v-21,870,2,'#766465')
  else if(i>=2&&i<=8){
   put(row.slice(0,13),X,v,41,tone,'DM')
   put(row.slice(13),X+380,v,41,paper,'DM')
  }else put(row,X,v,i===0?49:36,i===10?tone:paper,'DejaVu Sans Mono')
 }
 c.restore()
}
function Crimson(f,t){
 field(f,t<2.32?.34:t<8.48?.23:.47)
 if(t<2.32){
  let k=ease((t-.83)/.52),strike=ease((t-.48)/.25)
  zoom(960-490*k,540,.97-.3*k,()=>{
   txt('ONEFETCH',0,-209,46,paper,'DM','center',6)
   txt('11.98 MB',0,120,308,paper,'Inst')
   if(strike>0)line(-490,48,-490+980*strike,48-93*strike,23,red)
  })
  if(k>0)zoom(1430+680*(1-k),540,.88+.12*k,()=>{
   txt('BLOODFETCH',0,-210,45,red,'DM','center',5)
   glow('343 kB',0,121,353,red)
  })
  txt('Linux x86_64 binaries  ·  Bloodfetch requires Git',960,961,32,grey)
 }else if(t<8.48){
  const i=t<4.76?0:t<6.62?1:2
  terminal(t-[2.32,4.76,6.62][i],repos[i],i)
 }else{
  let u=t-8.48
  zoom(960,540,1.16-.16*ease(u/.45)-u*.018,()=>{
   glow('BLOODFETCH',0,75,305,red)
   txt('GIT STATS.  WRITTEN IN BLOOD.',0,216,36,paper,'DM','center',4)
  })
 }
 for(let s of [2.32,8.48])wipe(t-s+.14,red)
}
const tile=createCanvas(300,300),a=tile.getContext('2d')
function stack(x,y,size,t,amount,accent){
 a.clearRect(0,0,300,300)
 const angle=.43+t*.78
 const proj=(x,y,h)=>[150+x*Math.cos(angle)-y*Math.sin(angle),159+(x*Math.sin(angle)+y*Math.cos(angle))*.52-h]
 function shape(points,color,edge){
  a.beginPath();for(let point of points)a.lineTo(...point);a.closePath();a.fillStyle=color;a.fill()
  if(edge){a.lineWidth=.8;a.strokeStyle=edge;a.stroke()}
 }
 for(let layer=0;layer<5;layer++){
  let h=(layer-2)*(16+18*amount)+11+Math.sin(4*t+layer)*2
  let corners=[[-77,-77],[77,-77],[77,77],[-77,77]]
  let top=corners.map(v=>proj(...v,h)),low=corners.map(v=>proj(...v,h-11))
  for(let i=0;i<4;i++){let j=(i+1)%4;if(top[i][0]>top[j][0])shape([top[i],top[j],low[j],low[i]],i%2?'#51091d':'#921734','#fc1c44')}
  shape(top,layer===4?accent:'#29141b',layer===4?'#ff8b89':'#e7355f')
  if(layer===4){
   a.save();a.translate(150,159-h);a.scale(1,.52);a.rotate(angle)
   a.strokeStyle=black;a.lineWidth=10;a.lineCap='round';a.beginPath();a.moveTo(-25,-40);a.lineTo(-25,40);a.moveTo(-25,14);a.bezierCurveTo(-25,-10,28,12,28,-15);a.lineTo(28,-34);a.stroke()
   for(let [X,Y] of [[-25,-40],[-25,40],[28,-34]]){
    a.beginPath();a.arc(X,Y,16,0,pi*2);a.fillStyle=black;a.fill()
    a.beginPath();a.arc(X,Y,6,0,pi*2);a.fillStyle=accent;a.fill()
   }
   a.restore()
  }
 }
 const bits=a.getImageData(0,0,300,300),data=bits.data
 const d=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
 for(let j=0;j<300;j++)for(let i=0;i<300;i++){
  const k=4*(i+j*300);if(!data[k+3])continue
  let lum=data[k]/255,hi=d[(j%4)*4+i%4]/16
  let on=lum>.2+hi*.86+.09*Math.sin(i*.26+j*.4+t*8)
  data[k]=on?255:10;data[k+1]=on?20:8;data[k+2]=on?65:12
  if(on&&lum>.92&&hi<.18&&Math.sin(i*.034-t*2)>0.88){data[k+1]=162;data[k+2]=172}
 }
 a.putImageData(bits,0,0)
 c.imageSmoothingEnabled=false;c.drawImage(tile,x-size*.5,y-size*.5,size,size)
}
function tag(s,x,y,size,fill,col,font='Arcade'){
 c.font=size+'px '+font;c.letterSpacing='0px'
 let w=c.measureText(s).width;rect(x-15,y-size*.73,w+30,size*.86,fill);put(s,x,y,size,col,font)
}
function Pixel(f,t){
 rect(0,0,W,H,black)
 for(let [x,y,r,v] of dust){rect(Math.floor(x/4)*4,Math.floor(((y+t*v*19)%1080)/4)*4,4,4,'#ff315137')}
 if(t<2.1){
  const u=ease((t-.92)/.4)
  stack(1434,526,1030,t,.15+.79*(1-u),scarlet)
  put('LINUX x86_64',116,184,47,white,'Pix')
  put('BINARY SIZE',112,346,146,white,'Anton')
  put('git-sizer',120,489,76,white,'Arcade')
  put('4.06 MB',864,489,80,white,'Arcade','right')
  rect(118,517,756*ease(t/.36),37,white)
  if(u>0){
   put('Bloodfetch',120,663,76,scarlet,'Arcade')
   tag('343 kB',828-178*u,663,78,scarlet,black)
   rect(118,696,64*u,37,scarlet)
  }
  put('Both require Git.',120,910,45,white,'DM')
 }else if(t<8.35){
  let i=t<4.35?0:t<6.35?1:2,r=repos[[1,0,2][i]],u=t-[2.1,4.35,6.35][i],len=i?.34:.64
  let p=ease((u-len)/.31)
  stack(1460,456,856,t,.46+.53*Math.cos(u*2.9),scarlet)
  cmd('bloodfetch '+r.name,u,len,111,173,68,scarlet,white)
  if(p>0){
   c.save();c.globalAlpha=p;c.translate(-86*(1-p),0)
   put('anomalyco',121,319,56,white,'DM')
   let title=r.name.toUpperCase(),sz=r.name==='bloodshot'?186:206
   put(title,111,535,sz,scarlet,'Anton')
   let items=[['COMMITS',count(r.commits)],['FILES',count(r.files)],['LINES',count(r.lines)]]
   for(let j=0;j<3;j++){
    let yy=690+j*108
    if(j==2)rect(111,yy-75,889,93,scarlet)
    put(items[j][0],133,yy,74,j==2?black:white,'Arcade')
    put(items[j][1],976,yy,83,j==2?black:white,'Arcade','right')
   }
   put('30-DAY ACTIVITY',1460,987,39,white,'Arcade','center');let peak=Math.max(...r.activity)
   r.activity.forEach((v,j)=>{let h=Math.max(6,82*v/peak*p);rect(1133+j*22,925-h,17,h,scarlet)})
   c.restore()
  }
 }else{
  let u=t-8.35
  for(let j=0;j<152;j++){
   let x=200+j*10,ht=(Math.sin(j*367.327)+1)*115
   rect(x,660,6,ht*ease(u/.68),'#bb002c')
  }
  zoom(960,542,1.15-.15*ease(u/.24),()=>{
   txt('BLOODFETCH',0,114,311,scarlet,'Anton')
   txt('GIT STATS IN 343 kB',0,-211,67,white,'Arcade','center',5)
  })
 }
 for(let i=0;i<1080;i+=6)rect(0,i,1920,1.4,'#0000004a')
 for(let s of [.92,2.1,4.35,6.35,8.35]){
  if(t<s-.065||t>s+.12)continue
  for(let i=0;i<72;i++){
   let k=Math.abs(t-s)*9,noise=Math.sin(i*37.829+s)*.5+.5
   if(noise>k+.15)rect(0,i*15,1920,15,noise>.68?scarlet:black)
  }
 }
}
function barcode(x,y,w,h,seed,color){
 let z=seed,l=0
 while(l<w-8){z=z*16807%2147483647;let size=3*(1+z%4);rect(x+l,y,size,h,color);l+=size+3*(1+z%3)}
}
function label(s,y,size,color,fill){
 c.font=size+'px Anton';c.letterSpacing='0px'
 let wd=c.measureText(s).width
 rect(540-wd/2-28,y-size-8,wd+56,size+49,fill)
 txt(s,540,y,size,color,'Anton')
}
function Press(f,t){
 let sheet='#f5f0df',carbon='#151311',blood='#de2814'
 if(t<2.37){
  rect(0,0,W,H,sheet)
  txt('GIT TOOLS',540,320,200,carbon,'Anton')
  txt('LINUX x86_64   •   EXECUTABLE SIZE',540,414,39,carbon,'DM')
  let series=[['Onefetch','11.98 MB',1],['git-sizer','4.06 MB',4064056/11977944],['Bloodfetch','343 kB',343416/11977944]]
  for(let i=0;i<3;i++){
   let p=ease((t-i*.65)/.28),y=578+i*354,col=i===2?blood:carbon
   c.save();c.globalAlpha=p;c.translate(0,90*(1-p))
   put(series[i][0],70,y,61,col,'DM')
   put(series[i][1],1005,y+115,112,col,'Anton','right')
   rect(71,y+148,938,56,'#dbd5c7')
   rect(71,y+148,938*p*series[i][2],56,col)
   c.restore()
  }
  txt('Bloodfetch requires Git.',540,1694,42,carbon,'DM')
  barcode(73,1759,940,65,521,carbon)
 }else if(t<8.4){
  const i=t<4.4?0:t<6.4?1:2,u=t-[2.37,4.4,6.4][i],r=repos[i]
  let bg=[blood,carbon,sheet][i],fg=[sheet,sheet,carbon][i],accent=[carbon,'#ff4530',blood][i]
  rect(0,0,W,H,bg)
  cmd('bloodfetch '+r.name,u,.38,71,200,70,fg,fg)
  line(70,278,1010,278,5,fg)
  let p=ease((u-.35)/.28)
  c.save();c.globalAlpha=p;c.translate(0,130*(1-p))
  put('anomalyco',68,445,62,fg,'DM')
  let sz=[321,234,202][i]
  put(r.name.toUpperCase(),61,810,sz,fg,'Anton')
  let items=[['COMMITS',count(r.commits)],['FILES',count(r.files)],['LINES',count(r.lines)]]
  for(let j=0;j<3;j++){
   let y=1034+j*188
   if(j===2)rect(66,y-119,949,164,accent)
   let tone=j===2?bg:fg
   put(items[j][0],90,y,53,tone,'DM')
   put(items[j][1],984,y,100,tone,'Anton','right')
   if(!j)rect(69,y+61,938,3,fg)
  }
  let peak=Math.max(...r.activity)
  for(let j=0;j<30;j++){
    let h=Math.max(9,148*r.activity[j]/peak)*ease((u-.41-j*.008)/.38)
    rect(76+j*31,1698-h,24,h,fg)
  }
  txt('30 DAYS OF COMMITS',540,1790,43,fg,'DM','center',4)
  c.restore()
 }else{
  let u=t-8.4
  rect(0,0,W,H,sheet)
  zoom(540,916,1.12-.12*ease(u/.29),()=>{
   txt('BLOOD',0,-32,352,blood,'Anton')
   txt('FETCH',0,355,369,carbon,'Anton')
  })
  txt('GIT STATS IN 343 kB',540,1515,60,carbon,'DM')
  barcode(106,1614,874,112,343,carbon)
  txt('WRITTEN IN BLOOD',540,340,55,blood,'DM','center',6)
 }
 for(let s of [2.37,4.4,6.4,8.4]){
  let u=(t-s+.08)/.19
  if(u>0&&u<1)rect(0,H*(u*1.65-.65),W,H*.65,t<s?carbon:blood)
 }
}
function frame(f){
 c.save();({Crimson,Pixel,Press})[ff](f,f/60);c.restore()
}
if(process.argv[3]){for(let f of process.argv.slice(3).map(Number)){frame(f);fs.writeFileSync('/tmp/'+ff+f+'.png',screen.toBuffer('image/png'))}}
else (async()=>{for(let f=0;f<600;f++){frame(f);if(!process.stdout.write(screen.data()))await new Promise(ok=>process.stdout.once('drain',ok))}})()
