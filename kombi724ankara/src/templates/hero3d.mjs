// Ana ekran 3D süsleri (yalnızca CSS 3D; görsel ve metin içeriğine dokunmaz, ekran okuyuculardan gizlidir).
//  - amblem3d: sitenin alev logosunun kabartmalı (katmanlı) 3D hâli; yavaşça döner, çevresinde kor parçacıkları dolanır.
//  - yorunge3d: teknisyen fotoğrafının çevresinde dönen hizmet kartları (yalnızca geniş ekranda).
import { icon } from './icons.mjs';

const YAY = 'M15.74 49.76A23 23 0 1 1 48.26 49.76';
const ALEV = 'M32 13.5C36.8 20.6 44 25.8 44 35.2C44 42.2 38.6 47.8 32 47.8C25.4 47.8 20 42.2 20 35.2C20 29.4 23.6 25.6 26.4 21.8C27 25.8 28.6 28 30.8 29.2C30.1 23.8 30.4 18.8 32 13.5ZM32 30.6C34.6 33.8 36.6 36.2 36.6 39C36.6 41.7 34.5 43.7 32 43.7C29.5 43.7 27.4 41.7 27.4 39C27.4 36.5 29.4 34 32 30.6Z';
const KATMAN = 14;

const katman = (k) => {
  const yuz = k === 0 || k === KATMAN - 1;
  return `<svg class="amb3d__k${yuz ? ' amb3d__k--yuz' : ''}" viewBox="0 0 64 64" focusable="false"><path d="${YAY}" fill="none" stroke-width="4.6" stroke-linecap="round"/><path d="${ALEV}" fill-rule="evenodd"/></svg>`;
};

export const amblem3d = () => `<span class="amb3d" aria-hidden="true"><span class="amb3d__hale"></span><span class="amb3d__halka"><i></i></span><span class="amb3d__halka amb3d__halka--2"><i></i></span><span class="amb3d__don">${Array.from({ length: KATMAN }, (_, k) => katman(k)).join('')}</span></span>`;

const YORUNGE = [
  ['brush', 'Bakım'], ['wrench', 'Tamir'], ['radiator', 'Petek temizliği'], ['board', 'Anakart'], ['cycle', 'Revizyon'], ['check', 'Arıza tespiti'],
];
export const yorunge3d = () => `<span class="gx__yorunge" aria-hidden="true"><span class="gx__yorunge-don">${YORUNGE.map(([ic, t], i) => `<span class="gx__uydu"><span class="gx__uydu-ic">${icon(ic, 'ico')}<b>${t}</b></span></span>`).join('')}</span></span>`;

// Katman ve uydu sıraları CSS olarak üretilir (CSP: satır içi stil yok).
export const hero3dCss = () => Array.from({ length: KATMAN }, (_, k) => `.amb3d__k:nth-child(${k + 1}){--k:${k}}`).join('')
  + YORUNGE.map((_, i) => `.gx__uydu:nth-child(${i + 1}){--i:${i}}`).join('');
