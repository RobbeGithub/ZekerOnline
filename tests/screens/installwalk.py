"""Putting the app on the home screen: when it's offered, the phone's own question (imitated), the steps for each phone,
and whether Chrome itself finds the app installable. Usage: python3 installwalk.py [width ...]"""
import json, os, sys
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); B='http://localhost:4173/'
JS=open(os.path.join(HERE,'overflow_js.txt')).read()
widths=[int(a) for a in sys.argv[1:] if a.isdigit()] or [390,320,260]
problems=0; errors=[]
def bad(*a):
    global problems; problems+=1; print('PROBLEM',*a)
CARD={"bankId":"","bankName":"","bankPhone":"","helperName":"","helperPhone":""}
def st(platform,done=0,**kw): return json.dumps({"v":1,"stepsRev":3,"platform":platform,"done":{m:'2026-12-20' for m in ['noodkaart','herstel'][:done]},"progress":{},"choices":{},"notNeeded":{},"card":CARD,"seenIntro":True,**kw})
EVENT="""(answer)=>{const e=new Event('beforeinstallprompt',{cancelable:true}); window.asked=0; e.prompt=()=>{window.asked++;return Promise.resolve()}; e.userChoice=Promise.resolve({outcome:answer}); window.dispatchEvent(e); return e.defaultPrevented}"""
saved="JSON.parse(localStorage.getItem('zekeronline:v1'))"
OFFER='op uw startscherm'
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in widths:
        c=b.new_context(viewport={'width':w,'height':844}); pg=c.new_page(); pg.on('pageerror',lambda e: errors.append(str(e)))
        pg.goto(B); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(700)
        def open_(route,state):
            pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)",state); pg.goto(B+route); pg.reload(); pg.wait_for_selector('h1'); pg.wait_for_timeout(150)
            return pg.inner_text('main').replace('\u00ad','')
        def look(name):
            o=pg.evaluate(JS)
            if o: bad(w,'overflow',name,o)
            if '--shots' in sys.argv: pg.screenshot(path=f'/tmp/i-{name}-{w}.png',full_page=True)
        # 1. When is it offered on the home screen?
        for name,state,want in [('android, nothing done',st('android'),True),('android, one done',st('android',1),True),('android, no thanks',st('android',1,homeIcon='no'),False),('android, has icon',st('android',1,homeIcon='done'),False),
                                ('iphone, nothing done',st('ios'),True),('iphone, one done',st('ios',1),False),('computer',st('other',2),False)]:
            t=open_('#/',state); got='Nee, bedankt' in t
            if got!=want: bad(w,'offer on the home screen:',name,got)
            if got: look('home-'+name.split(',')[0])
        # Right after the introduction: above the next step. Once someone has started: below it.
        for platform in ('android','ios'):
            open_('#/welkom/6',st(platform).replace('"seenIntro": true','"seenIntro": false')); pg.locator('main button.primary, main a.primary').last.click(); pg.wait_for_selector('text=Uw volgende opdracht')
            t=pg.inner_text('main')
            if 'Nee, bedankt' not in t or t.lower().index('nee, bedankt')>t.lower().index('uw volgende opdracht'): bad(w,platform,'the icon is not offered first, right after the introduction')
        t=open_('#/',st('android',1)).lower()
        if t.index('nee, bedankt')<t.index('uw volgende opdracht'): bad(w,'the icon stands above the next step')
        open_('#/',st('android',1)); pg.click('text=Nee, bedankt'); pg.reload(); pg.wait_for_selector('h1')
        if 'Nee, bedankt' in pg.inner_text('main') or pg.evaluate(saved)['homeIcon']!='no': bad(w,'"Nee, bedankt" is forgotten')
        # 2. Without the browser's own question: steps per phone, also in the largest text.
        for size in ('normal','larger'):
            for platform,words in {'android':['Installeren en snelkoppeling maken','Toevoegen aan startscherm'],'ios':['Zet op beginscherm','Open als webapp','Voeg toe'],'other':['bladwijzer']}.items():
                t=open_('#/startscherm',st(platform,textSize=size))
                for x in words+['Apps haalt u toch alleen uit de winkel?']:
                    if x not in t: bad(w,'steps for',platform,'miss',x)
                if 'U bent hier al begonnen' in t: bad(w,'warning without a reason',platform)
                look(f'steps-{platform}-{size}')
        t=open_('#/startscherm',st('ios',1))
        for x in ['U bent hier al begonnen','Begin opnieuw met het icoon','minstens één keer per week']:
            if x not in t: bad(w,'iPhone, started already: miss',x)
        look('steps-ios-started')
        # 3. With the browser's own question: only after a tap; yes and no.
        for answer in ('accepted','dismissed'):
            open_('#/startscherm',st('android',1))
            if not pg.evaluate(EVENT,answer): bad(w,'the browser may still show its own bar')
            pg.wait_for_selector('button:has-text("Zet op mijn startscherm")')
            if pg.evaluate('window.asked'): bad(w,'asked without a tap')
            look('ask'); pg.click('button:has-text("Zet op mijn startscherm")'); pg.wait_for_timeout(200)
            t=pg.inner_text('main'); s=pg.evaluate(saved).get('homeIcon')
            if pg.evaluate('window.asked')!=1: bad(w,'the question was not shown once')
            if answer=='accepted' and ('Gelukt als' not in t or s!='done'): bad(w,'after yes',s)
            if answer=='dismissed' and ('niet gekomen' not in t or 'drie puntjes' not in t or s=='done'): bad(w,'after no',s)
            look('after-'+answer)
        # Losing progress: everyone reads about cookies, only an iPhone in Safari about the seven days.
        for platform in ('ios','android'):
            t=open_('#/over',st(platform))
            if 'de cookies of de sitegegevens' not in t: bad(w,'menu: nothing about cookies',platform)
            if ('kan Safari' in t)!=(platform=='ios'): bad(w,'menu: Safari',platform)
            look('data-'+platform)
        # Asking the browser to keep the data (keep.ts): once there is something to keep, and never in Firefox.
        for name,ua,done,want in [('nothing yet',None,0,0),('started',None,1,1),('Firefox','Mozilla/5.0 (Android 15; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0',1,0)]:
            c2=b.new_context(viewport={'width':w,'height':844},**({'user_agent':ua} if ua else {})); q=c2.new_page(); q.on('pageerror',lambda e: errors.append(str(e)))
            q.add_init_script("window.keep=0; StorageManager.prototype.persisted=()=>Promise.resolve(false); StorageManager.prototype.persist=()=>{window.keep++; return Promise.resolve(true)}")
            q.goto(B); q.wait_for_function('navigator.serviceWorker.controller !== null'); q.wait_for_timeout(700)
            q.evaluate("s=>localStorage.setItem('zekeronline:v1',s)",st('android',done)); q.reload(); q.wait_for_selector('h1'); q.wait_for_timeout(300)
            got=q.evaluate('window.keep')
            if got!=want: bad(w,'asked the browser to keep the data',name,got)
            if name=='nothing yet':
                q.goto(B+'#/missie/schermslot'); q.wait_for_selector('main button.primary, main a.primary'); q.locator('main button.primary, main a.primary').last.click(); q.wait_for_timeout(400)
                if q.evaluate('window.keep')!=1: bad(w,'not asked after starting the first mission',q.evaluate('window.keep'))
            c2.close()
        # 4. The entry in the menu, and opened with the icon: then nothing is offered any more.
        if 'Openen als een app' not in open_('#/over',st('android')): bad(w,'not in the menu')
        look('menu')
        keep=pg; cdp=c.new_cdp_session(keep)
        for how in ["Object.defineProperty(navigator,'standalone',{get:()=>true})","const m=window.matchMedia.bind(window); window.matchMedia=q=>q.includes('display-mode: standalone')?{matches:true}:m(q)"]:
            pg=c.new_page(); pg.add_init_script(how); pg.goto(B)
            if 'Nee, bedankt' in open_('#/',st('android',1)) or pg.evaluate(saved).get('homeIcon')!='done': bad(w,'offered although opened with the icon')
            if 'Openen als een app' in open_('#/over',st('android',1)): bad(w,'in the menu although opened with the icon')
            if 'Dat is al gebeurd' not in open_('#/startscherm',st('ios',1)): bad(w,'screen when opened with the icon')
            look('installed'); pg.close()
        pg=keep
        # 5. Chrome's own verdict, and every icon really there in the size the manifest says.
        if w==widths[0]:
            e=cdp.send('Page.getInstallabilityErrors').get('installabilityErrors'); m=cdp.send('Page.getAppManifest')
            if e: bad('Chrome does not find the app installable:',e)
            if m.get('errors'): bad('manifest',m['errors'])
            man=json.loads(m['data'])
            for i in man['icons']+[x for s in man['shortcuts'] for x in s['icons']]+[{'src':'apple-touch-icon.png','sizes':'180x180'}]:
                size=pg.evaluate("src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i.naturalWidth+'x'+i.naturalHeight);i.onerror=()=>r('missing');i.src=src})",B+i['src'])
                if size=='missing' or (i['sizes']!='any' and size!=i['sizes']): bad('icon',i['src'],size)
            for s in man['shortcuts']:
                if len(open_(s['url'].replace('./',''),st('android',1)))<100: bad('shortcut',s)
        c.close(); print(w,'done')
    b.close()
print('problems',problems,'errors',errors[:3])
