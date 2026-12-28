import sys,subprocess,base64,json,time,os
from playwright.sync_api import sync_playwright
OUT='/home/claude/rebuilt/film/out';os.makedirs(OUT,exist_ok=True)
CLOCK="""(()=>{let now=1000;const q=new Map(),tm=new Map();let id=1;performance.now=()=>now;const D0=Date.now()-1000;Date.now=()=>D0+now;
window.requestAnimationFrame=f=>{q.set(++id,f);return id};window.cancelAnimationFrame=i=>q.delete(i);const rs=window.setTimeout;window.setTimeout=(f,ms=0,...a)=>{tm.set(++id,{at:now+ms,f,a});return id};window.clearTimeout=i=>tm.delete(i);
window.__adv=async ms=>{now+=ms;for(let k=0;k<6;k++){let n=0;for(const [i,x] of [...tm])if(x.at<=now){tm.delete(i);typeof x.f=='function'&&x.f(...x.a);n++;}await Promise.resolve();await new Promise(r=>{const c=new MessageChannel;c.port1.onmessage=r;c.port2.postMessage(0)});if(!n)break}const c=[...q.values()];q.clear();for(const f of c)f(now);for(const a of document.getAnimations()){a.pause();a.currentTime=(a.currentTime||0)+ms;if(a.currentTime>=a.effect.getComputedTiming().endTime)a.finish()}}
Element.prototype.scrollIntoView=function(){window.scrollTo({top:this.getBoundingClientRect().top+scrollY,behavior:'instant'})}})()"""
OVER="""([name,sub,prev,cur])=>{const s=document.createElement('style');s.textContent=`@font-face{font-family:"AB";font-weight:100 900;src:url(/node_modules/@fontsource-variable/anybody/files/anybody-latin-standard-normal.woff2)}#__p{position:fixed;right:30px;bottom:28px;z-index:9998;background:#ffe14a;color:#0d1560;border:6px solid #0d1560;padding:10px 26px 12px;text-align:center;font:600 22px/1.15 "Familjen Grotesk Variable",sans-serif;white-space:nowrap}#__p b{display:block;font:900 44px/1 "AB"}#__w{position:fixed;inset:0;width:100vw;height:100vh;z-index:9999;pointer-events:none}#__m{position:fixed;left:0;top:0;width:46px;z-index:10000;pointer-events:none;display:none}`;document.head.append(s)
if(name){const p=document.createElement('div');p.id='__p';p.innerHTML=`<b>${name}</b>${sub}`;document.body.append(p)}
document.fonts.load('900 44px AB');const m=document.createElement('div');m.id='__m';m.innerHTML='<svg viewBox="0 0 24 30"><path d="M2 2v22l6-5 4 9 4-2-4-8h8z" fill="#fff" stroke="#0d1560" stroke-width="2.200" stroke-linejoin="round"/></svg>';document.body.append(m);if(cur)addEventListener('pointermove',e=>{m.style.display='block';m.style.transform=`translate(${e.clientX}px,${e.clientY}px)`},true)
if(prev){const k=document.createElement('canvas');k.id='__w';k.width=1920;k.height=1080;document.body.append(k);const x=k.getContext('2d'),im=new Image;im.src=prev;window.__wipe=async u=>{await im.decode();x.clearRect(0,0,1920,1080);if(u>=1){k.remove();return}const T=120;for(let i=0;i<16;i++)for(let j=0;j<9;j++){const r=Math.sin(i*12.9+j*78.2)*43758.5,q=r-Math.floor(r),p=Math.max(0,Math.min(1,(u-(i/16*.45+q*.2))/.35));if(p>=1)continue;x.save();x.translate(i*T+60,j*T+60+p*p*520);x.rotate(p*(q-.5)*3);const z=1-p*.55;x.scale(z,z);x.drawImage(im,i*T,j*T,T,T,-60,-60,T+1,T+1);x.restore()}}}}"""
class Film:
    def __init__(s,b): s.b=b
    def scene(s,name,url,frames,act,plate=None,prev=None,cur=False,pre=None,speed=1,only=None,wipe=11):
        c=s.b.new_context(viewport={'width':1440,'height':810},device_scale_factor=4/3);g=c.new_page();g.set_default_timeout(180000);g.on('pageerror',lambda e:print(name,'ERR',e));g.add_init_script(CLOCK)
        g.goto('http://localhost:5199'+url,wait_until='load')
        for _ in range(400):
            if g.evaluate("async()=>{await __adv(16);return document.documentElement.dataset.ready||0}"):break
            time.sleep(.05)
        P=base64.b64encode(open(prev,'rb').read()).decode() if prev else None
        g.evaluate(OVER,[plate[0] if plate else '',plate[1] if plate else '', 'data:image/jpeg;base64,'+P if P else None,cur])
        if pre: pre(g)
        t0=time.time();tmp=f'{OUT}/{name}.tmp.mp4'
        ff=None if only else subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-video_track_timescale','30000',tmp],stdin=subprocess.PIPE)
        for f in range(frames):
            act(g,f)
            g.evaluate('ms=>__adv(ms)',1000/30*(speed(f) if callable(speed) else speed))
            if prev and f<=wipe: g.evaluate('u=>__wipe(u)',f/wipe)
            if only is None or f in only:
                j=g.screenshot(type='jpeg',quality=93,timeout=180000)
                if ff: ff.stdin.write(j)
                else: open(f'/tmp/t_{name}_{f}.jpg','wb').write(j)
        if ff:
            open(f'{OUT}/{name}.jpg','wb').write(j);ff.stdin.close();assert ff.wait()==0;os.rename(tmp,f'{OUT}/{name}.mp4')
        print(name,round(time.time()-t0,1),'s',flush=True);c.close()
CA='9gwTegFJJErDpWJKjPfLr2g2zrE3nL1v5zpwbtsk3c6P'
def main(which,only=None):
    with sync_playwright() as p:
        F=Film(p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']))
        pv=lambda n:f'{OUT}/{n}.jpg' if os.path.exists(f'{OUT}/{n}.jpg') else None
        S={}
        S['hook']=lambda:F.scene('hook','/film/card.html',150,lambda g,f:g.evaluate('t=>hook(t)',f/30*.8),pre=lambda g:[(g.evaluate('()=>hook(0)'),g.wait_for_timeout(200) if 0 else time.sleep(.3),g.screenshot()) for _ in range(2)],only=only)
        def b_act(g,f):
            if f==0: g.mouse.move(760,330)
            if f<8: g.mouse.move(760+f*32,330-f*22)
            if f==8: g.mouse.click(1010,160)
            if f==12: g.fill('#ca','8Ki8DpuWNxu9VsS3kQbarsCWMcFGWkzzA8pUPto9zBd5')
            if 14<=f<22: g.mouse.move(1010+(f-13)*36,160)
            if f==23: g.evaluate("()=>{__pv('lockin',0);document.querySelector('#build').scrollIntoView();scrollBy(0,20)}")
            if f==26: g.evaluate("()=>document.querySelector('#__m').remove()")
        S['build']=lambda:F.scene('build','/',150,b_act,prev=pv('hook'),cur=True,speed=lambda f:1 if f<24 else 2.4,only=only)
        def u_pre(g):
            g.evaluate("()=>{__set(true);document.querySelector('.dash').hidden=true;Object.assign(__st,{x:2.6,z:19,h:Math.PI/2,v:12});let n=0;for(let i=0;n<__cones.length;i++)for(let j=0;j<=i&&n<__cones.length;j++)__cones[n++].g.position.set(2.6+(j-i/2)*.85,0,6-i*.8)}")
            for _ in range(20): g.evaluate("()=>{const s=__st;s.z=19;s.v=12;return __adv(33)}")
        S['usedcar']=lambda:F.scene('usedcar','/usedcar/',75,lambda g,f:g.evaluate("f=>{if(f<34)__st.v=11.5;if(f==34){__key.right=1;__key.down=1}if(f==56)__key.down=0}",f),('USEDCAR','99.8% below its highest price'),pv('build'),pre=u_pre,only=only)
        def g_act(g,f):
            if f==0: g.mouse.move(730,430)
            if f==6: g.mouse.down()
            if 6<f<=22: g.mouse.move(730+(f-6)*14,430-(f-6)*7)
            if f==24: g.mouse.up()
            for a,k in((26,1),(40,2),(52,3)):
                if f==a: g.evaluate("k=>document.querySelectorAll('.fl button')[k].click()",k)
        S['gummy']=lambda:F.scene('gummy','/gummy/',75,g_act,('GUMMY','99.9% below its highest price'),pv('usedcar'),cur=True,pre=lambda g:g.evaluate("()=>document.querySelector('.ui').style.opacity=0"),only=only)
        def l_act(g,f):
            if f==0: g.mouse.move(720,545)
            if f==6: g.mouse.down()
        S['lockin']=lambda:F.scene('lockin','/lockin/',75,l_act,('LOCKIN','99.4% below its highest price'),pv('gummy'),cur=True,speed=lambda f:1.4 if f<36 else 3.2,only=only)
        S['manifest']=lambda:F.scene('manifest','/manifest/',75,lambda g,f:g.evaluate("()=>{const w=document.querySelector('#w');w.value='It came back';document.querySelector('#f').requestSubmit()}") if f==4 else None,('MANIFEST','99.7% below its highest price'),pv('lockin'),pre=lambda g:[g.evaluate("()=>document.querySelector('form').style.opacity=0")]+[g.evaluate('()=>__adv(33)') for _ in range(5)],speed=1.35,only=only)
        def f_pre(g):
            g.B=g.evaluate("()=>{const r=document.querySelector('.has').getBoundingClientRect(),q=document.querySelector('.has .lid').getBoundingClientRect();return [q.x+q.width/2,q.y+q.height+50]}")
            g.mouse.move(180,300)
            for _ in range(25): g.evaluate('()=>__adv(33)')
        def f_act(g,f):
            if f<=24: u=min(1,f/22);u=u*u*(3-2*u);g.mouse.move(180+(g.B[0]-180)*u,300+(g.B[1]-300)*u-90*__import__('math').sin(u*3.14))
            if f==28: g.mouse.click(*g.B)
        S['fred']=lambda:F.scene('fred','/fred/',75,f_act,('FRED','99.9% below its highest price'),pv('manifest'),cur=True,pre=f_pre,only=only)
        def s_act(g,f):
            if f==0: g.mouse.move(720,330)
            if f==4: g.mouse.down()
            if 4<f<=26: u=(f-4)/22;u=u*u*(3-2*u);g.mouse.move(720-430*u,330+30*u)
            if 34<f<60: g.mouse.move(290+(f-34)*30,360-(f-34)*5)
            if f==32: g.mouse.up()
        S['shoggoth']=lambda:F.scene('shoggoth','/shoggoth/',75,s_act,('SHOGGOTH','99.7% below its highest price'),pv('fred'),cur=True,pre=lambda g:[g.evaluate('()=>__adv(33)') for _ in range(10)],speed=1.25,only=only)
        S['end']=lambda:F.scene('end','/film/card.html',150,lambda g,f:g.evaluate('t=>end(t)',f/30),prev=pv('shoggoth'),only=only)
        for w in which: S[w]()
if __name__=='__main__':
    a=sys.argv[1].split(',');main(a,[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None)
