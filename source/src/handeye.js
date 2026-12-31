/* Mari's World: the second page of Maxi's Puzzle Tent. Eight games for hand-eye coordination:
   steering, joining, scrubbing, stacking, catching, quick tapping, aiming and finding the way. Like the puzzles, none needs sound,
   nothing is ever lost, and each has its own level (1 to 5). puzzles.js runs the rounds and passes in the helpers. */
(function (G) {
  G.MW_HANDEYE = k => {
    const { D, A, h, stage, rnd, pick, pickN, shuffle, SFX, burst, restart, svgEl, anim, INK, FONT, hit, at, art, still, card, row, live, touch, miss, solved, CX } = k;
    const { COLORS } = D, C = Object.values(COLORS).map(c => c.hex);
    const FRUIT = ['apple', 'banana', 'orange', 'strawberry', 'pear', 'watermelon'];
    const PETS = ['cow', 'pig', 'sheep', 'chick', 'horse', 'dog', 'cat'];
    const flip = s => `<g transform="scale(-1 1)">${s}</g>`;
    const bee = () => flip(art('bee')), mari = () => still(A.head(D.GUIDES.mari.look));
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const move = (el, x, y, s = 1) => el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`);
    /* the whole play area answers to her finger */
    const FIELD = `<rect x="-200" y="130" width="1800" height="1070" fill="#fff" fill-opacity="0.001" data-drag="field"/>`;
    /* runs f(seconds) every frame until this round is over */
    function loop(s, root, f) {
      const n = s.i, me = root.firstElementChild; let last = 0;
      const step = t => {
        if (!live(s) || s.locked || s.i !== n || !root.contains(me)) return;
        const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
        f(dt); requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    /* a fast finger skips over places: visit the points in between too */
    function between(a, b, gap, f) { const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / gap)); for (let i = 1; i <= n; i++) f({ x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n }); }
    /* small things to collect, drawn as empty spots that fill up */
    const tally = (n, y, inner) => row(n, y, 74).map(([x, yy]) => at(x, yy, 0.3, `<g class="spot"><circle r="104" fill="#fff" opacity=".55"/><g class="full" style="opacity:0">${inner}</g></g>`)).join('');
    const fillSpot = (root, i) => { const e = root.querySelectorAll('.spot .full')[i]; if (e) { e.style.opacity = 1; anim(e, [{ transform: 'scale(.2)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 400 }); } };

    /* ---------- follow the path: keep a finger on the bee all the way to the flower ---------- */
    const PATHS = [null,
      [t => [350 + 930 * t, 640 - 260 * Math.sin(Math.PI * t)], t => [350 + 930 * t, 380 + 260 * Math.sin(Math.PI * t)]],
      [t => [350 + 930 * t, 520 - 210 * Math.sin(2 * Math.PI * t)], t => [350 + 930 * t, 520 + 210 * Math.sin(2 * Math.PI * t)]],
      [t => [350 + 930 * t, 520 - 220 * Math.sin(3 * Math.PI * t)], t => [350 + 930 * t, 520 + 230 * Math.sin(3 * Math.PI * t)]],
      [t => [350 + 930 * t, 520 - 240 * Math.sin(4 * Math.PI * t)], /* one big loop */ t => [350 + 930 * t - 190 * Math.sin(2 * Math.PI * t), 700 - 210 * (1 - Math.cos(2 * Math.PI * t))]],
      [/* two loops */ t => [350 + 930 * t - 165 * Math.sin(4 * Math.PI * t), 700 - 200 * (1 - Math.cos(4 * Math.PI * t))], /* a snail shell */ t => { const a = Math.PI * (1 - 4.4 * t), r = 390 * (1 - 0.86 * t); return [820 + r * 1.12 * Math.cos(a), 540 - r * 0.92 * Math.sin(a)]; }]];
    function samplePath(f) {
      const raw = Array.from({ length: 801 }, (_, i) => f(i / 800)), out = [raw[0]]; let acc = 0;
      for (let i = 1; i < raw.length; i++) { acc += Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]); if (acc >= 8) { out.push(raw[i]); acc = 0; } }
      return out;
    }
    const lineOf = p => 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L');
    const trace = {
      icon: () => `<path d="M-74 34 Q-40 -60 0 0 Q36 56 70 -26" fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round"/><path d="M-74 34 Q-40 -60 0 0 Q36 56 70 -26" fill="none" stroke="#F58A2A" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>` + at(-62, 22, 0.42, bee()) + at(72, -32, 0.42, art('flower')),
      build(s, root) {
        const P = samplePath(pick(PATHS[s.lvl])), N = P.length - 1, w = [0, 128, 112, 96, 82, 70][s.lvl], tol = w * 0.5 + 34;
        const [who, goal, c] = pick([[bee(), art('flower'), '#F7C928'], [art('car'), still(at(0, 0, 0.8, A.mHouse())), '#E8453C'], [flip(art('duck')), art('lilypad'), '#5AA9E6'], [art('rocket'), art('planet'), '#9B5DE5'], [flip(art('turtle')), art('starfish'), '#4CB944'], [art('butterfly'), art('flower'), '#F78FB3'], [mari(), art('teddy'), '#F58A2A']]);
        const d = lineOf(P), coins = [0.2, 0.4, 0.6, 0.8].map(f => Math.round(f * N));
        root.innerHTML = `<g pointer-events="none"><path d="${d}" fill="none" stroke="#2a1640" stroke-opacity=".16" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 7)"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
          <path class="done" d="M0 0" fill="none" stroke="${c}" stroke-opacity=".75" stroke-width="${w - 26}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#b9afc6" stroke-width="6" stroke-dasharray="4 20" stroke-linecap="round"/>
          ${at(P[N][0], P[N][1], 0.8, `<g class="it goal">${goal}</g>`)}${coins.map(i => at(P[i][0], P[i][1], 0.32, `<g class="coin">${art('star', '#F7C928')}</g>`)).join('')}</g>
          <g data-drag="who">${hit(125)}<g class="it">${who}</g></g>`;
        const el = root.querySelector('[data-drag]'), done = root.querySelector('.done'), stars = [...root.querySelectorAll('.coin')], K = w / 150 + 0.12;
        let n = 0, off = false;
        const show = () => move(el, P[n][0], P[n][1], K); show();
        s.allow = 2;
        s.demo = () => [...P.filter((_, i) => i >= n && i < N && (i - n) % 12 === 0), P[N]];
        const follow = q => {
          if (s.locked) return;
          let best = -1, bd = tol;
          for (let i = n; i <= Math.min(N, n + 16); i++) { const dd = Math.hypot(P[i][0] - q.x, P[i][1] - q.y); if (dd < bd) { bd = dd; best = i; } }
          if (best < 0) { /* off the path: the bee waits there for her finger to come back */
            const away = Math.hypot(P[n][0] - q.x, P[n][1] - q.y); if (!off && away > tol + 40) { off = true; miss(s, el.lastElementChild); } return;
          }
          off = false; if (best === n) return;
          n = best; show(); done.setAttribute('d', lineOf(P.slice(0, n + 1)));
          coins.forEach((ci, j) => { if (ci <= n && stars[j]) { stars[j].style.opacity = 0; stars[j] = null; SFX.tick(j); burst(P[ci][0], P[ci][1], 8, false); } });
          if (n >= N - 3) { restart(root.querySelector('.goal'), 'yay'); solved(s, P[N][0], P[N][1]); }
        };
        h.setDrag((e, p0) => {
          if (!live(s) || s.locked) return null;
          s.touched = true; touch(s); SFX.pop(); off = false; let last = p0;
          /* wherever she grabs it, the middle of the bee is what follows the path */
          const dx = clamp(P[n][0] - p0.x, -60, 60), dy = clamp(P[n][1] - p0.y, -60, 60);
          return { move(q) { touch(s); between(last, q, 16, p => follow({ x: p.x + dx, y: p.y + dy })); last = q; }, end(q, moved) { if (!moved) restart(el.lastElementChild, 'yay'); } };
        });
      },
    };

    /* ---------- connect the dots, 1 to 9, and a picture appears ---------- */
    const SHAPES = {
      tent3: [[0, -90], [95, 75], [-95, 75]], box: [[-80, -80], [80, -80], [80, 80], [-80, 80]], gem: [[0, -95], [80, 0], [0, 95], [-80, 0]],
      house: [[0, -95], [90, -15], [70, 85], [-70, 85], [-90, -15]], star5: [[0, -95], [59, 80], [-95, -30], [95, -30], [-59, 80]],
      crown: [[-90, -60], [-42, -5], [0, -85], [42, -5], [90, -60], [72, 75], [-72, 75]], boat: [[0, -95], [70, 15], [100, 25], [60, 85], [-60, 85], [-100, 25], [-10, 15]],
      fish: [[-95, 0], [-40, -60], [30, -45], [95, -75], [95, 75], [30, 45], [-40, 60]],
      heart: [[0, -45], [45, -85], [92, -45], [70, 25], [0, 90], [-70, 25], [-92, -45], [-45, -85]], cat: [[-85, -95], [-35, -50], [35, -50], [85, -95], [90, 25], [40, 85], [-40, 85], [-90, 25]],
      rocket: [[0, -100], [45, -40], [45, 30], [85, 85], [30, 65], [-30, 65], [-85, 85], [-45, 30], [-45, -40]], tree: [[0, -100], [55, -30], [35, -30], [85, 45], [22, 45], [22, 95], [-22, 95], [-22, 45], [-85, 45]],
    };
    const DOTS = [null, ['tent3', 'box', 'gem', 'house'], ['house', 'star5', 'gem', 'crown'], ['crown', 'boat', 'fish', 'star5'], ['heart', 'cat', 'fish', 'boat'], ['rocket', 'tree', 'heart', 'cat']];
    const dots = {
      icon: () => `<path d="M-62 40 L0 -58 L62 40" fill="none" stroke="#3A7BE0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + [[-62, 40], [0, -58], [62, 40]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="25" fill="${C[i]}" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y + 11}" text-anchor="middle" font-size="32" font-weight="900" fill="#fff" ${FONT}>${i + 1}</text>`).join(''),
      build(s, root) {
        s.used = s.used || []; /* a new picture every round */
        const id = pick(DOTS[s.lvl].filter(x => !s.used.includes(x))); s.used.push(id);
        const c = pick(['#E8453C', '#F58A2A', '#3A7BE0', '#4CB944', '#9B5DE5', '#F25F8B']), P = SHAPES[id].map(([x, y]) => [CX + x * 3.5, 545 + y * 3.35]), N = P.length, r = [0, 50, 46, 42, 40, 38][s.lvl];
        const d = lineOf(P) + 'Z';
        root.innerHTML = `${at(CX, 545, 1, card(840, 780))}<path class="fill" d="${d}" fill="${c}" fill-rule="nonzero" stroke="${c}" stroke-width="12" stroke-linejoin="round" style="opacity:0"/><g class="lines" stroke="${A.darken(c, 0.72)}" stroke-width="16" stroke-linecap="round"></g><line class="band" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 22" style="display:none"/>
          <g class="face" style="opacity:0">${at(CX, 575, 1, `<circle cx="-46" r="15" fill="${INK}"/><circle cx="46" r="15" fill="${INK}"/><circle cx="-41" cy="-5" r="5" fill="#fff"/><circle cx="51" cy="-5" r="5" fill="#fff"/><path d="M-28 28 Q0 56 28 28" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`)}</g>
          ${P.map(([x, y], i) => at(x, y, 1, `<g class="it pop-in dot" style="animation-delay:${i * 0.07}s"><circle class="ring" r="${r + 15}" fill="none" stroke="#F7C928" stroke-width="10" style="opacity:0"/><circle r="${r}" fill="#fff" stroke="${c}" stroke-width="7"/><text y="${r * 0.42}" text-anchor="middle" font-size="${r * 1.2}" font-weight="900" fill="${INK}" ${FONT}>${i + 1}</text></g>`)).join('')}${FIELD}`;
        const el = [...root.querySelectorAll('.dot')], lines = root.querySelector('.lines'), band = root.querySelector('.band');
        let n = 0; /* the dots joined so far */
        const near = q => { let b = -1, bd = r + 34; P.forEach((p, i) => { const dd = Math.hypot(p[0] - q.x, p[1] - q.y); if (dd < bd) { bd = dd; b = i; } }); return b; };
        /* easy levels ring the next number */
        const ring = () => { if (s.lvl <= 3) el.forEach((e, i) => { e.querySelector('.ring').style.opacity = i === n ? 1 : 0; }); };
        const line = (a, b) => lines.insertAdjacentHTML('beforeend', `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
        const join = () => {
          el[n].querySelector('circle:nth-child(2)').setAttribute('fill', c); el[n].querySelector('text').setAttribute('fill', '#fff'); restart(el[n], 'yay');
          if (n) line(P[n - 1], P[n]); SFX.tick(n); burst(P[n][0], P[n][1], 8, false); n++; ring();
          if (n < N) return;
          line(P[N - 1], P[0]); band.style.display = 'none';
          el.forEach(e => { e.style.transition = 'opacity .5s'; e.style.opacity = 0; });
          [['.fill', 1], ['.face', 1]].forEach(([q, o]) => { const e = root.querySelector(q); e.style.opacity = o; anim(e, [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'scale(1.05)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 600 }); });
          solved(s, CX, 545);
        };
        ring(); s.allow = 1;
        s.demo = () => (n ? [P[n - 1], P[n]] : [P[0], P[1]]);
        h.setDrag((e, p0) => {
          if (!live(s) || s.locked) return null;
          s.touched = true; touch(s); let last = p0, i = near(p0);
          if (i === n) join(); else if (i > n) miss(s, el[i]);
          return {
            move(q) {
              touch(s); between(last, q, 18, p => { if (!s.locked && near(p) === n) join(); }); last = q;
              if (n && !s.locked) { band.style.display = ''; const a = P[n - 1]; Object.entries({ x1: a[0], y1: a[1], x2: q.x, y2: q.y }).forEach(([t, v]) => band.setAttribute(t, v)); }
            },
            end(q, moved) { band.style.display = 'none'; if (s.locked || !moved) return; i = near(q); if (i > n) miss(s, el[i]); },
          };
        });
      },
    };

    /* ---------- catch the falling fruit in the basket ---------- */
    const catching = {
      icon: () => at(4, 34, 0.62, art('basket')) + at(-34, -50, 0.32, art('apple')) + at(30, -30, 0.32, art('pear')) + `<path d="M-34 -98 L-34 -84 M30 -80 L30 -66" stroke="#8a8096" stroke-width="5" stroke-linecap="round"/>`,
      build(s, root) {
        const l = s.lvl, need = [0, 4, 5, 6, 7, 8][l], f = pick(FRUIT), K = [0, 1.25, 1.15, 1.05, 0.95, 0.85][l], half = 105 * K + 26;
        let speed = [0, 190, 240, 300, 360, 420][l], next = 0.5, got = 0, x = CX, to = CX, dropped = 0, lastX = CX;
        root.innerHTML = `<g class="leaves" pointer-events="none">${['stroke="#2f8a3a" stroke-width="12" fill="#2f8a3a"', 'fill="#4CB944"'].map(z => row(9, 0, 98, 815).map(([a], i) => `<circle cx="${a}" cy="${i % 2 ? 160 : 132}" r="64" ${z}/>`).join('')).join('')}${row(8, 0, 104, 815).map(([a], i) => at(a, 128 + (i % 3) * 24, 0.2, art(f))).join('')}</g><g class="air" pointer-events="none"></g><g class="bk" pointer-events="none"><g class="it">${art('basket')}</g></g><g pointer-events="none">${tally(need, 958, art(f))}</g>${FIELD}`;
        const air = root.querySelector('.air'), bk = root.querySelector('.bk'), things = [];
        s.allow = 2;
        s.demo = () => { const t = things.find(o => o.ok); return [[x, 830], [t ? t.x : x < CX ? CX + 250 : CX - 250, 830]]; };
        h.setDrag((e, p0) => { if (!live(s) || s.locked) return null; s.touched = true; touch(s); to = p0.x; return { move(q) { touch(s); to = q.x; }, end() { } }; });
        loop(s, root, dt => {
          to = clamp(to, 370, 1290); x += (to - x) * Math.min(1, dt * 18); move(bk, x, 815, K);
          next -= dt;
          if (next <= 0) {
            /* from level 3 a sock or a shoe falls now and then: let that one go by */
            const ok = l < 3 || Math.random() < 0.74, reach = [0, 260, 380, 520, 700, 900][l];
            const sx = clamp(lastX + (Math.random() * 2 - 1) * reach, 390, 1270); lastX = sx;
            things.push({ ok, x0: sx, x: sx, y: 175, a: l >= 4 ? 45 : 0, t: 0, r: rnd(60) - 30, el: svgEl(ok ? art(f) : art(pick(['sock', 'shoe']), pick(C)), air) });
            next = [0, 3.1, 2.4, 1.75, 1.35, 1.05][l] * (0.85 + Math.random() * 0.3);
          }
          for (let i = things.length - 1; i >= 0; i--) {
            const o = things[i]; o.t += dt;
            if (o.out) { o.v += 1500 * dt; o.y += o.v * dt; o.x += o.vx * dt; } else { o.y += speed * dt; o.x = o.x0 + Math.sin(o.t * 2.6) * o.a; }
            o.el.setAttribute('transform', `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${(o.r * Math.sin(o.t * 2)).toFixed(1)}) scale(.62)`);
            if (!o.out && o.y > 745 && o.y < 850 && Math.abs(o.x - x) < half) {
              if (o.ok) { o.el.remove(); things.splice(i, 1); restart(bk.firstChild, 'yay'); SFX.ding(); burst(o.x, 760, 10, false); fillSpot(root, got); got++; if (got >= need) return solved(s, x, 780); continue; }
              o.out = true; o.v = -620; o.vx = o.x < x ? -330 : 330; miss(s, bk.firstChild); SFX.boing();
            } else if (!o.out && o.y > 890) { /* it bounces away; too many drops and everything falls a little slower */
              o.out = true; o.v = -430; o.vx = pick([-160, 160]);
              if (o.ok && s.touched) { s.miss++; SFX.soft(); if (++dropped % 3 === 0) speed = Math.max(150, speed * 0.85); }
            } else if (o.y > 1150) { o.el.remove(); things.splice(i, 1); }
          }
        });
      },
    };

    /* ---------- peekaboo: tap the animals before they hide again ---------- */
    const HOLES = [null, row(3, 640, 330), [...row(2, 480, 420), ...row(2, 800, 420)], [...row(3, 470, 330), ...row(2, 790, 330)], [...row(3, 490, 330), ...row(3, 800, 330)], [...row(3, 490, 330), ...row(3, 800, 330)]];
    const peek = {
      icon: () => `<ellipse cy="46" rx="84" ry="26" fill="#6b4226"/>${at(0, 0, 0.62, art('pig'))}<path d="M-84 46 Q0 96 84 46 L84 54 Q0 104 -84 54Z" fill="#5bbf55"/>`,
      build(s, root) {
        const l = s.lvl, H = HOLES[l], need = [0, 5, 6, 7, 8, 9][l], K = H.length > 4 ? 0.98 : 1.1;
        let stay = [0, 2.6, 2.1, 1.7, 1.35, 1.1][l], got = 0, next = 0.7, gone = 0;
        /* levels 4 and 5 show one animal on a sign: only that one counts */
        const want = l >= 4 ? pick(PETS) : null, others = PETS.filter(p => p !== want);
        root.innerHTML = `<g>${H.map(([x, y], i) => at(x, y, K, `<defs><clipPath id="hole${i}"><path d="M-150 -300 L150 -300 L150 0 Q0 56 -150 0Z"/></clipPath></defs><ellipse rx="136" ry="42" fill="#4e2f1a"/><g clip-path="url(#hole${i})"><g class="up"><g class="it" data-tap="x:${i}">${hit(118)}<g class="who"></g></g></g></g><path d="M-150 -6 Q-140 30 0 40 Q140 30 150 -6 Q176 62 90 74 L-90 74 Q-176 62 -150 -6Z" fill="#5bbf55" stroke="#2f8a3a" stroke-width="5" stroke-linejoin="round" pointer-events="none"/>`)).join('')}</g>
          <g pointer-events="none">${want ? at(CX, 212, 1, card(190, 170, '#fff', 'stroke="#F7C928" stroke-width="8"') + at(0, 0, 0.72, art(want))) : ''}${tally(need, 950, want ? art(want) : art('star', '#F7C928'))}</g>`;
        const st = H.map((_, i) => ({ el: root.querySelectorAll('.up')[i], who: root.querySelectorAll('.who')[i], tap: root.querySelectorAll('[data-tap]')[i], v: 0, on: false, t: 0 }));
        let lastHole = -1; s.allow = 2;
        s.demo = () => { const i = st.findIndex(o => o.on && o.ok && !o.hit); return i < 0 ? null : [[H[i][0], H[i][1] - 60]]; }; s.demoAt = 1500;
        loop(s, root, dt => {
          next -= dt;
          const up = st.filter(o => o.on).length;
          if (next <= 0 && up < (l >= 3 ? 2 : 1)) {
            const free = st.map((o, i) => i).filter(i => !st[i].on && st[i].v < 0.02 && i !== lastHole), i = pick(free);
            if (i !== undefined) {
              const o = st[i]; lastHole = i; o.ok = !want || Math.random() < 0.62 || !st.some(q => q.ok); o.id = want ? (o.ok ? want : pick(others)) : pick(PETS);
              o.who.innerHTML = at(0, 0, 0.95, art(o.id)); o.on = true; o.hit = false; o.t = 0; SFX.pop();
              next = [0, 0.6, 0.45, 0.7, 0.55, 0.45][l];
            }
          }
          st.forEach(o => {
            if (o.on) { o.t += dt; if (o.t > (o.hit ? 0.45 : stay)) { o.on = false; if (!o.hit && o.ok && s.touched) { s.miss++; if (++gone % 3 === 0) stay = Math.min(3, stay * 1.18); } } }
            o.v += ((o.on ? 1 : 0) - o.v) * Math.min(1, dt * 11); move(o.el, 0, 150 - 228 * o.v);
          });
        });
        s.tap = (i, el) => {
          s.touched = true; const o = st[+i]; if (!o.on || o.hit) return;
          if (!o.ok) return miss(s, el);
          o.hit = true; o.t = 0; restart(el, 'yay'); SFX.ding(); burst(H[+i][0], H[+i][1] - 80, 14, false); fillSpot(root, got); got++;
          if (got >= need) solved(s, H[+i][0], H[+i][1] - 80);
        };
      },
    };

    /* ---------- ball toss: aim, let go, pop the balloons ---------- */
    const toss = {
      icon: () => at(-44, -34, 0.42, art('balloon', '#E8453C')) + at(46, -40, 0.42, art('balloon', '#4CB944')) + `<path d="M0 44 L34 0" stroke="#8a8096" stroke-width="7" stroke-dasharray="3 13" stroke-linecap="round"/>` + at(-8, 60, 0.36, art('ball', '#3A7BE0')),
      build(s, root) {
        const l = s.lvl, n = [0, 2, 3, 4, 4, 5][l], K = [0, 1.15, 1, 0.9, 0.82, 0.74][l], amp = [0, 0, 0, 70, 95, 120][l], X0 = CX, Y0 = 800, cols = pickN(C, Math.min(n, C.length)), gap = Math.min(330, 960 / n);
        const T = row(n, 0, gap).map(([x], i) => ({ x0: x, y0: 270 + (i % 2) * (l > 1 ? 105 : 0), x, y: 0, p: Math.random() * 6, w: [0, 0, 0, 0.9, 1.25, 1.6][l] * (i % 2 ? -1 : 1) }));
        root.innerHTML = `<g class="sky" pointer-events="none"></g><g class="aim" pointer-events="none"></g><g pointer-events="none"><ellipse cx="${X0}" cy="${Y0 + 84}" rx="120" ry="22" fill="#2a1640" opacity=".18"/></g>${FIELD}<g data-drag="ball">${hit(125)}<g class="it">${art('ball', '#3A7BE0')}</g></g>`;
        const sky = root.querySelector('.sky'), aim = root.querySelector('.aim'), ball = root.querySelector('[data-drag="ball"]');
        T.forEach((t, i) => { t.el = svgEl(`<g class="it pop-in" style="animation-delay:${i * 0.1}s">${art('balloon', cols[i % cols.length])}</g>`, sky); });
        let fly = null, held = false, left = n, dir = null; const b = { x: X0, y: Y0 };
        const show = () => move(ball, b.x, b.y, 0.8);
        /* she can fling the ball up, or pull it back like a slingshot: both go toward the balloons */
        const aimAt = q => { let dx = q.x - X0, dy = q.y - Y0; const len = Math.hypot(dx, dy); if (len < 34) return null; if (dy > 0) { dx = -dx; dy = -dy; } if (dy > -0.22 * len) return null; return [dx / Math.hypot(dx, dy), dy / Math.hypot(dx, dy)]; };
        const dotsTo = [0, 640, 560, 440, 330, 230][l];
        s.allow = 2;
        s.demo = () => { const t = T.find(o => !o.hit); if (!t) return null; const a = Math.hypot(t.x - X0, t.y - Y0); return [[X0, Y0], [X0 + ((t.x - X0) / a) * 230, Y0 + ((t.y - Y0) / a) * 230]]; };
        h.setDrag((e, p0) => {
          if (!live(s) || s.locked || fly || !e || e.dataset.drag !== 'ball') return null;
          s.touched = true; touch(s); held = true; SFX.pop(); dir = null;
          const ox = X0 - p0.x, oy = Y0 - p0.y;
          return {
            move(q0) {
              touch(s); const q = { x: q0.x + ox, y: q0.y + oy }, d = Math.hypot(q.x - X0, q.y - Y0), m = Math.min(1, 95 / (d || 1));
              b.x = X0 + (q.x - X0) * m; b.y = Y0 + (q.y - Y0) * m; dir = aimAt(q);
              aim.innerHTML = dir ? Array.from({ length: Math.floor(dotsTo / 46) }, (_, i) => `<circle cx="${X0 + dir[0] * (120 + i * 46)}" cy="${Y0 + dir[1] * (120 + i * 46)}" r="${11 - i * 0.4}" fill="#fff" opacity="${(0.95 - i * 0.05).toFixed(2)}"/>`).join('') : '';
            },
            end(q, moved) {
              held = false; aim.innerHTML = '';
              if (!moved || !dir) { b.x = X0; b.y = Y0; return restart(ball.lastElementChild, 'yay'); }
              fly = { vx: dir[0] * 1150, vy: dir[1] * 1150, any: false }; b.x = X0; b.y = Y0; SFX.swoosh();
            },
          };
        });
        const popped = t => { t.hit = true; t.el.remove(); SFX.pop(); SFX.ding(); burst(t.x, t.y, 22, false); left--; if (!left) solved(s, t.x, t.y); };
        let time = 0;
        loop(s, root, dt => {
          time += dt;
          T.forEach(t => { if (t.hit) return; t.x = t.x0 + Math.sin(time * t.w + t.p) * amp * (n > 4 ? 0.7 : 1); t.y = t.y0 + Math.sin(time * 1.6 + t.p) * 9; move(t.el, t.x, t.y, K); });
          if (fly) {
            for (let i = 0; i < 3 && !s.locked; i++) { b.x += (fly.vx * dt) / 3; b.y += (fly.vy * dt) / 3; T.forEach(t => { if (!t.hit && Math.hypot(b.x - t.x, b.y - (t.y - 10 * K)) < 66 * K + 62) { fly.any = true; popped(t); } }); }
            if (b.x < 300 || b.x > 1380) { fly.vx *= -1; b.x = clamp(b.x, 300, 1380); SFX.boing(); }
            if (b.y < -80) { if (!fly.any) { s.miss++; SFX.soft(); } fly = null; b.x = X0; b.y = Y0; restart(ball.lastElementChild, 'yay'); }
          }
          show();
        });
        show();
      },
    };

    /* ---------- maze: find the way with a finger ---------- */
    const maze = {
      icon: () => `<path d="M-72 -56 L72 -56 L72 56 M-72 -20 L-72 56 L36 56 M-72 -20 L0 -20 M36 -56 L36 18 L-34 18" fill="none" stroke="#5C6BC0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>` + at(-50, -38, 0.2, art('cat')) + at(54, 40, 0.2, art('fish', '#F58A2A')),
      build(s, root) {
        const [cols, rows] = [null, [3, 2], [4, 3], [5, 4], [6, 4], [7, 5]][s.lvl], z = Math.min(1000 / cols, 690 / rows), X = CX - (cols * z) / 2, Y = 550 - (rows * z) / 2, N = cols * rows;
        const open = Array.from({ length: N }, () => new Set()), seen = new Set([0]), stack = [0];
        const nb = i => { const x = i % cols, y = Math.floor(i / cols); return [x > 0 && i - 1, x < cols - 1 && i + 1, y > 0 && i - cols, y < rows - 1 && i + cols].filter(v => v !== false); };
        while (stack.length) { const i = stack[stack.length - 1], f = nb(i).filter(v => !seen.has(v)); if (!f.length) { stack.pop(); continue; } const j = pick(f); open[i].add(j); open[j].add(i); seen.add(j); stack.push(j); }
        /* the way from one square to another */
        const way = (a, b) => { const from = { [a]: -1 }, q = [a]; for (const i of q) { if (i === b) break; open[i].forEach(j => { if (!(j in from)) { from[j] = i; q.push(j); } }); } const out = []; for (let i = b; i !== -1; i = from[i]) out.unshift(i); return out; };
        const mid = i => [X + ((i % cols) + 0.5) * z, Y + (Math.floor(i / cols) + 0.5) * z];
        const [who, goal, c] = pick([[mari(), art('teddy'), '#F25F8B'], [art('cat'), art('fish', '#F58A2A'), '#5AA9E6'], [art('pig'), art('apple'), '#F78FB3'], [art('horse'), art('pear'), '#d99a4e'], [bee(), art('flower'), '#F7C928'], [art('dog'), art('ball', '#E8453C'), '#4CB944'], [mari(), art('cupcake'), '#9B5DE5']]);
        const end = N - 1, W = Math.max(12, z * 0.1), walls = [];
        for (let i = 0; i < N; i++) { const x = X + (i % cols) * z, y = Y + Math.floor(i / cols) * z; if (i % cols < cols - 1 && !open[i].has(i + 1)) walls.push(`M${x + z} ${y} L${x + z} ${y + z}`); if (i + cols < N && !open[i].has(i + cols)) walls.push(`M${x} ${y + z} L${x + z} ${y + z}`); }
        walls.push(`M${X} ${Y} H${X + cols * z} V${Y + rows * z} H${X}Z`);
        const K = (z * 0.62) / 200;
        root.innerHTML = `<g pointer-events="none"><rect x="${X - 20}" y="${Y - 12}" width="${cols * z + 40}" height="${rows * z + 40}" rx="30" fill="#2a1640" opacity=".16"/><rect x="${X - 20}" y="${Y - 20}" width="${cols * z + 40}" height="${rows * z + 40}" rx="30" fill="#fff"/>
          <path class="trail" d="M0 0" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="${z * 0.36}" stroke-linecap="round" stroke-linejoin="round"/><path d="${walls.join(' ')}" fill="none" stroke="#5C6BC0" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/>
          ${at(...mid(end), K, `<g class="it goal">${goal}</g>`)}</g><g data-drag="who">${hit(Math.max(110, (z * 0.6) / K))}<g class="it">${who}</g></g>`;
        const el = root.querySelector('[data-drag]'), trail = root.querySelector('.trail'); let cell = 0, px = mid(0)[0], py = mid(0)[1], tx = px, ty = py, bumped = false;
        const draw = () => trail.setAttribute('d', lineOf([...way(0, cell).map(mid), [px, py]]));
        s.allow = 4;
        s.demo = () => way(cell, end).slice(0, s.lvl >= 4 ? 4 : 99).map(mid);
        /* the piece leans toward her finger, but only where there is no wall */
        const steer = q => {
          if (s.locked) return;
          const cx = Math.floor((q.x - X) / z), cy = Math.floor((q.y - Y) / z), inside = cx >= 0 && cy >= 0 && cx < cols && cy < rows, j = cy * cols + cx;
          if (inside && j !== cell) {
            const w = way(cell, j);
            if (w.length <= 3) { cell = j; bumped = false; SFX.step(cell); if (cell === end) { [px, py] = mid(end); move(el, px, py, K); draw(); restart(root.querySelector('.goal'), 'yay'); return solved(s, px, py); } }
            else if (!bumped) { bumped = true; miss(s, el.lastElementChild); }
          }
          const [mx, my] = mid(cell), can = d => (d === 1 && cell % cols === cols - 1) || (d === -1 && cell % cols === 0) ? false : open[cell].has(cell + d);
          const ox = clamp(q.x - mx, can(-1) ? -z / 2 : 0, can(1) ? z / 2 : 0), oy = clamp(q.y - my, can(-cols) ? -z / 2 : 0, can(cols) ? z / 2 : 0);
          [tx, ty] = Math.abs(ox) > Math.abs(oy) ? [mx + ox, my] : [mx, my + oy];
        };
        h.setDrag((e, p0) => {
          if (!live(s) || s.locked) return null;
          s.touched = true; touch(s); SFX.pop(); let last = p0;
          return { move(q) { touch(s); between(last, q, z / 5, steer); last = q; }, end(q, moved) { bumped = false; if (s.locked) return; [tx, ty] = mid(cell); if (!moved) restart(el.lastElementChild, 'yay'); } };
        });
        loop(s, root, dt => { const e = Math.min(1, dt * 20); px += (tx - px) * e; py += (ty - py) * e; move(el, px, py, K); if (Math.abs(tx - px) + Math.abs(ty - py) > 0.5) draw(); });
        move(el, px, py, K);
      },
    };

    /* ---------- bath time: rub the mud off with the sponge ---------- */
    const splat = r => `<path d="M${-r} 0 Q${-r * 1.15} ${-r * 0.7} ${-r * 0.45} ${-r * 0.75} Q${-r * 0.1} ${-r * 1.25} ${r * 0.4} ${-r * 0.8} Q${r * 1.15} ${-r * 0.8} ${r * 0.95} ${-r * 0.1} Q${r * 1.2} ${r * 0.6} ${r * 0.5} ${r * 0.75} Q${r * 0.1} ${r * 1.2} ${-r * 0.35} ${r * 0.8} Q${-r * 1.1} ${r * 0.8} ${-r} 0Z" fill="#8a5a34" stroke="#64401f" stroke-width="5"/><ellipse cx="${-r * 0.3}" cy="${-r * 0.35}" rx="${r * 0.24}" ry="${r * 0.14}" fill="#b58356"/>`;
    const sponge = () => `<rect x="-74" y="-46" width="148" height="96" rx="26" fill="#F7C928" stroke="#b98a00" stroke-width="6"/><path d="M-70 18 L70 18 L70 26 Q70 47 48 47 L-48 47 Q-70 47 -70 26Z" fill="#4CB944"/>${[[-44, -18, 9], [-8, -26, 6], [22, -10, 10], [50, -24, 6], [-22, 2, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9a800"/>`).join('')}`;
    const wash = {
      icon: () => at(0, 0, 0.8, art('pig')) + at(-34, -34, 0.5, splat(36)) + at(48, 36, 0.5, sponge()) + `<circle cx="14" cy="58" r="11" fill="#fff" opacity=".9"/><circle cx="82" cy="0" r="8" fill="#fff" opacity=".9"/>`,
      build(s, root) {
        s.used = s.used || [];
        const l = s.lvl, id = pick(PETS.filter(p => !s.used.includes(p))); s.used.push(id);
        const n = [0, 5, 7, 9, 11, 14][l], r = [0, 62, 54, 47, 41, 35][l], reach = r + [0, 62, 54, 46, 38, 32][l], rubs = [0, 170, 210, 250, 280, 300][l], mud = [];
        for (let tries = 0; mud.length < n && tries < 4000; tries++) {
          const a = Math.random() * 7, d = Math.sqrt(Math.random()), x = CX + Math.cos(a) * d * 215, y = 480 + Math.sin(a) * d * 215;
          if (y < 640 && mud.every(m => Math.hypot(m.x - x, m.y - y) > r * (tries < 2000 ? 1.75 : 1.1))) mud.push({ x, y, left: rubs });
        }
        root.innerHTML = `<g pointer-events="none"><g class="pet">${at(CX, 480, 2.75, `<g class="it">${art(id)}</g>`)}</g><path d="M430 700 L1210 700 L1160 900 Q1150 930 1110 930 L530 930 Q490 930 480 900Z" fill="#fff" stroke="#b9afc6" stroke-width="7"/><rect x="400" y="680" width="840" height="42" rx="21" fill="#fff" stroke="#b9afc6" stroke-width="7"/>
          ${Array.from({ length: 13 }, (_, i) => `<circle cx="${450 + i * 62}" cy="${676 - (i % 3) * 12}" r="${34 + (i % 4) * 5}" fill="#eaf6ff" stroke="#b9dcf2" stroke-width="4"/>`).join('')}
          ${mud.map(m => at(m.x, m.y, 1, `<g class="mud"><g transform="rotate(${rnd(360)})">${splat(r)}</g></g>`)).join('')}</g>${FIELD}<g class="sp" pointer-events="none"><g class="it">${sponge()}</g></g>`;
        const sp = root.querySelector('.sp'), K = [0, 1.15, 1.05, 0.95, 0.85, 0.75][l], els = root.querySelectorAll('.mud'), at0 = [1230, 560];
        move(sp, ...at0, K); let left = mud.length, foam = 0;
        const pos = { x: at0[0], y: at0[1] };
        const bubble = (x, y) => { const g = svgEl(`<circle cx="${x + rnd(80) - 40}" cy="${y + rnd(60) - 30}" r="${10 + rnd(16)}" fill="#fff" fill-opacity=".75" stroke="#b9dcf2" stroke-width="3"/>`); g.setAttribute('pointer-events', 'none'); const a = g.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: `translateY(${-90 - rnd(80)}px)`, opacity: 0 }], { duration: 900 }); a.onfinish = () => g.remove(); };
        s.demo = () => { const m = mud.find(q => q.left > 0); return m && [[pos.x, pos.y], [m.x, m.y], [m.x - 50, m.y], [m.x + 50, m.y], [m.x - 50, m.y], [m.x + 50, m.y]]; };
        const rub = (q, d) => mud.forEach((m, i) => {
          if (m.left <= 0 || s.locked || Math.hypot(m.x - q.x, m.y - q.y) > reach) return;
          m.left -= d; els[i].style.opacity = 0.25 + 0.75 * Math.max(0, m.left / rubs); if ((foam += d) > 60) { foam = 0; bubble(m.x, m.y); }
          if (m.left > 0) return;
          els[i].style.opacity = 0; SFX.tick(mud.length - left); burst(m.x, m.y, 8, false); left--;
          if (!left) { restart(root.querySelector('.pet .it'), 'yay'); solved(s, CX, 480); }
        });
        h.setDrag((e, p0) => {
          if (!live(s) || s.locked) return null;
          s.touched = true; touch(s); let last = p0; const go = q => { pos.x = q.x; pos.y = q.y; move(sp, q.x, q.y, K); }; go(p0);
          return { move(q) { touch(s); const d = Math.min(20, Math.hypot(q.x - last.x, q.y - last.y)); between(last, q, 20, p => rub(p, d)); last = q; go(q); }, end() { } };
        });
      },
    };

    /* ---------- ice cream tower: put every scoop on top without missing ---------- */
    const scoop = c => `<path d="M-84 22 Q-88 -76 0 -80 Q88 -76 84 22 Q78 44 58 34 Q44 56 22 38 Q2 58 -20 38 Q-42 56 -56 34 Q-78 44 -84 22Z" fill="${c}" stroke="${A.darken(c, 0.68)}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="-34" cy="-40" rx="20" ry="11" fill="#fff" opacity=".5" transform="rotate(-32 -34 -40)"/>`;
    const cone = `<path d="M-74 0 L74 0 L0 190Z" fill="#E7A95C" stroke="#a86f2c" stroke-width="6" stroke-linejoin="round"/><path d="M-46 6 L22 124 M4 6 L44 74 M46 6 L-22 124 M-4 6 L-44 74" stroke="#c4863c" stroke-width="5"/>`;
    const tower = {
      icon: () => at(0, 28, 0.42, cone) + at(0, 14, 0.5, scoop('#F78FB3')) + at(-6, -22, 0.46, scoop('#9fe0c0')) + at(4, -56, 0.42, scoop('#8a5a3a')),
      build(s, root) {
        const l = s.lvl, n = [0, 3, 4, 5, 6, 7][l], K = [0, 1.25, 1.1, 0.95, 0.82, 0.72][l], step = 74 * K, reach = [0, 130, 105, 88, 74, 62][l], amp = [0, 0, 0, 3, 5, 7][l], base = 760;
        const cs = shuffle(['#F78FB3', '#9fe0c0', '#8a5a3a', '#fff1c9', '#E8453C', '#b48be8', '#7cc4f0', '#F7C928']);
        root.innerHTML = `<g pointer-events="none"><ellipse cx="${CX}" cy="935" rx="170" ry="24" fill="#2a1640" opacity=".16"/><g class="tw">${at(CX, base, 1, cone.replace('M-74 0', 'M-84 0').replace('L74 0', 'L84 0'))}<g class="pile"></g></g></g><g class="nx"></g>`;
        const tw = root.querySelector('.tw'), pile = root.querySelector('.pile'), nx = root.querySelector('.nx');
        let got = 0, lean = 0, ang = 0, time = 0, p = null, el = null, held = false;
        /* where the next scoop belongs, wherever the tower has swayed to */
        const top = () => { const x = lean, y = base - 24 * K - got * step - 940, a = (ang * Math.PI) / 180; return [CX + x * Math.cos(a) - y * Math.sin(a), 940 + x * Math.sin(a) + y * Math.cos(a)]; };
        const serve = () => { const x = got % 2 ? 420 : 1220; p = { x, y: 640, hx: x, hy: 640 }; nx.innerHTML = `<ellipse cx="${x}" cy="${640 + 62 * K}" rx="${110 * K}" ry="${24 * K}" fill="#fff" stroke="#b9afc6" stroke-width="5"/><g data-drag="scoop">${hit(125)}<g class="it">${scoop(cs[got])}</g></g>`; el = nx.querySelector('[data-drag]'); move(el, x, 640, K); anim(el.lastElementChild, [{ transform: 'scale(0)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 300 }); };
        serve(); s.allow = 1;
        s.demo = () => (p ? [[p.hx, p.hy], top()] : null);
        h.setDrag((e, p0) => {
          if (!live(s) || s.locked || !p || p.busy) return null;
          s.touched = true; touch(s); held = true; SFX.pop(); const me = p, dx = p.x - p0.x, dy = p.y - p0.y;
          return {
            move(q) { touch(s); me.x = q.x + dx; me.y = q.y + dy; move(el, me.x, me.y, K); },
            end(q, moved) {
              held = false; if (s.locked || p !== me) return; if (!moved) return restart(el.lastElementChild, 'yay');
              const [tx, ty] = top();
              if (Math.abs(me.x - tx) < reach && me.y < ty + reach && me.y > ty - reach * 1.7) {
                /* it stays a little where she put it, so every tower is a bit crooked */
                lean = clamp(lean + (me.x - tx) * 0.35, -45, 45);
                pile.insertAdjacentHTML('beforeend', at(lean, 0, 1, '').replace('</g>', '') + at(CX, base - 24 * K - got * step, K, `<g class="it">${scoop(cs[got])}</g>`) + '</g>');
                restart(pile.lastElementChild.querySelector('.it'), 'yay'); SFX.tick(got); got++; burst(tx, ty, 10, false); p = null; nx.innerHTML = '';
                if (got < n) return serve();
                pile.insertAdjacentHTML('beforeend', at(CX + lean, base - 24 * K - (got - 1) * step - 92 * K, K, `<g class="it pop-in"><path d="M4 -18 Q10 -52 34 -58" fill="none" stroke="#4a8a3a" stroke-width="6" stroke-linecap="round"/><circle r="26" fill="#E8453C" stroke="#9c2620" stroke-width="5"/><circle cx="-9" cy="-9" r="6" fill="#fff" opacity=".7"/></g>`));
                return solved(s, tx, ty);
              }
              miss(s, el.lastElementChild); me.busy = true; let k0 = 0; const fx = me.x, fy = me.y;
              const back = () => { if (p !== me || !live(s)) return; k0++; const e2 = 1 - Math.pow(1 - k0 / 14, 3); me.x = fx + (me.hx - fx) * e2; me.y = fy + (me.hy - fy) * e2; move(el, me.x, me.y, K); if (k0 < 14) requestAnimationFrame(back); else me.busy = false; };
              back();
            },
          };
        });
        if (amp) loop(s, root, dt => { time += dt; ang = Math.sin(time * 1.1) * amp * (0.4 + (0.6 * got) / n); tw.setAttribute('transform', `rotate(${ang.toFixed(2)} ${CX} 940)`); });
      },
    };

    return { trace, wash, tower, catch: catching, dots, maze, toss, peek };
  };
})(typeof window !== 'undefined' ? window : globalThis);
