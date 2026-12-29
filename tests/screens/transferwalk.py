import json, cv2, numpy as np, zxingcpp  # OpenCV's own QR reader fails on about one code in twenty
from playwright.sync_api import sync_playwright
JS=open('overflow_js.txt').read()
done={m:'2026-12-20' for m in ['noodkaart','herstel','oplichting','updates','schermslot','email-wachtwoord','email-slot','bank-meldingen','bank-limieten','bank-nooit']}
st={"v":1,"stepsRev":2,"platform":"android","done":done,"progress":{"whatsapp":2},"choices":{"itsme":"beide"},"notNeeded":{"slimme-toestellen":"2026-12-19"},"card":{"bankId":"kbc","bankName":"","bankPhone":"","helperName":"Jan Peeters","helperPhone":"0470 12 34 56"},"seenIntro":True}
problems=0; errors=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,320,260):
        A=b.new_context(viewport={'width':w,'height':850}, device_scale_factor=2).new_page()
        A.on('pageerror', lambda e: errors.append(str(e)))
        A.goto('http://localhost:4173/'); A.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st)); A.reload(); A.wait_for_function('navigator.serviceWorker.controller !== null'); A.wait_for_timeout(600)
        A.goto('http://localhost:4173/#/missie/whatsapp'); A.reload(); A.wait_for_timeout(300)
        step_title=A.inner_text('h1')
        A.click('a.handoff-link'); A.wait_for_timeout(300)
        if 'Lees mee' not in A.inner_text('h1'): problems+=1; print(w,'handoff page title', A.inner_text('h1'))
        A.click('button:has-text("Toon de code")'); A.wait_for_timeout(600)
        if A.evaluate(JS): problems+=1; print(w,'overflow transfer', A.evaluate(JS))
        if w==320: A.screenshot(path='v8_transfer.png', full_page=True)
        png=A.locator('.qr').screenshot()
        img=cv2.imdecode(np.frombuffer(png,np.uint8),cv2.IMREAD_COLOR)
        found=zxingcpp.read_barcodes(img); url=found[0].text if found else ''
        if not url.startswith('http://localhost:4173/#/ontvang/'): problems+=1; print(w,'QR not decoded',repr(url[:60])); continue
        print(w,'QR ok, url length',len(url))
        B=b.new_context(viewport={'width':w,'height':850}, device_scale_factor=2).new_page()
        B.on('pageerror', lambda e: errors.append(str(e)))
        B.goto(url); B.wait_for_timeout(600)
        t=B.inner_text('main')
        for must in ['Gegevens overzetten','KBC','Jan Peeters','0470 12 34 56','10 van 42','stap 3']:
            if must not in t: problems+=1; print(w,'receive missing',must)
        if B.evaluate(JS): problems+=1; print(w,'overflow receive', B.evaluate(JS))
        if w==320: B.screenshot(path='v8_receive.png', full_page=True)
        B.click('button:has-text("Overzetten") >> nth=0'); B.wait_for_timeout(300)
        if '/ontvang/' in B.url: problems+=1; print(w,'payload still in url')
        got=json.loads(B.evaluate("localStorage.getItem('zekeronline:v1')"))
        if got['card']['helperName']!='Jan Peeters' or len(got['done'])!=9 or not got['practice']['learned'].get('bank') or got['progress'].get('whatsapp')!=2 or not got['seenIntro']: problems+=1; print(w,'stored wrong',got)
        B.click('a.btn.primary'); B.wait_for_timeout(400)
        if B.inner_text('h1')!=step_title: problems+=1; print(w,'opened step',B.inner_text('h1'),'expected',step_title)
        # back button shouldn't bring the payload back
        B.go_back(); B.wait_for_timeout(300)
        if '/ontvang/' in B.url: problems+=1; print(w,'payload in history', B.url[:60])
        # broken link
        B.goto('http://localhost:4173/#/ontvang/zAAAA'); B.wait_for_timeout(400)
        if 'werkt niet' not in B.inner_text('h1'): problems+=1; print(w,'broken link not refused')
        # general transfer from About
        A.goto('http://localhost:4173/#/over'); A.wait_for_timeout(200)
        A.click('a:has-text("Zet uw gegevens over")'); A.wait_for_timeout(200)
        if 'Naar een ander toestel' not in A.inner_text('h1'): problems+=1; print(w,'about entry')
        if A.evaluate(JS): problems+=1; print(w,'overflow about-transfer')
    b.close()
print('problems',problems,'errors',errors[:3])
