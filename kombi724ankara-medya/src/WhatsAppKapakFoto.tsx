import { AbsoluteFill, Img, staticFile } from "remotion";
import { YAZI_TIPI } from "./fonts";
import { Ikon, type IkonAdi } from "./Ikon";
import { RENK } from "./marka";
import { CevrimIci, GuvenliAlan, KAPAK, PROFIL_DAIRESI, SITE, TELEFON, ustEtiket } from "./whatsapp-ortak";

// Seçenek 2 · Teknisyen fotoğraflı kapak (1920×1080).
// Fotoğraf sitenin ana görselinin bir kopyasıdır; üniformadaki yazılar yalnızca bu kopyada silindi
// ve koldaki armaya logo işareti kondu. Sitedeki görsel değişmedi.
const FOTO = { w: 3358, h: 1874, olcek: 0.68, x: 114, y: 0 };

const CIPLER: { ad: string; ikon: IkonAdi }[] = [
  { ad: "Kombi bakım ve tamiri", ikon: "wrench" },
  { ad: "Beyaz eşya tamiri", ikon: "washer" },
  { ad: "Anakart tamiri", ikon: "board" },
  { ad: "Petek temizliği", ikon: "radiator" },
];

export const WhatsAppKapakFoto: React.FC<{ guvenliAlan?: boolean }> = ({ guvenliAlan = false }) => {
  const { cx, cy, r } = PROFIL_DAIRESI;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.navy, fontFamily: YAZI_TIPI, color: RENK.paper }}>
      <Img
        src={staticFile("teknisyen-whatsapp.jpg")}
        style={{
          position: "absolute",
          left: FOTO.x,
          top: FOTO.y,
          width: FOTO.w * FOTO.olcek,
          height: FOTO.h * FOTO.olcek,
          maxWidth: "none",
        }}
      />
      {/* Sitenin hero bölümündeki gibi lacivert örtü: solda yazı için koyu, sağda fotoğraf açık */}
      <AbsoluteFill
        style={{
          background: [
            `radial-gradient(${r + 170}px ${r + 150}px at ${cx}px ${cy}px, rgba(8, 28, 52, 0.78), rgba(8, 28, 52, 0) 100%)`,
            "linear-gradient(0deg, rgba(8, 28, 52, 0.88) 0%, rgba(8, 28, 52, 0.35) 22%, rgba(8, 28, 52, 0) 40%)",
            "linear-gradient(90deg, rgba(11, 37, 69, 1) 0%, rgba(11, 37, 69, 0.985) 30%, rgba(11, 37, 69, 0.7) 46%, rgba(11, 37, 69, 0.22) 64%, rgba(11, 37, 69, 0.06) 80%, rgba(11, 37, 69, 0.1) 100%)",
            "linear-gradient(180deg, rgba(11, 37, 69, 0.45) 0%, rgba(11, 37, 69, 0) 20%)",
          ].join(", "),
        }}
      />
      <svg width={KAPAK.w} height={KAPAK.h} style={{ position: "absolute", inset: 0 }}>
        <circle cx={cx} cy={cy} r={r + 46} fill="none" stroke={RENK.ember} strokeWidth={7} />
        <circle cx={cx} cy={cy} r={r + 72} fill="none" stroke="#ffffff" strokeOpacity={0.16} strokeWidth={2} />
      </svg>
      {guvenliAlan && <GuvenliAlan />}

      {/* Sol: marka ve iletişim */}
      <div style={{ position: "absolute", left: 96, top: 168 }}>
        <CevrimIci>PROFESYONEL TEKNİK SERVİS</CevrimIci>
        <div
          style={{
            marginTop: 30,
            fontSize: 92,
            lineHeight: 0.98,
            fontWeight: 800,
            fontStretch: "125%",
            letterSpacing: -1,
            textShadow: "0 4px 24px rgba(0, 0, 0, 0.25)",
          }}
        >
          KOMBİ
          <br />
          BEYAZ EŞYA
          <br />
          <span style={{ color: RENK.emberOnNavy }}>ANKARA</span>
        </div>
        <div style={{ marginTop: 26, width: 88, height: 6, borderRadius: 3, backgroundColor: RENK.ember }} />
        <div style={{ ...ustEtiket, marginTop: 22, fontSize: 30, color: RENK.mutedOnNavy }}>TAMİRAT · BAKIM · REVİZYON</div>
      </div>

      <div style={{ position: "absolute", left: 96, top: 650, display: "flex", flexDirection: "column", gap: 26 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            alignSelf: "flex-start",
            backgroundColor: RENK.ember,
            borderRadius: 16,
            padding: "20px 30px 20px 26px",
            boxShadow: "0 14px 30px rgba(210, 64, 28, 0.35)",
          }}
        >
          <Ikon ad="phone" boyut={42} renk={RENK.paper} kalinlik={2.1} />
          <div style={{ fontSize: 46, fontWeight: 800, fontStretch: "104%", whiteSpace: "nowrap" }}>{TELEFON}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Ikon ad="whatsapp" boyut={42} renk="#3ddc84" />
          <div style={{ fontSize: 40, fontWeight: 650, whiteSpace: "nowrap" }}>WhatsApp’tan yazın</div>
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            fontStretch: "106%",
            whiteSpace: "nowrap",
            textDecoration: "underline",
            textDecorationColor: RENK.ember,
            textDecorationThickness: 5,
            textUnderlineOffset: 12,
          }}
        >
          {SITE}
        </div>
      </div>

      {/* Sağ alt: hizmet çipleri (sitedeki cam çip görünümü) */}
      <div
        style={{
          position: "absolute",
          right: 96,
          top: 590,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 16,
        }}
      >
        {CIPLER.map((c) => (
          <div
            key={c.ad}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "14px 28px 14px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(11, 37, 69, 0.72)",
              backdropFilter: "blur(10px)",
              border: "1.5px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 10px 26px rgba(0, 0, 0, 0.25)",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: RENK.ember,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ikon ad={c.ikon} boyut={28} renk={RENK.paper} kalinlik={2.1} />
            </div>
            <div style={{ fontSize: 38, fontWeight: 650, whiteSpace: "nowrap" }}>{c.ad}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
