import { Ikon, type IkonAdi } from "./Ikon";
import { RENK } from "./marka";

// WhatsApp Business görsellerinin ortak ölçüleri, metinleri ve parçaları.
// Bu görseller yalnızca WhatsApp profili içindir; sitenin metinlerinden bağımsızdır.

// Kapak 1920×1080 (16:9). iPhone'da kapak üstten ve alttan kırpılarak yaklaşık 2,28:1 oranında
// bir bant olarak görünür; profil dairesi bu bandın alt ortasına biner. Ölçüler işletmenin kendi
// profil ekranından alındı: görünür bant 924×405 px, daire çapı 288 px, merkez bandın %76,3'ünde.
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
export const PROFIL = { w: 1080, h: 1080 } as const;

export const TELEFON = "0535 721 21 90";
export const SITE = "kombi724ankara.com";

export const HIZMETLER: { ad: string; ikon: IkonAdi }[] = [
  { ad: "Kombi bakımı", ikon: "brush" },
  { ad: "Kombi tamiri", ikon: "wrench" },
  { ad: "Beyaz eşya tamiri", ikon: "washer" },
  { ad: "Anakart tamiri", ikon: "board" },
  { ad: "Petek temizliği", ikon: "radiator" },
];

export const ustEtiket: React.CSSProperties = {
  fontSize: 32,
  fontWeight: 700,
  letterSpacing: 3.2,
  fontStretch: "112%",
  whiteSpace: "nowrap",
};

export const CevrimIci: React.FC<{ children: React.ReactNode; renk?: string }> = ({ children, renk = RENK.paper }) => (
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
    <div style={{ ...ustEtiket, color: renk }}>{children}</div>
  </div>
);

export const Satir: React.FC<{ ikon: IkonAdi; renk: string; children: React.ReactNode }> = ({ ikon, renk, children }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <Ikon ad={ikon} boyut={44} renk={renk} kalinlik={2} />
    <div style={{ fontSize: 40, fontWeight: 600, color: RENK.paper, whiteSpace: "nowrap" }}>{children}</div>
  </div>
);

export const HizmetSatiri: React.FC<{ ad: string; ikon: IkonAdi; cam?: boolean }> = ({ ad, ikon, cam = false }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
    <div
      style={{
        width: 58,
        height: 58,
        borderRadius: 16,
        backgroundColor: cam ? "rgba(11, 37, 69, 0.55)" : "rgba(255, 138, 92, 0.14)",
        border: "1.5px solid rgba(255, 138, 92, 0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      <Ikon ad={ikon} boyut={34} renk={RENK.emberOnNavy} kalinlik={2} />
    </div>
    <div style={{ fontSize: 44, fontWeight: 650, color: RENK.paper, whiteSpace: "nowrap" }}>{ad}</div>
  </div>
);

// Kapakta, profil dairesinin yerini gösteren yardımcı çizgiler (yalnızca kontrol görseli için)
export const GuvenliAlan: React.FC = () => (
  <svg width={KAPAK.w} height={KAPAK.h} style={{ position: "absolute", inset: 0 }}>
    <rect x={0} y={BANT.y} width={KAPAK.w} height={BANT.h} fill="none" stroke="#3ddc84" strokeWidth={4} strokeDasharray="18 12" />
    <circle cx={PROFIL_DAIRESI.cx} cy={PROFIL_DAIRESI.cy} r={PROFIL_DAIRESI.r} fill="rgba(61, 220, 132, 0.25)" stroke="#3ddc84" strokeWidth={4} />
  </svg>
);
