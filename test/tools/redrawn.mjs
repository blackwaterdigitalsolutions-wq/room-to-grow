// The cities drawn since #448, each with a street plan of its own: [file name, place in the game]. A new one is found by itself
import { readFileSync, readdirSync } from 'node:fs';
const at = f => new URL('../../models/' + f, import.meta.url), order = readFileSync(at('street.js'), 'utf8').match(/FILES = \[([^\]]+)\]/)[1].split(',').map(s => s.trim().replace(/'/g, ''));
export const redrawn = readdirSync(at('cities/')).map(f => f.slice(0, -3)).filter(n => /^export const N = network\(/m.test(readFileSync(at(`cities/${n}.js`), 'utf8'))).map(n => [n, Math.max(0, order.indexOf(n))]).sort((a, b) => a[1] - b[1]);
