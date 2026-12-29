"""Walk through "Is dit oplichting?": every sender by message and by phone, the paste box, the five questions, and the back button.
Also checks that pasted text never reaches storage, the address bar or the network."""
import json, sys
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
WIDTHS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '390,320,260').split(',')]
SHOTS = '--shots' in sys.argv
QUICK = '--quick' in sys.argv  # while building: skip most of the 96 sender screens
st = {"v": 1, "stepsRev": 4, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {},
      "card": {"bankId": "kbc", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}, "seenIntro": True}
MOCK = open('readwalk.py').read().split('MOCK = """')[1].split('"""')[0] % 'true'
SECRET = 'bpost: uw pakket wacht. Betaal vandaag nog € 1,99 via bpost-pakket-info.com/zwpq7'
problems, errors, requests = [], [], []


def scan(pg, w, where):
    r = pg.evaluate(JS)
    if r:
        problems.append(f'{w} {where}: overflow {r}')
    body = pg.inner_text('main').lower()
    for bad in ('is veilig', 'lijkt veilig', 'undefined', 'null', 'nan'):
        if f' {bad}' in f' {body}':
            problems.append(f'{w} {where}: text contains "{bad}"')


with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        ctx = b.new_context(viewport={'width': w, 'height': 800}, device_scale_factor=2 if SHOTS else 1, permissions=['clipboard-read', 'clipboard-write'])
        pg = ctx.new_page()
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto(BASE)
        pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st))
        pg.wait_for_function('navigator.serviceWorker.controller', timeout=10000)
        pg.wait_for_timeout(600)
        pg.reload()
        shot = lambda name: SHOTS and pg.screenshot(path=f'shots/{w}-{name}.png', full_page=True)
        go = lambda h: (pg.goto(BASE + h), pg.wait_for_selector('h1'), pg.wait_for_timeout(40))

        go('#/oplichting'); scan(pg, w, 'start'); shot('start')
        seen = 0
        for how in ('bericht', 'telefoon'):
            go(f'#/oplichting/{how}'); scan(pg, w, f'{how} groups'); shot(f'{how}-groups')
            groups = pg.eval_on_selector_all('main a.choice', 'a => a.map(x => x.getAttribute("href"))')
            for g in groups[:1] if QUICK else groups:
                go(g); scan(pg, w, g)
                kids = [k for k in pg.eval_on_selector_all('main a.choice', 'a => a.map(x => x.getAttribute("href"))') if k.startswith(f'#/oplichting/{how}/') and not k.endswith('/anders')]
                if g.endswith('/banken'):
                    shot(f'{how}-banken')
                    if not kids[0].endswith('/kbc'):
                        problems.append(f'{w} own bank is not first')
                for k in kids or [g]:
                    go(k); scan(pg, w, k); seen += 1
                    if how == 'bericht':
                        for i in range(pg.locator('main button.choice').count()):
                            pg.locator('main button.choice').nth(i).click(); pg.wait_for_timeout(15)
                            scan(pg, w, f'{k} answer {i}')
                            if pg.locator('.result').count() != 1:
                                problems.append(f'{w} {k} answer {i}: no result')
                            if k.endswith(('/kbc', '/belastingen')) and i in (0, 1):
                                shot(f'bericht-{k.split("/")[-1]}-{i}')
                    elif k.endswith(('/kbc', '/bnp', '/bpost', '/familie')):
                        shot(f'telefoon-{k.split("/")[-1]}')
        if seen < 90 and not QUICK:
            problems.append(f'{w} only {seen} sender screens seen')

        # The third choice jumps to the questions further down
        go('#/noodkaart'); go('#/oplichting'); pg.locator('main button.choice', has_text='Iets anders').click(); pg.wait_for_timeout(900)
        top = pg.locator('.jump-target').bounding_box()['y']
        if not -5 <= top <= 400 or pg.evaluate('scrollY') < 100:
            problems.append(f'{w} the third choice did not jump to the questions: {top}')

        # The phone's back button goes one step back
        go('#/oplichting')
        for label in ('Een bericht', 'Een pakjesdienst', 'bpost'):
            pg.locator('main a.choice', has_text=label).first.click(); pg.wait_for_timeout(60)
        if not pg.url.endswith('/bericht/bpost'):
            problems.append(f'{w} tapping did not reach bpost: {pg.url}')
        pg.go_back(); pg.wait_for_timeout(60)
        if not pg.url.endswith('/bericht/pakjes'):
            problems.append(f'{w} back went to {pg.url}')

        # Paste
        go('#/oplichting/plakken'); scan(pg, w, 'paste empty'); shot('plakken-leeg')
        pg.locator('button', has_text='Kijk na').click(); pg.wait_for_timeout(40)
        if 'nog niets' not in pg.inner_text('main'):
            problems.append(f'{w} no hint for an empty box')
        pg.on('request', lambda r: requests.append(r.url))
        requests.clear()
        pg.evaluate('t => navigator.clipboard.writeText(t)', SECRET)
        pg.locator('button', has_text='Plakken').first.click(); pg.wait_for_selector('.result')
        pg.wait_for_timeout(500); scan(pg, w, 'paste result'); shot('plakken-bpost')
        body = pg.inner_text('main')
        for need in ('sterk op oplichting', 'geen bekend adres van bpost', 'bpost.be', 'vandaag nog'):
            if need not in body:
                problems.append(f'{w} paste result misses "{need}"')
        stored = pg.evaluate('JSON.stringify(localStorage) + JSON.stringify(sessionStorage) + location.href + JSON.stringify(history.state)')
        if 'zwpq7' in stored:
            problems.append(f'{w} pasted text was stored')
        if pg.locator('main a[href*="pakket-info"]').count():
            problems.append(f'{w} the false link can be tapped')
        for t, name in (('016 43 20 00', 'nummer'), ('Dag Jan, tot morgen!', 'niets'), ('https://www.kbc.be/particulieren', 'echt'),
                        ('https://' + 'heel-lang-adres-zonder-einde' * 5 + '.example.com/' + 'x' * 120, 'lang'),
                        ('Hallo mama, mijn gsm is kapot, dit is mijn nieuw nummer +44 7911 123456. Kun je vandaag nog € 850 betalen? Zeg niets tegen papa, vertel het aan niemand.', 'mama')):
            pg.locator('textarea').fill(t); pg.locator('button', has_text='Kijk na').click(); pg.wait_for_selector('.result'); pg.wait_for_timeout(300)
            scan(pg, w, f'paste {name}'); shot(f'plakken-{name}')
        pg.locator('button', has_text='Wissen').click(); pg.wait_for_timeout(40)
        if pg.input_value('textarea') or pg.locator('.result').count():
            problems.append(f'{w} clear did not clear')
        if requests:
            problems.append(f'{w} network requests while checking: {requests[:3]}')
        pg.locator('textarea').fill(SECRET)
        go('#/oplichting'); go('#/oplichting/plakken')
        if pg.input_value('textarea'):
            problems.append(f'{w} text still there after leaving the screen')

        # Read aloud: addresses and numbers must make sense by ear
        ctx2 = b.new_context(viewport={'width': w, 'height': 800}); ctx2.add_init_script(MOCK); rd = ctx2.new_page()
        rd.goto(BASE); rd.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st))
        rd.wait_for_function('navigator.serviceWorker.controller', timeout=10000); rd.wait_for_timeout(600)
        for h, musts in (('bericht/kbc', ['Echt is: kbc punt be', 'Vals is: kbc streepje beveiliging punt com']), ('telefoon/kbc', ['0 1 6, 4 3, 2 0, 0 0', 'Hang op'])):
            rd.goto(BASE + '#/oplichting/' + h); rd.wait_for_selector('button.read-aloud'); rd.wait_for_timeout(100)
            rd.evaluate('window.__spoken = []'); rd.click('button.read-aloud'); rd.wait_for_timeout(1200)
            joined = ' | '.join(rd.evaluate('window.__spoken'))
            for m in musts:
                if m not in joined:
                    problems.append(f'{w} read aloud {h} misses "{m}": {joined[:300]}')
            if w == WIDTHS[0]:
                print(joined)
        ctx2.close()

        # Five questions
        for answer, title in (('Ja', 'sterk op oplichting'), ('Nee', 'Geen bekende alarmsignalen')):
            # On the start screen and on their own screen; the emergency card first, so each screen starts fresh
            for h, name in (('#/oplichting', 'start'), ('#/oplichting/vragen', 'vragen')):
                go('#/noodkaart'); go(h)
                if pg.locator('.result').count():
                    problems.append(f'{w} {name}: result before answering')
                for i in range(5):
                    pg.locator('ol.questions > li').nth(i).locator('button', has_text=answer).click()
                pg.wait_for_timeout(40); scan(pg, w, f'{name} questions {answer}'); shot(f'{name}-{answer}')
                if title not in pg.inner_text('.result'):
                    problems.append(f'{w} {name} questions {answer}: wrong result')
        print(w, 'sender screens', seen, flush=True)
        ctx.close()
    b.close()
for x in problems[:40]:
    print(x)
print('problems', len(problems), 'errors', errors[:5])
