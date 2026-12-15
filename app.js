const $=id=>document.getElementById(id), canvas=()=>document.createElement('canvas')
let pic,selected=0,angle=0,target=0,ring=false,scale=4,stamp=false,code
const values={}, controls={}
function sliders(parent,rows){
 for(const [key,name,min,max,start] of rows){
  let l=document.createElement('label')
  l.className='slider'
  l.innerHTML=name+'<span></span><input type="range" min="'+min+'" max="'+max+'" value="'+start+'">'
  $(parent).append(l)
  let input=controls[key]=l.lastChild
  input.oninput=()=>{
   values[key]=+input.value
   l.firstElementChild.textContent=input.value+'%'
   let p=(input.value-min)/(max-min)*100
   l.style.background='linear-gradient(90deg,#ccc6d7 '+p+'%,#dfdce6 '+p+'%)'
   render()
  }
  input.oninput()
 }
}
sliders('tune',[['zoom','Zoom',50,300,100],['x','Position X',-100,100,0],['y','Position Y',-100,100,0],['b','Brightness',0,200,100],['c','Contrast',0,200,100],['s','Saturation',0,200,100],['a','Opacity',0,100,100]])
sliders('focusArea',[['h','Horizontal',-100,100,0],['v','Vertical',-100,100,8],['w','Width',5,100,58],['height','Height',5,100,80],['soft','Soft edge',1,100,35],['front','On the subject',10,100,40],['back','On the background',10,100,100],['safe','Scan protection',0,100,50]])
function encode(str){
 let q=new QRCode(0,2)
 q.addData(String.fromCharCode(...new TextEncoder().encode(str)))
 q.make()
 return q.modules
}
function draw(el,img,size,guide=false,gallery=false){
 const v=values,n=code.length,pad=gallery||stamp?4:5
 el.width=el.height=size
 const ctx=el.getContext('2d'),unit=size/(n+2*pad)
 ctx.fillStyle='white';ctx.fillRect(0,0,size,size)
 ctx.scale(unit,unit);ctx.translate(pad,pad)
 if(img){
  ctx.save();ctx.beginPath();ctx.rect(0,0,n,n);ctx.clip()
  const k=n/Math.min(img.width,img.height)*v.zoom/100
  ctx.filter='brightness('+v.b+'%) contrast('+v.c+'%) saturate('+v.s+'%)'
  ctx.globalAlpha=v.a/100
  ctx.drawImage(img,(n-img.width*k+n*v.x/100)/2,(n-img.height*k+n*v.y/100)/2,img.width*k,img.height*k)
  ctx.restore()
 }
 const cx=n*(100+v.h)/200,cy=n*(100+v.v)/200,rx=n*v.w/200,ry=n*v.height/200,shape=$('shape').value
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const dx=Math.abs(x+.5-cx)/rx,dy=Math.abs(y+.5-cy)/ry
  const d=shape==='Off'?2:shape==='Ellipse'?Math.hypot(dx,dy):Math.max(dx,dy)
  const mix=Math.max(0,Math.min(1,(1-d)*100/v.soft))
  const solid=(x<8&&y<8)||(x>=n-8&&y<8)||(x<8&&y>=n-8)||(Math.abs(x-n+7)<=2&&Math.abs(y-n+7)<=2)||x===6||y===6
  const coverage=(v.back+(v.front-v.back)*mix)/100
  const base=img ? .24+.32*coverage : .22+.24*coverage
  const side=solid ? 1 : gallery ? .35 : base+(1-base)*Math.max(0,(v.safe-40)/60)
  ctx.fillStyle=code[y][x]?'black':'white'
  const a=Math.round((pad+x+(1-side)/2)*unit),b=Math.round((pad+y+(1-side)/2)*unit)
  ctx.save();ctx.resetTransform()
  ctx.fillRect(a,b,Math.round((pad+x+(1+side)/2)*unit)-a,Math.round((pad+y+(1+side)/2)*unit)-b)
  ctx.restore()
 }
 if(guide&&$('outline').checked&&shape!=='Off'){
  ctx.beginPath()
  if(shape==='Ellipse')ctx.ellipse(cx,cy,rx,ry,0,0,7)
  else ctx.rect(cx-rx,cy-ry,2*rx,2*ry)
  ctx.lineWidth=.12;ctx.strokeStyle='white';ctx.stroke();ctx.setLineDash([.4,.4]);ctx.strokeStyle='black';ctx.stroke()
 }
}
function render(){
 if(!code)return
 draw($('preview'),pic,900,true)
 const s=(stamp?721:522)*scale
 $('pixels').textContent=s+' × '+s+' px'
}
$('url').oninput=()=>{
 let input=$('url').value.trim()
 try{
  if(!input||input.length>1200)throw Error()
  code=encode(input)
  $('count').textContent=code.length+' × '+code.length
  $('save').disabled=false;render()
 }catch{
  code=null;$('preview').width=900;$('save').disabled=true
  $('count').textContent=input?'Shorten your link':'Enter a link'
 }
}
$('url').oninput()
const sample=code
function buttons(id,items,chosen,change){
 items.forEach(item=>{
  let b=document.createElement('button');b.textContent=item
  if(item===chosen)b.className='active'
  b.onclick=()=>{for(let other of $(id).children)other.className=''
   b.className='active';change(item);render()}
  $(id).append(b)
 })
}
buttons('formats',['Card','Stamp'],'Card',x=>stamp=x==='Stamp')
buttons('sizes',['1×','2×','4×','6×','8×'],'4×',x=>scale=parseInt(x))
$('shape').onchange=$('outline').onchange=render
$('reset').onclick=()=>{for(let i of Object.values(controls)){i.value=i.defaultValue;i.oninput()}}
function setPic(img,name){pic=img;$('drop').textContent=name||'↑ Drag an image here or click to browse';render()}
async function upload(f){
 if(!f)return
 try{setPic(await createImageBitmap(f),f.name)}catch{alert('Try a PNG or JPEG image.')}
}
$('file').onchange=e=>upload(e.target.files[0])
$('drop').ondragover=e=>e.preventDefault()
$('drop').ondrop=e=>{e.preventDefault();upload(e.dataTransfer.files[0])}
$('clearPic').onclick=()=>{$('file').value='';setPic()}
$('preview').onpointerdown=e=>e.target.setPointerCapture(e.pointerId)
$('preview').onpointermove=e=>{
 if(!e.target.hasPointerCapture(e.pointerId)||!code)return
 let r=e.target.getBoundingClientRect(),k=200*(1+(stamp?8:10)/code.length)
 for(let [key,val] of [['h',(e.clientX-r.left)/r.width],['v',(e.clientY-r.top)/r.height]]){
  controls[key].value=(val-.5)*k;controls[key].oninput()
 }
}
$('save').onclick=()=>{
 const c=canvas();draw(c,pic,(stamp?721:522)*scale)
 c.toBlob(blob=>{let a=document.createElement('a');a.download='visual-qr.png';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)})
}
const names=['Moonlit ridges','Solar bloom','Tidal rhythm','Mountain lake','Garden at dusk','Chromatic orbit']
function art(i){
 let c=canvas(),g=c.getContext('2d')
 c.width=c.height=600
 function color(offset,l){
  const mono=(Math.floor(i/3)%3===1)
  return 'hsl('+(224+i%7)+' '+(mono?4:88)+'% '+Math.min(97,l+5)+'%)'
 }
 function circle(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 let sky=g.createLinearGradient(0,0,0,600)
 sky.addColorStop(0,color(0,25));sky.addColorStop(.72,color(50,80));sky.addColorStop(1,color(180,50))
 g.fillStyle=sky;g.fillRect(0,0,600,600)
 for(let j=1;j<160;j++)circle(j*143%599,j*j*53%598,j%4,'#fff9')
 if(i%3===0){
  circle(230+i*3,199,104,i%2?'#1942f0':'#fff1bd')
  for(let j=0;j<7;j++){
   g.beginPath();g.moveTo(0,600)
   for(let x=0;x<=600;x++)g.lineTo(x,308+j*46+76*Math.sin(i+j+x/91)+9*Math.sin(x/23+j)+4*Math.sin(x/5))
   g.lineTo(600,600);g.fillStyle=color(j*6,67-j*9);g.fill()
  }
 }else if(i%3===1){
  g.translate(300,300)
  for(let j=0;j<36;j++){
   g.rotate(.52);g.fillStyle=j%4===0?'#fffdf5':color(160+j*2,29+j%4*14);g.beginPath()
   g.ellipse(0,160-j*3,53-j,160-j*3,i*.08,0,7);g.fill()
  }
  circle(0,0,70,color(80,25));circle(0,0,47,'#ffd354')
 }else{
  for(let j=32;j>0;j--)circle(300+100*Math.sin(i+j/5),300+90*Math.cos(j/5),j*15,color(j*4,j%3===0?85:32+j%4*10))
 }
 // Paper cutouts, ink dots and a registration star.
 g.resetTransform()
 g.save()
 g.translate(300,300)
 g.rotate((i%7-3)*.11)
 g.fillStyle=i%2?'#132fc7':'#101119'
 g.fillRect(-330,137,660,58)
 g.fillStyle='#fff9da';g.font='bold 40px monospace'
 g.fillText('N° '+String(i+1).padStart(2,'0')+'  /  VISUAL QR',-185,181)
 g.restore()
 g.fillStyle=i%2?'#fff9dc':'#163cfa'
 g.beginPath()
 const ax=380+i%4*20,ay=190+i%5*22
 g.moveTo(ax,ay-95)
 for(let k=0;k<4;k++){
  const a=k*Math.PI/2
  g.quadraticCurveTo(ax,ay,ax+95*Math.cos(a),ay+95*Math.sin(a))
 }
 g.fill()
 g.fillStyle='#10112555'
 for(let y=0;y<600;y+=9)for(let x=0;x<600;x+=9){
  if(x+y<480||x+y>840)g.fillRect(x,y,2,2)
 }
 return c
}
let paths=''
for(let j=-14;j<=14;j++){
 let x=500+j*40,y=250+j*40
 paths+='M'+x+' 0Q'+(500+j*31)+' 250 '+x+' 500 M0 '+y+'Q500 '+(250+j*21)+' 1000 '+y
}
$('grid').innerHTML='<path d="'+paths+'" fill="none" stroke="#656075" opacity=".13" stroke-width=".8"/>'
const cards=Array.from({length:48},(_,i)=>{
 let b=document.createElement('button'),c=canvas()
 b.className='tile';b.ariaLabel=names[i%6]+' '+(i+1)
 draw(c,art(i),333,false,true);b.append(c);$('deck').append(b)
 b.onclick=()=>show(i)
 return b
})
function show(i){
 selected=(i+48)%48
 $('detail').hidden=false;$('info').textContent=''
 let old=code;code=sample;draw($('large'),art(selected),888,false,true);code=old
 $('caption').textContent=names[selected%6]+' · '+(selected+1)+' / 48'
 $('modal').showModal()
}
$('prev').onclick=()=>show(selected-1)
$('next').onclick=()=>show(selected+1)
function note(t){$('detail').hidden=true;$('info').textContent=t;$('modal').showModal()}
$('credits').onclick=()=>note('Inspired by Visual Codes by Aleksandra · QR encoder by Kazuhiko Arase · Built for Thilakeswaran')
$('about').onclick=()=>note('Explore 48 original designs. Choose a card to remix it, or upload your own image in the studio.')
$('use').onclick=()=>{$('modal').close();setPic(art(selected),names[selected%6]);location.hash='studio'}
$('make').onclick=()=>{setPic();location.hash='studio'}
onhashchange=()=>{$('studio').hidden=location.hash!=='#studio';$('home').hidden=!$('studio').hidden;scrollTo(0,0)}
onhashchange()
$('orbit').onclick=$('spiral').onclick=e=>{
 ring=e.target.id==='orbit'
 $('orbit').classList.toggle('active',ring);$('spiral').classList.toggle('active',!ring)
}
$('home').onwheel=e=>advance(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)/innerHeight)
let lastY
$('home').ontouchstart=e=>lastY=e.touches[0].clientY
$('home').ontouchmove=e=>{let y=e.touches[0].clientY;advance((lastY-y)/innerHeight);lastY=y}
onkeydown=e=>{
 if($('home').hidden)return
 let d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(d&&$('modal').open&&!$('detail').hidden)show(selected+d)
 else advance(d*.32)
}
const compact=matchMedia('(max-width:800px)')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const panels=[...document.querySelectorAll('aside details')]
function activate(index){
 panels.forEach((panel,i)=>{
  panel.hidden=compact.matches&&i!==index
  panel.open=true
  $('tabs').children[i].classList.toggle('active',i===index)
 })
}
;['Content','Image','Subject'].forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent=name;b.onclick=()=>activate(i);$('tabs').append(b)
})
compact.onchange=()=>activate(0)
activate(0)
let blend=0,last=0
const tau=2*Math.PI
const sphere=cards.map((_,i)=>{
 const y=1-2*(i+.5)/cards.length
 return {y,r:Math.sqrt(1-y*y),phase:i*2.39996323}
})
function smooth(x){
 const a=Math.max(0,Math.min(1,x))
 return a*a*(3-2*a)
}
const step=tau/12
const idleRate=step/6.4
let lift=0,liftGoal=0
function advance(pages){
 if(ring)target+=pages
 else{
  liftGoal+=pages*.52
  target+=pages*.13
 }
}
function animate(now){
 requestAnimationFrame(animate)
 let dt=Math.min(50,now-last);last=now
 if($('home').hidden||$('modal').open)return
 const still=reduced.matches
 if(!still&&!document.hidden)target+=dt*(ring ? .00019 : idleRate/1000)
 lift+=(liftGoal-lift)*(still?1:1-Math.exp(-dt/260))
 angle+=(target-angle)*(still?1:1-Math.exp(-dt/125))
 blend+=(Number(ring)-blend)*(still?1:1-Math.exp(-dt/240))
 const w=innerWidth,h=innerHeight,small=w<801
 const radius=Math.min(w*.36,h*.36)
 const width=Math.min(small?w*.24:w*.15,h*(small?.27:.32))
 const span=Math.min(w*(small?.37:.265),h*.57)
 const pitch=Math.max(h*.62,Math.min(h*.99,width*(small?2.65:3.05)))
 const turns=cards.length/12
 cards.forEach((b,i)=>{
  // A turn spans 12 designs. Scroll translates the helix independently of spin.
  const row=i/12-lift
  const level=((row%turns+turns*1.5)%turns)-turns/2
  const u=i*step+angle+2.95
  const z=(1+Math.cos(u))/2
  const perspective=.4/(1-.6*z)
  const p=sphere[i],t=p.phase+angle
  const depth=(1+p.r*Math.cos(t))/2
  const mix=(a,b)=>a+(b-a)*blend
  const x=mix(span*Math.sin(u)*Math.sqrt(.4)/(1-.6*z),radius*p.r*Math.sin(t))
  const sy=-level*pitch*perspective
  const y=mix(sy,radius*p.y)
  const size=mix(width*perspective,Math.min(radius*.36,w*.147)*(.54+.46*depth))
  const edge=smooth((h*.5+size*.46-Math.abs(sy))/(size*.67))
  const center=smooth((Math.abs(y)-size*.34-h*.012)/(size*.48))
  const visibility=mix(edge*(.43+.57*z)*smooth((2-Math.abs(level))/.16),
    (.24+.76*depth)*(.14+.86*center))
  b.style.visibility=visibility<.025?'hidden':'visible'
  if(visibility<.025)return
  b.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) rotate('+Math.sin(t)*1.8+'deg) scale('+size/200+')'
  b.style.zIndex=Math.round(1+mix(65*z,44*depth))
  b.style.opacity=visibility
 })

}
requestAnimationFrame(animate)
for(let [q,a] of [
 ['Is it really free?','Yes. Generate and download as many codes as you like.'],
 ['Does the QR code expire?','The code keeps working as long as its destination is available.'],
 ['Can I change the link after printing?','The link is fixed. Use a redirect you control if the destination may change.'],
 ['How do I know it will scan?','Test the exported PNG at print size on several phones. Increase scan protection or reduce image opacity if needed.'],
 ['Which images work best?','Try a square image with a clear central subject.'],
 ['Are images uploaded anywhere?','All editing happens locally in your browser.'],
 ['Can I use it for my business?','Yes. Choose artwork you have permission to use.']
])$('faq').innerHTML+='<details><summary>'+q+'</summary><p>'+a+'</p></details>'
