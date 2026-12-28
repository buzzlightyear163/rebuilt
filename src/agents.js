// Four workers, drawn in code. Each is the tool it works with. Origin: feet centre. Height about 100 units.
const INK='#0d1560',W='#fff'
const pill=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)}
const ink=(c,f)=>{c.fillStyle=f;c.fill();c.stroke()}
function legs(c,ph,mv,y=-26){c.lineWidth=7;for(const s of [0,1]){const a=Math.sin(ph+s*Math.PI)*mv,x=s?9:-9,l=Math.max(0,Math.cos(ph+s*Math.PI))*9*mv;c.beginPath();c.moveTo(x,y);c.lineTo(x+a*11,-4-l);c.lineTo(x+a*11-9,-4-l);c.stroke()}c.lineWidth=4}
function eyes(c,x,y,look,bl,g=15,r=7){for(const s of [-1,1]){c.beginPath();c.ellipse(x+s*g/2*1.05,y,r,bl?1:r*1.15,0,0,7);c.fillStyle=W;c.fill();if(!bl){c.beginPath();c.arc(x+s*g/2*1.05+look*2.6,y+1,r*.48,0,7);c.fillStyle=INK;c.fill()}}}
function arm(c,x,y,hx,hy){c.lineWidth=7;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+hx)/2,(y+hy)/2+9,hx,hy);c.stroke();c.lineWidth=4}
export function agent(c,kind,x,y,k,{ph=0,mv=0,dir=-1,t=0,work=1}={}){
  c.save();c.translate(x,y);c.scale(-dir*k,k);c.strokeStyle=INK;c.lineWidth=4;c.lineCap=c.lineJoin='round'
  const bob=-Math.abs(Math.sin(ph))*5*mv-(1-mv)*(Math.sin(t*2+kind.length)*1.2+1),bl=((t*.7+kind.length*.37)%2.6)<.09,lean=-.1*mv
  if(kind!='designer')legs(c,ph,mv)
  c.translate(0,bob);c.rotate(lean)
  if(kind=='reader'){ // a magnifier that walks
    pill(c,-13,-52,26,28,8);ink(c,'#ff5a36');c.beginPath();c.arc(-3,-78,31,0,7);ink(c,'#ff5a36');c.beginPath();c.arc(-3,-78,23,0,7);ink(c,'#d9f6ff')
    const lx=-7+Math.sin(t*1.7)*4;if(bl){c.beginPath();c.moveTo(-18,-78);c.lineTo(12,-78);c.stroke()}else{c.beginPath();c.arc(lx,-77,11,0,7);c.fillStyle=INK;c.fill();c.beginPath();c.arc(lx-4,-81,3.6,0,7);c.fillStyle=W;c.fill()}
    c.beginPath();c.arc(-3,-78,17,3.7,4.5);c.strokeStyle='#fff';c.stroke();c.strokeStyle=INK
    arm(c,10,-42,24,-34);arm(c,-10,-42,-26,-46+Math.sin(ph)*4)
  }else if(kind=='writer'){ // a pencil
    pill(c,-19,-82,38,60,5);ink(c,'#ffd21f');c.beginPath();c.moveTo(-19,-80);c.lineTo(0,-116);c.lineTo(19,-80);c.closePath();ink(c,'#ffe9c9');c.beginPath();c.moveTo(-7,-103);c.lineTo(0,-116);c.lineTo(7,-103);c.closePath();c.fillStyle=INK;c.fill()
    pill(c,-19,-32,38,10,3);ink(c,'#ff7fb0');eyes(c,-3,-64,-1,bl);c.beginPath();c.arc(-4,-50,5,.2,2.9);c.stroke()
    arm(c,17,-46,30,-52);c.save();c.translate(-26,-44);c.rotate(-.12);pill(c,-15,-13,28,30,2);ink(c,W);c.lineWidth=3;const n=(t*2.2)%4;for(let i=0;i<3;i++){const q=Math.min(1,Math.max(0,n-i));if(q){c.beginPath();c.moveTo(-9,-5+i*7);c.lineTo(-9+q*16,-5+i*7);c.stroke()}}c.restore()
  }else if(kind=='builder'){ // a brick with a hammer
    pill(c,-27,-72,54,50,7);ink(c,'#12b886');for(const s of [-1,1]){pill(c,s*13-9,-81,18,11,4);ink(c,'#12b886')}
    eyes(c,-6,-52,-1,bl,18,8);c.beginPath();c.moveTo(-13,-35);c.lineTo(1,-35);c.stroke();arm(c,24,-44,34,-34)
    const a=work?-.5-Math.abs(Math.sin(t*6))*1.15:-.6;c.save();c.translate(-25,-44);c.rotate(-a-1.5);c.lineWidth=7;c.beginPath();c.moveTo(0,0);c.lineTo(0,-40);c.stroke();c.lineWidth=4;pill(c,-15,-52,30,17,4);ink(c,'#dfe5ea');c.restore()
  }else{ // a paint roller
    legs(c,1.3,.35,-20);pill(c,-12,-62,24,42,9);ink(c,'#8a5cf6');pill(c,-36,-94,72,34,13);ink(c,'#8fdcff');pill(c,-36,-94,72,15,8);ink(c,'#ff9ec4')
    eyes(c,-6,-70,-1,bl,18,7);c.beginPath();c.arc(-6,-47,5,.1,3);c.stroke();arm(c,11,-44,26,-56)
    const s=Math.sin(t*3.2)*9;arm(c,-11,-44,-28,-44+s);c.lineWidth=5;c.beginPath();c.moveTo(-28,-44+s);c.lineTo(-44,-46+s);c.stroke();c.lineWidth=4;pill(c,-56,-62+s,13,32,5);ink(c,'#ffd21f')
  }
  c.restore()
}
