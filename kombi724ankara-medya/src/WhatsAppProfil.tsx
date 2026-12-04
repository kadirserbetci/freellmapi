import { AbsoluteFill, Img, staticFile } from "remotion";
import { YAZI_TIPI } from "./fonts";
import { LOGO_ALEV, LOGO_YAY } from "./Ikon";
import { RENK } from "./marka";
import { PROFIL } from "./whatsapp-ortak";

// WhatsApp profil fotoğrafı: 1080×1080. WhatsApp kareyi daire olarak kırpar; içerik iç dairede kalır.
// Dış beyaz ve kor turuncusu halkalar daireyi kapağın üzerinde ayırır.
const HALKA = 22;

const Halkalar: React.FC = () => {
  const c = PROFIL.w / 2;
  return (
    <svg width={PROFIL.w} height={PROFIL.h} style={{ position: "absolute", inset: 0 }}>
      <circle cx={c} cy={c} r={c - HALKA / 2} fill="none" stroke={RENK.paper} strokeWidth={HALKA} />
      <circle cx={c} cy={c} r={c - HALKA} fill="none" stroke={RENK.ember} strokeWidth={8} />
    </svg>
  );
};

// Seçenek 1 · Logo: lacivert daire, logo işareti ve KOMBİ BEYAZ EŞYA ANKARA
export const WhatsAppProfil: React.FC = () => {
  const c = PROFIL.w / 2;
  const olcek = 7.4;
  const isaretY = 360;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.paper, fontFamily: YAZI_TIPI }}>
      <svg width={PROFIL.w} height={PROFIL.h} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="zemin" cx="50%" cy="38%" r="62%">
            <stop offset="0" stopColor="#1c426f" />
            <stop offset="0.55" stopColor={RENK.navy2} />
            <stop offset="1" stopColor={RENK.navy} />
          </radialGradient>
        </defs>
        <circle cx={c} cy={c} r={c - HALKA} fill="url(#zemin)" />
        <g transform={`translate(${c - 32 * olcek} ${isaretY - 32 * olcek}) scale(${olcek})`}>
          <path d={LOGO_YAY} fill="none" stroke={RENK.ember} strokeWidth={4.6} strokeLinecap="round" />
          <path d={LOGO_ALEV} fill={RENK.paper} fillRule="evenodd" />
        </g>
      </svg>
      <Halkalar />
      <div style={{ position: "absolute", top: 588, left: 0, right: 0, textAlign: "center", color: RENK.paper }}>
        <div style={{ fontSize: 112, lineHeight: 1, fontWeight: 800, fontStretch: "120%", letterSpacing: -1 }}>KOMBİ</div>
        <div style={{ marginTop: 14, fontSize: 76, lineHeight: 1, fontWeight: 800, fontStretch: "116%", letterSpacing: -0.5 }}>
          BEYAZ EŞYA
        </div>
        <div
          style={{
            marginTop: 26,
            fontSize: 46,
            lineHeight: 1,
            fontWeight: 750,
            fontStretch: "112%",
            letterSpacing: 18,
            paddingLeft: 18,
            color: RENK.emberOnNavy,
          }}
        >
          ANKARA
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Seçenek 2 · Teknisyen fotoğrafı (üniformadaki yazılar silinmiş, armada logo işareti)
export const WhatsAppProfilFoto: React.FC = () => {
  const ic = PROFIL.w - 2 * HALKA;
  // Fotoğraftaki kare kırpım: x 1500–2500, y 100–1100 (3358×1874 kaynak)
  const olcek = ic / 1000;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.paper }}>
      <div
        style={{
          position: "absolute",
          left: HALKA,
          top: HALKA,
          width: ic,
          height: ic,
          borderRadius: ic / 2,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("teknisyen-whatsapp.jpg")}
          style={{ position: "absolute", width: 3358 * olcek, height: 1874 * olcek, left: -1500 * olcek, top: -100 * olcek, maxWidth: "none" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(70% 70% at 50% 42%, rgba(11, 37, 69, 0) 55%, rgba(11, 37, 69, 0.35) 100%)",
          }}
        />
      </div>
      <Halkalar />
    </AbsoluteFill>
  );
};
