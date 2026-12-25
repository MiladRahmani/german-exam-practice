/* global BLUEPRINT, MANIFEST, Speech */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ABC = 'abcdefghijklmno';
const LABEL = { lesen: 'Lesen', hoeren: 'Hören', schreiben: 'Schreiben', sprechen: 'Sprechen' };
const ENGLISH = { lesen: 'Reading', hoeren: 'Listening', schreiben: 'Writing', sprechen: 'Speaking' };
const SKILLS = ['lesen', 'hoeren', 'schreiben', 'sprechen'];
const RATE = { A1: 0.8, A2: 0.87, B1: 0.95, B2: 1 };
const num = (n) => (Math.round(n * 10) / 10).toLocaleString('en-GB');
const wordCount = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}\-.:']*/gu) || []).length;

/* ---------- storage ---------- */
const KEY = 'pruefungsreif:v1';
let db = { mode: 'exam', tests: {} };
try { db = { ...db, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* start fresh */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* private window */ } };
const record = (id) => (db.tests[id] ??= { run: {}, done: {} });

/* ---------- tests ---------- */
const loaded = {};
let resolveTest = null;
window.registerTest = (t) => { loaded[t.id] = t; resolveTest?.(t); };
const getTest = (id) => loaded[id] || new Promise((ok, no) => {
  const el = document.createElement('script');
  resolveTest = ok; el.src = `tests/${id}.js`; el.onerror = () => no(new Error('missing'));
  document.head.append(el);
});

/* ---------- scoring ---------- */
const sectionMax = (bp, name) => bp.sections[name].max || bp.sectionMax;
const itemsOf = (part) => part.blocks.flatMap((b) => b.items);
const formBlanks = (task) => task.fields.filter((f) => f.answer);
const norm = (s) => String(s || '').toLowerCase().replace(/[.,;€]|euro/g, ' ').replace(/\s+/g, ' ').trim();
const blankRight = (field, value) => field.answer.some((a) => norm(a) === norm(value)) && norm(value) !== '';

function scoreSection(test, name, run) {
  const bp = BLUEPRINT[test.format]; const spec = bp.sections[name]; let raw = 0; let complete = true; const parts = [];
  if (spec.parts) {
    spec.parts.forEach((p, i) => {
      const items = itemsOf(test[name].parts[i]);
      const right = items.filter((it, j) => run.answers[`${i}.${j}`] === it.answer).length;
      parts.push([right, items.length]); raw += right * (p.pts || 1);
    });
  } else {
    spec.tasks.forEach((t, i) => {
      if (t.type === 'form') { const b = formBlanks(test[name].tasks[i]); const r = b.filter((f, j) => blankRight(f, run.answers[`${i}.${j}`])).length; raw += r; parts.push([r, b.length]); return; }
      const marks = t.rubric.map((_, j) => run.marks?.[`${i}.${j}`]);
      if (marks.some((m) => m === undefined)) complete = false;
      const max = t.rubric.reduce((a, r) => a + r[1][0], 0);
      const got = marks[0] === 0 && t.type === 'text' && test.format !== 'A1' ? 0 : marks.reduce((a, m) => a + (m || 0), 0);
      raw += got; parts.push([got, max]);
    });
  }
  const points = Math.min(raw * spec.factor, sectionMax(bp, name));
  return { points: test.format === 'B1' || test.format === 'B2' ? Math.round(points) : points, complete, parts };
}
function verdict(test, done) {
  const bp = BLUEPRINT[test.format]; const names = Object.keys(bp.sections);
  if (!names.every((n) => done[n]?.complete)) return null;
  const p = (n) => done[n].points; const total = names.reduce((a, n) => a + p(n), 0);
  const written = total - p('sprechen');
  const passed = { overall: () => Math.round(total) >= 60, a2: () => Math.round(total) >= 60 && written >= 45 && p('sprechen') >= 15, module: () => names.every((n) => p(n) >= 60), telc: () => written >= 135 && p('sprechen') >= 45 }[bp.pass]();
  return { total: bp.pass === 'module' ? total / 4 : total, max: bp.pass === 'module' ? 100 : bp.total, passed };
}

/* ---------- views ---------- */
let timer = null;
const show = (html, title) => { main.innerHTML = html; document.title = `${title} · Prüfungsreif`; };
const minutes = (spec) => `${spec.minutes}\u00a0min`;

function home() {
  const levels = ['A1', 'A2', 'B1', 'B2'];
  const best = (level, skill) => Math.max(-1, ...MANIFEST.filter((m) => m.level === level).map((m) => { const d = db.tests[m.id]?.done?.[skill]; return d?.complete ? (100 * d.points) / sectionMax(BLUEPRINT[m.format], skill) : -1; }));
  show(`<section class="hero"><h1>Practise the German exam before you sit it.</h1>
    <p>${MANIFEST.length} timed practice exams for A1 to B2. Each one covers reading, listening, writing and speaking, with the task types, timing and marking of the real papers. New to this? Read <a href="#/exam-day">how the real exams run</a>.</p></section>
    <section class="matrix" aria-labelledby="mh"><div><h2 id="mh">Your best results</h2><p>60% is the pass mark. Results stay in this browser.</p></div>
    <div class="scroll"><table><thead><tr><th scope="col">Level</th>${SKILLS.map((s) => `<th scope="col">${LABEL[s]}<small>${ENGLISH[s]}</small></th>`).join('')}</tr></thead><tbody>
    ${levels.map((l) => `<tr><th scope="row">${l}</th>${SKILLS.map((s) => { const b = best(l, s); return `<td>${b < 0 ? '<span class="none">–</span>' : `<span class="pct ${b >= 60 ? 'ok' : 'low'}">${Math.round(b)}%</span>`}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></section>
    ${levels.map((l) => { const list = MANIFEST.filter((m) => m.level === l); return `<section class="level" id="${l}"><header><h2>${l}</h2><p>${{ A1: 'First words: introduce yourself, understand signs and short messages.', A2: 'Everyday life: shopping, work, appointments and plans.', B1: 'Independent: give opinions, follow discussions, write e-mails.', B2: 'Confident: argue a position, follow talks and longer articles.' }[l]}</p></header>
      <ol class="tests">${list.map((m, i) => testRow(m, i)).join('')}</ol></section>`; }).join('')}`, 'German practice exams');
}
function testRow(m, i) {
  const r = db.tests[m.id]; const names = Object.keys(BLUEPRINT[m.format].sections);
  return `<li><a href="#/t/${m.id}"><span class="no">${i + 1}</span><span class="tt"><strong lang="de">${esc(m.title)}</strong><span>${esc(m.summary)}</span></span>
    ${m.format === 'B1T' ? '<span class="tag">telc style</span>' : ''}<span class="boxes" role="img" aria-label="${names.filter((n) => r?.done?.[n]).length} of 4 sections done">${names.map((n) => `<i class="${r?.done?.[n] ? 'x' : ''}" title="${LABEL[n]}"></i>`).join('')}</span></a></li>`;
}

function about() {
  show(`<article class="prose"><h1>About the exams</h1>
  <p>All texts, questions and listening scripts here are original. They were written for practice on the structure published by the exam providers. This site is independent and has no connection to the Goethe-Institut or telc, and a result here is an estimate, not a certificate.</p>
  <p><a href="#/exam-day">How the real exams run</a>, from registration to certificate.</p>
  <div class="scroll"><table><thead><tr><th>Format</th><th>Sections</th><th>To pass</th></tr></thead><tbody>${Object.values(BLUEPRINT).map((b) => `<tr><th scope="row">${b.name}</th><td>${Object.entries(b.sections).map(([n, s]) => `${LABEL[n]} ${minutes(s)}`).join('<br>')}</td><td>${b.passText}</td></tr>`).join('')}</tbody></table></div>
  <h2>Official practice papers</h2><p>Use these too. They come from the exam providers and include studio recordings.</p>
  <ul><li><a href="https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf">Goethe A1 model paper (PDF)</a></li><li><a href="https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf">Goethe A2 model paper (PDF)</a></li><li><a href="https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf">Goethe/ÖSD B1 model paper (PDF)</a></li><li><a href="https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf">Goethe B2 model paper (PDF)</a></li><li><a href="https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-b2/">telc German B2, with a free mock exam</a></li></ul>
  <h2>Listening voices</h2><p>Listening texts are read by the German voices on your device, so quality varies. Chrome, Edge and Safari usually work best. On a Mac you can add better German voices in System Settings, under Accessibility and Spoken Content.</p>
  <p><button class="btn" data-act="voice">Test the German voices</button> <span id="voice" role="status"></span></p>
  <h2>Writing and speaking</h2><p>No computer marks these reliably, so you mark yourself against a sample answer with the official criteria and points. Ask a teacher or a friend for a second opinion when it matters.</p>
  <h2>Your data</h2><p>Answers and results are stored only in this browser. Speaking recordings are never saved or sent and disappear when you leave the page.</p><p><button class="btn quiet" data-act="reset">Delete all my results</button></p></article>`, 'About the exams');
}

async function overview(id) {
  const t = await getTest(id); const bp = BLUEPRINT[t.format]; const r = record(id); const names = Object.keys(bp.sections); const v = verdict(t, r.done);
  const next = names.find((n) => !r.done[n]);
  show(`<p class="crumb"><a href="#/">All tests</a></p><header class="thead"><span class="lvl">${t.level}</span><div><h1 lang="de">${esc(t.title)}</h1><p>${bp.name}. Pass mark: ${bp.passText}.</p></div></header>
  ${v ? `<div class="verdict ${v.passed ? 'ok' : 'low'}"><strong>${v.passed ? 'Passed' : 'Not passed yet'}</strong><span>${num(v.total)} of ${v.max} points${bp.pass === 'module' ? ' on average' : ''}</span></div>` : ''}
  <fieldset class="mode"><legend>Mode</legend>${[['exam', 'Exam', 'Timer runs, audio plays as often as in the exam, answers at the end.'], ['practice', 'Practice', 'No timer, unlimited audio, check each part as you go.']].map(([k, n, d]) => `<label><input type="radio" name="mode" value="${k}" ${db.mode === k ? 'checked' : ''}><span><strong>${n}</strong>${d}</span></label>`).join('')}</fieldset>
  <ol class="sections">${names.map((n) => { const s = bp.sections[n]; const d = r.done[n]; const busy = r.run[n]; const label = busy ? 'Continue' : d ? 'Take again' : 'Start'; return `<li><div><h2>${s.label || LABEL[n]}</h2><p>${ENGLISH[n]}, ${minutes(s)}, ${(s.parts || s.tasks).length} ${(s.parts || s.tasks).length === 1 ? 'part' : 'parts'}</p></div>
    <span class="score">${d ? (d.complete ? `${num(d.points)} / ${sectionMax(bp, n)}` : 'Not marked yet') : ''}</span><span class="acts">${d ? `<a class="btn quiet" href="#/t/${id}/${n}/result">${d.complete ? 'Review' : 'Mark it'}</a>` : ''}<a class="btn ${n === next ? 'main' : ''}" href="#/t/${id}/${n}">${label}</a></span></li>`; }).join('')}</ol>`, t.title);
}

/* ---------- running a section ---------- */
let ctx = null; // { t, bp, name, spec, run, review }
const isPractice = () => ctx.run.mode === 'practice';
const revealed = (i) => ctx.review || (isPractice() && ctx.run.checked?.[i]);

async function runSection(id, name) {
  const t = await getTest(id); const bp = BLUEPRINT[t.format]; const spec = bp.sections[name]; if (!spec) return home();
  const r = record(id);
  let run = r.run[name];
  if (!run) { run = r.run[name] = { mode: db.mode, answers: {}, plays: {}, checked: {}, part: 0, phase: spec.prep && db.mode === 'exam' ? 'prep' : 'work' }; run.deadline = run.mode === 'exam' ? Date.now() + 60000 * (run.phase === 'prep' ? spec.prep : spec.minutes) : null; save(); }
  ctx = { t, bp, name, spec, run, review: false };
  drawSection(); if (run.deadline) startClock();
}
function drawSection() {
  const { t, spec, name, run } = ctx; const list = spec.parts || spec.tasks; const i = run.part;
  show(`<div class="bar"><a href="#/t/${t.id}" class="leave">${t.level} · ${spec.label || LABEL[name]}</a>
    <div class="ptabs" role="group" aria-label="Parts">${list.map((_, j) => `<button data-act="part" data-i="${j}" ${j === i ? 'aria-current="step"' : ''}>Teil ${j + 1}</button>`).join('')}</div>
    <span class="count" id="count"></span>${run.deadline ? '<span class="clock" id="clock" role="timer"></span>' : ''}<button class="btn main" data-act="finish">Finish</button></div>
    ${run.phase === 'prep' ? `<div class="note">Preparation time. Read the tasks and make notes. <button class="btn" data-act="startspeak">Start speaking now</button></div>` : ''}
    ${spec.parts ? partView(i) : taskView(i)}
    <div class="pager">${i > 0 ? `<button class="btn quiet" data-act="part" data-i="${i - 1}">Back to Teil ${i}</button>` : '<span></span>'}${isPractice() && spec.parts && !revealed(i) ? '<button class="btn" data-act="check">Check this part</button>' : ''}${i < list.length - 1 ? `<button class="btn main" data-act="part" data-i="${i + 1}">Go to Teil ${i + 2}</button>` : '<button class="btn main" data-act="finish">Finish</button>'}</div>`, `${t.title}: ${LABEL[name]}`);
  updateCount(); tick();
}
const offsetOf = (i) => ctx.t[ctx.name].parts.slice(0, i).reduce((a, p) => a + itemsOf(p).length, 0);

// A test's own context line replaces the generic opening („Sie hören ein Interview.“), never the number of plays.
const ownIntro = (instr) => instr.replace(/^(?:Teil \d: )?Sie (?:hören|lesen)(?![^.]*(?:einmal|zweimal))[^.]*\. /, '');
function partView(i) {
  const { t, name, spec, run } = ctx; const p = spec.parts[i]; const d = t[name].parts[i]; const base = offsetOf(i); let j = 0;
  const show1 = revealed(i); const listening = name === 'hoeren';
  const options = d.options ? `<div class="opts ${d.options.some((o) => o.text) ? 'cards' : 'short'} ${d.options.some((o) => o.icon) ? 'icons' : ''}" lang="de">${d.options.map((o) => `<div class="opt" ><b>${o.key}</b>${o.icon ? `<span class="ico" aria-hidden="true">${esc(o.icon)}</span>` : ''}<div>${o.title ? `<strong>${esc(o.title)}</strong>` : ''}${o.text ? `<p>${esc(o.text)}</p>` : ''}</div></div>`).join('')}</div>` : '';
  const example = d.example ? `<div class="example" lang="de"><span>Beispiel</span><p>${esc(d.example.q)}</p><b>${esc(d.example.answer)}</b></div>` : '';
  const blocks = d.blocks.map((b, k) => {
    const start = j; const texts = (b.texts || []).map((x) => `<div class="paper" lang="de">${x.title ? `<h3>${esc(x.title)}</h3>` : ''}<div class="body">${esc(x.body).replace(/\[\[(\d+)\]\]/g, (_, g) => `<span class="gap" data-gap="${i}.${g - 1}">${base + Number(g)}</span>`)}</div></div>`).join('');
    const items = b.items.map((it) => itemView(it, `${i}.${j}`, base + ++j, p, d, show1)).join('');
    const audio = listening ? audioView(b, `${i}.${k}`, p, show1) : '';
    const range = b.items.length > 1 ? `Aufgaben ${base + start + 1} bis ${base + j}` : `Aufgabe ${base + j}`;
    const wide = texts && b.items.length > 1 && !p.gaps;
    return `<section class="block ${wide ? 'split' : ''} ${b.texts?.length === 2 && b.items.length === 1 ? 'pair' : ''}" aria-label="${range}">${audio}${texts ? `<div class="texts">${texts}</div>` : ''}<div class="items">${items}</div></section>`;
  });
  const showOptsFirst = options && !(p.gaps && blocks.length);
  return `<div class="ihead"><h1>Teil ${i + 1}</h1><p lang="de">${d.context ? `${esc(d.context)} ` : ''}${d.context ? ownIntro(p.instr) : p.instr}</p>${p.min ? `<small>Suggested time: ${p.min} minutes</small>` : ''}${p.readSeconds ? `<small>Read the questions first. The exam gives you ${p.readSeconds} seconds.</small>` : ''}</div>
    ${d.options && p.reuse && d.options[0].text ? `<div class="split">${`<div class="texts">${options}</div>`}<div class="items">${example}${blocks.join('')}</div></div>` : `${showOptsFirst ? options : ''}${example}${p.gaps && options ? blocks.join('').replace('<div class="items">', `${options}<div class="items">`) : blocks.join('')}`}`;
}
function choice(id, value, label, state, short) {
  const { checked, right, locked, dim } = state;
  return `<label class="ch ${short ? 'sq' : ''} ${locked && right ? 'right' : ''} ${locked && checked && !right ? 'wrong' : ''} ${dim ? 'dim' : ''}"><input type="radio" name="q${id}" data-q="${id}" value="${esc(value)}" ${checked ? 'checked' : ''} ${locked ? 'disabled' : ''}><i aria-hidden="true"></i><span>${label}</span></label>`;
}
function itemView(it, id, n, p, d, locked) {
  const a = ctx.run.answers[id]; let c = ''; const st = (v) => ({ checked: a === v, right: it.answer === v, locked });
  if (it.type === 'rf') { const l = p.kind === 'mix' ? ['Richtig', 'Falsch'] : p.labels || ['Richtig', 'Falsch']; c = `<div class="row">${choice(id, 'true', l[0], st(true))}${choice(id, 'false', l[1], st(false))}</div>`; }
  if (it.type === 'mc') c = `<div class="col">${it.options.map((o, k) => choice(id, String(k), `<b>${ABC[k]}</b> ${esc(o)}`, st(k))).join('')}</div>`;
  if (it.type === 'match') {
    const persons = p.reuse; const keys = [...d.options.map((o) => o.key), ...(p.none ? [p.none] : [])].filter((k) => k !== d.example?.answer);
    c = `<div class="row keys">${keys.map((k) => { const o = d.options.find((x) => x.key === k); return choice(id, k, persons ? `<b>${k}</b> ${esc(o.title)}` : k.toUpperCase() === 'X' ? 'X' : k, st(k), !persons); }).join('')}</div>`;
  }
  const verdictText = locked ? `<p class="why ${a === it.answer ? 'ok' : 'low'}"><strong>${a === it.answer ? 'Correct.' : a === undefined ? 'No answer.' : 'Not correct.'}</strong> ${esc(it.why)}</p>` : '';
  return `<fieldset class="item" id="i${id.replace('.', '-')}"><legend lang="de"><span class="n">${n}</span><span>${it.q ? esc(it.q) : `<span class="muted">Lücke ${n}</span>`}</span></legend><div lang="de">${c}</div>${verdictText}</fieldset>`;
}
function audioView(b, id, p, open) {
  const used = ctx.run.plays[id] || 0; const free = isPractice() || ctx.review; const left = p.plays - used;
  return `<div class="audio"><button class="play" data-act="play" data-b="${id}" ${!free && left <= 0 ? 'disabled' : ''}><span aria-hidden="true"></span><em>${free ? 'Play' : left <= 0 ? 'Played' : 'Play'}</em></button>
    <div><strong lang="de">${esc(b.audio.scene || 'Hörtext')}</strong><small data-left="${id}">${free ? `The exam plays this ${p.plays === 1 ? 'once' : 'twice'}.` : left <= 0 ? 'No plays left.' : left === 1 ? '1 play left' : `${left} plays left`}</small></div>
    ${open ? `<details><summary>Transcript</summary><div class="script" lang="de">${b.audio.lines.map((l) => `<p><b>${esc(l.s)}:</b> ${esc(l.t)}</p>`).join('')}</div></details>` : ''}</div>`;
}

/* ---------- writing and speaking tasks ---------- */
const HINT = {
  'Aufgabenerfüllung': 'Did you cover every point, in enough detail and at the right length?', 'Erfüllung': 'Did you cover every point, in enough detail and in a suitable tone?', 'Inhalt': 'Did you cover all four points properly?',
  'Sprache': 'Is your range right for the level, and do mistakes get in the way?', 'Kohärenz': 'Does it have a clear order, with sentences linked by connectors?', 'Wortschatz': 'Is your vocabulary varied and precise for the level?', 'Wortschatz, Register': 'Varied vocabulary, and the right du or Sie?',
  'Strukturen': 'Verb position, endings, tenses and spelling: varied and mostly correct?', 'Interaktion': 'Did you ask, react and keep the conversation going?', 'Fragen/Antworten': 'Could you answer likely questions, and ask one yourself?',
  'Kommunikative Gestaltung': 'Greeting, closing, tone, order and links between sentences.', 'Formale Richtigkeit': 'Grammar, word order and spelling.', 'Kontaktaufnahme': 'Fluent, natural answers about yourself, with questions back.',
};
const hint = (name) => HINT[name] || HINT[name.replace(/ \(.*/, '')] || (/^Punkt/.test(name) ? 'Did you answer this point clearly?' : /^Aussprache/.test(name) ? 'Listen back: melody, word stress, ü, ö, ch and r.' : /Kommunikative/.test(name) ? 'Greeting at the start, closing at the end?' : 'Complete and easy to understand?');

// Diaries come as "Kalender A: 9–11 Uhr … | 11–14 Uhr …"; show each one as a card with a line per entry.
function pointList(points) {
  const diary = (x) => x.match(/^(Kalender [AB][^:]*): ([\s\S]+)$/);
  const plain = points.filter((x) => !diary(x)); const cards = points.map(diary).filter(Boolean);
  return `${plain.length ? `<ul class="points" lang="de">${plain.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${cards.length ? `<div class="themes" lang="de">${cards.map(([, name, rest]) => `<div class="paper"><h3>${esc(name)}</h3><div class="body">${esc(rest.split(/ (?:\||·) |\n/).join('\n'))}</div></div>`).join('')}</div>` : ''}`;
}
function taskView(i) {
  const { t, name, spec, run, review } = ctx; const p = spec.tasks[i]; const d = t[name].tasks[i]; const id = `t${i}`;
  let body = '';
  const cue = `${d.quote ? `<blockquote class="paper" lang="de"><div class="body">${esc(d.quote)}</div></blockquote>` : ''}${d.points ? pointList(d.points) : ''}${d.cards ? `<ul class="cues" lang="de">${d.cards.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${d.themes ? `<div class="themes" lang="de">${d.themes.map((x, k) => `<div class="paper"><h3>Thema ${k + 1}: ${esc(x.title)}</h3><ol>${x.points.map((y) => `<li>${esc(y)}</li>`).join('')}</ol></div>`).join('')}</div>` : ''}`;
  if (p.type === 'form') {
    let j = 0;
    body = `<div class="paper" lang="de"><div class="body">${esc(d.story)}</div></div><div class="form" lang="de">${d.fields.map((f) => { if (!f.answer) return `<div><span>${esc(f.label)}</span><b>${esc(f.value)}</b></div>`; const k = `${i}.${j++}`; const v = run.answers[k] || ''; const ok = blankRight(f, v); return `<label class="${review ? (ok ? 'right' : 'wrong') : ''}"><span>${esc(f.label)}</span><input type="text" data-text="${k}" value="${esc(v)}" autocomplete="off" spellcheck="false" ${review ? 'disabled' : ''}>${review && !ok ? `<em>${esc(f.answer[0])}</em>` : ''}</label>`; }).join('')}</div>`;
  } else if (p.type === 'text') {
    const v = run.answers[id] || ''; const target = p.words[0] === p.words[1] ? `circa ${p.words[0]}` : `${p.words[0]}–${p.words[1]}`;
    body = `${cue}${review ? compare(v, d, p, i, target) : `<label class="write"><span>Ihr Text</span><textarea data-text="${id}" data-words lang="de" rows="${p.words[1] > 90 ? 16 : 9}" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(v)}</textarea></label><p class="wc"><span data-wc="${id}">${wordCount(v)}</span> Wörter, Ziel ${target}</p>`}`;
  } else {
    const rec = recordings[`${t.id}.${i}`];
    body = `${cue}<div class="rec">${review ? '' : `<button class="btn" data-act="rec" data-i="${i}"><i aria-hidden="true"></i><span>${rec ? 'Record again' : 'Record your answer'}</span></button><span class="muted" data-rec="${i}">Aim for about ${Math.round(p.seconds / 60)} ${p.seconds < 90 ? 'minute' : 'minutes'}. No partner? Play both roles.</span>`}${rec ? `<audio controls src="${rec}"></audio>` : review ? '<span class="muted">No recording for this part.</span>' : ''}</div>
      ${review || isPractice() ? `<details ${review ? 'open' : ''}><summary>Useful phrases</summary><ul class="cues" lang="de">${d.phrases.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
      ${review ? `<h2>Sample answer</h2><div class="paper" lang="de"><div class="body">${esc(d.model)}</div></div><button class="btn quiet" data-act="model" data-i="${i}">Listen to the sample</button>${marks(p, i)}` : ''}`;
  }
  return `<div class="ihead"><h1>Teil ${i + 1}</h1><p lang="de">${p.instr.replace(/^Teil \d: /, '')}</p>${p.min ? `<small>Suggested time: ${p.min} minutes</small>` : ''}</div><div class="task"><p class="prompt" lang="de">${esc(d.prompt)}</p>${body}</div>`;
}
function compare(v, d, p, i, target) {
  const n = wordCount(v); const short = n < p.words[0] / 2;
  return `<div class="compare"><div><h2>Your text</h2><div class="paper" lang="de"><div class="body">${esc(v) || '<span class="muted">Nothing written.</span>'}</div></div><p class="wc">${n} Wörter, Ziel ${target}</p>${short && ctx.t.format !== 'A1' ? '<p class="note">This is under half the required length. In the exam it would score 0.</p>' : ''}${v ? `<button class="btn quiet" data-act="copy" data-i="${i}">Copy text and task for feedback</button>` : ''}</div><div><h2>Sample answer</h2><div class="paper" lang="de"><div class="body">${esc(d.model)}</div></div></div></div>${marks(p, i)}`;
}
function marks(p, i) {
  return `<h2>Mark yourself</h2><p class="muted">Highest points: fully right for the level. Middle: partly. 0: missing or not understandable.</p><div class="marks">${p.rubric.map(([name, pts], j) => `<fieldset><legend><strong lang="de">${name}</strong><span>${hint(name)}</span></legend><div class="row keys">${pts.map((x) => `<label class="ch sq"><input type="radio" name="m${i}.${j}" data-m="${i}.${j}" value="${x}" ${ctx.run.marks?.[`${i}.${j}`] === x ? 'checked' : ''}><i aria-hidden="true"></i><span>${num(x)}</span></label>`).join('')}</div></fieldset>`).join('')}</div>`;
}

/* ---------- results ---------- */
function finish(auto) {
  const { t, name, run, spec } = ctx;
  if (!auto) { const open = openCount(); if (open && !confirm(`${open} ${open === 1 ? 'answer is' : 'answers are'} still empty. Finish anyway?`)) return; }
  stopRecording(); Speech.stop();
  const r = record(t.id); delete r.run[name];
  const result = { answers: run.answers, marks: {}, mode: run.mode, at: Date.now() };
  Object.assign(result, scoreSection(t, name, result)); if (spec.parts) result.complete = true;
  r.done[name] = result; save(); location.hash = `#/t/${t.id}/${name}/result`;
}
function openCount() {
  const { t, name, spec, run } = ctx;
  if (spec.parts) return t[name].parts.reduce((a, p, i) => a + itemsOf(p).filter((_, j) => run.answers[`${i}.${j}`] === undefined).length, 0);
  if (name === 'sprechen') return 0;
  return spec.tasks.reduce((a, p, i) => a + (p.type === 'form' ? formBlanks(t[name].tasks[i]).filter((_, j) => !run.answers[`${i}.${j}`]?.trim()).length : run.answers[`t${i}`]?.trim() ? 0 : 1), 0);
}
async function resultView(id, name) {
  const t = await getTest(id); const bp = BLUEPRINT[t.format]; const spec = bp.sections[name]; const done = record(id).done[name];
  if (!done) { location.hash = `#/t/${id}`; return; }
  ctx = { t, bp, name, spec, run: { ...done, plays: {}, checked: {}, part: 0 }, review: true, done };
  const names = Object.keys(bp.sections); const next = names[names.indexOf(name) + 1];
  show(`<p class="crumb"><a href="#/t/${id}">${t.level} · ${esc(t.title)}</a></p><header class="rhead"><div><h1>${spec.label || LABEL[name]}</h1><p id="rtext"></p></div><div id="rscore"></div></header>
    <div class="review">${(spec.parts || spec.tasks).map((_, i) => `<section>${spec.parts ? partView(i) : taskView(i)}</section>`).join('')}</div>
    <div class="pager"><a class="btn quiet" href="#/t/${id}">Test overview</a>${next ? `<a class="btn main" href="#/t/${id}/${next}">Next: ${LABEL[next]}</a>` : ''}</div>`, `Result: ${LABEL[name]}`);
  fillGaps(); drawScore();
}
function drawScore() {
  const { t, name, bp, spec, done } = ctx; const max = sectionMax(bp, name); const pct = (100 * done.points) / max;
  $('#rscore').innerHTML = done.complete ? `<span class="big ${pct >= 60 ? 'ok' : 'low'}">${num(done.points)}<small>/ ${max}</small></span>` : '<span class="big">?</span>';
  $('#rtext').textContent = done.complete ? `${done.parts.map(([a, b], i) => `Teil ${i + 1}: ${num(a)}/${num(b)}`).join(', ')}. ${pct >= 60 ? 'That is above the 60% pass mark.' : 'You need 60% here to be on track to pass.'}` : 'Compare your work with the sample answer and mark each criterion below. Your score appears when all are marked.';
}

/* ---------- clock ---------- */
function startClock() { clearInterval(timer); timer = setInterval(tick, 1000); tick(); }
function tick() {
  const el = $('#clock'); if (!el || !ctx?.run.deadline) return;
  const s = Math.round((ctx.run.deadline - Date.now()) / 1000);
  if (s <= 0) { if (ctx.run.phase === 'prep') return startSpeaking(); clearInterval(timer); return finish(true); }
  el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; el.classList.toggle('late', s < 300);
}
function startSpeaking() { ctx.run.phase = 'work'; ctx.run.part = 0; ctx.run.deadline = Date.now() + ctx.spec.minutes * 60000; save(); drawSection(); }
function updateCount() {
  const el = $('#count'); if (!el || !ctx) return; const { t, name, spec } = ctx;
  if (spec.parts) { const all = t[name].parts.reduce((a, p) => a + itemsOf(p).length, 0); el.textContent = `${all - openCount()} of ${all}`; }
  fillGaps();
}
function fillGaps() {
  $$('[data-gap]').forEach((g) => {
    const [i, j] = g.dataset.gap.split('.').map(Number); const part = ctx.t[ctx.name].parts[i]; const it = itemsOf(part)[j]; const a = ctx.run.answers[g.dataset.gap]; const n = offsetOf(i) + j + 1;
    const word = a === undefined ? '' : it.type === 'mc' ? it.options[a] : (part.options.find((o) => o.key === a)?.title || a);
    g.textContent = word ? `${n} ${word}` : `${n}`; g.classList.toggle('full', !!word);
  });
}

/* ---------- recording ---------- */
const recordings = {}; let recorder = null;
function stopRecording() { if (recorder?.state === 'recording') recorder.stop(); recorder = null; }
async function toggleRecording(i, btn) {
  if (recorder?.state === 'recording') return stopRecording();
  const info = $(`[data-rec="${i}"]`); const key = `${ctx.t.id}.${i}`;
  try {
    btn.disabled = true; info.textContent = 'Waiting for the microphone…';
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); btn.disabled = false;
    if (!btn.isConnected) { stream.getTracks().forEach((x) => x.stop()); return; }
    const rec = new MediaRecorder(stream); const data = []; const from = Date.now(); recorder = rec;
    const clock = setInterval(() => { const s = Math.round((Date.now() - from) / 1000); info.textContent = `Recording ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 500);
    rec.ondataavailable = (e) => data.push(e.data);
    rec.onstop = () => { clearInterval(clock); stream.getTracks().forEach((x) => x.stop()); if (recordings[key]) URL.revokeObjectURL(recordings[key]); recordings[key] = URL.createObjectURL(new Blob(data, { type: rec.mimeType })); if (ctx && !ctx.review && $(`[data-rec="${i}"]`)) drawSection(); };
    rec.start(); btn.classList.add('on'); $('span', btn).textContent = 'Stop recording';
  } catch { btn.disabled = false; info.textContent = 'The microphone is not available. Allow it in the browser, or speak without recording.'; }
}

/* ---------- events ---------- */
main.addEventListener('change', (e) => {
  const el = e.target;
  if (el.name === 'mode') { db.mode = el.value; save(); return; }
  if (el.dataset.q) {
    const [i, j] = el.dataset.q.split('.').map(Number); const it = itemsOf(ctx.t[ctx.name].parts[i])[j];
    ctx.run.answers[el.dataset.q] = it.type === 'rf' ? el.value === 'true' : it.type === 'mc' ? Number(el.value) : el.value; save(); updateCount();
  }
  if (el.dataset.m) { const { done } = ctx; done.marks[el.dataset.m] = Number(el.value); ctx.run.marks = done.marks; Object.assign(done, scoreSection(ctx.t, ctx.name, done)); save(); drawScore(); }
});
main.addEventListener('input', (e) => {
  const k = e.target.dataset.text; if (!k) return; ctx.run.answers[k] = e.target.value; save();
  const c = $(`[data-wc="${k}"]`); if (c) c.textContent = wordCount(e.target.value);
});
// Clicking a chosen answer again clears it, like erasing a cross.
main.addEventListener('click', (e) => {
  const q = e.target.closest?.('input[data-q]');
  if (q && q.dataset.was === '1') { q.checked = false; delete ctx.run.answers[q.dataset.q]; save(); updateCount(); }
  if (q) $$(`input[name="${q.name}"]`).forEach((x) => { x.dataset.was = x.checked ? '1' : ''; });
  const b = e.target.closest?.('[data-act]'); if (b) act(b);
});
let playing = null;
async function playLines(lines, btn, level, after) {
  if (playing === btn) { Speech.stop(); return; }
  playing = btn; $$('.play.on').forEach((x) => x.classList.remove('on')); btn.classList.add('on');
  const r = await Speech.play(lines, RATE[level]);
  if (playing === btn) playing = null; btn.classList.remove('on'); after?.(r);
}
function act(b) {
  const i = Number(b.dataset.i);
  switch (b.dataset.act) {
    case 'part': Speech.stop(); stopRecording(); ctx.run.part = i; save(); drawSection(); window.scrollTo(0, 0); break;
    case 'finish': finish(false); break;
    case 'startspeak': startSpeaking(); break;
    case 'check': Speech.stop(); ctx.run.checked[ctx.run.part] = true; save(); drawSection(); break;
    case 'rec': toggleRecording(i, b); break;
    case 'play': {
      const id = b.dataset.b; const [pi, k] = id.split('.').map(Number); const p = ctx.spec.parts[pi]; const free = isPractice() || ctx.review; const em = $('em', b); const info = $(`[data-left="${id}"]`);
      if (!free) { if (b.classList.contains('on')) return; const n = ctx.run.plays[id] = (ctx.run.plays[id] || 0) + 1; save(); em.textContent = 'Playing'; info.textContent = p.plays - n > 0 ? '1 play left' : 'No plays left.'; } else em.textContent = 'Stop';
      const run = ctx.run;
      playLines(ctx.t[ctx.name].parts[pi].blocks[k].audio.lines, b, ctx.t.level, (r) => {
        if (r === 'novoice' || r === 'error') { if (!free) { run.plays[id]--; save(); } info.textContent = r === 'novoice' ? 'No German voice found on this device. Try Chrome, Edge or Safari, or see About the exams.' : 'This browser did not play the audio. This play was not counted. Try again, or open the site in Chrome, Edge or Safari.'; em.textContent = 'Play'; return; }
        const out = !free && run.plays[id] >= p.plays; em.textContent = out ? 'Played' : 'Play'; b.disabled = out;
      }); break;
    }
    case 'model': { const names = { A: 'f1', B: 'm1' }; const lines = ctx.t[ctx.name].tasks[i].model.split('\n').filter((x) => x.trim()).map((l) => { const m = l.match(/^([AB]):\s*(.*)/); return { s: m?.[1] || 'A', v: names[m?.[1]] || 'f1', t: m ? m[2] : l }; }); b.textContent = 'Stop'; playLines(lines, b, ctx.t.level, () => { b.textContent = 'Listen to the sample'; }); break; }
    case 'copy': { const d = ctx.t[ctx.name].tasks[i]; const p = ctx.spec.tasks[i]; const text = `Please mark this German text at level ${ctx.t.level}. Criteria: ${p.rubric.map(([n, s]) => `${n} (0–${s[0]})`).join(', ')}. Give points per criterion, then correct the mistakes and explain them.\n\nTask:\n${d.prompt}\n${d.quote ? `${d.quote}\n` : ''}${(d.points || []).map((x) => `- ${x}`).join('\n')}\n${p.instr}\n\nMy text:\n${ctx.run.answers[`t${i}`]}`; navigator.clipboard.writeText(text).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Copying is blocked in this browser'; }); break; }
    case 'voice': Speech.ready().then((v) => { $('#voice').textContent = v.length ? `Found ${v.length}: ${v.slice(0, 4).map((x) => x.name).join(', ')}` : 'No German voice found on this device.'; playLines([{ s: 'A', v: 'f1', t: 'Guten Tag! Hören Sie mich gut?' }, { s: 'B', v: 'm1', t: 'Ja, sehr gut. Vielen Dank!' }, { s: 'C', v: 'f2', t: 'Dann können wir anfangen.' }, { s: 'D', v: 'm2', t: 'Viel Erfolg bei der Prüfung!' }], b, 'A2'); }); break;
    case 'reset': if (confirm('Delete all answers and results in this browser? This cannot be undone.')) { db = { mode: db.mode, tests: {} }; save(); b.textContent = 'Deleted'; } break;
  }
}

/* ---------- router ---------- */
let first = true;
async function route() {
  clearInterval(timer); Speech.stop(); stopRecording(); ctx = null;
  const [, a, id, name, sub] = location.hash.split('/');
  try {
    if (a === 't' && MANIFEST.some((m) => m.id === id)) { if (!name) await overview(id); else if (sub === 'result') await resultView(id, name); else await runSection(id, name); }
    else if (a === 'about') about(); else if (a === 'exam-day') show(EXAMDAY, 'How the real exams run'); else home();
  } catch { show('<div class="prose"><h1>This test did not load</h1><p>Check your connection and reload the page.</p></div>', 'Error'); }
  window.scrollTo(0, 0); if (!first) main.focus({ preventScroll: true }); first = false;
}
window.addEventListener('hashchange', route); window.addEventListener('pagehide', () => Speech.stop());
route();
