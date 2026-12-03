import { AbsoluteFill } from "remotion";
import { YAZI_TIPI } from "./fonts";
import { RENK } from "./marka";
import {
  CevrimIci,
  GuvenliAlan,
  HIZMETLER,
  HizmetSatiri,
  KAPAK,
  PROFIL_DAIRESI,
  SITE,
  Satir,
  TELEFON,
  ustEtiket,
} from "./whatsapp-ortak";

// Seçenek 1 · Grafik kapak (1920×1080): lacivert zemin, profil dairesini çerçeveleyen kor halkası.
export const WhatsAppKapak: React.FC<{ guvenliAlan?: boolean }> = ({ guvenliAlan = false }) => {
  const { cx, cy, r } = PROFIL_DAIRESI;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.navy, fontFamily: YAZI_TIPI, color: RENK.paper }}>
      <AbsoluteFill
        style={{
          background: [
            `radial-gradient(620px 460px at ${cx}px ${cy}px, rgba(210, 64, 28, 0.34), rgba(210, 64, 28, 0) 72%)`,
            "radial-gradient(900px 620px at 1700px 80px, rgba(31, 68, 114, 0.85), rgba(31, 68, 114, 0) 70%)",
            "radial-gradient(800px 600px at 160px 1000px, rgba(19, 49, 92, 0.9), rgba(19, 49, 92, 0) 70%)",
            "linear-gradient(180deg, #0e2b50 0%, #0b2545 55%, #08203c 100%)",
          ].join(", "),
        }}
      />

      <svg width={KAPAK.w} height={KAPAK.h} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="izgara" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0H0V64" fill="none" stroke="#ffffff" strokeOpacity="0.045" strokeWidth="1.5" />
          </pattern>
          <radialGradient id="izgaraMaske" cx="50%" cy="45%" r="70%">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.15" />
          </radialGradient>
          <mask id="m">
            <rect width={KAPAK.w} height={KAPAK.h} fill="url(#izgaraMaske)" />
          </mask>
        </defs>
        <rect width={KAPAK.w} height={KAPAK.h} fill="url(#izgara)" mask="url(#m)" />
        <circle cx={cx} cy={cy} r={r + 46} fill="none" stroke={RENK.ember} strokeWidth={7} />
        <circle cx={cx} cy={cy} r={r + 72} fill="none" stroke="#ffffff" strokeOpacity={0.12} strokeWidth={2} />
      </svg>
      {guvenliAlan && <GuvenliAlan />}

      {/* Üst satır */}
      <div
        style={{
          position: "absolute",
          top: 168,
          left: 96,
          right: 96,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <CevrimIci>PROFESYONEL TEKNİK SERVİS</CevrimIci>
        <div style={{ ...ustEtiket, color: RENK.mutedOnNavy }}>TAMİRAT · BAKIM · REVİZYON</div>
      </div>

      {/* Başlık ve site adresi */}
      <div style={{ position: "absolute", top: 228, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontSize: 90, lineHeight: 1, fontWeight: 800, fontStretch: "125%", letterSpacing: -1 }}>
          KOMBİ BEYAZ EŞYA <span style={{ color: RENK.emberOnNavy }}>ANKARA</span>
        </div>
        <div style={{ marginTop: 30, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
          <div style={{ width: 64, height: 5, borderRadius: 3, backgroundColor: RENK.ember }} />
          <div style={{ fontSize: 50, fontWeight: 700, fontStretch: "108%", color: RENK.paper }}>{SITE}</div>
          <div style={{ width: 64, height: 5, borderRadius: 3, backgroundColor: RENK.ember }} />
        </div>
      </div>

      {/* Sol sütun: iletişim */}
      <div style={{ position: "absolute", left: 96, top: 496, width: 540 }}>
        <div style={{ ...ustEtiket, color: RENK.emberOnNavy }}>SERVİS HATTI</div>
        <div style={{ marginTop: 8, fontSize: 64, fontWeight: 800, fontStretch: "104%", letterSpacing: -0.5, whiteSpace: "nowrap" }}>
          {TELEFON}
        </div>
        <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 26 }}>
          <Satir ikon="whatsapp" renk="#3ddc84">
            WhatsApp’tan yazın
          </Satir>
          <Satir ikon="pin" renk={RENK.emberOnNavy}>
            Ankara’nın 9 ilçesi
          </Satir>
          <Satir ikon="shield" renk={RENK.emberOnNavy}>
            Önce bilgi, sonra işlem
          </Satir>
        </div>
      </div>

      {/* Sağ sütun: hizmetler */}
      <div style={{ position: "absolute", left: 1316, top: 496, width: 560 }}>
        <div style={{ ...ustEtiket, color: RENK.emberOnNavy }}>HİZMETLERİMİZ</div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
          {HIZMETLER.map((h) => (
            <HizmetSatiri key={h.ad} ad={h.ad} ikon={h.ikon} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export { KAPAK };
