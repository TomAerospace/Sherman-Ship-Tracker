"""Turn pictures dropped in incoming/ into website pictures.

incoming/ships/<Ship name>.png            -> replaces that ship's main picture
incoming/paints/<Ship name>/<Paint>.png   -> adds or replaces that paint

Ship name can be "Maker Ship" (e.g. "Aegis Gladius") or just the ship name ("Gladius").
Pictures are converted to WebP (small + HD), data/ships.js is updated, and the
incoming files are removed. Anything that can't be matched goes to
incoming/unmatched/ and is listed in incoming/REPORT.md.
"""
import hashlib, json, os, re, shutil, sys, time
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
EXT = ('.png', '.jpg', '.jpeg', '.webp')
DATA = 'data/ships.js'      # ship list
PAINTS = 'data/paints.json'  # paints, promo pictures, descriptions and their files
EXTRA = ('paints', 'gallery', 'desc')


def norm(s):
    return re.sub(r'[^a-z0-9]+', '', str(s or '').lower())


def fsafe(s):
    s = re.sub(r'[\\/:*?"<>|#%]+', '-', str(s or ''))
    return re.sub(r'\s+', ' ', s).strip().lstrip('.') or 'untitled'


def load():
    s = open(DATA, encoding='utf-8').read()
    i = s.index('{')
    j = s.rstrip().rstrip(';').rfind('}')
    S = json.loads(s[i:j + 1])
    if os.path.exists(PAINTS):
        P = json.load(open(PAINTS, encoding='utf-8'))
        for k, v in P.get('files', {}).items():
            S['files'].setdefault(k, v)
        for x in S['ships']:
            for k, v in P.get('ships', {}).get(x['id'], {}).items():
                x.setdefault(k, v)
    return S


def save(S):
    main = {x.get(k) for x in S['ships'] for k in ('img', 'imgHi')}
    P = {'files': {k: v for k, v in S['files'].items() if k not in main},
         'ships': {x['id']: {k: x[k] for k in EXTRA if x.get(k)} for x in S['ships'] if any(x.get(k) for k in EXTRA)}}
    with open(PAINTS, 'w', encoding='utf-8') as f:
        f.write(json.dumps(P, ensure_ascii=False, separators=(',', ':')) + '\n')
    S = {**S, 'files': {k: v for k, v in S['files'].items() if k in main},
         'ships': [{k: v for k, v in x.items() if k not in EXTRA} for x in S['ships']]}
    with open(DATA, 'w', encoding='utf-8') as f:
        f.write('window.SNAP=' + json.dumps(S, ensure_ascii=False, separators=(',', ':')) + ';\n')


def open_img(path):
    im = Image.open(path)
    im = ImageOps.exif_transpose(im)
    im.load()
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA')
    return im


def fit(im, w):
    return im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)


def tag(path):
    return hashlib.md5(open(path, 'rb').read()).hexdigest()[:6]


def fid(path):
    return 'u' + hashlib.md5(path.encode()).hexdigest()[:11]


def refs(S, key):
    n = 0
    for x in S['ships']:
        for k in ('img', 'imgHi'):
            n += x.get(k) == key
        for p in (x.get('paints') or []) + (x.get('gallery') or []):
            for k in ('img', 'hi'):
                n += p.get(k) == key
    return n


def release(S, *keys):
    """Call after a picture reference was removed: delete the file if nothing uses it any more."""
    for key in keys:
        if not key or key not in S['files'] or refs(S, key):
            continue
        path = S['files'].pop(key)
        if path not in S['files'].values() and os.path.exists(path):
            os.remove(path)


def label(S, ship):
    """'Maker Ship' name used for file names, reusing the existing naming when possible."""
    if ship.get('mfr'):
        return fsafe(ship['mfr'] + ' ' + ship['name'])
    for p in ship.get('paints') or []:
        path = S['files'].get(p.get('img'), '')
        if path.startswith('images/paints/'):
            return path.split('/')[2]
    path = S['files'].get(ship.get('img'), '')
    if path:
        b = os.path.splitext(os.path.basename(path))[0]
        return re.sub(r'-[0-9a-f]{6}$', '', b)
    return fsafe(ship['name'])


ALIAS = json.load(open('tools/shipnames.json')) if os.path.exists('tools/shipnames.json') else {}
PNAMES = json.load(open('tools/paintnames.json', encoding='utf-8')) if os.path.exists('tools/paintnames.json') else {}


def find_ship(S, name):
    n = norm(name)
    if n in ALIAS:
        for x in S['ships']:
            if x['id'] == ALIAS[n]:
                return x
    best = None
    for x in S['ships']:
        keys = {norm(x['id']), norm(x.get('name')), norm((x.get('mfr') or '') + ' ' + x.get('name', ''))}
        if n in keys:
            return x
        for k in keys:
            if k and n.endswith(k) and (best is None or len(k) > best[0]):
                best = (len(k), x)
    return best[1] if best and best[0] >= 4 else None


def main():
    S = load()
    done, bad = [], []
    stamp = str(int(time.time()))

    # main pictures
    for fn in sorted(os.listdir('incoming/ships')):
        src = os.path.join('incoming/ships', fn)
        if not fn.lower().endswith(EXT):
            continue
        ship = find_ship(S, os.path.splitext(fn)[0])
        if not ship:
            bad.append(src)
            continue
        im = open_img(src)
        base = label(S, ship) + '-' + tag(src)
        small = f'images/ships/{base}.webp'
        fit(im, 1000).save(small, 'WEBP', quality=84, method=4)
        old_img, old_hi = ship.get('img'), ship.get('imgHi')
        ship['img'] = fid(small)
        S['files'][ship['img']] = small
        ship.pop('imgHi', None)
        if im.width >= 1600:
            os.makedirs('images/ships/hd', exist_ok=True)
            hd = f'images/ships/hd/{base}.webp'
            fit(im, 1920).save(hd, 'WEBP', quality=88, method=4)
            ship['imgHi'] = fid(hd)
            S['files'][ship['imgHi']] = hd
        release(S, old_img, old_hi)
        os.remove(src)
        done.append(f"Main picture: {ship['name']} ({im.width}x{im.height}{', HD' if im.width >= 1600 else ''})")

    # paints
    for folder in sorted(os.listdir('incoming/paints')):
        fdir = os.path.join('incoming/paints', folder)
        if not os.path.isdir(fdir):
            continue
        ship = find_ship(S, folder)
        for fn in sorted(os.listdir(fdir)):
            src = os.path.join(fdir, fn)
            if not fn.lower().endswith(EXT):
                continue
            if not ship:
                bad.append(src)
                continue
            pname = os.path.splitext(fn)[0].strip()
            # official paint name when known (file names are "Maker Ship Paint Livery")
            for key in (folder.split()[0] + ' ' + pname, pname):
                if key.lower() in PNAMES:
                    pname = PNAMES[key.lower()]
                    break
            im = open_img(src)
            sfold = label(S, ship)
            base = fsafe(pname) + '-' + tag(src)
            os.makedirs(f'images/paints/{sfold}/hd', exist_ok=True)
            small = f'images/paints/{sfold}/{base}.webp'
            hd = f'images/paints/{sfold}/hd/{base}.webp'
            fit(im, 480).save(small, 'WEBP', quality=80, method=4)
            fit(im, 1920).save(hd, 'WEBP', quality=88, method=4)
            paints = ship.setdefault('paints', [])
            old = next((p for p in paints if norm(p.get('name')) == norm(pname)), None)
            if old:
                paints.remove(old)
                # ships sharing this paint (same family) get the new picture too
                for x in S['ships']:
                    for q in x.get('paints') or []:
                        if q.get('img') == old.get('img'):
                            q['img'], q['hi'] = fid(small), fid(hd)
                release(S, old.get('img'), old.get('hi'))
            p = {'img': fid(small), 'hi': fid(hd), 'name': pname}
            S['files'][p['img']] = small
            S['files'][p['hi']] = hd
            paints.append(p)
            paints.sort(key=lambda q: str(q.get('name', '')).lower())
            os.remove(src)
            done.append(f"{'Replaced' if old else 'Added'} paint: {ship['name']} - {pname}")
        if os.path.isdir(fdir) and not os.listdir(fdir):
            os.rmdir(fdir)

    # anything not matched
    if bad:
        os.makedirs('incoming/unmatched', exist_ok=True)
        for src in bad:
            dst = os.path.join('incoming/unmatched', os.path.relpath(src, 'incoming').replace(os.sep, ' __ '))
            shutil.move(src, dst)

    if done:
        save(S)
        # cache-busting so browsers load the new data
        p = 'index.html'
        h = open(p, encoding='utf-8').read()
        h = re.sub(r'(data/ships\.js)(\?v=\d+)?', r'\1?v=' + stamp, h)
        open(p, 'w', encoding='utf-8').write(h)

    if not done and not bad:
        print('Nothing to do');return
    lines = ['# Last picture update', '', time.strftime('%Y-%m-%d %H:%M UTC', time.gmtime()), '']
    lines += ['## Done', ''] + [f'- {d}' for d in done] + [''] if done else ['Nothing new was added.', '']
    if bad:
        lines += ['## Not matched (moved to incoming/unmatched)', '',
                  'Rename the file (or the paint folder) to the ship name shown on the website, then upload it again.', '']
        lines += [f'- {b}' for b in bad]
    open('incoming/REPORT.md', 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n'.join(lines))


if __name__ == '__main__':
    main()
