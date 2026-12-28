from shot import run
one="()=>{document.querySelector('.pitch').remove();for(let i=0;i<3;i++)__step(.02,1.3)}"
run([('/usedcar/#still',1600,740,one,'/tmp/w.png',False,1.5),('/usedcar/#still',600,660,one,'/tmp/t.png',False,1.6)])
from PIL import Image
Image.open('/tmp/w.png').convert('RGB').crop((0,72,2400,1110)).save('src/after-wide.jpg',quality=88);Image.open('/tmp/t.png').convert('RGB').crop((0,77,960,1056)).save('src/after-tall.jpg',quality=86)
