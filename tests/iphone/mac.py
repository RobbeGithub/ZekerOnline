"""Looks up Apple's own Dutch words in macOS itself, for the Mac steps in De Huisbewaarder. Runs on a Mac only."""
import concurrent.futures, os, plistlib, subprocess

# English word on the Mac -> what De Huisbewaarder says ('' = only show Apple's word)
WANT = {
    'About This Mac': 'Over deze Mac', 'System Settings': 'Systeeminstellingen', 'System Settings…': 'Systeeminstellingen…', 'General': 'Algemeen', 'Software Update': 'Software-update',
    'Automatic Updates': 'Automatische updates', 'Automatic updates': 'Automatische updates', 'Your Mac is up to date': 'Uw Mac is up-to-date', 'Your Mac is up to date.': '', 'Network': 'Netwerk', 'Firewall': 'Firewall',
    'Privacy & Security': 'Privacy en beveiliging', 'FileVault': 'FileVault', 'Allow my iCloud account to unlock my disk': 'Mijn iCloud-account toestaan', 'Lock Screen': 'Vergrendelscherm',
    'Immediately': 'Onmiddellijk', 'Force Quit': 'Forceer stop', 'Force Quit…': '', 'Force Quit Applications': '', 'Websites': 'Websites', 'Notifications': 'Meldingen', 'Extensions': 'Extensies',
    'Security': 'Beveiliging', 'Warn when visiting a fraudulent website': 'Waarschuw bij bezoek aan frauduleuze website', 'Transfer or Reset': 'Zet over of stel opnieuw in',
    'Erase All Content and Settings': 'Wis alle inhoud en instellingen', 'Erase All Content and Settings…': '', 'Erase Assistant': 'Wisassistent', 'Settings…': 'Instellingen…', 'Turn On FileVault…': '', 'Turn On…': '',
    'Uninstall': 'Verwijder', 'Deny': 'Weiger', 'Allow': 'Sta toe', 'Eject': 'Verwijder', 'Copy': 'Kopieer', 'Paste': 'Plak', 'Paste Item': 'Plak onderdeel', 'Edit': 'Wijzig', 'Locations': 'Locaties', 'Remove': 'Verwijder', 'Back Up Now': 'Maak nu back-up', 'Time Machine': 'Time Machine', 'Add Backup Disk…': 'Voeg reservekopieschijf toe…', 'Pictures': 'Afbeeldingen', 'Documents': 'Documenten',
    'Add Backup Disk': '', 'Set Up Disk…': '', 'Back up automatically': '', 'Backup Frequency': '', 'Browse Time Machine Backups': '', 'Erase Disk': '', 'Encrypt Backup': '',
}
PART = ['about this mac', 'account to unlock', 'recovery key', 'require password', 'mac is up to date', 'fraudulent', 'erase all content', 'erase assistant', 'transfer or reset', 'install macos updates', 'install security responses',
        'automatic updates', 'automatically install', 'force quit', 'turn on filevault', 'firewall is', 'eject', 'paste item', 'websites have asked', 'permission to show', 'extensions', 'backup disk', 'time machine', 'latest backup']
ROOTS = ['/System/Library/ExtensionKit', '/System/Library/PreferencePanes', '/System/Library/PrivateFrameworks', '/System/Library/Frameworks', '/System/Library/CoreServices', '/System/Applications', '/Applications/Safari.app',
         '/System/Cryptexes/App/System/Applications', '/System/Cryptexes/App/System/Library', '/System/Volumes/Preboot/Cryptexes/App/System/Applications']

low = {k.lower(): k for k in WANT}
def plain(s): return s.replace('\u00ad', '').replace('\u00a0', ' ').replace('\u202f', ' ').replace('\u2011', '-').strip()
def load(p):
    try:
        with open(p, 'rb') as f: return plistlib.load(f)
    except Exception: return None
def rows(job):
    path, others = job
    if path.endswith('.loctable'):
        t = load(path) or {}
        sets = [(k, t.get('en'), t.get(k)) for k in ('nl', 'nl_BE', 'nl-BE')]
    else:
        en = load(path)
        sets = [(k, en, load(o)) for k, o in others]
    out = []
    for kind, en, nl in sets:
        if not isinstance(en, dict) or not isinstance(nl, dict): continue
        for key, v in en.items():
            d = nl.get(key)
            if isinstance(v, str) and isinstance(d, str) and len(v) < 160: out.append((kind, plain(v), plain(d), path))
    return out

jobs = []
for root in ROOTS:
    for base, dirs, files in os.walk(root):
        if os.path.basename(base) in ('en.lproj', 'English.lproj'):
            stem = os.path.dirname(base)
            for f in files:
                if f.endswith('.strings'):
                    others = [(k, os.path.join(stem, k + '.lproj', f)) for k in ('nl', 'nl_BE', 'nl-BE') if os.path.exists(os.path.join(stem, k + '.lproj', f))]
                    if others: jobs.append((os.path.join(base, f), others))
        jobs += [(os.path.join(base, f), []) for f in files if f.endswith('.loctable')]
print('@@ MACOS', subprocess.check_output(['sw_vers', '-productVersion'], text=True).strip(), '| files', len(jobs), flush=True)

found, parts, tables = {}, {}, {}
with concurrent.futures.ThreadPoolExecutor(8) as pool:
    for got in pool.map(rows, jobs):
        for kind in {r[0] for r in got}: tables[kind] = tables.get(kind, 0) + 1
        for kind, v, d, where in got:
            l = v.lower()
            if l in low: found.setdefault(low[l], {}).setdefault(d, set()).add(where)
            for q in PART:
                if q in l: parts.setdefault(q, {}).setdefault((v, d), set()).add(where)
print('@@ TABLES', tables)
short = lambda w: '/'.join(sorted(w)[0].split('/')[-5:])
for k, ours in WANT.items():
    hits = found.get(k, {})
    ok = 'info' if not ours else 'same' if ours.lower() in {h.lower() for h in hits} else 'DIFFERENT' if hits else 'NONE'
    print(f'@@ WORD {ok} | {k} | ours: {ours} | Apple: ' + ' ; '.join(f'{nl} ({len(w)}x, {short(w)})' for nl, w in sorted(hits.items(), key=lambda x: -len(x[1]))[:4]))
for q, p in parts.items():
    for (v, d), w in sorted(p.items(), key=lambda x: -len(x[1]))[:16]: print(f'@@ PART {q} | {v} = {d} | {len(w)}x {short(w)}')

# Every place of a word with more than one translation, and whole tables of the pages we send people to.
for k in ('Lock Screen', 'Allow my iCloud account to unlock my disk', 'Automatic updates'):
    for nl, w in found.get(k, {}).items():
        for x in sorted(w): print(f'@@ WHERE {k} = {nl} | {"/".join(x.split("/")[-7:])}')
SHOW = {'LockScreen.appex': ['display', 'password', 'lock'], 'SecurityPrivacyExtension.appex': ['filevault', 'recovery', 'unlock', 'turn on', 'icloud', 'apple account'], 'SoftwareUpdateSettingsExtension.appex': ['automatic', 'install', 'download', 'up to date'],
        'Network.appex': ['firewall', 'active', 'inactive'], 'TransferResetExtension.appex': [''], 'GeneralSettings.appex': ['transfer', 'reset', 'erase'], 'Erase Assistant.app': ['erase all', 'assistant']}
seen = set()
for path, others in jobs:
    for bundle, words in SHOW.items():
        if '/' + bundle + '/' not in path: continue
        for kind, v, d, w in rows((path, others)):
            if any(q in v.lower() for q in words) and (bundle, v, d) not in seen and len(v) < 110:
                seen.add((bundle, v, d)); print(f'@@ PAGE {bundle} | {v} = {d} | {os.path.basename(path)}')
# Safari's settings windows keep their Dutch in files without an English twin: search the Dutch itself.
for root in ROOTS:
    for base, dirs, files in os.walk(root):
        if os.path.basename(base) != 'nl.lproj' or 'afari' not in base: continue
        for f in files:
            if not f.endswith('.strings'): continue
            t = load(os.path.join(base, f)) or {}
            for key, d in t.items():
                if isinstance(d, str) and any(q in d.lower() for q in ('frauduleu', 'waarschuw')) or (isinstance(d, str) and 'reference' in f and d in ('Beveiliging', 'Websites', 'Meldingen', 'Extensies', 'Algemeen')):
                    print(f'@@ SAFARI {plain(str(d))[:160]} | {key} | {"/".join(os.path.join(base, f).split("/")[-5:])}')
for base in ('/Applications/Safari.app', '/System/Cryptexes/App/System/Applications/Safari.app', '/System/Volumes/Preboot/Cryptexes/App/System/Applications/Safari.app'):
    print('@@ PATH', base, os.path.exists(base), len(os.listdir(base + '/Contents/Resources')) if os.path.exists(base + '/Contents/Resources') else '-')

# Every line of the page and the menu of Time Machine.
for path, others in jobs:
    if 'timemachine' not in path.lower().replace(' ', ''): continue
    for kind, v, d, w in rows((path, others)):
        if ('tm', v, d) not in seen and len(v) < 150:
            seen.add(('tm', v, d)); print(f'@@ TM {v} = {d} | {"/".join(path.split("/")[-4:])}')
