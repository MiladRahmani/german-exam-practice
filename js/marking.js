/* How results are worked out: marking bands, part names, listening tips and what a recording shows.
   Bands paraphrase the published examiner criteria (Goethe A1–B2, telc B1); the points are the official ones. */

// Best band first. Goethe uses A–E, telc A–D, A1 full/half/none.
const BANDS = {
  'Erfüllung': ['Everything the task asks for, in enough detail', 'Most of it, or everything but briefly', 'Only part of it', 'Hardly any of it', 'Too little to mark'],
  'Interaktion': ['You start, react and close the conversation naturally', 'You mostly react well and keep it going', 'You react only now and then', 'You hardly react at all', 'Too little to mark'],
  'Kohärenz': ['Clear order, sentences well linked', 'Mostly clear and linked', 'Partly linked, sometimes hard to follow', 'Mostly single sentences or words', 'Too little to mark'],
  'Kohärenz+': ['Well linked, natural pace', 'Mostly linked, a little slow', 'Partly linked, pauses sometimes make it hard to follow', 'Hardly linked, pauses make it very hard to follow', 'Too little to mark'],
  'Wortschatz': ['Varied words, rare slips', 'Mostly the right words, some mistakes, always clear', 'Limited words, mistakes sometimes blur the meaning', 'Very few words, often hard to understand', 'Not understandable'],
  'Strukturen': ['Varied sentences, rare slips', 'Mostly right, mistakes don’t disturb', 'Simple sentences, mistakes sometimes disturb', 'Mistakes make it very hard to follow', 'Not understandable'],
  'Sprache': ['Good range for the level, rare slips', 'Mostly right, mistakes don’t disturb', 'Limited range, mistakes sometimes blur the meaning', 'Very limited, often hard to understand', 'Not understandable'],
  'Aussprache': ['Nothing stands out, easy to understand', 'You hear an accent, but everything is clear', 'Some words are hard to understand', 'Very hard to understand', 'Not understandable'],
  'Fragen/Antworten': ['Full answers that fit the question', 'Mostly good answers', 'Answers only partly fit', 'Hardly any fitting answer', 'No fitting answer'],
  half: ['Done, and easy to understand', 'Partly done, or hard to understand in places', 'Missing or not understandable'],
  greeting: ['Greeting and closing both fit', 'One is missing or unusual', 'Neither is there'],
  // telc
  'Inhalt': ['All four points covered properly', 'Three points', 'Two points', 'One point or none'],
  'Kommunikative Gestaltung': ['Good order, links, tone, greeting and closing', 'Good on the whole', 'Barely acceptable', 'Not good enough'],
  'Formale Richtigkeit': ['No mistakes, or only a few', 'Mistakes, but always clear', 'Mistakes in key places make it hard to understand', 'So many mistakes that it breaks down'],
  'Ausdrucksfähigkeit': ['Your words fit the topic and say what you mean', 'They fit on the whole', 'Barely acceptable', 'Not good enough throughout'],
  'Aufgabenbewältigung': ['You take an active part and speak fluently', 'Active and fluent on the whole', 'Barely acceptable', 'Not good enough throughout'],
  'Aufgabenbewältigung+': ['Three points covered properly', 'Two points', 'One point', 'None of them'],
  'Aussprache und Intonation+': ['Close to standard German', 'You hear an accent, but everything is clear', 'Listeners need to concentrate', 'Very hard to understand'],
  'Aussprache und Intonation': ['Always easy to understand', 'Now and then hard to understand', 'Very hard to understand', 'Almost impossible to understand'],
};
function bandsFor(name, format, speaking) {
  if (format === 'A1') return /^Kommunikative/.test(name) ? BANDS.greeting : BANDS.half;
  if (format === 'B2T' && BANDS[`${name}+`] && (name.startsWith('Aussprache') || !speaking)) return BANDS[`${name}+`];
  if (BANDS[name] && format.endsWith('T')) return BANDS[name];
  const root = name.replace(/ \(.*|, .*/g, '').replace('Aufgabenerfüllung', 'Erfüllung');
  return root === 'Kohärenz' && speaking && format === 'B2' ? BANDS['Kohärenz+'] : BANDS[root];
}

// What each part tests, for the breakdown on the result page.
const PART_NAMES = {
  A1: { lesen: ['Short emails and notes', 'Ads and websites', 'Signs and notices'], hoeren: ['Everyday conversations', 'Announcements', 'Phone messages'] },
  A2: { lesen: ['Newspaper article', 'Information board', 'Email', 'Ads'], hoeren: ['Radio and phone messages', 'One longer conversation', 'Short conversations', 'Interview'] },
  B1: { lesen: ['Blog or email', 'Press articles', 'Ads', 'Reader comments', 'Rules'], hoeren: ['Announcements and messages', 'Talk or guided tour', 'Informal chat', 'Radio discussion'] },
  B2: { lesen: ['Forum posts', 'Text with gaps', 'Article', 'Short opinions', 'Regulations'], hoeren: ['Short conversations', 'Interview', 'Radio discussion', 'Talk or guided tour'] },
  B2T: { lesen: ['Headlines', 'Article', 'Short information texts', 'Grammar gaps', 'Word gaps'], hoeren: ['Radio news', 'Interview', 'Announcements and messages'] },
  B1T: { lesen: ['Headlines', 'Article', 'Ads', 'Grammar gaps', 'Word gaps'], hoeren: ['Short opinions', 'One longer conversation', 'Announcements and messages'] },
};
const LISTENING_TIPS = {
  'Everyday conversations': 'Speakers often name two or three times, prices or places. Wait for the one they agree on.',
  'Announcements': 'You hear these once. Read the sentence first and listen only for what it claims.',
  'Announcements and messages': 'Decide before you listen what you need: who, when, where or what to do.',
  'Phone messages': 'Note numbers and times while you listen, then choose.',
  'Radio and phone messages': 'Note numbers and times while you listen, then choose.',
  'One longer conversation': 'The questions follow the conversation. If you miss one, leave it and go on to the next.',
  'Short conversations': 'Listen for the change of plan: “aber”, “doch lieber” or “leider” often comes before the answer.',
  'Short opinions': 'Listen for the speaker’s own view, not for the examples they mention.',
  'Radio news': 'You hear each item once. Check who, how many and when, because one wrong detail makes the sentence false.',
  'Interview': 'The interviewer’s question tells you which item comes next.',
  'Talk or guided tour': 'Read all questions first and mark the key word in each. The wrong options often use words you really hear.',
  'Informal chat': 'Listen for agreement and surprise. They show who thinks what.',
  'Radio discussion': 'Match voices to names in the first minute, then listen for opinions, not topics.',
};

const GRADES = [[90, 'sehr gut'], [80, 'gut'], [70, 'befriedigend'], [60, 'ausreichend']];
const grade = (pct) => GRADES.find(([min]) => pct >= min)?.[1] || 'nicht bestanden';

/* How far a result from n questions can be trusted: one standard error either side. */
function certainty(right, n) {
  const p = right / n; const se = Math.sqrt((p * (1 - p)) / n); const pass = 0.6 - 1e-9;
  return p - se >= pass ? 'clear' : p >= pass ? 'justover' : p + se >= pass ? 'justunder' : 'below';
}

/* ---------- what a recording shows ---------- */
const CONNECTORS = ['zum Beispiel', 'zum Schluss', 'einerseits', 'andererseits', 'außerdem', 'deshalb', 'deswegen', 'trotzdem', 'obwohl', 'nachdem', 'während', 'sodass', 'dagegen', 'jedoch', 'allerdings', 'zuerst', 'danach', 'bevor', 'damit', 'falls', 'weil', 'dass', 'wenn', 'denn', 'aber', 'dann', 'oder', 'und'];
const Recording = {
  Recognition: window.SpeechRecognition || window.webkitSpeechRecognition,
  // Speaking time and pauses from the loudness of the recording. Runs in the browser, nothing is sent.
  async measure(blob) {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    try {
      const buf = await ac.decodeAudioData(await blob.arrayBuffer());
      return Recording.pauses(buf.getChannelData(0), buf.sampleRate);
    } finally { ac.close(); }
  },
  pauses(data, rate) {
    const size = Math.round(rate / 20); const loud = [];
    for (let i = 0; i + size <= data.length; i += size) { let s = 0; for (let j = i; j < i + size; j++) s += data[j] * data[j]; loud.push(Math.sqrt(s / size)); }
    const sorted = [...loud].sort((a, b) => a - b); const at = (q) => sorted[Math.floor(q * (sorted.length - 1))] || 0;
    const peak = at(0.95); if (peak < 0.004) return { span: 0, long: 0, longest: 0 };
    const limit = Math.min(Math.max(at(0.1) * 2.5, peak * 0.06), peak * 0.25);
    let start = -1; let last = -1; let long = 0; let longest = 0;
    loud.forEach((x, i) => {
      if (x < limit) return;
      if (start < 0) start = i; else { const gap = (i - last - 1) / 20; if (gap >= 2) long++; longest = Math.max(longest, gap); }
      last = i;
    });
    return { span: (last - start + 1) / 20, long, longest };
  },
  // Optional transcript from the browser's own speech recognition.
  listen() {
    const text = []; let on = true; let ended = null; let r;
    const start = () => {
      r = new Recording.Recognition(); r.lang = 'de-DE'; r.continuous = true; r.interimResults = false;
      r.onresult = (e) => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) text.push(e.results[i][0].transcript.trim()); };
      r.onerror = (e) => { if (e.error !== 'no-speech') on = false; };
      r.onend = () => { if (on) { try { start(); } catch { on = false; } } else ended?.(); };
      r.start();
    };
    try { start(); } catch { on = false; }
    return () => new Promise((ok) => { const done = () => ok(text.join(' ').trim()); on = false; ended = done; setTimeout(done, 1500); try { r.stop(); } catch { done(); } });
  },
  words(text, span) {
    const list = text.toLowerCase().match(/\p{L}+/gu) || [];
    const found = CONNECTORS.filter((c) => new RegExp(`(?<!\\p{L})${c}(?!\\p{L})`, 'iu').test(text));
    return { count: list.length, different: new Set(list).size, perMinute: span >= 10 ? Math.round((list.length * 60) / span) : null, connectors: found };
  },
};

/* Suggested band for the task criterion: how many points were covered, limited by how long the person spoke.
   B1 part 2 and telc writing use exactly these steps officially; the other parts follow the same scale. */
function coverageBand(covered, total, bands, spoken, need) {
  if (need) return Math.max(0, need - covered); // telc B2 writing: three points are enough for full marks
  const f = covered / total; let k = f === 1 ? 0 : f >= 0.6 ? 1 : f >= 0.4 ? 2 : f > 0 ? 3 : 4;
  if (spoken !== null) k = Math.max(k, spoken >= 0.6 ? 0 : spoken >= 0.4 ? 1 : spoken >= 0.2 ? 2 : 3);
  return Math.min(k, bands - 1);
}
