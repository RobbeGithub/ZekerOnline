"""Looks up Apple's own Dutch words in the system files of the iPhone Simulator: also for settings the Simulator doesn't show.
Runs on a Mac with Xcode only."""
import concurrent.futures, json, os, plistlib, subprocess, sys

# English word in the settings -> what De Huisbewaarder says
WANT = {
    'Show Previews': 'Toon voorvertoningen', 'When Unlocked': 'Indien ontgrendeld', 'Sign in with Apple': 'Log in met Apple', 'Sign-In & Security': 'Inloggen en beveiliging',
    'Change Password': 'Wijzig wachtwoord', 'Two-Factor Authentication': 'Twee-factor-authenticatie', 'Recovery Contacts': 'Herstelcontacten', 'Add Recovery Contact': 'Voeg herstelcontact toe',
    'Legacy Contact': 'Erfeniscontact', 'Add Legacy Contact': 'Voeg erfeniscontact toe', 'AutoFill & Passwords': "'Vul automatisch in' en wachtwoorden",
    'AutoFill Passwords and Passkeys': 'Vul wachtwoorden en passkeys automatisch in', 'Stolen Device Protection': 'Bescherming voor gestolen apparaat', 'Face ID & Passcode': 'Face ID en toegangscode',
    'Touch ID & Passcode': 'Touch ID en toegangscode', 'Turn Passcode On': 'Zet code aan', 'Turn Passcode Off': 'Zet code uit', 'Set Up Face ID': 'Configureer Face ID', 'Add a Fingerprint…': 'Voeg een vingerafdruk toe',
    'Auto-Lock': 'Automatisch slot', 'Display & Brightness': 'Beeldscherm en helderheid', 'Screen Unknown Callers': 'Screen onbekende bellers', 'Silence Unknown Callers': 'Houd onbekende bellers stil',
    'Screen Unknown Senders': 'Screen onbekende afzenders', 'Filter Unknown Senders': 'Filter onbekende afzenders', 'Manage Filtering': 'Beheer filteren', 'Filters': 'Filters', 'Unknown Senders': 'Onbekende afzenders',
    'Transfer or Reset iPhone': 'Zet over of stel iPhone opnieuw in', 'Erase All Content and Settings': 'Wis alle inhoud en instellingen', 'Safety Check': 'Veiligheidscontrole',
    'Manage Sharing & Access': 'Beheer delen en toegang', 'Tracking Notifications': 'Volgmeldingen', 'Software Update': 'Software-update', 'Automatic Updates': 'Automatische updates', 'App Updates': 'App-updates',
    'SIM PIN': 'Simpincode', 'Cellular': 'Mobiel netwerk', 'Mobile Data': '', 'VPN & Device Management': 'VPN- en apparaatbeheer', 'iPhone Storage': 'iPhone-opslag', 'Delete App': 'Verwijder app',
    'iCloud Backup': 'Back-up in iCloud', 'Back Up This iPhone': 'Maak een back-up van deze iPhone', 'Back Up Now': 'Maak nu back-up', 'Last successful backup': 'Laatste geslaagde back-up', 'Apple Account Sign in Requested': 'Inloggen met Apple Account gevraagd', 'Collections': 'Verzamelingen', 'Show More': 'Toon meer', 'Sync this iPhone': 'Synchroniseer deze iPhone', 'Find My iPhone': 'Zoek mijn iPhone', 'Find My': 'Zoek mijn',
    'Add to Home Screen': 'Zet op beginscherm', 'Open as Web App': 'Open als webapp', 'Share': 'Deel', 'Shared Albums': 'Gedeelde albums', 'Hide': 'Verberg', 'Stop Sharing My Location': 'Stop delen van mijn locatie',
    'Location Services': 'Locatievoorzieningen', 'Privacy & Security': 'Privacy en beveiliging', 'Allow Notifications': 'Sta meldingen toe', 'Sign Out': 'Meld af', 'Ask Reason for Calling': '', 'Never': '', 'Silence': 'Houd stil',
    'iOS Version': 'iOS-versie', 'Fraudulent Website Warning': 'Meld frauduleuze websites', 'Passwords': 'Wachtwoorden', 'Security': 'Beveiliging', 'All': 'Alle',
    'Never Used': 'Nooit gebruikt', 'Offload App': 'Verwijder app tijdelijk', 'Hide Photo': 'Verberg foto', 'Use Face ID': 'Gebruik Face ID', 'Show Hidden Album': '', 'Utilities': '', 'Hidden': 'Verborgen', 'Options': 'Opties', 'Location': 'Locatie', 'Stop Using Apple Account': '', 'Delete': 'Verwijder', 'Remove': 'Verwijder', 'Extensions': 'Extensies', 'Unhide': '',
}
WANT_LOW = {k.lower(): k for k in WANT}

runtimes = [r for r in json.loads(subprocess.check_output(['xcrun', 'simctl', 'list', 'runtimes', '-j']))['runtimes'] if r.get('isAvailable') and r.get('platform', 'iOS') == 'iOS' and 'iOS' in r['name']]
if not runtimes: sys.exit('no iOS runtime')
r = max(runtimes, key=lambda x: [int(n) for n in x['version'].split('.')])
root = r.get('runtimeRoot') or os.path.join(r['bundlePath'], 'Contents/Resources/RuntimeRoot')
print('@@ RUNTIME', r['name'], root)

# Every iPhone word in our missions: does Apple use exactly this text somewhere?
OURS = """Inloggen en beveiliging|Wachtwoord en beveiliging|Wijzig wachtwoord|Twee-factor-authenticatie|Log in met Apple|Veiligheidscontrole|Beheer delen en toegang|Herstelcontacten|Accountherstel|Voeg herstelcontact toe|Simpincode|Automatische updates|App-updates|iOS-versie|Face ID en toegangscode|Touch ID en toegangscode|Zet code aan|Configureer Face ID|Voeg een vingerafdruk toe|Beeldscherm en helderheid|Automatisch slot|Toon voorvertoningen|Indien ontgrendeld|Zoek mijn|Zoek mijn iPhone|Bescherming voor gestolen apparaat|iPhone-opslag|Verwijder app|VPN- en apparaatbeheer|Zet over of stel iPhone opnieuw in|Wis alle content en instellingen|Wis alle inhoud en instellingen|Sta meldingen toe|Beheer filteren|Onbekende afzenders|Screen onbekende afzenders|Screen onbekende bellers|Houd onbekende bellers stil|Gedeelde albums|Personen|Stop delen van mijn locatie|Locatievoorzieningen|Volgmeldingen|Back-up in iCloud|Maak een back-up van deze iPhone|Maak nu back-up|Synchroniseer deze iPhone|Erfeniscontact|Voeg erfeniscontact toe|Vul wachtwoorden en passkeys automatisch in|'Vul automatisch in' en wachtwoorden|Verberg|Verzamelingen|Houd stil|Zet op beginscherm|Open als webapp|Voeg toe|Gereed|Wijzig|Bewaar|Meld frauduleuze websites|Filters|Privacy en beveiliging|Mobiel netwerk""".split('|')
OURS_SET = set(OURS)
# English words that are only part of a text, or that need their context
PART = ['transfer or reset', 'fingerprint', 'iphone storage', 'sign in with apple', 'using apple account', 'icloud backup', 'back up this', 'turn passcode', 'set up face id', 'sharing my location', 'autofill & passwords', 'autofill from', 'fill from', 'set up codes', 'set up verification codes',
        'unknown caller', 'hide photo', 'hide ', 'shared albums', 'legacy contact', 'trusted phone', 'add to home screen', 'strong password', 'device management', 'recovery contact',
        'back up now', 'last backup', 'last successful backup', 'last back up', 'sign in requested', 'sign-in requested', 'signin requested', 'sign in to a', 'trying to sign in', 'add a finger', 'add finger', 'use strong', 'erase all content', 'manage filter', 'show preview', 'last used', 'never used', 'hidden album', 'hide photo', 'offload', 'include location', 'all photos data', 'stop using']
# Files to show completely
WHOLE = ['IntelligentCallScreeningSettingsBundle.bundle', 'NotificationsSettings.bundle', 'TouchID', 'PasscodeAndBiometrics', 'BiometricKitUI']

def plain(s): return s.replace('\u00ad', '').replace('\u00a0', ' ').replace('\u202f', ' ').replace('\u2011', '-').strip()

def load(p):
    try:
        with open(p, 'rb') as f: return plistlib.load(f)
    except Exception: return None
def pairs(job):
    """All texts of one file: (kind, English, Dutch, file)."""
    path, others = job
    out = []
    where = os.path.relpath(path, root)
    if path.endswith('.loctable'):
        t = load(path) or {}
        sets = [(k, t.get('en'), t.get(k)) for k in ('nl', 'nl_BE', 'nl-BE')]
    else:
        en = load(path)
        sets = [(k, en, load(o)) for k, o in others]
    for kind, en, nl in sets:
        if not isinstance(en, dict) or not isinstance(nl, dict): continue
        for key, v in en.items():
            d = nl.get(key)
            if isinstance(v, str) and isinstance(d, str) and len(v) < 90: out.append((kind, plain(v), plain(d), where))
    return out

jobs = []
for base, dirs, files in os.walk(root):
    if base.endswith('/en.lproj'):
        stem = base[:-len('en.lproj')]
        folders = [(k, stem + k + '.lproj') for k in ('nl', 'nl_BE', 'nl-BE') if os.path.isdir(stem + k + '.lproj')]
        for f in files:
            if f.endswith('.strings'):
                others = [(k, os.path.join(d, f)) for k, d in folders if os.path.exists(os.path.join(d, f))]
                if others: jobs.append((os.path.join(base, f), others))
    jobs += [(os.path.join(base, f), []) for f in files if f.endswith('.loctable')]
print('@@ FILES', len(jobs), flush=True)

found, exact, parts, whole, belgian, tables = {}, {}, {}, {}, {}, {}
single = {}
def exactly(*names):
    """Every Dutch word that Apple uses for exactly this English text."""
    return [(v, d, w) for n in names for (v, d), w in sorted(single.items(), key=lambda x: -len(x[1])) if v == n]
with concurrent.futures.ThreadPoolExecutor(8) as pool:
    for n, rows in enumerate(pool.map(pairs, jobs)):
        for kind in {r[0] for r in rows}: tables[kind] = tables.get(kind, 0) + 1
        for kind, v, d, where in rows:
            low = v.lower()
            if kind != 'nl': belgian.setdefault(v, set()).add(d)
            if low in WANT_LOW: found.setdefault(WANT_LOW[low], {}).setdefault(d, set()).add(where)
            if len(v) < 20: single.setdefault((v, d), set()).add(where)
            if d in OURS_SET: exact.setdefault(d, set()).add(v)
            for q in PART:
                if q in low: parts.setdefault(q, {}).setdefault((v, d), set()).add(where)
            if any(w in where for w in WHOLE): whole[(v, d)] = where
print('@@ TABLES', tables)
for k, ours in WANT.items():
    hits = found.get(k, {})
    ok = 'same' if ours in hits else ('NONE' if not hits else 'DIFFERENT' if ours else 'info')
    print(f'@@ WORD {ok} | {k} | ours: {ours} | Apple: ' + ' ; '.join(f'{nl} ({len(w)}x, {sorted(w)[0].split("/")[-3 if "lproj" in sorted(w)[0] else -2]})' for nl, w in sorted(hits.items(), key=lambda x: -len(x[1]))[:4]))
for d in OURS: print(f'@@ OURS {"yes" if d in exact else "NO "} | {d} | ' + ' ; '.join(sorted(exact.get(d, []))[:4]))
for v, d, w in exactly('Display', 'About', 'Collections', 'Filters', 'Manage', 'Backup', 'Show More', 'More', 'Share', 'Auto-Lock', 'Never', 'Unknown Senders'): print(f'@@ EXACT {v} = {d} | {len(w)}x {sorted(w)[0][-110:]}')
for q, pairs in parts.items():
    for (v, d), w in sorted(pairs.items(), key=lambda x: -len(x[1]))[:14]: print(f'@@ PART {q} | {v} = {d} | {len(w)}x {sorted(w)[0][-110:]}')
for (v, d) in whole: print(f'@@ WHOLE {v} = {d}')
for v, d in list(belgian.items())[:80]: print(f'@@ BELGIAN {v} = {" ; ".join(sorted(d))}')
