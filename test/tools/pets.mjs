// Makes the pictures of the lobby pets on the Run tab, public/img/pet-*.webp, from models/pets.js. Run it after changing a pet: node test/tools/pets.mjs
import { build } from 'esbuild'; import { chromium } from 'playwright-core'; import { writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const at = f => fileURLToPath(new URL('../../' + f, import.meta.url));
const src = `import { T, Kit, EYE, setNight } from './tools.js'; import { COATS, cat, dog } from './pets.js';
  const R = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), S = new T.Scene(), sun = new T.DirectionalLight('#fff1d6', 2.1), cam = new T.OrthographicCamera(-.82, .82, .82, -.82, 1, 900), out = {}, small = document.createElement('canvas'); small.width = small.height = 240;
  R.toneMapping = T.NeutralToneMapping; R.setClearColor('#000000', 0); R.setSize(960, 960, false); sun.position.set(34, 70, 62); S.add(new T.HemisphereLight('#ffffff', '#cdbfa6', 1.75), sun, sun.target); setNight(.55);
  for (const k in COATS) for (const c in COATS[k]) { const f = new Kit(); f.at(0, 0, 0, k === 'dog' ? .35 : .5, q => (k === 'dog' ? dog : cat)(q, COATS[k][c], k === 'dog' ? '#2f6f7c' : '#c93a26', c)); for (const g of f.b) { const a = g.attributes.color; for (let i = 0; i < a.count; i++) a.setW(i, .96); }
    const G = f.done('pet'), P = new T.Vector3(0, k === 'dog' ? .4 : .6, 0), z = k === 'dog' ? 1 : .82; S.add(G); Object.assign(cam, { left: -z, right: z, top: z, bottom: -z }); cam.updateProjectionMatrix(); cam.position.copy(P).addScaledVector(EYE, 420); cam.lookAt(P); R.render(S, cam); S.remove(G); const x = small.getContext('2d'); x.imageSmoothingQuality = 'high'; x.clearRect(0, 0, 240, 240); x.drawImage(R.domElement, 0, 0, 240, 240); out[k + '-' + c] = small.toDataURL('image/webp', .88); }
  window.PETS = out;`;
const js = (await build({ stdin: { contents: src, resolveDir: at('models') }, bundle: true, format: 'iife', write: false, logLevel: 'error' })).outputFiles[0].text;
const b = await chromium.launch({ channel: process.env.CI || process.env.CHROME ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage();
await p.addScriptTag({ content: js }); const out = await p.evaluate(() => window.PETS); await b.close();
for (const k in out) { const d = Buffer.from(out[k].split(',')[1], 'base64'); writeFileSync(at(`public/img/pet-${k}.webp`), d); console.log(k, Math.round(d.length / 102.4) / 10 + ' KB'); }
