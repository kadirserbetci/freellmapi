# Kombi ve Şofben Hata Kodları Rehberi (servis uygulaması derlemesi, PDF) → src/content/rehber-kodlari.json
# Kullanım: python3 -I scripts/rehber-kodlari.py <ham.json> src/content/rehber-kodlari.json
#   ham.json: PDF'ten pdfplumber ile çıkarılan marka/model/kod/kısa anlam/ayrıntı listesi.
# Kod, kısa anlam, ayrıntılı açıklama ve açıklamada adı geçen parçalar (olası nedenler) alınır.
# İşletme sahibinin kararı (2026-12): rehberdeki açıklamalar ve fotoğraflar (logolu olanlar dahil) işletmeye aittir,
# doğrulanmıştır ve yalnızca hata kodu sayfalarında kullanılır.
# Şofben bölümü ayrı listeye (sofben) yazılır; sitede ayrı "Şofben hata kodları" bölümünde gösterilir (işletme sahibinin kararı).
# Site kuralları: sitede yer almayan markalar (Beko, Daikin, WarmHaus) ve
# kod tablosu olmayan modeller alınmaz. Fotoğraflar src/assets/kodfoto/ altına webp olarak yazılır (3. argüman: ham görsel klasörü).
import json, re, sys

ham = json.load(open(sys.argv[1], encoding='utf-8'))
MARKA = {  # PDF başlığı → (slug, ad)
  'Airfel': ('airfel', 'Airfel'), 'Alarko': ('alarko', 'Alarko'), 'Alpha': ('alpha', 'Alpha'), 'Altus': ('altus', 'Altus'),
  'Arçelik': ('arcelik', 'Arçelik'), 'Ariston': ('ariston', 'Ariston'), 'As Royal': ('as-royal', 'As Royal'), 'Auer': ('auer', 'Auer'),
  'Baykan': ('baykan', 'Baykan'), 'Baymak': ('baymak', 'Baymak'), 'Beretta': ('beretta', 'Beretta'), 'Blyss': ('blyss', 'Blyss'),
  'Bosch': ('bosch', 'Bosch'), 'Buderus': ('buderus', 'Buderus'), 'Chaffoteaux': ('chaffoteaux', 'Chaffoteaux'), 'Copa': ('copa', 'Copa'),
  'De Dietrich': ('de-dietrich', 'De Dietrich'), 'Demirdöküm': ('demirdokum', 'DemirDöküm'), 'Dizayn': ('dizayn', 'Dizayn'),
  'ECA': ('eca', 'E.C.A.'), 'Emko': ('emko', 'Emko'), 'Etna': ('etna', 'Etna'), 'Ferroli': ('ferroli', 'Ferroli'),
  'Fondital': ('fondital', 'Fondital'), 'Hexel': ('hexel', 'Hexel'), 'Immergas': ('immergas', 'Immergas'), 'Kiturami': ('kiturami', 'Kiturami'),
  'Liebe': ('liebe', 'Liebe'), 'Maktek': ('maktek', 'Maktek'), 'Newatherm': ('newatherm', 'Newatherm'), 'Protherm': ('protherm', 'Protherm'),
  'Radiant': ('radiant', 'Radiant'), 'Remeha': ('remeha', 'Remeha'), 'Sanica': ('sanica', 'Sanica'), 'Silver': ('silver', 'Silver'),
  'Süsler': ('susler', 'Süsler'), 'Termodinamik': ('termodinamik', 'Termodinamik'), 'Termostar': ('termostar', 'Termostar'),
  'Termoteknik': ('termoteknik', 'Termoteknik'), 'Thermex': ('thermex', 'Thermex'), 'Unical': ('unical', 'Unical'),
  'Vaillant': ('vaillant', 'Vaillant'), 'Vessen': ('vessen', 'Vessen'), 'Viessmann': ('viessmann', 'Viessmann'),
}
DISLA = {'Beko', 'Vestel', 'Daikin', 'WarmHaus'}
# Başka marka başlığı altında listelenen modeller, adındaki markaya taşınır
ON_EK = [('DemirDöküm ', 'demirdokum'), ('Baymak Brötje ', 'baymak'), ('Beko ', None), ('Daikin ', None)]
SOFBEN_MARKA = {'Berussa 12 BHS': ('berussa', 'Berussa'), 'Berussa H16': ('berussa', 'Berussa'), 'Daxom': ('daxom', 'Daxom'), 'Dias': ('dias', 'Dias'),
  'Eca 22 HS 11': ('eca', 'E.C.A.'), 'Eca Hgw 11': ('eca', 'E.C.A.'), 'Gold Therm': ('gold-therm', 'Gold Therm'), 'Demirdöküm': ('demirdokum', 'DemirDöküm')}
GENEL = {'KITURAMI', 'AS ROYAL', 'Etna ETNA', 'EMKO kombi'}

PARCA = [  # (desen, KB parça slug'ı, gösterilecek ad)
  (r'iyon', 'iyonizasyon-elektrodu', 'İyonizasyon elektrodu'),
  (r'ateşleme elektrod|elektrot', 'atesleme-elektrodu', 'Ateşleme elektrodu'),
  (r'gaz valf|gaz grub|modülatör|gaz ventil', 'gaz-valfi', 'Gaz valfi'),
  (r'brülör', 'bruler', 'Brülör'),
  (r'\bfan|vantilatör', 'fan-motoru', 'Fan'),
  (r'pr[oe]s[ae]stat|hava basınç anahtar|diferansiyel basınç', 'hava-prosestati', 'Hava presostatı'),
  (r'baca|atık gaz', 'baca-sistemi', 'Baca sistemi'),
  (r'pompa|sirkülasyon|dolaşım', 'sirkulasyon-pompasi', 'Sirkülasyon pompası'),
  (r'üç yollu|3 yollu', 'uc-yollu-vana', 'Üç yollu vana'),
  (r'plakalı|sıcak su eşanjör|kullanım suyu eşanjör', 'plakali-esanjor', 'Plakalı eşanjör'),
  (r'ana eşanjör|eşanjör', 'ana-esanjor', 'Ana eşanjör'),
  (r'genleşme', 'genlesme-tanki', 'Genleşme tankı'),
  (r'limit termostat|emniyet termostat|aşırı ısı|aşırı sıcaklık|stb\b', 'limit-termostat', 'Limit termostat'),
  (r'\bntc|sensör|sonda', 'ntc-sensoru', 'Sıcaklık sensörü (NTC)'),
  (r'basınç sensör|basınç şalter|su basınç anahtar|basınç transdüser', 'su-basinc-sensoru', 'Su basınç sensörü'),
  (r'akış|debi|türbin|flow', 'akis-turbini', 'Akış sensörü'),
  (r'anakart|ana kart|elektronik kart|kart|pcb|p\.c\.b|eeprom|yazılım', 'elektronik-ana-kart', 'Elektronik kart'),
  (r'sigorta', 'sigorta', 'Sigorta'),
  (r'filtre', 'tesisat-filtresi', 'Tesisat filtresi'),
  (r'sifon|kondens|yoğuşma suyu|yoğuşma gider', 'kondens-sifonu', 'Kondens sifonu'),
  (r'tesisat|petek|vana|hava yap|hava var', None, 'Tesisat ve vanalar'),
  (r'gaz basınc|gaz yok|gaz gel|gaz giriş|şebeke gaz', 'gaz-dagitim-sistemi', 'Gaz beslemesi'),
  (r'voltaj|gerilim|elektrik|topraklama|faz', None, 'Elektrik beslemesi'),
]
TUR = [
  (r'alev|ateşleme|iyon|gaz yok|yanma', 'atesleme', 'Ateşleme ve alev'),
  (r'basınç|su yok|su eksik|sirkülasyon|dolaşım|susuz', 'basinc', 'Su ve basınç'),
  (r'aşırı ısı|aşırı sıcak|limit|emniyet termostat|yüksek sıcaklık|maksimum sıcaklık|sıcaklık (çok )?yüksek|stb', 'isinma', 'Aşırı ısınma'),
  (r'baca|atık gaz|fan|vantilatör|pr[oe]s[ae]stat|hava basınç|hava akış', 'baca', 'Fan ve baca'),
  (r'sensör|ntc|sonda', 'sensor', 'Sensör'),
  (r'kart|eeprom|iletişim|yazılım|voltaj|gerilim|elektrik|röle|pcb|p\.c\.b|dahili', 'elektronik', 'Elektronik'),
  (r'normal çalışma|bekleme|stand-?by|bilgi|uyarı değil|arıza değil', 'bilgi', 'Bilgi / durum'),
]
low = lambda s: s.replace('I', 'ı').replace('İ', 'i').lower()
def cumle(s):
    s = re.sub(r'\s+', ' ', s).strip().rstrip('.').strip()
    s = s.replace('prosestat', 'presostat').replace('Prosestat', 'Presostat')
    return s[:1].upper() + s[1:] if s else s

modeller = []; gorulen = set()
for m in ham:
    sofben = m.get('bolum') == 'sofben'
    if not sofben and m.get('bolum') != 'kombi': continue
    if m['marka'] in DISLA: continue
    slug, ad = SOFBEN_MARKA.get(m['marka']) or MARKA[m['marka']] if sofben else MARKA[m['marka']]
    model = m['model'].strip()
    for on, hedef in ON_EK:
        if model.startswith(on) and slug != hedef:
            if hedef is None: slug = None
            else: slug, ad = hedef, dict(MARKA.values()).get(hedef) or [v[1] for v in MARKA.values() if v[0] == hedef][0]
    if slug is None: continue
    kodlar = [c for c in m['kodlar'] if c['kod'].strip()]
    if not kodlar: continue
    # görünen model adı: marka ön eki atılır
    gorunen = model
    for on in (ad, m['marka'], 'DemirDöküm', 'Baymak', 'ECA', 'EMKO', 'Etna'):
        if gorunen.lower().startswith(on.lower() + ' '): gorunen = gorunen[len(on) + 1:]; break
    if model in GENEL: gorunen = ad
    if sofben:
        gorunen = re.sub(r'\s*Şofben$', '', model)
        for on in (ad, 'Eca', 'Berussa', 'Demirdöküm', 'DemirDöküm', m['marka']):
            if gorunen.lower().startswith(on.lower()): gorunen = gorunen[len(on):].strip(); break
        gorunen = gorunen or ad
    anahtar = ('sofben' if sofben else '', slug, low(re.sub(r'[^\wçğıöşüÇĞİÖŞÜ]', '', gorunen)))
    gorseller = [g['dosya'].replace('.jpg', '').replace('-', '_') + '.webp' for g in m.get('gorseller', [])]
    if anahtar in gorulen:
        onceki = next(x for x in modeller if ('sofben' if x.get('sofben') else '', x['markaSlug'], low(re.sub(r'[^\wçğıöşüÇĞİÖŞÜ]', '', x['model']))) == anahtar)
        onceki['gorseller'] += [g for g in gorseller if g not in onceki['gorseller']]
        continue
    gorulen.add(anahtar)
    satirlar = []; tekrar = set()
    for c in kodlar:
        kod = re.sub(r'\s+', ' ', c['kod']).strip()
        anlam = cumle(c['anlam'])
        if (kod, anlam) in tekrar: continue
        tekrar.add((kod, anlam))
        metin = low(c['anlam'] + ' ' + c['metin'])
        parca, ps = [], set()
        for desen, pslug, pad in PARCA:
            if re.search(desen, metin) and pad not in ps:
                ps.add(pad); parca.append([pslug, pad])
        tur = next((t for d, t, _ in TUR if re.search(d, low(c['anlam']))), None) or next((t for d, t, _ in TUR if re.search(d, metin)), 'diger')
        aciklama = re.sub(r'\s+', ' ', c.get('metin', '')).strip().replace('prosestat', 'presostat').replace('Prosestat', 'Presostat')
        # Başka bir servise yönlendiren cümleler, site kuralı gereği kendi yönlendirmemizle değiştirilir.
        aciklama = re.sub(r'(?<=[.!?])(?=[A-ZÇĞİÖŞÜ])', ' ', aciklama)
        aciklama = ' '.join('Hata devam ederse servis kaydı açın; ekibimiz gelsin, kombinize baksın.' if re.search(r'yetkili servis|\w+ Servisi|beko|daikin|warmhaus|vestel', c_, re.I) else c_
                            for c_ in re.split(r'(?<=[.!?])\s+', aciklama))
        if aciklama and aciklama[-1] not in '.!?:': aciklama += '.'
        if aciklama: aciklama = aciklama[:1].upper() + aciklama[1:]
        satirlar.append({'kod': kod, 'anlam': anlam, 'aciklama': aciklama, 'parca': parca[:5], 'tur': tur})
    modeller.append({'markaSlug': slug, 'marka': ad, 'model': gorunen, 'sayfa': m['sayfa'], 'gorseller': gorseller, 'satirlar': satirlar, **({'sofben': True} if sofben else {})})

turler = {t: a for _, t, a in TUR}; turler['diger'] = 'Diğer'
if len(sys.argv) > 3:  # fotoğraflar → webp (en geniş 960 px)
    import os
    from PIL import Image
    hedef = 'src/assets/kodfoto'; os.makedirs(hedef, exist_ok=True)
    for m in modeller:
        for g in m['gorseller']:
            kaynak = os.path.join(sys.argv[3], g.replace('_', '-').replace('.webp', '.jpg'))
            im = Image.open(kaynak).convert('RGB'); im.thumbnail((960, 960))
            im.save(os.path.join(hedef, g), 'WEBP', quality=74, method=6)
        m['gorselOlcu'] = [list(Image.open(os.path.join(hedef, g)).size) for g in m['gorseller']]
json.dump({'kaynak': 'Kombi ve Şofben Hata Kodları Rehberi (işletme arşivi)', 'turler': turler, 'modeller': modeller},
          open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print(len(modeller), 'model;', sum(len(m['satirlar']) for m in modeller), 'kod;', len({m['markaSlug'] for m in modeller}), 'marka')
print(Counter(s['tur'] for m in modeller for s in m['satirlar']).most_common())
