"""Reads the Dutch words of Chrome and Edge from their own language files (.pak): pairs of English and Dutch with the same number."""
import glob, struct, sys, zlib


def pak(path):
    d = open(path, 'rb').read()
    version = struct.unpack_from('<I', d)[0]
    if version != 5: raise SystemExit(f'pak version {version} not supported')
    count, aliases = struct.unpack_from('<HH', d, 8)
    rows = [struct.unpack_from('<HI', d, 12 + 6 * i) for i in range(count + 1)]
    out = {}
    for (rid, a), (_, b) in zip(rows, rows[1:]):
        raw = d[a:b]
        if raw[:2] == b'\x1f\x8b':
            try: raw = zlib.decompressobj(31).decompress(raw)
            except zlib.error: continue
        elif raw[:2] == b'\x1e\x9b':
            import brotli  # pip install brotli
            try: raw = brotli.decompress(raw[8:])
            except brotli.error: continue
        try: out[rid] = raw.decode('utf8')
        except UnicodeDecodeError: pass
    base = 12 + 6 * (count + 1)
    for i in range(aliases):
        rid, index = struct.unpack_from('<HH', d, base + 4 * i)
        if rows[index][0] in out: out[rid] = out[rows[index][0]]
    return out


def pairs(folder):
    en, nl = pak(folder + '/en-US.pak'), pak(folder + '/nl.pak')
    return [(en[k].replace('&', ''), nl[k].replace('&', '')) for k in sorted(en) if k in nl]


def look(folder, wanted, name):
    all_ = pairs(folder)
    print(f'@@ {name} texts {len(all_)}')
    for q in PART:
        for e, n in dict.fromkeys(all_):
            if q in e.lower() and len(e) < 90: print(f'@@ {name} PART {q} | {e} = {n}')
    for english in wanted:
        hits = {}
        for e, n in all_:
            if e.strip().rstrip('.…').lower() == english.lower(): hits[n] = hits.get(n, 0) + 1
        print(f'@@ {name} | {english} | ' + (' ; '.join(f'{n} ({c}x)' for n, c in hits.items()) or 'NONE'))


BROWSER = ['Settings', 'Help', 'Help and feedback', 'About Google Chrome', 'About Chromium', 'About Microsoft Edge', 'Relaunch', 'Restart', 'Privacy and security', 'Site settings', 'Site permissions', 'All permissions', 'Notifications',
           'Extensions', 'Manage extensions', 'Remove', 'Security', 'Enhanced protection', 'Standard protection', 'Safe Browsing', 'Cookies and site permissions', 'Privacy, search, and services', 'Privacy, search and services', 'Microsoft Defender SmartScreen',
           'Block', 'Allow', 'Suggest strong password', 'Use password', 'Use strong password', 'Install', 'Create shortcut', 'Install page as app', 'Add to Home screen', 'Google Password Manager']
PART = ['smartscreen', 'help and feedback', 'about microsoft edge', 'about google chrome', 'privacy, search', 'site permissions', 'all permissions', 'manage extensions', 'send notifications', 'enhanced security', 'to finish updating', 'is up to date']
PLACES = [('EDGE', r'C:\Program Files (x86)\Microsoft\Edge\Application\*\Locales'), ('CHROME', r'C:\Program Files\Google\Chrome\Application\*\Locales')]
if __name__ == '__main__':
    # With a folder: that one (also works on Linux, with the "locales" folder of Chromium). Without: Edge and Chrome on Windows.
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf8')
    for name, folder in [('BROWSER', sys.argv[1])] if len(sys.argv) > 1 else [(n, f) for n, p in PLACES for f in sorted(glob.glob(p))[-1:]]:
        print('@@', name, folder)
        look(folder, BROWSER, name)
