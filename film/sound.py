import numpy as np,wave
SR=44100;L=int(30*SR);mix=np.zeros((L,2));B=.625;rng=np.random.default_rng(4)
def add(t,s,g=1,pan=0):
    i=int(t*SR);
    if i<0 or i>=L:return
    s=s[:L-i];mix[i:i+len(s),0]+=s*g*min(1,1-pan);mix[i:i+len(s),1]+=s*g*min(1,1+pan)
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def lp(x,f):
    X=np.fft.rfft(x);w=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(w/f)**4),len(x))
def hp(x,f): return x-lp(x,f)
def kick(): t=T(.32);return np.sin(2*np.pi*(48*t+ 9*(1-np.exp(-t*26))))*np.exp(-t*11)
def clap(): t=T(.22);n=hp(lp(rng.standard_normal(len(t)),6500),900);e=sum(np.where(t>=d,np.exp(-(t-d)*(90 if d<.02 else 24)),0) for d in(0,.011,.022));return n*e*.55
def hat(d=.05): t=T(d*2.5);return hp(rng.standard_normal(len(t)),7500)*np.exp(-t/d*1.6)
def mar(m,d=.5): t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*8)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*26)+.12*np.sin(2*np.pi*f*9.5*t)*np.exp(-t*60))*np.minimum(1,t*600)
def bass(m,d): t=T(d);f=hz(m);s=np.sin(2*np.pi*f*t)+.4*np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*7);return lp(s,700)*np.minimum(1,t*300)*np.minimum(1,(d-t)*60)
def pad(ms,d): t=T(d);s=sum(((f*t+p)%1-.5) for m in ms for f,p in((hz(m)*.997,.1),(hz(m)*1.004,.6)));return lp(s,1400)*np.minimum(1,t*9)*np.minimum(1,(d-t)*7)*.13
def knock(p=1,d=.12): t=T(d);return (np.sin(2*np.pi*420*p*t)*np.exp(-t*55)+.6*np.sin(2*np.pi*1130*p*t)*np.exp(-t*90)+.25*rng.standard_normal(len(t))*np.exp(-t*200))
def whoosh(d,up=1): t=T(d);n=rng.standard_normal(len(t));a=lp(n,900);b=hp(lp(n,5000),900);u=t/d;u=u if up else 1-u;return (a*(1-u)*2.2+b*u)*np.sin(np.pi*t/d)**2*.6
def tone(f0,f1,d,k=6): t=T(d);f=f0+(f1-f0)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*k)*np.minimum(1,t*200)
def boom(): t=T(1.1);return np.sin(2*np.pi*(42*t+7*(1-np.exp(-t*14))))*np.exp(-t*4)+lp(rng.standard_normal(len(t)),500)*np.exp(-t*9)*1.2
def tiles(t0,n=16,g=.22):
    add(t0-.05,whoosh(.42),.34)
    for i in range(n): add(t0+i*.021,knock(.8+rng.random()*1.1),g*(1-i/n*.5),rng.random()*1.2-.6)
# 1: coins die
for i in range(79):
    t=(.35+i/79*1.15)/.8;add(t,knock(1.9-i/79*1.25,.09),.16+.1*i/79,rng.random()*1.4-.7)
add(0,pad([45,52],2.6),.8);add(1.85,tone(98,49,.7,3),.5)
add(2.46,whoosh(1.0,0),.8);add(2.55,boom(),.55)
for i in range(26): add(2.9+i*.035+rng.random()*.03,knock(.5+rng.random()*.5),.13,rng.random()-.5)
add(3.62,boom(),.5);add(3.62,mar(72)+mar(76)+mar(79),.3)
for i in range(9): add(3.72+i*.115,knock(2.4+.3*(i%2),.05),.2*(1-i*.07))
# 2-end: groove from 5 s
CH=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67])];sw=.028
mel=[[(0,79),(.75,76),(1.5,72),(2,74),(2.75,76),(3.25,79)],[(0,81),(.75,79),(1.5,76),(2.25,72),(3,76)],[(0,77),(.5,81),(1.25,84),(2,81),(2.75,79),(3.5,77)],[(0,79),(.75,83),(1.5,86),(2.25,83),(3,79),(3.5,74)]]
for bar in range(2,10):
    t0=bar*4*B;r,ch=CH[(bar-2)%4];lite=bar<4;hush=bar==6
    for b in range(4):
        tb=t0+b*B
        if not(hush and b>=2):
            if b in(0,2): add(tb,kick(),.85)
            if b==2 and not lite: add(tb+B*.5+sw,kick(),.5)
            if b in(1,3): add(tb,clap(),.42 if not lite else .22)
        for q in range(4):
            if not(hush and b>=2): add(tb+q*B/4+(sw if q%2 else 0),hat(.028 if q!=2 else .07),(.07 if q%2 else .1)*(.6 if lite else 1),.25)
    if bar<9:
        for st,d in((0,.42),(.75,.2),(1.5,.3),(2.5,.3),(3.25,.2)):
            if not(hush and st>=2): add(t0+st*B,bass(r-(12 if r>44 else 0)+(12 if st in(.75,3.25) else 0),d),.34)
        add(t0,pad(ch,4*B),.5 if not hush else .3)
        for st,m in mel[(bar-2)%4]:
            if hush and st>=1.9:continue
            add(t0+st*B+(sw if (st*4)%2 else 0),mar(m),.34 if not lite else .24,-.2);
            if not lite: add(t0+st*B+B*.75,mar(m),.09,.6)
F=lambda s,f:s+f/30
# build scene
tiles(5,14);add(F(5,8),knock(3,.05),.3)
for i in range(7): add(F(5,12)+i*.02,knock(3.2+rng.random(),.03),.14)
add(F(5,23),knock(2.4,.07),.45);add(F(5,23),whoosh(.3),.3)
for i in range(5): add(F(5,26)+i*.14,mar(84+i*2,.2),.1)
for i in range(14): add(F(5,50)+i*.045,knock(4+rng.random(),.025),.09)
for i in range(4): add(F(5,82)+i*.21,whoosh(.24,i%2==0),.42,-.4 if i%2 else .4)
for i in range(5): add(F(5,111)+i*.11,knock(.9+.12*i,.16),.6)
# sites
S=[10+2.5*i for i in range(6)]
for s in S: tiles(s,12,.16)
eng=T(2.3);add(S[0],lp(((np.cumsum(62+24*np.minimum(1,eng))/SR)%1-.5),420)*np.minimum(1,(2.3-eng)*3)*np.minimum(1,eng*5),.4)
for i in range(16): add(F(S[0],24)+i*.055+rng.random()*.03,knock(.7+rng.random()*.9,.14),.34,rng.random()-.5)
add(F(S[0],36),lp(hp(rng.standard_normal(int(.55*SR)),1500),4200)*np.exp(-T(.55)*5),.12)
add(F(S[1],6),tone(180,420,.55,1.2),.24)
t=T(.8);add(F(S[1],24),np.sin(2*np.pi*np.cumsum(230+130*np.sin(2*np.pi*9*t)*np.exp(-t*4))/SR)*np.exp(-t*5),.4)
for i,f in enumerate((26,40,52)): add(F(S[1],f),mar(76+i*4)+.6*tone(300+i*90,900+i*120,.09,12)[:0].sum(),.4)
for i in range(6): add(F(S[2],0)+i*.05,mar(88+(i%3)*3,.18),.09,rng.random()-.5)
t=T(1.0);add(F(S[2],6),np.sin(2*np.pi*np.cumsum(140*2**(t*2.2))/SR)*np.minimum(1,t*3)*.5,.2);add(F(S[2],36),boom(),.9)
for i in range(6): add(F(S[2],42)+i*.1875,knock(1.6 if i%2 else 2.1,.05),.3)
for i in range(26): add(F(S[3],4)+i*.06,mar(rng.choice([84,86,88,91,93,96,98]),.5),.05+.05*(i%3==0),rng.random()*1.6-.8)
add(F(S[3],46),mar(84)+mar(88)+mar(91),.2)
add(F(S[4],2),whoosh(.75),.18);t=T(.5);add(F(S[4],28),(np.sin(2*np.pi*610*t)+.7*np.sin(2*np.pi*1477*t)+.5*np.sin(2*np.pi*2390*t))*np.exp(-t*9),.24);add(F(S[4],33),tone(420,760,.16,5),.3);add(F(S[4],39),tone(760,1010,.14,5),.26)
t=T(1.9);gr=lp(np.sign(np.sin(2*np.pi*np.cumsum(46+7*np.sin(2*np.pi*5*t))/SR))*(1+.6*np.sin(2*np.pi*23*t)),330)*np.sin(np.pi*t/1.9);add(F(S[5],8),gr,.42)
for i in range(18): add(F(S[5],10)+i*.055,tone(240+rng.random()*300,500+rng.random()*300,.05,18),.2,rng.random()*1.4-.7)
# end
tiles(25,10)
for i in range(28): add(25.15+i*.024,knock(.6+rng.random()*.8,.13),.24,rng.random()*1.4-.7)
for tt,c in((25.05,[60,64,67]),(25.55,[65,69,72]),(26.05,[67,72,76,84])):
    add(tt,boom(),.32)
    for m in c: add(tt,mar(m+12,.9),.22)
for m in(48,60,64,67,72): add(27.5,mar(m+12,1.8),.22)
add(27.5,bass(36,1.6)*np.exp(-T(1.6)*2),.4);add(27.5,pad([60,64,67,72],2.4),.6);add(27.5,kick(),.8)
mix=np.tanh(mix*.95)*.9;f=int(.5*SR);mix[-f:]*=np.linspace(1,0,f)[:,None];mix*=.84/np.abs(mix).max()
w=wave.open('film/out/sound.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
for a in range(0,30,3):print(a,round(float(np.sqrt((mix[a*SR:(a+3)*SR]**2).mean())),3),end=' | ')
