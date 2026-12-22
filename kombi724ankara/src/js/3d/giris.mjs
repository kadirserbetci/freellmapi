// Tarayıcıya giden tek modül. site.js bunu yalnızca uygun cihazda ve bölüm yaklaşınca yükler.
import { Kombi } from './kombi.mjs';
import { motor } from './motor.mjs';
import { kahramanKur } from './kahraman.mjs';
import { anatomiKur } from './anatomi.mjs';
import { sistemKur } from './sistem.mjs';
import { GORUNUM } from './yerlesim.mjs';

let kombi, hiz;
export const kombiAl = (ayar) => (kombi ||= Kombi.yukle({ ...ayar, renderer: motor.hazirla() }).then(async (k) => { await k.dokuHazir; return k; }));
/** Cihaz modeli akıcı çizemiyorsa canlı sahne kurulmaz, hazır görsel kalır. ayar.zorla: ziyaretçi modeli düğmeyle istedi. */
const hazirla = async (ayar) => {
  const k = await kombiAl(ayar);
  if ((await (hiz ||= motor.hizOlc(k, GORUNUM.kahraman))) > 60 && !ayar.zorla) throw Object.assign(new Error('Cihaz canlı 3D için yavaş'), { yavas: true });
  if (motor.kayip) throw new Error('Ekran kartı bağlamı koptu'); // sonraki sahneler de hazır görselde kalır
  return k;
};
export const kahraman = async (el, ayar) => kahramanKur(el, await hazirla(ayar));
export const anatomi = async (el, ayar) => anatomiKur(el, await hazirla(ayar));
export const sistem = async (el, ayar) => sistemKur(el, await hazirla(ayar), ayar);
export { motor };
