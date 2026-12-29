"""The introduction in six screens (#/welkom) and the longer explanation (#/uitleg): the first visit from start to finish,
back, skip, text size, the buttons (always in view, solid, enough contrast), no motion when the phone asks for less, and read aloud.
Also: the explanation on every room page, and on every kind of screen whether what you can tap stands out.
Usage: python3 introwalk.py [width ...] [--shots]"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); B='http://localhost:4173/'
JS=open(os.path.join(HERE,'overflow_js.txt')).read()
MOCK=re.search(r'MOCK = """(.*?)"""',open(os.path.join(HERE,'readwalk.py')).read(),re.S).group(1) % 'true'
widths=[int(a) for a in sys.argv[1:] if a.isdigit()] or [390,320,260]
shots='--shots' in sys.argv; problems=0; errors=[]
def bad(*a):
    global problems; problems+=1; print('PROBLEM',*a)
TITLES=['Welkom bij De Huisbewaarder','Uw digitale huis','In kleine stappen','Hulp staat onderaan','Dit doen we nooit','Welke gsm hebt u?']
ROOMS=['voordeur','ramen','kluis','brievenbus','woonkamer','bureau','gemeentehuis','zolder','noodkit']
saved="JSON.parse(localStorage.getItem('zekeronline:v1')||'{}')"
# Every button on the screen: seen through nothing, and its edge or fill stands out from what is behind it (3:1 or more).
BUTTONS="""()=>{
 const rgb=c=>{const m=c.match(/[\\d.]+/g).map(Number);return m.length>3?m:[...m,1]};
 const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
 const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const page=rgb(getComputedStyle(document.body).backgroundColor); const out=[];
 for(const el of document.querySelectorAll('.btn, .size-choice button, a.choice, button.choice, .switch button, .switch-link, .suggestion, .icon-btn, .search-entry, a.number, .read-aloud')){
  if(el.disabled||!el.getClientRects().length) continue;
  const s=getComputedStyle(el), bg=rgb(s.backgroundColor), name=el.textContent.trim().slice(0,40);
  let o=1; for(let e=el;e;e=e.parentElement) o*=Number(getComputedStyle(e).opacity);
  if(o<1) out.push(name+': opacity '+o); if(bg[3]<1) out.push(name+': see-through');
  const edge=Math.max(ratio(bg,page), parseFloat(s.borderTopWidth)?ratio(rgb(s.borderTopColor),page):0);
  if(edge<3) out.push(name+': edge '+edge.toFixed(1)); if(ratio(rgb(s.color),bg)<4.5) out.push(name+': text '+ratio(rgb(s.color),bg).toFixed(1));
 } return out}"""
NAV="()=>{const r=document.querySelector('.intro-nav').getBoundingClientRect();return r.bottom<=innerHeight+1&&r.top>=0}"
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in widths:
        for motion in ('no-preference','reduce'):
            c=b.new_context(viewport={'width':w,'height':640},reduced_motion=motion); c.add_init_script(MOCK); pg=c.new_page(); pg.on('pageerror',lambda e: errors.append(str(e)))
            text=lambda: pg.inner_text('main').replace('\u00ad','')
            h1=lambda: pg.inner_text('h1').replace('\u00ad','')
            pg.goto(B); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(700)
            for size in ('Gewoon','Grootst'):
                pg.evaluate("localStorage.clear()"); pg.goto(B+'#/'); pg.reload(); pg.wait_for_selector('h1')
                if size!='Gewoon':
                    before=pg.evaluate("parseFloat(getComputedStyle(document.querySelector('p.body')).fontSize)"); pg.click(f'.size-choice button:has-text("{size}")')
                    if pg.evaluate("parseFloat(getComputedStyle(document.querySelector('p.body')).fontSize)")<=before: bad(w,'the text did not grow')
                for i,t in enumerate(TITLES):
                    pg.wait_for_function("t=>document.querySelector('h1').textContent.replaceAll('\\u00ad','')===t",arg=t,timeout=3000)
                    if f'{i+1} van 6' not in text(): bad(w,t,'no counter')
                    if motion=='reduce':
                        if pg.evaluate("document.getAnimations().length"): bad(w,t,'moves although the phone asks for less motion')
                    else: pg.wait_for_function("document.getAnimations().every(a=>a.playState==='finished')",timeout=6000)
                    if pg.evaluate("[...document.querySelectorAll('.appear')].some(e=>getComputedStyle(e).opacity!=='1')"): bad(w,t,'something stays invisible')
                    o=pg.evaluate(JS)
                    if o: bad(w,size,t,'overflow',o)
                    if not pg.evaluate(NAV): bad(w,size,t,'the buttons are not in view')
                    pg.evaluate('scrollTo(0,document.body.scrollHeight)')
                    if not pg.evaluate(NAV): bad(w,size,t,'the buttons are not in view at the bottom')
                    pg.evaluate('scrollTo(0,0)')
                    for x in pg.evaluate(BUTTONS): bad(w,t,x)
                    if shots and motion=='reduce':
                        pg.screenshot(path=f'/tmp/intro/i{i+1}-{w}-{size}.png')
                    if motion=='reduce' and size=='Gewoon':
                        pg.evaluate('window.__spoken=[]'); pg.click('button.read-aloud'); pg.wait_for_timeout(500); said=' | '.join(pg.evaluate('window.__spoken'))
                        if not said.startswith(t): bad(w,t,'reads something else first:',said[:60])
                        if i==1 and any(x not in said for x in ('Voordeur: uw e-mail','Kast met papieren: itsme en overheid','Noodkit: als het misgaat')): bad(w,'the rooms are not read',said)
                        if i==3 and 'Noodkaart' not in said: bad(w,'the three buttons are not read',said)
                        if any(x in said for x in ('Verder','Overslaan','Gewoon')): bad(w,t,'reads a button',said)
                    if i==5: break
                    pg.click('.intro-nav .btn.primary')
                if pg.evaluate(saved).get('seenIntro'): bad(w,'done before "Begin"')
                pg.click('.choice:has-text("iPhone")')
                if pg.evaluate(saved).get('platform')!='ios' or pg.locator('.choice.selected').count()!=1: bad(w,'the phone is not saved')
                pg.click('text=Begin'); pg.wait_for_selector('.rooms')
                if not pg.evaluate(saved).get('seenIntro') or pg.evaluate('location.hash')!='#/': bad(w,'"Begin" does not open the house')
                pg.reload(); pg.wait_for_selector('.rooms')
            # Back with the button and with the phone, skip, odd addresses, and a second look from the menu.
            pg.evaluate("localStorage.clear()"); pg.goto(B+'#/'); pg.reload(); pg.wait_for_selector('h1')
            pg.click('text=Verder'); pg.wait_for_function("location.hash==='#/welkom/2'"); pg.click('text=Verder'); pg.wait_for_function("location.hash==='#/welkom/3'")
            pg.go_back(); pg.wait_for_timeout(150)
            if h1()!=TITLES[1]: bad(w,'back with the phone:',h1())
            pg.click('text=Terug'); pg.wait_for_timeout(150)
            if h1()!=TITLES[0]: bad(w,'back with the button:',h1())
            pg.click('text=Overslaan'); pg.wait_for_timeout(150)
            if h1()!=TITLES[5] or 'Overslaan' in text(): bad(w,'skip:',h1())
            for odd,want in {'0':0,'abc':0,'99':5}.items():
                pg.goto(B+'#/welkom/'+odd); pg.wait_for_timeout(150)
                if h1()!=TITLES[want]: bad(w,'odd address',odd,h1())
            pg.click('text=Begin'); pg.wait_for_selector('.rooms')
            pg.goto(B+'#/over'); pg.click('text=Hoe werkt De'); pg.wait_for_function("location.hash==='#/uitleg'"); pg.wait_for_timeout(150)
            for x in ('oefenhoek','Ik zit vast','Waar zoekt u hulp bij','acht korte vragen','Noodkaart'):
                if x not in text(): bad(w,'the longer explanation misses',x)
            for size in ('normal','larger'):
                pg.evaluate("s=>{document.documentElement.dataset.text=s}",size); o=pg.evaluate(JS)
                if o: bad(w,'overflow in the longer explanation',size,o)
            if shots: pg.screenshot(path=f'/tmp/intro/uitleg-{w}.png',full_page=True)
            pg.click('text=Bekijk de kennismaking opnieuw'); pg.wait_for_function("location.hash==='#/welkom'"); pg.click('text=Overslaan'); pg.wait_for_timeout(150)
            if 'Klaar' not in text(): bad(w,'second look: no "Klaar"')
            c.close()
        # Every other kind of screen: whatever can be tapped stands out. And every room says what it is for.
        c=b.new_context(viewport={'width':w,'height':800}); pg=c.new_page(); pg.on('pageerror',lambda e: errors.append(str(e)))
        pg.goto(B); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(700)
        for size in ('normal','larger'):
            pg.evaluate("s=>localStorage.setItem('zekeronline:v1',JSON.stringify({v:1,platform:'android',seenIntro:true,textSize:s,done:{noodkaart:'2026-12-20'},progress:{},choices:{},notNeeded:{},card:{bankId:'kbc',bankName:'',bankPhone:'',helperName:'',helperPhone:''}}))",size)
            pg.goto(B+'#/'); pg.reload(); pg.wait_for_selector('.rooms')
            for route in ['#/','#/zoeken','#/over','#/uitleg','#/tekst','#/hulp','#/hulp/link','#/noodkaart','#/oplichting','#/oplichting/bericht','#/oplichting/bericht/kbc','#/oplichting/vragen','#/oplichting/plakken','#/controle','#/controle/1','#/oefenen','#/oefenen/leren','#/oefenen/leren/link','#/oefenen/vraag','#/vraaghulp','#/helpen/schermslot/1/android','#/afdrukken/schermslot','#/overzicht','#/belangrijkste','#/overzetten','#/startscherm','#/bekeken','#/missie/schermslot','#/missie/email-slot']+['#/kamer/'+r for r in ROOMS]:
                pg.goto(B+route); pg.wait_for_timeout(150)
                if not pg.locator('main').inner_text().strip(): bad(w,route,'empty screen')
                for x in pg.evaluate(BUTTONS): bad(w,size,route,x)
                if '/kamer/' in route:
                    if len(pg.inner_text('.room-head + p.body'))<90: bad(w,route,'no explanation')
                    o=pg.evaluate(JS)
                    if o: bad(w,size,route,'overflow',o)
                    if shots: pg.screenshot(path=f"/tmp/intro/r-{route.split('/')[-1]}-{w}-{size}.png",full_page=False)
        c.close()
        print(w,'done')
    b.close()
print('errors',errors); print('problems',problems)
