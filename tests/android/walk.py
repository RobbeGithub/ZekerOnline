"""Walks through standard Android in Dutch, on an emulator. Prints what is on every screen: the lines with @@ in the job's log.
It only opens pages and types in search fields. Runs on GitHub (see .github/workflows/android.yml), not here: it needs adb."""
import http.server, os, re, subprocess, threading, time
import xml.etree.ElementTree as ET

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')
os.makedirs(OUT, exist_ok=True)

# Every word that a step tells people to type in Instellingen (claude/to-confirm.md has the list per word).
WORDS = ['schermvergrendeling', 'wachtwoord', 'manager', 'invul', 'update', 'vingerafdruk', 'vergrendelen', 'simkaart', 'wissen', 'resetten', 'onbekende apps', 'installatiebronnen', 'automatisch blokkeren', 'toegankelijkheid', 'back-up']
# Pages that our steps go to.
PAGES = {
    'Instellingen': 'android.settings.SETTINGS', 'Beveiliging': 'android.settings.SECURITY_SETTINGS', 'Scherm': 'android.settings.DISPLAY_SETTINGS', 'Apps': 'android.settings.APPLICATION_SETTINGS', 'Alle apps': 'android.settings.MANAGE_ALL_APPLICATIONS_SETTINGS',
    'Meldingen': 'android.settings.NOTIFICATION_SETTINGS', 'App-meldingen': 'android.settings.ALL_APPS_NOTIFICATION_SETTINGS', 'Over de telefoon': 'android.settings.DEVICE_INFO_SETTINGS', 'Toegankelijkheid': 'android.settings.ACCESSIBILITY_SETTINGS',
    'Onbekende apps': 'android.settings.MANAGE_UNKNOWN_APP_SOURCES', 'Privacy': 'android.settings.PRIVACY_SETTINGS', 'Locatie': 'android.settings.LOCATION_SOURCE_SETTINGS', 'Netwerk': 'android.settings.WIRELESS_SETTINGS',
}


def adb(*a, t=60, binary=False):
    try: r = subprocess.run(['adb', *a], capture_output=True, timeout=t)
    except subprocess.TimeoutExpired: return b'' if binary else ''
    return r.stdout if binary else (r.stdout + r.stderr).decode('utf8', 'replace').strip()


def sh(cmd, t=60): return adb('shell', cmd, t=t)


def booted(seconds=240):
    end = time.time() + seconds
    while time.time() < end:
        if sh('getprop sys.boot_completed') == '1' and 'mCurrentFocus' in sh('dumpsys window | grep mCurrentFocus'): return True
        time.sleep(3)
    return False


def nodes():
    """Everything with a text on the screen: (text, x, y, y from the top)."""
    for _ in range(4):
        sh('uiautomator dump /sdcard/w.xml')
        xml = adb('exec-out', 'cat', '/sdcard/w.xml', binary=True).decode('utf8', 'replace')
        try: root = ET.fromstring(xml[xml.index('<?xml'):])
        except Exception:
            time.sleep(1.5)
            continue
        out = []
        for n in root.iter('node'):
            text = (n.get('text') or n.get('content-desc') or '').strip()
            b = re.findall(r'\d+', n.get('bounds') or '')
            if text and len(b) == 4: out.append((re.sub(r'\s+', ' ', text), (int(b[0]) + int(b[2])) // 2, (int(b[1]) + int(b[3])) // 2, n.get('class') or ''))
        return out
    return []


def show(name, scroll=0):
    seen = []
    for i in range(scroll + 1):
        for t, *_ in nodes():
            if t not in seen: seen.append(t)
        if i < scroll:
            sh('input swipe 540 1700 540 600 300')
            time.sleep(1)
    with open(os.path.join(OUT, re.sub(r'[^\w-]+', '_', name) + '.png'), 'wb') as f: f.write(adb('exec-out', 'screencap', '-p', binary=True))
    print(f'@@ {name} | ' + ' / '.join(seen)[:1800], flush=True)
    return seen


def tap(*names):
    for t, x, y, _ in nodes():
        if any(t.lower() == n.lower() for n in names):
            sh(f'input tap {x} {y}')
            time.sleep(2)
            return True
    return False


print('@@ PHONE', sh('getprop ro.product.model'), '| Android', sh('getprop ro.build.version.release'), '| patch', sh('getprop ro.build.version.security_patch'), flush=True)
# Dutch: needs root, which the image without the Play Store allows.
adb('root'); time.sleep(3); adb('wait-for-device')
sh('setprop persist.sys.locale nl-BE; settings put system system_locales nl-BE')
sh('stop; sleep 2; start')
print('@@ STARTED AGAIN', booted(), '|', sh('getprop persist.sys.locale'), flush=True)
time.sleep(15)
sh('input keyevent 82; input keyevent 4')

# What stands under the icons of Google's apps (the drawings show that name).
sh('input keyevent 3'); time.sleep(3)
show('HOME')
sh('input swipe 540 1900 540 500 300'); time.sleep(3)
show('APPS', scroll=3)
sh('input keyevent 3')

for name, action in PAGES.items():
    sh('am force-stop com.android.settings')
    sh(f'am start -W -a {action}')
    time.sleep(3)
    show('PAGE ' + name, scroll=3 if name in ('Instellingen', 'Beveiliging', 'Over de telefoon', 'Scherm', 'Privacy') else 1)

for word in WORDS:
    sh('am force-stop com.android.settings; am force-stop com.google.android.settings.intelligence; am force-stop com.android.settings.intelligence')
    print('@@ OPEN', sh('am start -W -a android.settings.APP_SEARCH_SETTINGS | head -3').replace('\n', ' ')[:160]) if word == WORDS[0] else sh('am start -W -a android.settings.APP_SEARCH_SETTINGS')
    time.sleep(2.5)
    sh('input text ' + word.replace(' ', '%s'))
    time.sleep(4)
    show('SEARCH ' + word)

# The same with a lock on the phone: some lines only exist then.
print('@@ LOCK', sh('locksettings set-pin 135790'), flush=True)
sh('am force-stop com.android.settings; am start -W -a android.settings.SECURITY_SETTINGS'); time.sleep(3)
for _ in range(4):
    if tap('Meer beveiliging en privacy'): break
    sh('input swipe 540 1700 540 600 300'); time.sleep(1)
show('PAGE Meer beveiliging en privacy', scroll=2)
sh('am force-stop com.android.settings; am start -W -a android.settings.SECURITY_SETTINGS'); time.sleep(3)
if tap('Apparaatontgrendeling'): show('PAGE Apparaatontgrendeling')
sh("am start -W -n com.android.settings/.Settings\\$IccLockSettingsActivity"); time.sleep(2); show('PAGE simkaart vergrendelen')
for word in ('vergrendelen', 'vergrendeling', 'time-out', 'pincode', 'sim', 'simkaart', 'vingerafdruk'):
    sh('am force-stop com.android.settings; am force-stop com.google.android.settings.intelligence; am force-stop com.android.settings.intelligence; am start -W -a android.settings.APP_SEARCH_SETTINGS')
    time.sleep(2.5); sh('input text ' + word); time.sleep(4); show('LOCKED SEARCH ' + word)
print('@@ UNLOCK', sh('locksettings clear --old 135790'), flush=True)

# Chrome: the live app, and what is under a website that may send notifications.
# The website is a small page on the machine itself: "localhost" may ask for notifications too.
PAGE = b"<!doctype html><meta name=viewport content='width=device-width'><title>Testsite</title><button style='font-size:60px;width:100%;height:600px' onclick='Notification.requestPermission().then(r=>document.title=r)'>VRAAG</button>"
class Site(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200); self.send_header('content-type', 'text/html'); self.end_headers(); self.wfile.write(PAGE)
    def log_message(self, *a): pass
threading.Thread(target=http.server.HTTPServer(('127.0.0.1', 8123), Site).serve_forever, daemon=True).start()
adb('reverse', 'tcp:8123', 'tcp:8123')
sh("echo 'chrome --disable-fre --no-first-run --no-default-browser-check' > /data/local/tmp/chrome-command-line; am set-debug-app --persistent com.android.chrome; pm grant com.android.chrome android.permission.POST_NOTIFICATIONS")
print('@@ CHROME', sh('dumpsys package com.android.chrome | grep versionName | head -1'))
def chrome(url, wait=12):
    sh(f"am start -W -a android.intent.action.VIEW -d '{url}' com.android.chrome", t=90); time.sleep(wait)
chrome('https://dehuisbewaarder.be/', 15)
tap('Nee, bedankt', 'No thanks'); show('CHROME De Huisbewaarder')
chrome('http://localhost:8123/')
tap('VRAAG'); show('CHROME question'); tap('Toestaan', 'Allow'); time.sleep(2); show('CHROME after yes')
if tap('Google Chrome aanpassen en beheren', 'Meer opties', 'Customize and control Google Chrome', 'More options'):
    show('CHROME menu', scroll=1)
    if tap('Instellingen', 'Settings'):
        for _ in range(3):
            if tap('Site-instellingen', 'Site settings'): break
            sh('input swipe 540 1700 540 700 300'); time.sleep(1)
        show('CHROME site-instellingen', scroll=1)
        sh('input swipe 540 700 540 1700 300'); time.sleep(1)
        if tap('Meldingen', 'Notifications'):
            seen = show('CHROME meldingen')
            site = next((t for t in seen if 'localhost' in t), None)
            if site and tap(site):
                show('CHROME a website under Toegestaan')
                if tap('Meldingen', 'Notifications'): show('CHROME that website, Meldingen')
print('@@ END', flush=True)
