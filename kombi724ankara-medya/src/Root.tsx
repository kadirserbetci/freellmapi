import { Still } from "remotion";
import { PaylasimGorseli } from "./PaylasimGorseli";
import { KAPAK, WhatsAppKapak } from "./WhatsAppKapak";
import { ONIZLEME, WhatsAppOnizleme } from "./WhatsAppOnizleme";
import { PROFIL, WhatsAppProfil } from "./WhatsAppProfil";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still id="PaylasimGorseli" component={PaylasimGorseli} width={1200} height={630} />
      <Still id="WhatsAppKapak" component={WhatsAppKapak} width={KAPAK.w} height={KAPAK.h} defaultProps={{ guvenliAlan: false }} />
      <Still
        id="WhatsAppKapakGuvenliAlan"
        component={WhatsAppKapak}
        width={KAPAK.w}
        height={KAPAK.h}
        defaultProps={{ guvenliAlan: true }}
      />
      <Still id="WhatsAppProfil" component={WhatsAppProfil} width={PROFIL.w} height={PROFIL.h} />
      <Still id="WhatsAppOnizleme" component={WhatsAppOnizleme} width={ONIZLEME.w} height={ONIZLEME.h} />
    </>
  );
};
