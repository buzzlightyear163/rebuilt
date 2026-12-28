import * as THREE from 'three'
// A generic early-2000s compact sedan, built from two lofted shells. No badges.
const L2=2.2, W=.85
const lerp=(a,b,t)=>a+(b-a)*t
function prof(pts,x){ if(x<=pts[0][0])return pts[0][1]; for(let i=1;i<pts.length;i++) if(x<=pts[i][0]){const [a,b]=[pts[i-1],pts[i]];let t=(x-a[0])/(b[0]-a[0]);t=t*t*(3-2*t);return lerp(a[1],b[1],t)} return pts.at(-1)[1] }
const TOP=[[-2.2,.9],[-1.75,.965],[-.6,.95],[.9,.92],[1.55,.83],[2.2,.68]]
const ROOF=[[-1.62,.9],[-.72,1.385],[-.25,1.43],[.2,1.39],[1.08,.88]]
const sp=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e)
function bodyPt(u,t){
  const q=2*u-1,x=L2*Math.sign(q)*(1-Math.pow(1-Math.abs(q),2.5)), k=Math.abs(x/L2)
  const cw=Math.pow(Math.max(0,1-Math.pow(k,6)),.3), ch=Math.pow(Math.max(0,1-Math.pow(k,16)),.3)
  const yb=.2+.1*Math.pow(k,8), yt=prof(TOP,x), ym=(yb+yt)/2, h=(yt-yb)/2*(.35+.65*ch)*(ch>0?1:0)
  const a=Math.PI*2*t-Math.PI/2, y=ym+h*sp(Math.sin(a),.36)
  const z=W*cw*sp(Math.cos(a),.3)*(1-(y>.58?.16:.045)*(y-.58)*(y-.58)/.12)
  return [x,y,z]
}
function cabPt(u,t){
  let x=lerp(-1.62,1.08,u); const X0=x,top=prof(ROOF,x), h=Math.max(.001,top-.86)
  const a=Math.PI*t, q=Math.pow(Math.sin(a),.34), y=.86+h*q
  const wz=lerp(.775,.555,(y-.86)/.57)*(.93+.07*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,u))),.4))
  const n=sp(Math.cos(a),.36), z=wz*n
  x-= (x>0?1:-1)*.2*z*z*Math.min(1,Math.abs(x)); return [x,y,z,X0,top]
}
function loft(fn,nu,nt,closed){
  const p=[],aq=[],ix=[]
  for(let i=0;i<=nu;i++)for(let j=0;j<=nt;j++){const q=fn(i/nu,j/nt);p.push(q[0],q[1],q[2]);aq.push(q[3]??0,q[4]??0)}
  for(let i=0;i<nu;i++)for(let j=0;j<nt;j++){const a=i*(nt+1)+j,b=a+nt+1;ix.push(a,a+1,b,b,a+1,b+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aq',new THREE.Float32BufferAttribute(aq,2));g.setIndex(ix);g.computeVertexNormals()
  if(closed){const n=g.attributes.normal;for(let i=0;i<=nu;i++){const a=i*(nt+1),b=a+nt;const v=new THREE.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}}
  return g
}
const HEAD=`varying vec3 vP;varying vec2 vQ;uniform float uCab;
float B(float d){return clamp(.5-d/max(fwidth(d),1e-4),0.,1.);}
float rc(vec2 p,vec2 a,vec2 b){vec2 c=(a+b)*.5,h=(b-a)*.5,q=abs(p-c)-h;return max(q.x,q.y);}
float rr(vec2 p,vec2 a,vec2 b,float r){vec2 c=(a+b)*.5,h=(b-a)*.5-r,q=abs(p-c)-h;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void put(inout vec3 c,inout float r,vec3 k,float q,float m){c=mix(c,k,m);r=mix(r,q,m);}
void carPaint(inout vec3 c,inout float r){
 vec3 P=c,LN=c*.18,DK=vec3(.013,.015,.02),GL=vec3(.018,.034,.05);float x=vP.x,y=vP.y,az=abs(vP.z);
 if(uCab<.5){
  float side=B(.70-az);
  put(c,r,LN,.6,B(abs(x-1.02)-.006)*B(.8-y)*B(az-.71));put(c,r,LN,.6,B(abs(x+1.66)-.006)*B(.8-y)*B(az-.71));
  float d=min(abs(x-.82),min(abs(x+.17),abs(x+1.06-.28*max(0.,.62-y)/.3)))-.005;put(c,r,LN,.6,side*B(d)*B(.32-y));
  put(c,r,DK,.6,side*B(rr(vec2(x,y),vec2(-1.8,.53),vec2(1.86,.565),.015)));
  put(c,r,vec3(.86,.9,.88),.08,B(1.6-x)*B(rr(vec2(az,y),vec2(.42,.565),vec2(1.,.695),.03)));
  put(c,r,vec3(.9,.27,.02),.12,B(1.6-x)*B(rr(vec2(az,y),vec2(.745,.565),vec2(1.,.695),.02)));
  put(c,r,DK,.4,B(1.8-x)*B(rr(vec2(az,y),vec2(-1.,.59),vec2(.36,.665),.03)));
  put(c,r,DK,.7,B(1.8-x)*B(rr(vec2(az,y),vec2(-1.,.32),vec2(.62,.405),.03)));
  put(c,r,vec3(.55,.012,.015),.12,B(x+1.6)*B(rr(vec2(az,y),vec2(.44,.70),vec2(1.,.86),.03)));
  put(c,r,vec3(.85,.85,.82),.12,B(x+1.6)*B(rr(vec2(az,y),vec2(.44,.645),vec2(1.,.695),.02)));
  put(c,r,LN,.6,B(x+1.8)*B(abs(y-.57)-.005));
  put(c,r,DK,.7,B(y-.275));
  float a=min(length(vec2(x-1.33,y-.33)),length(vec2(x+1.28,y-.33)));
  put(c,r,LN,.6,side*B(a-.392));put(c,r,vec3(.004),1.,side*B(a-.378));
 }else{
  float X=vQ.x,top=vQ.y,w=mix(.775,.555,(y-.86)/.57),n=az/w;
  float s=B(.9-n),e=rc(vec2(X,y),vec2(-1.36,.925),vec2(.86,2.));e=max(e,y-top+.045);
  put(c,r,DK,.5,s*B(e));float g=rc(vec2(X,y),vec2(-1.33,.945),vec2(.82,2.));g=max(max(g,y-top+.062),max(.032-abs(X+.17),.018-abs(X+1.02)));put(c,r,GL,.05,s*B(g));
  float f=B(n-.86);put(c,r,DK,.5,f*B(.9-y)*max(B(.20-X),B(X+.70)));f=B(n-.83);put(c,r,GL,.04,f*B(.915-y)*max(B(.235-X),B(X+.735)));
 }}`
let gB,gC
export function makeCar(color='#b9cdbd',hi=true){
  const g=new THREE.Group()
  gB??=loft(bodyPt,170,112,true); gC??=loft(cabPt,80,64,false)
  const mk=(geo,cab)=>{const mt=new THREE.MeshPhysicalMaterial({color,roughness:.32,metalness:.05,clearcoat:.8,clearcoatRoughness:.08,side:THREE.DoubleSide});
    mt.onBeforeCompile=o=>{o.uniforms.uCab={value:cab};o.vertexShader=o.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aq;varying vec3 vP;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vQ=aq;')
      o.fragmentShader=o.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD).replace('#include <color_fragment>','#include <color_fragment>\nfloat pr=roughness;carPaint(diffuseColor.rgb,pr);').replace('#include <roughnessmap_fragment>','float roughnessFactor=pr;')}
    const m=new THREE.Mesh(geo,mt);m.castShadow=m.receiveShadow=true;return m}
  const shell=new THREE.Group();shell.add(mk(gB,0),mk(gC,1));g.add(shell)
  const dk=new THREE.MeshStandardMaterial({color:'#1b1d22',roughness:.85}),chr=new THREE.MeshStandardMaterial({color:'#cfd5d8',roughness:.3,metalness:.55}),pm=new THREE.MeshPhysicalMaterial({color,roughness:.3,clearcoat:.7})
  const add=(geo,mat,x,y,z,p=shell)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
  for(const s of [1,-1]){ for(const x of [.02,-.86]) add(new THREE.CapsuleGeometry(.017,.13,4,10),dk,x,.79,s*.835).rotation.z=Math.PI/2
    const m=add(new THREE.SphereGeometry(.1,20,14),pm,.76,1.0,s*.84);m.scale.set(.6,.72,1.05);const k=add(new THREE.CylinderGeometry(.03,.04,.16,10),pm,.78,.96,s*.745);k.rotation.x=s*1.2 }
  const pc=document.createElement('canvas');pc.width=512;pc.height=128;const c=pc.getContext('2d');c.fillStyle='#ffd21f';c.fillRect(0,0,512,128);c.fillStyle='#15171c';c.font='700 100px "Barlow Condensed"';c.textAlign='center';c.textBaseline='middle';c.fillText('GNTLY 2001',256,70)
  const pt=new THREE.CanvasTexture(pc);pt.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.MeshStandardMaterial({map:pt,roughness:.5})
  add(new THREE.PlaneGeometry(.5,.125),pl,2.215,.49,0).rotation.y=Math.PI/2; add(new THREE.PlaneGeometry(.5,.125),pl,-2.215,.72,0).rotation.y=-Math.PI/2
  g.wheels=[];g.steer=[]
  for(const x of [1.33,-1.28])for(const s of [1,-1]){const st=new THREE.Group();st.position.set(x,.31,s*.745);const w=new THREE.Group();st.add(w);g.add(st);g.wheels.push(w);if(x>0)g.steer.push(st)
    add(new THREE.TorusGeometry(.232,.082,16,40),dk,0,0,0,w).scale.z=1.25
    const r=add(new THREE.CylinderGeometry(.215,.215,.13,36),chr,0,0,0,w);r.rotation.x=Math.PI/2
    for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=add(new THREE.CapsuleGeometry(.021,.045,3,8),dk,Math.cos(a)*.145,Math.sin(a)*.145,s*.067,w);b.rotation.z=a+Math.PI/2;b.scale.z=.25}
    const hub=add(new THREE.CylinderGeometry(.05,.05,.02,20),chr,0,0,s*.075,w);hub.rotation.x=Math.PI/2 }
  g.shell=shell; return g
}
