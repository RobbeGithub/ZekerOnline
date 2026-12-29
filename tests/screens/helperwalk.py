"""Helper support: asking for help, the message, and every step as the helper sees it. Nothing is really sent."""
import json, sys, urllib.parse
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
WIDTHS = [int(x) for x in (args[0] if args else '390,320,260').split(',')]
SHOTS, QUICK = '--shots' in sys.argv, '--quick' in sys.argv
MISSIONS = json.load(open('missions.json'))
CARD = {"bankId": "kbc", "bankName": "", "bankPhone": "", "helperName": "An Peeters", "helperPhone": "0470 12 34 56"}
NOCARD = {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}
ANDROID = 'Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "stepsRev": 3, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "card": CARD, "seenIntro": True}
    s.update(kw)
    return json.dumps(s)


with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        for ua in ([ANDROID] if w != 390 else [ANDROID, IPHONE]):
            ctx = b.new_context(viewport={'width': w, 'height': 800}, user_agent=ua)
            pg = ctx.new_page()
            pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            pg.on('pageerror', lambda e: errors.append(str(e)))
            pg.goto(BASE); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)

            def fresh(st, h):
                pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", st)
                pg.goto(BASE + h); pg.reload(); pg.wait_for_selector('h1')

            def go(h):
                pg.goto(BASE + h); pg.wait_for_selector('main h1'); pg.wait_for_timeout(30)

            def scan(where):
                r = pg.evaluate(JS)
                if r:
                    problems.append(f'{w} {where}: overflow {r}')

            def need(text, where, there=True):
                if (text in pg.inner_text('main')) != there:
                    problems.append(f'{w} {where}: "{text}" {"missing" if there else "should not be there"}')

            shot = lambda name: SHOTS and pg.screenshot(path=f'shots/{w}-{name}.png', full_page=True)
            if ua == IPHONE:
                fresh(state(platform=None), '#/vraaghulp/updates/2')
                h = pg.locator('a[href^="sms:"]').get_attribute('href')
                if not h.startswith('sms:+32470123456?&body='):
                    problems.append(f'iphone sms: {h[:60]}')
                ctx.close(); continue

            # From a step, through "Ik zit vast"
            fresh(state(choices={"email-slot": "gmail"}, progress={"email-slot": 1}), '#/missie/email-slot')
            title = pg.inner_text('h1')
            pg.click('text=Ik zit vast'); pg.wait_for_timeout(50); scan('stuck'); shot('vast')
            pg.click('text=Vraag hulp aan An Peeters'); pg.wait_for_timeout(80)
            scan('ask'); shot('vraaghulp')
            sms = pg.locator('a[href^="sms:"]').get_attribute('href')
            body = urllib.parse.unquote(sms.split('body=')[1])
            if not sms.startswith('sms:+32470123456?body=') or title.replace('‘', "'").replace('’', "'") not in body or '#/helpen/email-slot/2/android/gmail' not in body:
                problems.append(f'{w} sms: {sms[:80]} / {body}')
            wa = pg.locator('a[href^="https://wa.me/"]').get_attribute('href')
            if urllib.parse.unquote(wa.split('text=')[1]) != body or '/32470123456?' not in wa:
                problems.append(f'{w} whatsapp: {wa[:80]}')
            if any(x in body for x in ['Peeters', '0470', 'KBC']):
                problems.append(f'{w} the message has something from the card')
            if body.strip() != pg.inner_text('.message-preview').strip():
                problems.append(f'{w} the preview differs from the message')
            pg.click('text=Terug naar de opdracht'); pg.wait_for_timeout(80)
            if pg.inner_text('h1') != title:
                problems.append(f'{w} back at: {pg.inner_text("h1")}')

            # The helper opens the link on a phone that never saw De Huisbewaarder. Nothing may be stored there.
            link = body[body.index('#/helpen'):].split()[0]
            other = b.new_context(viewport={'width': w, 'height': 800}, user_agent=IPHONE)
            hp = other.new_page()
            hp.on('pageerror', lambda e: errors.append(str(e)))
            hp.goto(BASE + link); hp.wait_for_function('navigator.serviceWorker.controller !== null'); hp.wait_for_timeout(600)
            hp.wait_for_selector('.helper-frame')
            if hp.inner_text('.helper-frame h2') != title:
                problems.append(f'{w} helper sees: {hp.inner_text(".helper-frame h2")}')
            if SHOTS:
                hp.screenshot(path=f'shots/{w}-helper.png', full_page=True)
            hp.click('text=Volgende stap'); hp.wait_for_timeout(80)
            if '/3/android/gmail' not in hp.url or hp.evaluate("document.querySelector('.helper-frame').getBoundingClientRect().top") > 60:
                problems.append(f'{w} next step: {hp.url}')
            if hp.evaluate("localStorage.getItem('zekeronline:v1')") is not None:
                problems.append(f'{w} something was stored on the helper\'s phone')
            other.close()

            # Without a trusted person, and from the home screen
            fresh(state(card=NOCARD, done={"noodkaart": "2026-12-01"}), '#/')
            scan('home'); shot('home-014')
            pg.click('text=Vraag hulp aan iemand die u vertrouwt'); pg.wait_for_timeout(80)
            need('1 van de', 'progress message'); need('Zet de naam en het nummer', 'no helper yet'); scan('ask, general'); shot('vraaghulp-algemeen')
            if not pg.locator('a[href^="sms:"]').get_attribute('href').startswith('sms:?body='):
                problems.append(f'{w} sms without a number')
            go('#/vraaghulp/locatie/1'); need('1712', 'location mission'); scan('ask, location')
            go('#/helpen'); need('Zo helpt u iemand', 'general helper page'); scan('helper, general')
            go('#/helpen/bestaatniet/3'); need('Deze stap vinden we niet', 'unknown step')

            # Every step as the helper sees it: no overflow, and no button that works on the helper's own phone
            before = pg.evaluate("localStorage.getItem('zekeronline:v1')")
            n = 0
            for m in MISSIONS if not QUICK else MISSIONS[::6]:
                choices = [o['id'] for o in m['choose']['options']] if m.get('choose') else [None]
                for c in choices:
                    steps = [s for s in m['steps'] if (not s.get('only') or c in s['only']) and c not in (s.get('notFor') or [])]
                    for i in range(len(steps)):
                        for pf in (['iphone', 'android'] if steps[i].get('ios') or steps[i].get('android') else ['computer']):
                            go(f"#/helpen/{m['id']}/{i + 1}/{pf}" + (f'/{c}' if c else '')); n += 1
                            where = f"helper {m['id']} {i + 1} {pf} {c or ''}"
                            if pg.inner_text('.helper-frame h2') != steps[i]['title']:
                                problems.append(f'{w} {where}: shows {pg.inner_text(".helper-frame h2")}')
                            scan(where)
                            bad = pg.locator('.helper-frame a:not(.switch-link):not(.number), .helper-frame select, .helper-frame input').count()
                            if bad:
                                problems.append(f'{w} {where}: {bad} working links or fields')
            if pg.evaluate("localStorage.getItem('zekeronline:v1')") != before:
                problems.append(f'{w} the helper screens changed the stored state')
            print(w, n, 'helper steps')
            ctx.close()
for x in problems:
    print('PROBLEM', x)
print('problems', len(problems), 'errors', errors)
sys.exit(1 if problems or errors else 0)
