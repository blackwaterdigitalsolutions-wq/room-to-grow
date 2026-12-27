// Makes the pictures of the cars, public/img/car-*.webp, from models/car-shapes.js. Run it after changing a car: node test/tools/cars.mjs [names]
import { build } from 'esbuild'; import { chromium } from 'playwright-core'; import { writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const at = f => fileURLToPath(new URL('../../' + f, import.meta.url)), src = `import { shoot } from './cars.js'; import { CARS } from './car-shapes.js'; window.names = Object.keys(CARS);
  window.take = async k => { const i = new Image(); i.src = await shoot(CARS[k], 1200, 816, 3); await i.decode(); const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 720; c.height = 490; x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 720, 490); return c.toDataURL('image/webp', .86); };`;
const js = (await build({ stdin: { contents: src, resolveDir: at('models') }, bundle: true, format: 'iife', write: false, logLevel: 'error' })).outputFiles[0].text;
const b = await chromium.launch({ channel: process.env.CI || process.env.CHROME ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = async () => { const p = await b.newPage(); await p.addScriptTag({ content: js }); return p; }, p = await page(), todo = process.argv.length > 2 ? process.argv.slice(2) : await p.evaluate(() => window.names);
for (const k of todo) { const d = Buffer.from((await p.evaluate(k => window.take(k), k)).split(',')[1], 'base64'); writeFileSync(at(`public/img/car-${k}.webp`), d); console.log(k, Math.round(d.length / 102.4) / 10 + ' KB'); }
await b.close();
