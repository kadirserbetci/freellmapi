// Sayfa şablonları.
import { site } from '../config.mjs';
import { services, serviceBySlug } from '../content/services.mjs';
import { districts } from '../content/districts.mjs';
import { generalFaq, homeFaq } from '../content/faq.mjs';
import { legalPages, about } from '../content/pages.mjs';
import { esc, html, stripTags, trDate } from '../lib/html.mjs';
import { icon, gaugeSvg, illustrations } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { creditByImage } from '../../content/bilgi-merkezi.mjs';
import {
  telHref, waHref, waServiceMsg, callBtn, waBtn, formBtn, ctaTrio, breadcrumbs, section, trustStrip, featureCard, symptomList,
  chipLinks, processSteps, districtGrid, faqList, selfCheck, reviewsPanel, finalCta, sideCard, serviceForm, img, byGroup, orderedDistricts,
} from './components.mjs';

export const HOME = { name: 'Ana Sayfa', path: '/' };

export const pageHero = ({ crumbs, h1, lead, media, ctas, extra = '', tone = 'light' }) => html`<section class="phero phero--${tone}">
  <div class="wrap">
    ${breadcrumbs(crumbs)}
    <div class="phero__grid${media ? '' : ' phero__grid--solo'}">
      <div class="phero__text">
        <h1>${h1}</h1>
        ${lead ? html`<p class="phero__lead">${lead}</p>` : ''}
        ${ctas || ''}
        ${extra}
      </div>
      ${media ? html`<div class="phero__media">${media}</div>` : ''}
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------------------
// ANA SAYFA
export function homePage() {
  const ana = byGroup('ana');
  const body = html`
<section class="hero" aria-labelledby="hero-baslik">
  <div class="wrap hero__grid">
    <div class="hero__text">
      <p class="hero__status"><span class="live-dot" aria-hidden="true"></span>Servis talepleri ${site.hours.label} açık</p>
      <h1 id="hero-baslik" class="hero__title">Ankara Kombi Teknik Servisi</h1>
      <p class="hero__sub">Kombi arıza, bakım ve teknik servis hizmetlerinde profesyonel çözümler.</p>
      <p class="hero__desc">Keçiören merkezli ekibimizle Ankara’nın 9 ilçesinde kombinizin arızasını yerinde tespit ediyor, yapılacak işlemi ve ücretini önceden paylaşıyoruz. Onayınız olmadan parça değiştirmiyoruz.</p>
      <div class="cta-row cta-row--hero">
        ${formBtn({ cls: 'btn btn--ember btn--lg', href: '#servis-kaydi', loc: 'hero' })}
        ${callBtn({ cls: 'btn btn--light btn--lg', label: 'Hemen Ara', loc: 'hero' })}
        ${waBtn({ cls: 'btn btn--wa btn--lg', label: 'WhatsApp’tan Ulaşın', loc: 'hero' })}
      </div>
      <div class="hero__symptoms">
        <p id="belirti-etiket">Kombinizde ne oluyor?</p>
        <ul class="chips chips--dark" aria-labelledby="belirti-etiket">
          <li><a class="chip" href="/hizmetler/kombi-tamirati/">Kombi yanmıyor</a></li>
          <li><a class="chip" href="/hizmetler/kombi-sicak-su-sorunu/">Sıcak su gelmiyor</a></li>
          <li><a class="chip" href="/hizmetler/kombi-isitma-sorunu/">Petekler ısınmıyor</a></li>
          <li><a class="chip" href="/hizmetler/kombi-basinc-sorunu/">Basınç düşüyor</a></li>
          <li><a class="chip" href="/hizmetler/kombi-su-kacagi/">Su damlatıyor</a></li>
          <li><a class="chip" href="/hizmetler/kombi-teknik-kontrol/">Hata kodu veriyor</a></li>
        </ul>
      </div>
    </div>
    <figure class="hero__media">
      ${img('saha-kontrol', 'Kombi 7/24 Ankara teknisyeni, ön kapağı açılmış bir kombinin iç aksamını kontrol ediyor', {
        loading: 'eager',
        sizes: '(min-width: 1100px) 460px, (min-width: 760px) 40vw, 92vw',
        cls: 'hero__img',
      })}
      <figcaption class="hero__readout">
        <span class="hero__gauge">${gaugeSvg({ value: 1.5, size: 'sm', title: 'Basınç göstergesi' })}</span>
        <span><strong>Basınç göstergeniz 1–1,5 bar arasında mı?</strong> Kombi soğukken olması gereken değer budur. <a href="/blog/kombi-su-basinci-kac-olmali/">Basınç rehberi</a></span>
      </figcaption>
    </figure>
  </div>
</section>
${trustStrip()}

${section({
  id: 'hizmetler',
  title: 'Kombi servis hizmetlerimiz',
  intro: 'Arıza tamirinden yıllık bakıma kadar kombinizin ihtiyaç duyduğu teknik servis hizmetleri. Her sayfada belirtiler, yapılan işlemler ve sık sorulan sorular yer alır.',
  body: html`
    <div class="features">${ana.map((s) => featureCard(s))}</div>
    <div class="split-list">
      <div class="split-list__head">
        <h3>Sorununuza göre servis</h3>
        <p>Kombinizde gördüğünüz belirtiyi seçin; olası nedenleri ve yapılması gerekenleri okuyun.</p>
      </div>
      ${symptomList()}
    </div>
    <div class="more-services">
      <p class="more-services__label">Diğer hizmetler</p>
      ${chipLinks(byGroup('diger').map((s) => ({ href: `/hizmetler/${s.slug}/`, text: s.name, icon: s.icon })))}
    </div>`,
})}

${section({
  id: 'neden-biz',
  cls: 'section--alt',
  title: 'Neden Kombi 7/24 Ankara?',
  body: html`<div class="why">
    <div class="why__text">
      <p class="why__lead">Kombi servisinde güven, ne yapıldığını ve neden yapıldığını bilmekle başlar. Çalışma şeklimizi dört ilkeyle özetliyoruz.</p>
      <ul class="principles">
        <li>${icon('gauge', 'ico ico--lg')}<div><h3>Önce teşhis, sonra işlem</h3><p>Kombi çalıştırılarak kontrol edilir; arızanın nedeni bulunmadan parça değişimine gidilmez.</p></div></li>
        <li>${icon('shield', 'ico ico--lg')}<div><h3>Ücret önceden, onay sizden</h3><p>Yapılacak işlem ve ücret işlemden önce paylaşılır. Onayınız olmadan parça değiştirilmez.</p></div></li>
        <li>${icon('check', 'ico ico--lg')}<div><h3>Test ederek teslim</h3><p>İşlem sonrası kombi ısıtma ve sıcak su modlarında çalıştırılır, basınç ve bağlantılar kontrol edilir.</p></div></li>
        <li>${icon('clock', 'ico ico--lg')}<div><h3>Kolay ulaşım, 7/24</h3><p>Telefon, WhatsApp ya da online servis kaydı; talepler gece ve hafta sonu da alınır.</p></div></li>
      </ul>
    </div>
    <div class="why__photos">
      <figure class="why__photo why__photo--a">${img('saha-petek', 'Makineli petek temizliği sırasında radyatöre bağlı temizleme makinesi ve tesisattan alınan kirli su', { sizes: '(min-width: 1000px) 520px, 92vw' })}<figcaption>Makineli petek temizliği: kovadaki su, tesisattan alınan tortudur.</figcaption></figure>
      <figure class="why__photo why__photo--b">${img('saha-ariza', 'Kapağı açılmış kombide yanma odası ve eşanjör', { sizes: '(min-width: 1000px) 260px, 45vw' })}<figcaption>Yanma odası ve eşanjör kontrolü</figcaption></figure>
    </div>
  </div>`,
})}

${section({
  id: 'nasil-calisiyoruz',
  title: 'Nasıl çalışıyoruz?',
  intro: 'Servis talebinden teslime kadar süreç dört adımda ilerler.',
  body: processSteps(),
})}

<section class="section section--form" id="servis-kaydi" aria-labelledby="servis-formu-baslik">
  <span id="kayit" class="anchor-alias" aria-hidden="true"></span>
  <div class="wrap form-layout">
    <div class="form-layout__aside">
      <h2 class="form-layout__title">Telefon açmadan servis talebi oluşturun</h2>
      <p>Formu doldurduğunuzda talebiniz doğrudan ekibimize ulaşır ve seçtiğiniz yoldan size dönüş yapılır.</p>
      <ul class="aside-points">
        <li>${icon('check')}Yaklaşık 1 dakikada doldurulur</li>
        <li>${icon('check')}Hata kodunu yazarsanız ekip hazırlıklı gelir</li>
        <li>${icon('check')}Dilerseniz aynı bilgileri WhatsApp’tan gönderebilirsiniz</li>
      </ul>
      <div class="aside-call">
        <p>Acil bir durum mu var?</p>
        ${callBtn({ cls: 'btn btn--navy btn--block', loc: 'form-yan' })}
      </div>
    </div>
    ${serviceForm({ id: 'servis-formu', page: '/', title: 'Servis kaydı oluşturun' })}
  </div>
</section>

${section({
  id: 'bolgeler',
  title: 'Hizmet verdiğimiz ilçeler',
  intro: 'Merkezimiz Keçiören Osmangazi’de. Aşağıdaki 9 ilçede kombi arıza, bakım ve petek temizliği hizmeti veriyoruz.',
  body: html`${districtGrid()}
    <div class="location">
      <div class="location__text">
        <p class="location__title">${icon('pin')}Adresimiz</p>
        <address>${site.address.street}<br>${site.address.postalCode} ${site.address.district} / ${site.address.city}</address>
      </div>
      <div class="location__actions">
        <a class="btn btn--outline" href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('map')}<span>Google Haritalar’da aç</span></a>
        <a class="btn btn--outline" href="https://www.google.com/maps/dir/?api=1&amp;destination=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener">${icon('route')}<span>Yol tarifi al</span></a>
      </div>
    </div>`,
})}

${selfCheck()}

${section({
  id: 'sss',
  title: 'Sıkça sorulan sorular',
  intro: 'Kombi arızası, bakım ve servis süreciyle ilgili en çok merak edilenler.',
  body: html`${faqList(homeFaq)}<p class="center-link"><a class="link-strong" href="/sss/">Tüm soruları görün${icon('chev-r', 'ico ico--sm')}</a></p>`,
})}

${reviewsPanel()}
${finalCta({ formHref: '#servis-kaydi' })}`;

  return page({
    path: '/',
    title: 'Ankara Kombi Servisi ve Bakımı | Kombi 7/24 Ankara',
    description:
      'Ankara kombi arıza, bakım ve teknik servis hizmetleri. Kombi 7/24 Ankara üzerinden servis talebinizi oluşturun; telefon veya WhatsApp ile 7/24 iletişime geçin.',
    body,
    schema: [faqSchema(homeFaq)],
    bodyClass: 'is-home',
    pageType: 'home',
    preload: '',
  });
}

// ---------------------------------------------------------------------------
// HİZMETLER
export function servicesHub() {
  const crumbs = [HOME, { name: 'Kombi Servisi', path: '/hizmetler/' }];
  const group = (title, intro, list, layout) => section({
    title,
    intro,
    headingLevel: 2,
    headId: 'g-' + list[0].slug,
    body: layout === 'cards' ? html`<div class="features">${list.map((s) => featureCard(s))}</div>` : html`<ul class="service-rows">${list.map(
      (s) => html`<li><a class="service-row" href="/hizmetler/${s.slug}/"><span class="service-row__icon">${icon(s.icon, 'ico ico--lg')}</span><span><strong>${s.name}</strong><span>${s.short}</span></span>${icon('chev-r', 'ico')}</a></li>`
    )}</ul>`,
  });
  const body = html`${pageHero({
    crumbs,
    h1: 'Ankara Kombi Servisi Hizmetleri',
    lead: 'Kombinizle ilgili ihtiyacınızı aşağıdan seçin. Her hizmet sayfasında belirtileri, servis sürecini ve sık sorulan soruları bulabilirsiniz.',
    ctas: ctaTrio({ loc: 'hizmetler-hero' }),
  })}
  ${group('Ana hizmetler', '', byGroup('ana'), 'cards')}
  ${group('Sorununuza göre', 'Kombinizde gördüğünüz belirtiyle ilgili sayfayı açın.', byGroup('belirti'), 'rows')}
  ${group('Diğer hizmetler', '', byGroup('diger'), 'rows')}
  ${finalCta()}`;
  return page({
    path: '/hizmetler/',
    title: 'Ankara Kombi Servisi Hizmetleri | Kombi 7/24 Ankara',
    description:
      'Ankara kombi servisi hizmetleri: arıza tamiri, yıllık bakım, makineli petek temizliği, su kaçağı, sıcak su, ısıtma ve basınç sorunları, revizyon ve parça değişimi.',
    body,
    crumbs,
    schema: [
      {
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/hizmetler/${s.slug}/`), name: s.name })),
      },
    ],
    pageType: 'hub',
  });
}

export function servicePage(s) {
  const path = `/hizmetler/${s.slug}/`;
  const crumbs = [HOME, { name: 'Kombi Servisi', path: '/hizmetler/' }, { name: s.name, path }];
  const formHref = `/servis-kaydi/?hizmet=${encodeURIComponent(s.formValue)}`;
  const waMsg = s.wa || waServiceMsg(s.name);
  const credit = creditByImage[s.image];
  const media = s.image
    ? html`<figure class="phero__fig">${img(s.image, s.imageAlt, { loading: 'eager', sizes: '(min-width: 1000px) 480px, 92vw' })}${credit ? html`<figcaption class="credit">Fotoğraf: ${esc(credit.creator)} · <a href="/gorsel-kaynaklari/#${s.image}">${esc(credit.license)}</a></figcaption>` : ''}</figure>`
    : html`<div class="illus-tile illus-tile--hero">${illustrations[s.illus]()}</div>`;
  const toc = s.sections.map((sec, i) => ({ id: `b${i + 1}`, text: sec.h2 }));
  const related = s.related.map((r) => serviceBySlug[r]);

  const body = html`${pageHero({
    crumbs,
    h1: s.h1,
    lead: s.lead,
    media,
    ctas: ctaTrio({ loc: 'hizmet-hero', waMsg, formHref }),
  })}
<div class="wrap content-grid">
  <article class="prose">
    <nav class="toc" aria-label="Bu sayfada"><p class="toc__title">Bu sayfada</p><ol>${toc.map((t) => html`<li><a href="#${t.id}">${t.text}</a></li>`)}<li><a href="#sss">Sık sorulan sorular</a></li></ol></nav>
    ${s.sections.map((sec, i) => html`<section aria-labelledby="b${i + 1}"><h2 id="b${i + 1}">${sec.h2}</h2>${sec.html}</section>`)}
    ${s.image && s.illus ? html`<div class="illus-inline">${illustrations[s.illus]()}</div>` : ''}
    <section aria-labelledby="sss"><h2 id="sss">Sık sorulan sorular</h2>${faqList(s.faq, { idPrefix: 's' })}</section>
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'hizmet-yan' })}</div>
</div>
${section({
  cls: 'section--alt',
  title: 'İlgili hizmetler',
  headId: 'ilgili',
  body: html`<ul class="service-rows service-rows--3">${related.map(
    (r) => html`<li><a class="service-row" href="/hizmetler/${r.slug}/"><span class="service-row__icon">${icon(r.icon, 'ico ico--lg')}</span><span><strong>${r.name}</strong><span>${r.short}</span></span>${icon('chev-r', 'ico')}</a></li>`
  )}</ul>`,
})}
${section({
  title: `${s.name} hizmet bölgeleri`,
  headId: 'bolgeler-baslik',
  intro: 'Bu hizmeti aşağıdaki ilçelerin tamamında veriyoruz.',
  body: chipLinks(orderedDistricts.map((d) => ({ href: `/bolgeler/${d.path}/`, text: `${d.name}`, icon: 'pin' }))),
})}
${finalCta({ waMsg, formHref, title: `${s.name} için servis talebi oluşturun` })}`;

  return page({
    path,
    title: s.title,
    description: s.description,
    body,
    crumbs,
    waMsg,
    pageType: 'service',
    pageKey: s.slug,
    schema: [
      {
        '@type': 'Service',
        '@id': abs(path) + '#service',
        name: s.name,
        serviceType: s.name,
        description: s.description,
        url: abs(path),
        provider: { '@id': businessId },
        areaServed: orderedDistricts.map((d) => ({ '@type': 'AdministrativeArea', name: `${d.name}, Ankara` })),
        ...(s.image ? { image: abs(`/images/${s.image}.jpg`) } : {}),
      },
      faqSchema(s.faq),
    ],
  });
}

// ---------------------------------------------------------------------------
// BÖLGELER
export function districtsHub() {
  const crumbs = [HOME, { name: 'Hizmet Bölgeleri', path: '/bolgeler/' }];
  const body = html`${pageHero({
    crumbs,
    h1: 'Ankara Kombi Servisi Hizmet Bölgeleri',
    lead: 'Keçiören Osmangazi’deki merkezimizden Ankara’nın 9 ilçesine kombi arıza, bakım ve petek temizliği hizmeti veriyoruz. İlçenizi seçerek bölgeye özel bilgileri görebilirsiniz.',
    ctas: ctaTrio({ loc: 'bolgeler-hero' }),
  })}
  ${section({ title: 'İlçenizi seçin', headId: 'ilce-sec', body: districtGrid({ headingLevel: 3 }) })}
  ${section({
    cls: 'section--alt',
    title: 'Listede olmayan bir bölgedeyseniz',
    headId: 'diger-bolge',
    body: html`<p class="narrow">Şu anda yukarıdaki 9 ilçede düzenli hizmet veriyoruz. Farklı bir ilçedeyseniz telefonla ya da WhatsApp üzerinden sorabilirsiniz; uygunluk durumunu size açıkça bildiririz.</p>`,
  })}
  ${finalCta()}`;
  return page({
    path: '/bolgeler/',
    title: 'Ankara Kombi Servisi Hizmet Bölgeleri | Kombi 7/24 Ankara',
    description:
      'Çankaya, Keçiören, Yenimahalle, Etimesgut, Mamak, Sincan, Altındağ, Pursaklar ve Gölbaşı’nda kombi servisi. Keçiören merkezli Kombi 7/24 Ankara hizmet bölgeleri.',
    body,
    crumbs,
    pageType: 'hub',
  });
}

export function districtPage(d) {
  const path = `/bolgeler/${d.path}/`;
  const crumbs = [HOME, { name: 'Hizmet Bölgeleri', path: '/bolgeler/' }, { name: `${d.name} Kombi Servisi`, path }];
  const waMsg = `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${d.name}’den kombi teknik servis desteği almak istiyorum.`;
  const formHref = `/servis-kaydi/?ilce=${encodeURIComponent(d.name)}`;
  const others = orderedDistricts.filter((x) => x.slug !== d.slug);
  const body = html`${pageHero({
    crumbs,
    h1: `${d.name} Kombi Servisi`,
    lead: d.intro,
    ctas: ctaTrio({ loc: 'ilce-hero', waMsg, formHref }),
    extra: html`<p class="phero__areas">${icon('pin', 'ico ico--sm')}<span>${d.neighborhoods.join(' · ')}</span></p>`,
  })}
<div class="wrap content-grid">
  <article class="prose">
    <h2>${d.locative} kombi servisi</h2>
    ${d.local.map((p) => html`<p>${p}</p>`)}
    <h2>${d.locative} verdiğimiz hizmetler</h2>
    <ul class="service-rows service-rows--compact">${services.map(
      (s) => html`<li><a class="service-row" href="/hizmetler/${s.slug}/"><span class="service-row__icon">${icon(s.icon)}</span><span><strong>${s.name}</strong></span>${icon('chev-r', 'ico')}</a></li>`
    )}</ul>
    <h2>Servis kaydında belirtmeniz gerekenler</h2>
    <ul class="checklist">
      <li>Mahalleniz ve size uygun saat aralığı</li>
      <li>Kombinizin markası ve varsa modeli</li>
      <li>Yaşadığınız sorun ve ekrandaki hata kodu</li>
    </ul>
    <h2 id="sss">${d.name} kombi servisi hakkında sorular</h2>
    ${faqList(d.faq, { idPrefix: 'i' })}
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'ilce-yan' })}</div>
</div>
${section({
  cls: 'section--alt',
  title: 'Diğer hizmet bölgelerimiz',
  headId: 'diger-ilceler',
  body: chipLinks(others.map((o) => ({ href: `/bolgeler/${o.path}/`, text: `${o.name} Kombi Servisi`, icon: 'pin' }))),
})}
${finalCta({ waMsg, formHref, title: `${d.locative} kombi servisi mi arıyorsunuz?` })}`;

  return page({
    path,
    title: d.title,
    description: d.description,
    body,
    crumbs,
    waMsg,
    pageType: 'district',
    pageKey: d.slug,
    schema: [
      {
        '@type': 'Service',
        '@id': abs(path) + '#service',
        name: `${d.name} Kombi Servisi`,
        serviceType: 'Kombi teknik servisi',
        url: abs(path),
        provider: { '@id': businessId },
        areaServed: { '@type': 'AdministrativeArea', name: `${d.name}, Ankara` },
      },
      faqSchema(d.faq),
    ],
  });
}

// ---------------------------------------------------------------------------
// BLOG
export function blogIndex(posts) {
  const crumbs = [HOME, { name: 'Kombi Rehberi', path: '/blog/' }];
  const body = html`${pageHero({
    crumbs,
    h1: 'Kombi Rehberi',
    lead: 'Kombi basıncı, petek ısınma sorunları, hata kodları ve bakım hakkında anlaşılır rehberler. Yazılar genel bilgilendirme amaçlıdır; gaz ve elektrik bağlantılarına yönelik işlemler teknik personel tarafından yapılmalıdır.',
  })}
  ${section({
    title: 'Tüm yazılar',
    headId: 'yazilar',
    body: html`<ul class="posts">${posts.map(
      (p) => html`<li><article class="post-card">
        <p class="post-card__date"><time datetime="${p.updated}">${trDate(p.updated)}</time></p>
        <h3><a href="/blog/${p.slug}/">${p.title}</a></h3>
        <p>${p.description}</p>
        <a class="link-strong" href="/blog/${p.slug}/" aria-hidden="true" tabindex="-1">Yazıyı okuyun${icon('chev-r', 'ico ico--sm')}</a>
      </article></li>`
    )}</ul>`,
  })}
  ${finalCta()}`;
  return page({
    path: '/blog/',
    title: 'Kombi Rehberi ve Blog | Kombi 7/24 Ankara',
    description: 'Kombi su basıncı, petek temizliği, hata kodları, kombi sesleri ve kış öncesi bakım hakkında anlaşılır rehberler. Kombi 7/24 Ankara blog.',
    body,
    crumbs,
    pageType: 'hub',
    schema: [{ '@type': 'Blog', name: 'Kombi Rehberi', url: abs('/blog/'), publisher: { '@id': businessId } }],
  });
}

export function blogPost(p, all) {
  const path = `/blog/${p.slug}/`;
  const crumbs = [HOME, { name: 'Kombi Rehberi', path: '/blog/' }, { name: p.title, path }];
  const related = (p.related || []).map((r) => serviceBySlug[r]).filter(Boolean);
  const others = all.filter((x) => x.slug !== p.slug).slice(0, 3);
  const body = html`${pageHero({
    crumbs,
    h1: p.title,
    lead: p.description,
    extra: html`<p class="phero__meta">Güncelleme: <time datetime="${p.updated}">${trDate(p.updated)}</time> · Kombi 7/24 Ankara</p>`,
  })}
<div class="wrap content-grid">
  <article class="prose">
    ${p.headings.length > 2 ? html`<nav class="toc" aria-label="Bu yazıda"><p class="toc__title">Bu yazıda</p><ol>${p.headings.map((h) => html`<li><a href="#${h.id}">${h.text}</a></li>`)}</ol></nav>` : ''}
    ${p.html}
    <p class="disclaimer">Bu yazı genel bilgilendirme amaçlıdır. Kombinizin kapağını açmayı, gaz veya elektrik bağlantılarına müdahaleyi gerektiren işlemleri yetkin teknik personele bırakın.</p>
  </article>
  <div class="content-grid__side">
    ${sideCard({ loc: 'blog-yan' })}
    ${related.length ? html`<nav class="side-links" aria-label="İlgili hizmetler"><p class="side-links__title">İlgili hizmetler</p><ul>${related.map((r) => html`<li><a href="/hizmetler/${r.slug}/">${icon(r.icon)}<span>${r.name}</span></a></li>`)}</ul></nav>` : ''}
  </div>
</div>
${section({
  cls: 'section--alt',
  title: 'Diğer rehberler',
  headId: 'diger-yazilar',
  body: html`<ul class="posts posts--3">${others.map(
    (o) => html`<li><article class="post-card"><h3><a href="/blog/${o.slug}/">${o.title}</a></h3><p>${o.description}</p></article></li>`
  )}</ul>`,
})}
${finalCta()}`;
  return page({
    path,
    title: p.seoTitle || `${p.title} | Kombi 7/24 Ankara`,
    description: p.description,
    body,
    crumbs,
    ogType: 'article',
    pageType: 'blog',
    pageKey: p.slug,
    schema: [
      {
        '@type': 'BlogPosting',
        '@id': abs(path) + '#article',
        headline: p.title,
        description: p.description,
        datePublished: p.date,
        dateModified: p.updated,
        inLanguage: 'tr-TR',
        mainEntityOfPage: abs(path),
        author: { '@type': 'Organization', '@id': businessId, name: site.name },
        publisher: { '@id': businessId },
        image: abs('/images/og-kapak.jpg'),
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// KURUMSAL
export function aboutPage() {
  const crumbs = [HOME, { name: 'Hakkımızda', path: '/hakkimizda/' }];
  const body = html`${pageHero({
    crumbs,
    h1: about.h1,
    lead: about.lead,
    media: html`<figure class="phero__fig">${img('saha-petek', 'Makineli petek temizliği yapan Kombi 7/24 Ankara teknisyeni', { loading: 'eager', sizes: '(min-width: 1000px) 520px, 92vw' })}</figure>`,
    ctas: ctaTrio({ loc: 'hakkimizda-hero' }),
  })}
<div class="wrap content-grid content-grid--wide">
  <article class="prose">
    <h2>Ne yapıyoruz?</h2>
    <p>Kombi 7/24 Ankara; kombi arıza tespiti ve tamiri, periyodik bakım, makineli petek temizliği, kombi revizyonu ve parça değişimi hizmetleri veren profesyonel bir kombi teknik servisidir. Çalışma alanımız yalnızca kombi ve ısıtma sistemleridir.</p>
    <p>Adresimiz Keçiören Osmangazi Mahallesi’ndedir. Çankaya, Keçiören, Yenimahalle, Etimesgut, Mamak, Sincan, Altındağ, Pursaklar ve Gölbaşı ilçelerinde hizmet veriyoruz.</p>
    <h2>Nasıl çalışırız?</h2>
    <ul class="checklist">
      <li>Arızanın nedenini bulmadan parça değişimine gitmeyiz.</li>
      <li>Yapılacak işlemi ve ücreti işlemden önce paylaşır, onayınızı alırız.</li>
      <li>Gereksiz işlem önermeyiz; revizyon ya da onarımın mantıklı olmadığı durumda bunu açıkça söyleriz.</li>
      <li>İşi bitirdiğimizde kombiyi ısıtma ve sıcak su modlarında test ederek teslim ederiz.</li>
      <li>Servis taleplerini 7 gün 24 saat telefon, WhatsApp ve internet sitemiz üzerinden alırız.</li>
    </ul>
    <h2>Bağımsız servis bildirimi</h2>
    <p>DemirDöküm, Vaillant, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Airfel, Protherm, Ferroli, Alarko ve Daikin başta olmak üzere farklı marka kombilere hizmet veriyoruz. Bu markaların yetkili servisi değiliz; marka adları yalnızca hizmet verdiğimiz cihazları belirtmek için kullanılır. Garanti süresi devam eden cihazlarda garanti şartlarını kontrol etmenizi öneririz.</p>
  </article>
  <div class="content-grid__side">${sideCard({ loc: 'hakkimizda-yan' })}</div>
</div>
${section({ cls: 'section--alt', title: 'Sahadan kareler', headId: 'saha', body: html`<div class="gallery">
  <figure>${img('saha-kontrol', 'Ön kapağı açık kombinin iç aksamında kontrol', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>İç aksam kontrolü</figcaption></figure>
  <figure>${img('saha-bakim', 'Bakım için açılmış kombinin fan ve brülör bölümü', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>Periyodik bakım</figcaption></figure>
  <figure>${img('saha-ariza', 'Yanma odası ve eşanjör', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>Yanma odası ve eşanjör</figcaption></figure>
  <figure>${img('saha-revizyon', 'Fan ve yanma grubu', { sizes: '(min-width: 900px) 280px, 45vw' })}<figcaption>Fan ve yanma grubu</figcaption></figure>
</div>` })}
${finalCta()}`;
  return page({ path: '/hakkimizda/', title: about.title, description: about.description, body, crumbs, pageType: 'about' });
}

export function contactPage() {
  const crumbs = [HOME, { name: 'İletişim', path: '/iletisim/' }];
  const body = html`${pageHero({
    crumbs,
    h1: 'İletişim',
    lead: 'Servis talepleri 7 gün 24 saat alınır. En hızlı yol telefondur; dilerseniz WhatsApp’tan yazabilir ya da online servis kaydı oluşturabilirsiniz.',
  })}
<div class="wrap">
  <ul class="contact-cards">
    <li class="contact-card contact-card--phone">
      ${icon('phone', 'ico ico--xl')}
      <h2>Telefon</h2>
      <p class="contact-card__value"><a href="${telHref}" data-track="phone_click" data-loc="iletisim">${site.phone.display}</a></p>
      <p>Servis talepleri ve acil arızalar için ${site.hours.label}.</p>
      ${callBtn({ cls: 'btn btn--navy btn--block', label: 'Hemen Ara', showNumber: false, loc: 'iletisim' })}
    </li>
    <li class="contact-card contact-card--wa">
      ${icon('whatsapp', 'ico ico--xl')}
      <h2>WhatsApp</h2>
      <p class="contact-card__value">${site.phone.display}</p>
      <p>Hata kodunun ya da kombinin fotoğrafını gönderebilirsiniz.</p>
      ${waBtn({ cls: 'btn btn--wa btn--block', label: 'WhatsApp’tan Yazın', loc: 'iletisim' })}
    </li>
    <li class="contact-card contact-card--form">
      ${icon('form', 'ico ico--xl')}
      <h2>Online servis kaydı</h2>
      <p class="contact-card__value">Yaklaşık 1 dakika</p>
      <p>Telefon açmadan talebinizi iletin, size dönüş yapalım.</p>
      ${formBtn({ cls: 'btn btn--ember btn--block', label: 'Servis Kaydı Oluştur', loc: 'iletisim' })}
    </li>
  </ul>
  <div class="location location--page">
    <div class="location__text">
      <h2 class="location__title">${icon('pin')}Adres</h2>
      <address>${site.address.street}<br>${site.address.postalCode} ${site.address.district} / ${site.address.city}</address>
      <p class="muted">Ekip sahada olabileceği için gelmeden önce aramanızı öneririz.</p>
      ${site.email ? html`<p>${icon('mail')} <a href="mailto:${site.email}">${site.email}</a></p>` : ''}
    </div>
    <div class="location__actions">
      <a class="btn btn--outline" href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('map')}<span>Google Haritalar’da aç</span></a>
      <a class="btn btn--outline" href="https://www.google.com/maps/dir/?api=1&amp;destination=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener">${icon('route')}<span>Yol tarifi al</span></a>
    </div>
  </div>
</div>
${selfCheck()}`;
  return page({
    path: '/iletisim/',
    title: 'İletişim | Kombi 7/24 Ankara — 0535 721 21 90',
    description: 'Kombi 7/24 Ankara iletişim: 0535 721 21 90 telefon ve WhatsApp, online servis kaydı, Keçiören Osmangazi adresimiz ve yol tarifi. Servis talepleri 7/24.',
    body,
    crumbs,
    pageType: 'contact',
    schema: [{ '@type': 'ContactPage', url: abs('/iletisim/'), about: { '@id': businessId } }],
  });
}

export function formPage() {
  const crumbs = [HOME, { name: 'Servis Kaydı', path: '/servis-kaydi/' }];
  const body = html`<section class="phero phero--light phero--compact">
  <div class="wrap">${breadcrumbs(crumbs)}
    <h1>Online Servis Kaydı</h1>
    <p class="phero__lead">Formu doldurun, talebinizi inceleyip seçtiğiniz yoldan size dönüş yapalım. Acil durumlarda <a href="${telHref}" data-track="phone_click" data-loc="servis-kaydi-ust">${site.phone.display}</a> numarasını arayabilirsiniz.</p>
  </div>
</section>
<section class="section section--form section--tight" id="servis-kaydi" aria-label="Servis kayıt formu">
  <div class="wrap form-layout form-layout--form-first">
    ${serviceForm({ id: 'servis-formu', page: '/servis-kaydi/', title: 'Servis talebi bilgileri' })}
    <div class="form-layout__aside form-layout__aside--after">
      <h2 class="form-layout__title">Gönderdikten sonra ne olur?</h2>
      ${processSteps()}
      <div class="aside-call">
        <p>Telefonla iletmek isterseniz</p>
        ${callBtn({ cls: 'btn btn--navy btn--block', loc: 'servis-kaydi-yan' })}
        ${waBtn({ cls: 'btn btn--wa btn--block', loc: 'servis-kaydi-yan' })}
      </div>
    </div>
  </div>
</section>`;
  return page({
    path: '/servis-kaydi/',
    title: 'Online Kombi Servis Kaydı | Kombi 7/24 Ankara',
    description: 'Ankara’da kombi arıza, bakım veya petek temizliği için online servis kaydı oluşturun. Talebiniz ekibimize iletilir, size telefon veya WhatsApp ile dönüş yapılır.',
    body,
    crumbs,
    bodyClass: 'is-form-page',
    pageType: 'form',
  });
}

export function faqPage() {
  const crumbs = [HOME, { name: 'Sıkça Sorulan Sorular', path: '/sss/' }];
  const body = html`${pageHero({
    crumbs,
    h1: 'Kombi Servisi Hakkında Sıkça Sorulan Sorular',
    lead: 'Kombi bakımı, basınç, su kaçağı, ısınma ve sıcak su sorunları ile servis süreci hakkında en çok sorulan sorular.',
  })}
  <div class="wrap narrow-wrap">${faqList(generalFaq)}</div>
  ${selfCheck()}
  ${finalCta()}`;
  return page({
    path: '/sss/',
    title: 'Kombi Servisi Sıkça Sorulan Sorular | Kombi 7/24 Ankara',
    description: 'Kombi su basıncı kaç olmalı, kombi neden su akıtır, petekler neden ısınmaz, bakımda neler yapılır? Kombi servisiyle ilgili sıkça sorulan sorular ve cevapları.',
    body,
    crumbs,
    pageType: 'faq',
    schema: [faqSchema(generalFaq)],
  });
}

export function legalPage(slug) {
  const p = legalPages[slug];
  const path = `/${slug}/`;
  const crumbs = [HOME, { name: p.h1, path }];
  const body = html`<section class="phero phero--light phero--compact"><div class="wrap">${breadcrumbs(crumbs)}<h1>${p.h1}</h1></div></section>
  <div class="wrap"><article class="prose prose--legal">${p.html()}</article></div>`;
  return page({ path, title: p.title, description: p.description, body, crumbs, pageType: 'legal' });
}

export function thanksPage() {
  const crumbs = [HOME, { name: 'Talebiniz alındı', path: '/tesekkurler/' }];
  const body = html`<section class="phero phero--light phero--compact"><div class="wrap">${breadcrumbs(crumbs)}
    <h1>Servis talebiniz alındı</h1>
    <p class="phero__lead">Talebinizi inceleyip en kısa sürede size dönüş yapacağız. Acil bir durumda <a href="${telHref}">${site.phone.display}</a> numarasını arayabilirsiniz.</p>
    <div class="cta-row">${callBtn({ loc: 'tesekkurler' })}${waBtn({ loc: 'tesekkurler' })}<a class="btn btn--outline" href="/">Ana sayfaya dönün</a></div>
  </div></section>`;
  return page({ path: '/tesekkurler/', title: 'Talebiniz Alındı | Kombi 7/24 Ankara', description: 'Servis talebiniz Kombi 7/24 Ankara’ya ulaştı. En kısa sürede seçtiğiniz yoldan size dönüş yapılacaktır.', body, crumbs, noindex: true, pageType: 'thanks' });
}

export function notFoundPage() {
  const body = html`<section class="phero phero--light phero--compact notfound"><div class="wrap">
    <p class="notfound__code" aria-hidden="true">404</p>
    <h1>Aradığınız sayfa bulunamadı</h1>
    <p class="phero__lead">Sayfa taşınmış ya da adres hatalı yazılmış olabilir. Aşağıdaki bağlantılardan devam edebilir ya da kombinizle ilgili doğrudan bize ulaşabilirsiniz.</p>
    <div class="cta-row">${formBtn({ loc: '404' })}${callBtn({ loc: '404' })}${waBtn({ loc: '404' })}</div>
    ${chipLinks([
      { href: '/', text: 'Ana sayfa' },
      { href: '/hizmetler/', text: 'Kombi servisi hizmetleri' },
      { href: '/bolgeler/', text: 'Hizmet bölgeleri' },
      { href: '/blog/', text: 'Kombi rehberi' },
      { href: '/iletisim/', text: 'İletişim' },
    ])}
  </div></section>`;
  return page({ path: '/404.html', title: 'Sayfa Bulunamadı | Kombi 7/24 Ankara', description: 'Aradığınız sayfa bulunamadı. Kombi servisi hizmetlerine, hizmet bölgelerine ve iletişim bilgilerine buradan ulaşabilirsiniz.', body, noindex: true, pageType: '404' });
}
