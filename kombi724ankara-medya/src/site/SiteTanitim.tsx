import QRCode from "qrcode";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { YAZI_TIPI } from "../fonts";
import { Ikon, LOGO_ALEV, LOGO_YAY } from "../Ikon";
import { RENK } from "../marka";

// Yeni internet sitesinin tanıtımı: WhatsApp durumu / Instagram hikâye için dikey video (1080×1920, 30 fps, 30 sn).
// Ekran görüntüleri scripts/site-goruntu.cjs ile sitenin telefon görünümünden alınır (public/site-video/).
// WhatsApp durumunda üstte ~230 px (isim, ilerleme çubuğu) ve altta ~200 px (yanıt alanı) kapanır; içerik bu aralıkta tutulur.
export const SITE_VIDEO = { w: 1080, h: 1920, fps: 30, sure: 900 } as const;

const SITE = "kombi724ankara.com";
const TELEFON = "0535 721 21 90";
const sinirla = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Telefon çerçevesi ve ekranı (ekran görüntüleri 780×1688 piksel = 390×844 CSS pikseli, 2x)
const EKRAN_W = 520;
const DURUM = 44; // telefonun saat/çentik şeridi
const OLCEK = EKRAN_W / 780;
const EKRAN_H = Math.round(1688 * OLCEK); // 1169
const CERCEVE = 18;
const TEL_W = EKRAN_W + CERCEVE * 2;
const TEL_H = EKRAN_H + DURUM + CERCEVE * 2;
const TEL_X = (SITE_VIDEO.w - TEL_W) / 2;
const TEL_Y = 500;

type Sahne = { bas: number; son: number; baslik: string; alt: string; ikon: Parameters<typeof Ikon>[0]["ad"] };
const SAHNELER: Sahne[] = [
  { bas: 70, son: 250, baslik: "Ankara’da kombi servisi artık bir dokunuş uzağınızda", alt: "9 ilçe · tüm marka ve modeller", ikon: "pin" },
  { bas: 250, son: 370, baslik: "Arızayı tahminle değil, ölçerek buluyoruz", alt: "Ücret işlemden önce, karar sizin", ikon: "gear" },
  { bas: 370, son: 500, baslik: "Online servis kaydı", alt: "İlçe, mahalle, marka ve model listeden seçilir", ikon: "calendar" },
  { bas: 500, son: 620, baslik: "Fiyat teklifini WhatsApp’tan alın", alt: "Formu doldurun, mesajınız hazır açılsın", ikon: "whatsapp" },
  { bas: 620, son: 740, baslik: "Petek temizliği: ilaçsız, petekler sökülmeden", alt: "Banyodan bağlanır, evde kir olmaz", ikon: "radiator" },
  { bas: 740, son: 815, baslik: "Sahadan gerçek kareler", alt: "Ekibimizin servis fotoğrafları", ikon: "check" },
];

const Zemin: React.FC = () => {
  const f = useCurrentFrame();
  const x1 = 20 + 9 * Math.sin(f / 60);
  const y1 = 16 + 5 * Math.cos(f / 75);
  const x2 = 84 + 6 * Math.cos(f / 65);
  const y2 = 80 + 6 * Math.sin(f / 55);
  return (
    <AbsoluteFill
      style={{
        background: [
          `radial-gradient(640px 560px at ${x1}% ${y1}%, rgba(58, 110, 165, 0.5), rgba(58, 110, 165, 0) 100%)`,
          `radial-gradient(700px 620px at ${x2}% ${y2}%, rgba(224, 52, 0, 0.45), rgba(224, 52, 0, 0) 100%)`,
          `linear-gradient(180deg, ${RENK.navy2} 0%, ${RENK.navy} 55%, #071a33 100%)`,
        ].join(", "),
      }}
    />
  );
};

const Logo: React.FC<{ boyut: number; gecikme?: number }> = ({ boyut, gecikme = 0 }) => {
  const f = useCurrentFrame() - gecikme;
  const { fps } = useVideoConfig();
  const yay = interpolate(f, [0, 24], [0, 1], { ...sinirla, easing: Easing.out(Easing.cubic) });
  const alev = spring({ frame: f - 8, fps, config: { damping: 11, stiffness: 120, mass: 0.8 } });
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 64 64" style={{ display: "block", overflow: "visible" }}>
      <rect width={64} height={64} rx={15} fill={RENK.navy} stroke="rgba(255,255,255,0.2)" strokeWidth={0.8} />
      <path d={LOGO_YAY} pathLength={1} fill="none" stroke={RENK.ember} strokeWidth={4.6} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - yay} />
      <g style={{ transformOrigin: "32px 34px", transform: `scale(${alev})` }}>
        <path d={LOGO_ALEV} fill="#ffffff" fillRule="evenodd" />
      </g>
    </svg>
  );
};

const Marka: React.FC<{ boyut: number }> = ({ boyut }) => (
  <div style={{ display: "flex", alignItems: "center", gap: boyut * 0.28 }}>
    <Logo boyut={boyut} />
    <div style={{ lineHeight: 1 }}>
      <div style={{ fontWeight: 800, fontStretch: "125%", fontSize: boyut * 0.5, color: RENK.paper, letterSpacing: 1 }}>KOMBİ 7/24</div>
      <div style={{ fontWeight: 700, fontSize: boyut * 0.27, color: RENK.emberOnNavy, letterSpacing: boyut * 0.11, marginTop: boyut * 0.08 }}>ANKARA</div>
    </div>
  </div>
);

// Açılış: logo ve "yeni sitemiz yayında"
const Acilis: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const giris = spring({ frame: f - 6, fps, config: { damping: 16 } });
  const cikis = interpolate(f, [58, 76], [1, 0], sinirla);
  const yukari = interpolate(f, [58, 76], [0, -60], { ...sinirla, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 250, opacity: cikis, transform: `translateY(${yukari}px)` }}>
      <div style={{ transform: `scale(${0.8 + 0.2 * giris})`, opacity: giris }}>
        <Marka boyut={110} />
      </div>
      <div
        style={{
          marginTop: 34,
          fontSize: 54,
          fontWeight: 800,
          color: RENK.paper,
          textAlign: "center",
          opacity: interpolate(f, [16, 30], [0, 1], sinirla),
          transform: `translateY(${interpolate(f, [16, 30], [24, 0], { ...sinirla, easing: Easing.out(Easing.cubic) })}px)`,
        }}
      >
        Yeni internet sitemiz yayında
      </div>
    </AbsoluteFill>
  );
};

// Üst başlık: sahneye göre değişir
const Baslik: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {SAHNELER.map((s) => {
        if (f < s.bas - 2 || f > s.son + 2) return null;
        const g = interpolate(f, [s.bas, s.bas + 14], [0, 1], { ...sinirla, easing: Easing.out(Easing.cubic) });
        const c = interpolate(f, [s.son - 12, s.son], [1, 0], sinirla);
        const o = Math.min(g, c);
        return (
          <div key={s.bas} style={{ position: "absolute", left: 70, right: 70, top: 248, opacity: o, transform: `translateY(${(1 - g) * 26}px)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: RENK.ember, display: "grid", placeItems: "center" }}>
                <Ikon ad={s.ikon} boyut={30} renk="#ffffff" />
              </div>
              <div style={{ fontSize: 30, fontWeight: 600, color: RENK.mutedOnNavy }}>{s.alt}</div>
            </div>
            <div style={{ fontSize: s.baslik.length > 40 ? 52 : 60, lineHeight: 1.08, fontWeight: 800, color: RENK.paper, letterSpacing: -0.5 }}>{s.baslik}</div>
          </div>
        );
      })}
    </>
  );
};

// Telefon içindeki ekranlar: yatay kaydırarak geçiş
type Ekran = { dosya: string; bas: number; kaydir?: number; vurgular?: [number, number][] };
const EKRANLAR: Ekran[] = [
  { dosya: "ana-uzun", bas: 0, kaydir: 2650 }, // CSS pikseli cinsinden aşağı kaydırma
  { dosya: "olcum", bas: 250 },
  { dosya: "servis-form", bas: 370, vurgular: [[0.339, 392], [0.455, 412], [0.725, 432], [0.84, 452]] },
  { dosya: "teklif", bas: 500, vurgular: [[0.42, 522], [0.54, 540], [0.661, 558], [0.781, 576]] },
  { dosya: "petek-adimlar", bas: 620 },
  { dosya: "petek-kir", bas: 680 },
  { dosya: "galeri", bas: 740 },
];

const Vurgu: React.FC<{ y: number; bas: number }> = ({ y, bas }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [bas, bas + 16], [0, 1], { ...sinirla, easing: Easing.out(Easing.cubic) });
  const sonuk = interpolate(f, [bas + 16, bas + 40], [1, 0], sinirla);
  if (f < bas) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        top: EKRAN_H * y - 40,
        height: 80,
        borderRadius: 16,
        border: `4px solid ${RENK.ember}`,
        boxShadow: `0 0 0 ${10 * p}px rgba(224, 52, 0, ${0.25 * sonuk})`,
        opacity: p * (0.35 + 0.65 * sonuk),
      }}
    />
  );
};

const TelefonEkrani: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", inset: CERCEVE, borderRadius: 52, overflow: "hidden", background: "#fff" }}>
      {EKRANLAR.map((e, i) => {
        const sonraki = EKRANLAR[i + 1]?.bas ?? 10000;
        if (f < e.bas - 1 || f > sonraki + 20) return null;
        const gir = i === 0 ? 1 : spring({ frame: f - e.bas, fps, config: { damping: 20, stiffness: 110 } });
        const cik = spring({ frame: f - sonraki, fps, config: { damping: 20, stiffness: 110 } });
        const x = (1 - gir) * EKRAN_W - cik * EKRAN_W * 0.35;
        const kaydir = e.kaydir ? interpolate(f, [e.bas + 40, sonraki - 10], [0, e.kaydir * 2 * OLCEK], { ...sinirla, easing: Easing.inOut(Easing.cubic) }) : 0;
        return (
          <div key={e.dosya} style={{ position: "absolute", left: 0, right: 0, top: DURUM, bottom: 0, overflow: "hidden", transform: `translateX(${x}px)`, filter: `brightness(${1 - cik * 0.35})` }}>
            <Img src={staticFile(`site-video/${e.dosya}.png`)} style={{ position: "absolute", left: 0, top: -kaydir, width: EKRAN_W }} />
            {e.vurgular?.map(([y, b]) => <Vurgu key={b} y={y} bas={b} />)}
          </div>
        );
      })}
    </div>
  );
};

const Telefon: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gir = spring({ frame: f - 52, fps, config: { damping: 17, stiffness: 90 } });
  const cik = interpolate(f, [808, 830], [0, 1], { ...sinirla, easing: Easing.in(Easing.cubic) });
  const y = (1 - gir) * 1400 + cik * 1700;
  const egim = (1 - gir) * 8;
  return (
    <div
      style={{
        position: "absolute",
        left: TEL_X,
        top: TEL_Y,
        width: TEL_W,
        height: TEL_H,
        borderRadius: 70,
        background: "linear-gradient(160deg, #2a3446, #0c1220 60%)",
        boxShadow: "0 50px 120px -30px rgba(0,0,0,0.75), inset 0 0 0 2px rgba(255,255,255,0.12)",
        transform: `translateY(${y}px) rotate(${egim}deg)`,
      }}
    >
      <TelefonEkrani />
      <div style={{ position: "absolute", top: CERCEVE + 9, left: "50%", width: 120, height: 30, marginLeft: -60, borderRadius: 15, background: "#05080f" }} />
      <div style={{ position: "absolute", top: CERCEVE + 10, left: CERCEVE + 36, fontSize: 22, fontWeight: 700, color: "#0b2545" }}>9:41</div>
    </div>
  );
};

// Kapanış: site adresi, WhatsApp hattı ve QR
const Qr: React.FC<{ boyut: number }> = ({ boyut }) => {
  const qr = QRCode.create(`https://${SITE}/`, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const kare: React.ReactNode[] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.get(x, y)) kare.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} />);
  return (
    <svg width={boyut} height={boyut} viewBox={`-2 -2 ${n + 4} ${n + 4}`} style={{ display: "block", background: "#fff", borderRadius: 18 }}>
      <g fill={RENK.navy}>{kare}</g>
    </svg>
  );
};

const Kapanis: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bas = 822;
  if (f < bas - 2) return null;
  const a = spring({ frame: f - bas, fps, config: { damping: 15 } });
  const b = spring({ frame: f - bas - 8, fps, config: { damping: 15 } });
  const c = spring({ frame: f - bas - 16, fps, config: { damping: 15 } });
  const gel = (p: number): React.CSSProperties => ({ opacity: p, transform: `translateY(${(1 - p) * 40}px)` });
  const nabiz = 1 + 0.03 * Math.sin((f - bas) / 4) * interpolate(f, [bas + 30, bas + 40], [0, 1], sinirla);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 560 }}>
      <div style={gel(a)}>
        <Marka boyut={104} />
      </div>
      <div style={{ ...gel(b), marginTop: 60, textAlign: "center" }}>
        <div style={{ fontSize: 34, fontWeight: 600, color: RENK.mutedOnNavy }}>Yeni sitemizi ziyaret edin</div>
        <div style={{ fontSize: 76, fontWeight: 800, color: RENK.paper, marginTop: 10, letterSpacing: -1 }}>{SITE}</div>
      </div>
      <div style={{ ...gel(c), marginTop: 50, display: "flex", alignItems: "center", gap: 44 }}>
        <Qr boyut={250} />
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "22px 30px",
              borderRadius: 26,
              background: "#0e7a3e",
              transform: `scale(${nabiz})`,
              boxShadow: "0 20px 50px -20px rgba(14,122,62,0.8)",
            }}
          >
            <Ikon ad="whatsapp" boyut={58} renk="#ffffff" />
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: "rgba(255,255,255,0.85)" }}>WhatsApp’tan arayın · yazın</div>
              <div style={{ fontSize: 48, fontWeight: 800, color: "#fff" }}>{TELEFON}</div>
            </div>
          </div>
          <div style={{ marginTop: 18, fontSize: 28, fontWeight: 600, color: RENK.mutedOnNavy }}>7/24 servis talebi · Keçiören merkezli</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SiteTanitim: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: YAZI_TIPI, color: RENK.paper }}>
      <Zemin />
      <Acilis />
      <Baslik />
      <Telefon />
      <Kapanis />
    </AbsoluteFill>
  );
};
