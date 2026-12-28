import '@fontsource/bagel-fat-one';import '@fontsource-variable/nunito';import '../src/show.css';import './style.css';import {show,calm,still,ready} from '../src/show.js'
show('gummy','Highest price from CoinMarketCap. ')
const cv=document.querySelector('#c'),g=cv.getContext('webgl',{antialias:false,alpha:false}),F=[{bg:[1,.56,.68],a:[.12,2.6,1.7],ink:'#4a0620',bar:'#4a0620'},{bg:[.80,.93,.42],a:[1.9,.18,2.6],ink:'#12360b',bar:'#12360b'},{bg:[1,.80,.36],a:[.08,1.0,3.4],ink:'#4d1d00',bar:'#4d1d00'},{bg:[.60,.80,1],a:[2.5,1.25,.16],ink:'#0a1c56',bar:'#0a1c56'}]
const FS=`precision highp float;uniform vec2 R;uniform float T;uniform vec2 rot,bend;uniform float sq;uniform vec3 bg,ab;uniform sampler2D tx;uniform float sc;uniform vec2 ctr;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float el(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
mat3 M;
float map(vec3 p){float h=p.y+1.15;p.xz-=bend*h*h*.22;p.y=(h)/(1.+sq)-1.15;p.xz*=1.+sq*.45;p=M*p;float x=abs(p.x);vec3 q=vec3(x,p.yz);
 float d=el(p-vec3(0,-.42,0),vec3(.6,.68,.47));d=smin(d,length(p-vec3(0,.5,.02))-.47,.1);d=smin(d,length(q-vec3(.33,.9,.0))-.17,.08);d=max(d,-(length(q-vec3(.34,.92,.2))-.1));
 d=smin(d,el(p-vec3(0,.4,.42),vec3(.2,.15,.14)),.06);d=smin(d,cap(q,vec3(.48,-.08,.2),vec3(.3,-.2,.5),.145),.07);d=smin(d,cap(q,vec3(.4,-.9,.1),vec3(.4,-.93,.5),.2),.07);
 d=smin(d,length(q-vec3(.4,-.88,.66))-.13,.05);d=max(d,-(length(q-vec3(.16,.6,.47))-.055));d=smin(d,length(p-vec3(0,.45,.57))-.045,.02);return d*.8;}
vec3 nor(vec3 p){vec2 e=vec2(.004,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float box(vec3 d){float a=smoothstep(.25,.5,d.y)*smoothstep(.95,.7,d.y)*smoothstep(.55,.3,abs(d.x+.45))*step(0.,d.z);float b=smoothstep(.12,.04,abs(d.x-.78))*smoothstep(.7,.4,abs(d.y-.1))*step(-.2,d.z);return a*1.1+b*.8;}
void main(){vec2 U=gl_FragCoord.xy/R;vec2 uv=(gl_FragCoord.xy-R*ctr)/R.y*sc;float c1=cos(rot.x),s1=sin(rot.x),c2=cos(rot.y),s2=sin(rot.y);M=mat3(c1,0,s1,0,1,0,-s1,0,c1)*mat3(1,0,0,0,c2,-s2,0,s2,c2);
 vec3 ro=vec3(0,.12,6.),rd=normalize(vec3(uv,-3.05));vec3 col=texture2D(tx,U).rgb;
 // floor glow and shadow
 float f=(-1.17-ro.y)/rd.y;if(rd.y<0.){vec3 q=ro+rd*f;vec2 e=(q.xz-vec2(.12+bend.x*.2,-.25))/vec2(1.,.62);float s=exp(-dot(e,e)*1.5);vec3 tint=exp(-ab*.8);col=mix(col,col*mix(vec3(.52),tint,.75),s*.95*smoothstep(-30.,-2.,q.z));vec2 k=(q.xz-vec2(.25,.35))/vec2(.55,.3);col+=tint*.35*exp(-dot(k,k)*2.);}
 float t=3.6,m=1e3,d;for(int i=0;i<72;i++){d=map(ro+rd*t);m=min(m,d/t);if(d<.0012||t>8.5)break;t+=d;}
 float px=1.6*sc/R.y/3.05;float cov=d<.0016?1.:smoothstep(px,0.,m);
 if(cov>0.&&t<8.6||d<.0016){if(d<.0016){vec3 p=ro+rd*t,n=nor(p);float fr=pow(1.-max(dot(n,-rd),0.),4.);vec3 r=refract(rd,n,.70);float th=.04;for(int i=0;i<30;i++){float q=-map(p+r*th);if(q<.0015&&th>.08)break;th+=max(q,.014);}
  vec3 pe=p+r*th,ne=-nor(pe);vec3 o=refract(r,ne,1.38);if(dot(o,o)<.01)o=reflect(r,ne);vec2 su=clamp(U+vec2(o.x*R.y/R.x,o.y)*.30+ (pe.xy-p.xy)*vec2(R.y/R.x,1.)*.08,0.,1.);vec3 back=texture2D(tx,su).rgb*1.06+box(o)*.35+.28*max(0.,-ne.y)*vec3(1.);
  vec3 tr=exp(-ab*th*1.05);vec3 j=back*tr;j+=exp(-ab*.45)*.30*exp(-th*1.1);float top=.5+.5*n.y;j+=exp(-ab*.7)*.22*top;j=mix(j,vec3(1.),fr*.5);vec3 rf=reflect(rd,n);j+=box(rf)*.75;col=mix(col,j,1.);}}
 col=pow(max(col,0.),vec3(.98));gl_FragColor=vec4(col,1.);}`
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P)
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');g.vertexAttribPointer(g.getAttribLocation(P,'a'),2,g.FLOAT,false,0,0)
const u=n=>g.getUniformLocation(P,n),L={};for(const n of ['R','T','rot','bend','sq','bg','ab','sc','ctr'])L[n]=u(n);const tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);for(const [a,b] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true)
await document.fonts.load('100px "Bagel Fat One"').catch(()=>{})
let fl=0,cur=F[0].bg.slice(),ca=F[0].a.slice(),W,H,q=1
const tc=document.createElement('canvas');function back(){const x=tc.getContext('2d');tc.width=W;tc.height=H;x.fillStyle=`rgb(${cur.map(v=>v*255)})`;x.fillRect(0,0,W,H);x.fillStyle='#fff';x.textAlign='center';const nar=W/H<.85;if(nar){const s=W*.31;x.font=`${s}px "Bagel Fat One"`;x.fillText('Still',W/2,H*.05+s*.8);x.fillText('chewy.',W/2,H*.05+s*1.68)}else{const s=Math.min(W*.145,H*.5);x.font=`${s}px "Bagel Fat One"`;x.fillText('Still',W/2-s*2.27,H*.42+s*.36);x.fillText('chewy.',W/2+s*2.02,H*.42+s*.36)}g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,tc)}
function size(){const d=Math.min(devicePixelRatio,1.5)*q;W=cv.width=Math.round(cv.clientWidth*d);H=cv.height=Math.round(cv.clientHeight*d);back()}addEventListener('resize',size);size()
const s={x:0,vx:0,z:0,sq:0,vs:0,ry:-.32,rx:.05};let drag=null
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];if(e.pointerType!='touch')cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(drag){s.tx=(e.clientX-drag[0])/220;s.ts=-(e.clientY-drag[1])/420}else s.look=(e.clientX/innerWidth-.5)*.9};cv.onpointerup=cv.onpointercancel=()=>{drag=null}
for(const b of document.querySelectorAll('.fl button'))b.onclick=()=>{fl=+b.dataset.f;document.querySelectorAll('.fl button').forEach(x=>x.setAttribute('aria-pressed',x==b));s.vs=4;const r=document.documentElement.style;r.setProperty('--ink',F[fl].ink);r.setProperty('--bar',F[fl].bar);r.setProperty('--bg',`rgb(${F[fl].bg.map(v=>v*255)})`)}
function frame(t,dt){if(drag){s.x+=(Math.max(-1.1,Math.min(1.1,s.tx||0))-s.x)*Math.min(1,dt*14);s.sq+=(Math.max(-.42,Math.min(.5,s.ts||0))-s.sq)*Math.min(1,dt*14);s.vx=s.vs=0}else{s.vx+=(-150*s.x-4.2*s.vx)*dt;s.x+=s.vx*dt;s.vs+=(-190*s.sq-5*s.vs)*dt;s.sq+=s.vs*dt}
 s.ry+=((-.3+(s.look||0))-s.ry)*Math.min(1,dt*3);let ch=0;for(let i=0;i<3;i++){const a=F[fl].bg[i]-cur[i];if(Math.abs(a)>.002){cur[i]+=a*Math.min(1,dt*7);ch=1}ca[i]+=(F[fl].a[i]-ca[i])*Math.min(1,dt*7)}if(ch)back()
 const nar=W/H<.85;g.viewport(0,0,W,H);g.uniform2f(L.R,W,H);g.uniform1f(L.T,t);g.uniform2f(L.rot,s.ry,.1);g.uniform2f(L.bend,s.x+(calm?0:Math.sin(t*1.3)*.025),0);g.uniform1f(L.sq,s.sq+(calm?0:Math.sin(t*2)*.012));g.uniform3fv(L.bg,cur);g.uniform3fv(L.ab,ca);g.uniform1f(L.sc,nar?1.95:1.4);g.uniform2f(L.ctr,.5,nar?.44:.535);g.drawArrays(g.TRIANGLES,0,3)}
window.__shot=()=>{frame(1,.01)}
let last=0,vis=true,n=0,acc=0;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);if(!still)requestAnimationFrame(function go(t){const dt=Math.min(.04,(t-last)/1000||.016);if(vis&&last){acc+=t-last;if(++n==40){if(acc/40>30&&q>.5){q*=.75;size()}n=acc=0}}last=t;if(vis)frame(t/1000,dt);requestAnimationFrame(go)})
ready()
