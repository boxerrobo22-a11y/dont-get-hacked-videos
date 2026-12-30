import sys,time,threading,http.server,functools,json
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920})
    g.on('console',lambda m:print('C',m.text[:300]));g.on('pageerror',lambda e:print('E',e))
    g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('window.ready',timeout=60000)
    V=g.evaluate('VO.map(v=>[v.k,v.s,v.e])');print(g.evaluate('DUR'),V)
    n=0
    for k,s,e in V:
        for u in (.45,.9):
            t=s+(e-s)*u;a=time.time();g.evaluate(f'draw({t})');g.screenshot(path=f'fr/{n:02d}.jpg',type='jpeg',quality=92);n+=1
            print(k,round(time.time()-a,2),end=' ')
