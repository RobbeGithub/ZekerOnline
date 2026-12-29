import json
from playwright.sync_api import sync_playwright
JS=open('overflow_js.txt').read()
MOCK = """
(() => {
  const nl = %s;
  const voices = nl ? [{name:'Google Nederlands', lang:'nl-BE', localService:true, default:false, voiceURI:'x'}] : [{name:'English', lang:'en-US', localService:true, default:true, voiceURI:'y'}];
  const queue = []; window.__spoken = []; let busy = false;
  function next(){ if(busy||!queue.length) return; busy=true; const u=queue.shift(); window.__spoken.push(u.text); u.onstart&&u.onstart(); setTimeout(()=>{busy=false; u.onend&&u.onend(); next();}, 30); }
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices(){return voices;}, speak(u){queue.push(u); next();}, cancel(){queue.length=0; busy=false; window.__cancelled=(window.__cancelled||0)+1;}, addEventListener(){}, removeEventListener(){} } });
  Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: function(t){ this.text=t; } });

})();
"""
st={"v":1,"stepsRev":2,"platform":"android","done":{},"progress":{},"choices":{},"notNeeded":{},"card":{"bankId":"kbc","bankName":"","bankPhone":"","helperName":"Jan Peeters","helperPhone":"0470 12 34 56"},"seenIntro":True}
problems=0; errors=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (390,320,260):
        ctx=b.new_context(viewport={'width':w,'height':800}); ctx.add_init_script(MOCK % 'true'); pg=ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto('http://localhost:4173/'); pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st)); pg.reload(); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)
        pg.goto('http://localhost:4173/#/missie/toestel-kwijt'); pg.wait_for_timeout(400)
        if not pg.locator('button.read-aloud').count(): problems+=1; print(w,'no button on intro'); continue
        pg.click('button.btn.primary'); pg.wait_for_timeout(300)   # step 1
        pg.click('button.btn.primary'); pg.wait_for_timeout(200)   # step 2
        pg.click('button.btn.primary'); pg.wait_for_timeout(200)   # step 3 IMEI
        if pg.evaluate(JS): problems+=1; print(w,'overflow', pg.evaluate(JS))
        pg.click('button.read-aloud'); pg.wait_for_timeout(1500)
        spoken=pg.evaluate('window.__spoken')
        if w==390: print('\n'.join(spoken))
        joined=' | '.join(spoken)
        for must in ['Stap 3 van 5','Schrijf het IMEI-nummer op','sterretje, hekje, nul, zes, hekje','Tik achtereenvolgens op: Open de app Telefoon, dan']:
            if must not in joined: problems+=1; print(w,'missing',must)
        for never in ['Gelukt, volgende','Klopt iets niet','Lees deze stap','Jan Peeters','0470']:
            if never in joined: problems+=1; print(w,'should not read',never)
        if pg.locator('.reading').count(): problems+=1; print(w,'highlight left after end')
        # stop mid-way and on navigation
        pg.click('button.read-aloud'); pg.wait_for_timeout(40)
        if not pg.locator('.reading').count(): problems+=1; print(w,'no highlight while reading')
        # the Stop button must stay on screen while the page scrolls along
        bb=pg.locator('button.read-aloud').bounding_box()
        if not bb or bb['y']<0 or bb['y']>800: problems+=1; print(w,'stop button off screen',bb)
        pg.eval_on_selector('button.read-aloud','b=>b.click()'); pg.wait_for_timeout(100)
        if pg.locator('.reading').count() or 'Lees voor' not in pg.inner_text('button.read-aloud'): problems+=1; print(w,'stop failed', pg.locator('.reading').count(), pg.inner_text('button.read-aloud'))
        # emergency situation
        pg.goto('http://localhost:4173/#/hulp/geld'); pg.wait_for_timeout(300)
        pg.evaluate('window.__spoken=[]'); pg.click('button.read-aloud'); pg.wait_for_timeout(1200)
        sp=' | '.join(pg.evaluate('window.__spoken'))
        if '0 7 8, 1 7 0, 1 7 0' not in sp: problems+=1; print(w,'phone digits',sp[:300])
        # about
        pg.goto('http://localhost:4173/#/over'); pg.wait_for_timeout(300)
        if 'Google Nederlands' not in pg.inner_text('main'): problems+=1; print(w,'about voice')
        if pg.evaluate(JS): problems+=1; print(w,'overflow about', pg.evaluate(JS))
        ctx.close()
        # no Dutch voice
        ctx=b.new_context(viewport={'width':w,'height':800}); ctx.add_init_script(MOCK % 'false'); pg=ctx.new_page()
        pg.goto('http://localhost:4173/'); pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", json.dumps(st)); pg.reload(); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(600)
        pg.goto('http://localhost:4173/#/missie/toestel-kwijt'); pg.wait_for_timeout(400)
        if pg.locator('button.read-aloud').count(): problems+=1; print(w,'button shown without Dutch voice')
        pg.goto('http://localhost:4173/#/over'); pg.wait_for_timeout(300)
        if 'geen Nederlandse stem' not in pg.inner_text('main'): problems+=1; print(w,'about no-voice help missing')
        ctx.close()
    b.close()
print('problems',problems,'errors',errors[:3])
