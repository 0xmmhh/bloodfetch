const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs')
const T=require('./timeline.json'),mode='Crimson'
const seq=require('./keys.cjs')
for(const [file,alias] of [['instrumentserif','SerifFace'],['dm','DM']])if(!GlobalFonts.registerFromPath(file+'.ttf',alias))throw Error(file)
const W=1920,H=1080,screen=createCanvas(W,H),c=screen.getContext('2d'),cloud=createCanvas(360,204),cc=cloud.getContext('2d'),smoke=fs.readFileSync('smoke.raw'),im=cc.createImageData(360,204)
const red='#ff2b21',paper='#fff6eb',grey='#c9bcba',ink='#080608',pi=Math.PI
const sat=x=>Math.max(0,Math.min(x,1)),ease=x=>1-Math.pow(1-sat(x),4),smooth=x=>sat(x)**2*(3-2*sat(x))
const repos=['blood','opencode','bloodshot','bloodfetch'].map(name=>({...require('./'+name+'.json'),name,rows:fs.readFileSync(name+'.txt','utf8').trimEnd().split('\n').slice(1)}))
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function zoom(x,y,z,draw){c.save();c.translate(x,y);c.scale(z,z);draw();c.restore()}
function path(pts,col){
 c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()
}
function txt(s,x,y,size,col=paper,font='DM',align='center',space=0,limit=1800){
 c.font=size+'px '+font;c.textAlign=align;c.fillStyle=col;c.letterSpacing=space+'px';c.fillText(s,x,y,limit);c.letterSpacing='0px'
}
function label(s,x,y,size,col=paper,align='center',space=0){
 txt(s,x,y,size,col,'DM',align,space)
}
function hero(s,x,y,w,height,col,glow=false){
 c.save();c.font='200px '+('SerifFace');c.textAlign='center'
 let m=c.measureText(s),h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 c.translate(x,y);c.scale(w/m.width,height/h)
 if(glow){c.shadowColor='#ff082688';c.shadowBlur=22}
 c.fillStyle=col;c.fillText(s,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)
 c.restore()
}
let seed=339
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const dust=Array.from({length:390},()=>[rand()*1920,rand()*1080,rand()*3,rand()*4])
function field(f,amp){
 for(let i=0;i<73440;i++){
  let b=smoke[f*73440+i],v=amp*b

  im.data[i*4]=Math.min(255,7+v);im.data[i*4+1]=6+b*.015;im.data[i*4+2]=9+v*(.09);im.data[i*4+3]=255
 }
 cc.putImageData(im,0,0);c.imageSmoothingEnabled=true;c.drawImage(cloud,0,0,W,H)
 for(let [x,y,r,v] of dust){rect(x+Math.sin(v+f*.009)*22,(y+2160-f*(.16+v*.12))%1080,r,r,'#fc5b544f')}
}
const drops=Array.from({length:19},(_,i)=>({x:-528+58*i+rand()*24,start:rand()*8,width:3+rand()*7,length:i%3===0?90+rand()*60:9+rand()*43,delay:7+rand()*8}))
const flick=Array.from({length:78},()=>[rand()*1080-540,rand()*20,rand()*27-11,rand()*4+1])
function cut(g){
 const progress=sat(g/4),tip=-686+1372*progress
 c.save();c.rotate(-.119)
 c.beginPath();c.rect(-690,-740,tip+690,1750);c.clip()
 if(true){c.shadowColor='#fa00199e';c.shadowBlur=13}
 path([[-685,1],[-445,-18],[-175,-22],[205,-16],[510,-10],[690,0],[431,11],[98,23],[-230,18],[-482,12]],red)
 path([[-670,19],[-420,9],[175,-8],[676,-14],[423,-6],[-125,11]],red)
 c.shadowBlur=0
 if(g<7)path([[-690,0],[tip-49,-8],[tip,0],[tip-65,6]],'#ffceb5')
 for(let [x,v,dy,r] of flick){
  let dt=g-4*(x+600)/1200
  if(dt>0&&dt<18)rect(x+dt*v,dy*dt+.49*dt*dt,r*(1-dt/18)*2,r,red)
 }
 for(let d of drops){
  let a=g-d.start-3;if(a<0)continue
  let l=d.length*smooth(a/16),w=d.width,tail=Math.max(0,a-d.delay)
  c.fillStyle=red;c.beginPath();c.moveTo(d.x-2*w,4)
  c.bezierCurveTo(d.x-w,l*.15+12,d.x-w*.36,l*.69+12,d.x-w*.55,l+14)
  c.quadraticCurveTo(d.x,l+14+2*w,d.x+w*.55,l+14)
  c.bezierCurveTo(d.x+w*.35,l*.68+12,d.x+w,l*.16+10,d.x+2*w,3)
  c.fill()
  if(tail>0&&d.length>48){
   c.beginPath();c.ellipse(d.x-tail*.6,14+l+.8*tail*tail,w*.62,w*1.2+tail*.37,0,0,pi*2);c.fill()
  }
 }
 c.restore()
}
function intro(f){
 if(f<T.one){
  const k=1+.17*(1-ease(f/8))-.024*f/30
  zoom(960,528,k,()=>{
   hero('BLOODFETCH',0,-15,1530,224,red,true)
   label('GIT STATS.  WRITTEN IN BLOOD.',0,207,37,paper,'center',5)
  })
 }else if(f<T.impact){
  const g=f-T.slash,a=ease(g/14),shake=g<0?0:Math.sin(g*2.7)*21*(1-ease(g/13))
  label('ONEFETCH',960,247,55,paper,'center',7)
  zoom(960+shake,531-shake*.5,.98+.04*sat((f-30)/31),()=>{
   for(let h of [-1,1]){
    c.save();c.rotate(-.119);c.beginPath();c.rect(-920,h<0?-590:0,1840,590);c.clip();c.rotate(.119)
    hero('11.98 MB',-h*a*14,h*a*12,1130,254,paper)
    c.restore()
   }
   if(g>=0)cut(g)
  })
 }else if(f<T.table){
  let g=f-T.impact
  zoom(960,532+Math.sin(g*1.8)*33*(1-ease(g/14)),1+.55*(1-ease(g/8))-.071*Math.sin(g*.53)*Math.exp(-g/9),()=>{
   hero('343 kB',0,4,1130,310,red,true)
   label('BLOODFETCH',0,-232,53,red,'center',5)
  })
  if(g<4)rect(0,0,W,H,'rgba(255,31,20,'+(.34*(1-g/4))+')')
 }
}
function table(f){
 label('Linux x86_64 binaries',202,185,50,paper,'left')
 rect(202,225,1516,2,'#76545b')
 let names=['Onefetch','git-sizer','Bloodfetch'],values=['11.98 MB','4.06 MB','343 kB'],sizes=[11977944,4064056,343416]
 for(let i=0;i<3;i++){
  const g=f-T.rows[i]
  if(g<0)continue
  let y=371+i*188,col=i===2?red:paper
  const p=ease(g/9)
  c.save()
  if(i===2){
   const z=1+.39*(1-p)+.052*Math.sin(g*1.1)*Math.exp(-g/6)
   c.globalAlpha=sat((g+1)/3)
   c.translate(960,y-35-100*(1-p)+13*Math.sin(g*.85)*Math.exp(-g/8))
   c.scale(z,z);c.translate(-960,-y+35)
   if(g>2&&g<11)rect(177,y-134,1564,226,'rgba(235,17,17,'+(.2*(1-(g-3)/8))+')')
  }else{
   c.globalAlpha=ease((g+1)/8)
   c.translate(0,-54*(1-p))
  }
  label(names[i],208,y,61,col,'left')
  hero(values[i],i===2?1584:1550,y-34,i===2?270:335,72,col,i===2)
  rect(208,y+39,1510,23,'#392529')
  rect(208,y+39,1510*ease((g+1)/12)*sizes[i]/sizes[0],23,col)
  c.restore()
 }
 label('Executable only  ·  Bloodfetch requires Git',960,973,35,grey)
}
function terminal(f){
 const idx=T.repos.filter(x=>f>=x).length-1
 const r=repos[idx],q=seq[idx],age=f-q.show,p=ease((age+1)/8)
 const tone=r.name==='opencode'?'#ff875f':red
 function command(text,keys,finish,y){
  let word=text.slice(0,keys.filter(x=>x<=f).length)
  txt('❯',0,y,51,red,'DejaVu Sans Mono','left')
  txt(word,59,y,48,paper,'DM','left')
  if(f<finish)rect(63+c.measureText(word).width,y-40,21,48,red)
 }
 zoom(127+356*(1-p),154+351*(1-p),1+.84*(1-p),()=>{
  command(q.cd,q.a,q.enter,0)
  if(f>=q.enter)command(q.run,q.b,q.show,75)
 })
 if(age<0)return
 let X=754
 c.save()
 for(let i=0;i<21;i++){
  const fraction=ease((age+.5-i*.09)/6)
  const s=r.rows[i],v=115+43*i+(1-fraction)*12
  const row=s.slice(23),glyph=s.slice(0,20)
  c.globalAlpha=fraction
  if(i>=4&&i<17)txt(glyph,96,358+(i-4)*50+(1-p)*48,45,i>13&&tone===red?'#c21528':tone,'DejaVu Sans Mono','left')
  if(i===18){
   let w=1024,first=Math.floor(100*r.languages[0].lines/r.lines),second=Math.floor(100*r.languages[1].lines/r.lines)
   rect(X,v-24,w,23,'#79747e');rect(X,v-24,w*(first+second)/100,23,'#c7a6fd');rect(X,v-24,w*first/100,23,tone)
  }else if(i===1)rect(X,v-19,1024,2,'#766465')
  else if(i>=2&&i<=17){
   let value=row.slice(13)
   if(i===2&&r.name==='bloodfetch')value=fs.readFileSync('bloodfetch.github','utf8').slice(0,9)+value.slice(9)
   label(row.slice(0,13),X,v,36,tone,'left')
   txt(value,X+315,v,36,paper,'DM','left',0,730)
  }else if(i===20)txt(row,X,v,36,paper,'DejaVu Sans Mono','left')
  else label(row,X,v,i===0?50:35,i===19?tone:paper,'left')
 }
 c.restore()
}
function frame(f){
 c.save()
 field(f,f<T.one?.48:f<T.table?.29:f<T.repos[0]?.16:.18)
 if(f<T.table)intro(f)
 else if(f<T.repos[0])table(f)
 else terminal(f)
 c.restore()
}
if(process.argv[2]){for(let f of process.argv.slice(2).map(Number)){frame(f);fs.writeFileSync('/tmp/shot3-'+String(f).padStart(3,'0')+'.png',screen.toBuffer('image/png'))}}
else (async()=>{for(let f=0;f<T.end;f++){frame(f);if(!process.stdout.write(screen.data()))await new Promise(ok=>process.stdout.once('drain',ok))}})()
