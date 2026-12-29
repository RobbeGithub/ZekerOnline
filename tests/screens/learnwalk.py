"""'Leren' in the practice corner: every topic with a wrong and a right answer, the two green ticks, old links and old ticks."""
import json, sys
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
WIDTHS = [int(x) for x in (args[0] if args else '390,320,260').split(',')]
SHOTS = '--shots' in sys.argv
D = json.load(open('topics.json'))
T = D['topics']
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "stepsRev": 3, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "seenIntro": True,
         "card": {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}}
    s.update(kw)
    return json.dumps(s)


with sync_playwright() as p:
    b = p.chromium.launch()
    for w in WIDTHS:
        for size in ('normal', 'larger'):
            ctx = b.new_context(viewport={'width': w, 'height': 800})
            pg = ctx.new_page()
            pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            pg.on('pageerror', lambda e: errors.append(str(e)))
            pg.goto(BASE); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)

            def fresh(st, h):
                pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", st)
                pg.goto(BASE + h); pg.reload(); pg.wait_for_selector('h1')

            def bad(text): problems.append(f'{w} {size} {text}')

            def scan(where):
                r = pg.evaluate(JS)
                if r: bad(f'{where}: overflow {r}')

            def need(text, where, there=True):
                if (text in pg.inner_text('main')) != there: bad(f'{where}: "{text}" {"missing" if there else "should not be there"}')

            shot = lambda name: SHOTS and pg.screenshot(path=f'shots/{w}-{size}-{name}.png', full_page=True)
            saved = lambda: json.loads(pg.evaluate("localStorage.getItem('zekeronline:v1')"))

            fresh(state(textSize=size), '#/')
            pg.click('a.room.wide'); pg.wait_for_selector('.practice-part')
            scan('start'); shot('start')
            pg.click('text=Begin met leren'); pg.wait_for_selector('.topic-row'); scan('list'); shot('lijst')
            if pg.locator('.topic-row').count() != len(T): bad('not every topic is in the list')
            pg.click('text=Begin met het eerste onderwerp')
            for n, t in enumerate(T):
                pg.wait_for_function('t => document.querySelector("h1").textContent === t', arg=t['title'])
                pg.wait_for_timeout(30)
                if pg.evaluate('scrollY') > 5: bad(f'{t["id"]}: does not start at the top')
                scan(t['id'])
                text = pg.inner_text('main')
                for line in t['lines']:
                    if line not in text: bad(f'{t["id"]}: line missing: {line[:50]}')
                need(f'Onderwerp {n + 1} van {len(T)}', t['id']); need('Maak het oplichters moeilijk', f'{t["id"]} before', False)
                need('Volgend onderwerp', f'{t["id"]} before', False)
                if n in (0, 5, 11): shot(f'onderwerp{n + 1}')
                pg.locator('.topic-question button.choice', has_text=t['wrong'][0]).first.click(); pg.wait_for_selector('.practice-result')
                need('Niet helemaal', t['id']); scan(f'{t["id"]} wrong')
                if saved().get('practice', {}).get('learned', {}).get(t['id']): bad(f'{t["id"]}: learned after a wrong answer')
                pg.locator('.topic-question button.choice').filter(has_text=t['right']).first.click(); pg.wait_for_timeout(60)
                need('Juist.', t['id']); scan(f'{t["id"]} right')
                if n in (0, 11): shot(f'onderwerp{n + 1}-na')
                if not saved()['practice']['learned'].get(t['id']): bad(f'{t["id"]}: not saved')
                if pg.locator('section.card a.choice').count() != t['missions']: bad(f'{t["id"]}: missions')
                if n < len(T) - 1: pg.click('text=Volgend onderwerp')
            need('uw groene vinkje van ‘Leren’', 'last topic')
            pg.click('text=Naar de oefenhoek'); pg.wait_for_selector('.practice-part')
            if pg.locator('.practice-part .chip.done').count() != 1: bad('start: not one tick')
            pg.goto(BASE + '#/oefenen/leren'); pg.wait_for_selector('.topic-row'); scan('list, all learned'); shot('lijst-klaar')
            if pg.locator('.topic-row.learned').count() != len(T): bad('list: not everything is learned')
            pg.goto(BASE + '#/'); pg.wait_for_selector('a.room.wide.busy'); scan('home'); shot('home')

            # Both ticks
            s = saved(); s['practice']['done'] = '2026-12-24'; fresh(json.dumps(s), '#/')
            pg.wait_for_selector('a.room.wide.done'); pg.click('a.room.wide'); pg.wait_for_selector('.practice-part'); need('beide groene vinkjes', 'both ticks'); scan('both ticks'); shot('beide')

            # Old links, and the ticks of the missions that became topics
            fresh(state(done={k: '2026-12-20' for k in D['moved']}, textSize=size), '#/')
            for mission, topic in D['moved'].items():
                title = next(t['title'] for t in T if t['id'] == topic)
                pg.goto(BASE + '#/'); pg.goto(BASE + f'#/missie/{mission}'); pg.wait_for_timeout(60)
                if pg.inner_text('h1') != title: bad(f'old link {mission}: {pg.inner_text("h1")}')
                need('geleerd', f'old tick {mission}')
            for h, href in (('#/oefenen/leren', '#/afdrukken/leren'), (f'#/oefenen/leren/{T[0]["id"]}', f'#/afdrukken/leren/{T[0]["id"]}')):
                pg.goto(BASE + h); pg.wait_for_selector(f'a.handoff-link[href="{href}"]')
                pg.click('a.handoff-link'); pg.wait_for_selector('article.paper'); scan(f'print {href}')
                pg.locator('a.back').first.click(); pg.wait_for_timeout(60)
                if not pg.url.endswith(h): bad(f'print {href}: back goes to {pg.url}')
            pg.goto(BASE + '#/oefenen/leren/bestaat-niet'); pg.wait_for_timeout(60)
            if pg.locator('.topic-row').count() != len(T): bad('an unknown topic should open the list')
            print(w, size, len(T), 'topics')
            ctx.close()
for x in problems:
    print('PROBLEM', x)
print('problems', len(problems), 'errors', errors)
sys.exit(1 if problems or errors else 0)
