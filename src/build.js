// The preview build. Real coin data, one of three layouts, and a crew that acts it out.
import {agent} from './agents.js'
import {COINS,usd,pair} from './coins.js'
import {X_HANDLE} from './config.js'
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,frame=$('#frame'),pv=$('#pv'),cv=$('#crew'),c=cv.getContext('2d'),lis=[...document.querySelectorAll('#steps li')],KIND=['reader','writer','designer','builder']
const esc=s=>String(s).replace(/[&<>"']/g,m=>`&#${m.charCodeAt(0)};`),cut=(s,n)=>s.length>n?s.slice(0,n-1).trim()+'…':s
const hash=s=>{let h=2166136261;for(const k of s)h=Math.imul(h^k.charCodeAt(0),16777619);return h>>>0}
const LOOK=['Poster','Sticker sheet','Front page']
const SAY=[n=>`${n} is not dead. It was resting.`,n=>`You forgot about ${n}. ${n} did not forget about you.`,n=>`${n} is back, and it brought a website.`,n=>`Everyone left. ${n} stayed.`]
const age=ms=>{const m=Math.floor((Date.now()-ms)/2629800000);return m<1?'less than a month':m<24?`${m} month${m>1?'s':''}`:`${Math.floor(m/12)} years`}
let run=0,job=null,look=0
function hue(img,ca){let h=hash(ca)%360;try{const k=document.createElement('canvas');k.width=k.height=24;const x=k.getContext('2d');x.drawImage(img,0,0,24,24);const d=x.getImageData(0,0,24,24).data,b=Array(24).fill(0);for(let i=0;i<d.length;i+=4){const [r,g,l]=[d[i]/255,d[i+1]/255,d[i+2]/255],M=Math.max(r,g,l),m=Math.min(r,g,l),s=M-m;if(s<.12||d[i+3]<99)continue;const q=((M==r?(g-l)/s:M==g?2+(l-r)/s:4+(r-g)/s)*60+360)%360;b[Math.floor(q/15)%24]+=s*s}const t=Math.max(...b);if(t>1.2)h=b.indexOf(t)*15+7}catch{}return h}
const loadImg=u=>new Promise(r=>{if(!/^https:\/\/cdn\.dexscreener\.com\//.test(u||''))return r(null);const go=cors=>{const i=new Image;if(cors)i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>cors?go(0):r(null);i.src=u};go(1);setTimeout(()=>r(null),4000)})
function layout(j){const pic=j.img?`<img alt="" src="${esc(j.img.src)}">`:`<div class="mono">${esc([...j.t][0]||'?')}</div>`,T=esc(cut(j.t,12)),N=esc(cut(j.n,34)),fs=n=>Math.max(3.6,Math.min(9,n/Math.max(6,[...j.n].slice(0,34).length))),old=j.born?age(j.born):'a while'
 if(look==0)return `<div class="fin t1"><div class="a bk"><svg viewBox="0 0 1000 270" preserveAspectRatio="none"><text x="0" y="238" textLength="1000" lengthAdjust="spacingAndGlyphs" style="font-size:300px">${T}</text></svg></div><div class="b bk">${pic}</div><p class="c bk">${esc(j.say)}</p><div class="d bk">Market cap<b>${usd(j.mc)}</b></div><div class="e bk">${`${T} was here ${esc(old)} ago and it still is. `.repeat(6)}</div></div>`
 if(look==1)return `<div class="fin t2"><div class="g">${`<div class="bk">${pic}</div>`.repeat(24)}</div><div class="m bk"><h3 style="--fs:${fs(120)}cqw">${N}</h3><p>${esc(j.say)}</p></div><div class="n"><div class="bk">${usd(j.mc)} market cap</div><div class="bk">${usd(j.v)} today</div></div></div>`
 return `<div class="fin t3"><p class="h bk">The ${T} Times</p><p class="k bk"><span>${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</span><span>Preview build</span><span>Price: ${usd(j.mc)}, whole coin</span></p><p class="l bk" style="--fs:${Math.min(7.4,fs(190))}cqw">${N} turns up after ${esc(old)}</p><div class="q"><div class="p bk">${pic}</div><div class="r"><p class="bk">${esc(j.say)}</p><p class="bk">Traders moved ${usd(j.v)} in the last 24 hours. Witnesses describe the mood as quiet.</p><p class="x bk">Market cap ${usd(j.mc)}</p></div></div></div>`}
const say=(i,t,cl)=>{lis[i].querySelector('p').textContent=t;lis[i].className=cl}
function size(){const y=$('.yard');cv.L=innerWidth<=860?16:60;cv.W=y.clientWidth+cv.L+(innerWidth<=860?14:30);cv.H=frame.offsetTop+frame.offsetHeight+20;const d=Math.min(devicePixelRatio,2);cv.width=cv.W*d;cv.height=cv.H*d;cv.style.width=cv.W+'px';cv.style.height=cv.H+'px';cv.d=d}
const pos=KIND.map(()=>({x:-1,y:0,ph:0,mv:0,dir:1}));let goal=[.1,.3,.5,.7].map(x=>({x,top:1}))
function crew(t,dt){if(!cv.W)return;c.setTransform(cv.d,0,0,cv.d,0,0);c.clearRect(0,0,cv.W,cv.H);const sm=innerWidth<=860,k=sm?.62:.86,fw=frame.offsetWidth,fx=cv.L,fy=frame.offsetTop,py=fy+pv.offsetTop
 pos.forEach((p,i)=>{const g=goal[i],gx=fx+g.x*fw,gy=g.top?fy+2:py+g.y*pv.offsetHeight;if(p.x<0){p.x=gx;p.y=gy}const s=Math.min(1,dt*(g.fast||5)),ox=p.x;p.x+=(gx-p.x)*s;p.y+=(gy-p.y)*s;const v=(p.x-ox)/Math.max(dt,.001);p.mv+=(Math.min(1,Math.abs(v)/80)-p.mv)*Math.min(1,dt*10);p.ph+=Math.abs(p.x-ox)*.12;if(Math.abs(v)>14)p.dir=v>0?1:-1;agent(c,KIND[i],p.x,p.y,k*(i==3?1.05:1),{t,ph:p.ph,mv:p.mv,dir:g.top?p.dir:-1,work:g.work?1:0})})}
lis.forEach((l,i)=>{const k=l.querySelector('canvas');k.width=148;k.height=156;l.k=k.getContext('2d')});function faces(t){lis.forEach((l,i)=>{l.k.clearRect(0,0,148,156);agent(l.k,KIND[i],i==2?84:i==3?84:78,i==1?150:146,i==1?1.14:1.24,{t:l.className=='on'?t*1.6:t*.5,dir:-1,work:l.className=='on'})})}
let vis=false,last=0;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe($('#build'));new ResizeObserver(size).observe(frame);size()
const tick=n=>{const dt=Math.min(.05,(n-last)/1000||.016);last=n;crew(n/1000,dt);faces(n/1000)};if(calm||location.hash=='#still')setTimeout(()=>{size();tick(500)},300);else requestAnimationFrame(function go(n){if(vis)tick(n);requestAnimationFrame(go)})
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms))
const home=()=>goal=[.1,.3,.5,.72].map(x=>({x,top:1}))
async function play(j,id){
 const alive=()=>id==run;$('#done').hidden=true;$('#url').textContent=`${j.t.toLowerCase().replace(/[^a-z0-9]/g,'')||'coin'}.rebuilt`;$('#bh').textContent='Work in progress.';KIND.forEach((_,i)=>say(i,['Reading…','Waiting for facts.','Waiting for words.','Waiting for paint.'][i],i?'':'on'))
 pv.innerHTML=`<div class="raw"><p>${esc(j.n)}</p><p>${esc(j.t)}</p><p>Market cap ${usd(j.mc)}</p><p>Traded in 24 hours ${usd(j.v)}</p><p>${j.born?'First pair opened '+age(j.born)+' ago':''}</p><p class="hl"></p></div>`;const raw=[...pv.querySelectorAll('.raw p')]
 goal[0]={x:.62,y:.3};for(let i=0;i<5;i++){goal[0]={x:.58+.04*(i%2),y:.24+i*.15};raw[i].classList.add('s');await wait(330);if(!alive())return}
 say(0,`${cut(j.n,34)}: ${usd(j.mc)} market cap, ${usd(j.v)} traded today.`,'ok');goal[0]={x:.08,top:1}
 say(1,'Writing…','on');const hl=raw[5];hl.classList.add('s');goal[1]={x:.6,y:.93};const w=[...j.say];for(let i=1;i<=w.length;i++){hl.textContent=w.slice(0,i).join('');goal[1]={x:Math.min(.9,.2+i/w.length*.6),y:.95,fast:9};await wait(24);if(!alive())return}
 await wait(350);say(1,`“${j.say}”`,'ok');goal[1]={x:.26,top:1}
 say(2,'Mixing paint…','on');pv.insertAdjacentHTML('beforeend',layout(j));const f=pv.querySelector('.fin');f.style.cssText+=`;--pb:hsl(${j.h} 92% 64%);--pi:hsl(${j.h} 75% 13%);--pp:hsl(${(j.h+155)%360} 88% 62%);--pt:hsl(${(j.h+155)%360} 80% 12%)`;const B=4
 if(!calm){const t0=performance.now(),D=2000;await new Promise(r=>requestAnimationFrame(function go(n){if(!alive())return r();const q=Math.max(0,Math.min(1,(n-t0)/D))*B,b=Math.min(B-1,Math.floor(q)),x=q-b,rt=b%2==0,X=rt?x:1-x,y0=b/B*100,y1=(b+1)/B*100;f.style.clipPath=q>=B?'none':`polygon(0 0,100% 0,100% ${y0}%,${rt?`${X*100}% ${y0}%,${X*100}% ${y1}%,0 ${y1}%`:`100% ${y1}%,${X*100}% ${y1}%,${X*100}% ${y0}%,0 ${y0}%`})`;goal[2]={x:Math.min(.97,Math.max(.05,X)),y:(b+1)/B-.02,fast:16};q<B?requestAnimationFrame(go):r()}));f.style.clipPath='none'}if(!alive())return
 say(2,`${LOOK[look]}, in the coin's own color.`,'ok');goal[2]={x:.5,top:1}
 say(3,'Hammering…','on');const bs=[...f.querySelectorAll('.bk')],gap=bs.length>12?70:260;for(const b of bs){const r=b.getBoundingClientRect(),o=pv.getBoundingClientRect();b.classList.add('in');goal[3]={x:Math.min(.95,Math.max(.06,(b.offsetLeft+b.offsetWidth*.7+(b.offsetParent==f||b.offsetParent==pv?0:b.offsetParent?.offsetLeft||0))/o.width)),y:Math.min(1,.55+.45*((bs.indexOf(b)+1)/bs.length)),work:1,fast:9};await wait(gap);if(!alive())return}
 say(3,`${bs.length} blocks in place.`,'ok');home();$('#bh').textContent='Open for business.'
 const full=Object.entries(COINS).find(([,v])=>v.ca==j.ca),a=$('#tagx');$('#dtx').textContent=full?'This one already has a full rebuild.':'Want the full agent rebuild? Tag us on X with the CA.'
 if(full){a.textContent='Open the full rebuild';a.href=`./${full[0]}/index.html`;a.removeAttribute('target')}else{a.textContent='Tag us on X';a.target='_blank';a.rel='noopener';a.href='https://x.com/intent/post?text='+encodeURIComponent(`${X_HANDLE?'@'+X_HANDLE+' ':''}Rebuild this one: ${j.n}\n${j.ca}`)}$('#done').hidden=false}
function fail(txt){run++;$('#done').hidden=true;$('#url').textContent='no such lot';$('#bh').textContent='Nothing to rebuild.';KIND.forEach((_,i)=>say(i,['Came back empty-handed.','No facts, no words.','Still has paint left.','Is on a break.'][i],''));pv.innerHTML=`<div class="empty err">${esc(txt)}<br>Run one of the six instead.</div>`;home()}
const scroll=()=>$('#build').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})
export async function build(ca){
 scroll();if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(ca))return fail('That is not a Solana contract address.')
 const id=++run,snap=Object.values(COINS).find(v=>v.ca==ca);$('#done').hidden=true;$('#bh').textContent='Looking it up.';say(0,'Asking DexScreener…','on');[1,2,3].forEach(i=>say(i,'Waiting.',''));let p;try{p=await pair(ca)}catch{p=undefined;if(!snap)return id==run&&fail('DexScreener did not answer. Try again in a moment.')}
 if(id!=run)return;if(!p&&!snap)return fail('No trading pair found for that CA.')
 const n=p?.baseToken.name||snap.n,img=await loadImg(p?.info?.imageUrl);if(id!=run)return
 job={ca,n:cut(n,60),t:(p?.baseToken.symbol||snap.t).replace(/^\$/,'').toUpperCase(),mc:p?.marketCap??p?.fdv??snap?.mc,v:p?p.volume?.h24||0:snap.v,born:p?.pairCreatedAt,img,h:hue(img||0,ca)};job.say=SAY[hash(ca)%SAY.length](cut(job.n.length>18?job.t:job.n,20));look=hash(ca+'x')%3;await play(job,id)}
$('#again').onclick=()=>{if(!job)return;look=(look+1)%3;play(job,++run)}
for(const v of Object.values(COINS)){const b=document.createElement('button');b.type='button';b.textContent=v.t;b.onclick=()=>build(v.ca);$('#chips').append(b)}
window.__pv=async(k,l)=>{const v=COINS[k];job={ca:v.ca,n:v.n,t:v.t,mc:v.mc,v:v.v,born:1713600000000,img:null,h:hash(v.ca)%360};job.say=SAY[l](job.t);look=l;await play(job,++run)}
