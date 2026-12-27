"""Reads the Dutch words of Chrome and Edge from their own language files (.pak): pairs of English and Dutch with the same number."""
import gzip, struct, sys


def pak(path):
    d = open(path, 'rb').read()
    version = struct.unpack_from('<I', d)[0]
    if version != 5: raise SystemExit(f'pak version {version} not supported')
    count, aliases = struct.unpack_from('<HH', d, 8)
    rows = [struct.unpack_from('<HI', d, 12 + 6 * i) for i in range(count + 1)]
    out = {}
    for (rid, a), (_, b) in zip(rows, rows[1:]):
        raw = d[a:b]
        if raw[:2] == b'\x1f\x8b': raw = gzip.decompress(raw)
        elif raw[:2] == b'\x1e\x9b':
            try:
                import brotli
                raw = brotli.decompress(raw[8:])
            except Exception: continue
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
    for english in wanted:
        hits = {}
        for e, n in all_:
            if e.strip().rstrip('.…').lower() == english.lower(): hits[n] = hits.get(n, 0) + 1
        print(f'@@ {name} | {english} | ' + (' ; '.join(f'{n} ({c}x)' for n, c in hits.items()) or 'NONE'))


BROWSER = ['Settings', 'Help', 'Help and feedback', 'About Google Chrome', 'About Chromium', 'About Microsoft Edge', 'Relaunch', 'Restart', 'Privacy and security', 'Site settings', 'Site permissions', 'All permissions', 'Notifications',
           'Extensions', 'Manage extensions', 'Remove', 'Security', 'Enhanced protection', 'Standard protection', 'Safe Browsing', 'Cookies and site permissions', 'Privacy, search, and services', 'Privacy, search and services', 'Microsoft Defender SmartScreen',
           'Block', 'Allow', 'Suggest strong password', 'Use password', 'Use strong password', 'Install', 'Create shortcut', 'Install page as app', 'Add to Home screen', 'Google Password Manager']
if __name__ == '__main__': look(sys.argv[1], BROWSER, sys.argv[2] if len(sys.argv) > 2 else 'BROWSER')
