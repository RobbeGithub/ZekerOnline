"""Walks through standard Android in Dutch, on an emulator. Prints what is on every screen: the lines with @@ in the job's log.
It only opens pages and types in search fields. Runs on GitHub (see .github/workflows/android.yml), not here: it needs adb."""
import os, re, subprocess, time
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

# Chrome: the live app, and the page with website notifications.
sh("echo 'chrome --disable-fre --no-first-run --no-default-browser-check' > /data/local/tmp/chrome-command-line; am set-debug-app --persistent com.android.chrome")
print('@@ CHROME', sh('dumpsys package com.android.chrome | grep versionName | head -1'))
sh("am start -W -a android.intent.action.VIEW -d 'https://dehuisbewaarder.be/' com.android.chrome", t=90)
time.sleep(15)
show('CHROME De Huisbewaarder')
if tap('Meer opties', 'Aanpassen en beheren', 'More options') or True:
    show('CHROME menu')
    if tap('Instellingen'):
        show('CHROME instellingen', scroll=2)
        if tap('Site-instellingen') and show('CHROME site-instellingen', scroll=0) and tap('Meldingen'): show('CHROME meldingen')
print('@@ END', flush=True)
