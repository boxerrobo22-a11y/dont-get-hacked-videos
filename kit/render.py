import sys,subprocess,threading,http.server,os
from playwright.sync_api import sync_playwright
w=int(sys.argv[1]);FPS=30
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920})
    g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('window.ready',timeout=60000)
    N=int(g.evaluate('DUR')*FPS);r=range(N//2) if w==0 else range(N//2,N)
    f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','19','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f'part{w}.tmp.mp4'],stdin=subprocess.PIPE)
    for i in r:
        g.evaluate(f'draw({i/FPS})');f.stdin.write(g.screenshot(type='jpeg',quality=92))
        if i%100==0:print(i,flush=True)
    f.stdin.close();assert f.wait()==0;os.rename(f'part{w}.tmp.mp4',f'part{w}.mp4');print('done',N)
