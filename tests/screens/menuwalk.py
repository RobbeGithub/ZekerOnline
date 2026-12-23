"""The drawn menus (trial): the button, the right brand, every text size, read aloud, and the helper's screen."""
import json, sys
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
WIDTHS = [int(x) for x in (args[0] if args else '390,320,260').split(',')]
SHOTS = '--shots' in sys.argv
MISSION = next(m for m in json.load(open('missions.json')) if m['id'] == 'schermslot')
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

            # Every drawing, on both phones, in every text size
            n = 0
            for size in ('normal', 'larger'):
                for platform in ('ios', 'android'):
                    for i in range(len(MISSION['steps'])):
                        step(i, platform, size)
                        buttons = pg.locator('.menu-toggle')
                        want = sum(1 for x in MISSION['steps'][i]['blocks'] + MISSION['steps'][i].get(platform, []) if x['type'] == 'path')
                        if buttons.count() != want:
                            problems.append(f'{w} {platform} step {i + 1}: {buttons.count()} buttons, expected {want}')
                        for k in range(buttons.count()):
                            buttons.nth(k).click(); pg.wait_for_timeout(30); n += 1
                            q = pg.locator('.menu-drawing').nth(k).locator('.switch button', has_text='Samsung')
                            if q.count(): q.click()
                        if want:
                            pg.wait_for_timeout(30)
                            if pg.locator('.menu-screen:visible').count() < 3 * want:
                                problems.append(f'{w} {platform} step {i + 1}: only {pg.locator(".menu-screen:visible").count()} drawn screens')
                            scan(f'{platform} step {i + 1} {size}'); shot(f'menu-{platform}-{i + 1}-{size}')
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

            # Not in other missions yet
            pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", state(progress={"updates": 0}))
            pg.goto(BASE + '#/missie/updates'); pg.reload(); pg.wait_for_selector('.path')
            if pg.locator('.menu-toggle').count():
                problems.append(f'{w} the trial is also in another mission')
            print(w, n, 'drawings')
            ctx.close()
for x in problems:
    print('PROBLEM', x)
print('problems', len(problems), 'errors', errors)
sys.exit(1 if problems or errors else 0)
