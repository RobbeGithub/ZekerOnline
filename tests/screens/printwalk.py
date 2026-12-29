"""Print preview of every mission and choice: content complete, no overflow, PDF page count."""
import json, sys, os
from playwright.sync_api import sync_playwright
from pypdf import PdfReader
WIDTHS = [int(w) for w in (sys.argv[1].split(',') if len(sys.argv) > 1 else ['390'])]
PDF = '--pdf' in sys.argv
BASE = 'http://localhost:4173/'
M = json.load(open('missions.json'))
T = json.load(open('topics.json'))['topics']
OVERFLOW_JS = open('overflow_js.txt').read()
os.makedirs('pdf', exist_ok=True)

def state(platform, choices=None, card=None):
    return json.dumps({"v": 1, "stepsRev": 2, "platform": platform, "done": {}, "progress": {}, "choices": choices or {}, "notNeeded": {},
        "card": card or {"bankId": "", "bankName": "", "bankPhone": "", "helperName": "", "helperPhone": ""}, "seenIntro": True, "readRate": "normal"})

problems, errors, pages = [], [], {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for W in WIDTHS:
        ctx = b.new_context(viewport={'width': W, 'height': 844})
        pg = ctx.new_page()
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto(BASE); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(500)
        for m in M:
            opts = [o['id'] for o in m['choose']['options']] if m.get('choose') else [None]
            for opt in opts:
                pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", state('android', {m['id']: opt} if opt else {}))
                pg.goto(BASE + f"#/afdrukken/{m['id']}"); pg.reload(); pg.wait_for_selector('article.paper', timeout=8000)
                steps = [st for st in m['steps'] if (not st.get('only') or opt in st['only']) and opt not in (st.get('notFor') or [])]
                text = pg.inner_text('article.paper')
                for i, st in enumerate(steps):
                    if f"Stap {i+1} van {len(steps)}" not in text: problems.append((m['id'], opt, 'missing step', i+1))
                n = pg.locator('.paper-step').count()
                if n != len(steps): problems.append((m['id'], opt, 'step count', n, len(steps)))
                for dev in ['iPhone', 'Android-gsm', 'Allebei']:
                    btn = pg.locator(f'.switch button:text-is("{dev}")')
                    if btn.count():
                        btn.click(); pg.wait_for_timeout(30)
                        bad = pg.evaluate(OVERFLOW_JS)
                        if bad: problems.append((W, m['id'], opt, dev, bad))
                bad = pg.evaluate(OVERFLOW_JS)
                if bad: problems.append((W, m['id'], opt, bad))
                if PDF and W == WIDTHS[0]:
                    f = f"pdf/{m['id']}{'-'+opt if opt else ''}.pdf"
                    pg.pdf(path=f, format='A4', prefer_css_page_size=True)
                    pages[f] = len(PdfReader(f).pages)
        # The topics of "Leren": all together, and one by one
        for tid in [None] + [t['id'] for t in T]:
            pg.goto(BASE + '#/afdrukken/leren' + (f'/{tid}' if tid else '')); pg.reload(); pg.wait_for_selector('article.paper', timeout=8000)
            text = pg.inner_text('article.paper')
            these = [t for t in T if tid in (None, t['id'])]
            for t in these:
                for line in t['lines'] + [t['title'], t['right'], *t['wrong']]:
                    if line not in text: problems.append((W, 'topic', tid, t['id'], 'missing', line[:50]))
            if pg.locator('.paper-topic').count() != len(these): problems.append((W, 'topic', tid, 'count'))
            bad = pg.evaluate(OVERFLOW_JS)
            if bad: problems.append((W, 'topic', tid, bad))
            if PDF and W == WIDTHS[0]:
                f = f"pdf/leren-{tid or 'alles'}.pdf"
                pg.pdf(path=f, format='A4', prefer_css_page_size=True)
                pages[f] = len(PdfReader(f).pages)
        ctx.close()
    b.close()
for x in problems[:30]: print(x)
if pages:
    vals = sorted(pages.items(), key=lambda kv: -kv[1])
    print('pdf pages max', vals[:6], 'min', vals[-3:], 'total', sum(pages.values()))
print('runs', sum(len(m['choose']['options']) if m.get('choose') else 1 for m in M), 'problems', len(problems), 'errors', errors[:5])
