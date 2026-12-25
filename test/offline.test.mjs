// The offline copy has to hold every file the page needs, or the installed game opens broken without a connection.
import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readdirSync, readFileSync } from 'node:fs';
const at = f => new URL('../public/' + f, import.meta.url), sw = readFileSync(at('sw.js'), 'utf8'), list = [...(sw.match(/FILES = \[(.*?)\]/s) || ['', ''])[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
test('the offline list is there, with a version, and answers requests', () => { assert.match(sw, /const V = 'rtg-\d+'/); assert.match(sw, /addEventListener\('fetch'/); assert.ok(list.length > 20); });
test('every listed file exists, once', () => { assert.equal(new Set(list).size, list.length); for (const f of list) assert.ok(f === './' || existsSync(at(f)), f); });
test('every script, style and picture the game uses is listed', () => { const page = readFileSync(at('index.html'), 'utf8'), need = [...page.matchAll(/(?:src|href)="((?:js\/)?[\w-]+\.(?:js|css))"/g)].map(m => m[1]).concat(readdirSync(at('img')).map(f => 'img/' + f), 'js/street3d.js'); for (const f of need) assert.ok(list.includes(f), f); });
