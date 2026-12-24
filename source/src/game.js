/* Mari's World: game logic. */
(function () {
  'use strict';
  const D = window.MW_DATA, A = window.MW_ART;
  const { COLORS, GUIDES, GENERIC, SHARED, LOCATIONS } = D;
  const stage = document.getElementById('stage');
  const overlay = document.getElementById('overlay');
  const INK = '#2d2a32';

  /* ---------- helpers ---------- */
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const rnd = n => Math.floor(Math.random() * n);
  const pick = arr => arr[rnd(arr.length)];
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickN = (arr, n, exclude = []) => shuffle(arr.filter(x => !exclude.includes(x))).slice(0, n);

  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('mw_' + k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('mw_' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const settings = Object.assign({ lang: 'both', limit: 0, rate: 0.9 }, store.get('settings', {}));
  const progress = Object.assign({ stickers: {}, level: {}, visits: {} }, store.get('progress', {}));
  const saveSettings = () => store.set('settings', settings);
  const saveProgress = () => store.set('progress', progress);

  /* ---------- sound effects (synthesised, no files) ---------- */
  let actx = null;
  function audioInit() {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
    } catch (e) { actx = null; }
  }
  function tone(f1, f2, dur, type = 'sine', vol = 0.2, delay = 0) {
    if (!actx) return;
    const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  const SFX = {
    pop() { tone(380, 900, 0.12, 'sine', 0.28); },
    boing() { tone(180, 520, 0.22, 'triangle', 0.22); tone(520, 260, 0.2, 'triangle', 0.14, 0.2); },
    sparkle() { [1200, 1500, 1800, 2300].forEach((f, i) => tone(f, f * 1.05, 0.14, 'sine', 0.08, i * 0.06)); },
    yay() { [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.22, 'triangle', 0.2, i * 0.09)); },
    soft() { tone(330, 290, 0.25, 'sine', 0.14); },
    tick(n) { tone(440 + n * 90, 460 + n * 90, 0.14, 'triangle', 0.24); },
    whoosh() { tone(200, 1200, 0.35, 'sawtooth', 0.04); },
    meow() { tone(520, 820, 0.18, 'triangle', 0.16); tone(820, 460, 0.32, 'triangle', 0.14, 0.17); },
    ribbit() { tone(180, 120, 0.12, 'square', 0.06); tone(200, 130, 0.12, 'square', 0.06, 0.18); },
    quack() { tone(330, 250, 0.11, 'square', 0.07); tone(320, 240, 0.13, 'square', 0.07, 0.16); },
    tweet() { [0, 0.12, 0.24].forEach(d => tone(2200, 3200, 0.08, 'sine', 0.1, d)); },
    ding() { tone(1320, 1320, 0.7, 'sine', 0.18); tone(1980, 1980, 0.5, 'sine', 0.06); },
    dingdong() { tone(988, 988, 0.5, 'sine', 0.18); tone(784, 784, 0.7, 'sine', 0.18, 0.4); },
    hoot() { tone(420, 380, 0.25, 'sine', 0.2); tone(400, 350, 0.35, 'sine', 0.2, 0.32); },
    toot() { tone(260, 260, 0.35, 'square', 0.06); tone(260, 260, 0.35, 'square', 0.06, 0.45); },
    splash() { tone(900, 200, 0.3, 'triangle', 0.12); tone(1400, 400, 0.2, 'sine', 0.06, 0.05); },
    giggle() { [0, 0.1, 0.2, 0.3].forEach((d, i) => tone(700 + i * 60, 900 + i * 60, 0.08, 'sine', 0.12, d)); },
    step(i) { tone(i % 2 ? 260 : 300, 200, 0.06, 'triangle', 0.08); },
    whirr() { tone(300, 900, 0.9, 'sawtooth', 0.025); },
    swoosh() { tone(600, 2400, 0.5, 'sine', 0.06); },
  };
  const funSfx = () => pick([SFX.boing, SFX.sparkle, SFX.pop])();

  /* ---------- speech (English, Portuguese or both) ---------- */
  const Speech = (() => {
    const syn = window.speechSynthesis;
    let voices = [], token = 0;
    const load = () => { if (syn) voices = syn.getVoices() || []; };
    if (syn) { load(); if (syn.addEventListener) syn.addEventListener('voiceschanged', load); else syn.onvoiceschanged = load; }
    const norm = l => (l || '').replace('_', '-').toLowerCase();
    function voiceFor(lang) {
      if (!voices.length) load();
      const want = lang === 'en' ? 'en-us' : 'pt-br';
      const all = voices.filter(v => norm(v.lang).startsWith(lang));
      const exact = all.filter(v => norm(v.lang) === want);
      const pool = exact.length ? exact : all;
      return pool.find(v => /enhanced|premium|natural|samantha|luciana|felipe|google/i.test(v.name)) || pool.find(v => v.localService) || pool[0] || null;
    }
    const langs = () => (settings.lang === 'both' ? ['en', 'pt'] : [settings.lang]);
    /* recorded voices (Kokoro: Bella in English, Dora in Portuguese) live in audio/<lang>-<hash>.mp3;
       build.js lists the clips that exist. Lines without a clip use the device voice. */
    const CLIPS = new Set(window.MW_CLIPS || []);
    const aud = typeof Audio !== 'undefined' ? new Audio() : null;
    if (aud) aud.preload = 'auto';
    function clipName(lang, text) {
      let h = 0x811c9dc5; const s = lang + '|' + text;
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
      return lang + '-' + h.toString(16).padStart(8, '0') + '.mp3';
    }
    function playClip(file, tok) {
      return new Promise(res => {
        let done = false;
        const fin = ok => { if (done) return; done = true; clearTimeout(to); aud.onended = aud.onerror = null; res(ok); };
        const to = setTimeout(() => fin(true), 15000);
        aud.onended = () => fin(true); aud.onerror = () => fin(false);
        aud.src = 'audio/' + file;
        aud.playbackRate = settings.rate / 0.9;
        const p = aud.play(); if (p && p.catch) p.catch(() => fin(false));
        const chk = setInterval(() => { if (tok !== token) { clearInterval(chk); aud.pause(); fin(true); } else if (done) clearInterval(chk); }, 100);
      });
    }
    /* grown-up men (Daddy, Papa, Grandpa, Uncle Paulo) have their own clips: Michael and Alex */
    const isMan = who => !!(who && GUIDES[who] && GUIDES[who].g === 'm' && !GUIDES[who].look.kid);
    async function speakOne(text, lang, tok, who) {
      const files = isMan(who) ? [clipName(lang + 'm', text), clipName(lang, text)] : [clipName(lang, text)];
      const file = files.find(f => CLIPS.has(f));
      if (aud && file && tok === token) { if (await playClip(file, tok)) return; }
      return speakTTS(text, lang, tok);
    }
    function speakTTS(text, lang, tok) {
      return new Promise(res => {
        if (!syn || tok !== token) return res();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang === 'en' ? 'en-US' : 'pt-BR';
        const v = voiceFor(lang); if (v) u.voice = v;
        u.rate = settings.rate; u.pitch = 1.1;
        let done = false;
        const fin = () => { if (done) return; done = true; clearTimeout(to); res(); };
        const to = setTimeout(fin, 1800 + (text.length * 95) / settings.rate);
        u.onend = fin; u.onerror = fin;
        syn.speak(u);
      });
    }
    function setTalking(who) {
      stage.querySelectorAll('.talking').forEach(el => el.classList.remove('talking'));
      if (who) { const g = stage.querySelector(`[data-guide="${who}"]`); if (g) g.classList.add('talking'); }
    }
    /* lines: one line or an array of {en, pt, who}. Resolves true when finished, false when interrupted. */
    async function say(lines, defaultWho) {
      if (!Array.isArray(lines)) lines = [lines];
      const tok = ++token;
      if (syn) syn.cancel();
      await wait(70);
      for (const L of lines) {
        if (tok !== token) return false;
        const who = L.who || defaultWho;
        setTalking(who);
        for (const lg of langs()) {
          if (tok !== token) return false;
          if (L[lg]) await speakOne(L[lg], lg, tok, who);
        }
      }
      if (tok !== token) return false;
      setTalking(null);
      return true;
    }
    function stop() { token++; if (syn) syn.cancel(); if (aud) aud.pause(); setTalking(null); }
    function unlock() {
      /* iPad only lets sound play after a tap: play a tiny silent clip on the first tap to open the gate */
      if (aud && !aud.dataset.ok) { aud.dataset.ok = '1'; aud.src = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABwAAA2AAVVVVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxcY6Ojo6Ojo6Ojo6Ojo6Oqqqqqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fHx8fj4+Pj4+Pj4+Pj4+Pj4///////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEIAAAAAAAAANgmVBi7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'; const p = aud.play(); if (p && p.catch) p.catch(() => {}); }
      if (!syn) return; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; syn.speak(u); } catch (e) { /* ignore */ } }
    return { say, stop, unlock, voiceFor };
  })();

  /* ---------- svg helpers ---------- */
  const hit = (r = 115) => `<circle r="${r}" fill="#fff" fill-opacity="0.001"/>`;
  const place = (x, y, s, inner, attrs = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="it" ${attrs}>${inner}</g></g>`;
  function svgPoint(e) {
    const pt = stage.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const m = stage.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 700, y: 500 };
  }
  function restart(el, cls) {
    if (!el || !el.classList.contains('it')) return; /* only animate inner groups, never ones placed with a transform */
    el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 900);
  }
  function fxLayer() { return stage.querySelector('#fx'); }
  function burst(x, y, count = 26, big = true) {
    const fx = fxLayer(); if (!fx) return;
    const cols = ['#E8453C', '#F7C928', '#3A7BE0', '#4CB944', '#9B5DE5', '#F78FB3', '#F58A2A'];
    for (let i = 0; i < count; i++) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', big && i % 3 ? 'rect' : 'circle');
      const c = pick(cols);
      if (el.tagName === 'rect') { el.setAttribute('x', x - 8); el.setAttribute('y', y - 5); el.setAttribute('width', 16); el.setAttribute('height', 10); el.setAttribute('rx', 3); }
      else { el.setAttribute('cx', x); el.setAttribute('cy', y); el.setAttribute('r', big ? 8 : 6); }
      el.setAttribute('fill', c);
      fx.appendChild(el);
      const a = Math.random() * Math.PI * 2, d = (big ? 160 : 60) + Math.random() * (big ? 220 : 60);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d + (big ? 120 : 0);
      if (el.animate) {
        const an = el.animate([{ transform: 'translate(0px,0px) rotate(0deg)', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) rotate(${rnd(720)}deg)`, opacity: 0 }], { duration: big ? 1300 + rnd(500) : 600, easing: 'cubic-bezier(.2,.8,.4,1)', fill: 'forwards' });
        an.onfinish = () => el.remove();
      } else setTimeout(() => el.remove(), 800);
    }
  }

  /* ---------- text helpers ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const FONT = `font-family="Nunito, ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', system-ui, sans-serif"`;
  const langLines = o => (settings.lang === 'both' ? (o.en === o.pt ? [o.en] : [o.en, o.pt]) : [o[settings.lang]]).filter(Boolean);
  const oneLine = o => langLines(o).join('  ·  ');
  const textW = (s, size) => String(s).length * size * 0.55;
  const darken = A.darken;
  const UI = { en: {}, pt: {} };
  const T = {
    map: { en: 'Map', pt: 'Mapa' },
    stickers: { en: 'Stickers', pt: 'Figurinhas' },
    grownups: { en: 'Grown-ups: hold', pt: 'Adultos: segure' },
    tapPlace: { en: 'Tap a place to play!', pt: 'Toque em um lugar para brincar!' },
    world: { en: "Mari's World", pt: 'Mundo da Mari' },
    play: { en: 'Tap to play', pt: 'Toque para jogar' },
    book: { en: 'Sticker Book', pt: 'Livro de Figurinhas' },
    earned: { en: 'Sticker earned!', pt: 'Você ganhou uma figurinha!' },
    notYet: { en: 'Not yet', pt: 'Ainda não' },
    tapCount: { en: 'Tap each one to count', pt: 'Toque em cada um para contar' },
    rest: { en: 'Time to rest', pt: 'Hora de descansar' },
    hostedBy: (names) => ({ en: 'with ' + names.map(n => n.en).join(' & '), pt: 'com ' + names.map(n => n.pt).join(' e ') }),
  };

  /* a rounded label; first line big, the rest smaller */
  function pill(x, y, lines, o = {}) {
    const size = o.size || 30, bg = o.bg || '#ffffff', fg = o.fg || '#3a2f45', sub = o.sub || '#7a6a8a', pad = o.pad || 22;
    const sizes = lines.map((l, i) => (i ? size * 0.78 : size));
    const w = Math.max(...lines.map((l, i) => textW(l, sizes[i]))) + pad * 2;
    const h = sizes.reduce((a, b) => a + b * 1.12, 0) + 18;
    let ty = -h / 2 + 9;
    const txt = lines.map((l, i) => { ty += sizes[i] * 1.12; return `<text x="0" y="${(ty - sizes[i] * 0.24).toFixed(1)}" text-anchor="middle" font-size="${sizes[i].toFixed(1)}" font-weight="${i ? 700 : 800}" fill="${i ? sub : fg}" ${FONT}>${esc(l)}</text>`; }).join('');
    return `<g transform="translate(${x} ${y})" class="label" ${o.attrs || ''}><rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2 + 5).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(h / 2, o.rx || 24).toFixed(1)}" fill="#3b1f35" opacity=".13"/><rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(h / 2, o.rx || 24).toFixed(1)}" fill="${bg}" ${o.stroke ? `stroke="${o.stroke}" stroke-width="4"` : ''}/>${txt}</g>`;
  }
  /* ribbon title across the top */
  function banner(text, color, x = 720, y = 62, size = 42, maxW = 0) {
    if (maxW) size = Math.min(size, (maxW - 90) / (String(text).length * 0.55));
    const w = Math.max(380, textW(text, size) + 90), d = darken(color, 0.72);
    return `<g transform="translate(${x} ${y})" class="banner">
      <path d="M${-w / 2 + 6} -20 L${-w / 2 - 58} -20 L${-w / 2 - 36} 6 L${-w / 2 - 58} 32 L${-w / 2 + 6} 32Z" fill="${d}"/>
      <path d="M${w / 2 - 6} -20 L${w / 2 + 58} -20 L${w / 2 + 36} 6 L${w / 2 + 58} 32 L${w / 2 - 6} 32Z" fill="${d}"/>
      <rect x="${-w / 2}" y="-31" width="${w}" height="76" rx="18" fill="#3b1f35" opacity=".14"/><rect x="${-w / 2}" y="-38" width="${w}" height="76" rx="18" fill="${color}"/>
      <rect x="${-w / 2 + 8}" y="-31" width="${w - 16}" height="26" rx="12" fill="#fff" opacity=".18"/>
      <text x="0" y="15" text-anchor="middle" font-size="${size}" font-weight="900" fill="#fff" stroke="${d}" stroke-width="6" paint-order="stroke" ${FONT}>${esc(text)}</text></g>`;
  }
  /* chunky round "candy" button: darker base for a pressable 3D edge, soft top shine */
  const candy = (r, col, icon) => `<circle cy="7" r="${r}" fill="${darken(col, 0.72)}"/><circle r="${r}" fill="${col}"/><ellipse cy="${-r * 0.45}" rx="${r * 0.62}" ry="${r * 0.32}" fill="#fff" opacity=".3"/>${icon}`;
  const speakerIcon = `<path d="M-15 -10 L-5 -10 L8 -21 L8 21 L-5 10 L-15 10Z" fill="#fff"/><path d="M15 -10 Q23 0 15 10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  /* question: a big speaker button first; the words are smaller, for grown-ups */
  function cardSvg(obj, extra) {
    const lines = langLines(obj);
    const big = Math.min(32, 700 / (Math.max(1, lines[0].length) * 0.55));
    const small = lines[1] ? Math.min(23, 700 / (lines[1].length * 0.55)) : 0;
    const tw = Math.max(textW(lines[0], big), small ? textW(lines[1], small) : 0, extra ? textW(extra, 20) : 0);
    const w = Math.min(900, tw + 150), h = Math.max(96, 28 + big * 1.1 + (small ? small * 1.25 : 0) + (extra ? 26 : 0));
    const x0 = 740 - w / 2, y0 = 30, r = Math.min(h / 2, 48);
    let s = `<g transform="translate(${x0} ${y0})"><rect y="6" width="${w}" height="${h}" rx="${r}" fill="#3b1f35" opacity=".12"/><rect width="${w}" height="${h}" rx="${r}" fill="#fff" opacity=".95"/>
      <g transform="translate(54 ${h / 2 - 2})" data-tap="repeat"><g class="it">${hit(48)}${candy(38, '#3A7BE0', speakerIcon)}</g></g>`;
    const ty = h / 2 - ((small ? small * 1.25 : 0) + (extra ? 26 : 0)) / 2 + big * 0.36;
    s += `<text x="108" y="${ty.toFixed(1)}" font-size="${big.toFixed(1)}" font-weight="900" fill="${INK}" ${FONT}>${esc(lines[0])}</text>`;
    if (lines[1]) s += `<text x="108" y="${(ty + small * 1.25).toFixed(1)}" font-size="${small.toFixed(1)}" font-weight="800" fill="#8a6fb0" ${FONT}>${esc(lines[1])}</text>`;
    if (extra) s += `<text x="108" y="${(ty + (small ? small * 1.25 : 0) + 26).toFixed(1)}" font-size="20" font-weight="800" fill="#9a8fa6" ${FONT}>${esc(extra)}</text>`;
    return s + '</g>';
  }
  function setCard(obj, extra) { const c = stage.querySelector('#qcard'); if (c) c.innerHTML = obj ? cardSvg(obj, extra) : ''; }
  /* progress: a glass jar that fills with stars */
  const JAR_SPOTS = [[-22, 38, -12], [20, 40, 14], [0, 12, 4], [-24, -14, -18], [22, -16, 10], [0, -40, -6]];
  function setProgress(done, total) {
    const g = stage.querySelector('#prog'); if (!g) return;
    const prev = +(g.dataset.done || 0); g.dataset.done = done;
    let s = `<g class="jar"><rect x="-44" y="-74" width="88" height="18" rx="7" fill="#d99a5c"/><rect x="-44" y="-74" width="88" height="7" rx="3" fill="#fff" opacity=".25"/>
      <path d="M-40 -56 L40 -56 Q56 -42 56 -10 L56 46 Q56 66 36 66 L-36 66 Q-56 66 -56 46 L-56 -10 Q-56 -42 -40 -56Z" fill="#e6f6ff" fill-opacity=".7" stroke="#a9cfe4" stroke-width="4"/>`;
    for (let i = 0; i < Math.min(done, JAR_SPOTS.length); i++) {
      const [x, y, r] = JAR_SPOTS[i];
      s += `<g transform="translate(${x} ${y}) rotate(${r}) scale(.17)"><g class="it${i >= prev ? ' pop-in' : ''}">${A.star('#F7C928')}</g></g>`;
    }
    s += `<path d="M-40 -38 Q-46 0 -42 42" fill="none" stroke="#fff" stroke-width="7" opacity=".6" stroke-linecap="round"/></g>`;
    g.innerHTML = s;
  }
  function toast(obj, color = '#4CB944') {
    const fx = fxLayer(); if (!fx) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = pill(0, 0, langLines(obj), { size: 46, bg: color, fg: '#fff', sub: '#ffffffd9', rx: 40, pad: 34 });
    g.setAttribute('transform', 'translate(850 320)');
    fx.appendChild(g);
    const inner = g.firstChild;
    if (inner.animate) inner.animate([{ transform: 'translate(0px,0px) scale(.4)', opacity: 0 }, { transform: 'translate(0px,0px) scale(1.08)', opacity: 1, offset: 0.2 }, { transform: 'translate(0px,0px) scale(1)', opacity: 1, offset: 0.75 }, { transform: 'translate(0px,-30px) scale(1)', opacity: 0 }], { duration: 1500, easing: 'ease-out', fill: 'forwards' });
    setTimeout(() => g.remove(), 1600);
  }

  /* ---------- shared svg defs ---------- */
  const DEFS = `<defs>
    <filter id="depth" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/>
      <feOffset in="b" dx="7" dy="9" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="hm"/>
      <feFlood flood-color="#ffffff" flood-opacity=".42"/><feComposite in2="hm" operator="in" result="hi"/>
      <feOffset in="b" dx="-7" dy="-9" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="sm"/>
      <feFlood flood-color="#2a1640" flood-opacity=".22"/><feComposite in2="sm" operator="in" result="sh"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="db"/><feOffset in="db" dy="10" result="dbo"/>
      <feFlood flood-color="#2a1640" flood-opacity=".22"/><feComposite in2="dbo" operator="in" result="drop"/>
      <feMerge><feMergeNode in="drop"/><feMergeNode in="SourceGraphic"/><feMergeNode in="hi"/><feMergeNode in="sh"/></feMerge>
    </filter>
    <filter id="lift" x="-10%" y="-20%" width="120%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dy="5" result="o"/><feFlood flood-color="#2a1640" flood-opacity=".22"/><feComposite in2="o" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <radialGradient id="sunglow"><stop offset="0" stop-color="#fff6b8" stop-opacity=".95"/><stop offset=".5" stop-color="#fff6b8" stop-opacity=".35"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></radialGradient>
    <radialGradient id="vignette" cx=".5" cy=".45" r=".75"><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a1640" stop-opacity=".16"/></radialGradient>
    <filter id="gray"><feColorMatrix type="saturate" values="0"/></filter>
    <linearGradient id="leafsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f0"/><stop offset="1" stop-color="#e0f5ff"/></linearGradient>
    <linearGradient id="warm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb347" stop-opacity=".2"/><stop offset=".6" stop-color="#ffb347" stop-opacity="0"/></linearGradient>
    <radialGradient id="cozy" cx=".5" cy=".45" r=".8"><stop offset=".45" stop-color="#ff9a3c" stop-opacity="0"/><stop offset="1" stop-color="#5a2a10" stop-opacity=".35"/></radialGradient>
    <radialGradient id="lampglow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset=".5" stop-color="#ffd970" stop-opacity=".25"/><stop offset="1" stop-color="#ffd970" stop-opacity="0"/></radialGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6f4"/><stop offset="1" stop-color="#3aa9e0"/></linearGradient>
    <radialGradient id="cshadow"><stop offset="0" stop-color="#4a2438" stop-opacity=".3"/><stop offset=".65" stop-color="#4a2438" stop-opacity=".17"/><stop offset="1" stop-color="#4a2438" stop-opacity="0"/></radialGradient>
    <pattern id="grain" width="128" height="128" patternUnits="userSpaceOnUse"><image href="${A.GRAIN}" width="128" height="128"/></pattern>
  </defs>`;
  const lg = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  /* one paper-grain overlay over the whole scene (a tiny tiled image, no filters) */
  const GRAIN = `<rect x="-200" y="-300" width="1800" height="1600" fill="url(#grain)" opacity=".45" pointer-events="none"/>`;
  const vignette = `<rect x="-200" y="-200" width="1800" height="1400" fill="url(#vignette)" pointer-events="none"/>`;

  /* ---------- characters ---------- */
  function guideSvg(id, x, y, s, tag = true) {
    const look = GUIDES[id].look, top = (look.kid ? -262 : -322) * s;
    return `<g transform="translate(${x} ${y}) scale(${s})"><g class="it guide" data-guide="${id}" data-tap="guide:${id}"><circle r="150" cy="-200" fill="#fff" fill-opacity="0.001"/>${A.person(look)}</g></g>` +
      (tag ? pill(x, y + top - 26, [oneLine(GUIDES[id].name)], { size: 26, bg: '#3a2f45', fg: '#fff', pad: 18 }) : '');
  }
  const at = (x, y, sc, inner) => `<g transform="translate(${x} ${y}) scale(${sc})">${inner}</g>`;
  const item = (art, gr = false) => `<g${gr ? ' class="gr"' : ''}>${art}</g>`;
  /* soft contact shadow under everything that rests on the ground (class "gr"), sized from its own outline */
  function groundShadows(root) {
    root.querySelectorAll('.gr').forEach(g => {
      if (g.dataset.sh) return;
      g.dataset.sh = '1';
      let b; try { b = g.getBBox(); } catch (e) { return; }
      if (!b || !b.width) return;
      const e = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
      e.setAttribute('cx', (b.x + b.width / 2).toFixed(1)); e.setAttribute('cy', (b.y + b.height - 3).toFixed(1));
      e.setAttribute('rx', (b.width * 0.44).toFixed(1)); e.setAttribute('ry', Math.max(7, b.width * 0.075).toFixed(1));
      e.setAttribute('fill', 'url(#cshadow)');
      g.insertBefore(e, g.firstChild);
    });
  }
  /* word labels stay hidden until Mari taps that thing */
  function showLabel(k) { const l = stage.querySelector(`.lbl[data-k="${k}"]`); if (l) l.classList.add('on'); }

  /* ---------- scene chrome ---------- */
  const homeBtn = () => place(84, 80, 1, hit(70) + candy(50, '#F25F8B', `<path d="M-24 2 L0 -22 L24 2 L24 24 L-24 24Z" fill="#fff"/><rect x="-7" y="8" width="14" height="16" rx="3" fill="#F25F8B"/>`), 'data-tap="home"');
  const fun = (x, y, s, inner) => place(x, y, s, hit(90) + item(inner), 'data-tap="fun"');
  const sunAt = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${230 * s}" fill="url(#sunglow)"/>` + fun(x, y, s, A.sun());
  const skyRect = (a, b) => `<defs>${lg('skyg', [a, b])}</defs><rect x="-200" y="-300" width="1800" height="1400" fill="url(#skyg)"/>`;
  const tufts = (pts, c) => pts.map(p => `<g transform="translate(${p[0]} ${p[1]}) scale(${p[2] || 1})">${A.tuft(c)}</g>`).join('');
  const cloud = (x, y, s) => fun(x, y, s, A.cloud());
  /* a thing that does its own little surprise when tapped (see SURPRISE below) */
  const sp = (x, y, s, name, inner, r = 90, gr = false) => place(x, y, s, hit(r) + item(inner, gr), `data-tap="sp:${name}"`);
  /* a cloud that floats slowly across the sky; tap it for a little rain */
  const drift = (y, s, dur, delay, tint = '#ffffff') => `<g transform="translate(0 ${y})"><g class="drift" style="animation-duration:${dur}s;animation-delay:${delay}s"><g transform="scale(${s})"><g class="it" data-tap="sp:cloud">${hit(110)}${A.cloudSoft(tint)}</g></g></g></g>`;
  /* move one part with the Web Animations API (parts never carry a transform attribute) */
  function anim(node, frames, opts = {}, origin = 'center') {
    if (!node || !node.animate) return null;
    node.style.transformBox = 'fill-box'; node.style.transformOrigin = origin;
    return node.animate(frames, Object.assign({ duration: 600, easing: 'ease-in-out' }, opts));
  }
  const svgEl = (html, parent) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; (parent || fxLayer()).appendChild(g); return g; };

  const SCENES = window.MW_SCENES({ lg, sp, drift });
  const BACKGROUNDS = {
    house: () => `<defs>${lg('wall', ['#fdeee2', '#f8dccd'])}${lg('floor', ['#dba57a', '#cf9568'])}${lg('winsky', ['#8fd0f0', '#d6f0fb'])}
        <pattern id="wallfl" width="120" height="120" patternUnits="userSpaceOnUse"><g fill="#f3c9bb"><circle cx="30" cy="30" r="5"/><circle cx="22" cy="30" r="4"/><circle cx="38" cy="30" r="4"/><circle cx="30" cy="22" r="4"/><circle cx="30" cy="38" r="4"/><circle cx="90" cy="90" r="5"/><circle cx="82" cy="90" r="4"/><circle cx="98" cy="90" r="4"/><circle cx="90" cy="82" r="4"/><circle cx="90" cy="98" r="4"/></g><circle cx="30" cy="30" r="3" fill="#fbe3a4"/><circle cx="90" cy="90" r="3" fill="#fbe3a4"/></pattern></defs>
      <rect x="-200" y="-300" width="1800" height="940" fill="url(#wall)"/><rect x="-200" y="-300" width="1800" height="770" fill="url(#wallfl)" opacity=".5"/>
      <rect x="-200" y="470" width="1800" height="170" fill="#f1cbbd"/><rect x="-200" y="462" width="1800" height="16" rx="4" fill="#fbe7dc"/><rect x="-200" y="476" width="1800" height="5" fill="#d9a99a" opacity=".6"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${-176 + i * 150}" y="500" width="122" height="112" rx="14" fill="none" stroke="#e3b2a3" stroke-width="4"/>`).join('')}
      <rect x="-200" y="636" width="1800" height="600" fill="url(#floor)"/><rect x="-200" y="632" width="1800" height="14" fill="#c98e62"/>
      ${Array.from({ length: 21 }, (_, i) => `<path d="M${700 + (i - 10) * 62} 646 L${700 + (i - 10) * 160} 1200" stroke="#b97a50" stroke-width="3" opacity=".3"/>`).join('')}
      ${[730, 830, 950].map(y => `<path d="M-200 ${y} L1600 ${y}" stroke="#b97a50" stroke-width="2.5" opacity=".2"/>`).join('')}
      <path d="M420 410 L620 410 L1080 1200 L640 1200Z" fill="#fff8e6" opacity=".16"/>
      ${sp(520, 260, 0.8, 'curtains', A.window(), 180)}
      ${sp(470, 357, 0.55, 'cat', A.sleepyCat(), 80)}
      ${sp(1010, 250, 0.95, 'drawing', A.drawing())}${sp(1250, 215, 0.75, 'clock', A.clock())}
      <g transform="translate(900 742)"><ellipse cy="10" rx="540" ry="128" fill="#d99a8a" opacity=".4"/>
        <path d="${Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * Math.PI * 2, r = i % 2 ? 1 : 1.035; return `${i ? 'L' : 'M'}${(Math.cos(a) * 530 * r).toFixed(1)} ${(Math.sin(a) * 118 * r).toFixed(1)}`; }).join(' ')}Z" fill="#f4b8c4" stroke="#e094a6" stroke-width="5" stroke-linejoin="round"/>
        <ellipse rx="440" ry="88" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="20 14" opacity=".8"/><ellipse rx="290" ry="54" fill="#f7c6cf"/></g>
      ${sp(1352, 640, 0.78, 'plant', A.plant(), 90, true)}`,
    farm: () => SCENES.farm(),
    market: () => SCENES.market(),
    library: () => SCENES.library(),
    park: () => SCENES.park(),
    garden: () => SCENES.garden(),
    lake: () => SCENES.lake(),
    beach: () => SCENES.beach(),
  };

  const BG_EDGE = { house: 'linear-gradient(#fdeee2 50%, #cf9568 50%)', farm: 'linear-gradient(#8ecdf0 50%, #6fb54a 50%)', market: 'linear-gradient(#E8453C 50%, #e2c08b 50%)', library: 'linear-gradient(#c99060 50%, #7d4c2a 50%)', park: 'linear-gradient(#5fbdf0 50%, #5eb042 50%)', garden: 'linear-gradient(#78cdf5 50%, #6dbf4c 50%)', lake: 'linear-gradient(#ffd7a8 50%, #a8703f 50%)', beach: 'linear-gradient(#62c4f2 50%, #efd08a 50%)' };
  const LOC_COLOR = { house: '#F25F8B', farm: '#E8453C', market: '#3A9AD9', library: '#9B5DE5', park: '#F58A2A', garden: '#3fae4a', lake: '#2E8BC0', beach: '#E0A21B' };

  /* ---------- screens ---------- */
  let sceneTok = 0, cur = null, sessionStart = Date.now(), bedtimeShown = false;
  function newScene(html, bg = '#7fd3f0') {
    document.documentElement.style.background = bg; document.body.style.background = bg;
    sceneTok++;
    Speech.stop();
    if (cur && cur.timer) clearTimeout(cur.timer);
    cur = null;
    stage.classList.remove('show'); void stage.getBoundingClientRect();
    stage.innerHTML = DEFS + html + '<g id="fx"></g>' + GRAIN;
    groundShadows(stage);
    stage.classList.add('show');
    return sceneTok;
  }
  const alive = tok => tok === sceneTok;

  function titleScreen() {
    const fam = ['mommy', 'daddy', 'maxi', 'nana', 'papa', 'gail', 'spera', 'mimi', 'grandpa', 'paulo', 'aimee'];
    newScene(`${skyRect('#5fbdf0', '#d6f1ff')}${sunAt(1230, 300, 0.75)}${cloud(260, 300, 0.7)}${cloud(980, 250, 0.5)}
      <defs>${lg('t1', ['#a4dd78', '#7cc753'])}${lg('t2', ['#7ccd4f', '#55a93a'])}</defs>
      <path d="M-200 640 Q400 540 900 620 Q1200 580 1600 620 L1600 1200 L-200 1200Z" fill="url(#t1)"/>
      <path d="M-200 760 Q500 690 1000 760 Q1300 730 1600 760 L1600 1200 L-200 1200Z" fill="url(#t2)"/>
      ${banner(oneLine(T.world), '#F25F8B', 700, 110, 66)}
      ${guideSvg('mari', 330, 920, 1.55, false)}
      ${place(760, 560, 1, `<circle r="170" fill="#fff" fill-opacity="0.001"/>${(`<circle r="146" cy="8" fill="#2a1640" opacity=".18"/><circle r="140" fill="#4CB944"/><circle r="140" fill="none" stroke="#2f8a3a" stroke-width="7"/><circle r="118" fill="#5fcb57"/><path d="M-38 -66 L76 0 L-38 66Z" fill="#fff" stroke="#2f8a3a" stroke-width="6" stroke-linejoin="round"/>`)}`, 'data-tap="start" class="it pulse"')}
      ${pill(760, 750, langLines(T.play), { size: 36 })}
      ${fam.map((g, i) => { const x = 985 + (i % 4) * 108, y = 640 + Math.floor(i / 4) * 122; return `<g transform="translate(${x} ${y}) scale(.52)"><circle r="76" fill="#fff"/>${A.head(GUIDES[g].look)}</g>${pill(x, y + 52, [GUIDES[g].name[settings.lang === 'pt' ? 'pt' : 'en']], { size: 16, pad: 8 })}`; }).join('')}
      ${vignette}`, 'linear-gradient(#5fbdf0 50%, #55a93a 50%)');
  }

  /* the island map: building spot, where Mari stands in front of it, where the host waits */
  const MAP_SPOTS = {
    house: { x: 700, y: 470, art: 'mHouse', s: 0.95, walk: [600, 575], hosts: [[812, 560]] },
    farm: { x: 330, y: 280, art: 'barn', s: 0.82, walk: [470, 370], hosts: [[214, 352], [262, 362]] },
    market: { x: 1075, y: 285, art: 'mMarket', s: 0.9, walk: [940, 375], hosts: [[1200, 362]] },
    library: { x: 300, y: 690, art: 'mLibrary', s: 0.92, walk: [430, 780], hosts: [[200, 770]] },
    park: { x: 1080, y: 700, art: 'mPark', s: 0.85, walk: [940, 790], hosts: [[1222, 780]] },
    garden: { x: 700, y: 840, art: 'mGarden', s: 0.8, walk: [585, 925], hosts: [[818, 920]] },
    beach: { x: 170, y: 470, art: 'mBeach', s: 0.8, walk: [365, 590], hosts: [[300, 530], [332, 537]] },
    lake: { x: 1225, y: 500, art: 'mDock', s: 0.62, walk: [1075, 600], hosts: [[1100, 545], [1135, 553]] },
  };
  const HUB = [700, 650];
  let lastLoc = null, walking = false;
  function signLines(id) {
    const L = LOCATIONS[id];
    if (settings.lang === 'both') return [L.name.en, L.name.pt];
    return [L.name[settings.lang]];
  }
  function islandPath(cx, cy, rx, ry, wob) {
    let d = '';
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2, w = 1 + wob * Math.sin(a * 5 + 1) + wob * 0.6 * Math.cos(a * 3);
      d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rx * w).toFixed(1)} ${(cy + Math.sin(a) * ry * w).toFixed(1)}`;
    }
    return d + 'Z';
  }
  const road = (x1, y1, x2, y2, bend) => { const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2 - bend * 0.4; return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`; };

  function mapScreen(fromTitle) {
    if (timeIsUp()) return bedtimeScreen();
    walking = false;
    const roads = Object.entries(MAP_SPOTS).filter(([id]) => id !== 'house').map(([id, m], i) => road(HUB[0], HUB[1], m.walk[0], m.walk[1], [40, -40, -50, 50, 30, 30, -20][i]));
    const start = lastLoc ? MAP_SPOTS[lastLoc].walk : MAP_SPOTS.house.walk;
    const tok = newScene(`<rect x="-200" y="-300" width="1800" height="1600" fill="url(#sea)" data-tap="sp:sea"/>
      <g class="waves" pointer-events="none">${Array.from({ length: 16 }, (_, i) => { const x = (i * 211) % 1700 - 150, y = [40, 140, 520, 900, 980, 300, 760][i % 7] + (i % 3) * 30; return `<path d="M${x} ${y} q18 -12 36 0 q18 12 36 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`; }).join('')}</g>
      ${[[60, 120], [1350, 420], [1330, 860], [90, 600], [640, 985], [1250, 120]].map((p, i) => `<g transform="translate(${p[0]} ${p[1]})"><g class="twinkle" style="animation-delay:${-i * 0.7}s">${A.sparkleStar(12)}</g></g>`).join('')}
      <path d="${islandPath(700, 560, 640, 430, 0.03)}" fill="#e9d79a"/>
      <path d="${islandPath(700, 548, 622, 414, 0.03)}" fill="#f6e7b0"/>
      <path d="${islandPath(700, 540, 590, 386, 0.035)}" fill="#8fd062"/>
      <path d="${islandPath(700, 530, 560, 360, 0.03)}" fill="#9ad86c"/>
      ${[[330, 470, 200, 70], [1060, 470, 190, 64], [700, 330, 220, 70], [560, 760, 170, 60], [870, 760, 170, 60]].map(h => `<ellipse cx="${h[0]}" cy="${h[1]}" rx="${h[2]}" ry="${h[3]}" fill="#a8e07a" opacity=".8"/>`).join('')}
      ${roads.map(d => `<path d="${d}" fill="none" stroke="#e2c98d" stroke-width="44" stroke-linecap="round"/>`).join('')}
      ${roads.map(d => `<path d="${d}" fill="none" stroke="#f3e2b0" stroke-width="32" stroke-linecap="round"/>`).join('')}
      <ellipse cx="${HUB[0]}" cy="${HUB[1]}" rx="70" ry="30" fill="#f3e2b0"/>
      ${roads.map(d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 22" stroke-linecap="round" opacity=".7"/>`).join('')}
      ${[[560, 250, 0.26], [860, 250, 0.3], [480, 600, 0.22], [930, 610, 0.24], [1300, 690, 0.22]].map(t => at(t[0], t[1], t[2], `<g class="gr">${A.roundTree(['#4fae3f', '#5bb553', '#62b84d'][Math.round(t[0]) % 3])}</g>`)).join('')}
      ${[[240, 220, 0.24], [1180, 200, 0.24], [470, 880, 0.22], [930, 900, 0.22]].map(t => at(t[0], t[1], t[2], `<g class="gr">${A.pine()}</g>`)).join('')}
      ${tufts([[230, 620], [560, 420], [880, 680], [470, 890], [940, 895], [600, 700, 0.8], [1150, 380, 0.8], [800, 380, 0.8]], '#4f9e38')}
      ${sp(520, 220, 0.42, 'windmill', A.windmill(), 120, true)}
      ${sp(70, 80, 0.45, 'sun', `<g class="sunface">${A.sun()}</g>`, 110)}
      ${sp(110, 900, 0.7, 'boat', `<g class="bob">${A.polish(`<path d="M-70 0 L70 0 L50 34 L-50 34Z" fill="#E8453C" ${A.S}/><rect x="-3" y="-90" width="6" height="92" fill="#8a5a2b"/><path d="M4 -86 L60 -10 L4 -10Z" fill="#ffffff" ${A.S}/><path d="M-4 -70 L-44 -10 L-4 -10Z" fill="#F7C928" ${A.S}/>`)}</g>`, 100)}
      ${Object.entries(MAP_SPOTS).map(([id, m]) => `
        <g transform="translate(${m.x} ${m.y}) scale(${m.s})"><g class="it bldg" data-tap="loc:${id}">${hit(160)}<g class="gr">${A[m.art]()}</g></g></g>
        ${m.hosts.map((p, k) => `<g transform="translate(${p[0]} ${p[1]}) scale(.3)"><g class="it mhost" data-tap="loc:${id}">${hit(160)}${A.person(GUIDES[LOCATIONS[id].guides[k]].look)}</g></g>`).join('')}
        ${progress.stickers[id] ? `<g transform="translate(${m.x - 105 * m.s} ${m.y - 120 * m.s}) scale(.32)"><g class="twinkle">${A.star('#F7C928')}</g></g>` : ''}
        ${pill(m.x, m.y + 112 * m.s + 20, signLines(id), { size: 19, pad: 12, bg: LOC_COLOR[id], fg: '#fff', sub: '#ffffffdd', attrs: `data-tap="loc:${id}"` })}`).join('')}
      <g transform="translate(${start[0]} ${start[1]})"><g id="walker"><g class="hopper">${guideSvg('mari', 0, 0, 0.42, false)}</g></g></g>
      ${drift(60, 0.5, 70, -15)}${drift(170, 0.35, 95, -60)}
      ${place(1320, 905, 0.85, hit(80) + item(A.stickerBook()), 'data-tap="book"')}
      <g transform="translate(1345 60)"><g class="gear" data-tap="gear">${A.gear()}</g></g>`, 'linear-gradient(#7fd6f4 50%, #3aa9e0 50%)');
    const hosts = () => stage.querySelectorAll('.mhost');
    const timer = setInterval(() => {
      if (!alive(tok)) return clearInterval(timer);
      const hs = hosts(); if (!hs.length || walking) return;
      const h = hs[rnd(hs.length)]; h.classList.add('waving'); setTimeout(() => h.classList.remove('waving'), 1700);
    }, 2600);
    const mari = stage.querySelector('#walker .guide');
    if (mari) { mari.classList.add('waving'); setTimeout(() => mari.classList.remove('waving'), 1800); }
    Speech.say(fromTitle === true ? [SHARED.welcome, SHARED.where] : SHARED.where);
    return tok;
  }

  /* Mari walks along the roads to the place that was tapped, then we go in */
  async function walkTo(id) {
    const walker = stage.querySelector('#walker'); if (!walker || walking) return;
    walking = true;
    const from = lastLoc ? MAP_SPOTS[lastLoc].walk : MAP_SPOTS.house.walk, to = MAP_SPOTS[id].walk;
    const pts = [from];
    if ((lastLoc || 'house') !== id) pts.push(HUB);
    pts.push(to);
    let len = 0; const segs = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); len += d; }
    const dur = Math.max(500, Math.min(1700, len * 2.2));
    let acc = 0;
    const frames = pts.map((p, i) => { if (i) acc += segs[i - 1]; return { transform: `translate(${p[0] - from[0]}px, ${p[1] - from[1]}px)`, offset: len ? acc / len : i }; });
    const hop = walker.querySelector('.hopper');
    const hopA = anim(hop, [{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }], { duration: 280, iterations: Infinity });
    let n = 0; const steps = setInterval(() => SFX.step(n++), 280);
    const w = anim(walker, frames, { duration: dur, easing: 'linear', fill: 'forwards' });
    await new Promise(r => { if (w) w.onfinish = r; else r(); setTimeout(r, dur + 100); });
    clearInterval(steps); if (hopA) hopA.cancel();
    lastLoc = id;
  }
  async function stickerScreen() {
    const ids = Object.keys(LOCATIONS);
    const tok = newScene(`<defs>${lg('sb', ['#f6efff', '#e9dcff'])}</defs><rect x="-200" y="-300" width="1800" height="1600" fill="url(#sb)"/>
      <rect x="140" y="150" width="1120" height="800" rx="40" fill="#fff"/><rect x="160" y="170" width="1080" height="760" rx="30" fill="none" stroke="#e3d4fb" stroke-width="5" stroke-dasharray="16 12"/>
      ${banner(oneLine(T.book), '#9B5DE5', 700, 70, 44)}
      ${ids.map((id, i) => {
        const n = progress.stickers[id] || 0, x = 290 + (i % 4) * 274, y = 380 + Math.floor(i / 4) * 330, L = LOCATIONS[id];
        const art = A[L.sticker.art]();
        return `<g transform="translate(${x} ${y}) scale(.84)"><g class="it" data-tap="stk:${id}">${hit(140)}
          <circle r="125" fill="${n ? '#fff6c9' : '#f2f0f5'}" stroke="${n ? '#F7C928' : '#d5cfdc'}" stroke-width="10" stroke-dasharray="${n ? '0' : '18 12'}"/>
          <g transform="scale(.9)" ${n ? '' : 'opacity=".18" filter="url(#gray)"'}>${art}</g>
          ${n > 1 ? `<circle cx="92" cy="-92" r="34" fill="#F25F8B" stroke="#fff" stroke-width="5"/><text x="92" y="-80" text-anchor="middle" font-size="34" font-weight="900" fill="#fff" ${FONT}>×${n}</text>` : ''}
        </g></g>${pill(x, y + 136, n ? langLines(L.name) : [oneLine(T.notYet)], { size: 19, bg: n ? LOC_COLOR[id] : '#ece8f1', fg: n ? '#fff' : '#8a8096', sub: '#ffffffdd' })}`;
      }).join('')}
      ${homeBtn()}`, 'linear-gradient(#f6efff 50%, #e9dcff 50%)');
    Speech.say(SHARED.stickers);
    return tok;
  }

  function timeIsUp() { return settings.limit > 0 && Date.now() - sessionStart > settings.limit * 60000; }
  function bedtimeScreen() {
    bedtimeShown = true;
    newScene(`<defs>${lg('night', ['#141c46', '#2d3b7a'])}</defs><rect x="-200" y="-300" width="1800" height="1600" fill="url(#night)"/>
      ${Array.from({ length: 34 }, () => `<circle cx="${rnd(1400)}" cy="${rnd(600)}" r="${2 + rnd(4)}" fill="#fff" opacity="${0.5 + Math.random() * 0.5}"/>`).join('')}
      <g transform="translate(1050 250)"><circle r="160" fill="#ffe9a8" opacity=".15"/><circle r="110" fill="#ffe9a8"/><circle cx="50" cy="-30" r="100" fill="#1d2758"/></g>
      <path d="M-200 760 Q700 680 1600 760 L1600 1200 L-200 1200Z" fill="#2f6b3a"/>
      ${banner(oneLine(T.rest), '#5a4fcf', 700, 90, 48)}
      <g transform="translate(700 900) scale(1.3)"><g class="it">${A.person(GUIDES.mari.look)}</g></g>
      <g transform="translate(1345 60)"><g class="gear" data-tap="gear">${A.gear()}</g></g>`, 'linear-gradient(#141c46 50%, #2f6b3a 50%)');
    Speech.say(SHARED.bedtime);
  }

  /* ---------- question building ---------- */
  function levelOf(id) { return Math.min(4, Math.max(2, progress.level[id] || 2)); }
  const colorList = ids => ids.map(c => COLORS[c]);
  const choice = (art, name, correct, extra = {}) => Object.assign({ art, name, correct }, extra);

  function slotPositions(n) {
    if (n === 2) return [[720, 600], [1110, 600]];
    if (n === 3) return [[600, 610], [900, 610], [1200, 610]];
    return [[720, 420], [1120, 420], [720, 735], [1120, 735]];
  }

  const ROUNDS = {
    house(n) {
      const L = LOCATIONS.house, items = L.items, out = [];
      const order = shuffle(['find', 'color', 'use', 'color', 'find']);
      const used = [];
      for (const t of order) {
        if (t === 'color') {
          const it = pick(items.filter(i => i.colorable && !used.includes(i)));
          used.push(it);
          const cols = pickN(L.colors, n); const target = cols[0];
          out.push({
            prompt: L.prompts.color(it, target),
            choices: shuffle(cols.map(c => choice(A[it.id](COLORS[c].hex), { en: `${COLORS[c].en} ${it.en}`, pt: `${it.pt} ${COLORS[c].pt[it.g]}`, g: it.g, id: `${it.id}.${c}` }, c === target))),
          });
        } else {
          const pool = t === 'use' ? items.filter(i => i.use) : items;
          const it = pick(pool.filter(i => !used.includes(i)));
          used.push(it);
          const others = pickN(items, n - 1, [it]);
          out.push({
            prompt: t === 'use' ? L.prompts.use(it) : L.prompts.find(it),
            choices: shuffle([it, ...others].map(o => choice(A[o.id](), { en: o.en, pt: o.pt, g: o.g, id: o.id }, o === it))),
          });
        }
      }
      return out;
    },
    farm(n) {
      const L = LOCATIONS.farm, out = [];
      const targets = pickN(L.items, 5);
      ['find', 'find', 'sound', 'find', 'sound'].forEach((t, i) => {
        const it = targets[i], others = pickN(L.items, n - 1, [it]);
        out.push({
          prompt: t === 'sound' ? L.prompts.sound(it) : L.prompts.find(it),
          choices: shuffle([it, ...others].map(o => choice(A[o.id](), { en: o.en, pt: o.pt, g: o.g, id: o.id }, o === it, { says: L.prompts.animal(o) }))),
        });
      });
      return out;
    },
    /* the numbers game: single digits only (1 to 9) */
    market(n) {
      const L = LOCATIONS.market, cols = ['#E8453C', '#3A7BE0', '#4CB944', '#9B5DE5', '#F58A2A', '#F25F8B', '#2EB8A6'];
      const fr = pickN(L.items, 3), few = Math.min(n, 3);
      const maxQty = n <= 2 ? 5 : n === 3 ? 7 : 9; /* all nine numerals from the start; how many things to count grows with her level */
      const qty = pickN(L.digits.filter(k => k >= 2 && k <= maxQty), 3);
      /* 6 and 9 look alike turned around, so they only meet at the top level */
      const alike = (a, b) => n < 4 && a + b === 15 && a !== b && (a === 6 || a === 9);
      const tags = (T, k, extra = {}) => {
        const nums = [T], cs = shuffle(cols);
        for (const d of shuffle(L.digits)) if (nums.length < k && !nums.includes(d) && !nums.some(x => alike(x, d))) nums.push(d);
        return shuffle(nums).map((d, i) => choice(A.priceTag(d, cs[i]), L.digitName(d), d === T, d === T ? extra : {}));
      };
      const mkFind = T => ({ prompt: L.prompts.find(T), choices: tags(T, n) });
      const mkAlong = (it, k) => ({ kind: 'along', item: it, n: k, prompt: L.prompts.along(it) });
      const mkHowMany = (it, k) => ({ prompt: L.prompts.howMany(it), group: { item: it, n: k }, choices: tags(k, few, { says: L.prompts.alongDone(it, k) }) });
      const mkBasket = (it, T) => {
        const nums = [T];
        /* bigger piles must differ by two or more, so she can tell them apart */
        for (const d of shuffle(L.digits.filter(x => x <= maxQty))) if (nums.length < few && nums.every(x => Math.abs(x - d) >= (Math.max(x, d) > 5 ? 2 : 1))) nums.push(d);
        return { kind: 'count', item: it, prompt: L.prompts.count(it, T), choices: shuffle(nums).map(k => choice(A.basket(it.id, k), null, k === T, { count: k })) };
      };
      const [d1, d2] = pickN(L.digits, 2);
      return [mkFind(d1), mkAlong(fr[0], qty[0]), mkFind(d2), mkHowMany(fr[1], qty[1]), mkBasket(fr[2], qty[2])];
    },
    library(n) {
      const L = LOCATIONS.library, out = [];
      const cols = ['#E8453C', '#3A7BE0', '#4CB944', '#9B5DE5', '#F58A2A', '#F25F8B', '#2EB8A6'];
      const mk = (T, prompt, extra = {}) => {
        const others = pickN(L.letters, n - 1, [T]);
        const cs = shuffle(cols);
        return Object.assign({ prompt, choices: shuffle([T, ...others]).map((x, i) => choice(A.letter(x, cs[i]), Object.assign({ id: x }, L.letterName(x)), x === T)) }, extra);
      };
      const nameRound = (progress.visits.library || 1) % 2 === 1;
      if (nameRound) {
        'MARI'.split('').forEach((T, i) => out.push(mk(T, L.prompts.name(T), i === 0 ? { intro: L.nameIntro } : i === 3 ? { outro: L.nameDone } : {})));
        out.push(mk(pick(L.letters.filter(x => !'MARI'.includes(x))), L.prompts.find('')));
        out[4].prompt = L.prompts.find(out[4].choices.find(c => c.correct).name.id);
      } else {
        pickN(L.letters, 5).forEach(T => out.push(mk(T, L.prompts.find(T))));
      }
      return out;
    },
    park(n) {
      const L = LOCATIONS.park, out = [];
      ['color', 'size', 'color', 'color', 'size'].forEach(t => {
        if (t === 'size') {
          const s = pick(['big', 'little']), c = COLORS[pick(L.colors)].hex;
          out.push({
            prompt: L.prompts.size(s), kind: 'size',
            choices: shuffle(['big', 'little'].map(k => choice(A.ball(c), Object.assign({ id: k }, L.sizes[k]), k === s, { scale: k === 'big' ? 1.45 : 0.6 }))),
          });
        } else {
          const cols = pickN(L.colors, n), target = cols[0];
          out.push({
            prompt: L.prompts.color(target),
            choices: shuffle(cols.map(c => choice(A.balloon(COLORS[c].hex), { en: `${COLORS[c].en} balloon`, pt: `balão ${COLORS[c].pt.m}`, g: 'm', id: `balloon.${c}` }, c === target, { pop: true }))),
          });
        }
      });
      return out;
    },
    beach(n) {
      const L = LOCATIONS.beach, out = [], items = pickN(L.items, 3);
      const nm = o => ({ en: o.en, pt: o.pt, g: o.g, id: o.id });
      const mkMatch = it => ({ prompt: L.prompts.match(it), sample: A[it.id](), choices: shuffle([it, ...pickN(L.items, n - 1, [it])].map(o => choice(A[o.id](), nm(o), o === it))) });
      const mkOpp = pair => { const k = pick(pair), O = L.opposites; return { prompt: L.prompts.opp(k), kind: 'size', choices: shuffle(pair.map(x => choice(A[O[x].art](), Object.assign({ id: x }, O[x]), x === k))) }; };
      out.push(mkMatch(items[0]), mkOpp(['full', 'empty']), mkMatch(items[1]), mkOpp(['open', 'closed']), mkMatch(items[2]));
      return out;
    },
    lake(n) {
      const L = LOCATIONS.lake, out = [], F = L.fish;
      const fishArt = c => `<g class="swimfish">${A.fish(c)}</g>`;
      const mkColor = () => { const cols = pickN(L.colors, n), target = cols[0]; return { prompt: L.prompts.color(target), choices: shuffle(cols.map(c => choice(fishArt(COLORS[c].hex), { en: `${COLORS[c].en} fish`, pt: `peixe ${COLORS[c].pt.m}`, g: 'm', id: `fish.${c}` }, c === target, { swim: true }))) }; };
      const mkSize = () => { const s = pick(['big', 'little']), c = COLORS[pick(L.colors)].hex; return { prompt: L.prompts.size(s), kind: 'size', choices: shuffle(['big', 'little'].map(k => choice(fishArt(c), Object.assign({ id: k }, L.sizes[k]), k === s, { swim: true, scale: k === 'big' ? 1.4 : 0.6 }))) }; };
      const mkCount = () => { const nums = pickN([1, 2, 3, 4, 5].filter(k => k <= (n <= 2 ? 3 : 5)), Math.min(n, 3)), target = nums[0]; return { kind: 'count', item: F, prompt: L.prompts.count(F, target), choices: shuffle(nums.map(k => choice(A.fishBucket(k), null, k === target, { count: k }))) }; };
      const mkAlong = () => ({ kind: 'along', item: F, n: 2 + rnd(n <= 2 ? 2 : 4), prompt: L.prompts.along(F) });
      /* Grandpa asks the fish questions, Mimi does the counting (speakers alternate) */
      out.push(mkColor(), mkAlong(), mkSize(), mkCount(), mkColor());
      return out;
    },
    garden(n) {
      const L = LOCATIONS.garden, out = [];
      const cols = ['#E8453C', '#3A7BE0', '#4CB944', '#9B5DE5', '#F58A2A', '#F78FB3', '#F7C928'];
      const sh = pickN(L.shapes, 3), bg = pickN(L.bugs, 2);
      [['shape', sh[0]], ['bug', bg[0]], ['shape', sh[1]], ['bug', bg[1]], ['shape', sh[2]]].forEach(([t, it]) => {
        const pool = t === 'shape' ? L.shapes : L.bugs;
        const cs = shuffle(cols);
        out.push({
          prompt: L.prompts[t](it),
          choices: shuffle([it, ...pickN(pool, n - 1, [it])].map((o, i) => choice(t === 'shape' ? A[o.id](cs[i]) : A[o.id](), { en: o.en, pt: o.pt, g: o.g, id: o.id }, o === it))),
        });
      });
      return out;
    },
  };

  /* ---------- playing a location ---------- */
  async function playLocation(id) {
    const L = LOCATIONS[id];
    progress.visits[id] = (progress.visits[id] || 0) + 1; saveProgress();
    const guides = L.guides;
    const gHtml = (guides.length === 1 ? guideSvg(guides[0], 190, 965, 1.3, false) + guideSvg('mari', D.GUIDES[guides[0]].look.wheelchair ? 425 : 390, 985, 1.0, false)
      : guideSvg(guides[0], 120, 960, 1.1, false) + guideSvg(guides[1], 280, 980, 1.15, false) + guideSvg('mari', 430, 995, 0.9, false));
    const tok = newScene(`${BACKGROUNDS[id]()}${gHtml}<g id="choices"></g><g id="labels"></g>${homeBtn()}<g id="prog" transform="translate(1318 92)"></g><g id="qcard"></g>`, BG_EDGE[id]);
    cur = { id, L, tok, qs: ROUNDS[id](levelOf(id)), i: 0, streak: progress['streak_' + id] || 0 };
    const c = cur;
    setProgress(0, c.qs.length);
    act('waving', 2600, true);
    /* played here before: a fast-forward button skips the hello and goes straight to the first question */
    if (progress.visits[id] > 1) {
      svgEl(`<g id="skip" transform="translate(900 600)"><g class="it pulse" data-tap="skip">${hit(110)}<circle r="96" cy="8" fill="#2a1640" opacity=".18"/><circle r="92" fill="#3A9AD9"/><circle r="92" fill="none" stroke="#24719f" stroke-width="7"/><circle r="74" fill="#55b0e8"/><path d="M-50 -38 L0 0 L-50 38Z M2 -38 L52 0 L2 38Z" fill="#fff" stroke="#24719f" stroke-width="5" stroke-linejoin="round"/></g></g>`, stage);
    }
    for (const line of [...L.greet, ...L.setup]) {
      setCard(line);
      if (!(await Speech.say(line, guides[0])) || !alive(tok) || c.skipped) return;
    }
    skipIntro(c);
  }

  function skipIntro(c) {
    if (!c || c.started || !alive(c.tok)) return;
    c.started = true;
    const b = stage.querySelector('#skip'); if (b) b.remove();
    askQuestion(c);
  }
  const speakerFor = c => c.L.guides[c.i % c.L.guides.length];
  /* characters act: waving, dance, think, pointing. Hosts always, Mari too when withMari. */
  function act(cls, ms, withMari = false, only = null) {
    const els = [...stage.querySelectorAll('.guide')].filter(g => (only ? g.dataset.guide === only : (withMari || g.dataset.guide !== 'mari')));
    els.forEach(g => { g.classList.remove(cls); void g.getBoundingClientRect(); g.classList.add(cls); });
    if (ms) setTimeout(() => els.forEach(g => g.classList.remove(cls)), ms);
  }
  const calm = () => stage.querySelectorAll('.guide').forEach(g => g.classList.remove('pointing', 'think'));
  /* a star flies from where Mari tapped into the jar */
  function flyStar(x, y, done) {
    const tx = 1318, ty = 100;
    const g = svgEl(`<g transform="translate(${x} ${y})"><g class="flystar"><g transform="scale(.32)">${A.star('#F7C928')}</g></g></g>`);
    const fly = g.querySelector('.flystar'), cx = (x + tx) / 2 - 120, cy = Math.min(y, ty) - 220, frames = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * tx, py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * ty;
      frames.push({ transform: `translate(${(px - x).toFixed(1)}px, ${(py - y).toFixed(1)}px) rotate(${i * 50}deg) scale(${(1.6 - t * 0.9).toFixed(2)})`, offset: t });
    }
    SFX.swoosh();
    const a = anim(fly, frames, { duration: 900, easing: 'ease-in', fill: 'forwards' });
    const fin = () => { g.remove(); done && done(); };
    if (a) a.onfinish = fin; else setTimeout(fin, 900);
  }
  function bumpJar() { anim(stage.querySelector('#prog .jar'), [{ transform: 'scale(1)' }, { transform: 'scale(1.25, .85)' }, { transform: 'scale(.92, 1.1)' }, { transform: 'scale(1)' }], { duration: 450 }, '50% 100%'); SFX.tick(4); }
  /* a little bouncing hand over the right answer */
  function showPointer(el) {
    if (!el || el.querySelector('.pointer')) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', 'translate(0 -150)');
    g.innerHTML = `<g class="pointer"><path d="M-14 -40 L-14 6 Q-30 2 -32 14 Q-30 24 -14 34 L14 40 Q32 34 30 10 L30 -6 Q30 -16 20 -16 Q16 -24 6 -22 Q2 -30 -6 -26 L-6 -40 Q-10 -50 -14 -40Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" transform="rotate(180)"/></g>`;
    el.appendChild(g);
  }

  async function askQuestion(c) {
    if (!alive(c.tok)) return;
    if (c.i >= c.qs.length) return finishLocation(c);
    const q = c.qs[c.i];
    c.q = q; c.misses = 0; c.locked = false; c.reprompts = 0;
    const layer = stage.querySelector('#choices');
    if (q.kind === 'along') {
      const pos = Array.from({ length: q.n }, (_, k) => [600 + (k * 640) / Math.max(1, q.n - 1), 600 + (k % 2 ? -80 : 60)]);
      if (q.n === 1) pos[0] = [900, 600];
      /* six or more: two rows, a little smaller */
      const two = q.n > 5, top = Math.ceil(q.n / 2);
      if (two) pos.forEach((p, k) => { const row = k < top ? 0 : 1, m = row ? q.n - top : top, i = row ? k - top : k; p[0] = 920 + (i - (m - 1) / 2) * 165; p[1] = row ? 700 : 430; });
      q.tapped = new Array(q.n).fill(false); q.count = 0;
      layer.innerHTML = pos.map((p, k) => `<g transform="translate(${p[0]} ${p[1]}) scale(${two ? 0.7 : 0.95})"><g class="it choice pop-in" data-tap="cnt${k}" style="animation-delay:${k * 0.08}s">${hit(110)}<circle class="glowc" r="112" fill="#fff59d"/>${item(q.item.swim ? `<g class="swimfish">${A[q.item.id](PARTY[k % PARTY.length])}</g>` : A[q.item.id](), !q.item.swim)}<g class="badge"></g></g></g>`).join('');
      stage.querySelector('#labels').innerHTML = '';
      groundShadows(layer);
    } else {
      const pos = slotPositions(q.choices.length), s = q.choices.length === 4 ? 1.05 : 1.2;
      layer.innerHTML = q.choices.map((ch, k) => `<g transform="translate(${pos[k][0]} ${pos[k][1]}) scale(${s * (ch.scale || 1)})"><g class="it choice pop-in" data-tap="c${k}" style="animation-delay:${k * 0.08}s">${hit(118)}<circle class="glowc" r="120" fill="#fff59d"/>${item(ch.art, !ch.pop && !ch.swim)}</g></g>`).join('');
      if (q.sample) layer.insertAdjacentHTML('afterbegin', `<g transform="translate(910 330)"><g class="pop-in"><circle r="112" fill="#fff" opacity=".85"/><circle r="112" fill="none" stroke="#E0A21B" stroke-width="7" stroke-dasharray="20 12"/><g transform="scale(.72)">${q.sample}</g></g></g>`);
      if (q.group) {
        /* a pile to count, in rows of five */
        const G = q.group, rows = G.n > 5 ? [5, G.n - 5] : [G.n], h = rows.length * 104 + 36, w = Math.max(...rows) * 104 + 50;
        const fruit = rows.map((m, r) => Array.from({ length: m }, (_, i) => `<g transform="translate(${(i - (m - 1) / 2) * 104} ${(r - (rows.length - 1) / 2) * 104}) scale(.46)">${A[G.item.id]()}</g>`).join('')).join('');
        layer.insertAdjacentHTML('afterbegin', `<g transform="translate(900 312)"><g class="pop-in"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="36" fill="#fff"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="36" fill="none" stroke="#3A9AD9" stroke-width="7" stroke-dasharray="20 12"/>${fruit}</g></g>`);
      }
      groundShadows(layer);
      stage.querySelector('#labels').innerHTML = q.choices.map((ch, k) => ch.name ? `<g class="lbl" data-k="${k}">${pill(pos[k][0], pos[k][1] + 118 * s * (ch.scale || 1) + 26, langLines(ch.name), { size: q.choices.length === 4 ? 24 : 27, pad: 16 })}</g>` : '').join('');
    }
    setCard(q.prompt);
    /* once the items have popped in, drop the class so a later wiggle doesn't replay the pop */
    setTimeout(() => layer.querySelectorAll('.pop-in').forEach(e => e.classList.remove('pop-in')), 900);
    SFX.whoosh();
    if (q.intro) { setCard(q.intro); if (!(await Speech.say(q.intro, speakerFor(c))) || !alive(c.tok)) return; setCard(q.prompt); }
    if (c.q !== q) return;
    await Speech.say(q.prompt, speakerFor(c));
    scheduleReprompt(c, q);
  }

  function scheduleReprompt(c, q) {
    clearTimeout(c.timer);
    c.timer = setTimeout(async () => {
      if (!alive(c.tok) || c.q !== q || c.locked || c.reprompts >= 3) return;
      c.reprompts++;
      stage.querySelectorAll('#choices .choice').forEach(el => restart(el, 'wiggle'));
      await Speech.say(q.prompt, speakerFor(c));
      scheduleReprompt(c, q);
    }, 8000);
  }

  function choiceEl(k) { return stage.querySelector(`[data-tap="c${k}"]`); }
  function centerOf(el) {
    const b = el.getBoundingClientRect(); const p = svgPoint({ clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 }); return p;
  }

  async function onChoice(k) {
    const c = cur; if (!c || c.locked) return;
    const q = c.q, ch = q.choices[k], el = choiceEl(k), who = speakerFor(c);
    if (!ch || !el) return;
    showLabel(k);
    scheduleReprompt(c, q);
    if (ch.correct) {
      c.locked = true; clearTimeout(c.timer);
      calm();
      restart(el, 'yay'); SFX.yay();
      const p = centerOf(el); burst(p.x, p.y);
      act('dance', 1700, true);
      if (ch.pop) { setTimeout(() => { el.style.opacity = '0'; SFX.pop(); }, 500); }
      if (ch.swim) setTimeout(() => { if (!alive(c.tok)) return; SFX.splash(); anim(el.querySelector('.swimfish'), [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-170px) rotate(-25deg)', offset: 0.45 }, { transform: 'translateY(60px) rotate(30deg)', opacity: 0 }], { duration: 900, easing: 'ease-in-out', fill: 'forwards' }); }, 600);
      adapt(c, c.misses === 0);
      const done = c.i + 1, total = c.qs.length;
      flyStar(p.x, p.y, () => { setProgress(done, total); bumpJar(); });
      const lines = [], pr = pick(GENERIC.praise);
      if (ch.says) lines.push(ch.says);
      lines.push(pr);
      if (q.outro) lines.push(q.outro);
      await Speech.say(lines, who);
      if (!alive(c.tok)) return;
      await wait(350);
      c.i++; askQuestion(c);
    } else {
      /* no red X and no words to read: the thing shakes its head, the host thinks, then points */
      c.misses++;
      restart(el, 'wiggle'); SFX.soft();
      const right = q.choices.findIndex(x => x.correct);
      const lines = [];
      if (ch.says) lines.push(ch.says);
      if (q.kind === 'count') lines.push(c.L.prompts.countHint(q.item, ch.count));
      else if (q.kind !== 'size') lines.push(GENERIC.thats(ch.name, ch.name.id));
      if (c.misses >= 2) {
        const r = choiceEl(right); if (r) { r.classList.add('glow'); showPointer(r); }
        act('pointing', 0);
        lines.push(GENERIC.here);
      } else {
        act('think', 1200);
        lines.push(GENERIC.tryAgain, q.prompt);
      }
      await Speech.say(lines, who);
    }
  }

  async function onCount(k) {
    const c = cur; if (!c || c.locked) return;
    const q = c.q; if (q.kind !== 'along' || q.tapped[k]) return;
    q.tapped[k] = true; q.count++;
    clearTimeout(c.timer);
    const el = stage.querySelector(`[data-tap="cnt${k}"]`);
    restart(el, 'yay'); SFX.tick(q.count);
    const badge = el.querySelector('.badge');
    badge.innerHTML = `<circle cx="70" cy="-75" r="38" fill="#F25F8B" stroke="${INK}" stroke-width="5"/><text x="70" y="-61" text-anchor="middle" font-size="42" font-weight="900" fill="#fff" font-family="sans-serif">${q.count}</text>`;
    const p = centerOf(el); burst(p.x, p.y, 10, false);
    if (q.count >= q.n) {
      c.locked = true;
      adapt(c, true);
      const done = c.L.prompts.alongDone(q.item, q.n);
      setCard(done);
      const p2 = centerOf(el); act('dance', 1700, true);
      flyStar(p2.x, p2.y, () => { setProgress(c.i + 1, c.qs.length); bumpJar(); });
      await Speech.say([SHARED.count[q.count - 1], done, pick(GENERIC.praise)], speakerFor(c));
      if (!alive(c.tok)) return;
      SFX.yay(); burst(900, 500);
      await wait(300);
      c.i++; askQuestion(c);
    } else {
      Speech.say(SHARED.count[q.count - 1], speakerFor(c));
      scheduleReprompt(c, q);
    }
  }

  function adapt(c, firstTry) {
    const id = c.id;
    if (firstTry) {
      c.streak++;
      if (c.streak >= 3) { progress.level[id] = Math.min(4, levelOf(id) + 1); c.streak = 0; }
    } else {
      c.streak = 0;
      if (c.misses >= 2) progress.level[id] = Math.max(2, levelOf(id) - 1);
    }
    progress['streak_' + id] = c.streak;
    saveProgress();
  }

  async function finishLocation(c) {
    const L = c.L;
    progress.stickers[c.id] = (progress.stickers[c.id] || 0) + 1; saveProgress();
    const layer = stage.querySelector('#choices');
    layer.innerHTML = `<g transform="translate(900 560)"><g class="it pop-in" data-tap="home">${hit(200)}
      <circle r="190" fill="#fff6c9" stroke="#F7C928" stroke-width="14"/>${item(A[L.sticker.art]())}</g></g>`;
    stage.querySelector('#labels').innerHTML = '';
    setCard(L.end[0]); setProgress(c.qs.length, c.qs.length);
    SFX.yay(); burst(900, 560); setTimeout(() => alive(c.tok) && burst(700, 400), 500); setTimeout(() => alive(c.tok) && burst(1100, 400), 900);
    bumpJar(); balloonParty(c.tok);
    act('dance', 2400, true);
    setTimeout(() => alive(c.tok) && act('waving', 0, true), 2500);
    await Speech.say([...L.end, GENERIC.sticker], L.guides[0]);
    if (!alive(c.tok)) return;
    await Speech.say(GENERIC.bye, L.guides[L.guides.length - 1]);
    if (!alive(c.tok)) return;
    await wait(2200);
    if (alive(c.tok)) mapScreen();
  }
  /* a full jar lets loose a bunch of balloons; Mari can pop them */
  const PARTY = ['#E8453C', '#F7C928', '#3A7BE0', '#4CB944', '#9B5DE5', '#F78FB3', '#F58A2A'];
  function balloonParty(tok) {
    for (let i = 0; i < 16; i++) {
      setTimeout(() => {
        if (!alive(tok)) return;
        const x = 120 + Math.random() * 1180, sway = 30 + Math.random() * 50, dur = 6500 + Math.random() * 3000;
        const g = svgEl(`<g transform="translate(${x.toFixed(0)} 1180)"><g class="bal it" data-tap="pop"><g transform="scale(.55)">${hit(110)}${A.balloon(PARTY[i % PARTY.length])}</g></g></g>`);
        const b = g.querySelector('.bal');
        const a = anim(b, [{ transform: 'translate(0px, 0px)' }, { transform: `translate(${sway}px, -500px)` }, { transform: `translate(${-sway}px, -1000px)` }, { transform: `translate(${sway / 2}px, -1500px)` }], { duration: dur, easing: 'linear', fill: 'forwards' });
        if (a) a.onfinish = () => g.remove(); else setTimeout(() => g.remove(), dur);
      }, i * 220);
    }
  }

  /* ---------- parent area ---------- */
  let holdTimer = null;
  function startHold(el) {
    el.classList.add('holding');
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => { el.classList.remove('holding'); openSettings(); }, 2000);
  }
  function endHold() { clearTimeout(holdTimer); stage.querySelectorAll('.holding').forEach(e => e.classList.remove('holding')); }

  function openSettings() {
    Speech.stop();
    const btn = (group, val, label) => `<button data-set="${group}" data-val="${val}" class="${String(settings[group]) === String(val) ? 'on' : ''}">${label}</button>`;
    overlay.innerHTML = `<div class="panel">
      <h2>Grown-ups</h2>
      <div class="row"><span>Language</span>${btn('lang', 'en', 'English')}${btn('lang', 'pt', 'Português')}${btn('lang', 'both', 'Both / Ambos')}</div>
      <div class="row"><span>Play time</span>${btn('limit', 0, 'No limit')}${btn('limit', 10, '10 min')}${btn('limit', 15, '15 min')}${btn('limit', 20, '20 min')}</div>
      <div class="row"><span>Voice speed</span>${btn('rate', 0.75, 'Slow')}${btn('rate', 0.9, 'Normal')}${btn('rate', 1, 'Fast')}</div>
      <div class="row"><span>Test voice</span><button data-act="test">Play a sample</button></div>
      <p class="note">Stickers earned: ${Object.values(progress.stickers).reduce((a, b) => a + b, 0)}. Choices per question adapt from 2 to 4.<br>
      Tip: on iPad, use Settings &gt; Accessibility &gt; Guided Access to keep Mari inside the game. For nicer voices, download an "Enhanced" English and Portuguese voice in Settings &gt; Accessibility &gt; Spoken Content &gt; Voices.</p>
      <div class="row"><button data-act="reset" class="danger">Reset progress</button><button data-act="close" class="primary">Back to the game</button></div>
    </div>`;
    overlay.classList.add('open');
  }
  overlay.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.set) {
      const g = b.dataset.set, v = b.dataset.val;
      settings[g] = g === 'lang' ? v : Number(v);
      saveSettings();
      if (g === 'limit') { sessionStart = Date.now(); bedtimeShown = false; }
      openSettings();
    } else if (b.dataset.act === 'test') {
      Speech.say(SHARED.welcome);
    } else if (b.dataset.act === 'reset') {
      if (b.dataset.confirm) { progress.stickers = {}; progress.level = {}; progress.visits = {}; Object.keys(progress).filter(k => k.startsWith('streak_')).forEach(k => delete progress[k]); saveProgress(); openSettings(); }
      else { b.dataset.confirm = '1'; b.textContent = 'Tap again to reset'; }
    } else if (b.dataset.act === 'close') {
      overlay.classList.remove('open'); overlay.innerHTML = '';
      sessionStart = bedtimeShown ? Date.now() : sessionStart; bedtimeShown = false;
      mapScreen();
    }
  });

  /* ---------- input ---------- */
  let lastTap = 0, lastKey = '';
  /* size the game to the real visible screen (iPad home-screen apps can report 100vh wrongly) */
  function fit() { stage.style.width = window.innerWidth + 'px'; stage.style.height = window.innerHeight + 'px'; }
  fit(); window.addEventListener('resize', fit); window.addEventListener('orientationchange', () => setTimeout(fit, 300));
  stage.addEventListener('pointerdown', e => {
    if (!e.isPrimary) return;
    e.preventDefault();
    audioInit();
    lastPt = svgPoint(e);
    const t = e.target.closest('[data-tap]');
    if (!t) { const p = svgPoint(e); burst(p.x, p.y, 8, false); SFX.sparkle(); return; }
    const key = t.dataset.tap;
    if (key === 'gear') return startHold(t);
    const now = Date.now(); if (key === lastKey && now - lastTap < 250) return; lastTap = now; lastKey = key;
    handleTap(key, t);
  });
  window.addEventListener('pointerup', endHold);
  window.addEventListener('pointercancel', endHold);
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('gesturestart', e => e.preventDefault());

  /* ---------- surprises: every scene has things that do something funny when tapped ---------- */
  let lastPt = null;
  const q = (el, sel) => el.querySelector(sel) || el;
  const rain = (x, y) => { for (let i = 0; i < 14; i++) { const g = svgEl(`<g transform="translate(${(x - 60 + Math.random() * 120).toFixed(0)} ${y + 20})"><path class="drop" d="M0 0 Q-6 10 0 14 Q6 10 0 0Z" fill="#7cc0ef"/></g>`); const a = anim(g.querySelector('.drop'), [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(240px)', opacity: 0 }], { duration: 700 + Math.random() * 300, delay: i * 50, easing: 'ease-in', fill: 'forwards' }); setTimeout(() => g.remove(), 1400); } };
  const zzz = (x, y) => { const g = svgEl(`<g transform="translate(${x} ${y})"><text class="z" font-size="34" font-weight="900" fill="#8c95a6" ${FONT}>z</text></g>`); anim(g.firstChild.firstChild, [{ transform: 'translate(0,0) scale(.6)', opacity: 1 }, { transform: 'translate(40px,-90px) scale(1.4)', opacity: 0 }], { duration: 1200, fill: 'forwards' }); setTimeout(() => g.remove(), 1300); };
  const SURPRISE = {
    cat(el, p) { SFX.meow(); anim(el, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.25,.82)' }, { transform: 'scale(.95,1.08)' }, { transform: 'scale(1,1)' }], { duration: 900 }, '50% 100%'); zzz(p.x + 20, p.y - 40); },
    curtains(el) { el.classList.toggle('open'); SFX.swoosh(); },
    clock(el) { SFX.ding(); anim(q(el, '.hands'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(720deg)' }], { duration: 1200 }); },
    drawing(el) { SFX.sparkle(); anim(el, [{ transform: 'rotate(0)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0)' }], { duration: 700 }, '50% 0%'); const p = centerOf(el); burst(p.x, p.y, 10, false); },
    plant(el) { SFX.boing(); anim(el, [{ transform: 'scale(1,1)' }, { transform: 'scale(.9,1.25)' }, { transform: 'scale(1.06,.94)' }, { transform: 'scale(1,1)' }], { duration: 800 }, '50% 100%'); },
    sun(el) { SFX.giggle(); anim(q(el, '.sunface'), [{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(180deg) scale(1.2)' }, { transform: 'rotate(360deg) scale(1)' }], { duration: 1000 }); },
    cloud(el, p) { SFX.splash(); anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.1,.9)' }, { transform: 'scale(1)' }], { duration: 500 }); rain(p.x, p.y); },
    windmill(el) { SFX.whirr(); el.classList.add('fast'); setTimeout(() => el.classList.remove('fast'), 2200); },
    barn(el) { SFX.dingdong(); el.classList.add('open'); setTimeout(() => el.classList.remove('open'), 2400); },
    hay(el) { SFX.giggle(); anim(q(el, '.mouse'), [{ transform: 'translateY(40px)' }, { transform: 'translateY(-18px)', offset: 0.25 }, { transform: 'translateY(-18px)', offset: 0.75 }, { transform: 'translateY(40px)' }], { duration: 1800 }); },
    scarecrow(el) { SFX.boing(); anim(q(el, '.arms'), [{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg)' }, { transform: 'rotate(14deg)' }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(0)' }], { duration: 1000 }); },
    lamp(el) { SFX.tick(2); anim(q(el, '.lampsw'), [{ transform: 'rotate(0)' }, { transform: 'rotate(16deg)' }, { transform: 'rotate(-12deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(0)' }], { duration: 1600 }, '50% 0%'); },
    register(el, p) { SFX.ding(); anim(q(el, '.drawer'), [{ transform: 'translateY(0)' }, { transform: 'translateY(26px)', offset: 0.2 }, { transform: 'translateY(26px)', offset: 0.8 }, { transform: 'translateY(0)' }], { duration: 1400 }); burst(p.x, p.y - 30, 12, false); },
    door(el) { SFX.dingdong(); anim(q(el, '.bell'), [{ transform: 'rotate(0)' }, { transform: 'rotate(25deg)' }, { transform: 'rotate(-22deg)' }, { transform: 'rotate(14deg)' }, { transform: 'rotate(0)' }], { duration: 1000 }, '50% 0%'); },
    owl(el) { SFX.hoot(); anim(q(el, '.owleyes'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)', offset: 0.15 }, { transform: 'scaleY(1)', offset: 0.3 }, { transform: 'scaleY(1)' }], { duration: 900 }); anim(el, [{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg)' }, { transform: 'rotate(10deg)' }, { transform: 'rotate(0)' }], { duration: 1100 }, '50% 100%'); },
    fireflies(el, p) { SFX.sparkle(); for (let i = 0; i < 9; i++) { const g = svgEl(`<g transform="translate(${p.x} ${p.y - 30})"><g class="ff"><circle r="12" fill="#fff39a" opacity=".45"/><circle r="5" fill="#fffbd0"/></g></g>`); const dx = (Math.random() - 0.5) * 700, dy = -50 - Math.random() * 260; anim(g.querySelector('.ff'), [{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${dx / 2}px, ${dy}px)`, opacity: 1 }, { transform: `translate(${dx}px, ${dy / 2}px)`, opacity: 0 }], { duration: 2600 + i * 120, easing: 'ease-out', fill: 'forwards' }); setTimeout(() => g.remove(), 3200); } },
    book(el) { SFX.pop(); anim(q(el, '.popbook'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-40px) rotate(-8deg)' }, { transform: 'translateY(0)' }], { duration: 800 }); },
    flamp(el) { SFX.tick(1); el.classList.toggle('off'); },
    kite(el) { SFX.swoosh(); anim(q(el, '.kitebob'), [{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 1100 }); },
    swing(el) { SFX.giggle(); el.querySelectorAll('.swing').forEach((s, i) => anim(s, [{ transform: 'rotate(0)' }, { transform: 'rotate(28deg)' }, { transform: 'rotate(-24deg)' }, { transform: 'rotate(16deg)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(0)' }], { duration: 2200, delay: i * 150 }, '50% 0%')); },
    palm(el) { SFX.boing(); anim(q(el, '.coco'), [{ transform: 'translateY(0)' }, { transform: 'translateY(250px)', offset: 0.4 }, { transform: 'translateY(230px)', offset: 0.5 }, { transform: 'translateY(250px)', offset: 0.6 }, { transform: 'translateY(250px)', offset: 0.85 }, { transform: 'translateY(0)', opacity: 0 }], { duration: 2400, easing: 'ease-in' }); },
    gull(el) { SFX.tweet(); anim(q(el, '.gullfly'), [{ transform: 'translate(0,0)' }, { transform: 'translate(260px,-90px)', offset: 0.5 }, { transform: 'translate(0,0)' }], { duration: 2200, easing: 'ease-in-out' }); },
    castle(el) { SFX.sparkle(); anim(q(el, '.flag'), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(-1)' }, { transform: 'scaleX(1)' }, { transform: 'scaleX(-1)' }, { transform: 'scaleX(1)' }], { duration: 1000 }, '0% 50%'); const p = centerOf(el); burst(p.x, p.y, 10, false); },
    rod(el) { SFX.splash(); anim(q(el, '.bobber'), [{ transform: 'translateY(0)' }, { transform: 'translateY(16px)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(10px)' }, { transform: 'translateY(0)' }], { duration: 1200 }); const p = centerOf(q(el, '.bobber')); burst(p.x, p.y, 8, false); },
    lily(el) { SFX.ribbit(); anim(q(el, '.frogj'), [{ transform: 'translate(0,0)' }, { transform: 'translate(-40px,-110px) rotate(-15deg)', offset: 0.45 }, { transform: 'translate(-80px,0)', offset: 0.7 }, { transform: 'translate(-80px,0)', offset: 0.8 }, { transform: 'translate(0,0)' }], { duration: 1800, easing: 'ease-in-out' }); },
    duck(el) { SFX.quack(); anim(q(el, '.swim'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-220px)', offset: 0.45 }, { transform: 'translateX(-220px) scaleX(-1)', offset: 0.5 }, { transform: 'translateX(0) scaleX(-1)', offset: 0.95 }, { transform: 'translateX(0)' }], { duration: 2600 }); },
    flowers(el) { SFX.sparkle(); el.querySelectorAll('.fl').forEach((f, i) => anim(f, [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 500, delay: i * 50 }, '50% 100%')); },
    appletree(el) { SFX.boing(); anim(el, [{ transform: 'rotate(0)' }, { transform: 'rotate(-3deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(0)' }], { duration: 600 }, '50% 100%'); anim(q(el, '.fallapple'), [{ transform: 'translateY(0)' }, { transform: 'translateY(190px)', offset: 0.25, easing: 'ease-out' }, { transform: 'translateY(160px)', offset: 0.33 }, { transform: 'translateY(190px)', offset: 0.42 }, { transform: 'translateY(190px)', offset: 0.85 }, { transform: 'translateY(0)', opacity: 0 }], { duration: 3200 }); },
    birdhouse(el) { SFX.tweet(); anim(q(el, '.bird'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-36px)', offset: 0.2 }, { transform: 'translateX(-36px) translateY(-6px)', offset: 0.5 }, { transform: 'translateX(-36px)', offset: 0.8 }, { transform: 'translateX(0)' }], { duration: 1600 }); },
    can(el, p) { SFX.splash(); anim(q(el, '.tip'), [{ transform: 'rotate(0)' }, { transform: 'rotate(-30deg)', offset: 0.3 }, { transform: 'rotate(-30deg)', offset: 0.7 }, { transform: 'rotate(0)' }], { duration: 1400 }, '30% 90%'); rain(p.x - 110, p.y - 20); },
    mushroom(el) { SFX.boing(); anim(q(el, '.squish'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.3,.7)' }, { transform: 'scale(.85,1.2) translateY(-30px)' }, { transform: 'scale(1,1)' }], { duration: 700 }, '50% 100%'); },
    boat(el) { SFX.toot(); anim(el, [{ transform: 'rotate(0)' }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(0)' }], { duration: 1000 }, '50% 100%'); },
    sea(el, p) { SFX.splash(); const g = svgEl(`<g transform="translate(${p.x} ${p.y})"><g class="fish"><ellipse rx="26" ry="14" fill="#F58A2A" stroke="#b35d14" stroke-width="3"/><path d="M22 0 L42 -14 L42 14Z" fill="#F58A2A" stroke="#b35d14" stroke-width="3"/><circle cx="-12" cy="-3" r="3.5" fill="${INK}"/></g></g>`); anim(g.querySelector('.fish'), [{ transform: 'translate(0,0) rotate(30deg)', opacity: 0 }, { transform: 'translate(-40px,-90px) rotate(-10deg)', opacity: 1, offset: 0.4 }, { transform: 'translate(-80px,0) rotate(-50deg)', opacity: 0 }], { duration: 1000, fill: 'forwards' }); burst(p.x, p.y, 8, false); setTimeout(() => g.remove(), 1100); },
  };

  async function handleTap(key, el) {
    if (key === 'start') {
      Speech.unlock(); SFX.yay();
      mapScreen(true);
      return;
    }
    if (key.startsWith('loc:')) {
      const id = key.slice(4);
      const tok = sceneTok;
      if (walking) return;
      SFX.pop();
      const p = centerOf(el); burst(p.x, p.y, 14, false);
      stage.querySelectorAll(`.bldg[data-tap="loc:${id}"]`).forEach(x => restart(x, 'yay'));
      await walkTo(id);
      SFX.whoosh();
      setTimeout(() => { if (alive(tok)) playLocation(id); }, 150);
      return;
    }
    if (key === 'home') { SFX.pop(); return mapScreen(); }
    if (key === 'skip') { if (cur) { cur.skipped = true; Speech.stop(); act('waving', 1, true); SFX.whoosh(); skipIntro(cur); } return; }
    if (key === 'repeat') {
      restart(el, 'yay'); SFX.pop();
      if (cur && cur.q && !cur.locked) { stage.querySelectorAll('#choices .choice').forEach(x => restart(x, 'wiggle')); Speech.say(cur.q.prompt, speakerFor(cur)); scheduleReprompt(cur, cur.q); }
      return;
    }
    if (key === 'book') { SFX.sparkle(); return stickerScreen(); }
    if (key === 'fun') { restart(el, 'wiggle'); funSfx(); const p = centerOf(el); burst(p.x, p.y, 8, false); return; }
    if (key === 'guide:mari') { restart(el, 'yay'); SFX.giggle(); return; }
    if (key.startsWith('guide:')) {
      restart(el, 'yay'); SFX.boing();
      if (!cur) Speech.say(pick(GENERIC.guideTap), key.slice(6));
      return;
    }
    if (key.startsWith('sp:')) { const f = SURPRISE[key.slice(3)]; if (f && !el.dataset.busy) { el.dataset.busy = '1'; setTimeout(() => delete el.dataset.busy, 900); f(el, lastPt || centerOf(el)); } return; }
    if (key === 'pop') { const p = centerOf(el); burst(p.x, p.y, 16, false); SFX.pop(); const g = el.parentNode; if (g) g.remove(); return; }
    if (key.startsWith('stk:')) {
      const id = key.slice(4); restart(el, 'wiggle'); SFX.sparkle();
      Speech.say(LOCATIONS[id].name);
      return;
    }
    if (key.startsWith('cnt')) return onCount(Number(key.slice(3)));
    if (key.startsWith('c')) return onChoice(Number(key.slice(1)));
  }

  /* expose a tiny API for testing */
  window.MW = { ask: askQuestion, mapScreen, playLocation, stickerScreen, titleScreen, settings, progress, ROUNDS, Speech, state: () => cur };
  titleScreen();
})();
