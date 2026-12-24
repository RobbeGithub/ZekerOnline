"""Moving from the old address (GitHub) to the new one, as it goes on a real phone, with the saved copy of the
app (service worker) switched on. A small server on this machine plays both addresses with a copy of dist/ in which only
the two addresses are replaced: localhost is the old one, 127.0.0.1 the new one. To a browser those are different websites.
Usage: python3 movewalk.py [width ...]"""
import http.server, json, mimetypes, os, sys, tempfile, threading
from playwright.sync_api import sync_playwright

HERE=os.path.dirname(os.path.abspath(__file__)); DIST=os.path.abspath(os.path.join(HERE,'../../dist'))
JS=open(os.path.join(HERE,'overflow_js.txt')).read()
widths=[int(a) for a in sys.argv[1:]] or [390,320,260]
mode={'new':'parked','old':'app'}   # parked: the registrar's page, for every address. Later: 'app', and the old address sends on.
seen=[]                              # everything the new address is asked for
problems=0; errors=[]; replaced={'old':0,'new':0}
def bad(*a):
    global problems; problems+=1; print('PROBLEM',*a)

class H(http.server.BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        path=self.path.split('?')[0]
        if self.headers.get('Host','').startswith('127.0.0.1'):
            seen.append(self.path)
            if mode['new']=='parked': return self.out(200,'text/html',b'<h1>Parked by the registrar</h1>')
        else:
            if mode['old']=='moved':
                self.send_response(301); self.send_header('Location',NEW+path.replace('/ZekerOnline/','',1).lstrip('/')); self.send_header('Content-Length','0'); self.end_headers(); return
            path=path.replace('/ZekerOnline/','/',1)
        f=os.path.join(DIST,path.lstrip('/') or 'index.html')
        if not os.path.isfile(f): return self.out(404,'text/html',b'404')
        body=open(f,'rb').read()
        if f.endswith('.js') and 'assets' in f:
            replaced['old']+=body.count(b'robbegithub.github.io'); replaced['new']+=body.count(b'https://dehuisbewaarder.be/')
            body=body.replace(b'robbegithub.github.io',b'localhost').replace(b'https://dehuisbewaarder.be/',NEW.encode())
        self.out(200,mimetypes.guess_type(f)[0] or 'application/octet-stream',body)
    def out(self,code,kind,body):
        self.send_response(code); self.send_header('Content-Type',kind); self.send_header('Content-Length',str(len(body))); self.end_headers(); self.wfile.write(body)

mimetypes.add_type('text/javascript','.js'); mimetypes.add_type('font/woff2','.woff2')
tmp=tempfile.mkdtemp()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); port=srv.server_address[1]
OLD=f'http://localhost:{port}/ZekerOnline/'; NEW=f'http://127.0.0.1:{port}/'
threading.Thread(target=srv.serve_forever,daemon=True).start()

done={m:'2026-12-20' for m in ['noodkaart','herstel','oplichting','updates']}
st={"v":1,"platform":"android","done":done,"progress":{"whatsapp":2},"choices":{"itsme":"beide"},"notNeeded":{},"card":{"bankId":"kbc","bankName":"","bankPhone":"","helperName":"Jan Peeters","helperPhone":"0470 12 34 56"},"seenIntro":True,"textSize":"large","readRate":"slow"}
get="JSON.parse(localStorage.getItem('zekeronline:v1'))"
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in widths:
        mode.update(new='parked',old='app'); seen.clear()
        c=b.new_context(viewport={'width':w,'height':850},device_scale_factor=2,user_agent='Mozilla/5.0 (Linux; Android 15; CPH2581) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36')
        pg=c.new_page(); pg.on('pageerror',lambda e: errors.append(str(e)))
        def look(name):
            pg.wait_for_timeout(150)
            o=pg.evaluate(JS)
            if o: bad(w,'overflow',name,o)
            pg.screenshot(path=os.path.join(tmp if len(widths)==3 else '/tmp',f'move-{name}-{w}.png'),full_page=True)
        pg.goto(OLD); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(700)
        # 1. The new address isn't ours yet: nobody may be sent there. The note about the new name shows once.
        pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)",json.dumps(st)); pg.reload(); pg.wait_for_selector('h1'); pg.wait_for_timeout(700)
        t=pg.inner_text('main')
        if 'verhuisd' in t or 'Verhuis mee' in t: bad(w,'moving screen while the new address is still parked')
        if 'ZekerOnline heet nu De Huisbewaarder' not in t or 'dehuisbewaarder.be' not in t: bad(w,'no note about the new name')
        look('1-name'); pg.click('button:has-text("Begrepen")'); pg.reload(); pg.wait_for_selector('h1'); pg.wait_for_timeout(300)
        if 'heet nu' in pg.inner_text('main'): bad(w,'note about the new name comes back')
        if not any('hier-woont-de-huisbewaarder' in x for x in seen): bad(w,'the new address was never looked for')
        # 2. The move is on: the old address only sends on now, but this phone still has the app saved.
        mode.update(new='app',old='moved')
        pg.goto('about:blank'); pg.goto(OLD); pg.wait_for_selector('h1:has-text("We zijn verhuisd")',timeout=8000)
        if not pg.url.startswith(OLD): bad(w,'the saved app did not open on the old address',pg.url)
        look('2-moving')
        pg.goto(OLD+'#/hulp'); pg.wait_for_timeout(200)
        if 'verhuisd' in pg.inner_text('h1'): bad(w,'the emergency help is blocked by the moving screen')
        pg.goto(OLD+'#/'); pg.wait_for_timeout(200)
        pg.click('button:has-text("Later")'); pg.wait_for_timeout(200)
        if 'Uw digitale huis' not in pg.inner_text('main'): bad(w,'"Later" does not show the home screen')
        pg.goto('about:blank'); pg.goto(OLD); pg.wait_for_selector('button:has-text("Verhuis mee")',timeout=8000)
        seen.clear(); pg.click('button:has-text("Verhuis mee")'); pg.wait_for_url(NEW+'**',timeout=8000); pg.wait_for_selector('h1:has-text("meenemen")',timeout=8000)
        t=pg.inner_text('main')
        for must in ['KBC','Jan Peeters','0470 12 34 56','4 van 41','Verhuis mee']:
            if must not in t: bad(w,'receive misses',must)
        if any('ontvang' in x or len(x)>120 for x in seen): bad(w,'data reached the server',[x for x in seen if len(x)>120][:1])
        if pg.evaluate("localStorage.getItem('zekeronline:v1')") is not None: bad(w,'stored before "Overzetten"')
        look('3-receive')
        pg.click('button:has-text("Overzetten") >> nth=0'); pg.wait_for_selector('.note.good')
        if '/ontvang/' in pg.url: bad(w,'data still in the address bar')
        g=pg.evaluate(get)
        if g['done']!=done or g['card']['helperName']!='Jan Peeters' or g['progress']!={'whatsapp':2} or g['choices']!={'itsme':'beide'} or (g['platform'],g['textSize'],g['readRate'])!=('android','large','slow') or not g['seenIntro']: bad(w,'stored wrong',g)
        if 'Toevoegen aan startscherm' not in pg.inner_text('main'): bad(w,'no explanation about the icon')
        look('4-done')
        pg.click('a.btn.primary'); pg.wait_for_timeout(700); t=pg.inner_text('main')
        if 'heet nu' in t or 'verhuisd' in t or 'Uw digitale huis' not in t: bad(w,'home on the new address',t[:80])
        # 3. Back on the old address: it knows, and nothing is sent again without a tap.
        pg.goto(OLD); pg.wait_for_selector('h1:has-text("U bent al verhuisd")',timeout=8000); look('5-again')
        if pg.get_attribute('a.btn.primary','href')!=NEW: bad(w,'link to the new address')
        pg.click('button:has-text("nog eens mee")'); pg.wait_for_selector('h1:has-text("meenemen")',timeout=8000)
        # 4. An old link on a phone that never had the app arrives at the same step on the new address.
        c2=b.new_context(viewport={'width':w,'height':850}); q=c2.new_page(); q.goto(OLD+'#/helpen/email-slot/2/android/gmail'); q.wait_for_selector('h1'); q.wait_for_timeout(300)
        if not q.url.startswith(NEW+'#/helpen/email-slot/2') or 'Iemand vraagt uw hulp' not in q.inner_text('h1').replace('\u00ad',''): bad(w,'old helper link',q.url)
        c2.close(); c.close(); print(w,'done')
    b.close()
srv.shutdown()
if not replaced['old'] or not replaced['new']: bad('the two addresses are not in the build',replaced)
print('problems',problems,'errors',errors[:3])
