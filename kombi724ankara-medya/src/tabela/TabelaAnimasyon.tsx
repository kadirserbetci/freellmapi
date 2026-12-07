// "KOMBİ BEYAZ EŞYA ANKARA" tabelasının animasyonlu sürümü (WhatsApp durumu, Instagram, ekran).
// Katmanlar scripts/tabela-kbe.py tarafından üretilir (katmanlar.json); baskı dosyasıyla birebir aynı çizim.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import veri from "./katmanlar.json";

export const TABELA_VIDEO = { w: 1920, h: 480, fps: 30, sure: 240 };

type Katman = { id: string; svg: string; cx: number; cy: number };
type Duzen = "lacivert" | "beyaz";

// Her katmanın giriş anı (kare) ve biçimi.
const GIRIS: Record<string, { an: number; tur: "sabit" | "sol" | "asagi" | "yukari" | "buyu" | "zipla" | "solma" }> = {
  zemin: { an: 0, tur: "sabit" },
  bant: { an: 0, tur: "yukari" },
  sembol: { an: 6, tur: "buyu" },
  "ust-satir": { an: 16, tur: "sol" },
  "isim-1": { an: 20, tur: "sol" },
  "isim-2": { an: 27, tur: "sol" },
  "isim-3": { an: 34, tur: "sol" },
  telefon: { an: 44, tur: "buyu" },
  whatsapp: { an: 58, tur: "zipla" },
  sozcukler: { an: 66, tur: "asagi" },
  site: { an: 74, tur: "asagi" },
  "hizmet-1": { an: 84, tur: "yukari" },
  "hizmet-2": { an: 92, tur: "yukari" },
  "hizmet-3": { an: 100, tur: "yukari" },
  "ayrac-1": { an: 106, tur: "solma" },
  "ayrac-2": { an: 110, tur: "solma" },
};

export const TabelaAnimasyon: React.FC<{ duzen: Duzen }> = ({ duzen }) => {
  const kare = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = (veri as Record<Duzen, { w: number; h: number; katmanlar: Katman[] }>)[duzen];

  const donusum = (k: Katman) => {
    const g = GIRIS[k.id] ?? { an: 0, tur: "solma" as const };
    const f = kare - g.an;
    const yay = spring({ frame: f, fps, config: { damping: g.tur === "zipla" ? 7 : 14, stiffness: 120 } });
    const op = interpolate(f, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const olcek = (s: number) => `translate(${k.cx} ${k.cy}) scale(${s}) translate(${-k.cx} ${-k.cy})`;
    switch (g.tur) {
      case "sabit":
        return { transform: "", opacity: 1 };
      case "sol":
        return { transform: `translate(${(1 - yay) * -16} 0)`, opacity: op };
      case "asagi":
        return { transform: `translate(0 ${(1 - yay) * -8})`, opacity: op };
      case "yukari":
        return { transform: `translate(0 ${(1 - yay) * 30})`, opacity: k.id === "bant" ? 1 : op };
      case "buyu":
        return { transform: olcek(0.4 + 0.6 * yay), opacity: op };
      case "zipla": {
        // Girişte zıplar, sonra her 1,5 saniyede bir hafifçe atar.
        const atim = f > 40 ? 1 + 0.07 * Math.max(0, Math.sin(((f - 40) / fps) * Math.PI * (4 / 3))) ** 6 : 1;
        return { transform: olcek(yay * atim), opacity: op };
      }
      default:
        return { transform: "", opacity: op };
    }
  };

  // Telefon hapı üzerinde parıltı: hapın kendi dikdörtgeniyle kırpılır.
  const hap = d.katmanlar.find((k) => k.id === "telefon")!;
  const m = hap.svg.match(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="([\d.]+)"/)!;
  const [hx, hy, hw, hh, hr] = m.slice(1).map(Number);
  const parilti = interpolate((kare - 120) % 90, [0, 30], [hx - 40, hx + hw + 40], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: duzen === "beyaz" ? "#FFFFFF" : "#0B2545" }}>
      <svg viewBox={`0 0 ${d.w} ${d.h}`} width="100%" height="100%">
        <defs>
          <clipPath id="hap">
            <rect x={hx} y={hy} width={hw} height={hh} rx={hr} />
          </clipPath>
          <linearGradient id="parilti" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {d.katmanlar.map((k) => {
          const { transform, opacity } = donusum(k);
          return (
            <React.Fragment key={k.id}>
              <g transform={transform} opacity={opacity} dangerouslySetInnerHTML={{ __html: k.svg }} />
              {k.id === "telefon" && kare >= 120 ? (
                <g clipPath="url(#hap)">
                  <rect x={parilti} y={hy - 5} width={24} height={hh + 10} fill="url(#parilti)" transform={`skewX(-20)`} />
                </g>
              ) : null}
            </React.Fragment>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
