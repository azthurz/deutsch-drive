/* =========================================================
   Deutsch Drive — app engine (vanilla JS, no build step)
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- tiny utils ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const rand = a => a[Math.floor(Math.random() * a.length)];
  const first = s => s.split('|')[0];
  const DAY = 86400000;
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

  /* ---------------- state ---------------- */
  const KEY = 'deutsch-drive-v1';
  const DEFAULT_STATE = () => ({
    xp: 0, streak: 0, lastDay: null, log: {}, done: {}, srs: {}, talks: {},
    settings: { name: 'Avery', goal: 30, rate: 0.9, voice: '', voice2: '', startDate: '', targetDate: '2027-06-21', autoplay: true, human: true }
  });
  let S;
  try { S = Object.assign(DEFAULT_STATE(), JSON.parse(localStorage.getItem(KEY) || '{}')); S.settings = Object.assign(DEFAULT_STATE().settings, S.settings || {}); }
  catch { S = DEFAULT_STATE(); }
  if (!S.settings.startDate) S.settings.startDate = dayKey();
  if (!S.v) { if (S.settings.name === 'Alex') S.settings.name = 'Avery'; if (!S.settings.targetDate) S.settings.targetDate = '2027-06-21'; S.v = 2; }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  save();

  const today = () => { const k = dayKey(); S.log[k] = S.log[k] || { xp: 0, lessons: 0, reviews: 0, speak: 0, talks: 0 }; return S.log[k]; };
  function addXP(n, kind) {
    const t = today(); t.xp += n; if (kind) t[kind] = (t[kind] || 0) + 1;
    S.xp += n;
    const k = dayKey(), y = dayKey(new Date(Date.now() - DAY));
    if (S.lastDay !== k) { S.streak = S.lastDay === y ? S.streak + 1 : 1; S.lastDay = k; }
    save(); updateTopbar();
  }
  const currentStreak = () => (S.lastDay === dayKey() || S.lastDay === dayKey(new Date(Date.now() - DAY))) ? S.streak : 0;

  /* ---------------- content model ---------------- */
  const NAME = S.settings.name.trim() || 'Avery';
  const personal = s => s.replace(/\bAlex\b/g, NAME);
  const ORDERED = (DATA.order || []).map(id => DATA.units.find(u => u.id === id)).filter(Boolean);
  DATA.units.forEach(u => { if (!ORDERED.includes(u)) ORDERED.push(u); });
  const UNITS = ORDERED.map((u, ui) => {
    const vocab = u.vocab.map(([de, en, note]) => ({ id: 'v:' + first(de), kind: 'v', de: personal(de), en: personal(en), note, unit: u.id }));
    const sentences = u.sentences.map(([de, en]) => ({ id: 's:' + first(de), kind: 's', de: personal(de), en: personal(en), unit: u.id }));
    const nL = Math.ceil(vocab.length / 6);
    const lessons = [];
    for (let i = 0; i < nL; i++) {
      const vs = vocab.slice(Math.round(i * vocab.length / nL), Math.round((i + 1) * vocab.length / nL));
      const ss = sentences.slice(Math.round(i * sentences.length / nL), Math.round((i + 1) * sentences.length / nL));
      lessons.push({ id: `${u.id}-${i + 1}`, unit: u.id, n: i + 1, title: `Lesson ${i + 1}`, vocab: vs, sentences: ss, review: false });
    }
    lessons.push({ id: `${u.id}-r`, unit: u.id, n: nL + 1, title: 'Unit review', vocab, sentences, review: true });
    return { ...u, index: ui, vocab, sentences, lessons };
  });
  const ALL_LESSONS = UNITS.flatMap(u => u.lessons);
  const ALL_V = UNITS.flatMap(u => u.vocab);
  const ALL_S = UNITS.flatMap(u => u.sentences);
  const FUN = DATA.fun.sayings.map(([de, lit, en]) => ({ id: 'i:' + de, kind: 'i', de, en, lit, note: `literally: “${lit}”`, unit: 'fun' }))
    .concat(DATA.fun.expressions.map(([de, en]) => ({ id: 'x:' + de, kind: 'i', de, en, unit: 'fun' })));
  const ITEM = Object.fromEntries([...ALL_V, ...ALL_S, ...FUN].map(i => [i.id, i]));
  const unitTitle = id => id === 'fun' ? '🌭 Sayings & slang' : (UNITS.find(u => u.id === id) || {}).title || '';
  const unitById = id => UNITS.find(u => u.id === id);
  const lessonById = id => ALL_LESSONS.find(l => l.id === id);
  const nextLesson = () => ALL_LESSONS.find(l => !S.done[l.id]) || ALL_LESSONS[ALL_LESSONS.length - 1];
  const TALKS = DATA.conversations.map(c => ({ ...c, lines: c.lines.map(([sp, de, en]) => ({ sp, de: personal(de), en: personal(en) })) }));

  /* ---------------- text matching ---------------- */
  const NUMW = { 0: 'null', 1: 'eins', 2: 'zwei', 3: 'drei', 4: 'vier', 5: 'fünf', 6: 'sechs', 7: 'sieben', 8: 'acht', 9: 'neun', 10: 'zehn', 11: 'elf', 12: 'zwölf', 13: 'dreizehn', 14: 'vierzehn', 15: 'fünfzehn', 16: 'sechzehn', 17: 'siebzehn', 18: 'achtzehn', 19: 'neunzehn', 20: 'zwanzig', 30: 'dreißig', 40: 'vierzig', 45: 'fünfundvierzig', 50: 'fünfzig', 100: 'hundert', 1000: 'tausend', 50000: 'fünfzigtausend' };
  function norm(s) {
    s = String(s).toLowerCase().replace(/\(.*?\)/g, ' ').replace(/…/g, ' ');
    s = s.replace(/(\d)\.(\d{3})/g, '$1$2').replace(/\d+/g, d => NUMW[+d] || d);
    s = s.replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/-/g, '');
    return s.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  const similarity = (a, b) => { a = norm(a); b = norm(b); const m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 1; };
  const ART = /^(der|die|das)\s+(.+)$/i;
  function checkTyped(input, de) {
    const ni = norm(input);
    if (!ni) return { ok: false };
    const answers = de.split('|');
    for (const a of answers) if (ni === norm(a)) return { ok: true };
    for (const a of answers) {
      const m = a.match(ART), mi = input.trim().match(ART);
      if (m && mi && mi[1].toLowerCase() !== m[1].toLowerCase() && lev(norm(mi[2]), norm(m[2])) <= 1)
        return { ok: false, note: `Gender check: it's <b>${m[1]}</b> ${esc(m[2])}` };
      if (m && ni === norm(m[2])) return { ok: true, note: `Remember the article: <b>${m[1]}</b> ${esc(m[2])}` };
    }
    for (const a of answers) {
      const na = norm(a), d = lev(ni, na);
      if (na.length > 3 && d <= (na.length > 10 ? 2 : 1)) return { ok: true, note: `Almost! Watch the spelling: <b>${esc(a)}</b>` };
    }
    return { ok: false };
  }
  function wordDiff(expected, heard) {
    const hw = new Set(norm(heard).split(' '));
    return expected.split(/\s+/).map(w => {
      const nw = norm(w);
      const hit = !nw || hw.has(nw) || [...hw].some(h => h.length > 3 && lev(h, nw) <= 1);
      return `<span class="${hit ? 'w-ok' : 'w-miss'}">${esc(w)}</span>`;
    }).join(' ');
  }

  /* ---------------- audio: text-to-speech ---------------- */
  const TTS = 'speechSynthesis' in window;
  let deVoices = [];
  function loadVoices() {
    if (!TTS) return;
    deVoices = speechSynthesis.getVoices().filter(v => /^de([-_]|$)/i.test(v.lang));
    const score = v => (/natural|neural|online/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0) + (/de[-_]DE/i.test(v.lang) ? 1 : 0) + (/anna|helena|katja|petra|marlene/i.test(v.name) ? 1 : 0);
    deVoices.sort((a, b) => score(b) - score(a));
    if ($('#voiceSel')) renderVoiceOptions();
  }
  if (TTS) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  const getVoice = alt => {
    const want = alt ? S.settings.voice2 : S.settings.voice;
    const v = deVoices.find(v => v.voiceURI === want);
    if (v) return v;
    if (alt) { const main = getVoice(false); return deVoices.find(x => x !== main) || main; }
    return deVoices[0];
  };
  /* Real native-speaker recordings of single words, from Wikimedia Commons
     (Wiktionary "De-Word.ogg" files and Lingua Libre "LL-Q188 (deu)-Speaker-Word.wav").
     Looked up live by the browser, cached in localStorage. Falls back to the device voice. */
  const AKEY = 'dd-audio-v1', API = 'https://commons.wikimedia.org/w/api.php';
  let acache = {}; try { acache = JSON.parse(localStorage.getItem(AKEY) || '{}'); } catch { }
  const saveA = () => { try { localStorage.setItem(AKEY, JSON.stringify(acache)); } catch { } };
  const pending = {};
  let curAudio = null;
  function humanKey(text) {
    if (!S.settings.human) return null;
    let t = first(text).trim().replace(/!$/, '');
    if (/[?.,…!]/.test(t)) return null;
    t = t.replace(ART, '$2').trim();
    if (!t || t.split(/\s+/).length > 2) return null;
    return t;
  }
  const fresh = k => acache[k] && (acache[k].u || Date.now() - acache[k].d < 30 * DAY);
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  async function apiGet(params) {
    const r = await fetch(API + '?' + new URLSearchParams({ format: 'json', origin: '*', ...params }));
    if (!r.ok) throw new Error('api'); return r.json();
  }
  async function lookupBatch(words) {
    words = [...new Set(words.filter(w => w && !fresh(w)))];
    for (let i = 0; i < words.length; i += 40) {
      const chunk = words.slice(i, i + 40);
      try {
        const titles = chunk.map(w => `File:De-${w}.ogg`);
        const j = await apiGet({ action: 'query', prop: 'imageinfo', iiprop: 'url', titles: titles.join('|') });
        const norm = {}; ((j.query || {}).normalized || []).forEach(n => norm[n.to] = n.from);
        Object.values((j.query || {}).pages || {}).forEach(pg => {
          if (pg.missing !== undefined || !pg.imageinfo) return;
          const from = norm[pg.title] || pg.title, w = chunk[titles.indexOf(from)];
          if (w) acache[w] = { u: pg.imageinfo[0].url, t: pg.title, d: Date.now() };
        });
      } catch { return; } // offline or blocked: keep using device voice
      saveA();
    }
  }
  async function lookupLL(w) {
    try {
      const j = await apiGet({ action: 'query', generator: 'search', gsrsearch: `intitle:"LL-Q188 (deu)" intitle:"${w}"`, gsrnamespace: '6', gsrlimit: '30', prop: 'imageinfo', iiprop: 'url' });
      const re = new RegExp(`^File:LL-Q188 \\(deu\\)-.+-${reEsc(w)}\\.(wav|ogg|mp3|flac)$`);
      const hit = Object.values((j.query || {}).pages || {}).find(pg => re.test(pg.title) && pg.imageinfo);
      acache[w] = hit ? { u: hit.imageinfo[0].url, t: hit.title, d: Date.now() } : { u: '', d: Date.now() };
      saveA();
    } catch { }
  }
  function findHuman(w) {
    if (fresh(w)) return Promise.resolve(acache[w].u || null);
    if (!pending[w]) pending[w] = (async () => {
      await lookupBatch([w]);
      if (!fresh(w)) await lookupLL(w);
      delete pending[w];
      return fresh(w) ? acache[w].u || null : null;
    })();
    return pending[w];
  }
  function prefetchHuman(items) { // warm the cache for a lesson's words (2 requests at a time)
    const ws = [...new Set(items.map(i => humanKey(i.de)).filter(w => w && !fresh(w)))];
    if (!ws.length || !navigator.onLine) return;
    lookupBatch(ws).then(async () => {
      const miss = ws.filter(w => !fresh(w));
      for (let i = 0; i < miss.length; i += 2) await Promise.all(miss.slice(i, i + 2).map(lookupLL));
    });
  }
  const withTimeout = (pr, ms) => Promise.race([pr, new Promise(r => setTimeout(() => r(null), ms))]);
  function toast(html) {
    let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
    t.innerHTML = html; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
  }
  async function speak(text, opts = {}) {
    stopSpeaking();
    const key = !opts.alt && humanKey(text);
    if (key) {
      const url = await withTimeout(findHuman(key), 1800);
      if (url) {
        const ok = await new Promise(res => {
          const a = curAudio = new Audio(url);
          a.playbackRate = opts.slow ? 0.7 : 1; a.preservesPitch = true;
          a.onended = () => res(true); a.onerror = () => res(false);
          a.play().then(() => toast('🎤 Real native speaker')).catch(() => res(false));
          setTimeout(() => res(true), 8000);
        });
        if (ok) return;
      }
    }
    return ttsSpeak(text, opts);
  }
  function ttsSpeak(text, opts = {}) {
    return new Promise(res => {
      if (!TTS) return res();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(first(text).replace(/…/g, ''));
      u.lang = 'de-DE';
      const v = getVoice(opts.alt); if (v) u.voice = v;
      u.rate = (opts.slow ? 0.6 : 1) * S.settings.rate;
      if (opts.alt && deVoices.length < 2) u.pitch = 0.75;
      u.onend = u.onerror = () => res();
      speechSynthesis.speak(u);
      setTimeout(res, 15000);
    });
  }
  function stopSpeaking() { if (curAudio) { curAudio.pause(); curAudio = null; } if (TTS) speechSynthesis.cancel(); }

  /* ---------------- audio: speech recognition ---------------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activeRec = null;
  function listen() {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error('unsupported'));
      stopSpeaking();
      const r = new SR();
      r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      let got = false;
      r.onresult = e => { got = true; resolve(Array.from(e.results[0]).map(a => a.transcript)); };
      r.onerror = e => { got = true; reject(new Error(e.error || 'error')); };
      r.onend = () => { activeRec = null; if (!got) reject(new Error('no-speech')); };
      activeRec = r; r.start();
    });
  }
  const micError = e => ({
    'not-allowed': 'Microphone blocked. Allow mic access in your browser’s address bar and try again.',
    'service-not-allowed': 'Microphone blocked. Allow mic access in your browser settings.',
    'no-speech': 'I didn’t hear anything. Tap the mic and speak right away.',
    'audio-capture': 'No microphone found.',
    'network': 'Speech recognition needs an internet connection.',
    'unsupported': 'Your browser can’t check speech. Use Chrome, Edge or Safari.'
  }[e.message] || 'Speech check failed. Try again.');

  /* Mic widget: button that listens and scores against target text */
  function micWidget(container, target, onResult) {
    container.innerHTML = SR
      ? `<button class="mic-btn" type="button" aria-label="Speak"><span class="mic-ico">🎙️</span><span class="mic-lbl">Tap & speak</span></button><div class="mic-out" aria-live="polite"></div>`
      : `<div class="note">Your browser can’t check speech automatically (try Chrome, Edge or Safari). Say it out loud anyway, and use <b>Record</b> to compare yourself with the audio.</div>`;
    const btn = $('.mic-btn', container), out = $('.mic-out', container);
    if (!btn) return;
    btn.onclick = async () => {
      if (activeRec) { activeRec.stop(); return; }
      btn.classList.add('listening'); $('.mic-lbl', btn).textContent = 'Listening…'; out.innerHTML = '';
      try {
        const alts = await listen();
        let best = alts[0], bs = 0;
        for (const a of alts) { const s = similarity(a, target); if (s > bs) { bs = s; best = a; } }
        const pct = Math.round(bs * 100), pass = bs >= 0.75;
        out.innerHTML = `<div class="score ${pass ? 'good' : bs >= 0.5 ? 'mid' : 'bad'}"><b>${pct}%</b> ${pass ? 'Sehr gut! 🎉' : bs >= 0.5 ? 'Close. Try again!' : 'Try again'}</div>
          <div class="heard">I heard: “${esc(best)}”</div><div class="diff">${wordDiff(target, best)}</div>`;
        onResult && onResult(pass, bs, best);
      } catch (e) { out.innerHTML = `<div class="note warn">${micError(e)}</div>`; }
      finally { btn.classList.remove('listening'); $('.mic-lbl', btn).textContent = 'Tap & speak'; }
    };
  }

  /* Recorder widget: record yourself, play back */
  function recWidget(container) {
    if (!navigator.mediaDevices || !window.MediaRecorder) { container.innerHTML = ''; return; }
    container.innerHTML = `<button class="btn ghost sm rec" type="button">⏺ Record myself</button><button class="btn ghost sm play-me" type="button" disabled>▶ My recording</button>`;
    let rec, chunks = [], url, audio;
    const rb = $('.rec', container), pb = $('.play-me', container);
    rb.onclick = async () => {
      if (rec && rec.state === 'recording') { rec.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        rec = new MediaRecorder(stream); chunks = [];
        rec.ondataavailable = e => chunks.push(e.data);
        rec.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
          pb.disabled = false; rb.textContent = '⏺ Record again'; rb.classList.remove('recording');
        };
        rec.start(); rb.textContent = '⏹ Stop'; rb.classList.add('recording');
        setTimeout(() => rec.state === 'recording' && rec.stop(), 12000);
      } catch { rb.textContent = 'Mic blocked'; }
    };
    pb.onclick = () => { audio && audio.pause(); audio = new Audio(url); audio.play(); };
  }

  const playBtns = (text, alt) => `<button class="icon-btn play" data-say="${esc(text)}" ${alt ? 'data-alt="1"' : ''} title="Play" aria-label="Play audio">🔊</button><button class="icon-btn play slow" data-say="${esc(text)}" data-slow="1" ${alt ? 'data-alt="1"' : ''} title="Play slowly" aria-label="Play slowly">🐢</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say, { slow: !!b.dataset.slow, alt: !!b.dataset.alt }); }
  }, true);

  /* ---------------- companion: Wurstl the dachshund ---------------- */
  function wurstl(mood = 'happy', cls = '') {
    const sad = mood === 'sad', think = mood === 'think';
    return `<svg class="wurstl ${cls} mood-${mood}" viewBox="0 0 160 100" role="img" aria-label="Wurstl the dachshund">
      <g class="tail"><path d="M30 52 Q14 44 10 28" stroke="#8a4a1c" stroke-width="7" fill="none" stroke-linecap="round"/></g>
      <rect x="34" y="66" width="11" height="22" rx="5" fill="#8a4a1c"/><rect x="50" y="68" width="11" height="20" rx="5" fill="#a85a24"/>
      <rect x="92" y="66" width="11" height="22" rx="5" fill="#8a4a1c"/><rect x="106" y="68" width="11" height="20" rx="5" fill="#a85a24"/>
      <rect x="24" y="44" width="100" height="34" rx="17" fill="#b5652a"/>
      <ellipse cx="72" cy="70" rx="38" ry="7" fill="#c97a3c" opacity=".55"/>
      <rect x="112" y="40" width="9" height="30" rx="3" fill="#111"/><rect x="112" y="40" width="9" height="10" fill="#111"/>
      <rect x="112" y="50" width="9" height="10" fill="#dd0000"/><rect x="112" y="60" width="9" height="10" fill="#ffce00"/>
      <g class="head">
        <ellipse cx="128" cy="38" rx="21" ry="18" fill="#b5652a"/>
        <ellipse cx="146" cy="47" rx="14" ry="9" fill="#c97a3c"/>
        <ellipse cx="156" cy="44" rx="4.5" ry="3.8" fill="#222"/>
        ${sad ? '<path d="M128 29 l9 3" stroke="#222" stroke-width="2.4" stroke-linecap="round"/>' : ''}
        <circle cx="134" cy="34" r="3.6" fill="#222"/><circle cx="135.3" cy="32.8" r="1.2" fill="#fff"/>
        ${sad ? '<path d="M141 55 q5 -4 10 0" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>'
        : think ? '<path d="M142 54 h9" stroke="#222" stroke-width="2" stroke-linecap="round"/>'
        : '<path d="M140 52 q6 6 12 0" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M144 55 q3 8 6 0" fill="#e8607a"/>'}
        <g class="ear"><ellipse cx="118" cy="42" rx="9" ry="17" fill="#6e3814" transform="rotate(${sad ? 22 : 12} 118 30)"/></g>
      </g>
    </svg>`;
  }
  const WURSTL_GOOD = ['Wuff! Richtig!', 'Super gemacht!', 'Sehr gut!', 'Toll!', 'Weiter so!', 'Klasse!'];
  const WURSTL_BAD = ['Kein Problem: Übung macht den Meister!', 'Fast! Almost!', 'Nicht schlimm. No big deal!', 'You’ll see it again soon.'];
  const dayIndex = () => Math.floor(startOfDay() / DAY);

  /* ---------------- SRS (spaced repetition, SM-2 style) ---------------- */
  function srsAdd(id) { if (!S.srs[id]) S.srs[id] = { i: 0, e: 2.5, r: 0, due: startOfDay() + DAY }; }
  function srsGrade(id, g) { // g: 0 again, 1 hard, 2 good, 3 easy
    const c = S.srs[id] || (S.srs[id] = { i: 0, e: 2.5, r: 0, due: 0 });
    if (g === 0) { c.r = 0; c.i = 0; c.e = Math.max(1.3, c.e - 0.2); c.due = Date.now() + 60000; }
    else {
      if (g === 1) { c.i = Math.max(1, Math.round(c.i * 1.2)); c.e = Math.max(1.3, c.e - 0.15); }
      if (g === 2) c.i = c.r === 0 ? 1 : c.r === 1 ? 3 : Math.round(c.i * c.e);
      if (g === 3) { c.i = c.r === 0 ? 4 : Math.round(c.i * c.e * 1.3); c.e += 0.15; }
      c.r++; c.due = startOfDay() + c.i * DAY;
    }
    save();
  }
  const nextIntervalLabel = (id, g) => {
    const c = S.srs[id] || { i: 0, e: 2.5, r: 0 };
    if (g === 0) return '1 min';
    const i = g === 1 ? Math.max(1, Math.round(c.i * 1.2)) : g === 2 ? (c.r === 0 ? 1 : c.r === 1 ? 3 : Math.round(c.i * c.e)) : (c.r === 0 ? 4 : Math.round(c.i * c.e * 1.3));
    return i >= 30 ? `${Math.round(i / 30)} mo` : `${i} d`;
  };
  const dueIds = () => Object.keys(S.srs).filter(id => ITEM[id] && S.srs[id].due <= startOfDay() + DAY - 1);

  /* ---------------- top bar & router ---------------- */
  function updateTopbar() {
    $('#streak').textContent = currentStreak();
    $('#xpToday').textContent = today().xp;
    const due = dueIds().length;
    $$('.due-badge').forEach(b => { b.textContent = due; b.hidden = !due; });
  }
  const routes = { home: viewHome, learn: viewLearn, lesson: viewLesson, cards: viewCards, speak: viewSpeak, talk: viewTalk, guide: viewGuide, fun: viewFun, settings: viewSettings };
  let cleanup = null;
  function route() {
    stopSpeaking(); if (activeRec) activeRec.abort();
    if (cleanup) { cleanup(); cleanup = null; }
    const [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
    const r = routes[name] ? name : 'home';
    document.body.dataset.route = r;
    $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.r === r || (r === 'lesson' && a.dataset.r === 'learn')));
    const app = $('#app'); app.innerHTML = ''; app.onclick = null; window.scrollTo(0, 0);
    routes[r](app, arg ? decodeURIComponent(arg) : undefined);
    updateTopbar();
  }
  window.addEventListener('hashchange', route);
  const go = h => { if (location.hash === h) route(); else location.hash = h; };

  function modal(html) {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="modal-card"><button class="icon-btn close" aria-label="Close">✕</button>${html}</div>`;
    m.onclick = e => { if (e.target === m || e.target.closest('.close')) m.remove(); };
    document.body.appendChild(m); return m;
  }

  /* =========================================================
     VIEW: Home
     ========================================================= */
  function viewHome(app) {
    const t = today(), goal = S.settings.goal, pct = Math.min(1, t.xp / goal);
    const nl = nextLesson(), nu = unitById(nl.unit);
    const due = dueIds().length;
    const hr = new Date().getHours();
    const greet = hr < 11 ? 'Guten Morgen' : hr < 18 ? 'Guten Tag' : 'Guten Abend';
    const lessonsDone = Object.keys(S.done).length;
    const start = new Date(S.settings.startDate + 'T00:00');
    const week = Math.max(1, Math.min(DATA.months.length * 4 + 4, Math.floor((Date.now() - start) / (7 * DAY)) + 1));
    const say = FUN[dayIndex() % DATA.fun.sayings.length], fact = DATA.fun.facts[dayIndex() % DATA.fun.facts.length];
    const tdLabel = S.settings.targetDate ? new Date(S.settings.targetDate + 'T00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) : '';
    const target = S.settings.targetDate ? Math.ceil((new Date(S.settings.targetDate + 'T00:00') - startOfDay()) / DAY) : null;
    const C = 2 * Math.PI * 34;
    const unitDone = u => u.lessons.filter(l => S.done[l.id]).length;
    const doneTalk = c => S.talks[c.id];
    const suggestTalk = TALKS.find(c => !doneTalk(c) && unitById(c.unit).index <= nu.index) || TALKS.find(c => !doneTalk(c)) || TALKS[0];
    const last14 = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * DAY); const k = dayKey(d); return { k, xp: (S.log[k] || {}).xp || 0, d }; });
    const maxXp = Math.max(goal, ...last14.map(x => x.xp));

    app.innerHTML = `
    <section class="hero card">
      <div class="hero-text">
        <p class="eyebrow">${greet}, ${esc(NAME)}! 👋</p>
        <h1>Week ${week} on the road to ${tdLabel || 'fluency'}</h1>
        <p class="muted">${target !== null ? (target > 0 ? `<b>${target} days</b> until you start on the team (${tdLabel}). Every day counts.` : `You're on the team now. Keep going: <b>jeden Tag ein bisschen</b> (a little every day).`) : `Set your team start date in <a href="#/settings">Settings</a> to see a countdown.`}</p>
        <a class="btn primary big" href="#/lesson/${nl.id}">▶ Continue: ${esc(nu.icon)} ${esc(nu.title)} · ${esc(nl.title)}</a>
      </div>
      <div class="ring-wrap" title="Daily goal">
        <svg viewBox="0 0 80 80" class="ring"><circle cx="40" cy="40" r="34" class="ring-bg"/><circle cx="40" cy="40" r="34" class="ring-fg" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}"/></svg>
        <div class="ring-label"><b>${t.xp}</b><span>/ ${goal} XP</span></div>
      </div>
    </section>

    <section class="card buddy-card">
      ${wurstl(currentStreak() > 0 ? 'happy' : 'think', 'buddy-home')}
      <div class="buddy-talk">
        <div class="bubble-say">${currentStreak() > 1 ? `Wuff! <b>${currentStreak()}-day streak</b>. Weiter so!` : t.xp >= goal ? 'Daily goal done! Ich bin stolz auf dich. 🐾' : 'Hallo! I’m <b>Wurstl</b>, your German buddy. Ready for today’s practice?'}</div>
        <div class="saying"><span class="muted xs">Saying of the day</span>
          <div class="saying-de"><b>${esc(say.de)}</b> ${playBtns(say.de)}</div>
          <div class="muted sm">literally “${esc(say.lit)}” → <b>${esc(say.en)}</b></div></div>
        <div class="muted sm">🌭 Did you know? ${esc(fact)} <a href="#/fun">More fun stuff →</a></div>
      </div>
    </section>

    <section class="grid3">
      <div class="stat card"><span class="stat-ico">🔥</span><b>${currentStreak()}</b><span>day streak</span></div>
      <div class="stat card"><span class="stat-ico">🧠</span><b>${Object.keys(S.srs).length}</b><span>words & phrases learned</span></div>
      <div class="stat card"><span class="stat-ico">⭐</span><b>${S.xp}</b><span>total XP · ${lessonsDone} lessons</span></div>
    </section>

    <section class="card">
      <h2>Today's workout <span class="muted sm">· about 25 minutes</span></h2>
      <ul class="todo">
        <li class="${due === 0 && (t.reviews > 0 || Object.keys(S.srs).length > 0) ? 'done' : ''}"><span class="chk"></span>
          <div><b>Review flashcards</b><br><span class="muted">${due ? `${due} cards due now` : Object.keys(S.srs).length ? 'All caught up ✔' : 'Cards appear after your first lesson'}</span></div>
          <a class="btn sm" href="#/cards">Review</a></li>
        <li class="${t.lessons > 0 ? 'done' : ''}"><span class="chk"></span>
          <div><b>Complete 1 lesson</b><br><span class="muted">${esc(nu.title)}: ${esc(nu.en)}</span></div>
          <a class="btn sm" href="#/lesson/${nl.id}">Start</a></li>
        <li class="${(t.speak || 0) + (t.talks || 0) > 0 ? 'done' : ''}"><span class="chk"></span>
          <div><b>Speak out loud</b><br><span class="muted">Role-play: ${esc(suggestTalk.icon)} ${esc(suggestTalk.title)}</span></div>
          <a class="btn sm" href="#/talk/${suggestTalk.id}">Speak</a></li>
      </ul>
    </section>

    <section class="card">
      <h2>Last 14 days</h2>
      <div class="bars">${last14.map(x => `<div class="bar-col" title="${x.k}: ${x.xp} XP"><div class="bar ${x.xp >= goal ? 'hit' : ''}" style="height:${Math.max(4, x.xp / maxXp * 100)}%"></div><span>${'SMTWTFS'[x.d.getDay()]}</span></div>`).join('')}</div>
    </section>

    <section class="card">
      <h2>Your roadmap to ${tdLabel || 'beginner-intermediate'}</h2>
      <div class="roadmap">
        ${DATA.months.map(m => {
          const us = UNITS.filter(u => u.month === m.n);
          const tot = us.reduce((a, u) => a + u.lessons.length, 0), dn = us.reduce((a, u) => a + unitDone(u), 0);
          return `<div class="month ${week > (m.n - 1) * 4.4 && week <= m.n * 4.4 ? 'now' : ''}">
            <div class="month-head"><span class="month-n">Month ${m.n}</span><b>${esc(m.title)}</b><span class="muted sm">${dn}/${tot}</span></div>
            <div class="progress"><div style="width:${tot ? dn / tot * 100 : 0}%"></div></div>
            <p class="muted sm">${esc(m.goal)}</p>
            <div class="chips">${us.map(u => `<a class="chip ${unitDone(u) === u.lessons.length ? 'done' : ''}" href="#/learn" data-unit="${u.id}">${u.icon} ${esc(u.title)}</a>`).join('')}</div>
          </div>`;
        }).join('')}
      </div>
    </section>`;
  }

  /* =========================================================
     VIEW: Learn path
     ========================================================= */
  function viewLearn(app) {
    const nl = nextLesson();
    app.innerHTML = `<h1 class="page-title">Learning path</h1>
      <p class="muted">${UNITS.length} units, from your first "Hallo" to talking market analysis with Craig. Everything is unlocked, but the path is in the recommended order. ⭐ = next up.</p>
      ${DATA.months.map(m => `
        <h2 class="month-title"><span class="month-n">Month ${m.n}</span> ${esc(m.title)}</h2>
        ${UNITS.filter(u => u.month === m.n).map(u => {
          const dn = u.lessons.filter(l => S.done[l.id]).length;
          return `<section class="unit card" id="${u.id}">
            <div class="unit-head">
              <div class="unit-ico">${u.icon}</div>
              <div class="unit-title"><span class="muted sm">Unit ${u.index + 1}</span><h3>${esc(u.title)}</h3><span class="muted">${esc(u.en)}</span></div>
              <div class="unit-actions"><button class="btn ghost sm" data-tip="${u.id}">💡 Grammar tip</button><button class="btn ghost sm" data-words="${u.id}">📖 Words</button></div>
            </div>
            <div class="progress"><div style="width:${dn / u.lessons.length * 100}%"></div></div>
            <div class="lessons">
              ${u.lessons.map(l => `<a class="lesson-node ${S.done[l.id] ? 'done' : ''} ${l.id === nl.id ? 'next' : ''} ${l.review ? 'review' : ''}" href="#/lesson/${l.id}">
                <span class="node">${S.done[l.id] ? '✓' : l.review ? '🏆' : l.n}</span>
                <span class="node-lbl">${l.review ? 'Review' : 'Lesson ' + l.n}${l.id === nl.id ? ' ⭐' : ''}</span>
                <span class="muted xs">${l.review ? 'mixed practice' : l.vocab.slice(0, 3).map(v => esc(first(v.de))).join(', ') + '…'}</span></a>`).join('')}
            </div>
          </section>`;
        }).join('')}`).join('')}`;
    app.onclick = e => {
      const t = e.target.closest('[data-tip]'), w = e.target.closest('[data-words]');
      if (t) { const u = unitById(t.dataset.tip); modal(`<h2>${u.icon} ${esc(u.title)}: Grammar tip</h2><div class="prose">${u.tip}</div>`); }
      if (w) {
        const u = unitById(w.dataset.words);
        modal(`<h2>${u.icon} ${esc(u.title)}: Words & phrases</h2>
          <div class="wordlist">${[...u.vocab, ...u.sentences].map(i => `<div class="wl-row"><span class="play-inline">${playBtns(i.de)}</span><div><b>${esc(first(i.de))}</b><br><span class="muted">${esc(i.en)}</span></div></div>`).join('')}</div>`);
      }
    };
    const el = document.getElementById(nl.unit); if (el) setTimeout(() => el.scrollIntoView({ block: 'center' }), 50);
  }

  /* =========================================================
     LESSON ENGINE (Duolingo-style)
     ========================================================= */
  let L = null; // current session

  function buildExercises(lesson) {
    const V = lesson.vocab, Sn = lesson.sentences, ex = [];
    if (!lesson.review) {
      V.forEach(w => { ex.push({ t: 'intro', item: w }); ex.push({ t: 'mc', item: w, dir: 'de2en' }); });
      const practice = [];
      V.forEach((w, i) => practice.push({ t: ['type', 'listen', 'mc2'][i % 3], item: w }));
      if (V.length >= 4) practice.push({ t: 'match', items: V.slice(0, 5) });
      Sn.forEach((s, i) => practice.push({ t: i % 2 ? 'buildEn' : 'build', item: s }));
      if (Sn[0]) practice.push({ t: 'dictation', item: Sn[0] });
      ex.push(...shuffle(practice));
      ex.push({ t: 'speak', item: rand(V) });
      if (Sn.length) ex.push({ t: 'speak', item: Sn[Sn.length - 1] });
    } else {
      pick(V, 8).forEach((w, i) => ex.push({ t: ['type', 'listen', 'mc2', 'type'][i % 4], item: w }));
      ex.push({ t: 'match', items: pick(V, 5) });
      pick(Sn, 5).forEach((s, i) => ex.push({ t: ['build', 'dictation', 'buildEn', 'build', 'dictation'][i], item: s }));
      const shuffled = shuffle(ex);
      shuffled.push({ t: 'speak', item: rand(V) }, { t: 'speak', item: rand(Sn) });
      return shuffled;
    }
    return ex;
  }

  function viewLesson(app, id) {
    const lesson = lessonById(id);
    if (!lesson) return go('#/learn');
    const unit = unitById(lesson.unit);
    const ex = buildExercises(lesson);
    prefetchHuman(lesson.vocab);
    L = { lesson, unit, queue: ex, total: ex.length, correct: 0, mistakes: 0, cur: null, skipSpeak: false, check: null, answered: false, retried: new Set() };
    app.innerHTML = `
      <div class="lesson">
        <div class="lesson-top">
          <a class="icon-btn" href="#/learn" title="Quit lesson" aria-label="Quit lesson">✕</a>
          <div class="progress big"><div id="lp"></div></div>
          <span class="muted sm" id="lcount"></span>
        </div>
        <div class="ex" id="ex"></div>
      </div>
      <footer class="lesson-foot" id="foot"></footer>`;
    const onKey = e => {
      if (!L) return;
      if (e.key === 'Enter' && !e.target.matches('textarea')) {
        const b = $('#foot .btn.primary:not([disabled])'); if (b) { e.preventDefault(); b.click(); }
      } else if (/^[1-9]$/.test(e.key) && !e.target.matches('input,textarea')) {
        const o = $$('#ex .opt')[+e.key - 1]; if (o) o.click();
      }
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => { document.removeEventListener('keydown', onKey); L = null; };
    nextEx();
  }

  function setProgress() {
    $('#lp').style.width = `${(L.correct / L.total) * 100}%`;
    $('#lcount').textContent = `${L.correct}/${L.total}`;
  }

  function footCheck({ label = 'Check', skip, skipLabel = 'Skip' } = {}) {
    const f = $('#foot'); f.className = 'lesson-foot';
    f.innerHTML = `<div class="foot-inner">${skip ? `<button class="btn ghost" id="skipBtn">${skipLabel}</button>` : '<span></span>'}<button class="btn primary" id="checkBtn" disabled>${label}</button></div>`;
    if (skip) $('#skipBtn').onclick = skip;
    $('#checkBtn').onclick = () => L.check && L.check();
  }
  const ready = (on = true) => { const b = $('#checkBtn'); if (b) b.disabled = !on; };

  function feedback(ok, { answer, note, say, requeue = true } = {}) {
    if (L.answered) return; L.answered = true;
    const f = $('#foot');
    f.className = `lesson-foot ${ok ? 'good' : 'bad'}`;
    f.innerHTML = `<div class="foot-inner">
      <div class="buddy-mini">${wurstl(ok ? 'happy' : 'sad')}</div>
      <div class="fb">
        <div class="buddy-say">${ok ? rand(WURSTL_GOOD) : rand(WURSTL_BAD)}</div>
        <div class="fb-title">${ok ? rand(['Richtig! ✅', 'Super! ✅', 'Sehr gut! ✅', 'Genau! ✅', 'Prima! ✅']) : 'Not quite ❌'}</div>
        ${answer ? `<div class="fb-ans">${ok ? '' : 'Correct answer: '}<b>${esc(answer)}</b> ${say ? playBtns(say) : ''}</div>` : ''}
        ${note ? `<div class="fb-note">${note}</div>` : ''}
      </div>
      <button class="btn primary" id="contBtn">Continue</button></div>`;
    if (say && S.settings.autoplay) speak(say);
    $('#contBtn').onclick = () => {
      if (ok) L.correct++;
      else { L.mistakes++; if (requeue) L.queue.push(L.cur); else L.correct++; }
      nextEx();
    };
    $('#contBtn').focus({ preventScroll: true });
  }

  function nextEx() {
    if (!L) return;
    setProgress();
    if (!L.queue.length) return finishLesson();
    const e = L.cur = L.queue.shift();
    L.answered = false; L.check = null;
    if (e.t === 'speak' && L.skipSpeak) { L.correct++; return nextEx(); }
    const box = $('#ex'); box.innerHTML = ''; box.onclick = null; box.className = 'ex ex-' + e.t;
    EX[e.t](box, e);
    const inp = $('input,textarea', box); if (inp && window.innerWidth > 700) inp.focus();
  }

  const optionsFor = (item, field, n = 3) => {
    const pool = (item.kind === 'v' ? ALL_V : ALL_S).filter(x => first(x[field]) !== first(item[field]) && x.en !== item.en);
    const same = pool.filter(x => x.unit === item.unit);
    const picks = pick(same, n); if (picks.length < n) picks.push(...pick(pool.filter(x => !picks.includes(x)), n - picks.length));
    return shuffle([item, ...picks]);
  };
  const umlautBar = () => `<div class="umlauts">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => `<button type="button" class="key" data-ch="${c}">${c}</button>`).join('')}</div>`;
  function wireUmlauts(box, input) {
    $$('.key', box).forEach(k => k.onclick = () => {
      const s = input.selectionStart ?? input.value.length, en = input.selectionEnd ?? s;
      input.value = input.value.slice(0, s) + k.dataset.ch + input.value.slice(en);
      input.focus(); input.setSelectionRange(s + 1, s + 1); input.dispatchEvent(new Event('input'));
    });
  }
  const tokens = s => s.replace(/\s*\(.*?\)\s*/g, ' ').split(' / ')[0].trim().split(/\s+/).map(w => w.replace(/^[„“"'¿¡]+|[.,!?;:"“”…]+$/g, '')).filter(Boolean);

  const EX = {
    intro(box, e) {
      const w = e.item;
      box.innerHTML = `<p class="ex-kicker">✨ New ${w.kind === 'v' ? 'word' : 'phrase'}</p>
        <div class="intro-card">
          <div class="intro-de">${esc(first(w.de))}</div>
          <div class="intro-play">${playBtns(w.de)}</div>
          <div class="intro-en">${esc(w.en)}</div>
          ${w.note ? `<div class="muted">${esc(w.note)}</div>` : ''}
          ${ART.test(first(w.de)) ? `<div class="gender g-${first(w.de).split(' ')[0].toLowerCase()}">${first(w.de).split(' ')[0]} · ${{ der: 'masculine', die: 'feminine', das: 'neuter' }[first(w.de).split(' ')[0].toLowerCase()] || ''}</div>` : ''}
        </div>`;
      speak(w.de);
      const f = $('#foot'); f.className = 'lesson-foot';
      f.innerHTML = `<div class="foot-inner"><span class="muted">Listen, then repeat it out loud 🗣️</span><button class="btn primary" id="contBtn">Got it</button></div>`;
      $('#contBtn').onclick = () => { L.correct++; nextEx(); };
    },

    mc(box, e) { // German shown → choose English
      const w = e.item, opts = optionsFor(w, 'en');
      box.innerHTML = `<p class="ex-kicker">What does this mean?</p>
        <div class="prompt"><span class="prompt-de">${esc(first(w.de))}</span> ${playBtns(w.de)}</div>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-n">${i + 1}</span>${esc(o.en)}</button>`).join('')}</div>`;
      speak(w.de);
      footCheck(); let sel = null;
      $$('.opt', box).forEach(b => b.onclick = () => { if (L.answered) return; $$('.opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = opts[+b.dataset.i]; ready(); });
      L.check = () => { const ok = sel === w; markOpts(box, opts, w, sel); feedback(ok, { answer: ok ? null : w.en, say: w.de }); };
    },

    mc2(box, e) { // English shown → choose German
      const w = e.item, opts = optionsFor(w, 'de');
      box.innerHTML = `<p class="ex-kicker">Select the German for</p>
        <div class="prompt"><span class="prompt-en">“${esc(w.en)}”</span></div>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-n">${i + 1}</span>${esc(first(o.de))}</button>`).join('')}</div>`;
      footCheck(); let sel = null;
      $$('.opt', box).forEach(b => b.onclick = () => { if (L.answered) return; $$('.opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = opts[+b.dataset.i]; speak(sel.de); ready(); });
      L.check = () => { const ok = sel === w; markOpts(box, opts, w, sel); feedback(ok, { answer: first(w.de), say: w.de }); };
    },

    listen(box, e) { // hear German → choose what you heard
      const w = e.item, opts = optionsFor(w, 'de');
      box.innerHTML = `<p class="ex-kicker">🎧 What do you hear?</p>
        <div class="big-play"><button class="btn round" data-say="${esc(w.de)}">🔊</button><button class="btn round sm" data-say="${esc(w.de)}" data-slow="1">🐢</button></div>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-n">${i + 1}</span>${esc(first(o.de))}</button>`).join('')}</div>`;
      setTimeout(() => speak(w.de), 250);
      footCheck(); let sel = null;
      $$('.opt', box).forEach(b => b.onclick = () => { if (L.answered) return; $$('.opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = opts[+b.dataset.i]; ready(); });
      L.check = () => { const ok = sel === w; markOpts(box, opts, w, sel); feedback(ok, { answer: `${first(w.de)} = ${w.en}`, say: w.de }); };
    },

    type(box, e) { // English → type German
      const w = e.item;
      box.innerHTML = `<p class="ex-kicker">⌨️ Type this in German</p>
        <div class="prompt"><span class="prompt-en">“${esc(w.en)}”</span></div>
        <input class="answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in German…" lang="de">
        ${umlautBar()}<p class="muted sm">Tip: include the article (der/die/das) for nouns. ae/oe/ue/ss work too.</p>`;
      const inp = $('.answer', box); wireUmlauts(box, inp);
      footCheck({ skip: () => { inp.value = ''; L.check(); }, skipLabel: "I don't know" });
      inp.oninput = () => ready(inp.value.trim().length > 0);
      L.check = () => { inp.disabled = true; const r = checkTyped(inp.value, w.de); feedback(r.ok, { answer: first(w.de), note: r.note, say: w.de }); };
    },

    dictation(box, e) { // hear German sentence → type it
      const w = e.item;
      box.innerHTML = `<p class="ex-kicker">🎧 Type what you hear</p>
        <div class="big-play"><button class="btn round" data-say="${esc(w.de)}">🔊</button><button class="btn round sm" data-say="${esc(w.de)}" data-slow="1">🐢</button></div>
        <input class="answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in German…" lang="de">${umlautBar()}`;
      setTimeout(() => speak(w.de), 250);
      const inp = $('.answer', box); wireUmlauts(box, inp);
      footCheck({ skip: () => { inp.value = ''; L.check(); }, skipLabel: "Can't listen now" });
      inp.oninput = () => ready(inp.value.trim().length > 0);
      L.check = () => {
        inp.disabled = true;
        const sim = similarity(inp.value, w.de), ok = sim >= 0.9;
        feedback(ok, { answer: `${w.de}`, note: `${esc(w.en)}${!ok && inp.value ? `<br>${wordDiff(w.de, inp.value)}` : ''}`, say: w.de });
      };
    },

    build(box, e) { buildSentence(box, e.item, 'de'); },
    buildEn(box, e) { buildSentence(box, e.item, 'en'); },

    match(box, e) {
      const items = e.items;
      const left = shuffle(items), right = shuffle(items);
      box.innerHTML = `<p class="ex-kicker">🔗 Tap the matching pairs</p>
        <div class="match"><div class="col">${left.map(i => `<button class="opt tile-de" data-id="${esc(i.id)}">${esc(first(i.de))}</button>`).join('')}</div>
        <div class="col">${right.map(i => `<button class="opt tile-en" data-id="${esc(i.id)}">${esc(i.en)}</button>`).join('')}</div></div>`;
      let selL = null, selR = null, matched = 0, errs = 0;
      const f = $('#foot'); f.className = 'lesson-foot'; f.innerHTML = `<div class="foot-inner"><span class="muted">Match all ${items.length} pairs</span><span></span></div>`;
      const tryMatch = () => {
        if (!selL || !selR) return;
        if (selL.dataset.id === selR.dataset.id) {
          [selL, selR].forEach(b => { b.classList.remove('sel'); b.classList.add('matched'); b.disabled = true; });
          matched++;
          if (matched === items.length) setTimeout(() => feedback(true, { note: errs ? `${errs} mismatch${errs > 1 ? 'es' : ''}. Keep practicing!` : 'Perfect matching!' }), 300);
        } else {
          errs++; const a = selL, b = selR;
          [a, b].forEach(x => x.classList.add('wrong'));
          setTimeout(() => [a, b].forEach(x => x.classList.remove('wrong', 'sel')), 500);
        }
        selL = selR = null;
      };
      $$('.tile-de', box).forEach(b => b.onclick = () => { $$('.tile-de', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); selL = b; speak(ITEM[b.dataset.id].de); tryMatch(); });
      $$('.tile-en', box).forEach(b => b.onclick = () => { $$('.tile-en', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); selR = b; tryMatch(); });
    },

    speak(box, e) {
      const w = e.item;
      box.innerHTML = `<p class="ex-kicker">🗣️ Say this out loud</p>
        <div class="speak-card">
          <div class="intro-de">${esc(first(w.de))}</div>
          <div class="intro-play">${playBtns(w.de)}</div>
          <div class="intro-en">${esc(w.en)}</div>
        </div>
        <div class="mic-zone"></div><div class="rec-zone"></div>`;
      speak(w.de);
      let passed = false;
      micWidget($('.mic-zone', box), first(w.de), pass => { if (pass && !passed) { passed = true; setTimeout(() => feedback(true, { answer: first(w.de), requeue: false }), 700); } });
      recWidget($('.rec-zone', box));
      footCheck({ label: SR ? 'Continue' : 'I said it ✓', skip: () => { L.skipSpeak = true; L.correct++; nextEx(); }, skipLabel: "Can't speak now" });
      ready(!SR);
      if (SR) { // allow moving on after an attempt even if not perfect
        const btn = $('#checkBtn'); btn.textContent = 'Skip this one';
        btn.classList.remove('primary'); btn.classList.add('ghost'); btn.disabled = false;
        btn.onclick = () => { L.correct++; nextEx(); };
      } else L.check = () => feedback(true, { answer: first(w.de), requeue: false });
    }
  };

  function markOpts(box, opts, correct, sel) {
    $$('.opt', box).forEach((b, i) => { b.disabled = true; if (opts[i] === correct) b.classList.add('right'); else if (opts[i] === sel) b.classList.add('wrong'); });
  }

  function buildSentence(box, item, target) {
    // target = language to build. 'de': English prompt → build German. 'en': German prompt → build English.
    const answer = target === 'de' ? item.de : item.en;
    const prompt = target === 'de' ? item.en : item.de;
    const ans = tokens(answer);
    const src = x => target === 'de' ? first(x.de) : x.en;
    const ansNorm = new Set(ans.map(norm));
    const fresh = list => [...new Set(list.flatMap(tokens))].filter(t => !ansNorm.has(norm(t)));
    const near = fresh(ALL_S.filter(x => x.unit === item.unit && x !== item).map(src));
    const far = fresh((target === 'de' ? [...ALL_S, ...ALL_V] : ALL_S).map(src));
    const nD = Math.min(4, Math.max(2, Math.round(ans.length / 2)));
    const distract = pick(near, nD); if (distract.length < nD) distract.push(...pick(far.filter(t => !distract.includes(t)), nD - distract.length));
    const bank = shuffle([...ans, ...distract]).map((t, i) => ({ t, i }));
    box.innerHTML = `<p class="ex-kicker">🧩 ${target === 'de' ? 'Build this sentence in German' : 'Translate into English'}</p>
      <div class="prompt">${target === 'en' ? `<span class="prompt-de">${esc(prompt)}</span> ${playBtns(item.de)}` : `<span class="prompt-en">“${esc(prompt)}”</span>`}</div>
      <div class="build-line" aria-label="Your answer"></div>
      <div class="bank">${bank.map(b => `<button class="tile" data-i="${b.i}">${esc(b.t)}</button>`).join('')}</div>`;
    if (target === 'en') speak(item.de);
    const line = $('.build-line', box), chosen = [];
    const redraw = () => {
      line.innerHTML = chosen.map(i => `<button class="tile in" data-i="${i}">${esc(bank[i].t)}</button>`).join('');
      $$('.bank .tile', box).forEach(b => b.classList.toggle('used', chosen.includes(+b.dataset.i)));
      ready(chosen.length > 0);
    };
    box.onclick = ev => {
      if (L.answered) return;
      const t = ev.target.closest('.tile'); if (!t) return;
      const i = +t.dataset.i;
      if (t.classList.contains('in')) chosen.splice(chosen.indexOf(i), 1);
      else if (!chosen.includes(i)) { chosen.push(i); if (target === 'de') speak(bank[i].t); }
      redraw();
    };
    footCheck();
    L.check = () => {
      const built = chosen.map(i => bank[i].t).join(' ');
      const ok = norm(built) === norm(ans.join(' '));
      feedback(ok, { answer: target === 'de' ? item.de : `${item.en}`, note: target === 'de' ? esc(item.en) : null, say: item.de });
    };
  }

  function finishLesson() {
    const { lesson, unit, mistakes, total } = L;
    const acc = Math.max(0, Math.round(100 * (total - mistakes) / total));
    const xp = 10 + (mistakes === 0 ? 5 : 0) + (lesson.review ? 5 : 0);
    const prev = S.done[lesson.id];
    S.done[lesson.id] = { acc: Math.max(acc, prev ? prev.acc : 0), at: Date.now() };
    [...lesson.vocab, ...lesson.sentences].forEach(i => srsAdd(i.id));
    addXP(xp, 'lessons');
    const nl = nextLesson();
    $('#foot').className = 'lesson-foot'; $('#foot').innerHTML = '';
    $('#lp').style.width = '100%';
    $('#ex').className = 'ex';
    $('#ex').innerHTML = `<div class="finish">
      <div class="finish-buddy">${wurstl('happy', 'big')}<div class="bubble-say">${mistakes === 0 ? 'Perfekt! Not a single mistake. Wuff!' : 'Lektion geschafft! I’m proud of you!'}</div></div>
      <h1>${mistakes === 0 ? 'Perfekt!' : 'Lektion geschafft!'}</h1>
      <p class="muted">${esc(unit.title)} · ${esc(lesson.title)}</p>
      <div class="grid3">
        <div class="stat card"><span class="stat-ico">⭐</span><b>+${xp}</b><span>XP</span></div>
        <div class="stat card"><span class="stat-ico">🎯</span><b>${acc}%</b><span>accuracy</span></div>
        <div class="stat card"><span class="stat-ico">🔥</span><b>${currentStreak()}</b><span>day streak</span></div>
      </div>
      <p>${lesson.vocab.length + lesson.sentences.length} items were added to your flashcards for spaced review.</p>
      <div class="row center">
        <a class="btn primary big" href="#/lesson/${nl.id}">Next: ${esc(unitById(nl.unit).title)} · ${esc(nl.title)}</a>
        <a class="btn ghost" href="#/home">Home</a>
      </div></div>`;
    L = null;
  }

  /* =========================================================
     VIEW: Flashcards (spaced repetition)
     ========================================================= */
  function viewCards(app, deck) {
    const due = dueIds();
    const total = Object.keys(S.srs).length;
    const mature = Object.values(S.srs).filter(c => c.i >= 21).length;
    if (!deck) {
      app.innerHTML = `<h1 class="page-title">Flashcards</h1>
        <p class="muted">Spaced repetition: cards you know come back less often, and tricky ones come back sooner. Words are added automatically when you finish lessons.</p>
        <section class="grid3">
          <div class="stat card"><span class="stat-ico">📬</span><b>${due.length}</b><span>due now</span></div>
          <div class="stat card"><span class="stat-ico">🗂️</span><b>${total}</b><span>cards in rotation</span></div>
          <div class="stat card"><span class="stat-ico">💎</span><b>${mature}</b><span>mastered (21+ days)</span></div>
        </section>
        <section class="card">
          <div class="row between"><h2>Daily review</h2>
          <div class="seg" id="dirSeg"><button data-d="de" class="on">DE → EN</button><button data-d="en">EN → DE</button><button data-d="mix">Mixed</button></div></div>
          ${due.length ? `<a class="btn primary big" id="startDue" href="#/cards/due">Review ${due.length} due card${due.length > 1 ? 's' : ''}</a>` : `<p>${total ? '✅ All caught up! Come back tomorrow, or practice a unit below.' : 'Finish your first lesson to start building your deck, or practice any unit below.'}</p>`}
        </section>
        <section class="card"><h2>Practice by unit</h2><p class="muted sm">Cards practiced here get added to your spaced-repetition deck.</p>
          <div class="deck-grid"><a class="deck card" href="#/cards/fun"><span class="unit-ico sm">🌭</span><div><b>Sayings & slang</b><br><span class="muted sm">${FUN.length} cards · idioms like “Das ist mir Wurst”</span></div></a>${UNITS.map(u => `<a class="deck card" href="#/cards/${u.id}"><span class="unit-ico sm">${u.icon}</span><div><b>${esc(u.title)}</b><br><span class="muted sm">${u.vocab.length + u.sentences.length} cards · ${esc(u.en)}</span></div></a>`).join('')}</div>
        </section>`;
      const cur = localStorage.getItem('dd-dir') || 'de';
      $$('#dirSeg button').forEach(b => { b.classList.toggle('on', b.dataset.d === cur); b.onclick = () => { localStorage.setItem('dd-dir', b.dataset.d); $$('#dirSeg button').forEach(x => x.classList.toggle('on', x === b)); }; });
      return;
    }
    let queue;
    if (deck === 'due') queue = shuffle(due);
    else if (deck === 'fun') queue = shuffle(FUN.map(i => i.id));
    else { const u = unitById(deck); if (!u) return go('#/cards'); queue = [...u.vocab, ...u.sentences].map(i => i.id); prefetchHuman(u.vocab); }
    if (!queue.length) return go('#/cards');
    const dirPref = localStorage.getItem('dd-dir') || 'de';
    const totalN = queue.length; let n = 0, flipped = false, id, dir;
    app.innerHTML = `<div class="row between"><a href="#/cards" class="btn ghost sm">← Decks</a><span class="muted" id="fcCount"></span></div>
      <div class="progress"><div id="fcProg"></div></div>
      <div class="flash-wrap"><div class="flash" id="flash" tabindex="0"></div></div>
      <div class="fc-mic"></div>
      <div class="grade" id="grade"></div>`;
    const show = () => {
      if (!queue.length) {
        $('.flash-wrap').innerHTML = `<div class="finish"><div class="finish-ico">✅</div><h2>Session complete!</h2><p>${n} cards reviewed.</p><a class="btn primary" href="#/home">Home</a> <a class="btn ghost" href="#/cards">More decks</a></div>`;
        $('#grade').innerHTML = ''; $('.fc-mic').innerHTML = ''; $('#fcProg').style.width = '100%';
        if (n) addXP(Math.min(15, Math.ceil(n / 2)), null);
        return;
      }
      id = queue[0]; const it = ITEM[id]; flipped = false;
      dir = dirPref === 'mix' ? rand(['de', 'en']) : dirPref;
      $('#fcCount').textContent = `${n} done · ${queue.length} left`;
      $('#fcProg').style.width = `${Math.min(100, n / totalN * 100)}%`;
      const front = dir === 'de'
        ? `<div class="fc-main">${esc(first(it.de))}</div><div class="fc-play">${playBtns(it.de)}</div>`
        : `<div class="fc-main en">${esc(it.en)}</div><div class="muted">Say it in German, then flip</div>`;
      const back = `<div class="fc-main">${esc(first(it.de))}</div><div class="fc-play">${playBtns(it.de)}</div><div class="fc-sub">${esc(it.en)}</div>${it.note ? `<div class="muted">${esc(it.note)}</div>` : ''}<div class="muted xs">${esc(unitTitle(it.unit))}</div>`;
      $('#flash').innerHTML = `<div class="face front">${front}<div class="hint">Tap or press Space to flip</div></div><div class="face back">${back}</div>`;
      $('#flash').classList.remove('flipped');
      $('#grade').innerHTML = `<button class="btn primary big" id="flipBtn">Show answer</button>`;
      $('#flipBtn').onclick = flip;
      $('.fc-mic').innerHTML = '';
      if (dir === 'de' && S.settings.autoplay) speak(it.de);
    };
    const flip = () => {
      if (flipped || !queue.length) return; flipped = true;
      const it = ITEM[id];
      $('#flash').classList.add('flipped');
      speak(it.de);
      $('#grade').innerHTML = [['Again', 0, 'again'], ['Hard', 1, 'hard'], ['Good', 2, 'good'], ['Easy', 3, 'easy']].map(([l, g, c]) => `<button class="btn grade-btn ${c}" data-g="${g}"><b>${l}</b><span>${nextIntervalLabel(id, g)}</span></button>`).join('');
      $$('#grade [data-g]').forEach(b => b.onclick = () => grade(+b.dataset.g));
      const mz = $('.fc-mic'); mz.innerHTML = `<details><summary>🎙️ Check my pronunciation</summary><div class="mz"></div></details>`;
      micWidget($('.mz', mz), first(it.de));
    };
    const grade = g => {
      srsGrade(id, g); queue.shift(); n++;
      if (g === 0) queue.splice(Math.min(queue.length, 3), 0, id);
      today().reviews++; save(); updateTopbar(); show();
    };
    $('#flash').onclick = flip;
    const onKey = e => {
      if (e.target.matches('input,textarea')) return;
      if (e.key === ' ') { e.preventDefault(); flip(); }
      else if (flipped && /^[1-4]$/.test(e.key)) grade(+e.key - 1);
    };
    document.addEventListener('keydown', onKey); cleanup = () => document.removeEventListener('keydown', onKey);
    show();
  }

  /* =========================================================
     VIEW: Speaking lab
     ========================================================= */
  function viewSpeak(app, drillId) {
    if (!drillId) {
      app.innerHTML = `<h1 class="page-title">Speaking lab</h1>
        <p class="muted">Listen → repeat → check. Use 🎙️ to get a pronunciation score and ⏺ to record yourself and compare with the native audio (this is called "shadowing").</p>
        ${!SR ? `<div class="note warn">Automatic speech checking works in <b>Chrome, Edge and Safari</b>. You can still listen and record yourself in this browser.</div>` : ''}
        <h2>Sounds & drills</h2>
        <div class="deck-grid">${DATA.drills.map(d => `<a class="deck card" href="#/speak/${d.id}"><span class="unit-ico sm">${esc(d.icon)}</span><div><b>${esc(d.title)}</b><br><span class="muted sm">${d.items.length} phrases</span></div></a>`).join('')}</div>
        <h2>Shadow a unit's sentences</h2>
        <div class="deck-grid">${UNITS.map(u => `<a class="deck card" href="#/speak/${u.id}"><span class="unit-ico sm">${u.icon}</span><div><b>${esc(u.title)}</b><br><span class="muted sm">${u.sentences.length} sentences</span></div></a>`).join('')}</div>`;
      return;
    }
    const d = DATA.drills.find(x => x.id === drillId);
    const u = unitById(drillId);
    if (!d && !u) return go('#/speak');
    const items = d ? d.items.map(([de, en]) => ({ de: personal(de), en })) : u.sentences;
    const title = d ? d.title : `${u.icon} ${u.title}`;
    let i = 0, credited = false;
    app.innerHTML = `<div class="row between"><a href="#/speak" class="btn ghost sm">← Speaking lab</a><span class="muted" id="spCount"></span></div>
      <h1 class="page-title">${esc(title)}</h1>
      ${d ? `<div class="note">💡 ${esc(d.tip)}</div>` : ''}
      <div class="card speak-card big" id="spCard"></div>
      <div class="row center"><button class="btn ghost" id="prevBtn">← Prev</button><button class="btn primary" id="nextBtn">Next →</button></div>`;
    const show = () => {
      const it = items[i];
      $('#spCount').textContent = `${i + 1} / ${items.length}`;
      $('#spCard').innerHTML = `<div class="intro-de">${esc(first(it.de))}</div><div class="intro-play">${playBtns(it.de)}</div><div class="intro-en">${esc(it.en)}</div>
        <div class="mic-zone"></div><div class="rec-zone"></div>`;
      micWidget($('.mic-zone', app), first(it.de), pass => { if (pass && !credited) { credited = true; addXP(2, 'speak'); } });
      recWidget($('.rec-zone', app));
      speak(it.de);
      $('#prevBtn').disabled = i === 0;
      $('#nextBtn').textContent = i === items.length - 1 ? 'Finish ✓' : 'Next →';
    };
    $('#prevBtn').onclick = () => { if (i > 0) { i--; show(); } };
    $('#nextBtn').onclick = () => {
      if (i < items.length - 1) { i++; show(); }
      else { addXP(5, 'speak'); modal(`<div class="finish"><div class="finish-ico">🗣️</div><h2>Drill complete!</h2><p>+5 XP. Repeat a drill a few days in a row for the best results.</p><a class="btn primary" href="#/speak">More drills</a></div>`); }
    };
    show();
  }

  /* =========================================================
     VIEW: Conversations (listen + role-play)
     ========================================================= */
  function viewTalk(app, id) {
    if (!id) {
      app.innerHTML = `<h1 class="page-title">Conversations</h1>
        <p class="muted">Real situations from your future workday. <b>Listen</b> first, then <b>role-play</b>: the app plays your colleague and you speak your lines out loud.</p>
        <div class="talk-grid">${TALKS.map(c => { const u = unitById(c.unit); return `<a class="talk card ${S.talks[c.id] ? 'done' : ''}" href="#/talk/${c.id}">
          <span class="talk-ico">${c.icon}</span><div><b>${esc(c.title)}</b> ${S.talks[c.id] ? '<span class="pill">✓ done</span>' : ''}<br><span class="muted">${esc(c.en)}</span><br><span class="muted xs">Best after Unit ${u.index + 1}: ${esc(u.title)}</span></div></a>`; }).join('')}</div>`;
      return;
    }
    const c = TALKS.find(x => x.id === id); if (!c) return go('#/talk');
    let showEn = true, run = 0;
    app.innerHTML = `<div class="row between"><a href="#/talk" class="btn ghost sm">← Conversations</a></div>
      <h1 class="page-title">${c.icon} ${esc(c.title)}</h1>
      <p class="muted">${esc(c.setting)}</p>
      <div class="row wrap">
        <button class="btn primary" id="listenBtn">▶ Listen to the whole dialogue</button>
        <button class="btn accent" id="roleBtn">🎭 Role-play (you speak)</button>
        <label class="toggle"><input type="checkbox" id="enTog" checked> Show English</label>
      </div>
      <div class="chat" id="chat"></div>
      <div id="talkFoot"></div>`;
    const chat = $('#chat');
    const bubble = (ln, i, hidden) => `<div class="bubble ${ln.sp === 'you' ? 'me' : 'them'} ${hidden ? 'hidden-de' : ''}" data-i="${i}">
        <div class="who">${ln.sp === 'you' ? esc(NAME) + ' (you)' : esc(ln.sp)}</div>
        <div class="b-de">${esc(ln.de)}</div><div class="b-en">${esc(ln.en)}</div>
        <div class="b-tools">${playBtns(ln.de, ln.sp !== 'you')}</div></div>`;
    const renderAll = () => { chat.innerHTML = c.lines.map((ln, i) => bubble(ln, i)).join(''); };
    const applyEn = () => chat.classList.toggle('no-en', !showEn);
    $('#enTog').onchange = e => { showEn = e.target.checked; applyEn(); };
    renderAll(); applyEn();
    cleanup = () => { run++; stopSpeaking(); };

    $('#listenBtn').onclick = async () => {
      const my = ++run; stopSpeaking();
      renderAll(); applyEn(); $('#talkFoot').innerHTML = '';
      for (let i = 0; i < c.lines.length && my === run; i++) {
        $$('.bubble', chat).forEach(b => b.classList.toggle('active', +b.dataset.i === i));
        $(`.bubble[data-i="${i}"]`, chat).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await speak(c.lines[i].de, { alt: c.lines[i].sp !== 'you' });
        await new Promise(r => setTimeout(r, 400));
      }
      if (my === run) $$('.bubble', chat).forEach(b => b.classList.remove('active'));
    };

    $('#roleBtn').onclick = async () => {
      const my = ++run; stopSpeaking();
      chat.innerHTML = ''; let scores = [];
      for (let i = 0; i < c.lines.length && my === run; i++) {
        const ln = c.lines[i];
        if (ln.sp !== 'you') {
          chat.insertAdjacentHTML('beforeend', bubble(ln, i)); applyEn();
          chat.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          $('#talkFoot').innerHTML = `<div class="note">🔊 ${esc(ln.sp)} is speaking…</div>`;
          await speak(ln.de, { alt: true });
          await new Promise(r => setTimeout(r, 300));
        } else {
          chat.insertAdjacentHTML('beforeend', bubble(ln, i, true)); applyEn();
          const b = chat.lastElementChild; b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          const res = await new Promise(resolve => {
            const tf = $('#talkFoot');
            tf.innerHTML = `<div class="card turn"><div class="muted sm">Your turn: say this in German</div><div class="turn-en">“${esc(ln.en)}”</div>
              <div class="mic-zone"></div>
              <div class="row wrap"><button class="btn ghost sm" id="hintBtn">💡 Show German</button><button class="btn ghost sm" data-say="${esc(ln.de)}">🔊 Hear it</button><button class="btn primary sm" id="doneBtn">${SR ? 'Skip / next →' : 'I said it →'}</button></div></div>`;
            $('#hintBtn').onclick = () => b.classList.remove('hidden-de');
            micWidget($('.mic-zone', tf), ln.de, (pass, s) => { if (pass) { b.classList.remove('hidden-de'); setTimeout(() => resolve(s), 900); } else scores.push(s); });
            $('#doneBtn').onclick = () => { b.classList.remove('hidden-de'); resolve(null); };
            const chk = setInterval(() => { if (my !== run) { clearInterval(chk); resolve(null); } }, 300);
          });
          if (res !== null) scores.push(res);
        }
      }
      if (my !== run) return;
      const best = scores.filter(x => x >= 0.75).length, yourLines = c.lines.filter(l => l.sp === 'you').length;
      S.talks[c.id] = { at: Date.now() }; addXP(10, 'talks');
      $('#talkFoot').innerHTML = `<div class="card finish"><div class="finish-ico">🎭</div><h2>Gespräch beendet!</h2>
        <p>${SR ? `You nailed <b>${best}</b> of ${yourLines} lines on the first try or after retries.` : 'Great practice!'} +10 XP</p>
        <p class="muted">Do it again tomorrow with "Show English" off, then try it without hints.</p>
        <div class="row center"><button class="btn primary" id="againBtn">Again</button><a class="btn ghost" href="#/talk">All conversations</a></div></div>`;
      $('#againBtn').onclick = () => $('#roleBtn').click();
    };
  }

  /* =========================================================
     VIEW: Guide (grammar + dictionary)
     ========================================================= */
  function viewGuide(app) {
    app.innerHTML = `<h1 class="page-title">Guide</h1>
      <div class="acc">${DATA.guide.map((g, i) => `<details ${i === 0 ? 'open' : ''} class="card"><summary><h3>${esc(g.title)}</h3></summary><div class="prose">${g.html}</div></details>`).join('')}
      ${UNITS.map(u => `<details class="card"><summary><h3>${u.icon} Unit ${u.index + 1} tip: ${esc(u.title)}</h3></summary><div class="prose">${u.tip}</div></details>`).join('')}</div>
      <h2>Dictionary</h2>
      <input class="answer search" id="dictQ" type="search" placeholder="Search German or English… (e.g. Lieferant, price)">
      <div class="wordlist" id="dict"></div>`;
    const all = [...ALL_V, ...ALL_S, ...FUN];
    const render = q => {
      const nq = norm(q);
      const res = (nq ? all.filter(i => norm(i.de).includes(nq) || norm(i.en).includes(nq)) : ALL_V).slice(0, 120);
      $('#dict').innerHTML = res.map(i => `<div class="wl-row"><span class="play-inline">${playBtns(i.de)}</span><div><b>${esc(first(i.de))}</b><br><span class="muted">${esc(i.en)}</span></div><span class="muted xs">${esc(unitTitle(i.unit))}</span></div>`).join('') || '<p class="muted">No matches.</p>';
    };
    $('#dictQ').oninput = e => render(e.target.value); render('');
  }

  /* =========================================================
     VIEW: Fun (sayings, slang, culture)
     ========================================================= */
  function viewFun(app) {
    const sayings = FUN.filter(i => i.id.startsWith('i:')), expr = FUN.filter(i => i.id.startsWith('x:'));
    const inDeck = FUN.filter(i => S.srs[i.id]).length;
    app.innerHTML = `<h1 class="page-title">🌭 Fun German</h1>
      <section class="card buddy-card">${wurstl('happy', 'buddy-home')}<div class="buddy-talk"><div class="bubble-say">Germans love food idioms, especially about <b>Wurst</b>. Drop one of these into a conversation and your colleagues will love it!</div>
        <div class="row wrap"><button class="btn primary sm" id="addFun">${inDeck === FUN.length ? '✓ All in your flashcards' : '➕ Add all to my flashcards'}</button><a class="btn ghost sm" href="#/cards/fun">Practice as flashcards</a></div></div></section>
      <h2>Redewendungen · sayings & idioms</h2>
      <div class="say-grid">${sayings.map(i => `<div class="card say">
        <div class="say-de"><b>${esc(i.de)}</b></div><div class="play-inline">${playBtns(i.de)}</div>
        <div class="muted sm">🔤 literally: “${esc(i.lit)}”</div><div>💡 <b>${esc(i.en)}</b></div></div>`).join('')}</div>
      <h2>Everyday expressions you'll hear constantly</h2>
      <div class="card wordlist">${expr.map(i => `<div class="wl-row"><span class="play-inline">${playBtns(i.de)}</span><div><b>${esc(i.de)}</b><br><span class="muted">${esc(i.en)}</span></div></div>`).join('')}</div>
      <h2>Did you know?</h2>
      <div class="card"><ul class="facts">${DATA.fun.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>`;
    $('#addFun').onclick = e => { FUN.forEach(i => srsAdd(i.id)); save(); e.target.textContent = '✓ Added. They’ll show up in your reviews'; updateTopbar(); };
  }

  /* =========================================================
     VIEW: Settings
     ========================================================= */
  function renderVoiceOptions() {
    const opts = deVoices.length ? deVoices.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('') : '<option value="">No German voice found</option>';
    $('#voiceSel').innerHTML = `<option value="">Automatic (best available)</option>` + opts; $('#voiceSel').value = S.settings.voice;
    $('#voice2Sel').innerHTML = `<option value="">Automatic (a different voice)</option>` + opts; $('#voice2Sel').value = S.settings.voice2;
    $('#voiceWarn').hidden = deVoices.length > 0;
  }
  function viewSettings(app) {
    const st = S.settings;
    app.innerHTML = `<h1 class="page-title">Settings</h1>
      <section class="card form">
        <h2>You</h2>
        <label>Your first name <span class="muted sm">(used in the dialogues and sentences)</span><input id="sName" value="${esc(st.name)}"></label>
        <label>Plan start date<input id="sStart" type="date" value="${esc(st.startDate)}"></label>
        <label>Team start date / trip to Germany <span class="muted sm">(for the countdown)</span><input id="sTarget" type="date" value="${esc(st.targetDate)}"></label>
        <label>Daily goal
          <select id="sGoal">${[[10, 'Casual · 10 XP'], [20, 'Regular · 20 XP'], [30, 'Serious · 30 XP'], [50, 'Intense · 50 XP']].map(([v, l]) => `<option value="${v}" ${st.goal == v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      </section>
      <section class="card form">
        <h2>Audio</h2>
        <div class="note warn" id="voiceWarn" hidden>No German voice found on this device. <b>Windows:</b> Settings → Time & Language → Speech → Add voices → Deutsch. <b>Mac/iPhone:</b> Settings → Accessibility → Spoken Content → Voices → German. <b>Android:</b> Settings → Text-to-speech → install German. Chrome and Edge include good German voices by default.</div>
        <label>Main voice<select id="voiceSel"></select></label>
        <label>Conversation partner voice<select id="voice2Sel"></select></label>
        <label>Speaking speed: <b id="rateLbl">${st.rate}×</b><input id="sRate" type="range" min="0.5" max="1.2" step="0.05" value="${st.rate}"></label>
        <label class="toggle"><input type="checkbox" id="sHuman" ${st.human ? 'checked' : ''}> 🎤 Use real native-speaker recordings for single words when available (free, from Wikimedia Commons volunteers)</label>
        <label class="toggle"><input type="checkbox" id="sAuto" ${st.autoplay ? 'checked' : ''}> Auto-play audio</label>
        <div class="row"><button class="btn ghost" data-say="Guten Tag! Ich heiße Anna. Willkommen bei Mercedes-Benz.">🔊 Test main voice</button><button class="btn ghost" data-say="Hallo! Ich bin Jonas, Ihr Kollege." data-alt="1">🔊 Test partner voice</button></div>
        <p class="muted sm">Speech recognition: ${SR ? '✅ supported in this browser' : '❌ not supported. Use Chrome, Edge or Safari for speaking checks.'}</p>
      </section>
      <section class="card form">
        <h2>Audio credits</h2>
        <p class="muted sm">Word recordings are made by volunteer native speakers through <a href="https://lingualibre.org" target="_blank" rel="noopener">Lingua Libre</a> and <a href="https://www.wiktionary.org" target="_blank" rel="noopener">Wiktionary</a>, hosted on Wikimedia Commons under free licenses (mostly CC BY-SA). Click a file for its speaker and license. Sentences and dialogues use your device's German voice.</p>
        <details><summary>Recordings used on this device</summary><ul id="credits" class="sm"></ul></details>
      </section>
      <section class="card form">
        <h2>Your data</h2>
        <p class="muted sm">Progress is saved in this browser only. Export it to move to another device (e.g. from your laptop to your phone).</p>
        <div class="row wrap"><button class="btn ghost" id="expBtn">⬇ Export progress</button><label class="btn ghost">⬆ Import progress<input type="file" id="impFile" accept="application/json" hidden></label><button class="btn danger" id="resetBtn">Reset everything</button></div>
      </section>`;
    renderVoiceOptions();
    const set = (k, v) => { S.settings[k] = v; save(); };
    $('#sName').onchange = e => { set('name', e.target.value.trim() || 'Alex'); location.reload(); };
    $('#sStart').onchange = e => set('startDate', e.target.value || dayKey());
    $('#sTarget').onchange = e => set('targetDate', e.target.value);
    $('#sGoal').onchange = e => set('goal', +e.target.value);
    $('#voiceSel').onchange = e => set('voice', e.target.value);
    $('#voice2Sel').onchange = e => set('voice2', e.target.value);
    $('#sRate').oninput = e => { set('rate', +e.target.value); $('#rateLbl').textContent = e.target.value + '×'; };
    $('#sAuto').onchange = e => set('autoplay', e.target.checked);
    $('#sHuman').onchange = e => set('human', e.target.checked);
    const credits = Object.values(acache).filter(c => c.u && c.t);
    $('#credits').innerHTML = credits.length ? credits.map(c => `<li><a href="https://commons.wikimedia.org/wiki/${encodeURIComponent(c.t.replace(/ /g, '_'))}" target="_blank" rel="noopener">${esc(c.t.replace(/^File:/, ''))}</a></li>`).join('') : '<li class="muted">Recordings you play will be listed here.</li>';
    $('#expBtn').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
      a.download = `deutsch-drive-progress-${dayKey()}.json`; a.click();
    };
    $('#impFile').onchange = async e => {
      try { const d = JSON.parse(await e.target.files[0].text()); if (!d.srs || !d.settings) throw 0; localStorage.setItem(KEY, JSON.stringify(d)); location.reload(); }
      catch { alert('That file is not a valid progress export.'); }
    };
    $('#resetBtn').onclick = () => { if (confirm('Delete all progress, XP and flashcard history? This cannot be undone.')) { localStorage.removeItem(KEY); location.hash = '#/home'; location.reload(); } };
  }

  /* ---------------- boot ---------------- */
  window.__dd = { get session() { return L; }, tokens, wurstl, humanKey }; // used by automated tests
  route();
})();
