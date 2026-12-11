#!/usr/bin/env python3
"""Servis derlemesi PDF'inden çıkarılan tabloları (pdfplumber ham JSON) site verisine çevirir.

Kullanım: python3 -I scripts/model-tablolari.py <temiz.json> <basliklar.json> src/content/model-tablolari.json
Girdi: her PDF sayfası için {sayfa, baslik, satirlar}. Çıktı: marka → model → tablo.
Kaynak, üretici kılavuzu değil; sayfalarda "doğrulanmamış servis derlemesi" notuyla gösterilir.
"""
import json, re, sys

temiz = json.load(open(sys.argv[1], encoding='utf-8'))
basliklar = {int(k): v for k, v in json.load(open(sys.argv[2], encoding='utf-8')).items()}

MARKALAR = [  # (önek, slug, görünen ad)
    ('AİRFEL', 'airfel', 'Airfel'), ('ALARKO', 'alarko', 'Alarko'), ('ARÇELİK', 'arcelik', 'Arçelik'),
    ('ARİSTON', 'ariston', 'Ariston'), ('BARETTA', 'baretta', 'Baretta'), ('BAYKAN', 'baykan', 'Baykan'),
    ('BAYMAK', 'baymak', 'Baymak'), ('BOSCH', 'bosch', 'Bosch'), ('BUDERUS', 'buderus', 'Buderus'),
    ('DE DİETRİCH', 'de-dietrich', 'De Dietrich'), ('DEMİR DÖKÜM', 'demirdokum', 'DemirDöküm'),
    ('E.C.A.', 'eca', 'E.C.A.'), ('E.C.A', 'eca', 'E.C.A.'), ('FERROLİ', 'ferroli', 'Ferroli'),
    ('İMMERGAS', 'immergas', 'Immergas'), ('MAKTEK', 'maktek', 'Maktek'), ('PROTHERM', 'protherm', 'Protherm'),
    ('PRTHERM', 'protherm', 'Protherm'), ('SANİCA', 'sanica', 'Sanica'), ('TERMOTEKNİK', 'termoteknik', 'Termoteknik'),
    ('VAİLLANT', 'vaillant', 'Vaillant'),
]
# Başlığı eksik ya da genel olan sayfalar için model adları (PDF sayfa görsellerinden okundu)
MODEL_ADI = {
    3: 'Alixia', 4: 'Compy MX', 5: 'Ecofel', 6: 'Digifel, Digifel Duo, Digifix, Integrity, Auer Maxima', 7: 'Mira Green, Niagara Green',
    8: 'Digifel Premix, Auer Maximax', 10: 'Trendy', 14: 'Class, Class Premium, Genus, Genus Premium, Evo serisi', 15: 'Egis',
    18: 'Baykan (genel)', 20: 'Eco 3, Eco 4, Energy Digit', 23: 'Luna 3, Luna 4, Luna Avant', 26: 'Duotech, Lambert', 29: 'Novadens, Novadens Ekstra, Nuvola 3, Confort HT, Falke Master',
    30: 'Classic, Classic Plus, Classic Silver (B1 RDW, ZWA)', 31: 'Classic Condense, Confort Condense (B1 RDC, ZWB, ZWBR, ZBR)',
    32: 'Class 6000 W (WBN 6000)', 33: 'Condens 2000 W (ZWB24-1AR)', 35: 'Condens 5000 W (ZBR 65-2, ZBR 98-2)', 36: 'Eurosmart (B1 RDW24, ZWA 24)',
    37: 'Euromaxx, Cerasmart, Cerapur (ZWC 24, ZWB 8-35, ZBR 14)', 38: 'Exclusive, Comfort (B1 RDW, ZWC, MFA, MFK)', 39: 'Eurosmile (B1 RDW 23, ZW 23)',
    41: 'GB022', 45: 'GB072', 46: 'GB112, GB122', 47: 'GB162', 48: 'GB172', 49: 'U012 Delta', 50: 'U042', 51: 'U052, U054', 52: 'U062', 53: 'U072',
    54: 'U112, U114, U122, U124', 55: 'De Dietrich (genel)', 56: 'Aden, Solaris', 58: 'Isofast', 60: 'Millennium Plus', 64: 'Nitron Plus, Nitron Condense',
    65: 'Sargon Premix', 66: 'Compact şofben', 69: 'Confeo', 70: 'Confeo Plus, Confeo Premix', 72: 'Eurostar', 74: 'Kronos', 75: 'Novastar (1. tip gösterge)',
    76: 'Novastar (2. tip gösterge)', 80: 'Şofben', 83: 'Domicompact', 84: 'Domiproject D (ABM 01), Domicondens (DBM 02), Divatop (DBM 03)', 85: 'Domiproject',
    86: 'Econcept 50, 51, 101 A, Energy Top', 87: 'Econcept 15/25/35 A-C', 88: 'New Elite', 89: 'Immergas (genel)', 92: 'Leopard (LED göstergeli)',
    93: 'Leopard (Vinto tipi)', 96: 'Panther (2. tip)', 95: 'Panther', 100: 'VCK, VUV Pro', 101: 'VUV Plus Turbotec', 12: '20 EK, Riello Premix',
    19: 'Baxi Eco 240', 21: 'Baxi Eco 5', 22: 'Baxi Luna 240', 24: 'Baxi Luna 5', 25: 'Baxi Main', 27: 'Duotech Gruppo', 28: 'Duotech Luna 3',
    2: 'AC, BC, Logic, Dialog', 9: 'Serena, Seradens', 11: 'Trendy D, Harmony D', 13: 'Altus', 16: 'Micragenus Plus', 17: 'Super Exclusive',
    34: 'Condens 2500 W', 40: 'GB012', 42: 'GB032', 43: 'GB042', 44: 'GB062', 57: 'Atron', 59: 'Kalisto', 61: 'Nepto', 62: 'Neva', 63: 'Nitron',
    67: 'Calora', 68: 'Calora Premix', 71: 'Emas Power', 73: 'Fortius', 77: 'Proteus, Blue', 78: 'Proteus Premix', 79: 'Scot', 81: 'Whitestar', 82: 'White Plus',
    90: 'Epsilon', 91: 'Ruby', 94: 'Lynx', 97: 'Combo S', 98: 'Termoslim', 99: 'Logic',
}
# E.C.A. Whitestar tablosu PDF'te görsel; okunabilen hücreler elle aktarıldı ("—": okunamadı)
WHITESTAR = [['Güç', 'Kalorifer', 'Sıcak su', 'Alev', 'Arıza açıklaması'],
             ['SABİT', 'SN. 1 YAN SÖN', '—', '', 'İYONİZASYON'], ['SABİT', 'SN. 1 YAN SÖN', 'SN. 1 YAN SÖN', '', 'AŞIRI ISI LİMİT'],
             ['SABİT', 'SN. 2 YAN SÖN', 'SABİT', '', 'BASINÇ HATASI'], ['SABİT', '—', 'SN. 2 YAN SÖN', '', 'FAN PROSESTAT'],
             ['SABİT', 'SN. 2 YAN SÖN', 'SN. 2 YAN SÖN', '—', 'YANLIŞ İŞLETME TARZI'], ['SABİT', '—', 'SN. 1 YAN SÖN', '', 'NTC SENSÖR']]

KISALTMA = {'NTC', 'LED', 'BUS', 'UBA', 'CKC', 'ECO', 'TA1', 'PR/PO', 'CO', 'PCB', 'ON/OFF', 'DC', 'AC', 'EEPROM', 'RAM', 'ROM', 'CPU', 'HT', 'OT', 'PWM', 'BMS', 'RF', 'GV', 'DHW', 'CH', 'OK', 'L/N', 'ŞASE?'}
DUZELT = [(r'PROSESTAT|PRESOSTAT|PROSOSTAT', 'PRESOSTAT'), (r'İYANİZASYON', 'İYONİZASYON'), (r'ÇALIMAYA', 'ÇALIŞMAYA'), (r'AÇIKLMAMA|AÇIKLMA|ACIKLAMA', 'AÇIKLAMA'),
          (r'GÖSTUERGE', 'GÖSTERGE'), (r'ATEŞLEM\b', 'ATEŞLEME'), (r'ÇO HIZLI', 'ÇOK HIZLI'), (r'ESANJÖR', 'EŞANJÖR'), (r'SICAk', 'SICAK'), (r'YADA', 'YA DA'),
          (r'TERMOSTADI', 'TERMOSTATI'), (r'SİVİCİ', 'SVİÇİ')]

def tr_lower(s):
    return s.replace('İ', 'i').replace('I', 'ı').lower()

def cumle(s):
    """BÜYÜK HARFLİ açıklamayı Türkçe cümle düzenine çevirir; kısaltmalar ve kodlar korunur."""
    s = re.sub(r'\s+', ' ', s or '').strip()
    if not s:
        return s
    for a, b in DUZELT:
        s = re.sub(a, b, s)
    if sum(1 for ch in s if ch.isalpha() and ch.islower()) > len(s) * 0.25:  # zaten küçük harfli metin
        return s[0].upper() + s[1:]
    out = []
    for w in s.split(' '):
        core = w.strip('().,;:-')
        if core in KISALTMA or re.fullmatch(r'[A-ZÇĞİÖŞÜ]{0,3}\d[\w./-]*', core) or re.fullmatch(r'[A-Z]\d+', core):
            out.append(w)
        else:
            out.append(tr_lower(w))
    t = ' '.join(out)
    return t[:1].replace('i', 'İ').replace('ı', 'I').upper() + t[1:] if t else t

def kisa_slug(model):
    s = slug(re.sub(r'\(.*?\)', '', model).replace('genel', ''))
    parca = s.split('-'); out = ''
    for w in parca:
        if len(out) + len(w) + 1 > 34: break
        out = f'{out}-{w}' if out else w
    return out or 'genel'

def slug(s):
    s = tr_lower(s)
    for a, b in (('ç', 'c'), ('ğ', 'g'), ('ı', 'i'), ('ö', 'o'), ('ş', 's'), ('ü', 'u'), ('é', 'e')):
        s = s.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

BASLIK_KELIME = re.compile(r'^(KOD|ARIZA|AÇIKLAMA|AÇIKLMA|AÇIKLMAMA|ACIKLAMA|LED|DERECE|HATA|GÖSTERGE|SİMGELER|KALORİFER|YEŞİL|RESET|ANA GÖSTERGE|ARIZA KODU|HATA SİNYALİ|LED - KOD|KUMANDA|SICAKLIK LEDLERİ|\d{2})')

def periyot(h):
    n = len(h)
    for p in range(2, n // 2 + 1):
        if n % p == 0 and h[0] and all(h[i] and h[i][:3] == h[i % p][:3] for i in range(n)):
            return p
    return n

def marka_bul(t):
    for on, s, ad in MARKALAR:
        if t.upper().startswith(on):
            return s, ad
    raise SystemExit('Marka bulunamadı: ' + t)

BASLIK_OVR = {
    18: ['KOD', 'LED SICAKLIĞI', 'ARIZA'], 30: ['LED SICAKLIĞI', 'KOD', 'AÇIKLAMA'], 50: ['LED SICAKLIĞI', 'KOD', 'AÇIKLAMA'], 82: ['LED SICAKLIĞI', 'KOD', 'AÇIKLAMA'],
    67: ['GÜÇ', 'ARIZA', 'ALEV', 'ISITMA / SICAK SU', 'ARIZA AÇIKLAMASI'], 77: ['GÜÇ', 'ARIZA', 'ALEV', 'ISITMA / SICAK SU', 'ARIZA AÇIKLAMASI'],
    69: ['GÜÇ', 'ARIZA', 'ALEV', 'ISITMA / SICAK SU', '40', '50', '60', '70', '80', 'ARIZA AÇIKLAMASI'],
    81: ['GÜÇ', 'KALORİFER', 'SICAK SU', 'ALEV', 'ARIZA AÇIKLAMASI'],
    83: ['YEŞİL LED', 'SARI LED', 'KIRMIZI LED', 'KOD', 'AÇIKLAMA'], 85: ['YEŞİL LED', 'SARI LED', 'KIRMIZI LED', 'AÇIKLAMA'],
}
LED_DEGER = {'0', '●', '☼', 'O', '+', '-', 'YAN SÖN', 'SABİT', 'KAPALI', 'AÇIK', 'HIZLI YAN SÖN', '—'}

modeller = []
sayfalar = {o['sayfa']: o for o in temiz}
for no in sorted(set(list(sayfalar) + [81])):
    if no == 1:
        continue
    o = sayfalar.get(no, {'baslik': 'E.C.A WHİTESTAR', 'satirlar': []})
    tam = max([o['baslik'], basliklar.get(no, '')], key=len)
    ms, mad = marka_bul(tam)
    rows = [list(r) for r in o['satirlar']]
    if no == 81:
        rows = [list(r) for r in WHITESTAR]
    # Baştaki başlık satırları (tek dolu hücre ya da çok uzun birleşik satır) atılır
    while rows and (sum(1 for c in rows[0] if c) == 1 and not BASLIK_KELIME.match(next(c for c in rows[0] if c)) or any(len(c) > 90 for c in rows[0])):
        rows.pop(0)
    # Başlık satırları atıldıktan sonra tamamen boş sütunlar çıkarılır
    if rows:
        W = max(len(r) for r in rows); rows = [r + [''] * (W - len(r)) for r in rows]
        dolu = [j for j in range(W) if any(r[j] for r in rows)]
        rows = [[r[j] for j in dolu] for r in rows]
    if no == 14:  # Ariston: üç grup (kod, arıza) yan yana; grup adları ara başlık olur
        gruplar = []
        for k in (0, 2, 4):
            gruplar.append(['§', rows[0][k + 1] if rows[0][k + 1] else rows[0][k]])
            for r in rows[1:]:
                c, d = r[k], r[k + 1]
                if not c and d: gruplar.append(['§', d])
                elif c and c != '-' and d: gruplar.append([c, d])
        rows = [['KOD', 'ARIZA']] + gruplar
    if no in (46, 54):
        rows = [[('' if c in ('GÖSTERGE', 'GÖSTUERGE') and i > 0 else c) for c in r] for i, r in enumerate(rows)]
    if no in BASLIK_OVR:
        rows = [BASLIK_OVR[no]] + rows[1:]
    # Sıcaklık LED'li tablolarda (Airfel Alixia, Ariston Egis) iki satırlık başlık birleştirilir
    if rows and any('SICAKLIK LEDLERİ' in c for c in rows[0]):
        sayilar = rows[1][:6]
        rows = [sayilar + ['Alev', 'Baca', 'Arıza']] + rows[2:]
    bas = rows[0] if rows and (no in BASLIK_OVR or no == 14 or any(BASLIK_KELIME.match(c or '') for c in rows[0])) else None
    if bas is None and no == 46:
        bas = None
    data = rows[1:] if bas else rows
    p = periyot(bas) if bas else len(rows[0]) if rows else 0
    if bas and p < len(bas):  # yan yana iki/üç sütun grubu → tek liste
        parcalar = []
        for k in range(0, len(bas), p):
            for r in data:
                parcalar.append(r[k:k + p])
        data, bas = parcalar, bas[:p]
    temiz_satir = []
    for r in data:
        if not any(c for c in r):
            continue
        if bas and len(r) >= 2 and not r[0] and any(r[1:]) and temiz_satir and len(bas) == 2 and no != 14:
            temiz_satir[-1][-1] += ' ' + ' '.join(c for c in r[1:] if c)  # devam satırı
            continue
        temiz_satir.append(r)
    if not bas:
        bas = ['Kod', 'Açıklama'] if temiz_satir and len(temiz_satir[0]) == 2 else [''] * (len(temiz_satir[0]) if temiz_satir else 0)
    gosterge = sum(1 for r in temiz_satir for c in r[:-1] if c in LED_DEGER) > len(temiz_satir) // 2
    # Hücreleri biçimle: son sütun açıklama → cümle düzeni; LED değerleri ve kodlar olduğu gibi
    def hucre(c, j, n):
        if j == n - 1 or (len(c) > 4 and not re.fullmatch(r'[\w.\-/ ]{1,8}', c) and c not in LED_DEGER):
            return cumle(c)
        return c
    satirlar = [[c if c == '§' else hucre(c, j, len(r)) for j, c in enumerate(r)] for r in temiz_satir]
    basliklar_t = [cumle(c) if c else '' for c in bas]
    model = MODEL_ADI.get(no) or cumle(tam[len(next(on for on, s, _ in MARKALAR if tam.upper().startswith(on))):].strip(' -'))
    modeller.append({'sayfa': no, 'markaSlug': ms, 'marka': mad, 'model': model, 'slug': kisa_slug(model),
                     'tur': 'gosterge' if gosterge else 'kod', 'basliklar': basliklar_t, 'satirlar': satirlar})

# Aynı marka içinde aynı slug olmasın
gorulen = {}
for m in modeller:
    k = (m['markaSlug'], m['slug'])
    if k in gorulen:
        gorulen[k] += 1
        m['slug'] += f'-{gorulen[k]}'
    else:
        gorulen[k] = 1
json.dump({'kaynak': 'Servis derlemesi (yedek parça satıcısı yayını); üretici kılavuzuyla birebir doğrulanmadı.', 'modeller': modeller},
          open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(modeller), 'model;', sum(len(m['satirlar']) for m in modeller), 'satır')
for m in modeller:
    print(f"{m['sayfa']:>3} {m['markaSlug']:<12} {m['slug']:<40} {m['tur']:<8} {len(m['satirlar']):>3}  {' | '.join(m['basliklar'])[:60]}")
