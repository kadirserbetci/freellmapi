import { AbsoluteFill } from "remotion";
import { YAZI_TIPI } from "./fonts";
import { WhatsAppKapak } from "./WhatsAppKapak";
import { WhatsAppKapakFoto } from "./WhatsAppKapakFoto";
import { WhatsAppProfil, WhatsAppProfilFoto } from "./WhatsAppProfil";
import { BANT, KAPAK, PROFIL, PROFIL_DAIRESI } from "./whatsapp-ortak";

// Yalnızca kontrol için: iki görselin WhatsApp profil ekranında (iPhone) ve sohbet listesinde
// nasıl görüneceğinin yaklaşık maketi. WhatsApp'a yüklenmez.
export const ONIZLEME = { w: 1179, h: 1760 } as const;

const W = ONIZLEME.w;
const olcek = W / KAPAK.w;
const bantH = BANT.h * olcek;
const bantUst = 230;
const daireR = PROFIL_DAIRESI.r * olcek;
const daireY = bantUst + (PROFIL_DAIRESI.cy - BANT.y) * olcek;

type Tema = "grafik" | "foto";
type Profil = "logo" | "foto";

const Avatar: React.FC<{ cap: number; profil: Profil }> = ({ cap, profil }) => (
  <div style={{ width: cap, height: cap, borderRadius: cap / 2, overflow: "hidden", position: "relative", flex: "none" }}>
    <div style={{ width: PROFIL.w, height: PROFIL.h, transform: `scale(${cap / PROFIL.w})`, transformOrigin: "0 0" }}>
      {profil === "foto" ? <WhatsAppProfilFoto /> : <WhatsAppProfil />}
    </div>
  </div>
);

export const WhatsAppOnizleme: React.FC<{ tema: Tema; profil?: Profil }> = ({ tema, profil = "logo" }) => (
  <AbsoluteFill style={{ backgroundColor: "#f2f2f7", fontFamily: YAZI_TIPI, color: "#111" }}>
    {/* Üst gezinme çubuğu (sade) */}
    <div style={{ position: "absolute", top: 96, left: 48, right: 48, display: "flex", alignItems: "center", gap: 36 }}>
      <div style={{ width: 112, height: 112, borderRadius: 56, backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 5-7 7 7 7" />
        </svg>
      </div>
      <div style={{ fontSize: 50, fontWeight: 600 }}>İşletme profili</div>
    </div>

    {/* Kapak: telefonun gösterdiği bant */}
    <div style={{ position: "absolute", top: bantUst, left: 0, width: W, height: bantH, overflow: "hidden" }}>
      <div style={{ width: KAPAK.w, height: KAPAK.h, transform: `translateY(${-BANT.y * olcek}px) scale(${olcek})`, transformOrigin: "0 0" }}>
        {tema === "foto" ? <WhatsAppKapakFoto /> : <WhatsAppKapak />}
      </div>
    </div>

    {/* Profil dairesi kapağın alt ortasına biner */}
    <div style={{ position: "absolute", left: W / 2 - daireR, top: daireY - daireR }}>
      <Avatar cap={daireR * 2} profil={profil} />
    </div>

    {/* İşletme adı */}
    <div style={{ position: "absolute", top: daireY + daireR + 64, left: 0, right: 0, textAlign: "center" }}>
      <div style={{ fontSize: 64, fontWeight: 500 }}>Kombi Beyaz Eşya Ankara</div>
      <div style={{ marginTop: 14, fontSize: 40, color: "#6b6b70" }}>Profesyonel teknik servis</div>
    </div>

    {/* Sohbet listesinde küçük boy */}
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        bottom: 96,
        backgroundColor: "#fff",
        borderRadius: 40,
        padding: "34px 40px",
        display: "flex",
        alignItems: "center",
        gap: 34,
      }}
    >
      <Avatar cap={150} profil={profil} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontSize: 50, fontWeight: 650 }}>Kombi Beyaz Eşya Ankara</div>
          <div style={{ fontSize: 36, color: "#8e8e93" }}>08:12</div>
        </div>
        <div style={{ marginTop: 10, fontSize: 40, color: "#6b6b70", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          Merhaba, kombim için servis talebi oluşturmak istiyorum.
        </div>
      </div>
    </div>
  </AbsoluteFill>
);
