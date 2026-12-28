import sys,time
from playwright.sync_api import sync_playwright
def run(jobs):
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for url,w,h,js,out,full,dpr in jobs:
            c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr);g=c.new_page()
            g.on('pageerror',lambda e:print('ERR',e)); g.on('console',lambda m:m.type=='error' and 'dexscreener' not in m.text and 'ERR_' not in m.text and print('CON',m.text))
            g.goto('http://localhost:5199'+url); g.wait_for_function('document.documentElement.dataset.ready',timeout=90000)
            if js: print(g.evaluate(js))
            g.wait_for_timeout(500)
            g.screenshot(path=out,full_page=full,timeout=90000)
            print(out, g.evaluate('document.documentElement.scrollWidth-innerWidth')); c.close()
        b.close()
