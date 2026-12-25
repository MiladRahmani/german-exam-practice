/* Reads listening texts aloud with the browser's own German voices. */
const Speech = (() => {
  const synth = window.speechSynthesis;
  const FEMALE = /anna|petra|katja|helena|hedda|amala|seraphina|louisa|elke|gisela|ingrid|klarissa|leni|maja|tanja|google|female|sandy|shelley|grandma/i;
  const MALE = /markus|viktor|martin|yannick|stefan|conrad|killian|florian|bernd|christoph|kasper|klaus|ralf|jonas|karsten|male|eddy|reed|rocko|flo\b|grandpa/i;
  const NICE = /natural|online|premium|enhanced|google|siri|anna|petra|markus|viktor|yannick|katja|conrad|stefan/i;
  const LAST = /grandma|grandpa/i;
  let token = 0;

  function german() {
    if (!synth) return [];
    const score = (v) => (NICE.test(v.name) ? 2 : 0) + (/de[-_]DE/i.test(v.lang) ? 1 : 0) - (LAST.test(v.name) ? 3 : 0);
    return synth.getVoices().filter((v) => /^de/i.test(v.lang)).sort((a, b) => score(b) - score(a));
  }
  function ready() {
    return new Promise((ok) => {
      if (!synth || german().length) return ok(german());
      const done = () => ok(german());
      synth.addEventListener('voiceschanged', done, { once: true });
      setTimeout(done, 1500);
    });
  }
  // Four roles from whatever is installed: real voices first, pitch shifts to tell speakers apart.
  function cast() {
    const all = german(); const f = all.filter((v) => FEMALE.test(v.name)); const m = all.filter((v) => !FEMALE.test(v.name) && MALE.test(v.name));
    const any = all[0];
    return {
      f1: { voice: f[0] || any, pitch: f[0] ? 1 : 1.2 }, f2: { voice: f[1] || f[0] || any, pitch: f[1] ? 1 : 1.3 },
      m1: { voice: m[0] || any, pitch: m[0] ? 1 : 0.7 }, m2: { voice: m[1] || m[0] || any, pitch: m[1] ? 1 : m[0] ? 0.8 : 0.5 },
    };
  }
  // Short chunks: some browsers cut long utterances off.
  const chunks = (t) => t.match(/[^.!?…]+(?:[.!?…]+(?=\s|$|["“”])["“”]?|[.!?…]+|$)/g)?.reduce((a, s) => {
    const last = a[a.length - 1];
    if (last && (last.length + s.length < 90 || /(\d|\b\w|\bz|\bB|\bDr|\bNr|\bca|\bSt)\.$/.test(last.trim()))) a[a.length - 1] = last + s; else a.push(s);
    return a;
  }, []) || [t];

  function stop() { token++; synth?.cancel(); }
  async function play(lines, rate, onLine) {
    stop(); const mine = token;
    if (!(await ready()).length) return 'novoice';
    if (mine !== token) return 'stopped';
    const roles = cast(); let previous = null;
    for (let i = 0; i < lines.length; i++) {
      const { v, t, s } = lines[i]; const role = roles[v] || roles.f1;
      if (previous !== null) await new Promise((r) => setTimeout(r, previous === s ? 250 : 420));
      previous = s; onLine?.(i);
      for (const c of chunks(t)) {
        if (mine !== token) return 'stopped';
        const result = await new Promise((r) => {
          const u = new SpeechSynthesisUtterance(c.trim());
          u.voice = role.voice; u.lang = role.voice.lang.replace('_', '-'); u.pitch = role.pitch; u.rate = rate;
          let started = false; u.onstart = () => { started = true; };
          const guard = setTimeout(() => r(started ? 'ok' : 'error'), 4000 + (c.length * 160) / rate);
          // Some embedded browsers report the end without ever speaking.
          u.onend = () => { clearTimeout(guard); r(started ? 'ok' : 'error'); };
          u.onerror = (e) => { clearTimeout(guard); r(['canceled', 'interrupted'].includes(e.error) ? 'stopped' : 'error'); };
          Speech._current = u; // keeps Chrome from collecting it mid-sentence
          synth.speak(u);
        });
        if (mine !== token) return 'stopped';
        if (result === 'error') return 'error';
      }
    }
    return 'done';
  }
  return { play, stop, ready, german };
})();
