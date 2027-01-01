"""Make the small card pictures: images/ships/<name>.webp -> images/ships/thumb/<name>.webp

Runs by itself on GitHub when a ship picture is added or replaced. Only pictures that
are new or changed are redone; small pictures without a big one are removed.
"""
import hashlib, json, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'images/ships'), os.path.join(ROOT, 'images/ships/thumb')
INDEX = os.path.join(OUT, 'index.json')


def main():
    os.makedirs(OUT, exist_ok=True)
    old = json.load(open(INDEX, encoding='utf-8')) if os.path.exists(INDEX) else {}
    new, n = {}, 0
    for fn in sorted(os.listdir(SRC)):
        if not fn.lower().endswith('.webp'):
            continue
        src, dst = os.path.join(SRC, fn), os.path.join(OUT, fn)
        h = hashlib.md5(open(src, 'rb').read()).hexdigest()[:12]
        if old.get(fn) != h or not os.path.exists(dst):
            try:
                im = Image.open(src)
                im.load()
            except Exception as e:
                print('Skipped', fn, e)
                continue
            if im.mode not in ('RGB', 'RGBA'):
                im = im.convert('RGBA')
            if im.width > 480:
                im = im.resize((480, round(im.height * 480 / im.width)), Image.LANCZOS)
            im.save(dst, 'WEBP', quality=82, method=6)
            n += 1
        new[fn] = h
    for fn in os.listdir(OUT):
        if fn.endswith('.webp') and fn not in new:
            os.remove(os.path.join(OUT, fn))
    json.dump(new, open(INDEX, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(n, 'small pictures made,', len(new), 'in total')


if __name__ == '__main__':
    main()
