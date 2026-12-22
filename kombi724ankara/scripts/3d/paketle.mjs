#!/usr/bin/env node
// 3D çalışma zamanını (src/js/3d + three.js) tek modülde toplar: src/assets/js/uc.js
//   NODE_PATH=<three ve esbuild kurulu node_modules> node scripts/3d/paketle.mjs
// Çıktı depoya işlenir; sitenin derlemesi (src/build.mjs) bağımlılık gerektirmez.
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const kok = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const modul = process.env.NODE_PATH;
const req = createRequire(join(modul, 'x.js'));
const esbuild = req('esbuild');
const cikti = join(kok, 'src/assets/js/uc.js');
await esbuild.build({
  entryPoints: [join(kok, 'src/js/3d/giris.mjs')], bundle: true, format: 'esm', minify: true, target: ['es2022', 'safari16.4'], outfile: cikti,
  nodePaths: [modul], legalComments: 'none', banner: { js: '/*! three.js (MIT) https://threejs.org — Kombi 7/24 Ankara 3D sahneleri */' },
});
const b = readFileSync(cikti);
console.log(`uc.js ${(b.length / 1024).toFixed(0)} KB · gzip ${(gzipSync(b, { level: 9 }).length / 1024).toFixed(0)} KB`);
