import QRCode from "qrcode";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { YAZI_TIPI } from "../fonts";
import { Ikon, LOGO_ALEV, LOGO_YAY, type IkonAdi } from "../Ikon";
import { RENK } from "../marka";
import { AnkastreFirin, BulasikMakinesi, CamasirMakinesi, CihazTanimlari, Kombi, Supurge } from "./Cihazlar";

// Kartvizit / sticker / buzdolabı magneti: 85×55 mm, tek yüz.
// İçerik, işletmenin mevcut magnetindeki yazı ve görsellerin aynısıdır; logo, yazı tipi ve renkler sitenin.
// Bu metinler (beyaz eşya dahil) yalnızca basılı malzeme içindir; sitenin metinlerinden bağımsızdır.
//
// Tasarım birimi: 1 mm = 10 px. Tuval, her kenarda 3 mm taşma payı içerir (91×61 mm).
// Baskı: 600 dpi için --scale=2.3622 (2150×1441 px).
export const MM = 10;
export const TASMA = 3 * MM;
export const KART = { w: 85 * MM, h: 55 * MM } as const;
export const TUVAL = { w: KART.w + 2 * TASMA, h: KART.h + 2 * TASMA } as const;
export const GUVENLI = 3 * MM; // kesim çizgisinden içeride bırakılan boşluk

const TELEFON = "0535 721 21 90";
const SITE = "www.kombi724ankara.com";
// Mevcut magnetteki QR okunamadığı için randevu QR'ı WhatsApp hattına bağlanır.
const QR_ADRESI = "https://wa.me/905357212190";
const WA_YESIL = "#25d366";

// ---------------------------------------------------------------- parçalar

const LogoIsareti: React.FC<{ boyut: number }> = ({ boyut }) => (
  <svg width={boyut} height={boyut} viewBox="0 0 64 64" style={{ display: "block" }}>
    <rect width={64} height={64} rx={15} fill={RENK.navy} />
    <path d={LOGO_YAY} fill="none" stroke={RENK.ember} strokeWidth={4.6} strokeLinecap="round" />
    <path d={LOGO_ALEV} fill="#ffffff" fillRule="evenodd" />
  </svg>
);

const AlevSimgesi: React.FC<{ boyut: number; renk: string }> = ({ boyut, renk }) => (
  <svg width={boyut} height={boyut} viewBox="16 12 32 38" style={{ display: "block", flex: "none" }}>
    <path d={LOGO_ALEV} fill={renk} fillRule="evenodd" />
  </svg>
);

const IkonDaire: React.FC<{ ad: IkonAdi | "alev"; cap: number; zemin: string; renk?: string; kalinlik?: number }> = ({
  ad,
  cap,
  zemin,
  renk = RENK.paper,
  kalinlik = 2.1,
}) => (
  <div
    style={{
      width: cap,
      height: cap,
      borderRadius: cap / 2,
      backgroundColor: zemin,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flex: "none",
    }}
  >
    {ad === "alev" ? (
      <AlevSimgesi boyut={cap * 0.62} renk={renk} />
    ) : (
      <Ikon ad={ad} boyut={cap * 0.62} renk={renk} kalinlik={kalinlik} />
    )}
  </div>
);

const QrKod: React.FC<{ boyut: number; renk: string }> = ({ boyut, renk }) => {
  const qr = QRCode.create(QR_ADRESI, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  let d = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (qr.modules.get(y, x)) d += `M${x} ${y}h1v1h-1Z`;
    }
  }
  return (
    <svg width={boyut} height={boyut} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" style={{ display: "block" }}>
      <path d={d} fill={renk} />
    </svg>
  );
};

// ---------------------------------------------------------------- içerik

// isik: cihazın arkasındaki renkli ışık (lacivert kutu üzerinde)
const CIHAZLAR: { ad: string[]; ikon: IkonAdi | "alev"; isik: string; Cizim: React.FC<{ boyut: number }> }[] = [
  { ad: ["KOMBİ"], ikon: "alev", isik: "255, 122, 62", Cizim: Kombi },
  { ad: ["ÇAMAŞIR", "MAKİNESİ"], ikon: "shirt", isik: "86, 170, 255", Cizim: CamasirMakinesi },
  { ad: ["BULAŞIK", "MAKİNESİ"], ikon: "dishes", isik: "64, 214, 214", Cizim: BulasikMakinesi },
  { ad: ["ANKASTRE", "FIRIN"], ikon: "oven", isik: "255, 176, 48", Cizim: AnkastreFirin },
  { ad: ["SÜPÜRGE"], ikon: "vacuum", isik: "120, 150, 255", Cizim: Supurge },
];

const HIZMETLER: { ad: string; ikon: IkonAdi }[] = [
  { ad: "Kombi Tamiratı ve Bakımı", ikon: "tools" },
  { ad: "Petek Temizliği", ikon: "radiator" },
  { ad: "Beyaz Eşya Tamiratı", ikon: "tools" },
  { ad: "Çamaşır Makinesi Servisi", ikon: "washer" },
  { ad: "Bulaşık Makinesi Servisi", ikon: "dishes" },
  { ad: "Fırın, Elektrikli Süpürge, Elektrikli Ev Aletleri ve Daha Fazlası", ikon: "vacuum" },
];

const OGUTLER: { metin: string; vurgu: string; ikon: IkonAdi; renk: string }[] = [
  { metin: "HER SENE YILLIK KOMBİ BAKIMI YAPTIRIN,", vurgu: "GÜVENDE KALIN!", ikon: "calendar", renk: RENK.ember },
  { metin: "PETEK TEMİZLİĞİ YAPTIRIN,", vurgu: "YAKIT TASARRUFU SAĞLAYIN!", ikon: "radiator", renk: RENK.navy },
  {
    metin: "KOMBİ VE ÇAMAŞIR MAKİNESİ REVİZYONU",
    vurgu: "MAKİNENİZİN ÖMRÜNÜ UZATIN!",
    ikon: "gear",
    renk: RENK.ember,
  },
  { metin: "HER MARKA KOMBİ VE BEYAZ EŞYA", vurgu: "TAMİRAT • BAKIM REVİZYON YAPILIR.", ikon: "check", renk: RENK.navy },
];

// Marka logoları: 12 kombi markası sitenin kendi dosyaları; LG, Samsung, Siemens ve Vestel
// simple-icons (CC0), Arçelik ve Beko Wikimedia Commons (kamu malı). Regal için açık lisanslı
// bir logo dosyası bulunamadığı için ad yazıyla gösterilir.
type Marka = { ad: string; dosya?: string; yukseklik: number; yazi?: { renk: string } };
const MARKALAR_1: Marka[] = [
  { ad: "Vaillant", dosya: "vaillant.svg", yukseklik: 15 },
  { ad: "DemirDöküm", dosya: "demirdokum.png", yukseklik: 13 },
  { ad: "Baymak", dosya: "baymak.svg", yukseklik: 17 },
  { ad: "E.C.A.", dosya: "eca.svg", yukseklik: 14 },
  { ad: "Bosch", dosya: "bosch.svg", yukseklik: 16 },
  { ad: "Buderus", dosya: "buderus.svg", yukseklik: 12 },
  { ad: "Viessmann", dosya: "viessmann.png", yukseklik: 13 },
  { ad: "Ariston", dosya: "ariston.svg", yukseklik: 14 },
];
const MARKALAR_2: Marka[] = [
  { ad: "Ferroli", dosya: "ferroli.svg", yukseklik: 13 },
  { ad: "Protherm", dosya: "protherm.png", yukseklik: 14 },
  { ad: "Alarko", dosya: "alarko.svg", yukseklik: 12 },
  { ad: "Arçelik", dosya: "arcelik.png", yukseklik: 13 },
  { ad: "Beko", dosya: "beko.svg", yukseklik: 12 },
  { ad: "Siemens", dosya: "siemens.svg", yukseklik: 9.5 },
  { ad: "Vestel", dosya: "vestel.svg", yukseklik: 11 },
  { ad: "REGAL", yukseklik: 13, yazi: { renk: "#1c3f95" } },
  { ad: "LG", dosya: "lg.svg", yukseklik: 15 },
  { ad: "Samsung", dosya: "samsung.svg", yukseklik: 9 },
];

const MarkaSatiri: React.FC<{ markalar: Marka[]; ust?: boolean }> = ({ markalar, ust }) => (
  <div style={{ flex: 1, display: "flex", alignItems: "stretch", borderTop: ust ? undefined : `1px solid ${RENK.line}` }}>
    {markalar.map((m, i) => (
      <div
        key={m.ad}
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 6px",
          borderLeft: i === 0 ? undefined : `1px solid ${RENK.line}`,
        }}
      >
        {m.dosya ? (
          <Img
            src={staticFile(`markalar/${m.dosya}`)}
            style={{ height: m.yukseklik, maxWidth: "100%", objectFit: "contain", display: "block" }}
          />
        ) : (
          <div
            style={{
              fontSize: m.yukseklik,
              fontWeight: 800,
              fontStretch: "112%",
              letterSpacing: 0.6,
              color: m.yazi?.renk,
              lineHeight: 1,
            }}
          >
            {m.ad}
          </div>
        )}
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- kart

export const Kartvizit: React.FC<{ kesimCizgisi?: boolean }> = ({ kesimCizgisi = false }) => {
  const bantUst = 404; // lacivert alt bandın kart içindeki başlangıcı (mm × 10)
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.paper, fontFamily: YAZI_TIPI, color: RENK.navy }}>
      <CihazTanimlari />
      {/* Lacivert alt bant: taşma payına kadar uzanır */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: TASMA + bantUst,
          bottom: 0,
          background: `linear-gradient(180deg, ${RENK.navy2} 0%, ${RENK.navy} 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: TASMA + bantUst,
          height: 3,
          backgroundColor: RENK.ember,
        }}
      />

      <div style={{ position: "absolute", left: TASMA, top: TASMA, width: KART.w, height: KART.h }}>
        {/* ÜST: logo ve slogan */}
        <div style={{ position: "absolute", left: 30, top: 28, width: 124, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <LogoIsareti boyut={68} />
          <div
            style={{
              marginTop: 6,
              fontSize: 10.4,
              lineHeight: 1.12,
              fontWeight: 800,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            GÜVENİLİR SERVİS,
            <br />
            <span style={{ color: RENK.ember }}>KALİTELİ HİZMET</span>
          </div>
        </div>
        <div style={{ position: "absolute", left: 163, top: 34, width: 2.6, height: 90, borderRadius: 2, backgroundColor: RENK.navy }} />

        {/* ÜST: başlık */}
        <div style={{ position: "absolute", left: 177, top: 28, display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}>
          <div style={{ fontSize: 37, lineHeight: 1, fontWeight: 800, fontStretch: "108%", letterSpacing: -0.6, whiteSpace: "nowrap" }}>
            KOMBİ BEYAZ EŞYA
          </div>
          <div
            style={{
              marginTop: 5,
              backgroundColor: RENK.ember,
              color: RENK.paper,
              borderRadius: 10,
              textAlign: "center",
              fontSize: 27,
              lineHeight: 1,
              padding: "4px 0 5px",
              fontWeight: 800,
              fontStretch: "125%",
              letterSpacing: 1.2,
              whiteSpace: "nowrap",
            }}
          >
            TEKNİK SERVİSİ
          </div>
          <div style={{ marginTop: 6, display: "flex", justifyContent: "space-between", gap: 5 }}>
            {(
              [
                ["UZMAN KADRO", "users"],
                ["HIZLI ÇÖZÜM", "bolt"],
                ["KALİTELİ HİZMET", "checkCircle"],
              ] as [string, IkonAdi][]
            ).map(([ad, ikon]) => (
              <div
                key={ad}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  backgroundColor: RENK.navy,
                  borderRadius: 999,
                  padding: "2.5px 8px 2.5px 2.5px",
                  color: RENK.paper,
                  fontSize: 10.2,
                  fontWeight: 750,
                  letterSpacing: 0.2,
                  whiteSpace: "nowrap",
                }}
              >
                <IkonDaire ad={ikon} cap={16} zemin={RENK.ember} kalinlik={2.3} />
                {ad}
              </div>
            ))}
          </div>
        </div>

        {/* ÜST SAĞ: rozet */}
        <div
          style={{
            position: "absolute",
            right: 30,
            top: 28,
            width: 206,
            height: 70,
            backgroundColor: RENK.porcelain,
            border: `1.4px solid ${RENK.line}`,
            borderBottom: `4px solid ${RENK.ember}`,
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: "0 10px 0 9px",
          }}
        >
          <IkonDaire ad="check" cap={42} zemin={RENK.ember} kalinlik={3} />
          <div style={{ fontSize: 13.4, lineHeight: 1.1, fontWeight: 800, letterSpacing: 0.2, whiteSpace: "nowrap" }}>
            UZMAN EKİP
            <br />
            HIZLI ÇÖZÜM
            <br />
            <span style={{ color: RENK.ember }}>GARANTİLİ SERVİS</span>
          </div>
        </div>

        {/* ORTA: cihazlar */}
        <div style={{ position: "absolute", left: 30, top: 136, width: 558, display: "flex", gap: 6 }}>
          {CIHAZLAR.map(({ ad, ikon, isik, Cizim }) => (
            <div
              key={ad.join(" ")}
              style={{
                flex: 1,
                height: 132,
                background: [
                  `radial-gradient(60px 54px at 50% 40%, rgba(${isik}, 0.62), rgba(${isik}, 0) 100%)`,
                  `radial-gradient(48px 10px at 50% 78%, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0) 100%)`,
                  `linear-gradient(180deg, ${RENK.navy2} 0%, ${RENK.navy} 100%)`,
                ].join(", "),
                boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.08)",
                borderRadius: 12,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "3px 3px 4px",
              }}
            >
              <Cizim boyut={98} />
              <div
                style={{
                  alignSelf: "stretch",
                  height: 26,
                  backgroundColor: RENK.ember,
                  boxShadow: "0 2px 6px rgba(0, 0, 0, 0.3)",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                  color: RENK.paper,
                }}
              >
                {ikon === "alev" ? <AlevSimgesi boyut={13} renk={RENK.paper} /> : <Ikon ad={ikon} boyut={14} renk={RENK.paper} kalinlik={2.2} />}
                <div style={{ fontSize: ad.length > 1 ? 9.6 : 12, lineHeight: 1.04, fontWeight: 800, letterSpacing: 0.2, textAlign: "center" }}>
                  {ad.map((s, i) => (
                    <div key={i}>{s}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SAĞ: hizmet listesi */}
        <div style={{ position: "absolute", right: 30, top: 102, width: 226, display: "flex", flexDirection: "column", gap: 3 }}>
          {HIZMETLER.map((h, i) => {
            const son = i === HIZMETLER.length - 1;
            return (
              <div
                key={h.ad}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  minHeight: 22,
                  padding: son ? "4px 8px 4px 3px" : "0 8px 0 3px",
                  borderRadius: 8,
                  backgroundColor: i === 0 ? RENK.ember : RENK.navy,
                  color: RENK.paper,
                }}
              >
                <IkonDaire ad={h.ikon} cap={18} zemin={i === 0 ? RENK.navy : RENK.ember} kalinlik={2.3} />
                <div style={{ fontSize: son ? 11.2 : 12.4, lineHeight: 1.12, fontWeight: 650, whiteSpace: son ? "normal" : "nowrap" }}>{h.ad}</div>
              </div>
            );
          })}
        </div>

        {/* ÖĞÜTLER */}
        <div style={{ position: "absolute", left: 30, top: 274, width: KART.w - 60, height: 52, display: "flex", gap: 6 }}>
          {OGUTLER.map((o) => (
            <div
              key={o.metin}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "0 6px 0 5px",
                backgroundColor: RENK.porcelain,
                border: `1px solid ${RENK.line}`,
                borderRadius: 10,
              }}
            >
              <IkonDaire ad={o.ikon} cap={33} zemin={o.renk} kalinlik={2.2} />
              <div style={{ fontSize: 9.7, lineHeight: 1.08, fontWeight: 800, letterSpacing: 0.1 }}>
                {o.metin} <span style={{ color: RENK.ember }}>{o.vurgu}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ŞERİT */}
        <div
          style={{
            position: "absolute",
            left: 30,
            top: 330,
            width: KART.w - 60,
            height: 22,
            borderRadius: 999,
            backgroundColor: RENK.ember,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            color: RENK.paper,
          }}
        >
          <Ikon ad="tools" boyut={14} renk={RENK.paper} kalinlik={2.2} />
          <div style={{ fontSize: 13, fontWeight: 800, fontStretch: "114%", letterSpacing: 0.5, whiteSpace: "nowrap" }}>
            TÜM MARKA VE MODEL KOMBİ BEYAZ EŞYA’YA HİZMET VERİLİR.
          </div>
          <Ikon ad="tools" boyut={14} renk={RENK.paper} kalinlik={2.2} />
        </div>

        {/* MARKALAR */}
        <div
          style={{
            position: "absolute",
            left: 30,
            top: 356,
            width: KART.w - 60,
            height: 43,
            backgroundColor: RENK.paper,
            border: `1px solid ${RENK.line}`,
            borderRadius: 10,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <MarkaSatiri markalar={MARKALAR_1} ust />
          <MarkaSatiri markalar={MARKALAR_2} />
        </div>

        {/* ALT BANT: QR, telefon, site, adres */}
        <div style={{ position: "absolute", left: 30, top: bantUst + 10, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ backgroundColor: RENK.paper, borderRadius: 8, padding: 5 }}>
            <QrKod boyut={92} renk={RENK.navy} />
          </div>
          <div style={{ width: 112, display: "flex", flexDirection: "column", alignItems: "center", color: RENK.paper }}>
            <Ikon ad="calendar" boyut={22} renk={RENK.emberOnNavy} kalinlik={2} />
            <div style={{ marginTop: 3, fontSize: 13.6, lineHeight: 1.08, fontWeight: 800, textAlign: "center", letterSpacing: 0.3 }}>
              QR KOD
              <br />
              ÜZERİNDEN
            </div>
            <div
              style={{
                marginTop: 4,
                backgroundColor: RENK.ember,
                borderRadius: 7,
                padding: "3px 8px 4px",
                fontSize: 12.6,
                lineHeight: 1.08,
                fontWeight: 800,
                textAlign: "center",
                letterSpacing: 0.3,
              }}
            >
              RANDEVU
              <br />
              OLUŞTUR
            </div>
            <svg width={44} height={14} viewBox="0 0 44 14" style={{ marginTop: 2, alignSelf: "flex-start" }}>
              <path d="M40 2C34 10 20 12 6 9" fill="none" stroke={RENK.paper} strokeWidth={2} strokeLinecap="round" />
              <path d="m10 4.6-5 4.6 5.8 3" fill="none" stroke={RENK.paper} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div style={{ position: "absolute", left: 286, right: 30, top: bantUst + 10, display: "flex", flexDirection: "column", gap: 6 }}>
          <div
            style={{
              height: 52,
              borderRadius: 14,
              backgroundColor: RENK.ember,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              boxShadow: "0 6px 14px rgba(0, 0, 0, 0.22)",
            }}
          >
            <IkonDaire ad="whatsapp" cap={38} zemin={WA_YESIL} />
            <div style={{ fontSize: 44, lineHeight: 1, fontWeight: 800, fontStretch: "110%", letterSpacing: 0.4, color: RENK.paper, whiteSpace: "nowrap" }}>
              {TELEFON}
            </div>
          </div>
          <div
            style={{
              height: 28,
              borderRadius: 999,
              border: "1.4px solid rgba(255, 255, 255, 0.28)",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              color: RENK.paper,
            }}
          >
            <div style={{ fontSize: 21, fontWeight: 700, fontStretch: "106%", letterSpacing: 0.2, whiteSpace: "nowrap" }}>{SITE}</div>
            <Ikon ad="cursor" boyut={17} renk={RENK.emberOnNavy} kalinlik={2.2} />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              color: RENK.mutedOnNavy,
              fontSize: 10.6,
              fontWeight: 700,
              letterSpacing: 0.4,
              whiteSpace: "nowrap",
            }}
          >
            <Ikon ad="pin" boyut={12} renk={RENK.emberOnNavy} kalinlik={2.2} />
            AŞIKPAŞA CADDESİ NO:143/C
            <span style={{ opacity: 0.5 }}>|</span>
            OSMANGAZİ MAHALLESİ
            <span style={{ opacity: 0.5 }}>|</span>
            KEÇİÖREN / ANKARA
          </div>
        </div>
      </div>

      {kesimCizgisi && <KesimCizgileri />}
    </AbsoluteFill>
  );
};

// Kontrol: kesim çizgisi (kırmızı), güvenli alan (mavi) ve taşma payı (gri örtü).
const KesimCizgileri: React.FC = () => (
  <svg width={TUVAL.w} height={TUVAL.h} style={{ position: "absolute", inset: 0 }}>
    <path
      fillRule="evenodd"
      fill="rgba(80, 80, 80, 0.45)"
      d={`M0 0H${TUVAL.w}V${TUVAL.h}H0Z M${TASMA} ${TASMA}V${TASMA + KART.h}H${TASMA + KART.w}V${TASMA}Z`}
    />
    <rect x={TASMA} y={TASMA} width={KART.w} height={KART.h} fill="none" stroke="#e0007a" strokeWidth={1.4} />
    <rect
      x={TASMA + GUVENLI}
      y={TASMA + GUVENLI}
      width={KART.w - 2 * GUVENLI}
      height={KART.h - 2 * GUVENLI}
      fill="none"
      stroke="#00a3e0"
      strokeWidth={1.2}
      strokeDasharray="6 4"
    />
  </svg>
);

// Yalnızca görmek için: kesilmiş kart (3 mm yuvarlak köşe) açık zeminde. Baskıya gönderilmez.
export const ONIZLEME = { w: 1400, h: 1000 } as const;
export const KartvizitOnizleme: React.FC = () => {
  const olcek = 1.45;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg, #eef2f7 0%, #dfe6ee 100%)", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          width: KART.w * olcek,
          height: KART.h * olcek,
          borderRadius: 3 * MM * olcek,
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 30px 60px rgba(11, 37, 69, 0.28), 0 6px 14px rgba(11, 37, 69, 0.16)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -TASMA * olcek,
            top: -TASMA * olcek,
            width: TUVAL.w,
            height: TUVAL.h,
            transform: `scale(${olcek})`,
            transformOrigin: "0 0",
          }}
        >
          <Kartvizit />
        </div>
      </div>
    </AbsoluteFill>
  );
};
