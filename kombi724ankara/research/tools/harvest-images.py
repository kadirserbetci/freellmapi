#!/usr/bin/env python3
"""Lisanslı görsel adaylarını toplar (Openverse: Wikimedia Commons + Flickr).

Yalnızca ticari kullanıma ve uyarlamaya izin veren lisanslar: CC0, PDM, CC BY, CC BY-SA.
NC (ticari olmayan) ve ND (türev yasak) lisanslar alınmaz.

Kullanım: python3 -I research/tools/harvest-images.py <çıktı-klasörü> [sorgu-dosyası]
Çıktı: <klasör>/candidates.json ve her sorgu için numaralı küçük resim kontakt sayfası.
"""
import json, os, sys, time, urllib.parse, urllib.request, io

OUT = sys.argv[1]
os.makedirs(OUT + '/thumbs', exist_ok=True)
QUERIES = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else []
UA = {'User-Agent': 'kombi724ankara-research/1.0 (image license audit)'}
OK_LIC = {'cc0', 'pdm', 'by', 'by-sa'}


def get(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def thumb_url(r):
    u = r['url']
    if 'staticflickr.com' in u:
        return u.rsplit('_', 1)[0] + '_n.jpg' if u.count('_') >= 2 else u
    if 'upload.wikimedia.org/wikipedia/commons/' in u and '/thumb/' not in u:
        path = u.split('/wikipedia/commons/')[1]
        name = path.split('/')[-1]
        ext = '' if name.lower().endswith(('.jpg', '.jpeg', '.png')) else '.jpg'
        return f"https://upload.wikimedia.org/wikipedia/commons/thumb/{path}/320px-{name}{ext}"
    return u


cands = {}
if os.path.exists(OUT + '/candidates.json'):
    cands = {c['id']: c for c in json.load(open(OUT + '/candidates.json'))}

for q in QUERIES:
    qs = urllib.parse.urlencode({'q': q['q'], 'license': ','.join(sorted(OK_LIC)), 'page_size': q.get('n', 20),
                                 'source': 'flickr,wikimedia', 'mature': 'false'})
    try:
        data = json.loads(get('https://api.openverse.org/v1/images/?' + qs))
    except Exception as e:
        print('HATA', q['q'], e); time.sleep(5); continue
    got = 0
    for r in data.get('results', []):
        if r['license'] not in OK_LIC:
            continue
        w, h = r.get('width') or 0, r.get('height') or 0
        if max(w, h) < q.get('minpx', 800):
            continue
        cid = r['id']
        if cid not in cands:
            cands[cid] = {
                'id': cid, 'query': q['q'], 'tag': q['tag'], 'title': r['title'], 'url': r['url'], 'thumb': thumb_url(r),
                'source': r['source'], 'license': r['license'], 'license_version': r.get('license_version'),
                'license_url': r.get('license_url'), 'creator': r.get('creator'), 'creator_url': r.get('creator_url'),
                'foreign_landing_url': r.get('foreign_landing_url'), 'width': w, 'height': h, 'attribution': r.get('attribution'),
            }
        got += 1
    print(f"{q['q']!r}: {got} aday")
    time.sleep(4)

# küçük resimleri indir
for c in cands.values():
    p = f"{OUT}/thumbs/{c['id']}.jpg"
    if os.path.exists(p):
        continue
    try:
        open(p, 'wb').write(get(c['thumb'], 20))
    except Exception as e:
        c['thumb_error'] = str(e)[:80]

json.dump(list(cands.values()), open(OUT + '/candidates.json', 'w'), ensure_ascii=False, indent=1)

# etikete göre kontakt sayfaları
from PIL import Image, ImageDraw
by_tag = {}
for c in cands.values():
    by_tag.setdefault(c['tag'], []).append(c)
for tag, items in by_tag.items():
    cells = []
    for c in items:
        try:
            im = Image.open(f"{OUT}/thumbs/{c['id']}.jpg").convert('RGB')
        except Exception:
            continue
        im.thumbnail((240, 180))
        cell = Image.new('RGB', (244, 204), 'white')
        cell.paste(im, (2, 2))
        d = ImageDraw.Draw(cell)
        d.text((4, 186), f"{c['id'][:6]} {c['license']} {c['width']}x{c['height']}", fill='black')
        cells.append(cell)
    if not cells:
        continue
    cols = 6
    rows = (len(cells) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * 244, rows * 204), 'white')
    for i, cell in enumerate(cells):
        sheet.paste(cell, ((i % cols) * 244, (i // cols) * 204))
    sheet.save(f"{OUT}/sheet-{tag}.jpg", quality=78)
print('toplam aday:', len(cands))
