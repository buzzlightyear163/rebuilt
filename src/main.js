import '@fontsource-variable/anybody/standard.css';import '@fontsource-variable/familjen-grotesk'
import './style.css'
import wide from './after-wide.jpg';import tall from './after-tall.jpg'
import {agent} from './agents.js'
const $=s=>document.querySelector(s),stage=$('#stage'),cv=$('#fx'),c=cv.getContext('2d'),hd=$('#h'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s}),[iw,it]=await Promise.all([load(wide),load(tall)]);await document.fonts.load('900 60px "Anybody Variable"').catch(()=>{})
let W,H,UP,dpr,T,cols,rows,shot,small,seed
function size(){W=stage.clientWidth;H=stage.clientHeight;small=W<860;UP=small?84:126;dpr=Math.min(devicePixelRatio,2);cv.width=W*dpr;cv.height=(H+UP)*dpr;cv.style.width=W+'px';cv.style.height=H+UP+'px'
  const im=W/H<1.5?it:iw,k=Math.max(W/im.width,H/im.height);shot=document.createElement('canvas');shot.width=W*dpr;shot.height=H*dpr;const x=shot.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,(W-im.width*k)/2*dpr,0,im.width*k*dpr,im.height*k*dpr)
  T=small?34:46;cols=Math.ceil(W/T);rows=Math.ceil(H/T);T=W/cols;seed=Array.from({length:cols*rows},(_,i)=>{const r=n=>{const s=Math.sin(i*12.9898+n*78.233)*43758.5453;return s-Math.floor(s)};return [r(1),r(2),r(3)]});dirty=1}
let s=1.02,target=.47,v=0,ph=0,dirty=1,held=false,dir=-1,intro=!calm
const BR=['#1f35e0','#ff9ec4','#ffe14a','#ffffff']
function draw(t,dt){
  const old=s,sp=intro?Math.min(1,dt*1.35):Math.min(1,dt*(held?16:7));s+=(target-s)*sp;if(Math.abs(target-s)<.0005){s=target;if(intro&&s==target)intro=false}
  const px=(s-old)*W;v+=(px/Math.max(dt,.001)-v)*Math.min(1,dt*12);ph+=Math.abs(px)*.11;if(Math.abs(px)>.15)dir=px<0?-1:1
  const X=s*W,mv=Math.min(1,Math.abs(v)/90),band=(small?120:230)*(.45+.55*Math.max(.25,mv));c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H+UP);c.translate(0,UP)
  // finished part in one blit, loose tiles near the seam
  const full=Math.min(W,Math.ceil((X+band)/T+1)*T);if(full<W)c.drawImage(shot,full*dpr,0,(W-full)*dpr,H*dpr,full-.5,0,W-full+.5,H)
  const a=Math.max(0,Math.floor((X-30)/T)),b=Math.round(full/T)
  for(let i=a;i<b;i++)for(let j=0;j<rows;j++){const q=seed[(j*cols+i)%seed.length],x=i*T,y=j*T,p=(x+T*.5-X-q[0]*band*.72)/(band*.28+1);if(p<=0)continue;const h=Math.min(T,H-y);if(h<=0)continue
    if(p>=.9){c.drawImage(shot,x*dpr,y*dpr,T*dpr,h*dpr,x,y,T+1,h+1);continue}
    const e=1-Math.pow(1-p,3),o=1-e;c.save();c.translate(x+T/2-o*T*1.5*(.4+q[1]),y+h/2-o*T*1.7*(q[2]-.35));c.rotate(o*(q[1]-.5)*3.2);const z=.45+.55*e;c.scale(z,z);c.fillStyle='#0d156033';c.fillRect(-T/2+7*o,-h/2+9*o,T,h);if(p<.42){c.fillStyle=BR[(i*3+j*5)%4];c.fillRect(-T/2,-h/2,T,h)}else c.drawImage(shot,x*dpr,y*dpr,T*dpr,h*dpr,-T/2,-h/2,T,h);c.restore()}
  // gantry
  const K=small?.72:1.12;c.strokeStyle='#0d1560';c.lineCap='round';c.lineWidth=small?6:9;c.beginPath();c.moveTo(X,-4);c.lineTo(X,H);c.stroke();c.lineWidth=small?2.5:4;c.strokeStyle='#ffe14a';c.setLineDash([12,14]);c.lineDashOffset=-X;c.beginPath();c.moveTo(X,0);c.lineTo(X,H);c.stroke();c.setLineDash([])
  // lift with the designer
  const ly=H*(small?.44:.5)+Math.sin(t*.8)*H*.09,pw=small?62:104;c.strokeStyle='#0d1560';c.lineWidth=3;c.beginPath();c.moveTo(X-pw+8,ly);c.lineTo(X-3,ly-pw*.95);c.moveTo(X-pw*.4,ly);c.lineTo(X-3,ly-pw*.95);c.stroke();c.fillStyle='#ffe14a';c.lineWidth=4;c.beginPath();c.roundRect(X-pw,ly,pw+8,small?9:13,4);c.fill();c.stroke()
  agent(c,'designer',X-pw*.52,ly-1,K*.9,{t,ph,mv:0})
  // top rail riders and ground crew
  agent(c,'reader',X-(small?34:74),-1,K*.8,{t,ph,mv,dir});agent(c,'writer',X+(small?30:70),-1,K*.76,{t:t+.4,ph:ph+1,mv,dir})
  agent(c,'builder',X-(small?26:44),H-2,K*1.12,{t,ph:ph+2,mv,dir:-1,work:1})
  const w1=60+46*Math.min(1,Math.max(0,s)),w2=60+46*Math.min(1,Math.max(0,1-s));$('#l1').style.setProperty('--w',w1.toFixed(1)+'%');$('#l2').style.setProperty('--w',w2.toFixed(1)+'%')
  hd.style.left=X+'px';hd.setAttribute('aria-valuenow',Math.round(s*100))
}
const set=x=>{intro=false;target=Math.max(.04,Math.min(.96,x));if(calm){s=target;draw(1,.016)}}
const at=e=>{const r=stage.getBoundingClientRect();return (e.clientX-r.left)/W}
let off=0,sx=0,sy=0
stage.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;if(e.pointerType=='touch'&&e.target!=hd)return;held=true;off=e.target==hd?at(e)-s:0;set(at(e)-off);stage.setPointerCapture(e.pointerId);e.preventDefault();hd.focus({preventScroll:true,focusVisible:false})})
stage.addEventListener('pointermove',e=>held&&set(at(e)-off));for(const n of ['pointerup','pointercancel'])stage.addEventListener(n,()=>held=false)
hd.addEventListener('keydown',e=>{const k={ArrowLeft:-.05,ArrowRight:.05,Home:-1,End:1}[e.key];if(k){set(target+k);e.preventDefault()}})
new ResizeObserver(()=>{size();draw(performance.now()/1000,.001)}).observe(stage)
let last=0,vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(stage)
const still=location.hash=='#still';window.__draw=(x)=>{s=target=x;intro=false;draw(2.3,.016)}
size();if(!calm&&!still)requestAnimationFrame(function go(n){const dt=Math.min(.05,(n-last)/1000||.016);last=n;if(vis)draw(n/1000,dt);requestAnimationFrame(go)});else{s=target;draw(1,.016)}
document.documentElement.dataset.ready=1
// form
import {build} from './build.js'
import {COINS,usd,down,pair} from './coins.js'
import {X_HANDLE,TOKEN_CA} from './config.js'
const UC=COINS.usedcar
$('#f').onsubmit=e=>{e.preventDefault();const v=$('#ca').value.trim();if(!v){$('#ca').focus();return}$('#ca').blur();build(v)}
$('#try').onclick=()=>{$('#ca').value=UC.ca;build(UC.ca)}
pair(UC.ca).then(p=>{if(!p?.marketCap)return;$('#dm').textContent='$'+Math.round(p.marketCap).toLocaleString('en-US');$('#dv').textContent='$'+Math.round(p.volume?.h24||0).toLocaleString('en-US');$('#dd').textContent=down(p.priceUsd,UC.ath)}).catch(()=>{})
// street
const shots=import.meta.glob('./shots/*.jpg',{eager:true,query:'?url',import:'default'}),street=$('#street')
street.innerHTML=Object.entries(COINS).map(([k,v])=>`<a class="bb" href="./${k}/index.html"><span class="pic"><img src="${shots[`./shots/${k}.jpg`]}" alt="The rebuilt ${v.t} site" loading="lazy" width="1280" height="768"><span class="cap">Community rebuild. Not the original team.</span></span><span class="legs"><i></i><i></i><span class="pl"><b>${v.t}</b>${down(v.p,v.ath)} below its highest price</span></span></a>`).join('')
const step=d=>street.scrollBy({left:d*(street.firstElementChild.offsetWidth+40),behavior:calm?'auto':'smooth'});$('#pre').onclick=()=>step(-1);$('#nxt').onclick=()=>step(1);street.onkeydown=e=>{if(e.target!=street)return;const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){step(d);e.preventDefault()}}
// ticker that widens under the pointer
const big=$('#big');big.innerHTML=[...'$REBUILT'].map(x=>`<span aria-hidden="true">${x}</span>`).join('');big.setAttribute('aria-label','$REBUILT');big.setAttribute('role','img');const ls=[...big.children]
const wave=x=>{const w=ls.map((_,i)=>Math.exp(-Math.pow((i+.5)/8-x,2)*22)),m=w.reduce((a,b)=>a+b)/8;ls.forEach((l,i)=>l.style.fontStretch=Math.max(50,Math.min(150,92+(w[i]-m)*95))+'%')};const fit=()=>{big.style.setProperty('--bs','100px');ls.forEach(l=>l.style.fontStretch='92%');const r=document.createRange();r.selectNodeContents(big);const w=r.getBoundingClientRect().width;big.style.setProperty('--bs',Math.min(330,100*big.clientWidth/w*.95)+'px');wave(.25)};fit();addEventListener('resize',fit);$('#how').addEventListener('pointermove',e=>{const r=big.getBoundingClientRect();wave((e.clientX-r.left)/r.width)})
const L=[];if(TOKEN_CA)L.push(`<code>${TOKEN_CA}</code><a href="https://pump.fun/coin/${TOKEN_CA}">Buy on pump.fun</a>`);if(X_HANDLE)L.push(`<a href="https://x.com/${X_HANDLE}">Follow on X</a>`);$('#links').innerHTML=L.join('')
