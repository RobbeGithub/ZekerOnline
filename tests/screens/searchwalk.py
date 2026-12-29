import json, sys
from playwright.sync_api import sync_playwright
JS=open('overflow_js.txt').read()
QUERIES=['', 'mijn bank belt', 'gsm gestolen', 'sms over een pakje', 'facebook gehackt', 'nieuwe gsm', 'virus op mijn computer', 'card stop', 'identiteitskaart kwijt', 'wachtwoort', 'xyzzy', 'iemand volgt mij', 'Bijzonderlangwoordzonderspatiesdatnergensbestaat']
st={"v":1,"stepsRev":4,"platform":"android","done":{"email-wachtwoord":"2026-12-20"},"progress":{"bank-limieten":2},"choices":{},"notNeeded":{},"card":{"bankId":"","bankName":"","bankPhone":"","helperName":"","helperPhone":""},"seenIntro":True}
problems=0; errors=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,320,260):
        pg=b.new_page(viewport={'width':w,'height':800})
        pg.on('console', lambda m: errors.append(m.text) if m.type=='error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto('http://localhost:4173/'); pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st)); pg.reload(); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)
        pg.goto('http://localhost:4173/#/zoeken'); pg.wait_for_timeout(300)
        for q in QUERIES:
            print(w, repr(q), pg.url[-20:], flush=True); pg.fill('#zoek', q); pg.wait_for_timeout(120)
            r=pg.evaluate(JS)
            if r: problems+=1; print(w, repr(q), r)
        # tap a suggestion and a result, then go back: query kept
        pg.fill('#zoek',''); pg.click('button.suggestion >> nth=0'); pg.wait_for_timeout(100)
        first=pg.locator('main a.choice').first; href=first.get_attribute('href'); first.click(); pg.wait_for_timeout(200)
        pg.go_back(); pg.wait_for_timeout(300)
        kept=pg.input_value('#zoek')
        if kept!='Mijn bank belt': problems+=1; print(w,'query not kept after back:',repr(kept))
        # home entry
        pg.goto('http://localhost:4173/#/'); pg.wait_for_timeout(200)
        if pg.evaluate(JS): problems+=1; print(w,'home overflow')
        pg.click('a.search-entry'); pg.wait_for_timeout(200)
        if not pg.url.endswith('#/zoeken'): problems+=1; print(w,'entry did not open search')
        # emergency deep link
        pg.goto('http://localhost:4173/#/hulp/besmet'); pg.wait_for_timeout(200)
        if 'besmet' not in pg.inner_text('h1'): problems+=1; print(w,'deep link failed')
        pg.close()
    b.close()
print('problems',problems,'errors',len(errors), errors[:3])
