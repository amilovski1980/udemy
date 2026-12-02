// Vérifie que les vidéos du catalogue répondent en 200 et servent du mp4.
import { readFileSync } from 'fs';

const s = readFileSync('data/courses.ts', 'utf8');
const urls = [...new Set([...s.matchAll(/https:\/\/[^'\s]+\.mp4/g)].map((m) => m[0]))];

let ok = 0;
for (const url of urls) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    const type = res.headers.get('content-type') ?? '';
    const good = res.ok && type.includes('mp4');
    if (good) ok += 1;
    console.log(good ? 'OK  ' : 'FAIL', res.status, type, url);
  } catch (e) {
    console.log('FAIL ERR', e.message, url);
  }
}
console.log(`\n${ok}/${urls.length} vidéos servies correctement`);
process.exitCode = ok === urls.length ? 0 : 1;
