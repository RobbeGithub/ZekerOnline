"""The practice corner: whole rounds with right and wrong answers, stopping and going on, and all 100 questions on screen."""
import json, sys
from playwright.sync_api import sync_playwright
JS = open('overflow_js.txt').read()
BASE = 'http://localhost:4173/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
WIDTHS = [int(x) for x in (args[0] if args else '390,320,260').split(',')]
SHOTS, QUICK = '--shots' in sys.argv, '--quick' in sys.argv
Q = json.load(open('practice.json'))
problems, errors = [], []


def state(**kw):
    s = {"v": 1, "stepsRev": 3, "platform": "android", "done": {}, "progress": {}, "choices": {}, "notNeeded": {}, "seenIntro": True,
         "card": {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}}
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

        def fresh(st, h):
            pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", st)
            pg.goto(BASE + h); pg.reload(); pg.wait_for_selector('h1')

        def scan(where):
            r = pg.evaluate(JS)
            if r:
                problems.append(f'{w} {where}: overflow {r}')

        def need(text, where, there=True):
            if (text in pg.inner_text('main')) != there:
                problems.append(f'{w} {where}: "{text}" {"missing" if there else "should not be there"}')

        shot = lambda name: SHOTS and pg.screenshot(path=f'shots/{w}-{name}.png', full_page=True)
        saved = lambda: json.loads(pg.evaluate("localStorage.getItem('zekeronline:v1')"))['practice']

        def current():
            r = saved()['round']
            left = [i for i in r['ids'] if i not in r['first']]
            return left[0] if left else (r['missed'][0] if r['missed'] else None)

        def answer(right=True, name=None):
            """Answers the question on screen, and checks the explanation."""
            qid = current(); q = Q[qid]
            scan(f'question {qid}')
            buttons = pg.locator('.real-or-scam button, .choice-list button')
            texts = [t.strip() for t in buttons.all_inner_texts()]
            if sorted(texts) != sorted(q['options']):
                problems.append(f'{w} {qid}: options {texts}')
            pickt = q['right'] if right else next(o for o in q['options'] if o != q['right'])
            if name: shot(name)
            buttons.nth(texts.index(pickt)).click(); pg.wait_for_selector('.practice-result'); pg.wait_for_timeout(100)
            if ('Niet helemaal' in pg.inner_text('.practice-result')) == right:
                problems.append(f'{w} {qid}: wrong verdict')
            if len(pg.inner_text('.practice-result')) < 40:
                problems.append(f'{w} {qid}: no explanation')
            box = pg.locator('.practice-result').bounding_box()
            if box['y'] + min(box['height'], 700) > 801 and box['y'] > 1:
                problems.append(f'{w} {qid}: explanation not in view ({box})')
            scan(f'answer {qid}')
            if name: shot(name + '-na')
            pg.locator('main button', has_text='Verder').click(); pg.wait_for_timeout(20)
            return qid

        fresh(state(), '#/')
        need('Oefenhoek', 'home'); scan('home'); shot('home-015')
        pg.click('a.room.wide'); pg.wait_for_timeout(60)
        scan('start'); shot('oefenhoek')
        need('1. Leren', 'start'); need('2. Oefenen', 'start')
        pg.locator('main button', has_text='Begin met oefenen').click(); pg.wait_for_selector('.progress')
        for i in range(20):
            if i in (5, 10, 15):
                need(f'Niveau {i // 5} van 4 klaar', f'pause {i}'); scan(f'pause {i}')
                if i == 5: shot('oefenen-pauze')
                pg.locator('main button', has_text='Naar niveau').click(); pg.wait_for_timeout(20)
            if i == 7:  # stop, and go on from the home screen
                before = current()
                pg.goto(BASE + '#/'); pg.reload(); pg.wait_for_selector('a.room.wide')
                if 'Bezig' not in pg.inner_text('a.room.wide'): problems.append(f'{w} home: not busy')
                pg.click('a.room.wide'); pg.click('text=Verder met vraag 8'); pg.wait_for_selector('.progress')
                if current() != before: problems.append(f'{w} another question after a stop')
            need(f'Vraag {i + 1} van 20', f'question {i + 1}')
            answer(right=i not in (2, 11), name=f'vraag{i + 1}' if i in (1, 2, 11, 16) else None)
        need('komen de 2 vragen terug', 'after 20'); scan('before the missed ones'); shot('oefenen-terug')
        pg.locator('main button', has_text='Probeer ze opnieuw').click(); pg.wait_for_timeout(20)
        need('Nog eens proberen', 'again'); answer(right=False); answer(); answer()
        need('Alle 20 vragen zijn juist', 'finished'); need('18 vragen had u meteen juist', 'finished'); scan('finished'); shot('oefenen-klaar')
        first = saved()['round']['ids']
        if not saved()['done']: problems.append(f'{w} no green tick saved')
        pg.click('text=Terug naar uw huis'); pg.wait_for_selector('a.room.wide.busy')
        if 'Oefenen: klaar' not in pg.inner_text('a.room.wide'): problems.append(f'{w} home: the test is not shown as done')
        shot('home-klaar')

        # The next rounds: other questions, until all 100 were on screen
        for r in range(len(Q) // 20 - 1 if not QUICK else 1):
            pg.click('a.room.wide'); pg.locator('main button', has_text='Begin een nieuwe ronde').click(); pg.wait_for_selector('.progress')
            ids = saved()['round']['ids']
            if set(ids) & set(first): problems.append(f'{w} round {r + 2}: questions come back too early')
            first += ids
            for i in range(20):
                if i in (5, 10, 15): pg.locator('main button', has_text='Naar niveau').click(); pg.wait_for_timeout(10)
                answer()
            need('En dat van de eerste keer', 'perfect round')
            pg.click('text=Terug naar uw huis'); pg.wait_for_selector('a.room.wide.busy')

        # The largest text
        fresh(state(textSize='larger', practice={"done": "", "rounds": 1, "seen": {}, "round": {"ids": sorted(Q, key=lambda i: Q[i]['level'])[:5] + ['code-ongevraagd'], "first": {}, "missed": []}}), '#/')
        scan('home A++'); shot('home-A2')
        pg.goto(BASE + '#/oefenen/vraag'); pg.wait_for_selector('.progress')
        for i in range(5): answer()
        pg.locator('main button', has_text='Naar niveau').click(); answer(name='A2')
        print(w, len(set(first)), 'questions seen')
        ctx.close()
for x in problems:
    print('PROBLEM', x)
print('problems', len(problems), 'errors', errors)
sys.exit(1 if problems or errors else 0)
