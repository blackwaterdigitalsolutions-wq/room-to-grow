// Test helper: the names on the left of an object literal in a source file, so a test can list every button in the game
// top-level keys of the object literal that starts at the { after `from`
export function keysOf(src, from) {
  let i = src.indexOf('{', from), depth = 0, keys = [], want = true; const skipStr = q => { for (i++; src[i] !== q; i++) { if (src[i] === '\\') i++; else if (q === '`' && src[i] === '$' && src[i + 1] === '{') { let d = 1; for (i += 2; d; i++) { if ('\'"`'.includes(src[i])) { skipStr(src[i]); continue; } if (src[i] === '{') d++; if (src[i] === '}') d--; } i--; } } };
  for (; i < src.length; i++) {
    const c = src[i]; if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); continue; } if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === '/' && /[(,=:\[!&|?{};]\s*$/.test(src.slice(Math.max(0, i - 6), i))) { for (i++; src[i] !== '/' ; i++) { if (src[i] === '\\') i++; if (src[i] === '[') while (src[i] !== ']') { if (src[i] === '\\') i++; i++; } } continue; }
    if (depth === 1 && want) { const m = /^\s*(?:([A-Za-z_$][\w$]*)|'([^']+)')\s*(?::|\()/.exec(src.slice(i, i + 80)); if (m) { keys.push(m[1] || m[2]); want = false; i += m[0].length - 1; if (src[i] === '(') depth++; continue; } }
    if ('\'"`'.includes(c)) { skipStr(c); continue; } if ('{[('.includes(c)) { depth++; if (depth === 1) want = true; } else if ('}])'.includes(c)) { if (!--depth) return keys; } else if (c === ',' && depth === 1) want = true;
  } throw Error('never closed');
}
