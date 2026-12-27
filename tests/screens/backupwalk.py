"""The code on the printed overview (backup.ts): the sheet, its QR code, typing and pasting the code, mistakes, and taking progress
from Safari to the icon on an iPhone. Usage: python3 backupwalk.py [width ...] [--shots]"""
import json, os, sys
import cv2, numpy as np, zxingcpp
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); B='http://localhost:4173/'
JS=open(os.path.join(HERE,'overflow_js.txt')).read()
MISSIONS=[m['id'] for m in json.load(open(os.path.join(HERE,'missions.json')))]
widths=[int(a) for a in sys.argv[1:] if a.isdigit()] or [390,320,260]
problems=0; errors=[]
def bad(*a):
    global problems; problems+=1; print('PROBLEM',*a)
CARD={"bankId":"kbc","bankName":"","bankPhone":"","helperName":"Jan Peeters","helperPhone":"0470 12 34 56"}
NOCARD={k:'' for k in CARD}
DONE=['noodkaart','herstel','oplichting','updates','wifi']
def st(platform='android',done=(),card=NOCARD,**kw): return json.dumps({"v":1,"platform":platform,"done":{m:'2026-12-20' for m in done},"progress":{},"choices":{},"notNeeded":{},"card":card,"seenIntro":True,**kw})
BUSY=dict(done=DONE,card=CARD,notNeeded={'facebook':'2026-12-20'},practice={"done":"","rounds":0,"seen":{},"round":None,"learned":{"links":"2026-12-20"}})
saved="JSON.parse(localStorage.getItem('zekeronline:v1'))"
clean=lambda t: t.replace('\u00ad','').replace('\u00a0',' ')
def pages(data):
    from pypdf import PdfReader
    import io
    return PdfReader(io.BytesIO(data))
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in widths:
        def device(**kw):
            c=b.new_context(viewport={'width':w,'height':844},device_scale_factor=2,**kw); g=c.new_page(); g.on('pageerror',lambda e: errors.append(str(e)))
            g.goto(B); g.wait_for_function('navigator.serviceWorker.controller !== null'); g.wait_for_timeout(700); return g
        def open_(g,route,state=None):
            if state: g.evaluate("s=>localStorage.setItem('zekeronline:v1',s)",state)
            g.goto(B+route); g.reload(); g.wait_for_selector('h1'); g.wait_for_timeout(200); return clean(g.inner_text('main'))
        def look(g,name):
            o=g.evaluate(JS)
            if o: bad(w,'overflow',name,o)
            if '--shots' in sys.argv: g.screenshot(path=f'/tmp/b-{name}-{w}.png',full_page=True)
        A=device(permissions=['clipboard-read','clipboard-write'])
        # 1. The overview. An empty house has no code; otherwise a QR code and the same code in letters.
        t=open_(A,'#/overzicht',st())
        if A.locator('.paper-qr').count() or 'Kopieer de code' in t: bad(w,'a code for an empty house')
        t=open_(A,'#/overzicht',st(**BUSY))
        code=clean(A.inner_text('.backup-code'))
        if len(code.replace(' ',''))!=24 or clean(A.inner_text('.paper-code'))!=code: bad(w,'code on the screen and on the sheet',code,A.inner_text('.paper-code'))
        if 'Peeters' in clean(A.inner_text('.paper')) : bad(w,'name on the sheet')
        look(A,'overview')
        img=cv2.imdecode(np.frombuffer(A.locator('.paper-qr').screenshot(),np.uint8),cv2.IMREAD_COLOR)
        found=zxingcpp.read_barcodes(cv2.copyMakeBorder(img,40,40,40,40,cv2.BORDER_CONSTANT,value=(255,255,255))); url=found[0].text if found else ''
        if url!=B+'#/terug/'+code.replace(' ',''): bad(w,'QR code',repr(url)); continue
        # On paper: one page, whatever is in the house, and the QR code can still be read.
        if w==widths[0]:
            full=dict(done=MISSIONS,card=CARD,checkup={"answers":{},"last":"2026-12-20","todo":[]},practice={"done":"2026-12-20","rounds":1,"seen":{},"round":None,"learned":{"links":"2026-12-20"}})
            half=dict(done=MISSIONS[:20],card=CARD,notNeeded={m:'2026-12-20' for m in MISSIONS[20:25]},checkup={"answers":{},"last":"2026-12-20","todo":[]},practice={"done":"2026-12-20","rounds":1,"seen":{},"round":None,"learned":{"links":"2026-12-20"}})
            for name,x in (('busy',BUSY),('half',half),('full',full),('empty',{})):
                open_(A,'#/overzicht',st(**x)); data=A.pdf(format='A4',prefer_css_page_size=True); doc=pages(data)
                if len(doc.pages)!=1: bad('the overview takes',len(doc.pages),'pages:',name)
                if '--shots' in sys.argv: open(f'/tmp/b-overview-{name}.pdf','wb').write(data)
        # 2. Another device: the link of the QR code. Shows what comes back, saves only after a tap.
        C=device(); C.evaluate('localStorage.clear()'); C.goto(url); C.reload(); C.wait_for_selector('h1'); C.wait_for_timeout(200); t=clean(C.inner_text('main'))
        for x in ['Is dit uw voortgang?','6 van 41','1 van 13','Uw noodkaart zit niet in de code','Typ de code dan daar over']:
            if x not in t: bad(w,'after the QR code: miss',x)
        if (C.evaluate(saved) or {}).get('done'): bad(w,'saved without a tap')
        look(C,'check'); C.click('button:has-text("Zet mijn vinkjes terug")'); C.wait_for_timeout(200)
        s=C.evaluate(saved)
        if sorted(s['done'])!=sorted(set(DONE)-{'noodkaart'}) or list(s['notNeeded'])!=['facebook'] or list(s['practice']['learned'])!=['links'] or s['card']!=NOCARD: bad(w,'put back',s)
        if 'Vul die nu opnieuw in' not in clean(C.inner_text('main')): bad(w,'nothing about the emergency card')
        look(C,'back'); C.click('text=Naar uw huis'); C.wait_for_selector('.house')
        t=clean(C.inner_text('main'))
        if 'Maak uw noodkaart' not in t or '5 van 41' not in t: bad(w,'home after putting back',t[:300])
        if 'Al eerder begonnen?' in t: bad(w,'"Al eerder begonnen?" although there is progress')
        # 3. By hand: from the home screen of an empty house, with mistakes first.
        t=open_(A,'#/',st())
        if 'Al eerder begonnen?' not in t: bad(w,'not offered in an empty house')
        look(A,'home'); A.click('text=Al eerder begonnen?'); A.wait_for_selector('h1:has-text("terug")'); look(A,'type')
        wrong=('A' if code[0]!='A' else 'B')+code[1:]
        for typed,x in [('','Er staat nog niets'),(code[:-3],'van de 24'),(code+' AB','te veel'),(wrong,'klopt niet')]:
            A.fill('textarea',typed); A.click('button:has-text("Kijk de code na")'); A.wait_for_timeout(120)
            if x not in clean(A.inner_text('main')): bad(w,'mistake',repr(typed),'miss',x)
            if A.input_value('textarea')!=typed: bad(w,'what was typed is gone')
            look(A,'mistake')
        A.fill('textarea',code.lower().replace(' ','-')); A.click('button:has-text("Kijk de code na")'); A.wait_for_timeout(150)
        t=clean(A.inner_text('main'))
        if 'Is dit uw voortgang?' not in t or 'Typ de code dan daar over' in t: bad(w,'typed by hand')
        A.click('text=Niet terugzetten'); A.wait_for_timeout(200)
        if A.evaluate(saved)['done']: bad(w,'saved after "Niet terugzetten"')
        # 4. iPhone: from Safari to the icon, with copy and paste. In the largest text too.
        for size in ('normal','larger'):
            t=open_(A,'#/startscherm',st('ios',textSize=size,**BUSY))
            for x in ['Neem eerst uw voortgang mee','Kopieer de code','Uw noodkaart komt niet mee']:
                if x not in t: bad(w,'iPhone: miss',x)
            look(A,'iphone-'+size)
        A.click('button:has-text("Kopieer de code")'); A.wait_for_timeout(150)
        if 'De code is gekopieerd' not in clean(A.inner_text('main')): bad(w,'not copied')
        if 'Neem eerst uw voortgang mee' in open_(A,'#/startscherm',st('ios'))+open_(A,'#/startscherm',st('android',**BUSY)): bad(w,'taking along, without a reason')
        open_(A,'#/terug',st('ios')); A.click('button:has-text("Plak de code")'); A.wait_for_timeout(250)
        if '6 van 41' not in clean(A.inner_text('main')): bad(w,'pasted')
        # 5. The ways to it: menu, yearly check-up.
        if 'Haal uw voortgang terug' not in open_(A,'#/over',st(**BUSY)): bad(w,'not in the menu')
        look(A,'menu')
        if 'Druk uw overzicht opnieuw af' not in open_(A,'#/controle/klaar',st(checkup={"answers":{q:'ja' for q in ['kaart','updates','nummer','toestellen','sleutels','bank','backup','codewoord']},"last":"2026-12-27","todo":[]},**BUSY)): bad(w,'not after the yearly check-up')
        look(A,'checkup')
        for g in (A,C): g.context.close()
        print(w,'done')
    b.close()
print('problems',problems,'errors',errors[:3])
