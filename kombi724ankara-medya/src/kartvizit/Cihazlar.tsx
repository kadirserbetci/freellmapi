import { YAZI_TIPI } from "../fonts";

// Kartvizitteki beş cihazın vektör çizimleri (100×100 kutu); dekupe fotoğraf yokken açık renkli kutularda kullanılır.
// Sitenin renkleriyle; parlak gövde, krom ayrıntı, ışıklı ekran. Marka, logo veya yazı içermez
// (ekrandaki sıcaklık ve süre dışında).

const EKRAN_YESIL = "#6ff7c8";
const EKRAN_MAVI = "#7cc8ff";
const EKRAN_AMBER = "#ffb020";

// Gradyan ve filtreler belge genelinde bir kez tanımlanır; çizimler url(#...) ile kullanır.
export const CihazTanimlari: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
    <defs>
      <radialGradient id="kvGolge">
        <stop offset="0" stopColor="#000" stopOpacity={0.6} />
        <stop offset="1" stopColor="#000" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="kvGovde" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.6" stopColor="#eef2f7" />
        <stop offset="1" stopColor="#cdd7e3" />
      </linearGradient>
      <linearGradient id="kvGovdeYan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#0b2545" stopOpacity={0.06} />
        <stop offset="0.25" stopColor="#0b2545" stopOpacity={0} />
        <stop offset="0.72" stopColor="#0b2545" stopOpacity={0} />
        <stop offset="1" stopColor="#0b2545" stopOpacity={0.2} />
      </linearGradient>
      <linearGradient id="kvKrom" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.35" stopColor="#b9c5d3" />
        <stop offset="0.55" stopColor="#f6f8fb" />
        <stop offset="1" stopColor="#7f93ab" />
      </linearGradient>
      <linearGradient id="kvCelik" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#c9d3de" />
        <stop offset="0.18" stopColor="#f4f7fa" />
        <stop offset="0.45" stopColor="#d5dde7" />
        <stop offset="0.7" stopColor="#f8fafc" />
        <stop offset="1" stopColor="#aab8c8" />
      </linearGradient>
      <linearGradient id="kvCelikKapak" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4f7fa" />
        <stop offset="1" stopColor="#b9c5d3" />
      </linearGradient>
      <linearGradient id="kvPanelAcik" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f6f8fb" />
        <stop offset="1" stopColor="#dce4ed" />
      </linearGradient>
      <linearGradient id="kvLacivert" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#24497a" />
        <stop offset="1" stopColor="#0b2545" />
      </linearGradient>
      <linearGradient id="kvIc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a5476" />
        <stop offset="1" stopColor="#14243a" />
      </linearGradient>
      <radialGradient id="kvSu" cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#9be3ff" />
        <stop offset="0.45" stopColor="#3b9be8" />
        <stop offset="1" stopColor="#123f86" />
      </radialGradient>
      <radialGradient id="kvFirinIc" cx="0.5" cy="0.18" r="0.9">
        <stop offset="0" stopColor="#ffe9a8" />
        <stop offset="0.28" stopColor="#ffa040" />
        <stop offset="0.66" stopColor="#d4481a" />
        <stop offset="1" stopColor="#521806" />
      </radialGradient>
      <linearGradient id="kvKizarmis" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffc46a" />
        <stop offset="0.4" stopColor="#d9782a" />
        <stop offset="1" stopColor="#7a2e0c" />
      </linearGradient>
      <linearGradient id="kvKor" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ff9a6a" />
        <stop offset="1" stopColor="#c8381a" />
      </linearGradient>
      <linearGradient id="kvAlev" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffd166" />
        <stop offset="1" stopColor="#ff5a1f" />
      </linearGradient>
      <filter id="kvParlama" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.3" />
      </filter>
      <clipPath id="kvCamKirp">
        <circle cx={50} cy={57} r={18.5} />
      </clipPath>
    </defs>
  </svg>
);

const Cizim: React.FC<{ boyut: number; children: React.ReactNode }> = ({ boyut, children }) => (
  <svg width={boyut} height={boyut} viewBox="0 0 100 100" style={{ display: "block", fontFamily: YAZI_TIPI, overflow: "visible" }}>
    {children}
  </svg>
);

const Golge: React.FC<{ cx?: number; rx: number }> = ({ cx = 50, rx }) => (
  <ellipse cx={cx} cy={94.5} rx={rx} ry={4.6} fill="url(#kvGolge)" />
);

// Işıklı ekran yazısı: altta bulanık bir kopya, üstte keskin yazı
const EkranYazisi: React.FC<{ x: number; y: number; boyut: number; renk: string; children: string }> = ({
  x,
  y,
  boyut,
  renk,
  children,
}) => (
  <>
    <text x={x} y={y} fontSize={boyut} fontWeight={800} textAnchor="middle" fill={renk} filter="url(#kvParlama)" opacity={0.9}>
      {children}
    </text>
    <text x={x} y={y} fontSize={boyut} fontWeight={800} textAnchor="middle" fill={renk}>
      {children}
    </text>
  </>
);

const Led: React.FC<{ cx: number; cy: number; renk: string; r?: number }> = ({ cx, cy, renk, r = 1.5 }) => (
  <>
    <circle cx={cx} cy={cy} r={r * 2.4} fill={renk} opacity={0.35} filter="url(#kvParlama)" />
    <circle cx={cx} cy={cy} r={r} fill={renk} />
  </>
);

// ---------------------------------------------------------------- kombi

export const Kombi: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={32} />
    <rect x={43} y={0} width={14} height={9} rx={2} fill="url(#kvKrom)" />
    <rect x={40.5} y={6.4} width={19} height={3.4} rx={1.4} fill="#9fb0c4" />
    <rect x={21} y={8} width={58} height={77} rx={10} fill="url(#kvGovde)" stroke="#0b2545" strokeOpacity={0.2} strokeWidth={1} />
    <rect x={21} y={8} width={58} height={77} rx={10} fill="url(#kvGovdeYan)" />
    <path d="M28 13h19c-6 6-10 14-12 25h-7.5a3 3 0 0 1-3-3V16a3 3 0 0 1 3.5-3Z" fill="#ffffff" opacity={0.8} />
    <rect x={43} y={18} width={14} height={2.6} rx={1.3} fill="#c3cdda" />
    <rect x={27} y={46} width={46} height={1.6} rx={0.8} fill="#c3cdda" />
    <path d="M21 52h58v23a10 10 0 0 1-10 10H31a10 10 0 0 1-10-10Z" fill="url(#kvLacivert)" />
    <rect x={28} y={55.5} width={44} height={15.5} rx={3.5} fill="#051226" stroke="#2b558a" strokeWidth={0.8} />
    <g transform="translate(36 63.4) scale(0.5)">
      <path d="M0 6c-4 0-6-3-4-8 1 2 2 2 2 1 0-3 1-5 3-8 0 4 4 6 4 10 0 3-2 5-5 5Z" fill="#ff7a2e" filter="url(#kvParlama)" />
      <path d="M0 6c-4 0-6-3-4-8 1 2 2 2 2 1 0-3 1-5 3-8 0 4 4 6 4 10 0 3-2 5-5 5Z" fill="url(#kvAlev)" />
    </g>
    <EkranYazisi x={55.5} y={67.4} boyut={9.4} renk={EKRAN_YESIL}>
      42°C
    </EkranYazisi>
    <circle cx={32.5} cy={78} r={3} fill="url(#kvKrom)" stroke="#0b2545" strokeOpacity={0.3} strokeWidth={0.5} />
    <circle cx={67.5} cy={78} r={3} fill="url(#kvKrom)" stroke="#0b2545" strokeOpacity={0.3} strokeWidth={0.5} />
    <Led cx={50} cy={78} renk="#3ddc84" />
    {["#e2481f", "#ff8a4c", "#f2b632", "#3b82c4", "#8aa0ba"].map((c, i) => (
      <g key={c}>
        <rect x={29.6 + i * 9.2} y={85} width={4.6} height={10} rx={1} fill={c} />
        <rect x={28.2 + i * 9.2} y={89} width={7.4} height={3.6} rx={1} fill="url(#kvKrom)" />
      </g>
    ))}
  </Cizim>
);

// ---------------------------------------------------------------- çamaşır makinesi

export const CamasirMakinesi: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={37} />
    <rect x={15} y={4} width={70} height={89} rx={7} fill="url(#kvGovde)" stroke="#0b2545" strokeOpacity={0.2} strokeWidth={1} />
    <rect x={15} y={4} width={70} height={89} rx={7} fill="url(#kvGovdeYan)" />
    <path d="M15.5 11a6.5 6.5 0 0 1 6.5-6.5h56a6.5 6.5 0 0 1 6.5 6.5v11H15.5Z" fill="url(#kvPanelAcik)" />
    <path d="M15.5 22h69" stroke="#b8c6d6" strokeWidth={1} />
    <rect x={19.5} y={8.4} width={18} height={10} rx={2} fill="#ffffff" stroke="#b8c6d6" strokeWidth={0.8} />
    <rect x={22.5} y={12.4} width={12} height={2} rx={1} fill="#9fb0c4" />
    <rect x={41.5} y={8.8} width={21} height={9.4} rx={2} fill="#051226" />
    <EkranYazisi x={52} y={15.7} boyut={6.4} renk={EKRAN_YESIL}>
      1:20
    </EkranYazisi>
    <circle cx={74} cy={13.4} r={6.2} fill="url(#kvKrom)" stroke="#7f93ab" strokeWidth={0.6} />
    <circle cx={74} cy={13.4} r={3.8} fill="#f4f7fa" />
    <path d="M74 13.4 71.4 10.8" stroke="#d2401c" strokeWidth={1.5} strokeLinecap="round" />
    <circle cx={50} cy={57} r={28.5} fill="#e4eaf1" />
    <circle cx={50} cy={57} r={25.5} fill="url(#kvKrom)" stroke="#7f93ab" strokeWidth={0.6} />
    <circle cx={50} cy={57} r={20.8} fill="#1a2b40" />
    <circle cx={50} cy={57} r={18.5} fill="url(#kvSu)" />
    <g clipPath="url(#kvCamKirp)">
      <path d="M30 61c5-4 10 4 20 0s15-4 20 0v20H30Z" fill="#0f4a99" opacity={0.6} />
      <path d="M35 67c3-6.5 11-6.5 14-1.2-3.4 4.4-10 5-14 1.2Z" fill="#e2481f" />
      <path d="M49.5 69c4.4-5.4 12-4.4 14 1-4.4 3.4-10 3.4-14-1Z" fill="#f2b632" />
      <path d="M38 73.5c4.6-2.4 10-2.2 13 1-4.4 2.4-9 2.2-13-1Z" fill="#ffffff" />
      <path d="M53 50c3.6-2 8-1 9.6 2.2-3.6 1.6-7.4 1-9.6-2.2Z" fill="#7fd6a3" opacity={0.85} />
      {[
        [41, 52, 1.6],
        [45, 47, 1.1],
        [60, 60, 1.4],
        [57, 45, 0.9],
        [44, 60, 1],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#ffffff" opacity={0.75} />
      ))}
    </g>
    <path d="M36.5 47a17 17 0 0 1 12.5-7.4" stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.65} strokeLinecap="round" />
    <rect x={76.4} y={51.5} width={4.2} height={11} rx={2.1} fill="url(#kvKrom)" stroke="#7f93ab" strokeWidth={0.5} />
    <rect x={20} y={87.4} width={60} height={2.6} rx={1.3} fill="#c3cdda" />
  </Cizim>
);

// ---------------------------------------------------------------- bulaşık makinesi (kapağı açık)

const TABAK_RENK = ["#e2481f", "#3b82c4", "#f2b632", "#2f8f5b", "#e2481f", "#3b82c4"];

export const BulasikMakinesi: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={42} />
    <rect x={14} y={3} width={72} height={70} rx={6} fill="url(#kvCelik)" stroke="#0b2545" strokeOpacity={0.22} strokeWidth={1} />
    <path d="M14.5 9a5.5 5.5 0 0 1 5.5-5.5h60a5.5 5.5 0 0 1 5.5 5.5v5.4h-71Z" fill="url(#kvLacivert)" />
    <rect x={40} y={5.2} width={20} height={7.2} rx={1.5} fill="#051226" />
    <EkranYazisi x={50} y={10.9} boyut={5.6} renk={EKRAN_MAVI}>
      2:45
    </EkranYazisi>
    <Led cx={21.5} cy={8.8} renk="#3ddc84" r={1.2} />
    <circle cx={27} cy={8.8} r={1.2} fill="#9fb0c4" />
    <Led cx={73} cy={8.8} renk={EKRAN_MAVI} r={1.2} />
    <circle cx={78.5} cy={8.8} r={1.2} fill="#9fb0c4" />
    {/* iç hazne */}
    <rect x={19} y={17} width={62} height={53} rx={3} fill="url(#kvIc)" />
    <path d="M19 17l6 5h50l6-5" fill="none" stroke="#5a7398" strokeWidth={0.8} />
    {/* üst sepet: bardak ve kupalar */}
    <path d="M26.5 39.5l1.6-13h7.2l1.6 13Z" fill="#9ee6ff" opacity={0.6} stroke="#e0f8ff" strokeWidth={0.7} />
    <path d="M29 28.5v8" stroke="#ffffff" strokeWidth={0.9} opacity={0.7} strokeLinecap="round" />
    <rect x={39.5} y={29.5} width={8.6} height={10} rx={1.8} fill="#e2481f" />
    <path d="M48.1 32h1.6a2.1 2.1 0 0 1 0 4.2h-1.6" stroke="#e2481f" strokeWidth={1.3} fill="none" />
    <rect x={52.5} y={30.5} width={8.6} height={9} rx={1.8} fill="#f2b632" />
    <path d="M61.1 32.8h1.6a2.1 2.1 0 0 1 0 4.2h-1.6" stroke="#f2b632" strokeWidth={1.3} fill="none" />
    <path d="M65.5 39.5l1.6-12h6.4l1.6 12Z" fill="#9ee6ff" opacity={0.6} stroke="#e0f8ff" strokeWidth={0.7} />
    <path d="M22.5 40.2h55" stroke="#c3cdda" strokeWidth={1.6} strokeLinecap="round" />
    {/* alt sepet: tabaklar */}
    {TABAK_RENK.map((c, i) => (
      <g key={i}>
        <circle cx={26 + i * 9.6} cy={58} r={8.2} fill="#ffffff" stroke={c} strokeWidth={1.9} />
        <circle cx={26 + i * 9.6} cy={58} r={4.4} fill="none" stroke="#dfe6ee" strokeWidth={0.9} />
      </g>
    ))}
    <rect x={20} y={61} width={60} height={9} rx={1.5} fill="#8fa1b7" opacity={0.35} />
    {Array.from({ length: 11 }, (_, i) => (
      <path key={i} d={`M${22 + i * 5.6} 61v9`} stroke="#dfe6ee" strokeWidth={0.9} />
    ))}
    <path d="M20 61h60" stroke="#dfe6ee" strokeWidth={1.4} />
    {/* açık kapak */}
    <path d="M14 73h72l5.5 19.5h-83Z" fill="url(#kvCelikKapak)" stroke="#0b2545" strokeOpacity={0.22} strokeWidth={0.8} />
    <path d="M21 76h58l3 12.5H18Z" fill="#e4eaf1" stroke="#b8c6d6" strokeWidth={0.7} />
    <rect x={43.5} y={79} width={13} height={5.2} rx={1.2} fill="#c3cdda" stroke="#9fb0c4" strokeWidth={0.5} />
  </Cizim>
);

// ---------------------------------------------------------------- ankastre fırın

export const AnkastreFirin: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={42} />
    <rect x={7} y={6} width={86} height={86} rx={6} fill="url(#kvCelik)" stroke="#0b2545" strokeOpacity={0.25} strokeWidth={1} />
    <rect x={10} y={9} width={80} height={15.5} rx={3} fill="#141e2b" />
    {[20.5, 79.5].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={16.7} r={5.2} fill="url(#kvKrom)" stroke="#6d8fb5" strokeWidth={0.6} />
        <circle cx={cx} cy={16.7} r={2.6} fill="#e4eaf1" />
        <path d={`M${cx} 16.7V12.4`} stroke="#d2401c" strokeWidth={1.3} strokeLinecap="round" />
      </g>
    ))}
    <rect x={36} y={11.4} width={28} height={10.6} rx={2} fill="#050b14" stroke="#33475f" strokeWidth={0.6} />
    <EkranYazisi x={50} y={19.6} boyut={7.6} renk={EKRAN_AMBER}>
      90°C
    </EkranYazisi>
    <rect x={10} y={27} width={80} height={62} rx={4} fill="#0f1823" />
    <rect x={19} y={29.4} width={62} height={3.8} rx={1.9} fill="url(#kvKrom)" />
    <rect x={17} y={37} width={66} height={47} rx={4} fill="url(#kvFirinIc)" />
    <path d="M21.5 41.5h57" stroke="#ff4d1f" strokeWidth={3} opacity={0.8} filter="url(#kvParlama)" />
    <path d="M21.5 41.5h57" stroke="#ff8a4c" strokeWidth={1.3} />
    <Led cx={22.5} cy={46} renk="#fff4d0" r={1.7} />
    <Led cx={77.5} cy={46} renk="#fff4d0" r={1.7} />
    <path d="M20 73.5h60" stroke="#8a5a3a" strokeWidth={1} opacity={0.8} />
    <rect x={26} y={69.6} width={48} height={3.8} rx={1.7} fill="#2a1a12" />
    <ellipse cx={50} cy={70} rx={22} ry={3} fill="#2a0e04" opacity={0.6} />
    <ellipse cx={33} cy={66} rx={4.6} ry={2.8} fill="#a94f17" stroke="#4a1a06" strokeWidth={0.7} transform="rotate(-28 33 66)" />
    <ellipse cx={67} cy={66} rx={4.6} ry={2.8} fill="#a94f17" stroke="#4a1a06" strokeWidth={0.7} transform="rotate(28 67 66)" />
    <path d="M32 69.6c0-8.6 8-13.8 18-13.8s18 5.2 18 13.8Z" fill="url(#kvKizarmis)" stroke="#4a1a06" strokeWidth={0.8} />
    <path d="M50 56.2c-1.2 4.4-1.2 9 0 13.2" stroke="#8a3a12" strokeWidth={0.8} fill="none" opacity={0.6} />
    <path d="M39 61.6c3-2.8 7.6-4.2 12-4" stroke="#fff4dc" strokeWidth={2.1} fill="none" opacity={0.95} strokeLinecap="round" />
    <circle cx={57} cy={60} r={1.1} fill="#fff4dc" opacity={0.8} />
    <path d="M23 82 41 38" stroke="#ffffff" strokeWidth={4} opacity={0.12} />
    <path d="M30 82 48 38" stroke="#ffffff" strokeWidth={1.3} opacity={0.12} />
  </Cizim>
);

// ---------------------------------------------------------------- elektrikli süpürge

const HORTUM = "M36 56C31 28 46 8 63 10c10.4 1.2 13.6 9.4 12.6 18.4";

export const Supurge: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge cx={52} rx={42} />
    <path d={HORTUM} stroke="#1d2f45" strokeWidth={6.4} fill="none" strokeLinecap="round" />
    <path d={HORTUM} stroke="#55708f" strokeWidth={6.4} fill="none" strokeDasharray="1.4 2.2" opacity={0.85} />
    <path d={HORTUM} stroke="#ffffff" strokeWidth={1} fill="none" opacity={0.2} transform="translate(-1.2 -0.6)" />
    <path d="M75.6 27.4 78.6 37.8" stroke="#d2401c" strokeWidth={7.4} strokeLinecap="round" />
    <path d="M74.6 28.6 76.6 34.6" stroke="#ff9a6a" strokeWidth={1.6} strokeLinecap="round" opacity={0.9} />
    <path d="M78.6 37.8 85.6 83" stroke="#b9c5d3" strokeWidth={4.4} strokeLinecap="round" />
    <path d="M79.6 40 85.4 78" stroke="#ffffff" strokeWidth={1.2} opacity={0.8} strokeLinecap="round" />
    <path d="M71 84h26a3 3 0 0 1 3 3v2.6a1.6 1.6 0 0 1-1.6 1.6H70a2 2 0 0 1-2-2v-1.2a4 4 0 0 1 3-4Z" fill="#1d2f45" />
    <rect x={73} y={85.6} width={22} height={1.8} rx={0.9} fill="#d2401c" />
    <path d="M10 88.5c-2-19.5 9-34.5 28-34.5 16 0 26 11 26 25.5v9Z" fill="url(#kvGovde)" stroke="#0b2545" strokeOpacity={0.22} strokeWidth={1} />
    <path d="M15.5 71c2.6-9.4 10.4-15.4 21.4-15.8 7.6-.3 14 2.4 18 7.4-9.4-2-21.4-1-30.6 3.8-4 2-6.8 3.6-8.8 4.6Z" fill="url(#kvKor)" />
    <path d="M19 63.4c4-4 9-6.4 15-7" stroke="#ffffff" strokeWidth={1.8} fill="none" opacity={0.8} strokeLinecap="round" />
    <rect x={30.5} y={51} width={11} height={7.4} rx={2.4} fill="#1d2f45" />
    <circle cx={48} cy={73} r={16.4} fill="#14202f" />
    <circle cx={48} cy={73} r={12.2} fill="#26384f" />
    <path d="M37.4 66a13 13 0 0 1 9-7.4" stroke="#55708f" strokeWidth={1.7} fill="none" strokeLinecap="round" />
    <circle cx={48} cy={73} r={6.2} fill="url(#kvKrom)" />
    <circle cx={48} cy={73} r={2} fill="#14202f" />
    <circle cx={17} cy={89.4} r={3.4} fill="#14202f" />
  </Cizim>
);
