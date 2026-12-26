// Packs the 3D street, the models and three.js into one file the game loads when it needs it, and each city and the hotel interiors into small ones of their own: npm run street
import { build } from 'esbuild';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const at = f => fileURLToPath(new URL(f, import.meta.url)), src = readFileSync(at('street.js'), 'utf8');
export const names = [...src.match(/export const FILES = \[(.*)\]/)[1].matchAll(/'(\w+)'/g)].map(m => m[1]).filter(n => existsSync(at(`cities/${n}.js`)) && (!process.env.CITY || ('pine,' + process.env.CITY).split(',').includes(n))); // CITY=mesa,frost works on just those
const tools = { name: 'tools', setup(b) { b.onResolve({ filter: /tools\.js$/ }, () => ({ path: './street3d.js', external: true })); } }; // those files get three.js and the models from the main file
const one = (entry, out, plugins = []) => build({ entryPoints: [at(entry)], outfile: out, bundle: true, format: 'esm', minify: true, target: 'es2022', charset: 'ascii', legalComments: 'inline', write: false, logLevel: 'error', plugins }).then(r => r.outputFiles[0].text);
export const pack = async (only = names) => ({ 'street3d.js': await one('street.js', 'street3d.js'), 'inside3d.js': await one('indoors.js', 'inside3d.js', [tools]), ...Object.fromEntries(await Promise.all(only.map(async n => [`city-${n}.js`, await one(`cities/${n}.js`, `city-${n}.js`, [tools])]))) });
if (process.argv[1] === fileURLToPath(import.meta.url)) { const files = await pack(); for (const f in files) { writeFileSync(at('../public/js/' + f), files[f]); console.log(f, Math.round(files[f].length / 1024) + ' KB'); } }
