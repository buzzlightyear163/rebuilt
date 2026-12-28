import '@fontsource/shrikhand';import '@fontsource/barlow/500.css';import '@fontsource/barlow/600.css';import '@fontsource/barlow/700.css';import '@fontsource/barlow-condensed/600.css';import '@fontsource/barlow-condensed/700.css'
import './style.css'
import * as THREE from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {makeCar} from './car.js'
const $=s=>document.querySelector(s), lot=$('#lot'), cv=$('#c'), calm=matchMedia('(prefers-reduced-motion:reduce)').matches
await Promise.all([document.fonts.load('700 20px "Barlow Condensed"'),document.fonts.load('40px Shrikhand')]).catch(()=>{})
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.05
const S=new THREE.Scene();S.fog=new THREE.Fog('#d8f4ff',45,120)
S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55
const cam=new THREE.PerspectiveCamera(32,1,.1,220)
S.add(new THREE.HemisphereLight('#bfe9ff','#6d6a75',1.1))
const sun=new THREE.DirectionalLight('#fff1d6',3.3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:70});sun.shadow.normalBias=.03;sun.shadow.radius=5;S.add(sun,sun.target)
const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.75,...o})
const box=(w,h,d,m,x,y,z,p=S)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b}
// ground
const ground=new THREE.Mesh(new THREE.PlaneGeometry(400,400),M('#565c6b',{roughness:.95}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;S.add(ground)
const line=M('#ffffff',{roughness:.9});for(let i=-7;i<=7;i++){const a=new THREE.Mesh(new THREE.PlaneGeometry(.12,5.4),line);a.rotation.x=-Math.PI/2;a.position.set(i*3.1,.006,-9.2);a.receiveShadow=true;S.add(a)}
{const a=new THREE.Mesh(new THREE.PlaneGeometry(43.6,.12),line);a.rotation.x=-Math.PI/2;a.position.set(0,.006,-11.9);S.add(a)}
const grass=new THREE.Mesh(new THREE.RingGeometry(62,200,64),M('#57b84a'));grass.rotation.x=-Math.PI/2;grass.position.y=.01;S.add(grass)
// stock
const solids=[];const stock=[['#e2231a',-4.65],['#2459d6',-1.55],['#f4f4ef',4.65],['#ffb300',7.75],['#7a3fc4',-10.85],['#e2231a',10.85]]
for(const [c,x] of stock){const k=makeCar(c,false);k.position.set(x,0,-9.2);k.rotation.y=-Math.PI/2;S.add(k);solids.push([x,-9.2,1.9])}
// office
const of=new THREE.Group();of.position.set(0,0,-19);S.add(of);box(13,3.6,5,M('#fff7e6'),0,1.8,0,of);box(13.6,.35,5.6,M('#e2231a'),0,3.75,0,of);box(9,1.9,.1,M('#1e4d63',{roughness:.1,metalness:.3}),-1.2,1.65,2.52,of);box(1.2,2.5,.1,M('#1e4d63',{roughness:.1}),4.6,1.25,2.52,of)
for(let i=0;i<13;i++){const a=box(1,.06,1.5,M(i%2?'#ffffff':'#e2231a'),-6+i,3.05,3.2,of);a.rotation.x=.42}solids.push([-4,-19,4.5],[4,-19,4.5],[0,-19,4.5])
// poles, pennants
const poles=[[-15,-13.5],[-5.2,-13.5],[5.2,-13.5],[15,-13.5],[17,3],[-17,3]],pc=['#e2231a','#ffd21f','#ffffff','#2459d6'],pens=[]
for(const [x,z] of poles){box(.16,6.4,.16,M('#ffffff'),x,3.2,z);solids.push([x,z,.4])}
const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.Float32BufferAttribute([-.23,0,0,.23,0,0,0,-.62,0],3));tri.computeVertexNormals()
for(const [a,b] of [[0,1],[1,2],[2,3],[3,4],[0,5]]){const A=poles[a],B=poles[b],n=Math.round(Math.hypot(A[0]-B[0],A[1]-B[1])/.62),pts=[]
  for(let i=0;i<=n;i++){const t=i/n,y=6.3-4*1.25*t*(1-t);pts.push(new THREE.Vector3(A[0]+(B[0]-A[0])*t,y,A[1]+(B[1]-A[1])*t));if(i&&i<n){const m=new THREE.Mesh(tri,M(pc[i%4],{side:THREE.DoubleSide}));m.position.copy(pts.at(-1));m.rotation.y=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);m.castShadow=true;m.ph=i*.7;S.add(m);pens.push(m)}}
  S.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:'#fff'})))}
// tube man
function tube(x,z,color,ph){const g=new THREE.Group();g.position.set(x,0,z);S.add(g);box(.9,.5,.9,M('#22252c'),0,.25,0,g);const m=M(color,{side:THREE.DoubleSide,roughness:.55}),geo=new THREE.CylinderGeometry(.3,.36,4,20,28,true);geo.translate(0,2.5,0);const b=new THREE.Mesh(geo,m);b.castShadow=true;b.frustumCulled=false;g.add(b);const base=geo.attributes.position.array.slice()
  const head=new THREE.Group();g.add(head);const cap=new THREE.Mesh(new THREE.SphereGeometry(.3,20,10,0,7,0,1.6),m);head.add(cap);for(const s of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.085,14,10),M('#fff'));e.position.set(s*.12,-.2,.29);head.add(e);const q=new THREE.Mesh(new THREE.SphereGeometry(.042,10,8),M('#111'));q.position.set(s*.12,-.2,.37);head.add(q)}const mo=new THREE.Mesh(new THREE.TorusGeometry(.13,.028,8,20,Math.PI),M('#111'));mo.rotation.z=Math.PI;mo.position.set(0,-.38,.32);head.add(mo)
  const hair=[];for(let i=0;i<7;i++){const h=new THREE.Mesh(new THREE.BoxGeometry(.05,.5,.02),M('#ffd21f'));h.position.set((i-3)*.07,.42,0);h.rotation.z=-(i-3)*.16;head.add(h)}
  const arms=[-1,1].map(s=>{const a=new THREE.Group();const am=new THREE.Mesh(new THREE.CylinderGeometry(.09,.14,1.5,12),m);am.position.y=.75;am.castShadow=true;a.add(am);g.add(a);a.s=s;return a})
  solids.push([x,z,.8]);const f=(y,t)=>{const k=y/4.5;return [Math.sin(t*2.6+ph-k*3.4)*1.05*k*k+Math.sin(t*4.3+ph)*.22*k,Math.cos(t*2.1+ph-k*2.6)*.6*k*k]}
  return t=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const y=base[i*3+1],[dx,dz]=f(y,t);p.setXYZ(i,base[i*3]+dx,y-(dx*dx+dz*dz)*.12*(y/4.5),base[i*3+2]+dz)}p.needsUpdate=true;geo.computeVertexNormals();const [hx,hz]=f(4.5,t),[gx]=f(3.9,t);head.position.set(hx,4.5-(hx*hx+hz*hz)*.12,hz);head.rotation.z=-(hx-gx)*1.1;const [ax,az]=f(3.3,t);for(const a of arms){a.position.set(ax+a.s*.28,3.3,az);a.rotation.z=-a.s*(1+Math.sin(t*3.4+ph+a.s)*.75)}}}
const tubes=[tube(.85,-5.6,'#e2231a',0),tube(9.1,-5.8,'#2459d6',2.2)]
{const n=70,tg=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.2,1),new THREE.MeshStandardMaterial({color:'#2f9447',flatShading:true,roughness:.9}),n),m=new THREE.Matrix4();for(let i=0;i<n;i++){const a=i/n*6.283,r=66+(i*37%11),k=.8+(i*17%10)/12;m.makeScale(k,k*1.25,k).setPosition(Math.cos(a)*r,2.1*k,Math.sin(a)*r);tg.setMatrixAt(i,m)}S.add(tg)}
// cones
const cones=[];const cg=new THREE.ConeGeometry(.2,.62,20),cm=M('#ff6a13'),cw=M('#fff');const cb=new THREE.CylinderGeometry(.105,.145,.13,20)
const cone=(x,z)=>{const g=new THREE.Group();const a=new THREE.Mesh(cg,cm);a.position.y=.35;a.castShadow=true;const b=new THREE.Mesh(cb,cw);b.position.y=.35;box(.46,.05,.46,cm,0,.025,0,g);g.add(a,b);g.position.set(x,0,z);S.add(g);cones.push({g,v:new THREE.Vector3(),w:new THREE.Vector3(),hit:false,home:[x,z]})}
for(let i=0;i<9;i++)cone(9+i*3.6,6+(i%2?1.1:-1.1));for(let i=0;i<4;i++)for(let j=0;j<=i;j++)cone(-16+(j-i/2)*.62,14-i*.62)
// hero car
const car=makeCar('#b7cfbd');S.add(car);const HOME={x:1.15,z:.2,h:-2.52};const st={x:HOME.x,z:HOME.z,h:HOME.h,v:0,steer:0}
const sc=document.createElement('canvas');sc.width=512;sc.height=300;const x2=sc.getContext('2d'),tex=new THREE.CanvasTexture(sc);tex.colorSpace=THREE.SRGBColorSpace
let mcText='$81K';function sticker(){x2.clearRect(0,0,512,300);x2.textAlign='center';x2.fillStyle='#ffe92e';x2.font='150px Shrikhand';x2.fillText(mcText,256,170);x2.font='54px Shrikhand';x2.fillStyle='#fff';x2.fillText('still runs!',256,245);tex.needsUpdate=true}sticker()
{const m=new THREE.Mesh(new THREE.PlaneGeometry(.82,.48),new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));const g=new THREE.Group();g.position.set(.685,1.172,0);g.rotation.y=Math.PI/2;m.rotation.x=-.98;g.add(m);car.shell.add(g)}
// input
const key={};let drive=false,mix=0,km=172615,hits=0;const map={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'}
addEventListener('keydown',e=>{if(!drive)return;if(map[e.code]){key[map[e.code]]=1;e.preventDefault()}if(e.code=='Space'&&e.target.tagName!='BUTTON'){honk();e.preventDefault()}if(e.code=='Escape')set(false)});addEventListener('keyup',e=>{if(map[e.code])key[map[e.code]]=0})
for(const b of document.querySelectorAll('.pads button')){b.onpointerdown=e=>{key[b.dataset.k]=1;b.setPointerCapture(e.pointerId)};b.onpointerup=b.onpointercancel=()=>key[b.dataset.k]=0;b.oncontextmenu=e=>e.preventDefault()}
let ac,flash=0;function honk(){flash=1;try{ac??=new AudioContext();const t=ac.currentTime,g=ac.createGain();g.connect(ac.destination);g.gain.setValueAtTime(0,t);for(const [a,b] of [[0,.13],[.2,.5]]){g.gain.linearRampToValueAtTime(.09,t+a+.01);g.gain.setValueAtTime(.09,t+b-.03);g.gain.linearRampToValueAtTime(0,t+b)}for(const f of [392,494]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;const l=ac.createBiquadFilter();l.frequency.value=1700;o.connect(l).connect(g);o.start(t);o.stop(t+.6)}}catch{}}
function set(d){drive=d;lot.classList.toggle('driving',d);$('.dash').hidden=$('.pads').hidden=!d;for(const k in key)key[k]=0;if(d){scrollTo({top:0});$('#go').blur()}else{Object.assign(st,HOME,{v:0,steer:0});for(const c of cones){c.hit=false;c.v.set(0,0,0);c.w.set(0,0,0);c.g.position.set(c.home[0],0,c.home[1]);c.g.rotation.set(0,0,0)}hits=0;$('#cones').textContent=0}}
$('#go').onclick=()=>set(true);$('#stop').onclick=()=>set(false);$('#honk').onclick=honk
const odo=()=>{const s=km.toFixed(1).replace('.','');const h=[...s].map(d=>`<i>${d}</i>`).join('');if(odo.l!=h)$('#odo').innerHTML=odo.l=h};odo()
function size(){const w=lot.clientWidth,h=lot.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}addEventListener('resize',size);size()
const A=new THREE.Vector3(),B=new THREE.Vector3(),la=new THREE.Vector3(),tc=new THREE.Vector3(),tl=new THREE.Vector3();let px=0,mx=0;lot.addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5)
export function step(dt,t){
  if(drive){const f=(key.up?1:0)-(key.down?1:0);st.v+=f*(st.v*f<0?17:8.5)*dt;st.v*=Math.exp(-dt*(f?.42:1.3));st.v=Math.max(-5,Math.min(17,st.v))}
  const target=((key.left?1:0)-(key.right?1:0))*.52;st.steer+=(target-st.steer)*Math.min(1,dt*7)
  st.h+=st.v*Math.tan(st.steer)/2.6*dt*(1-Math.min(.45,Math.abs(st.v)/40));let dx=Math.cos(st.h),dz=-Math.sin(st.h);st.x+=dx*st.v*dt;st.z+=dz*st.v*dt;if(drive){km+=Math.abs(st.v)*dt/1000*12;odo();$('#kmh').textContent=Math.round(Math.abs(st.v)*3.6)}
  for(const [x,z,r] of solids){const ex=st.x-x,ez=st.z-z,d=Math.hypot(ex,ez),m=r+1.15;if(d<m&&drive){st.x=x+ex/d*m;st.z=z+ez/d*m;st.v*=-.25}}const d0=Math.hypot(st.x,st.z);if(d0>60){st.x*=60/d0;st.z*=60/d0;st.v*=.6}
  for(const c of cones){const p=c.g.position,ex=p.x-st.x,ez=p.z-st.z,lx=ex*dx+ez*dz,lz=-ex*dz+ez*dx;if(Math.abs(lx)<2.35&&Math.abs(lz)<1.05&&p.y<1&&Math.abs(st.v)>.5&&c.v.length()<2){c.v.set(dx*st.v*1.15+(-dz*lz)*2.4,2.4+Math.abs(st.v)*.28,dz*st.v*1.15+dx*lz*2.4);c.w.set(Math.random()*9-4.5,0,Math.random()*9-4.5);if(!c.hit){c.hit=true;$('#cones').textContent=++hits}}
    if(c.v.lengthSq()>.001){c.v.y-=14*dt;p.addScaledVector(c.v,dt);c.g.rotation.x+=c.w.x*dt;c.g.rotation.z+=c.w.z*dt;if(p.y<.12){p.y=.12;c.v.y=Math.abs(c.v.y)>1.2?-c.v.y*.4:0;c.v.x*=.72;c.v.z*=.72;c.w.multiplyScalar(.6);c.g.rotation.z+=(Math.PI/2*Math.sign(c.g.rotation.z||1)-c.g.rotation.z)*.3;if(c.v.length()<.25)c.v.set(0,0,0)}}}
  car.position.set(st.x,0,st.z);car.rotation.y=st.h;for(const w of car.wheels)w.rotation.z-=st.v*dt/.31;for(const s of car.steer)s.rotation.y=st.steer+(drive?0:-.32*(1-mix))
  car.shell.rotation.x=st.v*st.steer*.012;car.shell.position.y=drive?Math.sin(t*38)*.0035:0;flash=Math.max(0,flash-dt*2.5);if(flash)car.shell.position.y+=Math.abs(Math.sin(flash*12))*.05*flash
  if(!calm){for(const m of pens)m.rotation.x=Math.sin(t*2.8+m.ph)*.35+.12;for(const f of tubes)f(t)}else if(!step.o){tubes.forEach(f=>f(1));step.o=1}
  mix+=((drive?1:0)-mix)*Math.min(1,dt*2.6);px+=(mx-px)*Math.min(1,dt*3)
  const p=cam.aspect<.9; if(p){A.set(-3.2+px,1.55,11.8);la.set(.75,1.75,0)}else{A.set(-2.3+px*1.4,1.05,8.6);la.set(-.05,1.42,0)}
  tc.set(st.x-dx*8.2,3.4,st.z-dz*8.2);tl.set(st.x+dx*3,1,st.z+dz*3);if(!step.i){B.copy(tc);step.i=1}B.lerp(tc,Math.min(1,dt*4.2));cam.position.lerpVectors(A,B,mix);la.lerp(tl,mix);cam.lookAt(la);cam.fov=(p?40:36)+mix*12;cam.updateProjectionMatrix()
  sun.position.set(st.x-9,17,st.z+11);sun.target.position.set(st.x,0,st.z);R.render(S,cam)
}
let last=performance.now(),vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(lot)
window.__step=step;window.__set=set;window.__key=key;window.__st=st;window.__cones=cones
if(!location.hash.includes('still'))R.setAnimationLoop(n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(vis)step(dt,n/1000)})
document.documentElement.dataset.ready=1
// live numbers
const fmt=n=>n>=1e6?'$'+(n/1e6).toFixed(1)+'M':n>=1e4?'$'+Math.round(n/1e3)+'K':'$'+Math.round(n)
fetch('https://api.dexscreener.com/tokens/v1/solana/9gwTegFJJErDpWJKjPfLr2g2zrE3nL1v5zpwbtsk3c6P').then(r=>r.json()).then(d=>{const p=d[0];if(!p?.marketCap)return;mcText=fmt(p.marketCap);sticker();$('#mc').textContent=mcText;$('#vol').textContent=fmt(p.volume?.h24||0);const o=(1-p.priceUsd/.1191)*100;if(o>0)$('.off').textContent=`${o.toFixed(1)}% off its highest price. Same car.`}).catch(()=>{})
// map
{const C=[['London',51.5,-.1,-1],['Amsterdam',52.4,4.9,-1],['Hamburg',53.55,10,-1],['Berlin',52.5,13.4,-1],['Warsaw',52.2,21,1],['Prague',50.1,14.4,1],['Munich',48.1,11.6,1],['Ferrara',44.8,11.6,-1],['Naples',40.85,14.3,1],['Pula',44.9,13.85,1],['Milan',45.5,9.2,-1],['Geneva',46.2,6.1,-1]],P=C.map(([n,a,o])=>[60+(o+.1)*29,30+(53.9-a)*42]),v=$('#map')
let d=`M${P[0]}`;[...P.slice(1),P[0]].forEach((p,i)=>{const a=P[i],mx=(a[0]+p[0])/2,my=(a[1]+p[1])/2,k=(i%2?1:-1)*.13;d+=`Q${mx-(p[1]-a[1])*k},${my+(p[0]-a[0])*k} ${p}`})
const T={London:[-34,-34],Amsterdam:[-30,-26],Hamburg:[0,-26],Berlin:[14,-24],Warsaw:[-10,-28],Prague:[26,18],Munich:[24,20],Ferrara:[-24,34,'end'],Naples:[26,8],Pula:[24,8],Milan:[-4,-24],Geneva:[-26,10,'end']}
v.innerHTML=`<path class="rd" d="${d}"/><path class="ln" d="${d}"/>`+C.map(([n],i)=>`<circle cx="${P[i][0]}" cy="${P[i][1]}" r="9" fill="#fff"/><text x="${P[i][0]+T[n][0]}" y="${P[i][1]+T[n][1]}" text-anchor="${T[n][2]||'start'}">${n}</text>`).join('')+`<g id="mini" tabindex="0" role="slider" aria-label="Car on the route" aria-valuemin="0" aria-valuemax="100"><circle r="40" fill="transparent"/><g><rect x="-23" y="-13" width="46" height="26" rx="8" fill="#e2231a" stroke="#fff" stroke-width="3"/><rect x="-11" y="-9" width="9" height="18" rx="2" fill="#1e3b4d"/><rect x="5" y="-9.500" width="8" height="19" rx="2" fill="#1e3b4d"/></g></g>`
const path=v.querySelector('.rd'),len=path.getTotalLength(),mini=$('#mini'),pts=Array.from({length:401},(_,i)=>path.getPointAtLength(len*i/400));let s=0,held=false,touched=false
const put=i=>{s=Math.max(0,Math.min(400,i));const p=pts[Math.round(s)],q=pts[Math.min(400,Math.round(s)+2)],o=pts[Math.max(0,Math.round(s)-2)];mini.setAttribute('transform',`translate(${p.x} ${p.y})`);mini.lastChild.setAttribute('transform',`rotate(${Math.atan2(q.y-o.y,q.x-o.x)*180/Math.PI})`);let b=0,bd=1e9;P.forEach((c,k)=>{const e=Math.hypot(c[0]-p.x,c[1]-p.y);if(e<bd){bd=e;b=k}});$('#city').textContent=C[b][0];mini.setAttribute('aria-valuenow',Math.round(s/4));mini.setAttribute('aria-valuetext',C[b][0])};put(0)
const at=e=>{const m=v.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);let b=s,bd=1e9;for(let i=Math.max(0,Math.round(s)-45);i<=Math.min(400,s+45);i++){const e=Math.hypot(pts[i].x-p.x,pts[i].y-p.y)+Math.abs(i-s)*.25;if(e<bd){bd=e;b=i}}put(b)}
mini.onpointerdown=e=>{held=touched=true;mini.setPointerCapture(e.pointerId)};mini.onpointermove=e=>held&&at(e);mini.onpointerup=()=>held=false;mini.onkeydown=e=>{const k={ArrowRight:6,ArrowDown:6,ArrowLeft:-6,ArrowUp:-6}[e.key];if(k){touched=true;put(s+k);e.preventDefault()}}
let on=false;new IntersectionObserver(e=>on=e[0].isIntersecting,{threshold:.3}).observe(v);if(!calm)(function go(){if(on&&!touched)put(s>=400?0:s+.35);requestAnimationFrame(go)})()}
