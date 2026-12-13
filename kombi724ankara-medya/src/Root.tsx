import { Composition, Still } from "remotion";
import { PaylasimGorseli } from "./PaylasimGorseli";
import { Kartvizit, KartvizitOnizleme, ONIZLEME as KARTVIZIT_ONIZLEME, TUVAL } from "./kartvizit/Kartvizit";
import { KartvizitVideo, VIDEO as KARTVIZIT_VIDEO } from "./kartvizit/KartvizitVideo";
import { MagnetOnizleme, SAHNE, StickerOnizleme } from "./kartvizit/Onizlemeler";
import { WhatsAppKapak } from "./WhatsAppKapak";
import { WhatsAppKapakFoto } from "./WhatsAppKapakFoto";
import { ONIZLEME, WhatsAppOnizleme } from "./WhatsAppOnizleme";
import { WhatsAppProfil, WhatsAppProfilFoto } from "./WhatsAppProfil";
import { KAPAK, PROFIL } from "./whatsapp-ortak";
import { SiteTanitim, SITE_VIDEO } from "./site/SiteTanitim";
import { TabelaAnimasyon, TABELA_VIDEO } from "./tabela/TabelaAnimasyon";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="PaylasimGorseli" component={PaylasimGorseli} width={1200} height={630} />
      {/* WhatsApp · Seçenek 1: grafik */}
      <Still id="WhatsAppKapak" component={WhatsAppKapak} width={KAPAK.w} height={KAPAK.h} defaultProps={{ guvenliAlan: false }} />
      <Still id="WhatsAppProfil" component={WhatsAppProfil} width={PROFIL.w} height={PROFIL.h} />
      <Still id="WhatsAppOnizleme" component={WhatsAppOnizleme} width={ONIZLEME.w} height={ONIZLEME.h} defaultProps={{ tema: "grafik" as const }} />
      {/* WhatsApp · Seçenek 2: teknisyen fotoğrafı */}
      <Still id="WhatsAppKapakFoto" component={WhatsAppKapakFoto} width={KAPAK.w} height={KAPAK.h} defaultProps={{ guvenliAlan: false }} />
      <Still id="WhatsAppProfilFoto" component={WhatsAppProfilFoto} width={PROFIL.w} height={PROFIL.h} />
      <Still id="WhatsAppOnizlemeFoto" component={WhatsAppOnizleme} width={ONIZLEME.w} height={ONIZLEME.h} defaultProps={{ tema: "foto" as const, profil: "logo" as const }} />
      <Still id="WhatsAppOnizlemeFotoProfil" component={WhatsAppOnizleme} width={ONIZLEME.w} height={ONIZLEME.h} defaultProps={{ tema: "grafik" as const, profil: "foto" as const }} />
      {/* Kartvizit / sticker / magnet: 85×55 mm + 3 mm taşma (1 mm = 10 px) */}
      <Still id="Kartvizit" component={Kartvizit} width={TUVAL.w} height={TUVAL.h} defaultProps={{ kesimCizgisi: false }} />
      <Still id="KartvizitKesim" component={Kartvizit} width={TUVAL.w} height={TUVAL.h} defaultProps={{ kesimCizgisi: true }} />
      <Still id="KartvizitOnizleme" component={KartvizitOnizleme} width={KARTVIZIT_ONIZLEME.w} height={KARTVIZIT_ONIZLEME.h} />
      <Still id="StickerOnizleme" component={StickerOnizleme} width={SAHNE.w} height={SAHNE.h} />
      <Still id="MagnetOnizleme" component={MagnetOnizleme} width={SAHNE.w} height={SAHNE.h} />
      <Composition
        id="KartvizitVideo"
        component={KartvizitVideo}
        durationInFrames={KARTVIZIT_VIDEO.sure}
        fps={KARTVIZIT_VIDEO.fps}
        width={KARTVIZIT_VIDEO.w}
        height={KARTVIZIT_VIDEO.h}
      />
      {/* Yeni internet sitesi tanıtımı: WhatsApp durumu (dikey, 30 sn) */}
      <Composition id="SiteTanitimVideo" component={SiteTanitim} durationInFrames={SITE_VIDEO.sure} fps={SITE_VIDEO.fps} width={SITE_VIDEO.w} height={SITE_VIDEO.h} />
      {/* KOMBİ BEYAZ EŞYA ANKARA tabelası: animasyonlu sürüm (dijital kullanım) */}
      {(["lacivert", "beyaz"] as const).map((duzen) => (
        <Composition
          key={duzen}
          id={`TabelaAnimasyon-${duzen}`}
          component={TabelaAnimasyon}
          durationInFrames={TABELA_VIDEO.sure}
          fps={TABELA_VIDEO.fps}
          width={TABELA_VIDEO.w}
          height={TABELA_VIDEO.h}
          defaultProps={{ duzen }}
        />
      ))}
      {/* Kontrol: profil dairesinin yeri */}
      <Still id="WhatsAppKapakGuvenliAlan" component={WhatsAppKapak} width={KAPAK.w} height={KAPAK.h} defaultProps={{ guvenliAlan: true }} />
      <Still id="WhatsAppKapakFotoGuvenliAlan" component={WhatsAppKapakFoto} width={KAPAK.w} height={KAPAK.h} defaultProps={{ guvenliAlan: true }} />
    </>
  );
};
