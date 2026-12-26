"""The drawn menus: the button, the right brand, every drawing in the app in two text sizes, read aloud, and the helper's screen."""
import json, sys
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
WIDTHS = [int(x) for x in (args[0] if args else '390,320,260').split(',')]
SHOTS = '--shots' in sys.argv
MISSIONS = json.load(open('missions.json'))
CARD = {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}
# What the phone says about its own model, through the browser. None: the browser hides it.
MODEL = """m => { Object.defineProperty(Navigator.prototype, 'userAgentData', { configurable: true, get: () => m === null ? undefined : ({ platform: 'Android', getHighEntropyValues: async () => ({ model: m, platformVersion: '14.0.0' }) }) }); }"""
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "card": CARD, "seenIntro": True}
    s.update(kw)
    return json.dumps(s)


with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        for model, expect in ((None, None), ('SM-A546B', 'Samsung'), ('Pixel 8', 'Ander merk'), ('', None)):
            ctx = b.new_context(viewport={'width': w, 'height': 800})
            ctx.add_init_script(f'({MODEL})({json.dumps(model)})')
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

            # The brand: from the phone itself, or asked
            step(1)
            if pg.locator('.menu-screen').count() and pg.locator('.menu-screen').first.is_visible():
                problems.append(f'{w} the drawing is open before anyone asked')
            pg.click('text=Toon het menu'); pg.wait_for_timeout(120)
            on = pg.locator('.menu-drawing .switch button.on')
            got = on.inner_text() if on.count() else None
            if got != expect:
                problems.append(f'{w} model {model!r}: brand {got}, expected {expect}')
            if expect is None and pg.locator('.menu-screen').count():
                problems.append(f'{w} model {model!r}: a drawing without knowing the brand')
            if model is None: shot('menu-vraag')
            pg.locator('.menu-drawing button', has_text='Samsung').click(); pg.wait_for_timeout(30)
            samsung = pg.locator('.menu-drawing').inner_text()
            scan('samsung'); 
            if model is None: shot('menu-samsung')
            pg.locator('.menu-drawing button', has_text='Ander merk').click(); pg.wait_for_timeout(30)
            other = pg.locator('.menu-drawing').inner_text()
            scan('other brand')
            if 'Vergrendelscherm' not in samsung or 'Apparaatontgrendeling' in samsung or 'Apparaatontgrendeling' not in other or 'Vergrendelscherm' in other:
                problems.append(f'{w} the brands are mixed up')
            pg.click('text=Verberg het menu'); pg.wait_for_timeout(30)
            if pg.locator('.menu-drawing').is_visible():
                problems.append(f'{w} the drawing does not close')
            if model is not None:
                ctx.close(); continue

            # Every drawing in the app, on both phones, for every choice, in two text sizes
            n = 0
            for size in ('normal', 'larger'):
                for m in MISSIONS:
                    for c in [o['id'] for o in m['choose']['options']] if m.get('choose') else [None]:
                        steps = [s for s in m['steps'] if (not s.get('only') or c in s['only']) and c not in (s.get('notFor') or [])]
                        for i, s in enumerate(steps):
                            for platform in ('ios', 'android'):
                                blocks = s['blocks'] + (s.get('byChoice') or {}).get(c, []) + s.get(platform, [])
                                want = sum(1 for x in blocks if x['type'] == 'path' and x.get('drawn'))
                                if not want or (platform == 'ios' and not s.get('ios')):
                                    continue
                                pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", state(platform=platform, progress={m['id']: i}, choices={m['id']: c} if c else {}, textSize=size))
                                pg.goto(BASE + '#/missie/' + m['id']); pg.reload(); pg.wait_for_selector('.path')
                                where = f"{m['id']} {i + 1} {platform} {c or ''} {size}"
                                buttons = pg.locator('.menu-toggle')
                                if pg.inner_text('h1') != s['title'] or buttons.count() != want:
                                    problems.append(f"{w} {where}: {buttons.count()} buttons, expected {want} ({pg.inner_text('h1')})"); continue
                                for k in range(want):
                                    buttons.nth(k).click(); pg.wait_for_timeout(30); n += 1
                                    d = pg.locator('.menu-drawing').nth(k)
                                    brands = d.locator('.switch button').count()
                                    for label in (['Ander merk', 'Samsung'] if brands else [None]):
                                        if label: d.locator('.switch button', has_text=label).click(); pg.wait_for_timeout(20)
                                        if not d.locator('.menu-screen').count(): problems.append(f'{w} {where}: nothing drawn')
                                        scan(f'{where} {label or ""}')
                                if size == 'normal': shot(f"menu-{m['id']}-{i + 1}-{platform}{'-' + c if c else ''}")
                                # Nothing from the drawing may be read aloud: the path itself is.
                                if pg.evaluate("() => [...document.querySelectorAll('.menu-drawing')].some(d => !d.hasAttribute('data-noread'))"):
                                    problems.append(f'{w} the drawing would be read aloud')

            # On a helper's phone the brand is always asked, also when that phone is a Samsung
            ctx2 = b.new_context(viewport={'width': w, 'height': 800}); ctx2.add_init_script(f'({MODEL})("SM-A546B")')
            hp = ctx2.new_page(); hp.on('pageerror', lambda e: errors.append(str(e)))
            hp.goto(BASE + '#/helpen/schermslot/2/android'); hp.wait_for_function('navigator.serviceWorker.controller !== null'); hp.wait_for_timeout(600)
            hp.click('text=Toon het menu'); hp.wait_for_timeout(120)
            if hp.locator('.menu-screen').count():
                problems.append(f"{w} helper: the brand of the helper's own phone was used")
            hp.locator('.menu-drawing button', has_text='Samsung').click(); hp.wait_for_timeout(30)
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
