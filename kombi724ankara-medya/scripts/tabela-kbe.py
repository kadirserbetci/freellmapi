#!/usr/bin/env python3
""""KOMBİ BEYAZ EŞYA ANKARA" dükkân tabelası — düz (fotoğrafsız), güneşe dayanıklı, büyük harf.

Kullanım: npm run tabela-kbe
  (python3 scripts/tabela-kbe.py → out/tabela-kbe/*.svg + src/tabela/katmanlar.json,
   node scripts/tabela-cikti.cjs out/tabela-kbe → PDF/PNG, remotion → animasyon MP4)

İki renk düzeni:
- lacivert: lacivert zemin, beyaz hizmet bandı.
- beyaz:    beyaz zemin, lacivert hizmet bandı. Beyaz zemin güneşte solmaz; doğrudan güneş alan cephe için önerilir.

Güneşe dayanıklılık:
- Fotoğraf ve renk geçişi yok; az sayıda düz renk. Her öğe ayrı katmandır (<g id="...">);
  tabela baskısız, dış mekân dökme (cast) folyo kesimiyle de üretilebilir.
- Güneşte en hızlı solan turuncu yalnızca telefon hapı, ANKARA ve simgelerde.
- İnce çizgi yok; en küçük yazının büyük harf yüksekliği 4 cm'nin üzerinde.
- Logo sembolü sitenin resmî sembolüdür; gösterge yayı aynı geometride dolguya çevrilir (folyo kesime uygun).

İsim ve "beyaz eşya" ifadesi yalnızca dükkân tabelası içindir; kombi724ankara.com sitesine girmez.
"""
import json, math, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabela as T  # Dizgi, yazı tipi, simgeler, yaz(), cephe()

T.OUT = os.path.join(T.ROOT, 'out', 'tabela-kbe')
os.makedirs(T.OUT, exist_ok=True)

LACIVERT, LACIVERT_2, BEYAZ, TURUNCU, WA_YESIL = '#0B2545', '#15365F', '#FFFFFF', '#E03400', '#25D366'
DUZEN = {
    'lacivert': dict(zemin=LACIVERT, yazi=BEYAZ, bant=BEYAZ, bant_yazi=LACIVERT, ayrac='#C9D3DF', alev=BEYAZ),
    'beyaz': dict(zemin=BEYAZ, yazi=LACIVERT, bant=LACIVERT, bant_yazi=BEYAZ, ayrac=LACIVERT_2, alev=LACIVERT),
}
BASLIK = T.Dizgi(800, 125)    # logodaki "KOMBİ 7/24" ile aynı kesim
UST = T.Dizgi(700, 125)
YAZI = T.Dizgi(700, 100)
KALIN = T.KALIN
CAP = T.CAP
TEL = T.TEL
SITE = 'KOMBI724ANKARA.COM'   # alan adı: Latin büyük I (Türkçe İ değil)
TELEFON_IKON = '<path d="M5.2 3.5h3l1.6 4.1-2 1.3a11.3 11.3 0 0 0 5.3 5.3l1.3-2 4.1 1.6v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2Z"/>'
IKON = {
    'kombi': '<path d="M14.5 6.2a4.3 4.3 0 0 0 5.4 5.4l-8.4 8.4a2.1 2.1 0 0 1-3-3l8.4-8.4a4.3 4.3 0 0 1 5.4-5.4l-2.9 2.9.1 2.4 2.4.1"/>',
    'beyaz': '<rect x="5" y="3" width="14" height="18" rx="2.2"/><circle cx="12" cy="13.2" r="4.4"/><path d="M8 6.6h2.4M14.6 6.6h1.4"/>',
    'petek': '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M7.5 6v12M12 6v12M16.5 6v12M5 18v2M19 18v2"/>',
}


def sembol(x, y, boy, alev_renk):
    """Resmî sembol: turuncu gösterge yayı + alev. Yay, çizgi değil aynı geometride dolgu."""
    s = boy / 64
    cx, cy, r, k = 32, 33.5, 23, 2.5           # logo.py: arc(32, 33.5, 23, 135, 405), çizgi kalınlığı 5
    p = lambda rr, a: (cx + rr * math.cos(math.radians(a)), cy + rr * math.sin(math.radians(a)))
    (ox1, oy1), (ox2, oy2) = p(r + k, 135), p(r + k, 405)
    (ix1, iy1), (ix2, iy2) = p(r - k, 135), p(r - k, 405)
    yay = (f'M{ox1:.3f} {oy1:.3f}A{r + k} {r + k} 0 1 1 {ox2:.3f} {oy2:.3f}'
           f'A{k} {k} 0 0 1 {ix2:.3f} {iy2:.3f}A{r - k} {r - k} 0 1 0 {ix1:.3f} {iy1:.3f}A{k} {k} 0 0 1 {ox1:.3f} {oy1:.3f}Z')
    svg = open(os.path.join(T.SITE, 'public/brand/sembol-koyu-zemin.svg'), encoding='utf8').read()
    alev = re.search(r'<path fill="#FFFFFF" fill-rule="evenodd" d="([^"]+)"', svg).group(1)
    return (f'<g transform="translate({x} {y}) scale({s})"><path fill="{TURUNCU}" d="{yay}"/>'
            f'<path fill="{alev_renk}" fill-rule="evenodd" d="{alev}"/></g>')


def cizgi_ikon(govde, cx, cy, boy, renk, kalinlik=2.2):
    s = boy / 24
    return (f'<g transform="translate({cx - 12 * s} {cy - 12 * s}) scale({s})" fill="none" stroke="{renk}" stroke-width="{kalinlik}" '
            f'stroke-linecap="round" stroke-linejoin="round">{govde}</g>')


def wa_rozet(cx, cy, r):
    """WhatsApp rozeti: yeşil daire, beyaz simge, ayırmak için beyaz halka."""
    g = r * 1.18
    return (f'<circle cx="{cx}" cy="{cy}" r="{r + 1.5}" fill="{BEYAZ}"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="{WA_YESIL}"/>'
            + T.ikon_wa(cx - g / 2, cy - g / 2, g, BEYAZ))


def ana_tabela(duzen, W=400, H=100):
    d = DUZEN[duzen]
    K = 10
    BANT_Y = 73
    k = []                                      # katmanlar: (kimlik, svg, merkez x, merkez y)
    t = T.TASMA
    k.append(('zemin', f'<rect x="{-t}" y="{-t}" width="{W + 2 * t}" height="{BANT_Y + t}" fill="{d["zemin"]}"/>', W / 2, BANT_Y / 2))
    k.append(('bant', f'<rect x="{-t}" y="{BANT_Y}" width="{W + 2 * t}" height="{H - BANT_Y + t}" fill="{d["bant"]}"/>', W / 2, (BANT_Y + H) / 2))
    # --- Sol: sembol + isim (üç satır) ---
    SB = 52
    sx, sy = K - 4, 9.5
    k.append(('sembol', sembol(sx, sy, SB, d['alev']), sx + SB / 2, sy + SB / 2))
    tx = sx + SB + 4
    kas = 4.4
    k.append(('ust-satir', f'<circle cx="{tx + 1.6}" cy="{12.5 - kas * CAP / 2}" r="1.6" fill="{TURUNCU}"/>'
              f'<path fill="{d["yazi"]}" d="{UST.yol("PROFESYONEL SERVİS", kas, tx + 5.4, 12.5, aralik=0.9)}"/>', tx + 30, 11))
    bb = 15.2
    adim = 16.3
    y1 = 12.5 + 4.6 + bb * CAP
    for i, (metin, renk) in enumerate([('KOMBİ', d['yazi']), ('BEYAZ EŞYA', d['yazi']), ('ANKARA', TURUNCU)]):
        yy = y1 + i * adim
        k.append((f'isim-{i + 1}', f'<path fill="{renk}" d="{BASLIK.yol(metin, bb, tx, yy)}"/>', tx + BASLIK.genislik(metin, bb) / 2, yy - bb * CAP / 2))
    isim_son = tx + BASLIK.genislik('BEYAZ EŞYA', bb)
    # --- Sağ: telefon hapı (telefon simgesi + numara + WhatsApp rozeti) ---
    rx0 = isim_son + 14
    sag = W - K - rx0
    rozet_r = 13.2                             # rozet hapın ucuna yapışık, hap yüksekliğinden büyük
    tb = 0
    for b in [v / 10 for v in range(200, 80, -1)]:
        if 5 + 13 + 4 + KALIN.genislik(TEL, b) + 5 + rozet_r * 2 + 1.5 <= sag:
            tb = b; break
    tel_w = KALIN.genislik(TEL, tb)
    hap_h = tb * CAP + 12.5
    hap_h_ = tb * CAP + 12.5
    hap_w = 5 + 13 + 4 + tel_w + 5 + rozet_r + hap_h_ / 2
    hx, hy = W - K - 1.5 - (rozet_r - hap_h_ / 2) - hap_w, 9.5
    tcy = hy + hap_h / 2
    k.append(('telefon', f'<rect x="{hx}" y="{hy}" width="{hap_w}" height="{hap_h}" rx="{hap_h / 2}" fill="{TURUNCU}"/>'
              + cizgi_ikon(TELEFON_IKON, hx + 5 + 6.5, tcy, 13, BEYAZ, 2.3)
              + f'<path fill="{BEYAZ}" d="{KALIN.yol(TEL, tb, hx + 5 + 13 + 4, tcy + tb * CAP / 2)}"/>', hx + hap_w / 2, tcy))
    rcx = hx + hap_w - hap_h / 2               # rozet merkezi = hapın yuvarlak ucunun merkezi
    k.append(('whatsapp', wa_rozet(rcx, tcy, rozet_r), rcx, tcy))
    # Hapın altı: hizmet sözcükleri + site
    kel = 'BAKIM · ONARIM · TAMİRAT · REVİZYON'
    kb, ka = 6.2, 0.7
    while UST.genislik(kel, kb, ka) > hap_w + (rozet_r - hap_h / 2) - 2:
        kb -= 0.1
    ky = hy + hap_h + 6 + kb * CAP
    k.append(('sozcukler', f'<path fill="{d["yazi"]}" d="{UST.yol(kel, kb, hx + 2, ky, aralik=ka)}"/>', hx + hap_w / 2, ky - kb * CAP / 2))
    sb = 6.4
    sy2 = ky + 8.6 + sb * CAP
    sw = YAZI.genislik(SITE, sb, 0.25)
    k.append(('site', f'<path fill="{d["yazi"]}" d="{YAZI.yol(SITE, sb, hx + 2, sy2, aralik=0.25)}"/>'
              f'<rect x="{hx + 2}" y="{sy2 + 1.8}" width="{sw}" height="1.1" fill="{TURUNCU}"/>', hx + 2 + sw / 2, sy2 - sb * CAP / 2))
    assert sy2 + 3 < BANT_Y, 'site satırı banda çarpıyor'
    # --- Alt bant: üç hizmet, büyük harf ---
    hiz = [('kombi', 'KOMBİ BAKIM VE TAMİRİ'), ('beyaz', 'BEYAZ EŞYA TAMİRİ'), ('petek', 'PETEK TEMİZLİĞİ')]
    bant_h = H - BANT_Y
    ir = 6.6
    hb = 10

    def toplam(b):
        return sum(2 * ir + 3.5 + YAZI.genislik(a, b, 0.3) for _, a in hiz)
    while toplam(hb) + 2 * 16 > W - 2 * K:
        hb -= 0.1
    bosluk = (W - 2 * K - toplam(hb)) / (len(hiz) - 1)
    x = K
    cy = BANT_Y + bant_h / 2
    for i, (ik, ad) in enumerate(hiz):
        aw = YAZI.genislik(ad, hb, 0.3)
        g = (f'<circle cx="{x + ir}" cy="{cy}" r="{ir}" fill="{TURUNCU}"/>' + cizgi_ikon(IKON[ik], x + ir, cy, ir * 1.15, BEYAZ)
             + f'<path fill="{d["bant_yazi"]}" d="{YAZI.yol(ad, hb, x + 2 * ir + 3.5, cy + hb * CAP / 2, aralik=0.3)}"/>')
        k.append((f'hizmet-{i + 1}', g, x + (2 * ir + 3.5 + aw) / 2, cy))
        x += 2 * ir + 3.5 + aw + bosluk
        if i < len(hiz) - 1:
            k.append((f'ayrac-{i + 1}', f'<rect x="{x - bosluk / 2 - 0.6}" y="{cy - 6}" width="1.2" height="12" rx="0.6" fill="{d["ayrac"]}"/>', x - bosluk / 2, cy))
    print(f'[{duzen}] isim büyük harf {bb * CAP:.1f} cm, telefon büyük harf {tb * CAP:.1f} cm, '
          f'hizmetler büyük harf {hb * CAP:.1f} cm, sözcükler {kb * CAP:.1f} cm, site {sb * CAP:.1f} cm')
    assert tb >= 12, 'telefon numarası küçük kaldı'
    return W, H, k


def bayrak(duzen, S=60):
    d = DUZEN[duzen]
    t = T.TASMA
    BANT = 15
    SB = 19
    bb = 6
    g = [f'<rect x="{-t}" y="{-t}" width="{S + 2 * t}" height="{S + 2 * t}" fill="{d["zemin"]}"/>',
         f'<rect x="{-t}" y="{S - BANT}" width="{S + 2 * t}" height="{BANT + t}" fill="{TURUNCU}"/>',
         sembol((S - SB) / 2, 3.5, SB, d['alev'])]
    y = 3.5 + SB + 1
    for metin, renk in [('KOMBİ', d['yazi']), ('BEYAZ EŞYA', d['yazi']), ('ANKARA', TURUNCU)]:
        y += bb * CAP + 2.2
        g.append(f'<path fill="{renk}" d="{BASLIK.yol(metin, bb, (S - BASLIK.genislik(metin, bb)) / 2, y)}"/>')
    assert y < S - BANT - 2
    r = 4.6
    tb = 0
    for b in [v / 10 for v in range(90, 30, -1)]:
        if KALIN.genislik(TEL, b) + 2 * r + 3 <= S - 7:
            tb = b; break
    blok = KALIN.genislik(TEL, tb) + 2 * r + 3
    bx = (S - blok) / 2
    cy = S - BANT / 2
    g.append(wa_rozet(bx + r, cy, r))
    g.append(f'<path fill="{BEYAZ}" d="{KALIN.yol(TEL, tb, bx + 2 * r + 3, cy + tb * CAP / 2)}"/>')
    return S, S, ''.join(g)


def birlestir(katmanlar):
    return ''.join(f'<g id="{kim}">{svg}</g>' for kim, svg, _, _ in katmanlar)


if __name__ == '__main__':
    anim = {}
    for duzen in DUZEN:
        w, h, kat = ana_tabela(duzen)
        g = birlestir(kat)
        T.yaz(f'{duzen}-tabela-400x100-baski.svg', w, h, g)
        T.kesim_kontrol(f'{duzen}-tabela-400x100-kontrol.svg', w, h, g)
        T.yaz(f'{duzen}-tabela-400x100-onizleme.svg', w, h, g, tasma=False)
        s, _, gb = bayrak(duzen)
        T.yaz(f'{duzen}-bayrak-60x60-baski.svg', s, s, gb)
        T.yaz(f'{duzen}-bayrak-60x60-onizleme.svg', s, s, gb, tasma=False)
        cw, ch, cg = T.cephe((w, h, g), (s, s, gb))
        T.yaz(f'{duzen}-cephe-onizleme.svg', cw, ch, cg, tasma=False)
        sayi = lambda m: re.sub(r'-?\d+\.\d{3,}', lambda x: f'{float(x.group()):.2f}', m)
        anim[duzen] = {'w': w, 'h': h, 'katmanlar': [{'id': kim, 'svg': sayi(svg), 'cx': round(cx, 2), 'cy': round(cy, 2)} for kim, svg, cx, cy in kat]}
    os.makedirs(os.path.join(T.ROOT, 'src', 'tabela'), exist_ok=True)
    json.dump(anim, open(os.path.join(T.ROOT, 'src', 'tabela', 'katmanlar.json'), 'w', encoding='utf8'), ensure_ascii=False)
