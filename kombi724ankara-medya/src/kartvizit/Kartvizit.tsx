import QRCode from "qrcode";
import { createContext, useContext } from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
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
// İşletmenin servis talebi QR'ı (servis-talep-qr PDF'i). Q düzeyinde üretilen desen, PDF'teki QR ile
// modülü modülüne aynıdır (sürüm 4, 33×33, maske 2); render sonrası çözülerek de doğrulanır.
export const QR_ADRESI = "https://servisbaslat.com/serbetciteknik";
const QR_DUZEYI = "Q";
const WA_YESIL = "#25d366";

// Bölgeler (kart koordinatı, mm × 10). Üstten alta: başlık, cihazlar + hizmetler, öğütler, şerit,
// markalar, lacivert alt bant.
const Y = {
  ust: 31,
  cihaz: 133,
  cihazH: 131,
  ogut: 269,
  ogutH: 46,
  serit: 320,
  seritH: 20,
  marka: 344,
  markaH: 38,
  bant: 388,
} as const;

// ---------------------------------------------------------------- animasyon
// Kart, video içinde kullanılırken bölümleri sırayla sahneye getirir. Baskı ve önizleme
// render'larında bağlam etkin değildir; her bölüm son hâliyle çizilir.
export const AnimasyonBaglami = createContext<{ aktif: boolean; baslangic: number }>({ aktif: false, baslangic: 0 });
type GirisTuru = "yukari" | "olcek" | "sol" | "sag" | "genis" | "alttan";
const useGiris = (gecikme: number, tur: GirisTuru = "yukari"): React.CSSProperties => {
  const { aktif, baslangic } = useContext(AnimasyonBaglami);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!aktif) return {};
  const t = frame - baslangic - gecikme;
  const p = spring({ frame: t, fps, config: { damping: 15, stiffness: 140, mass: 0.7 } });
  const opacity = interpolate(t, [0, 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const donusum: Record<GirisTuru, string> = {
    yukari: `translateY(${(1 - p) * 26}px)`,
    olcek: `scale(${0.55 + 0.45 * p})`,
    sol: `translateX(${-(1 - p) * 40}px)`,
    sag: `translateX(${(1 - p) * 40}px)`,
    genis: `scaleX(${p})`,
    alttan: `translateY(${(1 - p) * 170}px)`,
  };
  return { opacity: tur === "alttan" ? 1 : opacity, transform: donusum[tur] };
};

const G: React.FC<{ gecikme: number; tur?: GirisTuru; style?: React.CSSProperties; children?: React.ReactNode }> = ({
  gecikme,
  tur = "yukari",
  style,
  children,
}) => {
  const giris = useGiris(gecikme, tur);
  return <div style={{ ...style, ...giris }}>{children}</div>;
};

// ---------------------------------------------------------------- parçalar

const LogoIsareti: React.FC<{ boyut: number }> = ({ boyut }) => (
  <svg width={boyut} height={boyut} viewBox="0 0 64 64" style={{ display: "block" }}>
    <defs>
      <linearGradient id="kvLogoZemin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={RENK.navy3} />
        <stop offset="1" stopColor={RENK.navy} />
      </linearGradient>
    </defs>
    <rect width={64} height={64} rx={15} fill="url(#kvLogoZemin)" />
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
      background: zemin,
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

export const QrKod: React.FC<{ boyut: number; renk: string }> = ({ boyut, renk }) => {
  const qr = QRCode.create(QR_ADRESI, { errorCorrectionLevel: QR_DUZEYI });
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

// Tıklanır izlenimi veren fare oku ve tıklama çizgileri (site düğmesi için).
const TiklamaOku: React.FC<{ boyut: number }> = ({ boyut }) => (
  <svg width={boyut} height={boyut} viewBox="0 0 26 26" style={{ display: "block", overflow: "visible" }}>
    <path d="M3.5 1.2 1.6 4.4M8.6 0.6 8.2 4M0.2 9.2 3.6 8.4" stroke={RENK.paper} strokeWidth={1.7} strokeLinecap="round" />
    <path
      d="M7 5.6v17.2l4.5-4.1 3.1 6.9 3.4-1.5-3-6.8 6.1-.3Z"
      fill={RENK.paper}
      stroke={RENK.navy}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
  </svg>
);

// ---------------------------------------------------------------- içerik

// Her cihaz sitenin bir yumuşak zemin tonuyla ve ona eşlik eden vurgu rengiyle gösterilir.
// foto: kartvizit/foto/<id>.png (dekupe ürün fotoğrafı) hazırsa çizim yerine o kullanılır.
type Cihaz = {
  id: string;
  ad: string[];
  ikon: IkonAdi | "alev";
  zemin: string;
  vurgu: string;
  Cizim: React.FC<{ boyut: number }>;
};
const CIHAZLAR: Cihaz[] = [
  { id: "kombi", ad: ["KOMBİ"], ikon: "alev", zemin: RENK.emberSoft, vurgu: RENK.ember, Cizim: Kombi },
  { id: "camasir", ad: ["ÇAMAŞIR", "MAKİNESİ"], ikon: "shirt", zemin: RENK.coldSoft, vurgu: RENK.cold, Cizim: CamasirMakinesi },
  { id: "bulasik", ad: ["BULAŞIK", "MAKİNESİ"], ikon: "dishes", zemin: RENK.okSoft, vurgu: RENK.ok, Cizim: BulasikMakinesi },
  { id: "firin", ad: ["ANKASTRE", "FIRIN"], ikon: "oven", zemin: RENK.warnSoft, vurgu: RENK.warn, Cizim: AnkastreFirin },
  { id: "supurge", ad: ["SÜPÜRGE"], ikon: "vacuum", zemin: RENK.mist, vurgu: RENK.navy3, Cizim: Supurge },
];
// Hazır olan dekupe fotoğraflar (public/kartvizit/foto/<id>.png). Boşsa çizimler kullanılır.
export const CIHAZ_FOTOLARI: Partial<Record<string, string>> = {};

const HIZMETLER: { ad: string; ikon: IkonAdi | "alev"; renk: string }[] = [
  { ad: "Kombi Tamiratı ve Bakımı", ikon: "alev", renk: RENK.ember },
  { ad: "Petek Temizliği", ikon: "radiator", renk: RENK.ember },
  { ad: "Beyaz Eşya Tamiratı", ikon: "tools", renk: RENK.cold },
  { ad: "Çamaşır Makinesi Servisi", ikon: "washer", renk: RENK.cold },
  { ad: "Bulaşık Makinesi Servisi", ikon: "dishes", renk: RENK.ok },
  { ad: "Fırın, Elektrikli Süpürge, Elektrikli Ev Aletleri ve Daha Fazlası", ikon: "vacuum", renk: "#c97a12" },
];

const OGUTLER: { metin: string; vurgu: string; ikon: IkonAdi; renk: string; zemin: string; yazi: string }[] = [
  {
    metin: "HER SENE YILLIK KOMBİ BAKIMI YAPTIRIN,",
    vurgu: "GÜVENDE KALIN!",
    ikon: "calendar",
    renk: RENK.ember,
    zemin: RENK.emberSoft,
    yazi: RENK.emberStrong,
  },
  { metin: "PETEK TEMİZLİĞİ YAPTIRIN,", vurgu: "YAKIT TASARRUFU SAĞLAYIN!", ikon: "radiator", renk: RENK.cold, zemin: RENK.coldSoft, yazi: RENK.cold },
  {
    metin: "KOMBİ VE ÇAMAŞIR MAKİNESİ REVİZYONU",
    vurgu: "MAKİNENİZİN ÖMRÜNÜ UZATIN!",
    ikon: "gear",
    renk: RENK.ok,
    zemin: RENK.okSoft,
    yazi: RENK.ok,
  },
  {
    metin: "HER MARKA KOMBİ VE BEYAZ EŞYA",
    vurgu: "TAMİRAT • BAKIM REVİZYON YAPILIR.",
    ikon: "check",
    renk: "#c97a12",
    zemin: RENK.warnSoft,
    yazi: RENK.warn,
  },
];

// Marka logoları: 12 kombi markası sitenin kendi dosyaları; LG, Samsung, Siemens ve Vestel
// simple-icons (CC0), Arçelik ve Beko Wikimedia Commons (kamu malı). Regal için açık lisanslı
// bir logo dosyası bulunamadığı için ad yazıyla gösterilir.
type Marka = { ad: string; dosya?: string; yukseklik: number; yazi?: { renk: string } };
const MARKALAR_1: Marka[] = [
  { ad: "Vaillant", dosya: "vaillant.svg", yukseklik: 14 },
  { ad: "DemirDöküm", dosya: "demirdokum.png", yukseklik: 12 },
  { ad: "Baymak", dosya: "baymak.svg", yukseklik: 16 },
  { ad: "E.C.A.", dosya: "eca.svg", yukseklik: 13 },
  { ad: "Bosch", dosya: "bosch.svg", yukseklik: 15 },
  { ad: "Buderus", dosya: "buderus.svg", yukseklik: 11.5 },
  { ad: "Viessmann", dosya: "viessmann.png", yukseklik: 12 },
  { ad: "Ariston", dosya: "ariston.svg", yukseklik: 13 },
];
const MARKALAR_2: Marka[] = [
  { ad: "Ferroli", dosya: "ferroli.svg", yukseklik: 12 },
  { ad: "Protherm", dosya: "protherm.png", yukseklik: 13 },
  { ad: "Alarko", dosya: "alarko.svg", yukseklik: 11 },
  { ad: "Arçelik", dosya: "arcelik.png", yukseklik: 12 },
  { ad: "Beko", dosya: "beko.svg", yukseklik: 11 },
  { ad: "Siemens", dosya: "siemens.svg", yukseklik: 9 },
  { ad: "Vestel", dosya: "vestel.svg", yukseklik: 10.5 },
  { ad: "REGAL", yukseklik: 12, yazi: { renk: "#1c3f95" } },
  { ad: "LG", dosya: "lg.svg", yukseklik: 14 },
  { ad: "Samsung", dosya: "samsung.svg", yukseklik: 8.5 },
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

// Cihaz kutusu: açık renkli zemin, arkada yumuşak ışık, altta gölge ve renkli ad etiketi.
const CihazKutusu: React.FC<{ c: Cihaz; sira: number }> = ({ c, sira }) => {
  const foto = CIHAZ_FOTOLARI[c.id];
  const giris = useGiris(14 + sira * 5, "olcek");
  return (
    <div
      style={{
        ...giris,
        flex: 1,
        height: Y.cihazH,
        position: "relative",
        borderRadius: 12,
        overflow: "hidden",
        background: [
          "radial-gradient(52px 46px at 50% 42%, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0) 100%)",
          `linear-gradient(165deg, #ffffff 0%, ${c.zemin} 46%, ${c.zemin} 100%)`,
        ].join(", "),
        boxShadow: `inset 0 0 0 1px ${c.vurgu}2e`,
      }}
    >
      {/* zemin gölgesi */}
      <div
        style={{
          position: "absolute",
          left: "16%",
          right: "16%",
          top: 92,
          height: 10,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(11, 37, 69, 0.28), rgba(11, 37, 69, 0))",
        }}
      />
      <div style={{ position: "absolute", left: 3, right: 3, top: 3, height: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
        {foto ? (
          <Img src={staticFile(foto)} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
        ) : (
          <c.Cizim boyut={96} />
        )}
      </div>
      <div
        style={{
          position: "absolute",
          left: 4,
          right: 4,
          bottom: 4,
          height: 24,
          borderRadius: 8,
          background: `linear-gradient(180deg, ${c.vurgu}e6 0%, ${c.vurgu} 100%)`,
          boxShadow: `0 2px 5px ${c.vurgu}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          color: RENK.paper,
        }}
      >
        {c.ikon === "alev" ? <AlevSimgesi boyut={13} renk={RENK.paper} /> : <Ikon ad={c.ikon} boyut={13} renk={RENK.paper} kalinlik={2.3} />}
        <div style={{ fontSize: c.ad.length > 1 ? 9.4 : 12, lineHeight: 1.04, fontWeight: 800, letterSpacing: 0.2, textAlign: "center" }}>
          {c.ad.map((s, i) => (
            <div key={i}>{s}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- kart

export const Kartvizit: React.FC<{ kesimCizgisi?: boolean }> = ({ kesimCizgisi = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.paper, fontFamily: YAZI_TIPI, color: RENK.navy }}>
      <CihazTanimlari />
      {/* Üst zemine çok hafif sıcak ve soğuk ışık */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: [
            `radial-gradient(420px 180px at 8% 0%, ${RENK.emberSoft} 0%, rgba(252, 235, 229, 0) 100%)`,
            `radial-gradient(420px 200px at 100% 6%, ${RENK.coldSoft} 0%, rgba(232, 240, 249, 0) 100%)`,
          ].join(", "),
        }}
      />
      {/* Lacivert alt bant: taşma payına kadar uzanır */}
      <G gecikme={74} tur="alttan"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: TASMA + Y.bant,
          bottom: 0,
          background: [
            "radial-gradient(300px 120px at 88% 100%, rgba(210, 64, 28, 0.42), rgba(210, 64, 28, 0) 100%)",
            "radial-gradient(260px 120px at 30% 0%, rgba(58, 110, 165, 0.45), rgba(58, 110, 165, 0) 100%)",
            `linear-gradient(180deg, ${RENK.navy2} 0%, ${RENK.navy} 75%)`,
          ].join(", "),
        }}
      />
      <G gecikme={74} tur="alttan"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: TASMA + Y.bant,
          height: 3,
          background: `linear-gradient(90deg, ${RENK.ember} 0%, ${RENK.emberOnNavy} 50%, ${RENK.ember} 100%)`,
        }}
      />

      <div style={{ position: "absolute", left: TASMA, top: TASMA, width: KART.w, height: KART.h }}>
        {/* ÜST: logo ve slogan */}
        <G gecikme={0} tur="olcek" style={{ position: "absolute", left: 30, top: Y.ust, width: 124, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <LogoIsareti boyut={64} />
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
        </G>
        <G gecikme={4} tur="yukari"
          style={{
            position: "absolute",
            left: 163,
            top: Y.ust + 4,
            width: 2.6,
            height: 88,
            borderRadius: 2,
            background: `linear-gradient(180deg, ${RENK.ember} 0%, ${RENK.navy} 100%)`,
          }}
        />

        {/* ÜST: başlık */}
        <G gecikme={4} tur="sol" style={{ position: "absolute", left: 177, top: Y.ust + 1, display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}>
          <div style={{ fontSize: 36, lineHeight: 0.92, fontWeight: 800, fontStretch: "108%", letterSpacing: -0.6, whiteSpace: "nowrap" }}>
            <span style={{ color: RENK.ember }}>KOMBİ</span> BEYAZ EŞYA
          </div>
          <div
            style={{
              marginTop: 5,
              background: `linear-gradient(90deg, ${RENK.ember} 0%, #ec5a2c 55%, ${RENK.ember} 100%)`,
              boxShadow: "0 3px 8px rgba(210, 64, 28, 0.3)",
              color: RENK.paper,
              borderRadius: 10,
              textAlign: "center",
              fontSize: 25,
              lineHeight: 1,
              padding: "4px 0 4px",
              fontWeight: 800,
              fontStretch: "125%",
              letterSpacing: 1.2,
              whiteSpace: "nowrap",
            }}
          >
            TEKNİK SERVİSİ
          </div>
          <div style={{ marginTop: 4, display: "flex", justifyContent: "space-between", gap: 5 }}>
            {(
              [
                ["UZMAN KADRO", "users", RENK.cold],
                ["HIZLI ÇÖZÜM", "bolt", RENK.ember],
                ["KALİTELİ HİZMET", "checkCircle", RENK.ok],
              ] as [string, IkonAdi, string][]
            ).map(([ad, ikon, renk]) => (
              <div
                key={ad}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  backgroundColor: RENK.navy,
                  borderRadius: 999,
                  padding: "2px 8px 2px 2px",
                  color: RENK.paper,
                  fontSize: 10.2,
                  fontWeight: 750,
                  letterSpacing: 0.2,
                  whiteSpace: "nowrap",
                }}
              >
                <IkonDaire ad={ikon} cap={15} zemin={renk} kalinlik={2.3} />
                {ad}
              </div>
            ))}
          </div>
        </G>

        {/* ÜST SAĞ: rozet */}
        <G gecikme={8} tur="sag"
          style={{
            position: "absolute",
            right: 30,
            top: Y.ust,
            width: 206,
            height: 64,
            background: `linear-gradient(135deg, #ffffff 0%, ${RENK.okSoft} 100%)`,
            border: `1.4px solid ${RENK.line}`,
            borderBottom: `4px solid ${RENK.ok}`,
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: "0 10px 0 9px",
            boxShadow: "0 4px 10px rgba(11, 37, 69, 0.08)",
          }}
        >
          <IkonDaire ad="check" cap={42} zemin={`linear-gradient(160deg, #3fae70 0%, ${RENK.ok} 100%)`} kalinlik={3} />
          <div style={{ fontSize: 13.4, lineHeight: 1.1, fontWeight: 800, letterSpacing: 0.2, whiteSpace: "nowrap" }}>
            UZMAN EKİP
            <br />
            HIZLI ÇÖZÜM
            <br />
            <span style={{ color: RENK.ember }}>GARANTİLİ SERVİS</span>
          </div>
        </G>

        {/* ORTA: cihazlar */}
        <div style={{ position: "absolute", left: 30, top: Y.cihaz, width: 558, display: "flex", gap: 6 }}>
          {CIHAZLAR.map((c, i) => (
            <CihazKutusu key={c.id} c={c} sira={i} />
          ))}
        </div>

        {/* SAĞ: hizmet listesi */}
        <div
          style={{
            position: "absolute",
            right: 30,
            top: 101,
            width: 226,
            height: Y.cihaz + Y.cihazH - 101,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {HIZMETLER.map((h, i) => {
            const son = i === HIZMETLER.length - 1;
            return (
              <G gecikme={18 + i * 4} tur="sag"
                key={h.ad}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  minHeight: 22,
                  padding: son ? "4px 8px 4px 3px" : "0 8px 0 3px",
                  borderRadius: 8,
                  background: i === 0 ? `linear-gradient(90deg, ${RENK.ember} 0%, #e2562c 100%)` : `linear-gradient(90deg, ${RENK.navy} 0%, ${RENK.navy2} 100%)`,
                  color: RENK.paper,
                }}
              >
                <IkonDaire ad={h.ikon} cap={18} zemin={i === 0 ? RENK.navy : h.renk} kalinlik={2.3} />
                <div style={{ fontSize: son ? 11.2 : 12.4, lineHeight: 1.12, fontWeight: 650, whiteSpace: son ? "normal" : "nowrap" }}>{h.ad}</div>
              </G>
            );
          })}
        </div>

        {/* ÖĞÜTLER */}
        <div style={{ position: "absolute", left: 30, top: Y.ogut, width: KART.w - 60, height: Y.ogutH, display: "flex", gap: 6 }}>
          {OGUTLER.map((o, i) => (
            <G gecikme={44 + i * 5} tur="yukari"
              key={o.metin}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "0 6px 0 5px",
                background: `linear-gradient(120deg, #ffffff 0%, ${o.zemin} 70%)`,
                border: `1px solid ${o.renk}33`,
                borderRadius: 10,
              }}
            >
              <IkonDaire ad={o.ikon} cap={31} zemin={o.renk} kalinlik={2.2} />
              <div style={{ fontSize: 9.6, lineHeight: 1.08, fontWeight: 800, letterSpacing: 0.1 }}>
                {o.metin} <span style={{ color: o.yazi }}>{o.vurgu}</span>
              </div>
            </G>
          ))}
        </div>

        {/* ŞERİT */}
        <G gecikme={64} tur="genis"
          style={{
            position: "absolute",
            left: 30,
            top: Y.serit,
            width: KART.w - 60,
            height: Y.seritH,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${RENK.ember} 0%, #ef6a35 50%, ${RENK.ember} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            color: RENK.paper,
          }}
        >
          <Ikon ad="tools" boyut={13} renk={RENK.paper} kalinlik={2.2} />
          <div style={{ fontSize: 12.6, fontWeight: 800, fontStretch: "114%", letterSpacing: 0.5, whiteSpace: "nowrap" }}>
            TÜM MARKA VE MODEL KOMBİ BEYAZ EŞYA’YA HİZMET VERİLİR.
          </div>
          <Ikon ad="tools" boyut={13} renk={RENK.paper} kalinlik={2.2} />
        </G>

        {/* MARKALAR */}
        <G gecikme={70} tur="yukari"
          style={{
            position: "absolute",
            left: 30,
            top: Y.marka,
            width: KART.w - 60,
            height: Y.markaH,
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
        </G>

        {/* ALT BANT: QR */}
        <G gecikme={84} tur="olcek"
          style={{
            position: "absolute",
            left: 30,
            top: Y.bant + 6,
            width: 126,
            height: 126,
            backgroundColor: RENK.paper,
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 0 2px rgba(255, 138, 92, 0.55), 0 6px 14px rgba(0, 0, 0, 0.3)",
          }}
        >
          <QrKod boyut={108} renk={RENK.navy} />
        </G>
        <G gecikme={90} tur="yukari"
          style={{
            position: "absolute",
            left: 162,
            width: 112,
            top: Y.bant + 6,
            height: 126,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: RENK.paper,
          }}
        >
          <Ikon ad="calendar" boyut={22} renk={RENK.emberOnNavy} kalinlik={2} />
          <div style={{ marginTop: 3, fontSize: 13.6, lineHeight: 1.08, fontWeight: 800, textAlign: "center", letterSpacing: 0.3 }}>
            QR KOD
            <br />
            ÜZERİNDEN
          </div>
          <div
            style={{
              marginTop: 4,
              background: `linear-gradient(180deg, #ec5a2c 0%, ${RENK.ember} 100%)`,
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
          <svg width={44} height={14} viewBox="0 0 44 14" style={{ marginTop: 3, alignSelf: "flex-start" }}>
            <path d="M40 2C34 10 20 12 6 9" fill="none" stroke={RENK.paper} strokeWidth={2} strokeLinecap="round" />
            <path d="m10 4.6-5 4.6 5.8 3" fill="none" stroke={RENK.paper} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </G>

        {/* ALT BANT: telefon, site, adres */}
        <div
          style={{
            position: "absolute",
            left: 282,
            right: 30,
            top: Y.bant + 6,
            height: 126,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <G gecikme={94} tur="sag" style={{ display: "flex", alignItems: "center", gap: 12, height: 54 }}>
            <IkonDaire ad="whatsapp" cap={44} zemin={`linear-gradient(160deg, #3be27c 0%, ${WA_YESIL} 55%, #12a150 100%)`} />
            <div
              style={{
                fontSize: 54,
                lineHeight: 1,
                fontWeight: 800,
                fontStretch: "108%",
                letterSpacing: 0.2,
                color: RENK.paper,
                whiteSpace: "nowrap",
                textShadow: "0 3px 10px rgba(0, 0, 0, 0.35)",
              }}
            >
              {TELEFON}
            </div>
          </G>
          <G gecikme={102} tur="sag" style={{ position: "relative", alignSelf: "stretch", marginRight: 12 }}>
            <div
              style={{
                height: 38,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${RENK.ember} 0%, #ef6a35 55%, ${RENK.emberOnNavy} 100%)`,
                boxShadow: "0 0 0 2px rgba(255, 255, 255, 0.22), 0 6px 16px rgba(210, 64, 28, 0.5)",
                display: "flex",
                alignItems: "center",
                padding: "0 18px 0 5px",
                gap: 10,
                color: RENK.paper,
              }}
            >
              <IkonDaire ad="globe" cap={29} zemin={RENK.paper} renk={RENK.ember} kalinlik={2.1} />
              <div style={{ flex: 1, textAlign: "center", fontSize: 25, fontWeight: 800, fontStretch: "104%", letterSpacing: 0.1, whiteSpace: "nowrap" }}>
                {SITE}
              </div>
            </div>
            <div style={{ position: "absolute", right: -16, top: 14 }}>
              <TiklamaOku boyut={30} />
            </div>
          </G>
          <G gecikme={110} tur="yukari"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              height: 22,
              color: RENK.paper,
              fontSize: 12.6,
              fontWeight: 700,
              fontStretch: "100%",
              letterSpacing: 0.1,
              whiteSpace: "nowrap",
            }}
          >
            <IkonDaire ad="pin" cap={20} zemin={RENK.ember} kalinlik={2.3} />
            AŞIKPAŞA CADDESİ NO:143/C
            <span style={{ color: RENK.emberOnNavy }}>•</span>
            OSMANGAZİ MAHALLESİ
            <span style={{ color: RENK.emberOnNavy }}>•</span>
            KEÇİÖREN / ANKARA
          </G>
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
