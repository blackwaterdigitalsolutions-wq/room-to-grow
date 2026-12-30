// Writes every font size in public/*.css in rem, so text follows the size a player asks for (#740). Safe to run again: node test/tools/rem.mjs
// 16px is 1rem. Sizes inside clamp() are for big titles that already follow the width of the screen, and stay as they are.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const dir = new URL('../../public/', import.meta.url), rem = px => `${+(px / 16).toFixed(5)}`.replace(/^0\./, '.') + 'rem';
export const convert = css => css.replace(/(font-size:\s*)([\d.]+)px/g, (_, a, n) => a + rem(n)).replace(/(font:(?:[^;}"']*?\s)?)([\d.]+)px(?=[/\s])/g, (_, a, n) => a + rem(n));
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) for (const f of readdirSync(dir).filter(f => f.endsWith('.css'))) { const was = readFileSync(new URL(f, dir), 'utf8'), now = convert(was); if (now !== was) { writeFileSync(new URL(f, dir), now); console.log(f); } }
