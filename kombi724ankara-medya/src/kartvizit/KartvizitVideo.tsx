import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { YAZI_TIPI } from "../fonts";
import { Ikon, LOGO_ALEV, LOGO_YAY } from "../Ikon";
import { RENK } from "../marka";
import { AnimasyonBaglami, KART, Kartvizit, MM, TASMA, TUVAL } from "./Kartvizit";

// Kartvizitin animasyonlu hâli: WhatsApp durum / Instagram hikâye için dikey video (1080×1920, 30 fps, 12 sn).
// Kartın bölümleri sırayla gelir; ardından parlama, QR tarama ve site düğmesine tıklama vurgusu.
export const VIDEO = { w: 1080, h: 1920, fps: 30, sure: 360 } as const;

const TELEFON = "0535 721 21 90";
const SITE = "www.kombi724ankara.com";
const KART_X = 40;
const KART_Y = 530;
const S = 1000 / KART.w; // kartın videodaki ölçeği
const KART_BASLANGIC = 30;
const ICERIK_BASLANGIC = 40;

const sinirla = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const useYay = (gecikme: number, damping = 15) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - gecikme, fps, config: { damping, stiffness: 120, mass: 0.8 } });
};

const Zemin: React.FC = () => {
  const f = useCurrentFrame();
  const x1 = 22 + 8 * Math.sin(f / 55);
  const y1 = 18 + 5 * Math.cos(f / 70);
  const x2 = 82 + 6 * Math.cos(f / 60);
  const y2 = 84 + 5 * Math.sin(f / 50);
  return (
    <AbsoluteFill
      style={{
        background: [
          `radial-gradient(620px 520px at ${x1}% ${y1}%, rgba(58, 110, 165, 0.55), rgba(58, 110, 165, 0) 100%)`,
          `radial-gradient(680px 560px at ${x2}% ${y2}%, rgba(210, 64, 28, 0.5), rgba(210, 64, 28, 0) 100%)`,
          `linear-gradient(180deg, ${RENK.navy2} 0%, ${RENK.navy} 55%, #071a33 100%)`,
        ].join(", "),
      }}
    />
  );
};

const LogoAcilis: React.FC = () => {
  const f = useCurrentFrame();
  const yay = interpolate(f, [0, 26], [0, 1], { ...sinirla, easing: Easing.out(Easing.cubic) });
  const alev = useYay(8, 11);
  const boyut = 132;
  return (
    <div style={{ position: "absolute", left: (VIDEO.w - boyut) / 2, top: 156, width: boyut, height: boyut }}>
      <svg width={boyut} height={boyut} viewBox="0 0 64 64" style={{ display: "block", overflow: "visible" }}>
        <rect width={64} height={64} rx={15} fill={RENK.navy} stroke="rgba(255,255,255,0.18)" strokeWidth={0.8} opacity={interpolate(f, [0, 10], [0, 1], sinirla)} />
        <path
          d={LOGO_YAY}
          pathLength={1}
          fill="none"
          stroke={RENK.ember}
          strokeWidth={4.6}
          strokeLinecap="round"
          strokeDasharray="1 1"
          strokeDashoffset={1 - yay}
        />
        <g style={{ transformOrigin: "32px 34px", transform: `scale(${alev})` }}>
          <path d={LOGO_ALEV} fill="#ffffff" fillRule="evenodd" />
        </g>
      </svg>
    </div>
  );
};

const Slogan: React.FC = () => {
  const a = useYay(12);
  const b = useYay(20);
  const satir = (p: number): React.CSSProperties => ({
    opacity: interpolate(p, [0, 0.4], [0, 1], sinirla),
    transform: `translateY(${(1 - p) * 30}px)`,
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 322,
        textAlign: "center",
        fontWeight: 800,
        fontSize: 62,
        lineHeight: 1.08,
        letterSpacing: 0.5,
        color: RENK.paper,
      }}
    >
      <div style={satir(a)}>GÜVENİLİR SERVİS,</div>
      <div style={{ ...satir(b), color: RENK.emberOnNavy }}>KALİTELİ HİZMET</div>
    </div>
  );
};

// Kartın üzerindeki efektler (kart koordinatı + taşma payı; kartla birlikte ölçeklenir)
const KartEfektleri: React.FC = () => {
  const f = useCurrentFrame();
  // Parlama
  const parlama = interpolate(f, [150, 196], [-0.5, 1.5], { ...sinirla, easing: Easing.inOut(Easing.cubic) });
  // QR tarama: aşağı ve yukarı
  const tarama = interpolate(f, [236, 266, 296], [0, 1, 0], { ...sinirla, easing: Easing.inOut(Easing.sin) });
  const taramaGorunur = interpolate(f, [232, 240, 292, 300], [0, 1, 1, 0], sinirla);
  // Kart üzerindeki site düğmesine tıklama halkası
  const halka = interpolate(f, [272, 300], [0, 1], sinirla);
  const qr = { x: TASMA + 39, y: TASMA + 403, w: 108 };
  const imlec = { x: TASMA + 802, y: TASMA + 474.5 };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: -100,
          bottom: -100,
          width: 260,
          left: TUVAL.w * parlama - 130,
          transform: "rotate(18deg)",
          background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)",
          mixBlendMode: "screen",
        }}
      />
      <div style={{ position: "absolute", left: qr.x - 4, width: qr.w + 8, top: qr.y, height: qr.w, opacity: taramaGorunur, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: qr.w * tarama - 18,
            height: 18,
            background: "linear-gradient(180deg, rgba(255,138,92,0) 0%, rgba(255,138,92,0.35) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: qr.w * tarama - 1.5,
            height: 3,
            borderRadius: 2,
            backgroundColor: RENK.ember,
            boxShadow: `0 0 8px ${RENK.emberOnNavy}`,
          }}
        />
      </div>
      {[0, 0.35].map((gec) => {
        const p = Math.max(0, Math.min(1, (halka - gec) / (1 - gec)));
        return (
          <div
            key={gec}
            style={{
              position: "absolute",
              left: imlec.x - 40 * p,
              top: imlec.y - 40 * p,
              width: 80 * p,
              height: 80 * p,
              borderRadius: "50%",
              border: `3px solid rgba(255, 255, 255, ${0.9 * (1 - p)})`,
              opacity: halka > 0 && halka < 1 ? 1 : 0,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Kart: React.FC = () => {
  const f = useCurrentFrame();
  const giris = useYay(KART_BASLANGIC, 18);
  const salinim = f > 60 ? Math.sin((f - 60) / 38) * 6 : 0;
  return (
    <div style={{ position: "absolute", left: KART_X, top: KART_Y, width: KART.w * S, height: KART.h * S, perspective: 1600 }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 3 * MM * S,
          overflow: "hidden",
          position: "relative",
          opacity: interpolate(f, [KART_BASLANGIC, KART_BASLANGIC + 10], [0, 1], sinirla),
          transform: `translateY(${(1 - giris) * 140 + salinim}px) rotateX(${(1 - giris) * 32}deg) scale(${0.84 + 0.16 * giris})`,
          boxShadow: "0 40px 80px rgba(0, 0, 0, 0.45), 0 10px 24px rgba(0, 0, 0, 0.3)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -TASMA * S,
            top: -TASMA * S,
            width: TUVAL.w,
            height: TUVAL.h,
            transform: `scale(${S})`,
            transformOrigin: "0 0",
          }}
        >
          <AnimasyonBaglami.Provider value={{ aktif: true, baslangic: ICERIK_BASLANGIC }}>
            <Kartvizit />
          </AnimasyonBaglami.Provider>
          <KartEfektleri />
        </div>
      </div>
    </div>
  );
};

const AltBilgi: React.FC = () => {
  const f = useCurrentFrame();
  const a = useYay(160);
  const b = useYay(172);
  const c = useYay(184);
  const d = useYay(196);
  const gel = (p: number, uzaklik = 40): React.CSSProperties => ({
    opacity: interpolate(p, [0, 0.4], [0, 1], sinirla),
    transform: `translateY(${(1 - p) * uzaklik}px)`,
  });
  // İmleç site düğmesine gelir ve tıklar
  const imlecYol = interpolate(f, [205, 230], [0, 1], { ...sinirla, easing: Easing.out(Easing.cubic) });
  const basma = interpolate(f, [232, 236, 242], [1, 0.86, 1], sinirla);
  const halka = interpolate(f, [233, 262], [0, 1], sinirla);
  const nabiz = f > 236 ? 0.5 + 0.5 * Math.sin((f - 236) / 9) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1256 }}>
      <div style={{ ...gel(a), textAlign: "center", color: RENK.paper, fontSize: 40, fontWeight: 700, letterSpacing: 0.3 }}>
        Servis talebiniz için <span style={{ color: RENK.emberOnNavy, fontWeight: 800 }}>QR kodu okutun</span>
      </div>
      <div style={{ ...gel(b), marginTop: 44, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            background: "linear-gradient(160deg, #3be27c 0%, #25d366 55%, #12a150 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 24px rgba(37, 211, 102, 0.35)",
          }}
        >
          <Ikon ad="whatsapp" boyut={54} renk={RENK.paper} />
        </div>
        <div style={{ fontSize: 86, fontWeight: 800, fontStretch: "108%", color: RENK.paper, letterSpacing: 0.5, lineHeight: 1 }}>{TELEFON}</div>
      </div>
      <div style={{ ...gel(c), marginTop: 44, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", transform: `scale(${basma})` }}>
          <div
            style={{
              height: 100,
              borderRadius: 50,
              padding: "0 46px 0 12px",
              display: "flex",
              alignItems: "center",
              gap: 22,
              background: `linear-gradient(90deg, ${RENK.ember} 0%, #ef6a35 55%, ${RENK.emberOnNavy} 100%)`,
              boxShadow: `0 0 0 4px rgba(255,255,255,${0.18 + 0.25 * nabiz}), 0 16px ${36 + 20 * nabiz}px rgba(210, 64, 28, ${0.45 + 0.25 * nabiz})`,
              color: RENK.paper,
            }}
          >
            <div style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: RENK.paper, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ikon ad="globe" boyut={46} renk={RENK.ember} kalinlik={2.1} />
            </div>
            <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: 0.2, whiteSpace: "nowrap" }}>{SITE}</div>
          </div>
          {[0, 0.3].map((gec) => {
            const p = Math.max(0, Math.min(1, (halka - gec) / (1 - gec)));
            return (
              <div
                key={gec}
                style={{
                  position: "absolute",
                  right: 26 - 70 * p,
                  top: 64 - 70 * p,
                  width: 140 * p,
                  height: 140 * p,
                  borderRadius: "50%",
                  border: `4px solid rgba(255,255,255,${0.9 * (1 - p)})`,
                  opacity: halka > 0 && halka < 1 ? 1 : 0,
                }}
              />
            );
          })}
          <svg
            width={64}
            height={64}
            viewBox="0 0 26 26"
            style={{
              position: "absolute",
              right: -30 - 220 * (1 - imlecYol),
              top: 52 + 260 * (1 - imlecYol),
              opacity: imlecYol,
              overflow: "visible",
              transform: `scale(${basma})`,
            }}
          >
            <path
              d="M7 5.6v17.2l4.5-4.1 3.1 6.9 3.4-1.5-3-6.8 6.1-.3Z"
              fill={RENK.paper}
              stroke={RENK.navy}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <div
        style={{
          ...gel(d),
          marginTop: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          color: RENK.mutedOnNavy,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 0.4,
          lineHeight: 1.3,
          textAlign: "left",
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 27,
            backgroundColor: RENK.ember,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
          }}
        >
          <Ikon ad="pin" boyut={32} renk={RENK.paper} kalinlik={2.2} />
        </div>
        <div>
          AŞIKPAŞA CADDESİ NO:143/C · OSMANGAZİ MAHALLESİ
          <br />
          <span style={{ color: RENK.paper }}>KEÇİÖREN / ANKARA</span>
        </div>
      </div>
    </div>
  );
};

export const KartvizitVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: YAZI_TIPI, overflow: "hidden" }}>
      <Zemin />
      <LogoAcilis />
      <Slogan />
      <Kart />
      <AltBilgi />
    </AbsoluteFill>
  );
};
