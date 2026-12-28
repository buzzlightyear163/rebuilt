from shot import run
from PIL import Image
uc="()=>{for(let i=0;i<3;i++)__step(.02,1.3)}"
ids=['usedcar','gummy','lockin','manifest','fred','shoggoth']
run([(f'/{i}/#still',1400,888,uc if i=='usedcar' else "()=>{__shot()}",f'/tmp/s_{i}.png',False,1) for i in ids]+[('/fred/#still',390,844,"()=>__shot()",'/tmp/fm.png',False,1),('/gummy/#still',390,844,"()=>__shot()",'/tmp/gm.png',False,1)])
for i in ids: Image.open(f'/tmp/s_{i}.png').convert('RGB').crop((0,48,1400,888)).resize((1280,768),Image.LANCZOS).save(f'src/shots/{i}.jpg',quality=86)
