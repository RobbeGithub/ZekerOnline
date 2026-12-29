import json, sys
from playwright.sync_api import sync_playwright
BASE='http://localhost:4173/'
def state(choices=None, card=None, done=None, notNeeded=None, progress=None, platform='android'):
    return json.dumps({"v":1,"stepsRev":4,"platform":platform,"done":done or {},"progress":progress or {},"choices":choices or {},"notNeeded":notNeeded or {},
      "card": card or {"bankId":"","bankName":"","bankPhone":"","helperName":"","helperPhone":""},"seenIntro":True,"readRate":"normal"})
def render(route, out, st, device=None):
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page()
        pg.goto(BASE); pg.wait_for_function('navigator.serviceWorker.controller !== null'); pg.wait_for_timeout(400)
        pg.evaluate("s=>localStorage.setItem('zekeronline:v1',s)", st); pg.goto(BASE+route); pg.reload(); pg.wait_for_selector('article.paper')
        if device: pg.click(f'.switch button:text-is("{device}")')
        pg.pdf(path=out, format='A4', prefer_css_page_size=True); b.close()
if __name__=='__main__':
    route,out=sys.argv[1],sys.argv[2]; st=sys.argv[3] if len(sys.argv)>3 else state(); dev=sys.argv[4] if len(sys.argv)>4 else None
    render(route,out,st,dev)
