import { AbsoluteFill } from "remotion";
import { YAZI_TIPI } from "../fonts";
import { RENK } from "../marka";
import { KART, Kartvizit, MM, TASMA, TUVAL } from "./Kartvizit";

// Yalnızca görmek için: sticker'ın kombi üstünde, magnetin buzdolabı kapağında nasıl duracağı.
// Baskıya gönderilmez. Kombi ve buzdolabı marka içermeyen temsilî çizimlerdir.
export const SAHNE = { w: 1600, h: 1100 } as const;

// Kesim çizgisinden kesilmiş kart: 3 mm yuvarlak köşe, laminasyon parlaklığı.
const KesilmisKart: React.FC<{
  genislik: number;
  x: number;
  y: number;
  aci?: number;
  golge: string;
}> = ({ genislik, x, y, aci = 0, golge }) => {
  const olcek = genislik / KART.w;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: genislik,
        height: KART.h * olcek,
        borderRadius: 3 * MM * olcek,
        overflow: "hidden",
        transform: `rotate(${aci}deg)`,
        boxShadow: golge,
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
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(112deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 30%, rgba(255,255,255,0) 52%, rgba(255,255,255,0) 78%, rgba(255,255,255,0.1) 100%)",
        }}
      />
    </div>
  );
};

const Etiket: React.FC<{ children: React.ReactNode; renk?: string }> = ({ children, renk = RENK.navy }) => (
  <div
    style={{
      position: "absolute",
      left: 48,
      top: 40,
      fontFamily: YAZI_TIPI,
      fontSize: 30,
      fontWeight: 800,
      fontStretch: "112%",
      letterSpacing: 2,
      color: renk,
      display: "flex",
      alignItems: "center",
      gap: 14,
    }}
  >
    <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: RENK.ember }} />
    {children}
  </div>
);

// ---------------------------------------------------------------- sticker: kombinin ön kapağında

// Ölçek: 36 px = 1 cm (kombi gövdesi 40 cm genişlik → 1440 px). Kart 8,5 cm → 306 px.
const CM = 36;

export const StickerOnizleme: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#ece7df" }}>
    <svg width={SAHNE.w} height={SAHNE.h} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="fayans" width={150} height={150} patternUnits="userSpaceOnUse">
          <rect width={150} height={150} fill="#f4f1ec" />
          <path d="M150 0H0V150" fill="none" stroke="#d9d2c6" strokeWidth={3} />
        </pattern>
        <linearGradient id="sGovde" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.75" stopColor="#f1f4f8" />
          <stop offset="1" stopColor="#dfe5ec" />
        </linearGradient>
        <linearGradient id="sYan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b2545" stopOpacity={0.07} />
          <stop offset="0.12" stopColor="#0b2545" stopOpacity={0} />
          <stop offset="0.86" stopColor="#0b2545" stopOpacity={0} />
          <stop offset="1" stopColor="#0b2545" stopOpacity={0.14} />
        </linearGradient>
        <linearGradient id="sPanel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24497a" />
          <stop offset="1" stopColor="#0b2545" />
        </linearGradient>
        <linearGradient id="sKrom" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#b9c5d3" />
          <stop offset="0.6" stopColor="#f6f8fb" />
          <stop offset="1" stopColor="#7f93ab" />
        </linearGradient>
        <filter id="sBulanik" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id="sParlama" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <rect width={SAHNE.w} height={SAHNE.h} fill="url(#fayans)" />
      {/* gölge */}
      <rect x={110} y={-40} width={1440} height={930} rx={80} fill="#3b3226" opacity={0.28} filter="url(#sBulanik)" />
      {/* borular ve vanalar */}
      {[
        ["#e2481f", 455],
        ["#ff8a4c", 615],
        ["#f2b632", 775],
        ["#3b82c4", 935],
        ["#8aa0ba", 1095],
      ].map(([renk, x]) => (
        <g key={String(x)}>
          <rect x={Number(x)} y={850} width={50} height={280} rx={8} fill={String(renk)} />
          <rect x={Number(x) + 8} y={850} width={9} height={280} fill="#ffffff" opacity={0.25} />
          <rect x={Number(x) - 18} y={940} width={86} height={48} rx={10} fill="url(#sKrom)" stroke="#7f93ab" strokeWidth={2} />
        </g>
      ))}
      {/* gövde */}
      <rect x={80} y={-80} width={1440} height={940} rx={80} fill="url(#sGovde)" stroke="#c3cdda" strokeWidth={3} />
      <rect x={80} y={-80} width={1440} height={940} rx={80} fill="url(#sYan)" />
      <path d="M180 -40h420c-140 130-220 300-250 500H220a40 40 0 0 1-40-40Z" fill="#ffffff" opacity={0.7} />
      <rect x={150} y={585} width={1300} height={6} rx={3} fill="#d5dde7" />
      {/* kumanda paneli */}
      <path d="M80 630h1440v150a80 80 0 0 1-80 80H160a80 80 0 0 1-80-80Z" fill="url(#sPanel)" />
      <rect x={600} y={672} width={400} height={140} rx={26} fill="#051226" stroke="#2b558a" strokeWidth={4} />
      <text x={830} y={772} fontFamily={YAZI_TIPI} fontSize={84} fontWeight={800} textAnchor="middle" fill="#6ff7c8" filter="url(#sParlama)" opacity={0.85}>
        42°C
      </text>
      <text x={830} y={772} fontFamily={YAZI_TIPI} fontSize={84} fontWeight={800} textAnchor="middle" fill="#6ff7c8">
        42°C
      </text>
      <g transform="translate(668 742) scale(4.6)">
        <path d="M0 6c-4 0-6-3-4-8 1 2 2 2 2 1 0-3 1-5 3-8 0 4 4 6 4 10 0 3-2 5-5 5Z" fill="#ff8a3d" />
      </g>
      <circle cx={320} cy={742} r={44} fill="url(#sKrom)" stroke="#0b2545" strokeOpacity={0.3} strokeWidth={2} />
      <circle cx={1280} cy={742} r={44} fill="url(#sKrom)" stroke="#0b2545" strokeOpacity={0.3} strokeWidth={2} />
      <circle cx={460} cy={742} r={15} fill="#3ddc84" opacity={0.35} filter="url(#sParlama)" />
      <circle cx={460} cy={742} r={9} fill="#3ddc84" />
    </svg>

    <KesilmisKart
      genislik={8.5 * CM}
      x={1050}
      y={250}
      golge="0 1px 1.5px rgba(11, 37, 69, 0.3), 0 4px 10px rgba(11, 37, 69, 0.12)"
    />
    <Etiket>STICKER · KOMBİNİN ÖN KAPAĞINDA</Etiket>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- magnet: buzdolabı kapağında

// Ölçek: 40 px = 1 cm. Kart 8,5 cm → 340 px.
export const MagnetOnizleme: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#e9e4dc" }}>
    <svg width={SAHNE.w} height={SAHNE.h} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="mKapak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e6ebf0" />
          <stop offset="0.12" stopColor="#fbfcfd" />
          <stop offset="0.55" stopColor="#f3f6f9" />
          <stop offset="1" stopColor="#dde3ea" />
        </linearGradient>
        <linearGradient id="mIsik" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.7} />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="mKol" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a9bb0" />
          <stop offset="0.35" stopColor="#f4f7fa" />
          <stop offset="0.6" stopColor="#c3cdda" />
          <stop offset="1" stopColor="#6d7f96" />
        </linearGradient>
        <filter id="mBulanik" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      {/* buzdolabının yan yüzü ve kapaklar */}
      <rect x={110} y={0} width={1490} height={SAHNE.h} fill="#c9d1db" />
      <rect x={140} y={0} width={1460} height={150} fill="url(#mKapak)" />
      <rect x={140} y={150} width={1460} height={14} fill="#5d6b7c" />
      <rect x={140} y={164} width={1460} height={SAHNE.h - 164} fill="url(#mKapak)" />
      <rect x={140} y={164} width={1460} height={SAHNE.h - 164} fill="url(#mIsik)" />
      {/* kol */}
      <rect x={1420} y={240} width={46} height={760} rx={23} fill="#3b3226" opacity={0.25} filter="url(#mBulanik)" />
      <rect x={1400} y={220} width={46} height={760} rx={23} fill="url(#mKol)" />
      <rect x={1396} y={20} width={46} height={110} rx={23} fill="url(#mKol)" />
      {/* çocuk çizimi (başka bir magnetin tuttuğu kâğıt) */}
      <g transform="rotate(4 1110 420)">
        <rect x={960} y={300} width={300} height={230} fill="#3b3226" opacity={0.12} filter="url(#mBulanik)" />
        <rect x={950} y={290} width={300} height={230} fill="#fffdf8" />
        <circle cx={1185} cy={355} r={30} fill="#ffd166" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <path
              key={i}
              d={`M${1185 + 40 * Math.cos(a)} ${355 + 40 * Math.sin(a)}L${1185 + 54 * Math.cos(a)} ${355 + 54 * Math.sin(a)}`}
              stroke="#f2b632"
              strokeWidth={6}
              strokeLinecap="round"
            />
          );
        })}
        <path d="M1000 470V400l60-50 60 50v70Z" fill="none" stroke="#e2481f" strokeWidth={7} strokeLinejoin="round" />
        <rect x={1045} y={425} width={30} height={45} fill="none" stroke="#3b82c4" strokeWidth={6} />
        <path d="M970 490c60-12 160-12 260 0" stroke="#2f8f5b" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={1100} cy={292} r={22} fill="#e03400" />
        <circle cx={1094} cy={286} r={7} fill="#ffffff" opacity={0.45} />
      </g>
    </svg>

    <KesilmisKart
      genislik={340}
      x={400}
      y={400}
      aci={-3}
      golge="0 2px 0 #9aa6b4, 0 3px 4px rgba(11, 37, 69, 0.3), 0 14px 26px rgba(11, 37, 69, 0.16)"
    />
    <Etiket>BUZDOLABI MAGNETİ · KAPAKTA</Etiket>
  </AbsoluteFill>
);
