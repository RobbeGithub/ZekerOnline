"""Walk through every mission, every choice and both platforms. Report problems."""
import json, re, sys
WIDTH = int(sys.argv[1]) if len(sys.argv) > 1 else 390
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:4173/'
src = open('../../src/content/missions/index.ts').read()

def mission_ids(page):
    return page.evaluate("""() => [...document.querySelectorAll('a.mission-row')].map(a => a.getAttribute('href').split('/').pop())""")

def state(platform):
    return json.dumps({"v": 1, "stepsRev": 2, "platform": platform, "done": {}, "progress": {}, "choices": {}, "notNeeded": {},
                       "card": {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}, "seenIntro": True})


OVERFLOW_JS = open('overflow_js.txt').read()
problems, errors, stats = [], [], []
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': WIDTH, 'height': 844}, device_scale_factor=1)
    page = ctx.new_page()
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))

    page.goto(BASE + '#/')
    page.evaluate(f"localStorage.setItem('zekeronline:v1', {json.dumps(state('android'))})")
    page.reload(); page.wait_for_selector('h1')
    rooms = page.evaluate("""() => [...document.querySelectorAll('a.room:not(.wide)')].map(a => a.getAttribute('href'))""")
    all_ids = []
    for r in rooms:
        page.goto(BASE + r); page.wait_for_selector('h1')
        ids = mission_ids(page)
        if not ids: problems.append(f'room {r} has no missions')
        all_ids += ids
    print('rooms', len(rooms), 'missions', len(all_ids))

    for platform in ['ios', 'android']:
        for mid in all_ids:
            # find choices for this mission by visiting the choose screen
            page.goto(BASE + '#/')
            page.evaluate(f"localStorage.setItem('zekeronline:v1', {json.dumps(state(platform))})")
            page.goto(BASE + f'#/missie/{mid}'); page.reload(); page.wait_for_selector('h1')
            # where the explanation comes from: closed at first, and readable when opened
            page.click('details.sources summary')
            over = page.evaluate(OVERFLOW_JS)
            if over: problems.append(f'{platform} {mid} OVERFLOW in the sources: {over}')
            if len(page.inner_text('details.sources')) < 60: problems.append(f'{platform} {mid} no sources')
            page.click('text=Ik begin')
            page.wait_for_timeout(50)
            options = page.evaluate("""() => [...document.querySelectorAll('button.choice')].map(b => b.innerText.split('\\n')[0])""")
            runs = options if options else [None]
            for opt in runs:
                page.goto(BASE + '#/')
                page.evaluate(f"localStorage.setItem('zekeronline:v1', {json.dumps(state(platform))})")
                page.goto(BASE + f'#/missie/{mid}'); page.reload(); page.wait_for_selector('h1')
                page.click('text=Ik begin')
                if opt:
                    page.locator('button.choice', has_text=opt).first.click()
                steps = 0
                for _ in range(15):
                    h1 = page.locator('h1').first.inner_text()
                    body = page.locator('main').inner_text()
                    if 'Goed gedaan' in body:
                        break
                    # empty step: only the title and buttons
                    blocks = page.evaluate("""() => document.querySelectorAll('main .body, main .path, main .note, main .bullets, main .example, main .letter, main .numbers, main .form, main a.btn.secondary:not(.quiet)').length""")
                    if blocks == 0:
                        problems.append(f'{platform} {mid} [{opt}] empty step: {h1}')
                    over = page.evaluate(OVERFLOW_JS)
                    if over:
                        problems.append(f'{platform} {mid} [{opt}] OVERFLOW on "{h1}": {over}')
                    if 'undefined' in body or 'null' in body.split():
                        problems.append(f'{platform} {mid} [{opt}] text undefined on: {h1}')
                    steps += 1
                    btn = page.locator('button.btn.primary').first
                    btn.click()
                    page.wait_for_timeout(30)
                else:
                    problems.append(f'{platform} {mid} [{opt}] never finished')
                stats.append((platform, mid, opt, steps))

    # other screens
    for route in ['#/', '#/welkom', '#/bekeken', '#/hulp', '#/noodkaart', '#/over', '#/oplichting', '#/kamer/bureau', '#/kamer/noodkit', '#/kamer/voordeur']:
        page.goto(BASE + route); page.wait_for_selector('h1')
        over = page.evaluate(OVERFLOW_JS)
        if over: problems.append(f'OVERFLOW on {route}: {over}')
    page.goto(BASE + '#/hulp'); page.wait_for_selector('h1')
    n = page.locator('button.choice').count()
    for i in range(n):
        page.goto(BASE + '#/'); page.wait_for_selector('h1')
        page.goto(BASE + '#/hulp'); page.wait_for_selector('button.choice')
        page.locator('button.choice').nth(i).click()
        page.wait_for_timeout(30)
        label = page.inner_text('h1')
        over = page.evaluate(OVERFLOW_JS)
        if over: problems.append(f'OVERFLOW on situation "{label}": {over}')
        # every button to another situation or mission must open it
        for href in page.eval_on_selector_all('.actions-list a[href^="#/"]', 'as => as.map(a => a.getAttribute("href"))'):
            page.goto(BASE + '#/'); page.wait_for_selector('h1')
            page.goto(BASE + href); page.wait_for_selector('h1'); page.wait_for_timeout(30)
            if page.inner_text('h1') in (label, 'Er ging iets mis. Wat is er gebeurd?') or not page.locator('.actions-list, .btn.primary').count():
                problems.append(f'situation "{label}": {href} opens nothing')
    print('emergency situations', n)

    # every bank: the emergency card and the step about the bank's own app
    page.goto(BASE + '#/'); page.wait_for_selector('h1')
    one = json.loads(state('android')); one['progress'] = {'bank-meldingen': 0}
    page.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(one))
    page.goto(BASE + '#/missie/bank-meldingen'); page.reload(); page.wait_for_selector('select')
    banks = page.eval_on_selector_all('select option', 'os => os.map(o => [o.value, o.textContent]).filter(o => o[0])')
    for bank, name in banks:
        one['card']['bankId'] = bank
        for route in ('#/missie/bank-meldingen', '#/noodkaart'):
            page.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(one))
            page.goto(BASE + route); page.reload(); page.wait_for_selector('h1')
            text = page.inner_text('main')
            over = page.evaluate(OVERFLOW_JS)
            if over: problems.append(f'OVERFLOW for bank {bank} on {route}: {over}')
            if 'undefined' in text: problems.append(f'bank {bank} on {route}: undefined')
            if route == '#/noodkaart' and bank != 'andere' and name not in text: problems.append(f'bank {bank}: not on the card')
    print('banks', len(banks))
    b.close()

print('width', WIDTH, 'runs', len(stats))
print('problems', len(problems))
for x in problems: print(' -', x)
print('console errors', len(errors))
for e in errors[:10]: print(' !', e)
