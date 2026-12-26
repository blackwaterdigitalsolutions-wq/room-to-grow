// Draws the iOS launch screen art from the icon, the wordmark font and the studio logo.
// Run "node scripts/ios-splash.mjs" after any of those change. Needs Chrome (set CHROME to its path if it is not found).
// The art is see-through. LaunchScreen.storyboard paints the teal behind it and sets its size.
// It also draws docs/ios-launch-screen.png, a preview that follows the same layout rules as the storyboard.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const W = 440, H = 990, TEAL = '#0F5A66', CREAM = '#FFF1CB'; // W and H are points, and match the storyboard
const root = new URL('../', import.meta.url), file = p => readFileSync(new URL(p, root)), data = (p, type) => `data:${type};base64,${file(p).toString('base64')}`;
const out = new URL('ios/App/App/Assets.xcassets/Splash.imageset/', root);

// The logo in one color, without its dark box or the small second line, which nobody could read at this size
const parts = file('public/img/blackwater.svg').toString().match(/<svg[^>]*>|<rect width="833[^>]*>|<path[^>]*>|<g [\s\S]*?<\/g>/g);
if (!parts || parts.length !== 5) throw new Error('blackwater.svg has changed. Check which parts belong on the launch screen.');
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 62 726 142">${parts[2]}${parts[3]}</svg>`.replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${CREAM}"`);

const art = `<style>
@font-face{font-family:Oleo;font-weight:700;src:url(${data('public/fonts/oleo-script-latin-700-normal.woff2', 'font/woff2')})}
*{margin:0}body{position:relative;width:${W}px;height:${H}px;overflow:hidden}
#icon{position:absolute;left:0;top:185px;width:${W}px;height:${W}px;border-radius:22.4%}
h1{position:absolute;left:0;right:0;top:548px;text-align:center;white-space:nowrap;font:700 92px/1.2 Oleo;color:${CREAM}}
svg{position:absolute;left:135px;bottom:12px;width:170px;opacity:.72}
</style><img id="icon" src="${data('public/icons/icon-1024.png', 'image/png')}"><h1>Inn Charge</h1>${logo}`;

const b = await chromium.launch({ channel: process.env.CHROME ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] });
const draw = async (html, width, height, scale, clear) => {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: scale }); await p.setContent(html);
  await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode())); }); const png = await p.screenshot({ omitBackground: clear }); await p.close(); return png;
};
mkdirSync(out, { recursive: true }); const images = []; let big;
for (const x of [1, 2, 3]) { big = await draw(art, W, H, x, true); const filename = `splash@${x}x.png`; writeFileSync(new URL(filename, out), big); images.push({ idiom: 'universal', filename, scale: `${x}x` }); }
writeFileSync(new URL('Contents.json', out), JSON.stringify({ images, info: { version: 1, author: 'xcode' } }, null, 2) + '\n');

// name, width, height, then the safe area at the top, bottom and sides
const screens = [['iPhone SE', 375, 667, 20, 0, 0], ['iPhone', 393, 852, 59, 34, 0], ['iPhone Pro Max', 440, 956, 62, 34, 0], ['iPad', 820, 1180, 24, 20, 0], ['iPhone sideways', 852, 393, 0, 21, 59], ['iPad sideways', 1180, 820, 24, 20, 0]];
const src = `data:image/png;base64,${big.toString('base64')}`, box = ([name, w, h, t, bt]) => {
  const safe = h - t - bt, iw = Math.min(w * .7, W, safe * .94 * W / H), ih = iw * H / W;
  return `<figure><div style="position:relative;width:${w}px;height:${h}px;background:${TEAL}"><img src="${src}" style="position:absolute;width:${iw}px;height:${ih}px;left:${(w - iw) / 2}px;top:${t + (safe - ih) / 2}px"></div><figcaption>${name}</figcaption></figure>`;
};
writeFileSync(new URL('docs/ios-launch-screen.png', root), await draw(`<style>body{margin:0;padding:40px;background:#fff;display:flex;flex-wrap:wrap;gap:40px;align-items:flex-end;width:2150px}figure{margin:0}figcaption{font:28px sans-serif;padding-top:10px}</style>${screens.map(box).join('')}`, 2230, 2170, .6));
await b.close(); console.log('Launch screen art and preview are done.');
