// Sitenin simgeleri (kombi724ankara/src/templates/icons.mjs) ile aynı çizimler.
// Çizgi simgeler 24×24 kutuda, sitedeki gibi 1.8 kalınlıkta ve yuvarlak uçlu.

const CIZGI: Record<string, string> = {
  phone:
    '<path d="M5.2 3.5h3l1.6 4.1-2 1.3a11.3 11.3 0 0 0 5.3 5.3l1.3-2 4.1 1.6v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2Z"/>',
  pin: '<path d="M19 10c0 5-7 11.5-7 11.5S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  shield:
    '<path d="M12 21.5s7.5-3.6 7.5-9.5V5.6L12 2.8 4.5 5.6V12c0 5.9 7.5 9.5 7.5 9.5Z"/><path d="m8.8 12 2.2 2.2 4.3-4.4"/>',
  wrench:
    '<path d="M14.5 6.2a4.3 4.3 0 0 0 5.4 5.4l-8.4 8.4a2.1 2.1 0 0 1-3-3l8.4-8.4a4.3 4.3 0 0 1 5.4-5.4l-2.9 2.9.1 2.4 2.4.1"/>',
  brush:
    '<path d="M4 20c3.2 0 5.5-1.4 5.5-4.2a2.7 2.7 0 0 0-5.4 0c0 1.3-.6 2.6-.1 4.2Z"/><path d="m11 13.4 8.6-8.6a1.6 1.6 0 0 0-2.3-2.3L8.6 11.1"/>',
  cycle:
    '<path d="M20 11a8 8 0 0 0-14.3-4.6L4 8.2"/><path d="M4 3.8v4.4h4.4"/><path d="M4 13a8 8 0 0 0 14.3 4.6L20 15.8"/><path d="M20 20.2v-4.4h-4.4"/>',
  board:
    '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="7" y="9" width="4" height="4"/><path d="M14 9h3m-3 3h3m-10 4h10"/>',
  washer:
    '<rect x="4.5" y="2.8" width="15" height="18.4" rx="2"/><path d="M4.5 7.2h15"/><circle cx="12" cy="14" r="4.3"/><path d="M10 15.2c1.2-1 2.8.4 4-.6"/><path d="M7.4 5h.01M9.6 5h.01"/>',
  radiator:
    '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M7.5 6v12M12 6v12M16.5 6v12M5 18v2M19 18v2"/>',
  // Sitedeki calendar, gear ve check simgeleri
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4m6-4v4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  // Kartvizit için aynı çizgi diliyle eklenenler
  users:
    '<circle cx="9" cy="8.2" r="3.2"/><path d="M3.2 19.5a5.8 5.8 0 0 1 11.6 0"/><circle cx="16.9" cy="9.2" r="2.6"/><path d="M15.6 14.1a4.7 4.7 0 0 1 5.2 5"/>',
  bolt: '<path d="M13.4 2.8 5.4 13.6h5.9l-1.1 7.6 8.2-11h-6Z"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 2.8 2.8 5.6-5.8"/>',
  shirt: '<path d="M8.6 3.6 3.8 6.1 2.4 10.4l3.2 1.2v8.9h12.8v-8.9l3.2-1.2-1.4-4.3-4.8-2.5a3.4 3.4 0 0 1-6.8 0Z"/>',
  dishes:
    '<circle cx="8.6" cy="11" r="5.2"/><circle cx="8.6" cy="11" r="2.2"/><path d="M15.6 6.4v10.2M18.8 6.4v10.2M2.8 19.6h18.4"/>',
  oven: '<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="2"/><path d="M3.4 8.2h17.2"/><rect x="6.6" y="11" width="10.8" height="6.6" rx="1"/><path d="M6.8 5.8h.01M9.6 5.8h.01M14.4 5.8h3"/>',
  vacuum:
    '<path d="M3.2 20.4h9.6a.8.8 0 0 0 .8-.8v-1.1a5.6 5.6 0 0 0-11.2 0v1.1a.8.8 0 0 0 .8.8Z"/><circle cx="8" cy="18.2" r="1.6"/><path d="M9.4 12.9C9 7.2 12.4 3.6 16.4 3.6c2 0 3 1.3 3 3V20.4"/><path d="M16.4 20.4h5.2"/>',
  tools:
    '<path d="m14 10 5.6-5.6M18 3.2l2.8 2.8"/><path d="M14 10 4.2 19.8"/><path d="M10 10 4.4 4.4a2.8 2.8 0 0 0-1.6 3.6l2-2 1.6 1.6-2 2a2.8 2.8 0 0 0 3.6-1.6L13.6 13.6l5 5a1.6 1.6 0 0 0 2.2-2.2Z"/>',
  cursor: '<path d="m6 4.2 12.4 5.6-5.4 1.8-1.8 5.4Z"/><path d="m13.2 13.4 4.6 4.6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z"/>',
};

const DOLU: Record<string, string> = {
  whatsapp:
    '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41"/>',
};

export type IkonAdi = keyof typeof CIZGI | keyof typeof DOLU;

export const Ikon: React.FC<{ ad: IkonAdi; boyut: number; renk: string; kalinlik?: number }> = ({
  ad,
  boyut,
  renk,
  kalinlik = 1.8,
}) => {
  const dolu = ad in DOLU;
  return (
    <svg
      width={boyut}
      height={boyut}
      viewBox="0 0 24 24"
      style={{ display: "block", flex: "none" }}
      fill={dolu ? renk : "none"}
      stroke={dolu ? "none" : renk}
      strokeWidth={kalinlik}
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: dolu ? DOLU[ad] : CIZGI[ad] }}
    />
  );
};

// Logo işareti: kor turuncusu yay + beyaz alev (logo.svg ile aynı yollar, 64×64 kutu).
export const LOGO_YAY = "M15.74 49.76A23 23 0 1 1 48.26 49.76";
export const LOGO_ALEV =
  "M32 13.5C36.8 20.6 44 25.8 44 35.2C44 42.2 38.6 47.8 32 47.8C25.4 47.8 20 42.2 20 35.2C20 29.4 23.6 25.6 26.4 21.8C27 25.8 28.6 28 30.8 29.2C30.1 23.8 30.4 18.8 32 13.5ZM32 30.6C34.6 33.8 36.6 36.2 36.6 39C36.6 41.7 34.5 43.7 32 43.7C29.5 43.7 27.4 41.7 27.4 39C27.4 36.5 29.4 34 32 30.6Z";
