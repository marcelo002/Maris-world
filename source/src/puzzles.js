/* Mari's World: Maxi's Puzzle Tent. Six picture games that work with the sound all the way down,
   plus a second page of eight hand-eye games (handeye.js) and a third of eight more puzzles (brainy.js).
   No question is ever spoken: a little hand shows what to do, at the start and whenever she pauses.
   Each game has its own level (1 to 5) that goes up when she plays a clean game. */
(function (G) {
  G.MW_PUZZLES = h => {
    const { D, A, stage, progress, saveProgress, wait, rnd, pick, pickN, shuffle, SFX, Speech, hit, newScene, alive, homeBtn, guideSvg, burst, restart, anim, svgEl, centerOf, setProgress, bumpJar, flyStar, act, balloonParty, Stickers, sil, INK } = h;
    const { COLORS, GENERIC, LOCATIONS } = D, C = Object.values(COLORS).map(c => c.hex);
    const at = (x, y, s, inner, attrs = '') => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" ${attrs}>${inner}</g>`;
    const still = html => html.replace(/ class="[^"]*"/g, ''); /* copies must not wiggle on their own */
    const CX = 820; /* middle of the play area; Maxi stands on the left */
    const FRUIT = ['apple', 'banana', 'orange', 'strawberry', 'pear', 'watermelon'];
    const FARM = ['cow', 'pig', 'sheep', 'chick', 'horse', 'dog', 'cat', 'duck'];
    const SEA = ['starfish', 'crab', 'turtle', 'whale', 'fish'];
    const GO = ['car', 'train', 'rocket', 'sailboat'];
    const BUGS = ['butterfly', 'ladybug', 'bee', 'snail'];
    const art = (id, c) => still(c ? A[id](c) : A[id]());
    /* these look different when they face the other way */
    const SIDED = ['snail', 'fish', 'car', 'whale', 'turtle', 'dino', 'unicorn', 'bee', 'duck'];

    /* ---------- one game: three rounds ---------- */
    const TOP = 5;
    const raw = g => Math.min(TOP, Math.max(1, progress.level['p_' + g] || 2));
    const levelOf = g => h.clampLevel(raw(g), TOP);
    let S = null, idle = null;
    const live = s => s === S && alive(s.tok);
    /* the hand: taps on one spot, or drags from one spot to another. Never blocks her fingers. */
    function hand(s) { const d = s.demo && s.demo(); if (d && live(s)) showHand(d); }
    function showHand(d) {
      const old = stage.querySelector('.demo'); if (old) old.remove();
      const a = d[0], b = d[d.length - 1] !== a && d[d.length - 1];
      const g = svgEl(`<g class="demo" transform="translate(${a[0]} ${a[1]})"><g class="hd" style="opacity:0"><circle class="tapring" r="44" fill="#fff" opacity=".55"/><path d="M-12 4 Q-14 -8 -4 -10 Q6 -10 8 2 L12 34 Q24 26 34 32 Q46 34 48 44 Q60 46 60 60 L58 86 Q54 112 26 112 Q2 112 -10 92 L-34 62 Q-42 48 -28 44 Q-18 44 -6 56Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g></g>`);
      const hd = g.querySelector('.hd'), dx = b ? b[0] - a[0] : 0, dy = b ? b[1] - a[1] : 0;
      const T = (x, y, k = 1) => `translate(${x}px, ${y}px) scale(${k})`;
      const go = d.slice(1, -1).map((p, i) => ({ transform: T(p[0] - a[0], p[1] - a[1], 0.88), opacity: 1, offset: 0.2 + (0.6 * (i + 1)) / (d.length - 1) }));
      const an = d.length > 2 /* along a path */
        ? hd.animate([{ transform: T(30, 40), opacity: 0 }, { transform: T(0, 0), opacity: 1, offset: 0.12 }, { transform: T(0, 0, 0.88), opacity: 1, offset: 0.2 }, ...go, { transform: T(dx, dy, 0.88), opacity: 1, offset: 0.8 }, { transform: T(dx, dy), opacity: 1, offset: 0.88 }, { transform: T(dx + 30, dy + 40), opacity: 0 }], { duration: Math.min(6000, 1500 + d.length * 190), iterations: 2 })
        : b
        ? hd.animate([{ transform: T(30, 40), opacity: 0 }, { transform: T(0, 0), opacity: 1, offset: 0.15 }, { transform: T(0, 0, 0.88), opacity: 1, offset: 0.25 }, { transform: T(dx, dy, 0.88), opacity: 1, offset: 0.75 }, { transform: T(dx, dy), opacity: 1, offset: 0.85 }, { transform: T(dx + 30, dy + 40), opacity: 0 }], { duration: 2300, iterations: 2, easing: 'ease-in-out' })
        : hd.animate([{ transform: T(40, 50), opacity: 0 }, { transform: T(0, 0), opacity: 1, offset: 0.3 }, { transform: T(0, 0, 0.8), opacity: 1, offset: 0.5 }, { transform: T(0, 0), opacity: 1, offset: 0.7 }, { transform: T(40, 50), opacity: 0 }], { duration: 1500, iterations: 2 });
      an.onfinish = () => g.remove();
    }
    function touch(s) { clearTimeout(idle); const d = stage.querySelector('.demo'); if (d) d.remove(); idle = setTimeout(() => { if (live(s) && !s.locked) { hand(s); touchLater(s); } }, 8000); }
    const touchLater = s => { clearTimeout(idle); idle = setTimeout(() => { if (live(s) && !s.locked) { hand(s); touchLater(s); } }, 11000); };

    function play(gid) {
      if (h.timeIsUp()) return h.bedtimeScreen();
      const tok = newScene(`${h.BACKGROUNDS.tent()}${guideSvg('maxi', 135, 975, 0.95, false)}<g id="pz"></g>${homeBtn()}<g id="prog" transform="translate(1318 92)"></g>`, h.BG_EDGE.tent);
      S = { gid, tok, i: 0, clean: 0, lvl: levelOf(gid) };
      setProgress(0, 3);
      const s = S;
      h.setTap((k, el) => { if (!live(s)) return; touch(s); if (!s.locked && s.tap) s.tap(k, el); });
      round(s);
    }
    function round(s) {
      s.locked = false; s.miss = 0; s.allow = 0; s.demoAt = 0; s.tap = null; s.demo = null; h.setDrag(null);
      stage.querySelector('#pz').innerHTML = '';
      GAMES[s.gid].build(s, stage.querySelector('#pz'));
      SFX.whoosh();
      setTimeout(() => stage.querySelectorAll('#pz .pop-in').forEach(e => e.classList.remove('pop-in')), 1000);
      if (s.i === 0) setTimeout(() => { if (live(s) && !s.locked && !s.touched) hand(s); }, s.demoAt || 1000);
      touchLater(s);
    }
    function miss(s, el) { s.miss++; SFX.soft(); if (el) restart(el, 'wiggle'); act('think', 1100); }
    async function solved(s, x, y) {
      s.locked = true; clearTimeout(idle); s.i++;
      if (s.miss <= (s.allow || 0)) s.clean++;
      act('dance', 1700); SFX.yay(); burst(x, y);
      const n = s.i; flyStar(x, y, () => { if (live(s)) { setProgress(n, 3); bumpJar(); } });
      Speech.say(pick(GENERIC.praise), 'maxi');
      await wait(1900);
      if (!live(s)) return;
      if (s.i < 3) return round(s);
      /* all three clean: up a level. None clean: down one. */
      const lv = raw(s.gid);
      progress.level['p_' + s.gid] = s.clean >= 2 ? Math.min(TOP, lv + 1) : s.clean === 0 ? Math.max(1, lv - 1) : lv;
      progress.stickers.tent = (progress.stickers.tent || 0) + 1;
      saveProgress();
      stage.querySelector('#pz').innerHTML = '';
      balloonParty(s.tok); SFX.yay();
      Speech.say([...LOCATIONS.tent.end, D.SHARED.pickSticker], 'maxi');
      await Stickers.reward('tent', s.tok, CX, 440);
      if (live(s)) Speech.say(GENERIC.sticker, 'maxi');
    }

    /* ---------- dragging pieces to homes ----------
       pieces: {html, x, y, s, home, w}   homes: {x, y, r, s, key}   A piece fits when keys match. */
    function dragBoard(s, root, pieces, homes, o = {}) {
      root.insertAdjacentHTML('beforeend', pieces.map((p, i) => at(p.x, p.y, p.s, `<g class="it pop-in" style="animation-delay:${i * 0.06}s${o.zero ? ';transform-box:view-box;transform-origin:0 0' : ''}">${o.noHit ? '' : hit(100)}${p.html}</g>`, `data-drag="${i}"`)).join(''));
      const els = [...root.querySelectorAll('[data-drag]')];
      const put = (i, x, y, k) => els[i].setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})`);
      let left = pieces.length;
      const wrongs = {};
      s.demo = () => { const i = pieces.findIndex(p => !p.done); if (i < 0) return null; const p = pieces[i], t = homes.find(q => q.key === p.key && !q.full); return t && [[p.x, p.y], [t.x, t.y]]; };
      h.setDrag((el, p0) => {
        const i = +el.dataset.drag, p = pieces[i];
        if (!live(s) || s.locked || p.done || p.busy) return null;
        s.touched = true; touch(s);
        els[i].parentNode.appendChild(els[i]); SFX.pop();
        const dx = p.x - p0.x, dy = p.y - p0.y, k = p.lift || p.s * 1.12;
        put(i, p.x, p.y, k);
        return {
          move(q) { p.cx = q.x + dx; p.cy = q.y + dy; put(i, p.cx, p.cy, k); },
          end(q, moved) {
            touch(s);
            if (!moved) { put(i, p.x, p.y, p.s); return restart(els[i].firstChild, 'yay'); }
            const open = homes.filter(t => !t.full).map(t => [Math.hypot(t.x - p.cx, (t.y - p.cy) * (t.ry || 1)), t]).sort((a, b) => a[0] - b[0]);
            /* loose: homes sit close together, so its own home wins when it is near enough */
            const near = (o.loose && open.find(q => q[1].key === p.key && q[0] < q[1].r)) || open[0];
            if (near && near[0] < near[1].r && near[1].key === p.key) {
              const t = near[1]; p.done = true; left--;
              if (o.drop) o.drop(p, t, els[i], put, i); else { t.full = true; put(i, t.x, t.y, t.s); }
              if (t.el) t.el.classList.remove('glow');
              restart(els[i].firstChild, 'yay'); SFX.ding(); burst(t.x, t.y, 12, false);
              if (!left) solved(s, t.x, t.y);
              return;
            }
            /* not there: it slides back, and after two tries the right home lights up */
            if (near && near[0] < near[1].r) {
              miss(s, els[i].firstChild); wrongs[i] = (wrongs[i] || 0) + 1;
              if (wrongs[i] >= 2) { const t = homes.find(x => x.key === p.key && !x.full); if (t && t.el) t.el.classList.add('glow'); }
            } else SFX.soft();
            p.busy = true; let n = 0; const fx = p.cx, fy = p.cy;
            const step = () => { n++; const e = 1 - Math.pow(1 - n / 12, 3); put(i, fx + (p.x - fx) * e, fy + (p.y - fy) * e, p.s); if (n < 12) requestAnimationFrame(step); else p.busy = false; };
            requestAnimationFrame(step);
          },
        };
      });
    }
    const row = (n, y, gap, cx = CX) => Array.from({ length: n }, (_, i) => [cx + (i - (n - 1) / 2) * gap, y]);
    const card = (w, hh, fill = '#fff', extra = '') => `<rect x="${-w / 2}" y="${-hh / 2 + 7}" width="${w}" height="${hh}" rx="26" fill="#2a1640" opacity=".16"/><rect x="${-w / 2}" y="${-hh / 2}" width="${w}" height="${hh}" rx="26" fill="${fill}" ${extra}/>`;
    const glow = `<circle class="glowc" r="118" fill="#fff59d"/>`;

    /* jigsaw pictures, drawn fresh every time */
    const person = id => still(A.person(D.GUIDES[id].look));
    const PICTURES = {
      animals: () => {
        const star = pickN(['dino', 'unicorn', 'cow', 'cat', 'pig', 'robot', 'horse', 'dog', 'turtle'], 2), sky = pick([['#bfe9ff', '#8fd062'], ['#ffe3c2', '#f3cf86'], ['#e6d6ff', '#a6d98a']]), small = pickN(['butterfly', 'star', 'heart', 'balloon', 'moon', 'planet', 'flower', 'icecream'], 3);
        return `<rect width="600" height="450" fill="${sky[0]}"/>${at(100, 85, 0.7, art('sun'))}<path d="M0 290 Q150 240 320 280 Q470 230 600 270 L600 450 L0 450Z" fill="${sky[1]}"/>
          ${at(300, 90, 0.55, art(small[0]))}${at(500, 95, 0.62, art(small[1]))}${at(180, 290, 1.3, art(star[0]))}${at(440, 300, 1.15, art(star[1]))}${at(560, 400, 0.4, art(small[2]))}${at(50, 400, 0.45, art('flower'))}${at(310, 410, 0.35, art('mushroom'))}`;
      },
      family: () => {
        const [a, b] = pickN(['mommy', 'daddy', 'nana', 'papa', 'gail', 'spera', 'mimi', 'grandpa', 'paulo', 'aimee'], 2), kids = shuffle(['mari', 'maxi']);
        return `<rect width="600" height="450" fill="#bfe9ff"/>${at(300, 75, 0.62, art('heart'))}${at(195, 60, 0.4, art('cloud'))}${at(420, 60, 0.4, art('cloud'))}<path d="M0 300 Q150 260 320 290 Q470 250 600 285 L600 450 L0 450Z" fill="#8fd062"/>
          ${at(95, 425, 0.98, person(a))}${at(505, 425, 0.98, person(b))}${at(235, 430, 1, person(kids[0]))}${at(370, 430, 1, person(kids[1]))}`;
      },
      sea: () => {
        const [a, b] = pickN(C, 2);
        return `<rect width="600" height="450" fill="#7cc8f2"/><path d="M0 0 L600 0 L600 60 Q560 80 520 60 T440 60 T360 60 T280 60 T200 60 T120 60 T40 60 L0 70Z" fill="#d8f2ff"/><path d="M0 380 Q150 340 320 375 Q470 345 600 370 L600 450 L0 450Z" fill="#f3d9a0"/>
          ${at(180, 190, 1.35, art('whale'))}${at(460, 150, 0.85, art('fish', a))}${at(500, 285, 0.8, art('turtle'))}${at(330, 320, 0.7, art('fish', b))}${at(110, 385, 0.6, art('crab'))}${at(430, 400, 0.5, art('starfish'))}${[[330, 90, 12], [350, 130, 8], [60, 300, 12], [80, 265, 8], [570, 200, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7"/>`).join('')}`;
      },
      space: () => `<rect width="600" height="450" fill="#39327a"/>${[[40, 50], [150, 190], [250, 40], [390, 180], [560, 60], [570, 250], [60, 290], [330, 300], [460, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".85"/>`).join('')}<path d="M0 370 Q300 300 600 370 L600 450 L0 450Z" fill="#b9a5e8"/>
          ${at(95, 110, 0.75, art('moon'))}${at(490, 125, 0.95, art('planet'))}${at(290, 180, 1.35, art('rocket'))}${at(120, 335, 1, art('alien'))}${at(475, 335, 1.05, art('robot'))}${at(300, 385, 0.45, art('star'))}`,
    };

    const GAMES = {
      /* ---------- find the pairs ---------- */
      memory: {
        icon: () => at(-42, 0, 0.62, card(140, 176, '#F25F8B') + at(0, 0, 0.6, art('star'))) + at(46, 10, 0.62, card(140, 176) + at(0, 0, 0.62, art('cat'))),
        build(s, root) {
          const pairs = Math.min([2, 2, 3, 4, 5, 6][s.lvl] + (s.i === 2 ? 1 : 0), 6), n = pairs * 2;
          /* top level: cards that look alike on purpose (same fish, other colours) */
          const faces = s.lvl >= 5 ? shuffle(C).slice(0, pairs).map(c => art('fish', c)) : pickN([...FARM, ...FRUIT, ...BUGS, ...GO, 'dino', 'unicorn', 'robot'], pairs).map(k => art(k));
          const deck = shuffle(faces.flatMap((_, i) => [i, i]));
          const cols = { 4: 2, 6: 3, 8: 4, 10: 5, 12: 4 }[n], rows = Math.ceil(n / cols), k = Math.min(1.25, 1040 / (cols * 172), 740 / (rows * 214));
          root.innerHTML = deck.map((f, i) => at(CX + ((i % cols) - (cols - 1) / 2) * 172 * k, 545 + (Math.floor(i / cols) - (rows - 1) / 2) * 214 * k, k,
            `<g class="it pop-in" data-tap="x:${i}" style="animation-delay:${i * 0.04}s"><g class="back">${card(152, 192, '#F25F8B')}<rect x="-62" y="-82" width="124" height="164" rx="18" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 10" opacity=".8"/>${at(0, 0, 0.5, art('star'))}</g><g class="front" style="display:none">${card(152, 192)}${at(0, 0, 0.66, faces[f])}</g></g>`)).join('');
          const els = [...root.querySelectorAll('[data-tap]')], open = deck.map(() => false), seen = new Set();
          let first = null, busy = true, left = pairs;
          const show = (i, up) => { els[i].querySelector('.front').style.display = up ? '' : 'none'; els[i].querySelector('.back').style.display = up ? 'none' : ''; };
          const flip = (i, up) => { open[i] = up; const a = anim(els[i], [{ transform: 'scaleX(1)' }, { transform: 'scaleX(.05)' }], { duration: 130 }); setTimeout(() => { show(i, up); anim(els[i], [{ transform: 'scaleX(.05)' }, { transform: 'scaleX(1)' }], { duration: 150 }); }, 125); };
          /* a quick peek at the start, shorter as she gets better */
          const peek = [0, 2200, 1900, 1500, 1100, 900][s.lvl];
          setTimeout(() => { if (live(s)) deck.forEach((_, i) => flip(i, true)); }, 700);
          setTimeout(() => { if (live(s)) { deck.forEach((_, i) => flip(i, false)); setTimeout(() => { busy = false; }, 320); } }, 700 + peek);
          s.demoAt = 1500 + peek; s.allow = Math.ceil(pairs / 2);
          s.demo = () => { const i = open.findIndex((o, j) => !o && j !== first); const m = i >= 0 && els[i].parentNode.getAttribute('transform').match(/-?[\d.]+/g); return m && [[+m[0], +m[1]]]; };
          s.tap = async (k) => {
            const i = +k; if (busy || open[i]) return;
            s.touched = true; flip(i, true); SFX.pop();
            if (first === null) { first = i; return; }
            const a = first; first = null; busy = true;
            await wait(480); if (!live(s)) return;
            if (deck[a] === deck[i]) {
              left--; [a, i].forEach(x => restart(els[x], 'yay')); SFX.ding(); const p = centerOf(els[i]); burst(p.x, p.y, 14, false); busy = false;
              if (!left) solved(s, p.x, p.y);
            } else {
              /* only counts as a slip if she had already seen where the match was */
              if (seen.has(deck[a]) || seen.has(deck[i])) s.miss++;
              seen.add(deck[a]); seen.add(deck[i]);
              [a, i].forEach(x => restart(els[x], 'wiggle')); await wait(750); if (!live(s)) return;
              flip(a, false); flip(i, false); SFX.soft(); await wait(280); busy = false;
            }
          };
        },
      },

      /* ---------- drag each thing onto its shadow ---------- */
      shadows: {
        icon: () => at(-38, -8, 0.62, sil(art('dino'))) + at(44, 14, 0.62, art('dino')),
        build(s, root) {
          const n = [2, 3, 4, 5, 6, 6][s.lvl], pools = s.lvl >= 4 ? [FARM, [...SEA, 'duck', 'snail'], [...FRUIT, 'icecream'], [...GO, 'planet', 'robot', 'alien']] : [[...FARM, ...FRUIT, ...GO, ...BUGS, 'dino', 'unicorn', 'whale', 'turtle', 'crown', 'icecream']];
          const ids = pickN(pick(pools), n), gap = Math.min(290, 1090 / n), k = Math.min(1.05, gap / 215);
          /* top level: some shadows are turned around */
          const turn = ids.map(() => (s.lvl >= 5 ? pick([0, 90, 180]) : 0));
          const homes = row(n, 360, gap).map(([x, y], i) => ({ x, y, s: k, r: Math.max(110, gap * 0.55), key: ids[i] }));
          root.innerHTML = homes.map((t, i) => at(t.x, t.y, k, `<g class="slot">${glow}<g transform="rotate(${turn[i]})">${sil(art(ids[i]))}</g></g>`)).join('');
          root.querySelectorAll('.slot').forEach((e, i) => { homes[i].el = e; });
          const order = shuffle(ids);
          dragBoard(s, root, row(n, 740, gap).map(([x, y], i) => ({ x, y, s: k * 0.95, key: order[i], html: art(order[i]) })), homes, {
            drop(p, t, el, put, i) { t.full = true; put(i, t.x, t.y, t.s); const r = turn[ids.indexOf(p.key)]; if (r) { const inner = el.firstChild; inner.innerHTML = `<g transform="rotate(${r})">${inner.innerHTML}</g>`; } t.el.style.opacity = 0; },
          });
        },
      },

      /* ---------- what comes next in the row? ---------- */
      pattern: {
        icon: () => [['#E8453C', -66], ['#3A7BE0', -14], ['#E8453C', 38]].map(([c, x]) => at(x, 0, 0.26, art('circle', c))).join('') + `<circle cx="86" r="22" fill="none" stroke="#8a8096" stroke-width="5" stroke-dasharray="9 7"/>`,
        build(s, root) {
          const kinds = [null, ['AB'], ['AB', 'AAB'], ['AAB', 'ABB', 'ABC'], ['ABC', 'AABB', 'ABCB'], ['ABCD', 'ABAC', 'AABC']][s.lvl], pat = pick(kinds);
          const len = { 2: 6, 3: 7, 4: 8 }[pat.length], letters = [...new Set(pat)];
          const mix = rnd(2) || s.lvl >= 5; /* the same thing in other colours, or different things */
          const things = mix ? pickN(C, 5) : pickN([...FARM, ...FRUIT, ...BUGS, ...GO], 5);
          const base = pick(['fish', 'balloon', 'star', 'heart', 'cup', 'hat']), draw = t => (mix ? at(0, base === 'balloon' ? -22 : 0, base === 'balloon' ? 0.8 : 1, art(base, t)) : art(t));
          const seq = Array.from({ length: len }, (_, i) => things[letters.indexOf(pat[i % pat.length])]);
          const hole = s.lvl >= 4 ? len - 1 - rnd(3) : len - 1, right = seq[hole];
          const opts = shuffle([right, ...shuffle([...new Set([...letters.map((_, i) => things[i]), ...things])].filter(x => x !== right)).sort((a, b) => (seq.includes(b) ? 1 : 0) - (seq.includes(a) ? 1 : 0)).slice(0, [1, 1, 2, 2, 3, 3][s.lvl])]);
          const gap = Math.min(170, 1080 / len), k = gap / 225, pos = row(len, 370, gap);
          root.innerHTML = at(CX, 370, 1, card(gap * len + 40, 210, '#fff')) + pos.map(([x, y], i) => at(x, y, k, i === hole ? `<rect x="-98" y="-98" width="196" height="196" rx="34" fill="#f4effb" stroke="#9B5DE5" stroke-width="10" stroke-dasharray="24 18"/><g class="hole it"></g>` : `<g class="pop-in it" style="animation-delay:${i * 0.12}s">${draw(seq[i])}</g>`)).join('') +
            row(opts.length, 700, 250).map(([x, y], i) => at(x, y, 1, `<g class="it pop-in" data-tap="x:${i}" style="animation-delay:${0.9 + i * 0.1}s">${hit(115)}<circle r="112" cy="7" fill="#2a1640" opacity=".14"/><circle r="112" fill="#fff"/>${glow}${at(0, 0, 0.8, draw(opts[i]))}</g>`)).join('');
          const spots = row(opts.length, 700, 250); s.demoAt = 2200;
          /* the hand only shows that these can be tapped; the answer lights up after two slips */
          s.demo = () => [spots[0], pos[hole]];
          s.tap = (i, el) => {
            s.touched = true;
            if (opts[+i] !== right) { miss(s, el); if (s.miss >= 2) root.querySelector(`[data-tap="x:${opts.indexOf(right)}"]`).classList.add('glow'); return; }
            s.locked = true; el.style.opacity = 0; const g = root.querySelector('.hole'); g.innerHTML = draw(right); restart(g, 'yay');
            /* run along the row so she sees the pattern */
            root.querySelectorAll('.it:not([data-tap])').forEach((e, j) => setTimeout(() => live(s) && restart(e, 'yay'), j * 90));
            solved(s, pos[hole][0], pos[hole][1]);
          };
        },
      },

      /* ---------- jigsaw ---------- */
      jigsaw: {
        icon: () => at(-6, 4, 0.78, art('puzzle')),
        build(s, root) {
          const [cols, rows] = [null, [2, 2], [3, 2], [3, 3], [4, 3], [5, 3]][s.lvl], W = 600, H = 450, pw = W / cols, ph = H / rows, X0 = 320, Y0 = 190, n = cols * rows;
          s.pics = s.pics || shuffle(Object.keys(PICTURES));
          const picture = PICTURES[s.pics[s.i % s.pics.length]](W, H);
          /* real jigsaw edges: every inside edge has a knob that goes one way or the other */
          const m = Math.min(pw, ph), way = {}, side = k => (way[k] = way[k] || (rnd(2) ? 1 : -1));
          const edge = (x1, y1, x2, y2, d) => {
            if (!d) return `L${x2} ${y2}`;
            const flat = y1 === y2, f = Math.sign(flat ? x2 - x1 : y2 - y1), c = flat ? (x1 + x2) / 2 : (y1 + y2) / 2;
            const q = (a, b) => (flat ? `${(c + f * a * m).toFixed(1)} ${(y1 + d * b * m).toFixed(1)}` : `${(x1 + d * b * m).toFixed(1)} ${(c + f * a * m).toFixed(1)}`);
            return `L${q(-0.09, 0)} C${q(-0.05, 0.06)} ${q(-0.17, 0.07)} ${q(-0.15, 0.15)} C${q(-0.12, 0.25)} ${q(0.12, 0.25)} ${q(0.15, 0.15)} C${q(0.17, 0.07)} ${q(0.05, 0.06)} ${q(0.09, 0)} L${x2} ${y2}`;
          };
          const outline = i => {
            const c = i % cols, r = Math.floor(i / cols), x = pw / 2, y = ph / 2;
            return `M${-x} ${-y} ${edge(-x, -y, x, -y, r && side(`h${r},${c}`))} ${edge(x, -y, x, y, c < cols - 1 && side(`v${r},${c + 1}`))} ${edge(x, y, -x, y, r < rows - 1 && side(`h${r + 1},${c}`))} ${edge(-x, y, -x, -y, c && side(`v${r},${c}`))}Z`;
          };
          const homes = Array.from({ length: n }, (_, i) => ({ x: X0 + ((i % cols) + 0.5) * pw, y: Y0 + (Math.floor(i / cols) + 0.5) * ph, s: 1, r: m * 0.62, key: i })), cuts = homes.map((_, i) => outline(i));
          root.innerHTML = `<defs><g id="pic"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${picture}</svg></g>${cuts.map((d, i) => `<clipPath id="jp${i}"><path d="${d}"/></clipPath>`).join('')}</defs><rect x="${X0 - 14}" y="${Y0 - 14}" width="${W + 28}" height="${H + 28}" rx="22" fill="#fff"/><rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="#ece8f4"/>
            <g transform="translate(${X0} ${Y0})" opacity="${[0, 0.35, 0.28, 0.2, 0.16, 0.1][s.lvl]}" pointer-events="none"><use href="#pic"/></g>
            ${cuts.map((d, i) => `<path class="slot" d="${d}" transform="translate(${homes[i].x} ${homes[i].y})" fill="none" stroke="#b9afc6" stroke-width="3" stroke-dasharray="10 8"/>`).join('')}`;
          const k = Math.min(1, 140 / pw, 112 / ph);
          const loose = shuffle([...[225, 365, 505, 645, 785].flatMap(y => [[1055, y], [1255, y]]), ...(n > 12 ? [345, 490, 635, 780, 915] : n > 10 ? [420, 760] : []).map(x => [x, 785])]);
          const free = n <= 6 ? shuffle([[1050, 270], [1250, 270], [1050, 450], [1250, 450], [1050, 630], [1250, 630]]) : loose;
          const piece = i => `<g clip-path="url(#jp${i})"><use href="#pic" x="${-((i % cols) + 0.5) * pw}" y="${-(Math.floor(i / cols) + 0.5) * ph}"/></g><path d="${cuts[i]}" fill="#fff" fill-opacity="0.001" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;
          s.allow = 1;
          dragBoard(s, root, shuffle(homes.map((_, i) => i)).map((i, j) => ({ x: free[j][0], y: free[j][1], s: k, lift: 1, key: i, html: piece(i) })), homes, { noHit: true, zero: true });
        },
      },

      /* ---------- one of these is different ---------- */
      odd: {
        icon: () => [[-50, -44], [10, -44], [-50, 24], [10, 24]].map(([x, y], i) => at(x + 20, y + 10, 0.29, art('fish', i === 3 ? '#F25F8B' : '#3A7BE0'))).join(''),
        build(s, root) {
          const l = s.lvl, n = [0, 4, 6, 6, 9, 12][l] || 4, cols = { 4: 2, 6: 3, 9: 3, 12: 4 }[n], rows = n / cols;
          const how = pick([null, ['kind'], ['kind', 'color'], ['color', 'flip'], ['flip', 'size'], ['flip', 'tilt', 'size', 'shade']][l]);
          let a, b;
          if (how === 'kind') { const [x, y] = pickN(pick([FARM, FRUIT, BUGS, GO]), 2); a = art(x); b = art(y); }
          else if (how === 'color') { const [x, y] = pickN(C, 2), t = pick(['cup', 'hat', 'sock', 'fish', 'star', 'heart', 'shoe']); a = art(t, x); b = art(t, y); }
          else if (how === 'shade') { const t = pick(['fish', 'cup', 'hat', 'heart']), x = pick(['#3A7BE0', '#4CB944', '#9B5DE5']); a = art(t, x); b = art(t, A.darken(x, 0.72)); }
          else { a = art(pick(how === 'tilt' ? ['cup', 'hat', 'cow', 'cat', 'pig'] : SIDED)); b = `<g transform="${how === 'flip' ? 'scale(-1 1)' : how === 'size' ? 'scale(.68)' : 'rotate(28)'}">${a}</g>`; }
          const T = rnd(n), g = Math.min(260, 720 / rows, 1040 / cols), k = g / 235;
          const pos = Array.from({ length: n }, (_, i) => [CX + ((i % cols) - (cols - 1) / 2) * g * 1.12, 550 + (Math.floor(i / cols) - (rows - 1) / 2) * g]);
          root.innerHTML = pos.map(([x, y], i) => at(x, y, k, `<g class="it pop-in" data-tap="x:${i}" style="animation-delay:${i * 0.05}s">${hit(112)}${card(216, 212, '#fff', 'opacity=".92"')}${glow}${at(0, 0, 0.86, i === T ? b : a)}</g>`)).join('');
          /* the hand shows it can be tapped, not which one, until she has tried */
          const start = rnd(n); s.demo = () => [pos[s.miss >= 2 ? T : start]];
          s.tap = (i, el) => {
            s.touched = true;
            if (+i !== T) { miss(s, el); if (s.miss >= 2) root.querySelector(`[data-tap="x:${T}"]`).classList.add('glow'); return; }
            restart(el, 'yay'); root.querySelectorAll('[data-tap]').forEach((e, j) => { if (j !== T) e.style.opacity = 0.35; });
            solved(s, pos[T][0], pos[T][1]);
          };
        },
      },

      /* ---------- everything goes home: sort by colour, then by kind ---------- */
      sort: {
        icon: () => at(-46, 34, 0.36, tub('#E8453C')) + at(50, 34, 0.36, tub('#3A7BE0')) + at(-46, -34, 0.3, art('ball', '#E8453C')) + at(50, -34, 0.3, art('ball', '#3A7BE0')),
        build(s, root) {
          const l = s.lvl, n = [0, 4, 6, 6, 6, 9][l];
          let bins, items;
          if (l <= 3) {
            const cs = pickN(['#E8453C', '#3A7BE0', '#F7C928', '#4CB944', '#9B5DE5'], l === 3 ? 3 : 2), one = pick(['ball', 'cup', 'hat', 'star']);
            bins = cs.map(c => ({ key: c, c, sign: '' }));
            items = Array.from({ length: n }, (_, i) => { const c = cs[i % cs.length]; return { key: c, html: art(l === 1 ? one : pick(['ball', 'cup', 'hat', 'sock', 'shoe', 'fish', 'heart', 'star']), c) }; });
          } else {
            const kinds = pickN([['farm', FARM.filter(k => k !== 'duck'), still(A.barn()), '#8fd062'], ['fruit', FRUIT, art('appleTree'), '#d99a4e'], ['sea', SEA, null, '#5AA9E6'], ['go', ['car', 'train', 'rocket'], null, '#8c95a6']], l === 4 ? 2 : 3);
            bins = kinds.map(([key, , sign, c]) => ({ key, c, sign: sign ? at(key === 'fruit' ? 0 : -14, key === 'fruit' ? 8 : 9, key === 'fruit' ? 0.27 : 0.42, sign) : key === 'sea' ? `<path d="M-62 4 q15 -22 31 0 q15 22 31 0 q15 -22 31 0 q15 22 31 0" fill="none" stroke="#3a7be0" stroke-width="13" stroke-linecap="round"/>` : `<rect x="-60" y="-28" width="120" height="56" rx="10" fill="#6d7688"/><path d="M-48 0 L48 0" stroke="#fff" stroke-width="8" stroke-dasharray="20 14"/>` }));
            items = kinds.flatMap(([key, pool]) => pickN(pool, n / kinds.length).map(id => ({ key, html: art(id, id === 'fish' ? '#F58A2A' : undefined) })));
          }
          const bx = row(bins.length, 800, bins.length === 2 ? 480 : 360);
          root.innerHTML = bins.map((b, i) => at(bx[i][0], 800, 1.15, `<g class="slot">${glow.replace('118', '165')}<g class="pile"></g>${tub(b.c)}${b.sign ? `<g transform="translate(0 32)"><rect x="-76" y="-44" width="152" height="88" rx="16" fill="#fff"/>${b.sign}</g>` : ''}</g>`)).join('');
          const homes = bins.map((b, i) => ({ x: bx[i][0], y: 790, r: bins.length === 2 ? 215 : 170, s: 1, key: b.key, el: root.querySelectorAll('.slot')[i], n: 0 }));
          const top = items.length > 6 ? 5 : items.length, spots = items.length > 6 ? [...row(5, 260, 200), ...row(4, 460, 200)] : items.length === 6 ? [...row(3, 260, 290), ...row(3, 480, 290)] : row(top, 370, 250);
          dragBoard(s, root, shuffle(items).map((it, i) => ({ x: spots[i][0], y: spots[i][1], s: items.length > 6 ? 0.8 : 0.95, key: it.key, html: it.html })), homes, {
            drop(p, t, el) { el.remove(); t.el.querySelector('.pile').insertAdjacentHTML('beforeend', at([-58, 0, 58][t.n % 3], -66 - Math.floor(t.n / 3) * 40, 0.42, p.html)); t.n++; restartPile(t.el); },
          });
        },
      },
    };
    const tub = c => `<path d="M-128 -40 L128 -40 L104 92 Q0 108 -104 92Z" fill="${c}" stroke="${A.darken(c, 0.62)}" stroke-width="5"/><path d="M-104 92 Q0 108 104 92 L108 70 Q0 86 -108 70Z" fill="#000" opacity=".1"/><rect x="-138" y="-56" width="276" height="28" rx="13" fill="${c}" stroke="${A.darken(c, 0.62)}" stroke-width="5"/><rect x="-126" y="-51" width="252" height="8" rx="4" fill="#fff" opacity=".4"/>`;
    const restartPile = el => { SFX.pop(); anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.06, .92)' }, { transform: 'scale(1)' }], { duration: 300 }, '50% 100%'); };

    /* page two: the hand-eye games play by the same rules */
    const PAGES = [Object.keys(GAMES)];
    Object.assign(GAMES, G.MW_HANDEYE({ ...h, h, at, art, still, card, row, live, touch, miss, solved, CX }));
    PAGES.push(Object.keys(GAMES).filter(id => !PAGES[0].includes(id)));
    /* page three: more puzzles */
    const MORE = G.MW_BRAINY({ ...h, h, at, art, still, card, row, glow, live, miss, solved, dragBoard, SIDED, CX });
    Object.assign(GAMES, MORE); PAGES.push(Object.keys(MORE));

    /* ---------- pick a game: big pictures on three pages ---------- */
    const TABS = [() => at(0, 4, 0.42, art('puzzle')), () => at(0, 0, 0.42, art('ball', '#E8453C')) + `<path d="M-44 -16 Q-36 -44 -10 -48 M44 16 Q36 44 10 48" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
      () => `<path d="M0 -42 L40 -4 L-40 -4Z" fill="#F7C928"/><rect x="-32" y="2" width="30" height="34" rx="5" fill="#fff"/><circle cx="18" cy="19" r="17" fill="#E8453C"/>`];
    function menu(hello, page) {
      if (h.timeIsUp()) return h.bedtimeScreen();
      clearTimeout(idle);
      /* it opens where she left off; the first time after they arrive, on the newest games */
      const pg = page !== undefined ? page : progress.tentPages === PAGES.length && PAGES[progress.tentPage] ? progress.tentPage : PAGES.length - 1;
      progress.tentPage = pg; progress.tentPages = PAGES.length; saveProgress();
      const ids = PAGES[pg], cols = ['#F25F8B', '#4CB944', '#9B5DE5', '#F58A2A', '#3A7BE0', '#E0A21B'];
      newScene(`${h.BACKGROUNDS.tent()}${guideSvg('maxi', 135, 975, 0.95, false)}
        ${ids.map((id, i) => at(ids.length > 6 ? 445 + (i % 4) * 262 : CX + ((i % 3) - 1) * 330 + 20, 300 + Math.floor(i / (ids.length > 6 ? 4 : 3)) * 330, ids.length > 6 ? 1.06 : 1.25, `<g class="it pop-in" data-tap="x:play:${id}" style="animation-delay:${i * 0.07}s">${hit(125)}${card(232, 236)}<rect x="-104" y="-106" width="208" height="164" rx="20" fill="${cols[i % 6]}" opacity=".2"/>${at(0, -24, 1, GAMES[id].icon())}
          ${Array.from({ length: TOP }, (_, k) => at((k - 2) * 37, 88, 0.17, k < raw(id) ? art('star', '#F7C928') : `<g opacity=".25">${art('star', '#9aa0b4')}</g>`)).join('')}</g>`)).join('')}
        ${TABS.map((t, i) => at(CX + 20 + (i - 1) * 165, 900, i === pg ? 1 : 0.86, `<g class="it${i === pg ? '' : ' pulse'}" data-tap="x:page:${i}">${hit(80)}${i === pg ? '<circle r="74" fill="#fff"/>' : ''}${h.candy(62, ['#5C6BC0', '#4CB944', '#9B5DE5'][i], t())}</g>`)).join('')}
        ${homeBtn()}`, h.BG_EDGE.tent);
      h.setTap((k, el) => { if (k.startsWith('page:')) { if (+k.slice(5) === pg) return restart(el, 'yay'); SFX.whoosh(); return menu(false, +k.slice(5)); } SFX.pop(); restart(el, 'yay'); const t = k.slice(5); setTimeout(() => { if (stage.contains(el)) play(t); }, 180); });
      act('waving', 2400);
      if (hello) Speech.say(LOCATIONS.tent.greet, 'maxi');
    }
    return { menu, play, GAMES, showHand, state: () => S };
  };
})(typeof window !== 'undefined' ? window : globalThis);
