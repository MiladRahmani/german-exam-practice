// Validates every test against js/blueprint.js, writes js/manifest.js.
// usage: node tools/validate.mjs [test-id ...]   (with ids: check only, no manifest)
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
export const BP = vm.runInNewContext(read('js/blueprint.js') + ';BLUEPRINT');
export function load(id) {
  let t; vm.runInNewContext(read(`tests/${id}.js`), { registerTest: (x) => { t = x; } });
  return JSON.parse(JSON.stringify(t));
}
const wc = (s) => (String(s || '').match(/[\p{L}\p{N}][\p{L}\p{N}\-.:']*/gu) || []).length;
const VOICES = ['f1', 'f2', 'm1', 'm2'];

export function check(id) {
  const t = load(id), e = [], bp = BP[t.format];
  const err = (w, m) => e.push(`${w}: ${m}`);
  if (t.id !== id) err('id', `is ${t.id}`);
  if (!bp) return [`format ${t.format} unknown`];
  if (t.level !== t.format.slice(0, 2)) err('level', 'does not match format');
  for (const k of ['title', 'summary']) if (!t[k]) err(k, 'missing');
  for (const [name, sec] of Object.entries(bp.sections)) {
    const s = t[name]; if (!s) { err(name, 'missing'); continue; }
    if (sec.parts) {
      if (s.parts?.length !== sec.parts.length) { err(name, `needs ${sec.parts.length} parts`); continue; }
      sec.parts.forEach((p, i) => part(name, p, s.parts[i], `${name} T${i + 1}`));
    } else {
      if (s.tasks?.length !== sec.tasks.length) { err(name, `needs ${sec.tasks.length} tasks`); continue; }
      sec.tasks.forEach((p, i) => task(p, s.tasks[i], `${name} T${i + 1}`));
    }
  }
  function part(name, p, d, w) {
    const blocks = d.blocks || []; const items = blocks.flatMap((b) => b.items || []);
    if (!d.context && !['A1'].includes(t.format)) err(w, 'context missing');
    if (items.length !== p.n) err(w, `${items.length} items, needs ${p.n}`);
    if (p.blocks && blocks.length !== p.blocks) err(w, `${blocks.length} blocks, needs ${p.blocks}`);
    if (p.options) {
      const o = d.options || [];
      if (o.length !== p.options) err(w, `${o.length} options, needs ${p.options}`);
      o.forEach((x, j) => { if (x.key !== String.fromCharCode(97 + j)) err(w, `option ${j} key ${x.key}`); if (!x.title && !x.text) err(w, `option ${x.key} empty`); });
    }
    if (p.example && (!d.example?.q || !d.example?.answer)) err(w, 'example missing');
    const used = {}, tally = {}; let none = 0;
    items.forEach((it, j) => {
      const at = `${w} item ${j + 1}`;
      const kind = p.kind === 'mix' ? (j % 2 ? 'mc' : 'rf') : p.kind;
      if (it.type !== kind) err(at, `type ${it.type}, needs ${kind}`);
      if (!it.q && !p.gaps) err(at, 'q missing');
      if (!it.why || wc(it.why) < 4) err(at, 'why missing');
      tally[it.answer] = (tally[it.answer] || 0) + 1;
      if (kind === 'rf' && typeof it.answer !== 'boolean') err(at, 'answer must be boolean');
      if (kind === 'mc') {
        if (it.options?.length !== p.opts) err(at, `needs ${p.opts} options`);
        if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= p.opts) err(at, 'answer index');
        if (new Set((it.options || []).map(String)).size !== it.options?.length) err(at, 'duplicate options');
      }
      if (kind === 'match') {
        if (it.answer === p.none) { none++; return; }
        if (!(d.options || []).some((o) => o.key === it.answer)) err(at, `answer ${it.answer} not an option`);
        if (!p.reuse && used[it.answer]) err(at, `option ${it.answer} used twice`);
        if (p.example && d.example?.answer === it.answer) err(at, 'uses the example option');
        used[it.answer] = 1;
      }
    });
    if (p.noneCount && (none < p.noneCount[0] || none > p.noneCount[1])) err(w, `${none} no-match items`);
    if (['rf', 'mc'].includes(p.kind) && p.n >= 4) {
      const max = Math.max(...Object.values(tally));
      if (max > (p.kind === 'rf' || p.opts === 2 ? Math.ceil(p.n * 0.7) : Math.ceil(p.n * 0.6))) err(w, `answers unbalanced ${JSON.stringify(tally)}`);
    }
    if (p.kind === 'mix') {
      const mc = items.filter((x) => x.type === 'mc'), rf = items.filter((x) => x.type === 'rf');
      if (new Set(mc.map((x) => x.answer)).size < 2 || new Set(rf.map((x) => x.answer)).size < 2) err(w, 'answers unbalanced');
    }
    if (p.reuse && Object.keys(tally).length !== p.options) err(w, 'every person needs at least one answer');
    if (p.gaps) {
      const body = blocks.flatMap((b) => b.texts || []).map((x) => x.body).join(' ');
      for (let g = 1; g <= p.n; g++) if (body.split(`[[${g}]]`).length !== 2) err(w, `gap [[${g}]] must occur once`);
    }
    if (name === 'hoeren') blocks.forEach((b, j) => {
      const l = b.audio?.lines || [];
      if (!l.length) err(w, `block ${j + 1} has no audio`);
      l.forEach((x) => { if (!VOICES.includes(x.v) || !x.t) err(w, `block ${j + 1} bad line`); });
      const who = {}; l.forEach((x) => { if (who[x.s] && who[x.s] !== x.v) err(w, `speaker ${x.s} changes voice`); who[x.s] = x.v; });
    });
    else if (p.words) {
      const n = blocks.flatMap((b) => b.texts || []).reduce((a, x) => a + wc(x.title) + wc(x.body), 0)
        + (d.options || []).reduce((a, x) => a + wc(x.title) + wc(x.text), 0)
        + (p.options && !p.gaps && !p.reuse ? items.reduce((a, x) => a + wc(x.q), 0) : 0);
      if (n < p.words) err(w, `only ${n} words, needs ${p.words}`);
    }
  }
  function task(p, d, w) {
    if (!d.prompt) err(w, 'prompt missing');
    if (p.type === 'form') {
      const f = (d.fields || []).filter((x) => x.answer);
      if (!d.story) err(w, 'story missing');
      if (f.length !== 5) err(w, `${f.length} blanks, needs 5`);
      if (f.some((x) => !Array.isArray(x.answer) || !x.answer.length)) err(w, 'answer must be an array');
      return;
    }
    if (p.themes) {
      if (d.themes?.length !== p.themes) err(w, `needs ${p.themes} themes`);
      d.themes?.forEach((x) => { if (x.points?.length !== p.themePoints) err(w, `theme needs ${p.themePoints} points`); });
    }
    if (p.points && d.points?.length !== p.points) err(w, `needs ${p.points} points`);
    if (p.quote && !d.quote) err(w, 'quote missing');
    if (!d.model) err(w, 'model missing');
    if (p.type === 'text') {
      const n = wc(d.model), lo = p.words[0] * 0.9, hi = p.words[1] * 1.3;
      if (n < lo || n > hi) err(w, `model has ${n} words, allowed ${Math.ceil(lo)}-${Math.floor(hi)}`);
    } else if (!d.phrases?.length) err(w, 'phrases missing');
  }
  return e;
}
if (process.argv[1] === import.meta.filename) {
  const all = fs.readdirSync(path.join(root, 'tests')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3)).sort();
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : all;
  let bad = 0;
  for (const id of ids) {
    let e; try { e = check(id); } catch (x) { e = [`cannot load: ${x.message}`]; }
    if (e.length) bad++;
    console.log(`${e.length ? 'FAIL' : 'ok  '} ${id}`); e.forEach((m) => console.log('     ' + m));
  }
  if (ids === all && !bad) {
    const m = all.map((id) => { const { level, format, title, summary } = load(id); return { id, level, format, title, summary }; });
    fs.writeFileSync(path.join(root, 'js/manifest.js'), `/* generated by tools/validate.mjs */\nconst MANIFEST = ${JSON.stringify(m, null, 1)};\n`);
    console.log(`${all.length} tests valid, manifest written`);
  }
  process.exit(bad ? 1 : 0);
}
