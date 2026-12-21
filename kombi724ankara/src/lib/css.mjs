// Site stil dosyası: src/assets/css/ altındaki parçalar ad sırasıyla birleştirilir (01-temel.css, 02-…).
// Derleme (src/build.mjs) ve paylaşım kartı üreticisi (scripts/og-kartlari.mjs) aynı kaynağı okur.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const CSS_DIR = fileURLToPath(new URL('../assets/css/', import.meta.url));
export const cssParts = () => readdirSync(CSS_DIR).filter((f) => /^\d\d-[a-z0-9-]+\.css$/.test(f)).sort();
export const readSiteCss = () => cssParts().map((f) => `/* ${f} */\n` + readFileSync(join(CSS_DIR, f), 'utf8')).join('\n');
