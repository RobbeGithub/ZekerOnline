"""The drawn menus: the button, every drawing in the app in two text sizes, read aloud, and the helper's screen."""
import json, sys
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
WIDTHS = [int(x) for x in (args[0] if args else '390,320,260').split(',')]
SHOTS = '--shots' in sys.argv
MISSIONS = json.load(open('missions.json'))
CARD = {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "stepsRev": 4, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "card": CARD, "seenIntro": True}
    s.update(kw)
    return json.dumps(s)


with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        ctx = b.new_context(viewport={'width': w, 'height': 800})
        pg = ctx.new_page()
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto(BASE); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)

        def step(i, platform='android', size='normal'):
            pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", state(platform=platform, progress={"schermslot": i}, textSize=size))
            pg.goto(BASE + '#/missie/schermslot'); pg.reload(); pg.wait_for_selector('h1')

        def scan(where):
            r = pg.evaluate(JS)
            if r:
                problems.append(f'{w} {where}: overflow {r}')

        shot = lambda name: SHOTS and pg.screenshot(path=f'shots/{w}-{name}.png', full_page=True)

        # Opens and closes, and never asks for a brand
        step(2, 'ios')
        if pg.locator('.menu-screen').count() and pg.locator('.menu-screen').first.is_visible():
            problems.append(f'{w} the drawing is open before anyone asked')
        pg.click('text=Toon het menu'); pg.wait_for_timeout(60)
        if not pg.locator('.menu-screen').first.is_visible():
            problems.append(f'{w} the drawing does not open')
        scan('open'); shot('menu-open')
        pg.click('text=Verberg het menu'); pg.wait_for_timeout(30)
        if pg.locator('.menu-drawing').is_visible():
            problems.append(f'{w} the drawing does not close')

        # Every drawing in the app, on both phones, for every choice, in two text sizes
        n = 0
        for size in ('normal', 'larger'):
            for m in MISSIONS:
                for c in [o['id'] for o in m['choose']['options']] if m.get('choose') else [None]:
                    steps = [s for s in m['steps'] if (not s.get('only') or c in s['only']) and c not in (s.get('notFor') or [])]
                    for i, s in enumerate(steps):
                        for platform in ('ios', 'android'):
                            blocks = s['blocks'] + (s.get('byChoice') or {}).get(c, []) + s.get(platform, [])
                            blocks = [y for x in blocks if c not in (x.get('notFor') or []) for y in (x['blocks'] if x['type'] == 'more' else [x])]
                            want = sum(1 for x in blocks if x['type'] == 'path' and x.get('drawn'))
                            if not want or (platform == 'ios' and not s.get('ios')):
                                continue
                            pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", state(platform=platform, progress={m['id']: i}, choices={m['id']: c} if c else {}, textSize=size))
                            pg.goto(BASE + '#/missie/' + m['id']); pg.reload(); pg.wait_for_selector('.path', state='attached')
                            for t in pg.locator('.more-toggle').all(): t.click()
                            where = f"{m['id']} {i + 1} {platform} {c or ''} {size}"
                            buttons = pg.locator('.menu-toggle')
                            if pg.inner_text('h1') != s['title'] or buttons.count() != want:
                                problems.append(f"{w} {where}: {buttons.count()} buttons, expected {want} ({pg.inner_text('h1')})"); continue
                            for k in range(want):
                                buttons.nth(k).click(); pg.wait_for_timeout(30); n += 1
                                d = pg.locator('.menu-drawing').nth(k)
                                if not d.locator('.menu-screen').count(): problems.append(f'{w} {where}: nothing drawn')
                                if d.locator('.switch').count(): problems.append(f'{w} {where}: the drawing asks something')
                                scan(where)
                            if size == 'normal': shot(f"menu-{m['id']}-{i + 1}-{platform}{'-' + c if c else ''}")
                            # Nothing from the drawing may be read aloud: the path itself is.
                            if pg.evaluate("() => [...document.querySelectorAll('.menu-drawing')].some(d => !d.hasAttribute('data-noread'))"):
                                problems.append(f'{w} the drawing would be read aloud')

        # On a helper's phone
        ctx2 = b.new_context(viewport={'width': w, 'height': 800})
        hp = ctx2.new_page(); hp.on('pageerror', lambda e: errors.append(str(e)))
        hp.goto(BASE + '#/helpen/schermslot/3/ios'); hp.wait_for_function('navigator.serviceWorker.controller !== null'); hp.wait_for_timeout(600)
        hp.click('text=Toon het menu'); hp.wait_for_timeout(60)
        if not hp.locator('.menu-screen').count():
            problems.append(f'{w} helper: nothing drawn')
        r = hp.evaluate(JS)
        if r: problems.append(f'{w} helper: overflow {r}')
        if hp.evaluate("localStorage.getItem('zekeronline:v1')") is not None:
            problems.append(f'{w} helper: something was stored')
        ctx2.close()

        print(w, n, 'drawings')
        ctx.close()
for x in problems:
    print('PROBLEM', x)
print('problems', len(problems), 'errors', errors)
sys.exit(1 if problems or errors else 0)
