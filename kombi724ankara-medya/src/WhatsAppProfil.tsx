import { AbsoluteFill } from "remotion";
import { YAZI_TIPI } from "./fonts";
import { LOGO_ALEV, LOGO_YAY } from "./Ikon";
import { RENK } from "./marka";

// WhatsApp profil fotoğrafı: 1080×1080. WhatsApp kare görseli daire olarak kırpar;
// bütün içerik iç dairede kalır. Dış beyaz halka, daireyi lacivert kapak üzerinde ayırır.
export const PROFIL = { w: 1080, h: 1080 } as const;

export const WhatsAppProfil: React.FC = () => {
  const c = PROFIL.w / 2;
  // Logo işareti 64×64 kutuda; (32,32) merkezi buradaki işaret merkezine taşınır.
  const olcek = 9.2;
  const isaretY = 420;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.paper, fontFamily: YAZI_TIPI }}>
      <svg width={PROFIL.w} height={PROFIL.h} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="zemin" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#1a3f6b" />
            <stop offset="0.55" stopColor={RENK.navy2} />
            <stop offset="1" stopColor={RENK.navy} />
          </radialGradient>
        </defs>
        <circle cx={c} cy={c} r={c} fill={RENK.paper} />
        <circle cx={c} cy={c} r={c - 22} fill="url(#zemin)" />
        <circle cx={c} cy={c} r={c - 22} fill="none" stroke={RENK.ember} strokeWidth={6} />
        <g transform={`translate(${c - 32 * olcek} ${isaretY - 32 * olcek}) scale(${olcek})`}>
          <path d={LOGO_YAY} fill="none" stroke={RENK.ember} strokeWidth={4.6} strokeLinecap="round" />
          <path d={LOGO_ALEV} fill={RENK.paper} fillRule="evenodd" />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 690, left: 0, right: 0, textAlign: "center" }}>
        <div
          style={{
            fontSize: 112,
            lineHeight: 1,
            fontWeight: 800,
            fontStretch: "118%",
            letterSpacing: -1,
            color: RENK.paper,
          }}
        >
          KOMBİ 7/24
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 56,
            lineHeight: 1,
            fontWeight: 750,
            fontStretch: "112%",
            letterSpacing: 20,
            paddingLeft: 20,
            color: RENK.emberOnNavy,
          }}
        >
          ANKARA
        </div>
      </div>
    </AbsoluteFill>
  );
};
