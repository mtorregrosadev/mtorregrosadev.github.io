// Checks that the FALLBACK object in main.js matches translations.json exactly.
// Run from the repo root: node tools/check-i18n.mjs
import { readFileSync } from 'fs';

const src = readFileSync('main.js', 'utf8');
const start = src.indexOf('const FALLBACK = ') + 'const FALLBACK = '.length;
let depth = 0, end = start;
for (; end < src.length; end++) {
  if (src[end] === '{') depth++;
  else if (src[end] === '}' && --depth === 0) break;
}
const fallback = (0, eval)('(' + src.slice(start, end + 1) + ')');
const json = JSON.parse(readFileSync('translations.json', 'utf8'));

let problems = 0;
for (const lang of new Set([...Object.keys(json), ...Object.keys(fallback)])) {
  const a = json[lang] || {}, b = fallback[lang] || {};
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (a[key] === b[key]) continue;
    problems++;
    if (!(key in a)) console.log(`${lang} ${key}: only in main.js`);
    else if (!(key in b)) console.log(`${lang} ${key}: only in translations.json`);
    else console.log(`${lang} ${key}: the two texts differ`);
  }
}
const keys = Object.fromEntries(Object.entries(json).map(([l, t]) => [l, Object.keys(t).length]));
console.log(problems ? `${problems} difference(s)` : `OK: main.js and translations.json match (${JSON.stringify(keys)})`);
process.exit(problems ? 1 : 0);
