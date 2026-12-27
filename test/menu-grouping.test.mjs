import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

test('menu keeps every existing action and groups settings and sync',()=>{
 const src=ui.slice(ui.indexOf('  const pMenu ='),ui.indexOf('\n',ui.indexOf('  const pMenu =')));
 for(const action of ['title','askretire','new','postcard','syncnow','syncpull','syncoff','syncon','syncjoin','savecode','loadcode','music','fx','three','stats','weeklytitle','weeklyleave']) assert.ok(src.includes("'"+action+"'"),action);
 assert.match(src,/<h3>Game<\/h3>.*<h3>Newspaper and postcards<\/h3>.*<h3 id="saves">Saved games<\/h3>/);
 assert.match(src,/<h3>Sync between devices<\/h3>.*<h3>Move one game by hand<\/h3>.*<h3>Sound and city view<\/h3>.*<h3>Privacy<\/h3>/);
 assert.ok(src.includes("intro ? ''"));
});
