// Parçaların yeri, kameralar ve işaret noktaları. Bağımlılığı yoktur: tarayıcıdaki sahne de
// poster üzerindeki noktaları hesaplayan scripts/3d/noktalar.mjs de buradan okur.
// AYRIK ve GORUNUM değerleri scripts/3d/posterler.py ile aynıdır (poster ve canlı 3D üst üste oturur).
export const PARCALAR = ['esanjor', 'yanma', 'fan', 'gazvalfi', 'tank', 'pompa', 'plaka', 'anakart'];

// Ayrılma: konum farkı ve dikey eksende dönüş (derece)
export const AYRIK = {
  tank: [-2.25, 0.35, 0.55, -62], fan: [1.35, 1.05, 1.3, 0], yanma: [0.15, -0.05, 2.5, 0], esanjor: [0, 0, 0.25, 0],
  gazvalfi: [0.05, -0.25, 2.3, 0], pompa: [1.75, -0.15, 1.1, 0], plaka: [-1.95, -0.35, 1.7, -14], anakart: [0.1, -1.45, 1.7, 0],
};
// İşaret noktasının parça üzerindeki yeri (parça orijinine göre) ve odak yarıçapı
export const NOKTA = {
  esanjor: [-0.62, 0.86, 0.75, 1.75], yanma: [0.42, 0.42, 0.25, 1.35], fan: [-0.05, 0.62, 0.3, 1.15], tank: [0.42, 0.95, 0.1, 1.95],
  gazvalfi: [-0.03, 0.14, 0.62, 0.95], pompa: [0.1, 0.12, 0.62, 1.2], plaka: [0.3, 0.02, 0.44, 1.25], anakart: [0.9, 0.2, 0.3, 2.1],
};
// Seçilince öne alma miktarı ve küçük bir tanıtım dönüşü
export const ONE = { esanjor: [0, 0, 1.2, -14], yanma: [0.1, 0, 0.8, -26], fan: [0, 0, 0.7, -16], tank: [0.3, 0, 0.8, 8], gazvalfi: [0, 0.1, 0.8, 22], pompa: [0, 0, 0.8, -14], plaka: [0.2, 0.1, 0.8, 12], anakart: [0, 0.15, 0.8, -8] };

export const GORUNUM = {
  kahraman: { hedef: [0, 3.7, 0], uzaklik: 26, yatay: -22, dikey: -3, fov: 24, oran: 0.75 }, // teknisyen fotoğrafıyla aynı bakış
  anatomi: { hedef: [0, 3.7, 0], uzaklik: 26, yatay: -18, dikey: 6, fov: 24, oran: 1 },
  ayrik: { hedef: [-0.15, 3.55, 0], uzaklik: 29.5, yatay: -22, dikey: 9, fov: 24, oran: 1 },
};
