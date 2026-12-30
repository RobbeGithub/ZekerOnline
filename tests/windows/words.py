"""Looks up Microsoft's own Dutch words in Windows itself, for the Windows steps in De Huisbewaarder. Runs on Windows only. Edge and Chrome: pak.py.
First installs Dutch as a language. Results: the lines with @@ in the job's log."""
import ctypes, glob, os, platform, re, subprocess, sys, tempfile
import xml.etree.ElementTree as ET

sys.stdout.reconfigure(encoding='utf8')
WIN = os.environ.get('SystemRoot', r'C:\Windows')
# English word in Windows -> what De Huisbewaarder says
WANT = {
    'Settings': 'Instellingen', 'System': 'Systeem', 'About': 'Info', 'Edition': 'Editie', 'Windows Update': 'Windows Update', 'Update & Security': 'Bijwerken en beveiliging', 'Check for updates': 'Naar updates zoeken',
    'Enroll now': 'Nu inschrijven', 'Extended Security Updates': 'Uitgebreide beveiligingsupdates', "You're up to date": 'Uw pc is bijgewerkt', 'Windows Security': 'Windows-beveiliging', 'Accounts': 'Accounts',
    'Sign-in options': 'Aanmeldingsopties', 'Privacy & security': 'Privacy en beveiliging', 'Device encryption': 'Apparaatversleuteling', 'BitLocker': 'BitLocker', 'Task Manager': 'Taakbeheer', 'End task': 'Taak beëindigen',
    'Recovery': 'Systeemherstel', 'Reset this PC': 'Pc opnieuw instellen', 'Reset PC': 'Pc opnieuw instellen', 'Remove everything': 'Alles verwijderen', 'Local reinstall': 'Lokaal opnieuw installeren', 'Change settings': 'Instellingen wijzigen',
    'Clean data': 'Gegevens opschonen', 'Clean data?': 'Gegevens opschonen', 'Clean the drive': '', 'PIN (Windows Hello)': '', 'Restart now': '', 'Backup': '', 'Windows Backup': '',
    'File Explorer': 'Verkenner', 'This PC': 'Deze pc', 'Copy': 'Kopiëren', 'Paste': 'Plakken', 'Eject': 'Uitwerpen', 'Safely Remove Hardware and Eject Media': 'Hardware veilig verwijderen en media uitwerpen', 'Safe to Remove Hardware': 'Hardware kan veilig worden verwijderd', 'Documents': 'Documenten', 'Pictures': 'Afbeeldingen', 'Desktop': 'Bureaublad',
    'Control Panel': 'Configuratiescherm', 'System and Security': 'Systeem en beveiliging', 'File History': 'Bestandsgeschiedenis', 'Turn on': 'Inschakelen', 'Turn off': 'Uitschakelen', 'Run now': 'Nu uitvoeren', 'Select drive': 'Station selecteren', 'Videos': "Video's", 'Music': 'Muziek',
    'Restore personal files': 'Persoonlijke bestanden terugzetten', 'Save backup copies of your files with File History': 'Back-ups van uw bestanden opslaan met Bestandsgeschiedenis', 'File History is on': '', 'File History is off': '',
}
PART = ['up to date', 'extended security', 'enroll', 'remove everything', 'local reinstall', 'clean data', 'reset this pc', 'device encryption', 'sign-in options', 'end task', 'no action needed', 'recovery key', 'safely remove', 'safe to remove', 'eject', 'file history', 'run now', 'files last copied', 'copy files from', 'copy files to', 'select drive']


def run(*cmd, t=900):
    try: r = subprocess.run(cmd, capture_output=True, text=True, timeout=t, encoding='utf8', errors='replace')
    except Exception as e: return f'{type(e).__name__}: {e}'
    return (r.stdout + r.stderr).strip()


def plain(s): return re.sub(r'\s+', ' ', s.replace('\u00a0', ' ').replace('\u200b', '')).strip()


found, parts = {}, {}
low = {k.lower(): k for k in WANT}


def note(en, nl, where):
    en, nl = plain(en), plain(nl)
    if not en or not nl or len(en) > 160: return
    for form in {en, en.replace('&', '')}:
        k = low.get(form.lower().rstrip('.…'))
        if k: found.setdefault(k, {}).setdefault(nl.replace('&&', '&'), set()).add(where)
    for q in PART:
        if q in en.lower().replace('&', ''): parts.setdefault(q, {}).setdefault((en, nl), set()).add(where)


print('@@ WINDOWS', platform.platform(), platform.machine(), run('cmd', '/c', 'ver'), flush=True)
print('@@ LANGUAGE', run('powershell', '-NoProfile', '-Command', 'Install-Language nl-NL | Out-String; Get-InstalledLanguage | Out-String', t=2400)[:900], flush=True)

# The Settings and other modern screens keep their texts in .pri files.
kits = sorted(glob.glob(r'C:\Program Files (x86)\Windows Kits\10\bin\10.*\*\makepri.exe'))
arch = 'arm64' if 'ARM' in platform.machine().upper() else 'x64'
makepri = next((k for k in reversed(kits) if f'\\{arch}\\' in k), kits[-1] if kits else None)
print('@@ MAKEPRI', makepri)
TMP = tempfile.mkdtemp()


def dump(path):
    out = os.path.join(TMP, f'{abs(hash(path))}.xml')
    run(makepri, 'dump', '/if', path, '/of', out, '/o', '/dt', 'detailed', t=300)
    res = {}
    if not os.path.exists(out): return res
    for _, el in ET.iterparse(out):
        if el.tag.endswith('NamedResource'):
            uri = el.get('uri') or el.get('name') or ''
            for c in el:
                if not c.tag.endswith('Candidate'): continue
                v = next((x.text for x in c.iter() if x.tag.endswith('Value')), None)
                q = ' '.join(filter(None, [c.get('qualifiers')] + [x.get('value') for x in c.iter() if x.tag.endswith('Qualifier')])).lower()
                if v: res.setdefault(uri.split('://')[-1].split('/', 1)[-1], {})['nl' if 'nl' in q else 'en' if 'en' in q or not q else q] = v
            el.clear()
    os.remove(out)
    return res


if makepri:
    dutch = [p for root in (WIN + r'\SystemResources', WIN + r'\ImmersiveControlPanel', WIN + r'\SystemApps', r'C:\Program Files\WindowsApps') for p in glob.glob(root + r'\**\*nl*.pri', recursive=True)]
    print('@@ PRI', len(dutch), dutch[:12])
    for p in dutch:
        folder, name = os.path.split(p)
        english = [os.path.join(folder, re.sub(r'nl-NL|nl-nl|nl', 'en-US', name)), os.path.join(folder, re.sub(r'\.?nl(-nl)?', '', name, flags=re.I)), os.path.join(os.path.dirname(folder), 'resources.pri'),
                   os.path.join(os.path.dirname(folder), os.path.basename(os.path.dirname(folder)) + '.pri')]
        nl, en = dump(p), {}
        for e in dict.fromkeys(english):
            if os.path.exists(e): en.update({k: v for k, v in dump(e).items() if 'en' in v})
        n = 0
        for uri, v in nl.items():
            if 'nl' in v and uri in en: note(en[uri]['en'], v['nl'], '\\'.join(p.split('\\')[-3:])); n += 1
        print(f'@@ PAIRS {p} | nl {len(nl)} | en {len(en)} | both {n}', flush=True)

# Older programs keep theirs in .mui files: strings with a number.
k32, u32 = ctypes.WinDLL('kernel32', use_last_error=True), ctypes.WinDLL('user32')
k32.LoadLibraryExW.restype = ctypes.c_void_p
k32.LoadLibraryExW.argtypes = [ctypes.c_wchar_p, ctypes.c_void_p, ctypes.c_uint32]
u32.LoadStringW.argtypes = [ctypes.c_void_p, ctypes.c_uint, ctypes.c_wchar_p, ctypes.c_int]


def mui(path):
    h = k32.LoadLibraryExW(path, None, 0x22)
    if not h: return {}
    buf, out = ctypes.create_unicode_buffer(2048), {}
    for i in range(65535):
        if u32.LoadStringW(h, i, buf, 2048): out[i] = buf.value
    return out


files = [f for d in (WIN + r'\System32\nl-NL', WIN + r'\nl-NL', WIN + r'\SystemResources') for f in glob.glob(d + r'\*.mui') if re.search(r'taskmgr|reset|recovery|systemsettings|shell32|sechealth|reagent|bitlocker|fve|usercpl|wuau|usoui|musupdate|bootux|settingshandlers|explorer|hotplug|stobject|shellwpd|windows\.storage|^fh|filehistory|sdcpl|systemcpl|wscui|actioncenter|^main\.cpl|control', os.path.basename(f), re.I)]
print('@@ MUI', len(files), [os.path.basename(f) for f in files][:60])
for f in files:
    en, nl = mui(f.replace('nl-NL', 'en-US')), mui(f)
    for i in nl:
        if i in en: note(en[i], nl[i], os.path.basename(f))
    if re.search(r'^fh|filehistory', os.path.basename(f), re.I):  # The whole page of File History.
        for i in nl: print(f'@@ FH {os.path.basename(f)} {i} | {plain(en.get(i, ""))[:200]} = {plain(nl[i])[:200]}')

for k, ours in WANT.items():
    hits = found.get(k, {})
    ok = 'info' if not ours else 'same' if ours.lower() in {h.lower() for h in hits} else 'DIFFERENT' if hits else 'NONE'
    print(f'@@ WORD {ok} | {k} | ours: {ours} | Windows: ' + ' ; '.join(f'{nl} ({len(w)}x, {sorted(w)[0]})' for nl, w in sorted(hits.items(), key=lambda x: -len(x[1]))[:6]))
for q, p in parts.items():
    for (e, n), w in sorted(p.items(), key=lambda x: -len(x[1]))[:14]: print(f'@@ PART {q} | {e} = {n} | {sorted(w)[0]}')
