#!/usr/bin/env python3
"""Wikimedia Commons kategorilerinden lisans bilgisiyle görsel adayı toplar.
Kabul edilen lisanslar: Public domain, CC0, CC BY*, CC BY-SA* (NC/ND ve yalnızca GFDL hariç).
Kullanım: python3 -I research/tools/harvest-commons.py <çıktı-klasörü> <kategori-dosyası.json>
"""
import json, os, re, sys, time, urllib.parse, urllib.request, html

OUT = sys.argv[1]
CATS = json.load(open(sys.argv[2]))
UA = {'User-Agent': 'kombi724ankara-research/1.0 (image license audit)'}
os.makedirs(OUT + '/thumbs', exist_ok=True)
path = OUT + '/candidates.json'
cands = {c['id']: c for c in json.load(open(path))} if os.path.exists(path) else {}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()


def ok_license(short):
    s = (short or '').lower()
    if 'nc' in s.split('-') or '-nd' in s or 'noncommercial' in s:
        return False
    return s.startswith(('cc by', 'cc-by', 'cc0', 'public domain', 'pd')) or s in ('cc0',)


def clean(s):
    return html.unescape(re.sub('<[^>]+>', '', s or '')).strip()


for item in CATS:
    params = {
        'action': 'query', 'format': 'json', 'generator': 'categorymembers', 'gcmtitle': 'Category:' + item['cat'],
        'gcmtype': 'file', 'gcmlimit': item.get('n', 40), 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 320,
    }
    try:
        data = json.loads(get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)))
    except Exception as e:
        print('HATA', item['cat'], e); continue
    n = 0
    for p in (data.get('query', {}).get('pages', {}) or {}).values():
        ii = (p.get('imageinfo') or [{}])[0]
        if ii.get('mime') not in ('image/jpeg', 'image/png', 'image/webp'):
            continue
        md = ii.get('extmetadata', {})
        lic = md.get('LicenseShortName', {}).get('value', '')
        if not ok_license(lic):
            continue
        w, h = ii.get('width', 0), ii.get('height', 0)
        if max(w, h) < item.get('minpx', 900):
            continue
        cid = 'wm' + str(p['pageid'])
        cands[cid] = {
            'id': cid, 'query': 'Category:' + item['cat'], 'tag': item['tag'], 'title': p['title'].replace('File:', ''),
            'url': ii['url'], 'thumb': ii.get('thumburl'), 'source': 'wikimedia', 'license': lic,
            'license_url': md.get('LicenseUrl', {}).get('value', ''), 'creator': clean(md.get('Artist', {}).get('value', '')),
            'foreign_landing_url': ii.get('descriptionurl'), 'width': w, 'height': h,
        }
        n += 1
    print(f"{item['cat']}: {n}")
    time.sleep(9)

for c in cands.values():
    p = f"{OUT}/thumbs/{c['id']}.jpg"
    if not os.path.exists(p) and c.get('thumb'):
        try:
            open(p, 'wb').write(get(c['thumb'])); time.sleep(1.5)
        except Exception as e:
            c['thumb_error'] = str(e)[:80]; time.sleep(5)
json.dump(list(cands.values()), open(path, 'w'), ensure_ascii=False, indent=1)
print('toplam:', len(cands))
