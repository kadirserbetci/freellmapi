// Yeni hizmet sayfaları: kombi anakart tamiri ve kalorifer tesisatı.
const ul = (items, cls = 'dotlist') => `<ul class="${cls}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const K = '/kombi-teknik-bilgi-merkezi/';

export const newServices = [
  {
    slug: 'kombi-anakart-tamiri',
    group: 'ana',
    name: 'Kombi Anakart Tamiri',
    menuName: 'Anakart Tamiri',
    formValue: 'Kombi Anakart Tamiri',
    icon: 'board',
    image: 'kart-tamiri-lehim',
    imageAlt: 'Elektronik kart üzerinde lehim ile onarım çalışması',
    title: 'Ankara Kombi Anakart Tamiri | Elektronik Kart Arıza Tespiti',
    description: 'Ankara’da kombi anakart tamiri: elektronik kart arıza tespiti, bileşen düzeyinde onarım, bağlantı ve sensör kontrolleri. Ücret işlemden önce bildirilir.',
    h1: 'Ankara Kombi Anakart Tamiri',
    lead: 'Kombinin açılmaması, ekranın donması, rastgele hata kodları veya parçaların komutsuz çalışması elektronik kart kaynaklı olabilir. Önce arızanın gerçekten kartta olup olmadığını ölçerek belirler, onarım mümkünse kartı onarırız.',
    short: 'Elektronik kart arıza tespiti, bileşen düzeyinde onarım ve bağlantı kontrolleri.',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombimin elektronik kartında (anakart) arıza olabilir. Kontrol ve servis talebi oluşturmak istiyorum.',
    sections: [
      { h2: 'Anakart arızası nasıl anlaşılır?', html: ul([
        'Kombinin hiç açılmaması veya ekranın yanmaması',
        'Ekranda anlamsız karakterler, donma, tuşların tepki vermemesi',
        'Tutarsız ve sürekli değişen hata kodları',
        'Pompa, fan veya üç yollu vananın komut olmadan çalışması ya da hiç çalışmaması',
        'Sigortanın sık atması, kart bölgesinde yanık kokusu',
      ]) + `<p>Bu belirtilerin bir kısmı kart dışındaki bir parçadan (kısa devre yapan pompa, nemlenmiş bağlantı, arızalı sensör) da kaynaklanabilir. Bu nedenle ilk adım her zaman ölçüm ve doğru tespittir. Ayrıntılı bilgi için <a href="${K}kombi-parcalari/elektronik-ana-kart/">elektronik ana kart</a> sayfamıza bakabilirsiniz.</p>` },
      { h2: 'Hizmet kapsamı', html: ul([
        '<strong>Elektronik kart arıza tespiti:</strong> Besleme ve çıkış gerilimlerinin, röle ve sürücü devrelerinin ölçülmesi',
        '<strong>Anakart kontrolü:</strong> Nem, oksitlenme, yanık iz, şişmiş kondansatör ve lehim çatlaklarının incelenmesi',
        '<strong>Kart bileşenlerinin incelenmesi:</strong> Röle, kondansatör, sigorta, koruma elemanları',
        '<strong>Elektronik bağlantıların kontrolü:</strong> Soket, kablo demeti, topraklama ve sensör bağlantıları',
        '<strong>Uygun onarım işlemleri:</strong> Onarılabilir arızalarda bileşen değişimi ve lehim onarımı; onarım mümkün değilse uyumlu kart değişimi ve parametre ayarı',
      ]) },
      { h2: 'Onarım mı, değişim mi?', html: '<p>Röle yapışması, kondansatör yaşlanması, sigorta ve koruma elemanı arızaları ile lehim çatlakları gibi sorunlar çoğu zaman bileşen düzeyinde onarılabilir. Mikrodenetleyici, bellek veya yazılım kaynaklı arızalarda ya da kartın ağır hasar gördüğü durumlarda değişim gerekebilir. Hangi yolun uygun olduğunu ve ücretini işlemden önce açıkça bildiririz; kararı siz verirsiniz.</p><p>Kart değişiminde, birçok modelde cihaz tipinin ve bazı parametrelerin servis menüsünden yeniden girilmesi gerekir. Bu ayarlar yapılmadan kombi doğru ve güvenli çalışmayabilir.</p>' },
      { h2: 'Asıl neden giderilmeden kart onarılmaz', html: '<p>Kartı bozan bir neden varsa (su sızdıran purjör, kısa devre yapan pompa motoru, nemli ortam, topraklama sorunu) bu neden giderilmeden onarılan veya değiştirilen kart kısa sürede yeniden arızalanabilir. Bu nedenle kart çalışmasında bağlı parçalar ve çevre koşulları da kontrol edilir.</p>' },
      { h2: 'Kullanıcı olarak dikkat edilecekler', html: '<p>Kart kutusu şebeke gerilimi taşır; kapağı açmayın ve sigortayı kendiniz değiştirmeye çalışmayın. Kombinin üzerine su sıçramamasına, bulunduğu ortamın aşırı nemli olmamasına dikkat edin. Sık elektrik dalgalanması yaşanan binalarda uygun bir aşırı gerilim koruyucu faydalı olabilir.</p>' },
    ],
    faq: [
      { q: 'Kombi anakartı tamir edilebilir mi?', a: 'Arızanın türüne göre değişir. Röle, kondansatör, sigorta ve lehim kaynaklı arızalar çoğu zaman onarılabilir; mikrodenetleyici veya ağır hasar durumunda değişim gerekebilir. Tespit sonrası seçenekleri ve ücreti işlemden önce bildiririz.' },
      { q: 'Anakart tamiri ne kadar sürer?', a: 'Yerinde tespit edilebilen ve parçası hazır olan arızalar aynı ziyarette çözülebilir. Bileşen onarımı veya parça temini gerektiren durumlarda süre önceden bildirilir.' },
      { q: 'Kart değişince kombimin ayarları kaybolur mu?', a: 'Yeni kart fabrika değerleriyle gelir. Cihaz tipi ve gerekli parametreler modeline göre yeniden ayarlanır ve kombi test edilerek teslim edilir.' },
      { q: 'Garantili kombimde kart arızası varsa?', a: 'Garanti süresi devam eden cihazlarda öncelikle üreticinin yetkili servisine başvurmanızı öneririz. Kombi 7/24 Ankara üreticilerin yetkili servisi değildir.' },
    ],
    related: ['kombi-tamirati', 'kombi-tamirati', 'kombi-ariza-tespiti'],
  },
];
