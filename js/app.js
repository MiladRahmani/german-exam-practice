/* global BLUEPRINT, MANIFEST, Speech, Recording, PART_NAMES, LISTENING_TIPS, EXAMDAY, official, MORE_PRACTICE, bandsFor, grade, certainty, coverageBand */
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

// A 0 here makes the whole task 0: task fulfilment at Goethe, in telc writing also grammar. Pronunciation counts separately.
const zeroing = (format, type) => ({ A1: [], B1T: type === 'text' ? [0, 2] : [], B2T: [] }[format] || [0]);
const isPronunciation = (name) => name.startsWith('Aussprache (');
const markOf = (run, t, i, j) => { const m = run.marks?.[`${i}.${j}`]; return t.rubric[j][1].includes(m) ? m : undefined; };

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
      const marks = t.rubric.map((_, j) => markOf(run, t, i, j));
      if (marks.some((m) => m === undefined)) complete = false;
      const zero = zeroing(test.format, t.type).some((j) => marks[j] === 0);
      const got = marks.reduce((a, m, j) => a + (zero && !isPronunciation(t.rubric[j][0]) ? 0 : m || 0), 0);
      raw += got; parts.push([got, t.rubric.reduce((a, x) => a + x[1][0], 0)]);
    });
    if (bp.pass !== 'telc') raw = Math.round(raw); // the examiners' points become whole points before they are converted
  }
  const points = Math.min(raw * spec.factor, sectionMax(bp, name));
  return { points: bp.pass === 'module' ? Math.round(points) : points, complete, parts };
}
// The same marks with every criterion one band lower: what a stricter examiner might give.
function strictPoints(test, name, run) {
  const marks = {};
  BLUEPRINT[test.format].sections[name].tasks.forEach((t, i) => t.rubric?.forEach(([, pts], j) => { const k = pts.indexOf(run.marks[`${i}.${j}`]); marks[`${i}.${j}`] = pts[k >= pts.length - 2 ? k : k + 1]; }));
  return scoreSection(test, name, { ...run, marks }).points;
}
function verdict(test, done) {
  const bp = BLUEPRINT[test.format]; const names = Object.keys(bp.sections);
  if (!names.every((n) => done[n]?.complete)) return null;
  const p = (n) => done[n].points; const sum = names.reduce((a, n) => a + p(n), 0); const total = bp.total === 100 ? Math.round(sum) : sum;
  const written = sum - p('sprechen');
  const passed = { overall: () => total >= 60, a2: () => total >= 60 && written >= 45 && p('sprechen') >= 15, module: () => names.every((n) => p(n) >= 60), telc: () => written >= 135 && p('sprechen') >= 45 }[bp.pass]();
  return { total: bp.pass === 'module' ? total / 4 : total, max: bp.pass === 'module' ? 100 : bp.total, passed };
}

/* ---------- views ---------- */
let timer = null;
const show = (html, title, level = '') => { main.innerHTML = html; main.className = level ? `l-${level}` : ''; document.title = `${title} · Prüfungsreif`; };
const minutes = (spec) => `${spec.minutes}\u00a0min`;
const ICON = {
  lesen: '<path d="M12 6.5C10 5 7 4.5 3.5 4.5v13.5c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V4.5C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
  hoeren: '<path d="M4 15v-2.5a8 8 0 0 1 16 0V15"/><rect x="2.8" y="13.5" width="4.4" height="7" rx="2"/><rect x="16.8" y="13.5" width="4.4" height="7" rx="2"/>',
  schreiben: '<path d="M4 20l1.2-4.8L16.4 4a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8L8.8 18.8 4 20zM14.5 6l3.5 3.5"/>',
  sprechen: '<path d="M4 5h16v11.5h-8.5L7 20.5v-4H4z"/><path d="M8.5 9.3h7M8.5 12.3h4.5"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;
// The ü from Prüfungsreif is the face of the site: two dots for eyes, the u for a smile.
const face = (mood = '') => `<svg class="face ${mood}" viewBox="0 0 64 64" aria-hidden="true"><g class="eyes"><circle cx="22" cy="17" r="5.5"/><circle cx="42" cy="${mood === 'think' ? 13 : 17}" r="5.5"/></g><path d="${mood === 'think' ? 'M15 38c4 9 30 9 34 0' : 'M13 31v4a19 19 0 0 0 38 0v-4'}"/></svg>`;
const ring = (pct, inner) => `<div class="ring" style="--p:${Math.max(0, Math.min(100, pct))}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="v" cx="60" cy="60" r="52" pathLength="100"/></svg><div>${inner}</div></div>`;
// 60% is marked on every bar, because that is what the exams ask for.
const meter = (pct) => `<span class="meter ${pct >= 60 ? '' : 'under'}" aria-hidden="true"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></span>`;
const LEVELS = { A1: ['First words', 'Introduce yourself, understand signs and short messages.'], A2: ['Everyday life', 'Shopping, work, appointments and plans.'], B1: ['On your own', 'Give opinions, follow discussions, write emails.'], B2: ['Confident', 'Argue a position, follow talks and longer articles.'] };

function pctOf(m, skill) { const d = db.tests[m.id]?.done?.[skill]; return d?.complete ? (100 * d.points) / sectionMax(BLUEPRINT[m.format], skill) : -1; }
function home() {
  const open = MANIFEST.flatMap((m) => Object.keys(db.tests[m.id]?.run || {}).map((n) => [m, n, db.tests[m.id].run[n]])).filter(([, , r]) => !r.deadline || r.deadline > Date.now()).pop();
  const level = LEVELS[db.level] ? db.level : 'A1'; const list = MANIFEST.filter((m) => m.level === level);
  const best = (skill) => Math.max(-1, ...list.map((m) => pctOf(m, skill)));
  show(`<section class="hero"><div><h1>Get ready for your German exam</h1>
    <p>${MANIFEST.length} practice exams from A1 to B2, built and marked like the Goethe and telc ones.</p>
    <p class="acts">${open ? `<a class="btn main" href="#/t/${open[0].id}/${open[1]}">Continue ${LABEL[open[1]]}: ${esc(open[0].title)}</a>` : ''}<a class="btn" href="#/exam-day">See how exam day works</a></p></div><div class="hi">${face('blink')}</div></section>
    <h2 class="step" id="lh">Pick your level</h2>
    <div class="levels" role="group" aria-labelledby="lh">${Object.entries(LEVELS).map(([l, [name, text]]) => `<button class="l-${l}" data-act="level" data-level="${l}" aria-pressed="${l === level}"><b>${l}</b><span><strong>${name}</strong>${text}</span></button>`).join('')}</div>
    <div class="l-${level}"><section class="best" aria-labelledby="mh"><h2 id="mh">Your best at ${level}</h2><dl>${SKILLS.map((s) => { const b = best(s); return `<div><dt>${icon(s)}${LABEL[s]}</dt><dd>${b < 0 ? '<span class="muted">Not yet</span>' : `${Math.round(b)}%`}</dd>${meter(b)}</div>`; }).join('')}</dl><p class="muted">The line marks 60%, the usual pass mark. Results stay in this browser.</p></section>
    <h2 class="step">Practice exams for ${level}</h2><ol class="tests">${list.map(testCard).join('')}</ol>${official(level)}</div>`, 'German practice exams', level);
}
function testCard(m, i) {
  const r = db.tests[m.id]; const names = Object.keys(BLUEPRINT[m.format].sections); const n = names.filter((x) => r?.done?.[x]).length;
  return `<li><a href="#/t/${m.id}"><span class="no">${i + 1}</span><strong lang="de">${esc(m.title)}</strong><span class="sum">${esc(m.summary)}</span>
    <span class="foot"><span class="dots" role="img" aria-label="${n} of 4 sections done">${names.map((x) => `<i class="${r?.done?.[x] ? 'on' : ''}">${icon(x)}</i>`).join('')}</span>${/B/.test(m.level) ? `<span class="tag">${m.format.endsWith('T') ? 'telc' : 'Goethe'} style</span>` : ''}</span></a></li>`;
}

function about() {
  show(`<article class="prose"><h1>About the exams</h1>
  <p>All texts, questions and listening scripts here are original. They were written for practice on the structure published by the exam providers. This site is independent and has no connection to the Goethe-Institut or telc, and a result here is an estimate, not a certificate.</p>
  <p><a href="#/exam-day">How the real exams run</a>, from registration to certificate.</p>
  <div class="scroll"><table><thead><tr><th>Format</th><th>Sections</th><th>To pass</th></tr></thead><tbody>${Object.values(BLUEPRINT).map((b) => `<tr><th scope="row">${b.name}</th><td>${Object.entries(b.sections).map(([n, s]) => `${LABEL[n]} ${minutes(s)}`).join('<br>')}</td><td>${b.passText}</td></tr>`).join('')}</tbody></table></div>
  <h2>Official practice papers</h2><p>Use these too. They come from the exam providers, and most include recordings.</p>${Object.keys(LEVELS).map((l) => official(l)).join('')}${MORE_PRACTICE}
  <h2>Listening voices</h2><p>Listening texts are read by the German voices on your device, so quality varies. Chrome, Edge and Safari usually work best. On a Mac you can add better German voices in System Settings, under Accessibility and Spoken Content.</p>
  <p><button class="btn" data-act="voice">Test the German voices</button> <span id="voice" role="status"></span></p>
  <h2>Writing and speaking</h2><p>You mark these yourself, with a sample answer and the examiners’ criteria and points next to you. For speaking, the site also measures your recording: how long you spoke and how often you paused. It can’t judge grammar or pronunciation. You can save the recording or copy your text to get a second opinion from a teacher or a friend.</p>
  <h2>How results are worked out</h2><ul><li>Reading and listening: one point per right answer (telc weights some more), converted with the provider’s own table.</li><li>Writing and speaking: the points for each criterion are the official ones, including the rule that a part scores 0 when the task isn’t fulfilled.</li><li>A single short test is never exact. Near 60%, the result page says how safe the pass is.</li></ul>
  <h2>Your data</h2><p>This site has no accounts, cookies, ads or visitor statistics. It is hosted on GitHub Pages, and GitHub stores visitors’ IP addresses for security (<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>). Answers and results are stored only in this browser, so that you can continue later. Speaking recordings are not stored and disappear when you leave the page. If you switch on “Write down what I say”, your browser may send the audio to its maker’s speech service, and the text is kept with your results in this browser.</p><p><button class="btn quiet" data-act="reset">Delete all my results</button></p></article>`, 'About the exams');
}

async function overview(id) {
  const t = await getTest(id); const bp = BLUEPRINT[t.format]; const r = record(id); const names = Object.keys(bp.sections); const v = verdict(t, r.done);
  const next = names.find((n) => !r.done[n]); const practised = names.some((n) => r.done[n]?.mode === 'practice');
  show(`<p class="crumb"><a href="#/">All exams</a></p><header class="thead"><span class="lvl">${t.level}</span><div><h1 lang="de">${esc(t.title)}</h1><p>${bp.name}. To pass: ${bp.passText}.</p></div></header>
  ${v ? `<div class="verdict ${v.passed ? 'ok' : 'low'}">${face(v.passed ? '' : 'think')}<div><strong>${v.passed ? 'You passed' : 'Not passed yet'}</strong><p>${num(v.total)} of ${v.max} points${bp.pass === 'module' ? ' on average' : ''}${v.passed && bp.pass !== 'module' ? `, <span lang="de">${grade((100 * v.total) / v.max)}</span>` : ''}.${practised ? ' This includes sections done in Practice mode.' : ''}</p></div></div>` : ''}
  <fieldset class="mode"><legend>How do you want to work?</legend>${[['exam', 'Exam', 'The timer runs and audio plays as often as in the exam. Answers at the end.'], ['practice', 'Practice', 'No timer, unlimited audio. Check each part as you go.']].map(([k, n, d]) => `<label><input type="radio" name="mode" value="${k}" ${db.mode === k ? 'checked' : ''}><span><strong>${n}</strong>${d}</span></label>`).join('')}</fieldset>
  <ol class="sections">${names.map((n) => { const s = bp.sections[n]; const d = r.done[n]; const busy = r.run[n]; const label = busy ? 'Continue' : d ? 'Take again' : 'Start'; const k = (s.parts || s.tasks).length; return `<li><span class="badge">${icon(n)}</span><div><h2>${s.label || LABEL[n]}</h2><p>${ENGLISH[n]}, ${minutes(s)}, ${k} ${k === 1 ? 'part' : 'parts'}</p></div>
    ${d ? `<div class="score">${d.complete ? `${meter((100 * d.points) / sectionMax(bp, n))}<span>${num(d.points)} / ${sectionMax(bp, n)}${d.mode === 'practice' ? ' in practice' : ''}</span>` : '<span>Not marked yet</span>'}</div>` : ''}<span class="acts"><a class="btn ${n === next ? 'main' : ''}" href="#/t/${id}/${n}">${label}</a>${d ? `<a class="btn quiet" href="#/t/${id}/${n}/result">${d.complete ? 'Review' : 'Mark it'}</a>` : ''}</span></li>`; }).join('')}</ol>`, t.title, t.level);
}

/* ---------- running a section ---------- */
let ctx = null; // { t, bp, name, spec, run, review }
const isPractice = () => ctx.run.mode === 'practice';
const revealed = (i) => ctx.review || (isPractice() && ctx.run.checked?.[i]);

async function runSection(id, name) {
  const t = await getTest(id); const bp = BLUEPRINT[t.format]; const spec = bp.sections[name]; if (!spec) return home();
  const r = record(id);
  let run = r.run[name];
  if (!run) { run = r.run[name] = { mode: db.mode, answers: {}, plays: {}, checked: {}, part: 0, phase: spec.prep && db.mode === 'exam' ? 'prep' : 'work', speech: {}, theme: {}, covered: {} }; run.deadline = run.mode === 'exam' ? Date.now() + 60000 * (run.phase === 'prep' ? spec.prep : spec.minutes) : null; save(); }
  ctx = { t, bp, name, spec, run, review: false };
  drawSection(); if (run.deadline) startClock();
}
function drawSection() {
  const { t, spec, name, run } = ctx; const list = spec.parts || spec.tasks; const i = run.part;
  show(`<div class="bar"><a href="#/t/${t.id}" class="leave">${icon(name)}${spec.label || LABEL[name]}</a>
    <div class="ptabs" role="group" aria-label="Parts">${list.map((_, j) => `<button data-act="part" data-i="${j}" ${j === i ? 'aria-current="step"' : ''}>Teil ${j + 1}</button>`).join('')}</div>
    <span class="count" id="count"></span><span class="done" aria-hidden="true"><i id="donebar"></i></span>${run.deadline ? '<span class="clock" id="clock" role="timer"></span>' : ''}<button class="btn main" data-act="finish">Finish</button></div>
    ${run.phase === 'prep' ? `<div class="note">Preparation time. Read the tasks and make notes. <button class="btn" data-act="startspeak">Start speaking now</button></div>` : ''}
    ${spec.parts ? partView(i) : taskView(i)}
    <div class="pager">${i > 0 ? `<button class="btn quiet" data-act="part" data-i="${i - 1}">Back to Teil ${i}</button>` : '<span></span>'}${isPractice() && spec.parts && !revealed(i) ? '<button class="btn" data-act="check">Check this part</button>' : ''}${i < list.length - 1 ? `<button class="btn main" data-act="part" data-i="${i + 1}">Go to Teil ${i + 2}</button>` : '<button class="btn main" data-act="finish">Finish</button>'}</div>`, `${t.title}: ${LABEL[name]}`, t.level);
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
  return `<div class="audio"><button class="play" data-act="play" aria-label="Play ${esc(b.audio.scene || 'Hörtext')}" data-b="${id}" ${!free && left <= 0 ? 'disabled' : ''}><span aria-hidden="true"></span><em>${free ? 'Play' : left <= 0 ? 'Played' : 'Play'}</em></button>
    <div><strong lang="de">${esc(b.audio.scene || 'Hörtext')}</strong><small data-left="${id}">${free ? `The exam plays this ${p.plays === 1 ? 'once' : 'twice'}.` : left <= 0 ? 'No plays left.' : left === 1 ? '1 play left' : `${left} plays left`}</small></div>
    ${open ? `<details><summary>Transcript</summary><div class="script" lang="de">${b.audio.lines.map((l) => `<p><b>${esc(l.s)}:</b> ${esc(l.t)}</p>`).join('')}</div></details>` : ''}</div>`;
}

/* ---------- writing and speaking tasks ---------- */
const HINT = {
  'Aufgabenerfüllung': 'Did you cover every point, in enough detail and at the right length?', 'Erfüllung': 'Did you cover every point, in enough detail and in a suitable tone?', 'Inhalt': 'Did you cover all four points properly?',
  'Sprache': 'Is your range right for the level, and do mistakes get in the way?', 'Kohärenz': 'Does it have a clear order, with sentences linked by connectors?', 'Wortschatz': 'Is your vocabulary varied and precise for the level?', 'Wortschatz, Register': 'Varied vocabulary, and the right du or Sie?',
  'Strukturen': 'Verb position, endings and tenses: varied and mostly correct?', 'Interaktion': 'Did you ask, react and keep the conversation going?', 'Fragen/Antworten': 'Could you answer likely questions, and ask one yourself?',
  'Kommunikative Gestaltung': 'Greeting, closing, tone, order and links between sentences.', 'Formale Richtigkeit': 'Grammar, word order and, in writing, spelling.', 'Ausdrucksfähigkeit': 'Did you find the right words, and vary them?', 'Aufgabenbewältigung': 'Did you take an active part, find ways around missing words and speak fluently?', 'Aufgabenbewältigung+': 'Did you cover three points in more than one sentence each?',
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
  const pick = p.themes ? run.theme?.[i] ?? 0 : null;
  const cue = `${d.quote ? `<blockquote class="paper" lang="de"><div class="body">${esc(d.quote)}</div></blockquote>` : ''}${d.points ? pointList(d.points) : ''}${d.cards ? `<ul class="cues" lang="de">${d.cards.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${d.themes ? `<div class="themes" lang="de">${d.themes.map((x, k) => `<div class="paper ${pick === k ? 'picked' : ''}"><h3>${pick === null ? '' : `Thema ${k + 1}: `}${esc(x.title)}</h3><ol>${x.points.map((y) => `<li>${esc(y)}</li>`).join('')}</ol>${pick === null ? '' : `<label class="ch"><input type="radio" name="theme${i}" data-theme="${i}" value="${k}" ${pick === k ? 'checked' : ''}><i aria-hidden="true"></i><span>Ich nehme Thema ${k + 1}</span></label>`}</div>`).join('')}</div>` : ''}`;
  if (p.type === 'form') {
    let j = 0;
    body = `<div class="paper" lang="de"><div class="body">${esc(d.story)}</div></div><div class="form" lang="de">${d.fields.map((f) => { if (!f.answer) return `<div><span>${esc(f.label)}</span><b>${esc(f.value)}</b></div>`; const k = `${i}.${j++}`; const v = run.answers[k] || ''; const ok = blankRight(f, v); return `<label class="${review ? (ok ? 'right' : 'wrong') : ''}"><span>${esc(f.label)}</span><input type="text" data-text="${k}" value="${esc(v)}" autocomplete="off" spellcheck="false" ${review ? 'disabled' : ''}>${review && !ok ? `<em>${esc(f.answer[0])}</em>` : ''}</label>`; }).join('')}</div>`;
  } else if (p.type === 'text') {
    const v = run.answers[id] || ''; const target = p.words[0] === p.words[1] ? `circa ${p.words[0]}` : `${p.words[0]}–${p.words[1]}`;
    body = `${cue}${review ? compare(v, d, p, i, target) : `<label class="write"><span>Ihr Text</span><textarea data-text="${id}" data-words lang="de" rows="${p.words[1] > 90 ? 16 : 9}" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(v)}</textarea></label><p class="wc"><span data-wc="${id}">${wordCount(v)}</span> Wörter, Ziel ${target}</p>`}`;
  } else {
    const rec = recordings[`${t.id}.${i}`]; const sp = run.speech?.[i]; const goal = `${Math.round(p.seconds / 60)} ${p.seconds < 90 ? 'minute' : 'minutes'}`;
    body = `${cue}<div class="rec">${review ? '' : `<button class="btn main" data-act="rec" data-i="${i}"><i aria-hidden="true"></i><span>${rec ? 'Record again' : 'Record your answer'}</span></button><span class="muted" data-rec="${i}">${sp ? `Recorded ${clockText(sp.length)}. ` : ''}Aim for about ${goal}${p.solo ? '' : ' together'}.${p.solo ? '' : ' No partner? Play both roles.'}</span>`}${rec ? `<audio controls src="${rec.url}"></audio>${review ? `<a class="btn quiet" href="${rec.url}" download="${t.id}-sprechen-teil-${i + 1}.${rec.ext}">Save recording</a>` : ''}` : review ? `<span class="muted">${sp ? 'The recording is gone because you left the page. Its measurements are still here.' : 'No recording for this part.'}</span>` : ''}</div>
      ${!review && Recording.Recognition ? `<label class="check"><input type="checkbox" data-transcribe ${db.transcribe ? 'checked' : ''}><span><strong>Write down what I say</strong> Gives you a text to check and share. Your browser may send the audio to its maker’s speech service, for example Google in Chrome.</span></label>` : ''}
      ${review || isPractice() ? `<details ${review ? 'open' : ''}><summary>Useful phrases</summary><ul class="cues" lang="de">${d.phrases.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
      ${review ? `<h2>Sample answer</h2><div class="paper" lang="de"><div class="body">${esc(d.model)}</div></div><div class="acts"><button class="btn quiet" data-act="model" data-i="${i}">Listen to the sample</button></div>${sp ? evidence(sp, p, i) : ''}${marks(p, i)}` : ''}`;
  }
  return `<div class="ihead"><h1>Teil ${i + 1}</h1><p lang="de">${p.instr.replace(/^Teil \d: /, '')}</p>${p.min ? `<small>Suggested time: ${p.min} minutes</small>` : ''}</div><div class="task"><p class="prompt" lang="de">${esc(d.prompt)}</p>${body}</div>`;
}
function compare(v, d, p, i, target) {
  const n = wordCount(v); const short = n < p.words[0] / 2;
  return `<div class="compare"><div><h2>Your text</h2><div class="paper" lang="de"><div class="body">${esc(v) || '<span class="muted">Nothing written.</span>'}</div></div><p class="wc">${n} Wörter, Ziel ${target}</p>${short && ctx.bp.family === 'Goethe' && ctx.t.format !== 'A1' ? '<p class="note">This is under half the required length. In the exam it would score 0.</p>' : ''}${v ? `<button class="btn quiet" data-act="copy" data-i="${i}">Copy text and task for feedback</button>` : ''}</div><div><h2>Sample answer</h2><div class="paper" lang="de"><div class="body">${esc(d.model)}</div></div></div></div>${marks(p, i)}`;
}
const clockText = (s) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, '0')}`;
// Share of the expected speaking time. With a partner, half of it is yours.
const spokenShare = (sp, p) => (sp?.span === undefined ? null : sp.span / (p.solo ? p.seconds : p.seconds / 2));
function evidence(sp, p, i) {
  const rows = []; const share = spokenShare(sp, p);
  if (share === null) rows.push(['Length', clockText(sp.length), 'This browser could not measure the recording.']);
  else if (!sp.span) rows.push(['Speaking time', '0:00', 'The recording is silent. Check your microphone.']);
  else {
    const perMin = (sp.long * 60) / sp.span; const goal = `${clockText(p.seconds)}${p.solo ? '' : ' for two people'}`;
    rows.push(['Speaking time', clockText(sp.span), `${share >= 0.6 ? 'Long enough' : share >= 0.4 ? 'A little short' : 'Too short'}. The exam plans ${goal}.`]);
    rows.push(['Pauses over 2 seconds', sp.long, sp.long ? `${sp.span < 20 ? 'Too short to judge your fluency' : perMin <= 1 ? 'Few enough to sound fluent' : perMin <= 3 ? 'Some hesitation' : 'Many. This makes you hard to follow'}. Longest: ${Math.round(sp.longest)} seconds.` : 'You spoke without long gaps.']);
  }
  if (sp.text) {
    const w = Recording.words(sp.text, sp.span || 0);
    if (w.perMinute) rows.push(['Words per minute', w.perMinute, 'A steady pace matters more than a fast one.']);
    rows.push(['Different words', w.different, `Out of ${w.count} in total.`], ['Linking words', w.connectors.length, w.connectors.length ? `<span lang="de">${w.connectors.join(', ')}</span>` : 'None heard. Try weil, deshalb or außerdem.']);
  }
  return `<h2>What your recording shows</h2><dl class="facts">${rows.map(([k, v, note]) => `<div><dt>${k}</dt><dd>${v}</dd><dd>${note}</dd></div>`).join('')}</dl>
    ${sp.text ? `<details><summary>What the browser understood</summary><div class="paper" lang="de">${esc(sp.text)}</div><p class="muted">Words it got wrong may be ones you should pronounce more clearly.</p><button class="btn quiet" data-act="copy" data-i="${i}">Copy text and task for feedback</button></details>` : ''}`;
}
// The points a task asks for, as a checklist that sets the first criterion. Diaries and word cards are not points.
function checklist(p, d, i) {
  if (!(p.type === 'text' ? /rfüllung|^Inhalt|bewältigung/ : /rfüllung/).test(p.rubric[0][0])) return [];
  const list = d.themes && p.themes ? d.themes[ctx.run.theme?.[i] ?? 0].points : d.points || d.cards || [];
  return list.some((x) => x.startsWith('Kalender ')) ? [] : list;
}
function marks(p, i) {
  const { run, t, name } = ctx; const list = checklist(p, t[name].tasks[i], i); const ticks = run.covered?.[i] || [];
  const count = p.type === 'speak' && list.length ? 'What did you talk about?' : 'What did you write about?';
  return `<h2>Mark yourself</h2>${list.length ? `<fieldset class="covered"><legend>${count}</legend>${list.map((x, k) => `<label class="ch"><input type="checkbox" data-cover="${i}.${k}" ${ticks.includes(k) ? 'checked' : ''}><i aria-hidden="true"></i><span lang="de">${esc(x)}</span></label>`).join('')}<p class="muted">Ticking these sets the first mark below${p.type === 'speak' && run.speech?.[i]?.span ? ', together with your speaking time' : ''}. You can still change it.</p></fieldset>` : ''}
    <div class="marks">${p.rubric.map(([crit, pts], j) => { const bands = bandsFor(crit, t.format, p.type === 'speak'); const now = markOf(run, p, i, j); return `<fieldset><legend><strong lang="de">${crit}</strong><span>${hint(p.need && j === 0 ? `${crit}+` : crit)}</span></legend><div class="bands n${pts.length}">${pts.map((x, k) => `<label class="band"><input type="radio" name="m${i}.${j}" data-m="${i}.${j}" value="${x}" ${now === x ? 'checked' : ''}><span>${bands[k]}</span><b>${num(x)}</b></label>`).join('')}</div></fieldset>`; }).join('')}</div>
    <p class="note" data-zero="${i}" hidden>With 0 here, the whole part scores 0 in the exam.</p>`;
}
function setCoverage(i) {
  const { spec, t, name, run, done } = ctx; const p = spec.tasks[i]; const pts = p.rubric[0][1];
  const k = coverageBand(run.covered[i].length, checklist(p, t[name].tasks[i], i).length, pts.length, p.type === 'speak' ? spokenShare(run.speech?.[i], p) : null, p.need);
  done.marks[`${i}.0`] = pts[k]; $$(`input[data-m="${i}.0"]`).forEach((x) => { x.checked = Number(x.value) === pts[k]; });
}

/* ---------- results ---------- */
function finish(auto) {
  const { t, name, run, spec } = ctx;
  if (!auto) { const open = openCount(); if (open && !confirm(`${open} ${open === 1 ? 'answer is' : 'answers are'} still empty. Finish anyway?`)) return; }
  stopRecording(); Speech.stop();
  const r = record(t.id); delete r.run[name];
  const result = { answers: run.answers, marks: {}, mode: run.mode, at: Date.now(), plays: run.plays, speech: run.speech || {}, theme: run.theme || {}, covered: {} };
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
  ctx = { t, bp, name, spec, run: { ...done, checked: {}, part: 0 }, review: true, done };
  done.covered ??= {}; ctx.run.covered = done.covered;
  const names = Object.keys(bp.sections); const next = names[names.indexOf(name) + 1];
  show(`<p class="crumb"><a href="#/t/${id}">${t.level} · ${esc(t.title)}</a></p><header class="rhead"><div id="rscore"></div><div><h1>${spec.label || LABEL[name]}</h1><div id="rtext"></div></div></header>
    ${spec.parts ? `${analysis()}${done.parts.some(([a, b]) => a < b) ? '<label class="check only"><input type="checkbox" data-only><span><strong>Show only my mistakes</strong></span></label>' : ''}` : ''}
    <div class="review">${(spec.parts || spec.tasks).map((_, i) => `<section>${spec.parts ? partView(i) : taskView(i)}</section>`).join('')}</div>
    <div class="pager"><a class="btn quiet" href="#/t/${id}">Test overview</a>${next ? `<a class="btn main" href="#/t/${id}/${next}">Next: ${LABEL[next]}</a>` : ''}</div>`, `Result: ${LABEL[name]}`, t.level);
  fillGaps(); drawScore();
}
function drawScore() {
  const { t, name, bp, spec, done } = ctx; const max = sectionMax(bp, name); const pct = (100 * done.points) / max; const ok = pct >= 60 - 1e-9; const module = bp.pass === 'module';
  $('#rscore').innerHTML = done.complete ? ring(pct, `<span class="big">${num(done.points)}</span><small>of ${max}</small>`) : ring(0, `${face('think')}`);
  $('#rscore').className = done.complete ? (ok ? 'ok' : 'low') : '';
  const text = [];
  if (!done.complete) {
    const all = spec.tasks.flatMap((p, i) => (p.rubric || []).map((_, j) => markOf(done, p, i, j))); const left = all.filter((m) => m === undefined).length;
    text.push(`<strong>${left === all.length ? 'Now mark your work' : `${left} ${left === 1 ? 'mark' : 'marks'} to go`}</strong>`, 'Compare it with the sample answer and choose the line that fits best for each criterion. Your score appears when all are marked.');
  } else {
    text.push(`<strong>${module ? (ok ? `Passed, <span lang="de">${grade(pct)}</span>` : 'Not passed yet') : ok ? 'On track to pass' : 'Below the pass level'}</strong>`);
    if (spec.parts) {
      const right = done.parts.reduce((a, x) => a + x[0], 0); const n = done.parts.reduce((a, x) => a + x[1], 0);
      text.push(`${right} of ${n} answers were right, which makes ${num(done.points)} of ${max} points.`);
      if (!unplayed()) text.push({ clear: 'You are safely above 60%. Another test at this level should go well too.', justover: 'It’s close. On another day the same skills could land just under 60%, so practise a little more before you book.', justunder: 'You’re close. A few more right answers and you’re there.', below: 'You need more practice at this level before the exam.' }[certainty(pct / 100 * n, n)]);
    } else {
      const strict = strictPoints(t, name, done); const s = (100 * strict) / max;
      text.push(`${done.parts.map(([a, b], i) => `Teil ${i + 1}: ${num(a)} of ${num(b)}`).join(', ')}.`);
      text.push(`An examiner one step stricter on every criterion would give ${num(strict)}. ${ok ? (s >= 60 ? 'You would still pass.' : 'That would be under 60%, so ask someone else to mark it too.') : ''}`);
    }
    if (!module) text.push(bp.pass === 'telc' ? (name === 'sprechen' ? 'The oral exam needs 45 of 75 points.' : 'Reading, listening and writing count together: you need 135 of 225 points.') : bp.pass === 'a2' ? (name === 'sprechen' ? 'You need at least 15 here and 60 in the whole exam.' : 'Reading, listening and writing need 45 of 75 points together.') : 'There is no pass mark for one section: you need 60 of 100 in the whole exam.');
    if (done.mode === 'practice') text.push('You worked in Practice mode, so expect a little less under exam conditions.');
  }
  $('#rtext').innerHTML = text.map((x) => `<p>${x}</p>`).join('');
  spec.tasks?.forEach((p, i) => { const el = $(`[data-zero="${i}"]`); if (el) el.hidden = !zeroing(t.format, p.type).some((j) => done.marks[`${i}.${j}`] === 0); });
}
// Recordings never started in exam mode. Answers to them are guesses.
function unplayed() {
  const { t, name, done } = ctx;
  return name === 'hoeren' && done.mode === 'exam' && done.plays ? t.hoeren.parts.flatMap((d, i) => d.blocks.filter((_, k) => !done.plays[`${i}.${k}`])).length : 0;
}
/* Reading and listening: points per part, once against twice, and what to practise next. */
function analysis() {
  const { t, name, spec, bp, done } = ctx; const names = PART_NAMES[t.format][name]; const listening = name === 'hoeren';
  const rate = ([a, b]) => a / b; const weakest = done.parts.map((x, i) => [rate(x), i]).sort((a, b) => a[0] - b[0])[0];
  const notes = [];
  if (listening) {
    const sum = (plays) => spec.parts.reduce((a, p, i) => (p.plays === plays ? [a[0] + done.parts[i][0], a[1] + done.parts[i][1]] : a), [0, 0]);
    const once = sum(1); const twice = sum(2);
    if (once[1] && twice[1]) { const gap = rate(twice) - rate(once); notes.push(`<strong>Heard once: ${once[0]} of ${once[1]}. Heard twice: ${twice[0]} of ${twice[1]}.</strong> ${gap >= 0.2 ? 'The second hearing helps you a lot. Practise catching the answer the first time.' : gap <= -0.2 ? 'You do well at first hearing. Use the second one to check, not to change good answers.' : 'You do about equally well with both.'}`); }
    if (weakest[0] < 1) notes.push(`<strong>Practise next: ${names[weakest[1]].toLowerCase()}.</strong> ${LISTENING_TIPS[names[weakest[1]]]}`);
    { const silent = unplayed(); const all = t.hoeren.parts.reduce((a, d) => a + d.blocks.length, 0); if (silent) notes.push(`<strong>You didn’t play ${silent} of ${all} recordings.</strong> Answers to those were guesses, so this score says little about your listening.`); }
  }
  const empty = t[name].parts.reduce((a, d, i) => a + itemsOf(d).filter((_, j) => done.answers[`${i}.${j}`] === undefined).length, 0);
  if (empty) notes.push(`<strong>${empty} ${empty === 1 ? 'answer was' : 'answers were'} empty.</strong> Wrong answers cost nothing, so always choose something.`);
  return `<section class="analysis"><h2>Part by part</h2><dl class="bars">${spec.parts.map((p, i) => { const [a, b] = done.parts[i]; const pts = (p.pts || 1) * spec.factor; return `<div><dt>Teil ${i + 1}<span>${names[i]}${listening ? `, heard ${p.plays === 1 ? 'once' : 'twice'}` : ''}</span></dt>${meter((100 * a) / b)}<dd>${a} of ${b}<small>${num(a * pts)} points</small></dd></div>`; }).join('')}</dl>${notes.length ? `<ul class="notes">${notes.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}</section>`;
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
  if (spec.parts) { const all = t[name].parts.reduce((a, p) => a + itemsOf(p).length, 0); el.textContent = `${all - openCount()} of ${all}`; $('#donebar').style.width = `${(100 * (all - openCount())) / all}%`; }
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
  const info = $(`[data-rec="${i}"]`); const key = `${ctx.t.id}.${i}`; const speech = (ctx.run.speech ??= {});
  try {
    btn.disabled = true; info.textContent = 'Waiting for the microphone…';
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); btn.disabled = false;
    if (!btn.isConnected) { stream.getTracks().forEach((x) => x.stop()); return; }
    const rec = new MediaRecorder(stream); const data = []; const from = Date.now(); recorder = rec;
    const transcript = db.transcribe && Recording.Recognition ? Recording.listen() : null;
    const clock = setInterval(() => { info.textContent = `Recording ${clockText((Date.now() - from) / 1000)}`; }, 500);
    rec.ondataavailable = (e) => data.push(e.data);
    rec.onstop = async () => {
      const length = (Date.now() - from) / 1000; clearInterval(clock); stream.getTracks().forEach((x) => x.stop());
      const blob = new Blob(data, { type: rec.mimeType }); if (recordings[key]) URL.revokeObjectURL(recordings[key].url);
      recordings[key] = { url: URL.createObjectURL(blob), ext: /mp4/.test(rec.mimeType) ? 'm4a' : /ogg/.test(rec.mimeType) ? 'ogg' : 'webm' };
      if (info.isConnected) info.textContent = 'Checking your recording…';
      const [facts, text] = await Promise.all([Recording.measure(blob).catch(() => ({})), transcript?.()]);
      speech[i] = { length, ...facts, ...(text ? { text } : {}) }; save(); // also reaches a result that was finished meanwhile
      if (!ctx || ctx.name !== 'sprechen' || key !== `${ctx.t.id}.${i}` || ctx.run.speech !== speech) return;
      if (ctx.review) { const y = scrollY; await resultView(ctx.t.id, 'sprechen'); scrollTo(0, y); } else if (ctx.run.part === i) drawSection();
    };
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
  if (el.dataset.transcribe !== undefined) { db.transcribe = el.checked; save(); }
  if (el.dataset.only !== undefined) $('.review').classList.toggle('mistakes', el.checked);
  if (el.dataset.theme) { const i = Number(el.dataset.theme); (ctx.review ? (ctx.done.theme ??= {}) : (ctx.run.theme ??= {}))[i] = Number(el.value); ctx.run.theme = ctx.review ? ctx.done.theme : ctx.run.theme; save(); $$('.picked', el.closest('.themes')).forEach((x) => x.classList.remove('picked')); el.closest('.paper').classList.add('picked'); if (ctx.review) { const y = scrollY; delete ctx.done.covered[i]; resultView(ctx.t.id, ctx.name).then(() => scrollTo(0, y)); } }
  if (el.dataset.cover) { const [i, k] = el.dataset.cover.split('.').map(Number); const set = new Set(ctx.run.covered[i]); if (el.checked) set.add(k); else set.delete(k); ctx.run.covered[i] = [...set]; setCoverage(i); }
  if (el.dataset.m) ctx.done.marks[el.dataset.m] = Number(el.value);
  if (el.dataset.m || el.dataset.cover) { const { done } = ctx; ctx.run.marks = done.marks; Object.assign(done, scoreSection(ctx.t, ctx.name, done)); save(); drawScore(); }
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
    case 'level': db.level = b.dataset.level; save(); home(); $(`[data-level="${db.level}"]`).focus(); break;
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
    case 'copy': { const d = ctx.t[ctx.name].tasks[i]; const p = ctx.spec.tasks[i]; const text = `Please mark this German ${p.type === 'speak' ? 'speaking exam answer (written down by speech recognition, so ignore spelling and punctuation)' : 'text'} at level ${ctx.t.level}. Criteria: ${p.rubric.map(([n, s]) => `${n} (0–${s[0]})`).join(', ')}. Give points per criterion, then correct the mistakes and explain them.\n\nTask:\n${d.prompt}\n${d.quote ? `${d.quote}\n` : ''}${(d.points || []).map((x) => `- ${x}`).join('\n')}\n${p.instr}\n\nMy text:\n${ctx.run.answers[`t${i}`] || ctx.run.speech?.[i]?.text}`; navigator.clipboard.writeText(text).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Copying is blocked in this browser'; }); break; }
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
