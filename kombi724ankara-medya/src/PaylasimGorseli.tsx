import { AbsoluteFill, Img, staticFile } from "remotion";
import { YAZI_TIPI } from "./fonts";
import { RENK } from "./marka";

// 1200×630 paylaşım görseli (Open Graph). Metinler brife uygun: fiyat yok, "yetkili" ifadesi yok.
// Büyük harfler elle yazıldı; CSS text-transform Türkçe i/İ dönüşümünü her yerde doğru yapmaz.
export const PaylasimGorseli: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.porcelain, fontFamily: YAZI_TIPI, color: RENK.text }}>
      {/* Sol: logo ve başlık */}
      <div style={{ position: "absolute", left: 64, top: 56, width: 540 }}>
        <Img src={staticFile("logo.svg")} style={{ width: 300, height: "auto", display: "block" }} />
        <div
          style={{
            marginTop: 56,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 2.5,
            color: RENK.ember,
          }}
        >
          7/24 SERVİS TALEBİ
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 48,
            lineHeight: 1.02,
            fontWeight: 800,
            fontStretch: "125%",
            color: RENK.navy,
          }}
        >
          ANKARA&apos;DA
          <br />
          KOMBİ SERVİSİ
        </div>
        <div style={{ marginTop: 22, width: 88, height: 6, borderRadius: 3, backgroundColor: RENK.ember }} />
        <div style={{ marginTop: 22, fontSize: 25, lineHeight: 1.35, fontWeight: 500, color: RENK.muted }}>
          Tüm marka kombiler —
          <br />
          Profesyonel Servis Hizmeti
        </div>
      </div>

      {/* Sağ: sitenin özgün çizimi (640×400, oran korunur) */}
      <div
        style={{
          position: "absolute",
          right: 56,
          top: 96,
          width: 520,
          height: 325,
          borderRadius: 28,
          overflow: "hidden",
          backgroundColor: RENK.paper,
          border: `2px solid ${RENK.line}`,
          boxShadow: "0 18px 40px rgba(11, 37, 69, 0.14)",
        }}
      >
        <Img
          src={staticFile("sahne-hizmetler.svg")}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
      </div>

      {/* Alt bant: güven şeridinin brifteki metinleri */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 104,
          backgroundColor: RENK.navy,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 64px",
        }}
      >
        <div style={{ fontSize: 25, fontWeight: 600, color: RENK.paper }}>
          Ankara&apos;nın 9 ilçesi
          <span style={{ color: RENK.emberOnNavy, margin: "0 18px" }}>·</span>7/24 servis talebi
        </div>
        <div style={{ fontSize: 25, fontWeight: 700, color: RENK.emberOnNavy, fontStretch: "110%" }}>
          kombi724ankara.com
        </div>
      </div>
    </AbsoluteFill>
  );
};
