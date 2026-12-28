// Compare the generated city layouts across runtimes (#541). Run with Node for JSON, or bundle
// with esbuild --bundle --format=iife --platform=browser and read window.auditCityLayouts() in a browser.
import * as avalon from '../../models/cities/avalon.js';
import * as pine from '../../models/cities/pine.js';
import * as kings from '../../models/cities/kings.js';
import * as millbrook from '../../models/cities/millbrook.js';
import * as calder from '../../models/cities/calder.js';
import * as merrin from '../../models/cities/merrin.js';
import * as mesa from '../../models/cities/mesa.js';
import * as halden from '../../models/cities/halden.js';
import * as frost from '../../models/cities/frost.js';
import * as vine from '../../models/cities/vine.js';
import * as brisa from '../../models/cities/brisa.js';
import * as carrow from '../../models/cities/carrow.js';
import * as silver from '../../models/cities/silver.js';
import * as coral from '../../models/cities/coral.js';
import * as aurelia from '../../models/cities/aurelia.js';

const cities = { avalon, pine, kings, millbrook, calder, merrin, mesa, halden, frost, vine, brisa, carrow, silver, coral, aurelia };
export const audit = () => Object.fromEntries(Object.entries(cities).map(([name, { city: c, N }]) => [name, {
  lots: c.plan?.lots, rentals: c.plan?.rentals, big: c.plan?.big, view: c.plan?.view,
  spots: c.plan && c.spots?.(() => [0, 0]), gifts: c.plan && c.gifts?.(() => [0, 0]),
  dest: c.dest?.at, arches: c.gates?.arch, site: c.site?.at,
  roadSamples: N?.all.map(r => ({ name: r.name, length: r.len, points: r.lane.P }))
}]));

if (typeof window === 'undefined') console.log(JSON.stringify(audit()));
else window.auditCityLayouts = audit;
