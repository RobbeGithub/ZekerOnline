import json
from playwright.sync_api import sync_playwright
JS=open('overflow_js.txt').read()
st={"v":1,"stepsRev":4,"platform":"android","done":{},"progress":{},"choices":{},"notNeeded":{},"card":{"bankId":"","bankName":"","bankPhone":"","helperName":"","helperPhone":""},"seenIntro":True}
problems=0; errors=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,320,260):
        pg=b.new_page(viewport={'width':w,'height':800}, device_scale_factor=2)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto('http://localhost:4173/'); pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st)); pg.reload(); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)
        # mission gsm-nummer intro + step 1
        pg.goto('http://localhost:4173/#/missie/gsm-nummer'); pg.wait_for_timeout(300)
        terms=pg.locator('button.term').all_inner_texts()
        if not terms: problems+=1; print(w,'no terms on intro')
        ids=[t.lower() for t in terms]
        if len(ids)!=len(set(ids)): print(w,'note: same word twice on intro', terms)
        pg.click('button.btn.primary'); pg.wait_for_timeout(200)
        terms2=pg.locator('button.term').all_inner_texts()
        if w==390: print('intro terms:',terms,'| step1 terms:',terms2)
        pg.locator('button.term').first.click(); pg.wait_for_timeout(200)
        if not pg.locator('dialog.term-sheet[open]').count(): problems+=1; print(w,'sheet not open')
        r=pg.evaluate(JS)
        if r: problems+=1; print(w,'overflow with sheet',r)
        if w==320: pg.screenshot(path='v9_sheet.png')
        pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
        if pg.locator('dialog.term-sheet[open]').count(): problems+=1; print(w,'esc did not close')
        # re-render: tapping something that re-renders shouldn't drop underlines
        before=pg.locator('button.term').count()
        pg.locator('button.term').first.click(); pg.wait_for_timeout(100); pg.click('dialog.term-sheet >> text=Begrepen'); pg.wait_for_timeout(100)
        after=pg.locator('button.term').count()
        if before!=after: problems+=1; print(w,'underlines changed after closing',before,after)
        # word list
        pg.goto('http://localhost:4173/#/woorden/puk'); pg.wait_for_timeout(400)
        if not pg.locator('#woord-puk.focus').count(): problems+=1; print(w,'focus missing')
        if pg.evaluate(JS): problems+=1; print(w,'overflow wordlist', pg.evaluate(JS))
        # search
        pg.goto('http://localhost:4173/#/zoeken'); pg.wait_for_timeout(200); pg.fill('#zoek','wat is phishing'); pg.wait_for_timeout(150)
        hs=pg.locator('h2.h3').all_inner_texts()
        if not hs or hs[0]!='Wat betekent het?': problems+=1; print(w,'search groups',hs)
        pg.close()
    b.close()
print('problems',problems,'errors',errors[:3])
