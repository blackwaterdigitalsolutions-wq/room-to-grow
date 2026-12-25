// Packs the 3D street, the models and three.js into one file the game loads when it needs it: npm run street
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
const at = f => fileURLToPath(new URL(f, import.meta.url));
export const pack = async write => (await build({ entryPoints: [at('street.js')], outfile: at('../public/js/street3d.js'), bundle: true, format: 'esm', minify: true, target: 'es2022', charset: 'ascii', legalComments: 'inline', write, logLevel: 'error' })).outputFiles?.[0].text;
if (process.argv[1] === fileURLToPath(import.meta.url)) await pack(true);
