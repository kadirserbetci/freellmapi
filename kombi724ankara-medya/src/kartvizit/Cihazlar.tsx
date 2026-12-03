import { YAZI_TIPI } from "../fonts";

// Kartvizitteki beş cihazın düz vektör çizimleri (100×100 kutu).
// Sitenin sahne çizimleriyle (kombi724ankara/src/templates/sahne.mjs) aynı renkler ve aynı dil:
// beyazdan açık griye geçen gövde, lacivert ekran, yumuşak gölge. Marka veya logo içermez.

const EKRAN_YESIL = "#7fe0a8"; // sitedeki "çalışıyor" ekran rengi
const EKRAN_SARI = "#ffd166";

// Gradyanlar belge genelinde bir kez tanımlanır; çizimler url(#...) ile kullanır.
export const CihazTanimlari: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
    <defs>
      <linearGradient id="kvBeyaz" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#e2e9f1" />
      </linearGradient>
      <linearGradient id="kvPanel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#eef2f7" />
        <stop offset="1" stopColor="#d9e1ea" />
      </linearGradient>
      <linearGradient id="kvMetal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f6f8fb" />
        <stop offset="1" stopColor="#cdd6e1" />
      </linearGradient>
      <linearGradient id="kvBoru" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#f4f7fa" />
        <stop offset="1" stopColor="#9fb0c4" />
      </linearGradient>
      <radialGradient id="kvCam" cx="0.42" cy="0.38" r="0.7">
        <stop offset="0" stopColor="#3b6aa3" />
        <stop offset="0.6" stopColor="#1a3a66" />
        <stop offset="1" stopColor="#0b2545" />
      </radialGradient>
      <radialGradient id="kvFirin" cx="0.5" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#ffc078" />
        <stop offset="0.45" stopColor="#e8662c" />
        <stop offset="1" stopColor="#5a2412" />
      </radialGradient>
      <linearGradient id="kvBakir" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f0b27a" />
        <stop offset="1" stopColor="#a9541f" />
      </linearGradient>
    </defs>
  </svg>
);

const Cizim: React.FC<{ boyut: number; children: React.ReactNode }> = ({ boyut, children }) => (
  <svg width={boyut} height={boyut} viewBox="0 0 100 100" style={{ display: "block", fontFamily: YAZI_TIPI }}>
    {children}
  </svg>
);

const Golge: React.FC<{ cx?: number; rx: number }> = ({ cx = 50, rx }) => (
  <ellipse cx={cx} cy={95} rx={rx} ry={3.4} fill="#0b2545" opacity={0.13} />
);

const Alev: React.FC<{ x: number; y: number; s: number; renk: string }> = ({ x, y, s, renk }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    fill={renk}
    d="M0 6c-4 0-6-3-4-8 1 2 2 2 2 1 0-3 1-5 3-8 0 4 4 6 4 10 0 3-2 5-5 5Z"
  />
);

export const Kombi: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={28} />
    <rect x={45} y={0.5} width={10} height={7} rx={1.5} fill="url(#kvBoru)" />
    <rect x={24} y={6} width={52} height={74} rx={9} fill="url(#kvBeyaz)" stroke="#c3cdda" strokeWidth={1.2} />
    <rect x={28.5} y={10.5} width={43} height={30} rx={6} fill="#ffffff" opacity={0.7} />
    <rect x={43} y={18} width={14} height={2.4} rx={1.2} fill="#cdd6e1" />
    <rect x={30} y={46} width={40} height={1.4} rx={0.7} fill="#d5dde7" />
    <path d="M24 54h52v17a9 9 0 0 1-9 9H33a9 9 0 0 1-9-9Z" fill="url(#kvPanel)" />
    <rect x={30.5} y={57} width={39} height={13.5} rx={3} fill="#0b2545" />
    <rect x={32} y={58.5} width={36} height={10.5} rx={2} fill="#102c50" />
    <Alev x={38.2} y={64.2} s={0.42} renk={EKRAN_YESIL} />
    <text x={55} y={67.2} fontSize={8.4} fontWeight={800} textAnchor="middle" fill={EKRAN_YESIL}>
      42°C
    </text>
    <circle cx={35} cy={75.3} r={2.6} fill="#ffffff" stroke="#aebccc" strokeWidth={1} />
    <circle cx={65} cy={75.3} r={2.6} fill="#ffffff" stroke="#aebccc" strokeWidth={1} />
    <circle cx={50} cy={75.3} r={1.5} fill="#2f8f5b" />
    {["#d2401c", "#ef8a5a", "#d9a21f", "#3a6ea5", "#6d8fb5"].map((c, i) => (
      <g key={c}>
        <rect x={31 + i * 9} y={80} width={4} height={12} rx={1} fill={c} />
        <rect x={29.5 + i * 9} y={87} width={7} height={3.4} rx={1} fill="#9fb0c4" />
      </g>
    ))}
  </Cizim>
);

export const CamasirMakinesi: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={33} />
    <rect x={17} y={6} width={66} height={86} rx={6} fill="url(#kvBeyaz)" stroke="#c3cdda" strokeWidth={1.2} />
    <path d="M17.6 12a5.4 5.4 0 0 1 5.4-5.4h54a5.4 5.4 0 0 1 5.4 5.4v10H17.6Z" fill="url(#kvPanel)" />
    <path d="M17.6 22h64.8" stroke="#c3cdda" strokeWidth={1} />
    <rect x={21.5} y={9.6} width={16} height={8.6} rx={1.5} fill="#ffffff" stroke="#c3cdda" strokeWidth={0.8} />
    <rect x={24} y={12.6} width={11} height={1.4} rx={0.7} fill="#c3cdda" />
    <rect x={44} y={10} width={19} height={8} rx={1.6} fill="#102c50" />
    <text x={53.5} y={16.2} fontSize={5.8} fontWeight={800} textAnchor="middle" fill={EKRAN_YESIL}>
      1:20
    </text>
    <circle cx={73} cy={14.1} r={4.6} fill="#ffffff" stroke="#aebccc" strokeWidth={1.2} />
    <path d="M73 14.1V10.6" stroke="#4d5b70" strokeWidth={1.1} strokeLinecap="round" />
    <circle cx={50} cy={55.5} r={25} fill="#e6ecf2" stroke="#b8c6d6" strokeWidth={1.4} />
    <circle cx={50} cy={55.5} r={20.6} fill="#cfd8e3" />
    <circle cx={50} cy={55.5} r={17.6} fill="url(#kvCam)" />
    <path d="M35.5 60c4.4-3.2 9 3.2 14.5 0s10-3.2 14.5 0" stroke="#86acd6" strokeWidth={1.5} fill="none" opacity={0.75} />
    <path d="M39 46.5a14 14 0 0 1 11-6" stroke="#ffffff" strokeWidth={2.2} fill="none" opacity={0.55} strokeLinecap="round" />
    <rect x={73} y={50.5} width={3} height={10} rx={1.5} fill="#9fb0c4" />
    <rect x={21} y={85.5} width={58} height={2.6} rx={1.3} fill="#d5dde7" />
  </Cizim>
);

export const BulasikMakinesi: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={33} />
    <rect x={17} y={6} width={66} height={86} rx={5} fill="url(#kvBeyaz)" stroke="#c3cdda" strokeWidth={1.2} />
    <path d="M17.6 11a4.4 4.4 0 0 1 4.4-4.4h56a4.4 4.4 0 0 1 4.4 4.4v8H17.6Z" fill="url(#kvPanel)" />
    <path d="M17.6 19h64.8" stroke="#c3cdda" strokeWidth={1} />
    <rect x={39} y={8.6} width={22} height={7.8} rx={1.6} fill="#102c50" />
    <text x={50} y={14.6} fontSize={5.6} fontWeight={800} textAnchor="middle" fill={EKRAN_YESIL}>
      2:45
    </text>
    {[24, 29.5, 70.5, 76].map((x) => (
      <circle key={x} cx={x} cy={12.5} r={1.7} fill="#9fb0c4" />
    ))}
    <rect x={34} y={23.5} width={32} height={3.4} rx={1.7} fill="#9fb0c4" />
    <rect x={22.5} y={31} width={55} height={49} rx={3} fill="#ffffff" opacity={0.6} />
    <path d="M28 36v39" stroke="#ffffff" strokeWidth={2.6} opacity={0.85} strokeLinecap="round" />
    <path d="M33 36v20" stroke="#ffffff" strokeWidth={1.4} opacity={0.7} strokeLinecap="round" />
    <path d="M17.6 84h64.8v2.6a4.8 4.8 0 0 1-4.8 4.8H22.4a4.8 4.8 0 0 1-4.8-4.8Z" fill="#cdd6e1" />
  </Cizim>
);

export const AnkastreFirin: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge rx={36} />
    <rect x={10} y={9} width={80} height={82} rx={5} fill="url(#kvMetal)" stroke="#aebccc" strokeWidth={1.2} />
    <path d="M10.6 14a4.4 4.4 0 0 1 4.4-4.4h70a4.4 4.4 0 0 1 4.4 4.4v11H10.6Z" fill="#e6ecf2" />
    <path d="M10.6 25h78.8" stroke="#c3cdda" strokeWidth={1} />
    {[20, 80].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={17.3} r={4.2} fill="#ffffff" stroke="#9fb0c4" strokeWidth={1.2} />
        <path d={`M${cx} 17.3V13.8`} stroke="#4d5b70" strokeWidth={1.1} strokeLinecap="round" />
      </g>
    ))}
    <rect x={37} y={12.4} width={26} height={9.8} rx={1.8} fill="#102c50" />
    <text x={50} y={19.7} fontSize={6.8} fontWeight={800} textAnchor="middle" fill={EKRAN_SARI}>
      90°C
    </text>
    <rect x={22} y={29.2} width={56} height={3.2} rx={1.6} fill="#9fb0c4" />
    <rect x={16.5} y={36} width={67} height={48} rx={4} fill="#24364d" />
    <rect x={20} y={39.5} width={60} height={41} rx={3} fill="url(#kvFirin)" />
    <path d="M24 43.5h52" stroke="#ffd2a8" strokeWidth={1.1} opacity={0.8} />
    <circle cx={25} cy={47} r={1.6} fill="#fff2d6" opacity={0.9} />
    <circle cx={75} cy={47} r={1.6} fill="#fff2d6" opacity={0.9} />
    <path d="M33.5 67c0-7.4 7.4-11.6 16.5-11.6S66.5 59.6 66.5 67Z" fill="url(#kvBakir)" />
    <path d="M40 60.4c3-2.6 7-3.6 11-3.4" stroke="#ffe0bf" strokeWidth={1.5} fill="none" opacity={0.75} strokeLinecap="round" />
    <rect x={29} y={66.6} width={42} height={3.2} rx={1.6} fill="#3b2a22" />
    <path d="M23 73h54" stroke="#c99a70" strokeWidth={0.9} opacity={0.7} />
    <path d="M24 78 44 41" stroke="#ffffff" strokeWidth={2.4} opacity={0.12} />
  </Cizim>
);

export const Supurge: React.FC<{ boyut: number }> = ({ boyut }) => (
  <Cizim boyut={boyut}>
    <Golge cx={52} rx={38} />
    <path
      d="M35 57C31 30 45 9 62 11c10.5 1.2 13.5 9.4 12.6 18.6"
      fill="none"
      stroke="#33475f"
      strokeWidth={5.2}
      strokeLinecap="round"
    />
    <path
      d="M35 57C31 30 45 9 62 11c10.5 1.2 13.5 9.4 12.6 18.6"
      fill="none"
      stroke="#5a7090"
      strokeWidth={5.2}
      strokeDasharray="1.2 2.4"
      opacity={0.7}
    />
    <path d="M74.6 29.6 77 37" stroke="#1d2f45" strokeWidth={6} strokeLinecap="round" />
    <path d="M77 37 84.5 84" stroke="#b8c4d2" strokeWidth={3.8} strokeLinecap="round" />
    <path d="M77.6 40 84 80" stroke="#ffffff" strokeWidth={1} opacity={0.6} strokeLinecap="round" />
    <rect x={73} y={83} width={24} height={7.4} rx={3} fill="#1d2f45" />
    <path d="M12 87c-2-18.5 8.4-33 27-33 15.4 0 24.6 10.6 24.6 24.4V87Z" fill="url(#kvBeyaz)" stroke="#c3cdda" strokeWidth={1.2} />
    <rect x={30} y={52.5} width={10} height={6.4} rx={2} fill="#1d2f45" />
    <path d="M20.5 67.5c3-5.4 8.4-8.6 14.6-9.2" stroke="#d2401c" strokeWidth={2.6} fill="none" strokeLinecap="round" />
    <circle cx={48} cy={72.5} r={15.5} fill="#1d2f45" />
    <circle cx={48} cy={72.5} r={11} fill="#33475f" />
    <circle cx={48} cy={72.5} r={5.2} fill="#c3cdda" />
    <circle cx={19} cy={88.6} r={3.2} fill="#1d2f45" />
  </Cizim>
);
