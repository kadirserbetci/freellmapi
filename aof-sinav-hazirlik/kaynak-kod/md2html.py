"""Sade metin biçimindeki ders içeriğini build.js'in beklediği HTML'e çevirir.
Kullanım: python3 md2html.py icerik.txt cikti.html
Sözdizimi için kaynak-kod/SOZDIZIMI.md dosyasına bak."""
import html, re, sys

def satir_ici(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    return s

def metin_blogu(lines):
    """Paragraf, liste ve tablo."""
    out, i = [], 0
    while i < len(lines):
        l = lines[i]
        if not l.strip():
            i += 1; continue
        if l.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append([c.strip() for c in lines[i].strip().strip('|').split('|')]); i += 1
            t = '<table><tr>' + ''.join(f'<th>{satir_ici(c)}</th>' for c in rows[0]) + '</tr>'
            for r in rows[1:]:
                t += '<tr>' + ''.join(f'<td>{satir_ici(c)}</td>' for c in r) + '</tr>'
            out.append(t + '</table>'); continue
        if re.match(r'^- ', l):
            items = []
            while i < len(lines) and lines[i].startswith('- '):
                items.append(lines[i][2:]); i += 1
            out.append('<ul>' + ''.join(f'<li>{satir_ici(x)}</li>' for x in items) + '</ul>'); continue
        if re.match(r'^\d+\. ', l):
            items = []
            while i < len(lines) and re.match(r'^\d+\. ', lines[i]):
                items.append(re.sub(r'^\d+\. ', '', lines[i])); i += 1
            out.append('<ol>' + ''.join(f'<li>{satir_ici(x)}</li>' for x in items) + '</ol>'); continue
        para = []
        while i < len(lines) and lines[i].strip() and not re.match(r'^(- |\||\d+\. )', lines[i]):
            para.append(lines[i]); i += 1
        out.append('<p>' + satir_ici(' '.join(para)) + '</p>')
    return '\n'.join(out)

KUTU = {'mavi': 'Anlatım', 'sari': 'İpucu', 'kirmizi': 'Tuzak', 'yesil': 'Çözüm', 'gri': 'Not'}

def soru_html(s, etiket):
    rozet = (f'<span class="rozet cikmis">ÇIKMIŞ SORU · {html.escape(s["meta"])}</span>' if s['cikmis']
             else f'<span class="rozet benzer">{etiket}</span>')
    govde = metin_blogu(s['metin'])
    kod = ''.join(f'<pre><code>{html.escape(k)}</code></pre>' for k in s['kod'])
    siklar = ''.join(f'<li>{h}) {satir_ici(t)}</li>' for h, t in s['siklar'])
    return f'<div class="soru">{rozet}{govde}{kod}<ol class="siklar">{siklar}</ol></div>'

def cozum_html(s, etiket, kisa=False):
    lis = []
    if s['genel']:
        lis.append(f'<p>{satir_ici(s["genel"])}</p>')
    if not kisa:
        items = []
        for h, t in s['siklar']:
            acik = s['aciklama'].get(h, '')
            if h == s['cevap']:
                items.append(f'<li><span class="dogru">{h}) {satir_ici(t)} ✔</span> {satir_ici(acik)}</li>')
            elif acik:
                items.append(f'<li>{h}) {satir_ici(acik)}</li>')
        lis.append('<ul>' + ''.join(items) + '</ul>')
    resmi = '' if not s['cikmis'] else (' · resmî anahtar' if s['resmi'] else ' · resmî cevap değil')
    return (f'<div class="kutu yesil cozum"><span class="etiket">{etiket} · Cevap {s["cevap"]}{resmi}</span>'
            + ''.join(lis) + '</div>')

def donustur(src):
    lines = src.split('\n')
    out, i = [], 0
    sorular, sayac, birim = [], 0, ''
    alt_say = 0
    def toplu_al(i):
        buf = []
        while i < len(lines) and not lines[i].startswith('@'):
            buf.append(lines[i]); i += 1
        return buf, i
    def ham_al(i):
        buf = []
        while i < len(lines) and lines[i].strip() != '@son':
            buf.append(lines[i]); i += 1
        return '\n'.join(buf).strip('\n'), i + 1
    while i < len(lines):
        l = lines[i]
        if not l.startswith('@'):
            buf, i = toplu_al(i); out.append(metin_blogu(buf)); continue
        komut, _, arg = l[1:].partition(' ')
        i += 1
        if komut == 'kapak':
            ust, baslik, alt = [x.strip() for x in arg.split('|')]
            buf, i = toplu_al(i)
            out.append(f'<section class="kapak"><div class="ust">{satir_ici(ust)}</div><h1>{satir_ici(baslik)}</h1>'
                       f'<div class="alt">{satir_ici(alt)}</div><div class="not">{metin_blogu(buf)}</div></section>'
                       '<section class="yeni-sayfa"><h2 style="border:none;margin-top:0">İçindekiler</h2>'
                       '<nav class="icindekiler"></nav></section>')
        elif komut in ('bolum', 'unite'):
            id_, baslik = [x.strip() for x in arg.split('|', 1)]
            yeni = '' if 'devam' in id_ else ' class="yeni-sayfa"'
            id_ = id_.replace('devam', '').strip()
            out.append(f'<div{yeni}></div><h2 data-toc="1" id="{id_}">{satir_ici(baslik)}</h2>')
            if komut == 'unite':
                sorular, sayac, birim, alt_say = [], 0, id_, 0
        elif komut == 'alt':
            alt_say += 1
            out.append(f'<h3 data-toc="2" id="{birim or "b"}-{alt_say}-{abs(hash(arg))%9999}">{satir_ici(arg)}</h3>')
        elif komut == 'h':
            out.append(f'<p class="h4"><b>{satir_ici(arg)}</b></p>')
        elif komut in KUTU:
            buf, i = toplu_al(i)
            out.append(f'<div class="kutu {komut}"><span class="etiket">{satir_ici(arg or KUTU[komut])}</span>{metin_blogu(buf)}</div>')
        elif komut in ('kod', 'cikti', 'sema'):
            ham, i = ham_al(i)
            if komut == 'kod':
                ham_e = html.escape(ham)
                yorum = {'py': r'#', 'cs': r'//', 'dart': r'//', 'js': r'//', 'vba': r"'"}.get(arg.strip())
                if yorum:
                    ham_e = re.sub(r'(\s|^)(' + yorum + r'.*)$', r'\1<span class="yorum">\2</span>', ham_e, flags=re.M)
                out.append(f'<pre><code>{ham_e}</code></pre>')
            else:
                out.append(f'<div class="{komut}">{html.escape(ham)}</div>')
        elif komut == 'soru':
            parca = arg.split(None, 1)
            cevap = parca[0]
            meta = parca[1] if len(parca) > 1 else ''
            s = {'cevap': cevap, 'cikmis': meta.startswith('cikmis'), 'resmi': 'resmi' in meta,
                 'meta': meta.replace('cikmis', '').replace('resmi', '').strip(' |'),
                 'metin': [], 'siklar': [], 'aciklama': {}, 'genel': '', 'kod': []}
            while i < len(lines) and not lines[i].startswith('@'):
                t = lines[i]
                if t.strip() == '```':
                    k = []; i += 1
                    while lines[i].strip() != '```':
                        k.append(lines[i]); i += 1
                    s['kod'].append('\n'.join(k)); i += 1; continue
                m = re.match(r'^([A-E])\) (.*)', t)
                n = re.match(r'^([A-E](?:, [A-E])*): (.*)', t)
                if m: s['siklar'].append((m.group(1), m.group(2)))
                elif n:
                    for h in n.group(1).split(', '):
                        s['aciklama'][h] = n.group(2)
                elif t.startswith('*: '): s['genel'] = t[3:]
                else:
                    if s['siklar'] and t.strip():
                        raise SystemExit(f'Şıklardan sonra beklenmeyen satır (satır {i+1}): {t}')
                    s['metin'].append(t)
                i += 1
            sayac += 1
            s['no'] = sayac
            sorular.append(s)
            out.append(soru_html(s, f'BENZER SORU {sayac}'))
        elif komut == 'cozumler':
            kisa = arg.strip() == 'kisa'
            out.append('<div class="cozumler">' + ''.join(
                cozum_html(s, f'Çözüm {s["no"]}', kisa) for s in sorular) + '</div>')
        elif komut == 'anahtar':
            out.append('<table class="anahtar"><tr>' + ''.join(f'<th>{s["no"]}</th>' for s in sorular) + '</tr><tr>'
                       + ''.join(f'<td>{s["cevap"]}</td>' for s in sorular) + '</tr></table>')
        elif komut == 'sifirla':
            sorular, sayac = [], 0
        elif komut == 'yenisayfa':
            out.append('<div class="yeni-sayfa"></div>')
        else:
            raise SystemExit(f'Bilinmeyen komut: {komut} (satır {i})')
    return '\n'.join(out)

if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf-8').read()
    open(sys.argv[2], 'w', encoding='utf-8').write(donustur(src))
