"""The yearly check-up, the calendar reminder, and the text size (A, A+, A++) on every kind of screen."""
import json, sys
from datetime import date
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
WIDTHS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '390,320,260').split(',')]
SHOTS = '--shots' in sys.argv
CARD = {"bankId": "kbc", "bankName": "", "bankPhone": "", "helperName": "An Peeters", "helperPhone": "0470 12 34 56"}
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "stepsRev": 2, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "card": CARD, "seenIntro": True}
    s.update(kw)
    return json.dumps(s)


with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        ctx = b.new_context(viewport={'width': w, 'height': 800}, accept_downloads=True)
        pg = ctx.new_page()
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto(BASE); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)

        def fresh(st, h='#/'):
            pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", st)
            pg.goto(BASE + h); pg.reload(); pg.wait_for_selector('h1')

        def go(h):
            pg.goto(BASE + h); pg.wait_for_selector('main'); pg.wait_for_timeout(50)

        def scan(where):
            r = pg.evaluate(JS)
            nav = pg.evaluate("() => [...document.querySelectorAll('.bottom-nav a')].filter(a => a.scrollWidth > a.clientWidth).map(a => a.innerText)")
            if nav:
                problems.append(f'{w} {where}: bottom button too narrow {nav}')
            if r:
                problems.append(f'{w} {where}: overflow {r}')

        def need(text, where, there=True):
            if (text in pg.inner_text('main')) != there:
                problems.append(f'{w} {where}: "{text}" {"missing" if there else "should not be there"}')

        shot = lambda name: SHOTS and pg.screenshot(path=f'shots/{w}-{name}.png', full_page=True)
        saved = lambda: json.loads(pg.evaluate("localStorage.getItem('zekeronline:v1')"))

        # Due after a year, from the home screen
        fresh(state(done={"updates": "2025-10-10", "oplichting": "2025-10-12"}))
        need('Klopt alles nog?', 'home when due'); scan('home due'); shot('home-due')
        pg.locator('main a.btn', has_text='Begin').first.click(); pg.wait_for_timeout(60)
        scan('start'); shot('controle-start')
        pg.locator('main button', has_text='Begin').first.click(); pg.wait_for_timeout(60)
        answers = ['Ja', 'Nee', 'Ja', 'Ja', 'Ja', 'Ja', 'Ik weet het niet', 'Nee']
        for i, a in enumerate(answers):
            if not pg.url.endswith(f'#/controle/{i + 1}'):
                problems.append(f'{w} question {i + 1}: at {pg.url}')
            scan(f'question {i + 1}')
            if i == 0:
                need('KBC', 'own card'); shot('controle-1')
            if i == 3:  # stop halfway and go on from the home screen
                go('#/'); need('Verder', 'home when busy'); scan('home busy')
                pg.locator('main a.btn', has_text='Verder').first.click(); pg.wait_for_timeout(60)
                pg.locator('main a.btn', has_text='Verder met vraag 4').click(); pg.wait_for_timeout(60)
            pg.locator('main button.choice', has_text=a).first.click(); pg.wait_for_timeout(60)
        need('3 dingen om na te kijken', 'result'); scan('result'); shot('controle-klaar')
        if saved()['checkup']['last'] != date.today().isoformat() or saved()['checkup']['todo'] != ['updates', 'back-up', 'oplichting']:
            problems.append(f'{w} saved: {saved()["checkup"]}')
        need(str(date.today().year + 1), 'reminder date')

        # The calendar file and the Google link
        with pg.expect_download() as d:
            pg.locator('a[download]').click()
        ics = open(d.value.path(), encoding='utf8').read()
        if f'DTSTART:{date.today().year + 1}{date.today().month:02d}01T100000' not in ics or 'BEGIN:VCALENDAR' not in ics:
            problems.append(f'{w} calendar file: {ics[:200]}')
        g = pg.locator('a[href*="calendar.google.com"]').get_attribute('href')
        if f'{date.today().year + 1}{date.today().month:02d}01T100000' not in g or 'Peeters' in g:
            problems.append(f'{w} google link: {g}')

        # A finished mission opens at the right step, and goes off the list
        pg.locator('main a.choice', has_text='codewoord').click(); pg.wait_for_selector('text=Ik begin')
        pg.click('text=Ik begin'); pg.wait_for_timeout(60)
        if 'codewoord' not in pg.inner_text('h1'):
            problems.append(f'{w} opened at: {pg.inner_text("h1")}')
        pg.locator('button.btn.primary').first.click(); pg.wait_for_timeout(60)
        need('Terug naar uw jaarlijkse controle', 'done screen'); scan('done screen')
        pg.click('text=Terug naar uw jaarlijkse controle'); pg.wait_for_timeout(60)
        need('2 dingen om na te kijken', 'after one mission')
        go('#/'); need('Nog 2 dingen om na te kijken', 'home with a list'); scan('home todo'); shot('home-todo')
        # An unfinished mission starts from the beginning
        go('#/controle/klaar'); pg.locator('main a.choice', has_text='back-up').click(); pg.wait_for_selector('text=Ik begin')

        # iPhone: in the browser a file, from the home-screen icon an explanation without a download
        fresh(state(platform='ios', checkup={"answers": {}, "last": "2026-12-20", "todo": []}), '#/controle')
        need('Zet in mijn agenda', 'iphone'); need('Google Agenda', 'iphone', False); scan('iphone'); shot('controle-iphone')
        ctx2 = b.new_context(viewport={'width': w, 'height': 800}); ctx2.add_init_script("Object.defineProperty(navigator,'standalone',{value:true})")
        p2 = ctx2.new_page(); p2.goto(BASE); p2.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", state(platform='ios', checkup={"answers": {}, "last": "2026-12-20", "todo": []}))
        p2.wait_for_function('navigator.serviceWorker.controller !== null'); p2.wait_for_timeout(600)
        p2.goto(BASE + '#/controle'); p2.reload(); p2.wait_for_selector('h1')
        if p2.locator('a[href*=".ics"]').count() or 'plusteken' not in p2.inner_text('main'):
            problems.append(f'{w} iphone icon: should explain by hand')
        ctx2.close()

        # Everything done, nothing due
        ids = pg.evaluate("async () => (await (await fetch('/')).text()).length") and json.load(open('missions.json'))
        fresh(state(done={m['id']: date.today().isoformat() for m in ids}))
        need('Zet een herinnering', 'home all done'); scan('home all done'); shot('home-klaar')

        # Text size: chosen on its own screen, kept after a reload and after wiping everything
        fresh(state()); pg.click('a[href="#/tekst"]'); pg.wait_for_timeout(60); scan('text size normal'); shot('tekst')
        px = lambda: float(pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.body')).fontSize)"))
        before = px()
        pg.locator('.size-choice button', has_text='Grootst').click(); pg.wait_for_timeout(60)
        if round(px() / before, 1) != 1.4:
            problems.append(f'{w} text did not grow: {before} -> {px()}')
        shot('tekst-groot')
        pg.reload(); pg.wait_for_selector('h1')
        if saved()['textSize'] != 'larger' or round(px() / before, 1) != 1.4:
            problems.append(f'{w} text size lost after reload')
        go('#/over'); pg.click('text=Alles wissen'); pg.click('text=Ja, wis alles'); pg.wait_for_timeout(100)
        if saved()['textSize'] != 'larger' or saved()['done']:
            problems.append(f'{w} wiping: {saved()}')

        # Every kind of screen in both larger sizes
        for size in ('large', 'larger'):
            fresh(state(textSize=size, done={"updates": "2025-10-10"}, checkup={"answers": {}, "last": "", "todo": []}))
            scan(f'{size} home'); shot(f'{size}-home')
            for h in ('#/welkom', '#/over', '#/tekst', '#/controle', '#/controle/1', '#/controle/5', '#/zoeken', '#/noodkaart', '#/hulp', '#/hulp/besmet', '#/hulp/code', '#/hulp/wachtwoord', '#/hulp/link', '#/bekeken', '#/woorden', '#/overzetten',
                      '#/overzicht', '#/afdrukken/updates', '#/kamer/voordeur', '#/kamer/kluis', '#/oplichting', '#/oplichting/bericht', '#/oplichting/bericht/banken', '#/oplichting/bericht/kbc',
                      '#/oplichting/bericht/belastingen', '#/oplichting/telefoon/bnp', '#/oplichting/telefoon/familie', '#/oplichting/plakken', '#/oplichting/vragen'):
                go(h); scan(f'{size} {h}')
                if h in ('#/oplichting', '#/controle/1', '#/oplichting/bericht/kbc', '#/noodkaart', '#/welkom'):
                    shot(f'{size}-{h[2:].replace("/", "-")}')
            for m in ('noodkaart', 'updates', 'email-slot', 'bank-meldingen', 'gdpr', 'itsme', 'oplichting'):
                fresh(state(textSize=size), f'#/missie/{m}'); scan(f'{size} {m} intro')
                pg.click('text=Ik begin'); pg.wait_for_timeout(40)
                if pg.locator('main button.choice').count():
                    scan(f'{size} {m} choose'); pg.locator('main button.choice').first.click(); pg.wait_for_timeout(40)
                for i in range(12):
                    if 'Goed gedaan' in pg.inner_text('main'):
                        break
                    scan(f'{size} {m} step {i + 1}')
                    if SHOTS and m == 'updates' and i == 0:
                        shot(f'{size}-stap')
                    pg.locator('button.btn.primary').first.click(); pg.wait_for_timeout(25)
        # Printing the emergency card: always the normal size
        go('#/noodkaart'); pg.emulate_media(media='print')
        if pg.evaluate("getComputedStyle(document.querySelector('.noodkaart dd')).fontSize") != '21px':
            problems.append(f'{w} the printed card grows with the text size')
        pg.emulate_media(media='screen')
        print(w, 'done', flush=True)
        ctx.close()
    b.close()
for x in problems[:60]:
    print(x)
print('problems', len(problems), 'errors', errors[:5])
