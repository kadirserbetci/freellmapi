import { AbsoluteFill } from "remotion";
import { YAZI_TIPI } from "./fonts";
import { Ikon, type IkonAdi } from "./Ikon";
import { RENK } from "./marka";

// WhatsApp Business kapak görseli: 1920×1080 (16:9).
// iPhone'da kapak, üstten ve alttan kırpılarak yaklaşık 2,28:1 oranında bir bant olarak görünür.
// Profil dairesi bu bandın alt ortasına biner. Ölçüler işletmenin kendi profil ekranından alındı:
// görünür bant 924×405 px, daire çapı 288 px, daire merkezi bandın %76,3 yüksekliğinde.
export const KAPAK = { w: 1920, h: 1080 } as const;
const GORUNUR_ORAN = 924 / 405;
export const BANT = {
  y: (KAPAK.h - KAPAK.w / GORUNUR_ORAN) / 2, // ≈119
  h: KAPAK.w / GORUNUR_ORAN, // ≈842
};
export const PROFIL_DAIRESI = {
  cx: KAPAK.w / 2,
  cy: BANT.y + 0.763 * BANT.h, // ≈761
  r: (144 / 924) * KAPAK.w, // ≈299
};

const HIZMETLER: { ad: string; ikon: IkonAdi }[] = [
  { ad: "Kombi bakımı", ikon: "brush" },
  { ad: "Kombi tamiri", ikon: "wrench" },
  { ad: "Kombi revizyonu", ikon: "cycle" },
  { ad: "Anakart tamiri", ikon: "board" },
  { ad: "Petek temizliği", ikon: "radiator" },
];

const ust: React.CSSProperties = {
  fontSize: 32,
  fontWeight: 700,
  letterSpacing: 3.2,
  fontStretch: "112%",
};

const Satir: React.FC<{ ikon: IkonAdi; renk: string; children: React.ReactNode }> = ({ ikon, renk, children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <Ikon ad={ikon} boyut={44} renk={renk} kalinlik={2} />
    <div style={{ fontSize: 40, fontWeight: 600, color: RENK.paper, whiteSpace: "nowrap" }}>{children}</div>
  </div>
);

export const WhatsAppKapak: React.FC<{ guvenliAlan?: boolean }> = ({ guvenliAlan = false }) => {
  const { cx, cy, r } = PROFIL_DAIRESI;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.navy, fontFamily: YAZI_TIPI, color: RENK.paper }}>
      {/* Zemin: sitenin hero bölümündeki lacivert ton geçişi; profil dairesinin arkasında kor ışıltısı */}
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

      {/* İnce teknik ızgara ve profil dairesini çerçeveleyen halkalar */}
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
        {guvenliAlan && (
          <>
            <rect x={0} y={BANT.y} width={KAPAK.w} height={BANT.h} fill="none" stroke="#3ddc84" strokeWidth={4} strokeDasharray="18 12" />
            <circle cx={cx} cy={cy} r={r} fill="rgba(61, 220, 132, 0.25)" stroke="#3ddc84" strokeWidth={4} />
          </>
        )}
      </svg>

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
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              backgroundColor: "#3ddc84",
              boxShadow: "0 0 0 7px rgba(61, 220, 132, 0.18)",
            }}
          />
          <div style={ust}>7/24 SERVİS TALEBİ</div>
        </div>
        <div style={{ ...ust, color: RENK.mutedOnNavy }}>PROFESYONEL TEKNİK SERVİS</div>
      </div>

      {/* Başlık ve site adresi */}
      <div style={{ position: "absolute", top: 226, left: 0, right: 0, textAlign: "center" }}>
        <div
          style={{
            fontSize: 104,
            lineHeight: 1,
            fontWeight: 800,
            fontStretch: "125%",
            letterSpacing: -1,
          }}
        >
          ANKARA KOMBİ SERVİSİ
        </div>
        <div style={{ marginTop: 26, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
          <div style={{ width: 64, height: 5, borderRadius: 3, backgroundColor: RENK.ember }} />
          <div style={{ fontSize: 52, fontWeight: 700, fontStretch: "108%", color: RENK.emberOnNavy }}>
            kombi724ankara.com
          </div>
          <div style={{ width: 64, height: 5, borderRadius: 3, backgroundColor: RENK.ember }} />
        </div>
      </div>

      {/* Sol sütun: iletişim */}
      <div style={{ position: "absolute", left: 96, top: 496, width: 540 }}>
        <div style={{ ...ust, color: RENK.emberOnNavy }}>SERVİS HATTI</div>
        <div
          style={{
            marginTop: 8,
            fontSize: 64,
            fontWeight: 800,
            fontStretch: "104%",
            letterSpacing: -0.5,
            whiteSpace: "nowrap",
          }}
        >
          0535 721 21 90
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
      <div style={{ position: "absolute", left: 1316, top: 496, width: 540 }}>
        <div style={{ ...ust, color: RENK.emberOnNavy }}>TÜM MARKA KOMBİLER</div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
          {HIZMETLER.map((h) => (
            <div key={h.ad} style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 138, 92, 0.14)",
                  border: "1.5px solid rgba(255, 138, 92, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ikon ad={h.ikon} boyut={34} renk={RENK.emberOnNavy} kalinlik={2} />
              </div>
              <div style={{ fontSize: 44, fontWeight: 650, whiteSpace: "nowrap" }}>{h.ad}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
