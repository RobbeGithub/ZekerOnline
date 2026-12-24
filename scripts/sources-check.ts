/** Run: npm run check:sources. Every mission says where its explanation comes from, when it was checked and what isn't checked yet. */
import { MISSIONS, MISSIONS_BY_ID } from '../src/content/missions';
import { SOURCES, sourceLines } from '../src/content/sources';

let fail = 0;
let count = 0;
const check = (ok: boolean, what: string) => {
  count++;
  if (!ok) {
    fail++;
    console.log(`FAIL ${what}`);
  }
};

const today = new Date().toISOString().slice(0, 10);
const old = new Date(Date.now() - 183 * 86400000).toISOString().slice(0, 10);
for (const m of MISSIONS) {
  const s = SOURCES[m.id];
  check(Boolean(s), `${m.id}: has an entry in src/content/sources.ts`);
  if (!s) continue;
  check(!s.checked || (/^\d{4}-\d\d-\d\d$/.test(s.checked) && s.checked >= '2026-12-01' && s.checked <= today), `${m.id}: date ${s.checked}`);
  check(!s.checked || s.from.length > 0, `${m.id}: a date needs a source`);
  check(new Set(s.from).size === s.from.length && s.from.every((x) => x.trim() === x && x.length > 1), `${m.id}: sources`);
  check(!s.open || (s.open.endsWith('.') && !/['"]/.test(s.open)), `${m.id}: what is still open`);
  const lines = sourceLines(m.id);
  check(lines.length >= 1 && lines.every((x) => /^[A-Z].*\.$/.test(x)), `${m.id}: whole sentences`);
}
for (const id of Object.keys(SOURCES)) check(Boolean(MISSIONS_BY_ID[id]), `${id}: this mission doesn't exist (any more)`);

const list = (f: (id: string) => boolean) => MISSIONS.map((m) => m.id).filter((id) => SOURCES[id] && f(id));
console.log(`info: no source yet: ${list((id) => !SOURCES[id].from.length).join(', ') || 'none'}`);
console.log(`info: checked more than six months ago, or no date: ${list((id) => SOURCES[id].from.length > 0 && (SOURCES[id].checked ?? '') < old).join(', ') || 'none'}`);
console.log(`info: something still open: ${list((id) => Boolean(SOURCES[id].open)).length} of ${MISSIONS.length} missions`);
console.log(`${count - fail}/${count} passed`);
if (fail) process.exit(1);
