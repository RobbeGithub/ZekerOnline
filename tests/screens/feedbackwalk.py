import json
from playwright.sync_api import sync_playwright
JS=open('overflow_js.txt').read()
st={"v":1,"stepsRev":4,"platform":"android","done":{},"progress":{},"choices":{"email-wachtwoord":"outlook"},"notNeeded":{},"card":{"bankId":"kbc","bankName":"","bankPhone":"","helperName":"Jan Geheim","helperPhone":"0470 99 88 77"},"seenIntro":True}
problems=0; errors=[]; posted=[]
def ok_route(route):
    posted.append((route.request.url, route.request.post_data))
    route.fulfill(status=200, content_type='application/json', body='{"success":"true","message":"The form was submitted successfully."}')
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,320,260):
        ctx=b.new_context(viewport={'width':w,'height':800})
        pg=ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto('http://localhost:4173/'); pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st)); pg.reload(); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)
        pg.goto('http://localhost:4173/#/missie/email-wachtwoord'); pg.reload(); pg.wait_for_timeout(300)
        pg.click('button.btn.primary'); pg.wait_for_timeout(150); pg.click('button.btn.primary'); pg.wait_for_timeout(150)
        pg.click('button.feedback-toggle'); pg.wait_for_timeout(300)
        # empty send -> hint
        pg.click('section.feedback button.btn.primary'); pg.wait_for_timeout(100)
        if not pg.locator('.feedback-hint').count(): problems+=1; print(w,'no hint on empty send')
        pg.click('text=Ik vind een knop of menu niet'); pg.fill('#fb-note','Ik zie Beveiliging in plaats van Wachtwoord.'); pg.fill('#fb-who','Maria test@voorbeeld.be')
        pg.click('summary'); pg.wait_for_timeout(100)
        r=pg.evaluate(JS)
        if r: problems+=1; print(w,'overflow open form',r)
        if w==320: pg.screenshot(path='v7b_form.png', full_page=True)
        pg.route('https://formsubmit.co/**', ok_route)
        pg.click('section.feedback button.btn.primary'); pg.wait_for_timeout(400)
        if 'Bedankt' not in pg.inner_text('section.feedback'): problems+=1; print(w,'no thanks')
        url,data=posted[-1]; d=json.loads(data)
        if url!='https://formsubmit.co/ajax/a14af7252bf3bcb4e6822f11731a8e7c': problems+=1; print(w,'url',url)
        for k in ['_subject','Wat loopt er mis','Toelichting','Opdracht','Stap','Keuze','Uitleg voor','Toestel','Versie van de app','Van','_replyto']:
            if k not in d: problems+=1; print(w,'missing field',k)
        if d.get('_replyto')!='test@voorbeeld.be': problems+=1; print(w,'replyto',d.get('_replyto'))
        blob=data.lower()
        for never in ['jan geheim','0470','kbc']:
            if never in blob: problems+=1; print(w,'PRIVATE DATA',never)
        if w==320: print(json.dumps(d,ensure_ascii=False,indent=1))
        # failure path
        pg.unroute('https://formsubmit.co/**'); pg.route('https://formsubmit.co/**', lambda r: r.abort())
        pg.click('text=Sluiten'); pg.click('button.feedback-toggle'); pg.click('text=Iets anders'); pg.click('section.feedback button.btn.primary'); pg.wait_for_timeout(400)
        t=pg.inner_text('section.feedback')
        if 'geen verbinding' not in t or 'Probeer opnieuw' not in t: problems+=1; print(w,'offline path wrong')
        r=pg.evaluate(JS)
        if r: problems+=1; print(w,'overflow offline',r)
        if w==320: pg.screenshot(path='v7b_fail.png', full_page=True)
        # FormSubmit answers, but refuses (what it says before the web address is activated): our fault, not the tester's
        pg.unroute('https://formsubmit.co/**'); pg.route('https://formsubmit.co/**', lambda r: r.fulfill(status=200, content_type='application/json', body='{"success":"false","message":"This form needs Activation."}'))
        pg.click('section.feedback button.btn.primary'); pg.wait_for_timeout(400)
        t=pg.inner_text('section.feedback')
        if 'ligt aan ons' not in t or 'geen verbinding' in t or 'Bedankt' in t: problems+=1; print(w,'refused path wrong')
        r=pg.evaluate(JS)
        if r: problems+=1; print(w,'overflow refused',r)
        if w==320: pg.screenshot(path='v7b_refused.png', full_page=True)
        # and after that it can still be sent
        pg.unroute('https://formsubmit.co/**'); pg.route('https://formsubmit.co/**', ok_route)
        pg.click('section.feedback button.btn.primary'); pg.wait_for_timeout(400)
        if 'Bedankt' not in pg.inner_text('section.feedback'): problems+=1; print(w,'no thanks after retry')
        ctx.close()
    b.close()
print('problems',problems,'errors',errors[:3])
