/* Mari's World: the third page of Maxi's Puzzle Tent. Eight more picture puzzles:
   building with shapes, turning the tracks, mixed-up family, two halves, small to big, copying a mosaic,
   spot the difference and the close-up window. Like the rest of the tent, none needs sound or reading,
   nothing is ever lost, and each has its own level (1 to 5). puzzles.js runs the rounds and passes in the helpers. */
(function (G) {
  G.MW_BRAINY = k => {
    const { D, A, h, stage, rnd, pick, pickN, shuffle, SFX, burst, restart, anim, at, art, still, sil, card, row, glow, live, miss, solved, dragBoard, wait, hit, SIDED, CX } = k;
    const { COLORS, GUIDES } = D, C = Object.values(COLORS).map(c => c.hex), S = A.S;
    const FRUIT = ['apple', 'banana', 'orange', 'strawberry', 'pear', 'watermelon'];
    const FARM = ['cow', 'pig', 'sheep', 'chick', 'horse', 'dog', 'cat', 'duck'];
    const BUGS = ['butterfly', 'ladybug', 'bee', 'snail'];
    const SEA = ['starfish', 'crab', 'turtle', 'whale', 'fish'];
    const GO = ['car', 'train', 'rocket', 'sailboat'];
    const SWEET = ['icecream', 'cupcake', 'gift', 'drum', 'crown', 'teddy'];
    const TINTED = ['ball', 'cup', 'hat', 'sock', 'shoe', 'fish', 'heart', 'star', 'flower'];
    /* a window onto part of a drawing: [x, y, width, height] in the drawing's own coordinates */
    const cut = (x, y, w, hh, inner) => `<svg x="${x}" y="${y}" width="${w}" height="${hh}" viewBox="${x} ${y} ${w} ${hh}">${inner}</svg>`;
    const head = id => at(0, 6, 1.35, still(A.head(GUIDES[id].look)));
    const FACES = ['mari', 'maxi', 'mommy', 'daddy', 'nana', 'papa', 'gail', 'spera', 'mimi', 'grandpa'];

    /* ---------- build a picture out of shapes ---------- */
    const SHAPE = {
      R: (w, t) => `<rect x="${-w / 2}" y="${-t / 2}" width="${w}" height="${t}" rx="8" `,
      T: (w, t) => `<path d="M0 ${-t / 2} L${w / 2} ${t / 2} L${-w / 2} ${t / 2}Z" `,
      V: (w, t) => `<path d="M0 ${t / 2} L${w / 2} ${-t / 2} L${-w / 2} ${-t / 2}Z" `, /* point down */
      C: w => `<circle r="${w / 2}" `,
      D: (w, t) => `<path d="M${-w / 2} ${t / 2} A${w / 2} ${t} 0 0 1 ${w / 2} ${t / 2}Z" `, /* dome */
      U: (w, t) => `<path d="M${-w / 2} ${-t / 2} A${w / 2} ${t} 0 0 0 ${w / 2} ${-t / 2}Z" `, /* bowl */
      L: (w, t) => `<path d="M${w / 2} ${-t / 2} L${w / 2} ${t / 2} L${-w / 2} ${t / 2}Z" `, /* slope going up to the right */
      J: (w, t) => `<path d="M${-w / 2} ${-t / 2} L${w / 2} ${t / 2} L${-w / 2} ${t / 2}Z" `,
    };
    const r = '#E8453C', b = '#3A7BE0', y = '#F7C928', g = '#4CB944', p = '#9B5DE5', o = '#F58A2A', pk = '#F78FB3', br = '#a8693a', sk = '#7cc4f0';
    const face = (x, yy, s = 1) => at(x, yy, s, '<circle cx="-26" r="9" fill="#3b2a3f"/><circle cx="26" r="9" fill="#3b2a3f"/><path d="M-18 20 Q0 40 18 20" fill="none" stroke="#3b2a3f" stroke-width="6" stroke-linecap="round"/>');
    /* [shape, x, y, width, height, colour], then what appears when it is finished */
    const BUILD = {
      house: [[['T', 0, -110, 380, 170, r], ['R', 0, 85, 300, 210, y]], `<rect x="-36" y="80" width="72" height="108" rx="10" fill="${br}"/><circle cx="18" cy="138" r="6" fill="#fff"/><rect x="-118" y="20" width="62" height="56" rx="8" fill="#fff"/><rect x="56" y="20" width="62" height="56" rx="8" fill="#fff"/>`],
      icecream: [[['D', 0, -80, 260, 140, pk], ['V', 0, 110, 230, 230, o]], face(0, -72)],
      fish: [[['C', 50, 0, 270, 270, o], ['L', -150, 0, 130, 170, y]], face(90, -20)],
      mushroom: [[['D', 0, -80, 380, 190, r], ['R', 0, 95, 150, 150, sk]], `<circle cx="-80" cy="-60" r="26" fill="#fff"/><circle cx="70" cy="-80" r="30" fill="#fff"/>` + face(0, 75)],
      snowman: [[['C', 0, 130, 230, 230, sk], ['C', 0, -58, 146, 146, sk], ['R', 0, -172, 130, 76, p]], face(0, -66, 0.9) + '<circle cy="95" r="9" fill="#3b2a3f"/><circle cy="145" r="9" fill="#3b2a3f"/>'],
      boat: [[['U', 0, 140, 400, 140, r], ['L', -86, -50, 150, 220, y], ['J', 86, -50, 150, 220, b]], face(0, 110)],
      tree: [[['T', 0, -150, 200, 130, g], ['T', 0, -20, 290, 130, g], ['T', 0, 110, 380, 130, g], ['R', 0, 220, 76, 90, br]], '<circle cx="-50" cy="0" r="14" fill="#E8453C"/><circle cx="40" cy="20" r="14" fill="#F7C928"/><circle cx="-70" cy="140" r="14" fill="#3A7BE0"/><circle cx="80" cy="145" r="14" fill="#F78FB3"/>' + at(0, -222, 0.3, art('star'))],
      cat: [[['T', -96, -160, 120, 100, o], ['T', 96, -160, 120, 100, o], ['C', 0, 30, 320, 280, o], ['R', 0, 222, 190, 64, b]], face(0, 0, 1.5) + '<path d="M-150 40 L-90 50 M-150 80 L-90 76 M150 40 L90 50 M150 80 L90 76" stroke="#3b2a3f" stroke-width="5" stroke-linecap="round"/>'],
      truck: [[['R', -80, -40, 260, 190, g], ['R', 122, 0, 130, 110, r], ['C', -130, 110, 96, 96, '#6d7688'], ['C', 110, 110, 96, 96, '#6d7688']], '<rect x="100" y="-34" width="66" height="50" rx="8" fill="#fff"/><circle cx="-130" cy="110" r="18" fill="#fff"/><circle cx="110" cy="110" r="18" fill="#fff"/>' + face(-80, -50)],
      rocket: [[['T', 0, -185, 160, 130, r], ['R', 0, 0, 160, 230, sk], ['L', -135, 65, 100, 130, b], ['J', 135, 65, 100, 130, b], ['V', 0, 175, 110, 110, y]], `<circle cy="-30" r="50" fill="#fff"/>${face(0, -38, 0.85)}`],
      castle: [[['T', -150, -170, 140, 120, p], ['T', 150, -170, 140, 120, p], ['R', -150, 50, 120, 310, pk], ['R', 150, 50, 120, 310, pk], ['R', 0, 105, 170, 200, y]], `<path d="M-40 205 L-40 130 Q0 80 40 130 L40 205Z" fill="${br}"/><rect x="-170" y="-50" width="40" height="56" rx="18" fill="#fff"/><rect x="130" y="-50" width="40" height="56" rx="18" fill="#fff"/>`],
      butterfly: [[['R', 0, 30, 54, 260, br], ['C', 0, -150, 90, 90, br], ['C', -125, -40, 180, 180, pk], ['C', 125, -40, 180, 180, pk], ['C', -105, 125, 140, 140, y], ['C', 105, 125, 140, 140, y]], '<path d="M-16 -192 Q-26 -226 -52 -226 M16 -192 Q26 -226 52 -226" fill="none" stroke="#64401f" stroke-width="7" stroke-linecap="round"/><circle cx="-125" cy="-40" r="36" fill="#fff" opacity=".7"/><circle cx="125" cy="-40" r="36" fill="#fff" opacity=".7"/><circle cx="-13" cy="-155" r="7" fill="#fff"/><circle cx="13" cy="-155" r="7" fill="#fff"/>'],
      train: [[['R', -120, -60, 170, 250, b], ['R', 80, 5, 220, 120, r], ['R', 120, -100, 56, 80, y], ['C', -140, 125, 110, 110, '#6d7688'], ['C', 0, 125, 110, 110, '#6d7688'], ['C', 135, 125, 110, 110, '#6d7688']], '<rect x="-170" y="-150" width="100" height="90" rx="12" fill="#fff"/>' + face(100, 0) + [-140, 0, 135].map(x => `<circle cx="${x}" cy="125" r="20" fill="#fff"/>`).join('') + '<circle cx="130" cy="-170" r="22" fill="#fff"/><circle cx="165" cy="-205" r="30" fill="#fff"/>'],
      robot: [[['R', 0, -150, 180, 130, sk], ['R', 0, 30, 220, 200, p], ['R', -160, 20, 70, 160, o], ['R', 160, 20, 70, 160, o], ['R', -58, 200, 80, 110, b], ['R', 58, 200, 80, 110, b], ['C', 0, -248, 50, 50, r]], face(0, -160, 1.2) + `<circle cx="-46" cy="20" r="18" fill="${y}"/><circle cy="20" r="18" fill="${g}"/><circle cx="46" cy="20" r="18" fill="${r}"/>`],
      flower: [[['C', 0, -90, 120, 120, y], ...[0, 72, 144, 216, 288].map(a => ['C', Math.round(118 * Math.sin(a * Math.PI / 180)), Math.round(-90 - 118 * Math.cos(a * Math.PI / 180)), 112, 112, pk]), ['R', 0, 170, 34, 170, g]], face(0, -98)],
    };
    const PLANS = [null, ['house', 'icecream', 'fish', 'mushroom'], ['snowman', 'boat', 'house', 'mushroom'], ['tree', 'cat', 'truck', 'boat'], ['rocket', 'castle', 'truck', 'tree'], ['butterfly', 'train', 'robot', 'flower']];
    const shape = ([t, , , w, hh, c]) => A.polish(`${SHAPE[t](w, hh)}fill="${c}" ${S}/>`);
    const blocks = {
      icon: () => at(0, -4, 0.38, BUILD.house[0].map((q, i) => at(q[1] + (i ? 0 : 26), q[2] - (i ? 0 : 44), 1, `<g transform="rotate(${i ? 0 : 9})">${shape(q)}</g>`)).join('')),
      build(s, root) {
        s.used = s.used || []; const id = pick(PLANS[s.lvl].filter(x => !s.used.includes(x))); s.used.push(id);
        const [parts, extra] = BUILD[id], K = 1.22, X = 625, Y = 545, l = s.lvl;
        /* easy levels show the colours softly, harder ones only the outline */
        const homes = parts.map(q => ({ x: X + q[1] * K, y: Y + q[2] * K, s: K, r: 105, key: q[0] + q[3] + q[4] + q[5] }));
        root.innerHTML = at(X, 535, 1, card(620, 750)) + parts.map((q, i) => at(homes[i].x, homes[i].y, K, `<g class="slot">${SHAPE[q[0]](q[3], q[4])}fill="${l <= 2 ? q[5] : '#ece8f4'}" ${l <= 2 ? 'fill-opacity=".28"' : ''} stroke="#a99fba" stroke-width="5" stroke-dasharray="14 10"/><g transform="scale(.6)">${glow}</g></g>`)).join('');
        root.querySelectorAll('.slot').forEach((e, i) => { homes[i].el = e; });
        const n = parts.length, rows = Math.ceil(n / 2), spots = n <= 4 ? row(n, 0, 0).map((_, i) => [1160, 545 + (i - (n - 1) / 2) * Math.min(230, 760 / n)]) : Array.from({ length: n }, (_, i) => [n % 2 && i === n - 1 ? 1160 : i % 2 ? 1262 : 1062, 535 + (Math.floor(i / 2) - (rows - 1) / 2) * (720 / rows)]);
        const size = Math.min(185, 680 / (n <= 4 ? n : rows)), order = shuffle(parts.map((_, i) => i));
        s.allow = 1;
        s.finish = () => { root.insertAdjacentHTML('beforeend', at(X, Y, K, `<g class="it" pointer-events="none">${extra}</g>`)); anim(root.lastElementChild.firstChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 }); };
        dragBoard(s, root, order.map((i, j) => { const q = parts[i], z = Math.min(1, size / Math.max(q[3], q[0] === 'C' ? q[3] : q[4])); return { x: spots[j][0], y: spots[j][1], s: z, lift: K, key: homes[i].key, html: shape(q) }; }), homes, {
          loose: true, zero: true,
          drop(pc, t, el, put, i) { t.full = true; t.el.style.opacity = 0; put(i, t.x, t.y, t.s); if (homes.every(q => q.full)) s.finish(); },
        });
      },
    };

    /* ---------- turn the tracks until the train can get home ---------- */
    const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]]; /* up, right, down, left */
    const WAYS = {
      rail: { go: 'train', bg: '#cdeab4', draw: bend => { const line = d => bend ? `<path d="M-50 ${-d} A${50 + d} ${50 + d} 0 0 1 ${d} 50"` : `<path d="M-50 ${d} L50 ${d}"`; return `${line(0)} fill="none" stroke="#a8693a" stroke-width="46" stroke-dasharray="8 ${bend ? 7.7 : 8.7}" stroke-dashoffset="-4"/>${line(13)} fill="none" stroke="#6d7688" stroke-width="6"/>${line(-13)} fill="none" stroke="#6d7688" stroke-width="6"/>`; } },
      road: { go: 'car', bg: '#cdeab4', draw: bend => { const d = bend ? 'M-50 0 A50 50 0 0 1 0 50' : 'M-50 0 L50 0'; return `<path d="${d}" fill="none" stroke="#6d7688" stroke-width="46"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="11 9"/>`; } },
      river: { go: 'sailboat', bg: '#f7e3b0', draw: bend => { const d = bend ? 'M-50 0 A50 50 0 0 1 0 50' : 'M-50 0 L50 0'; return `<path d="${d}" fill="none" stroke="#3f8fd0" stroke-width="52"/><path d="${d}" fill="none" stroke="#6bb8ee" stroke-width="40"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 16" opacity=".8"/>`; } },
    };
    function route(cols, rows, min) {
      let best = [];
      for (let t = 0; t < 400 && best.length < min; t++) {
        const cells = [[0, rnd(rows)]], seen = new Set([cells[0].join()]);
        for (;;) {
          const [x, yy] = cells[cells.length - 1]; if (x === cols - 1 && (cells.length >= min || rnd(3) === 0)) break;
          const next = DIR.map(([a, c]) => [x + a, yy + c]).filter(q => q[0] >= 0 && q[0] < cols && q[1] >= 0 && q[1] < rows && !seen.has(q.join()));
          if (!next.length) break; const q = pick(next); cells.push(q); seen.add(q.join());
        }
        if (cells[cells.length - 1][0] === cols - 1 && cells.length > best.length) best = cells;
      }
      return best.length ? best : Array.from({ length: cols }, (_, i) => [i, 0]);
    }
    const tracks = {
      icon: () => at(-38, 18, 0.72, `<rect x="-50" y="-50" width="100" height="100" rx="10" fill="#cdeab4"/>${WAYS.rail.draw(false)}`) + at(40, 18, 0.72, `<rect x="-50" y="-50" width="100" height="100" rx="10" fill="#cdeab4"/><g transform="rotate(28)">${WAYS.rail.draw(false)}</g>`) + at(-38, -20, 0.5, art('train')) + '<path d="M22 -46 A34 34 0 0 1 66 -36 M68 -54 L67 -34 L48 -37" fill="none" stroke="#F58A2A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
      build(s, root) {
        const l = s.lvl, [cols, rows, min] = [null, [3, 2, 3], [3, 2, 4], [4, 3, 6], [5, 3, 8], [5, 4, 11]][l];
        s.ways = s.ways || shuffle(Object.keys(WAYS)); const W = WAYS[s.ways[s.i % 3]], P = route(cols, rows, min), N = P.length;
        const size = Math.min(200, 820 / cols, 740 / rows), K = size / 100, X0 = 830 - (cols * size) / 2, Y0 = 545 - (rows * size) / 2;
        const mid = ([x, yy]) => [X0 + (x + 0.5) * size, Y0 + (yy + 0.5) * size];
        const dirTo = (a, c) => DIR.findIndex(d => a[0] + d[0] === c[0] && a[1] + d[1] === c[1]);
        /* the two sides each piece must join */
        const T = P.map((c, i) => { const from = i ? dirTo(c, P[i - 1]) : 3, to = i < N - 1 ? dirTo(c, P[i + 1]) : 1, bend = (from + 2) % 4 !== to; return { c, from, to, bend }; });
        const ok = t => { const [a, z] = t.bend ? [3, 2] : [3, 1], q = [(a + t.rot) % 4, (z + t.rot) % 4]; return q.includes(t.from) && q.includes(t.to); };
        T.forEach((t, i) => { t.rot = 0; while (!ok(t)) t.rot++; if (i || l > 1) t.rot += t.bend ? 1 + rnd(3) : 1; });
        const grass = []; for (let x = 0; x < cols; x++) for (let yy = 0; yy < rows; yy++) if (!P.some(q => q[0] === x && q[1] === yy)) grass.push([x, yy]);
        const A0 = mid(P[0]), Z0 = mid(P[N - 1]), stub = (x, yy) => at(x, yy, K, `<rect x="-50" y="-50" width="100" height="100" fill="${W.bg}"/>${W.draw(false)}`);
        const startX = A0[0] - size * 0.96, endX = Z0[0] + size * 0.96;
        root.innerHTML = `<rect x="${X0 - 14}" y="${Y0 - 14}" width="${cols * size + 28}" height="${rows * size + 28}" rx="24" fill="#fff"/>${stub(startX - size * 0.02, A0[1])}${stub(endX + size * 0.02, Z0[1])}
          ${grass.map(c => at(...mid(c), K, `<rect x="-48" y="-48" width="96" height="96" rx="10" fill="${W.bg}" opacity=".55"/>${at(0, 0, 0.34, art(pick(['tree', 'flower', 'mushroom', 'cow', 'sheep', 'duck'])))}`)).join('')}
          ${T.map((t, i) => at(...mid(t.c), K, `<g class="it pop-in" data-tap="x:${i}" style="animation-delay:${i * 0.05}s"><rect class="bed" x="-48" y="-48" width="96" height="96" rx="10" fill="${W.bg}"/>${cut(-50, -50, 100, 100, `<g class="tk" style="transition:transform .2s;transform:rotate(${t.rot * 90}deg)">${W.draw(t.bend)}</g>`)}</g>`)).join('')}
          ${at(endX + 6, Z0[1] - size * 0.22, Math.min(0.95, K * 0.5), `<g class="it goal">${pick([art('teddy'), at(0, 0, 1.3, still(A.head(GUIDES.mari.look))), art('gift')])}</g>`)}<g class="go" pointer-events="none"><g class="it">${art(W.go)}</g></g>`;
        const go = root.querySelector('.go'), els = [...root.querySelectorAll('[data-tap]')], V = Math.min(0.85, K * 0.45);
        const put = (x, yy, f = 1) => go.setAttribute('transform', `translate(${x.toFixed(1)} ${(yy - 30 * V).toFixed(1)}) scale(${V * f} ${V})`);
        put(startX - size * 0.1, A0[1]);
        /* the ground lights up as far as the train could already drive */
        let was = -1;
        const light = () => { let n = 0; while (n < N && ok(T[n])) n++; els.forEach((e, i) => e.querySelector('.bed').setAttribute('fill', i < n ? '#fff07a' : W.bg)); if (n > was && was >= 0) SFX.ding(); was = n; return n; };
        light();
        s.allow = 1 + Math.floor(N / 2);
        s.demo = () => { const i = T.findIndex(t => !ok(t)); return i < 0 ? null : [mid(T[i].c)]; };
        s.tap = async i => {
          const t = T[+i]; s.touched = true; if (ok(t)) s.miss++; /* it was already right */
          t.rot++; els[+i].querySelector('.tk').style.transform = `rotate(${t.rot * 90}deg)`; SFX.pop();
          if (light() < N) return;
          s.locked = true; await wait(350); if (!live(s)) return;
          const line = [[startX - size * 0.1, A0[1]]];
          T.forEach(q => {
            const m = mid(q.c), e = d => [m[0] + DIR[d][0] * size / 2, m[1] + DIR[d][1] * size / 2], a = e(q.from), z = e(q.to);
            if (!q.bend) return line.push(a, z);
            const o2 = [a[0] + z[0] - m[0], a[1] + z[1] - m[1]];
            for (let j = 0; j <= 8; j++) { const w = (j / 8) * Math.PI / 2; line.push([o2[0] + (a[0] - o2[0]) * Math.cos(w) + (z[0] - o2[0]) * Math.sin(w), o2[1] + (a[1] - o2[1]) * Math.cos(w) + (z[1] - o2[1]) * Math.sin(w)]); }
          });
          line.push([endX - size * 0.12, Z0[1]]);
          const at0 = [0]; for (let j = 1; j < line.length; j++) at0.push(at0[j - 1] + Math.hypot(line[j][0] - line[j - 1][0], line[j][1] - line[j - 1][1]));
          const total = at0[at0.length - 1], ms = 900 + N * 170; let t0 = 0, j = 1, f = 1;
          const step = now => {
            if (!live(s) || !root.contains(go)) return; t0 = t0 || now; const d = Math.min(total, ((now - t0) / ms) * total);
            while (j < line.length - 1 && at0[j] < d) j++;
            const u = (d - at0[j - 1]) / (at0[j] - at0[j - 1] || 1), dx = line[j][0] - line[j - 1][0]; if (Math.abs(dx) > 3) f = Math.sign(dx);
            put(line[j - 1][0] + dx * u, line[j - 1][1] + (line[j][1] - line[j - 1][1]) * u, f);
            if (d < total) return requestAnimationFrame(step);
            restart(root.querySelector('.goal'), 'yay'); solved(s, endX - 40, Z0[1] - 20);
          };
          SFX.whoosh(); requestAnimationFrame(step);
        };
      },
    };

    /* ---------- mixed-up family: tap the head, the shirt or the legs until they look like the photo ---------- */
    /* only grown-ups who stand: their necks and waists line up */
    const TALL = ['mommy', 'daddy', 'nana', 'papa', 'spera', 'mimi', 'grandpa', 'paulo', 'aimee'];
    const STRIPS = [[-392, 164], [-228, 132], [-96, 112]], TONE = ['#ffe3ec', '#e2f0ff', '#e6f7df'];
    const mixup = {
      icon: () => at(0, 76, 0.42, ['mommy', 'daddy', 'nana'].map((id, i) => at([-34, 30, -18][i], 0, 1, cut(-130, STRIPS[i][0], 260, STRIPS[i][1], still(A.person(GUIDES[id].look))))).join('')),
      build(s, root) {
        const l = s.lvl, bands = l === 1 ? [STRIPS[0], [-228, 244]] : STRIPS, n = [0, 2, 3, 3, 4, 5][l], who = pickN(TALL, n), draw = who.map(id => still(A.person(GUIDES[id].look)));
        /* the top levels ask for silly mixes */
        const one = rnd(n); let want = bands.map(() => one); if (l >= 4) while (new Set(want).size < 2) want = bands.map(() => rnd(n));
        const now = want.map(w => (w + 1 + rnd(n - 1)) % n), K = 1.8, X = 660, Y = 906;
        const strip = (i, id) => cut(-150, bands[i][0], 300, bands[i][1], `<rect x="-150" y="${bands[i][0]}" width="300" height="${bands[i][1]}" fill="${TONE[i]}"/><g class="who">${draw[id]}</g>`);
        root.innerHTML = at(X, Y - 188 * K, 1, card(300 * K + 36, 408 * K + 36)) + bands.map((_, i) => at(X, Y, K, `<g class="it" data-tap="x:${i}"><g class="st">${strip(i, now[i])}</g><rect class="rim" x="-148" y="${bands[i][0] + 2}" width="296" height="${bands[i][1] - 4}" rx="8" fill="none" stroke="#b9afc6" stroke-width="3" stroke-dasharray="9 7"/></g>`)).join('') +
          at(1180, 520, 1, `<g class="it pop-in"><g transform="rotate(3)">${card(300, 430)}${at(0, 185, 0.9, bands.map((q, i) => cut(-150, q[0], 300, q[1], `<rect x="-150" y="${q[0]}" width="300" height="${q[1]}" fill="${TONE[i]}"/>${draw[want[i]]}`)).join(''))}<rect x="-46" y="-238" width="92" height="34" rx="6" fill="#F7C928" opacity=".85"/></g></g>`);
        const els = [...root.querySelectorAll('[data-tap]')], rim = i => { const e = els[i].querySelector('.rim'), good = now[i] === want[i] && l <= 3; e.setAttribute('stroke', good ? '#4CB944' : '#b9afc6'); e.setAttribute('stroke-width', good ? 8 : 3); e.setAttribute('stroke-dasharray', good ? '0' : '9 7'); };
        s.allow = 1; s.demoAt = 1200;
        s.demo = () => { const i = now.findIndex((w, j) => w !== want[j]); return i < 0 ? null : [[X, Y + (bands[i][0] + bands[i][1] / 2) * K]]; };
        s.tap = k2 => {
          const i = +k2, was = now[i] === want[i]; s.touched = true;
          /* easy levels hold on to a part once it is right */
          if (was && l <= 3) return SFX.soft(); if (was) s.miss++;
          now[i] = (now[i] + 1) % n; els[i].querySelector('.st').innerHTML = strip(i, now[i]); anim(els[i].querySelector('.who'), [{ transform: 'translateX(260px)' }, { transform: 'translateX(0)' }], { duration: 220, easing: 'ease-out' }); SFX.pop(); rim(i);
          if (now[i] === want[i] && l <= 3) SFX.ding();
          if (now.every((w, j) => w === want[j])) { s.locked = true; setTimeout(() => { if (live(s)) solved(s, X, 480); }, 260); }
        };
      },
    };

    /* ---------- two halves make a whole ---------- */
    const half = (side, a) => (side ? cut(0, -125, 125, 250, a) : cut(-125, -125, 125, 250, a));
    const halves = {
      icon: () => at(-14, 0, 0.72, half(0, art('apple'))) + at(18, 8, 0.72, half(1, art('apple'))) + '<path d="M2 -68 L2 70" stroke="#fff" stroke-width="6" stroke-dasharray="10 9" stroke-linecap="round"/>',
      build(s, root) {
        const l = s.lvl, n = [0, 2, 3, 4, 4, 5][l], gap = 1060 / Math.max(n, 3.2), K = Math.min(1.1, gap / 240);
        /* harder levels: things of one kind, then the family's faces or the same thing in many colours */
        const pool = l <= 2 ? pickN([...FARM, ...FRUIT, ...GO, ...SWEET, 'butterfly', 'ladybug', 'robot'], n).map(x => art(x)) : l === 3 ? pickN(pick([FARM, FRUIT, [...SWEET, 'robot', 'alien']]), n).map(x => art(x)) : rnd(2) ? pickN(FACES, n).map(head) : (t => pickN(C, n).map(c => art(t, c)))(pick(['star', 'heart', 'cup', 'hat', 'ball']));
        const homes = row(n, 350, gap).map(([x, yy], i) => ({ x: x + 58 * K, y: yy, s: K, r: Math.max(110, gap * 0.5), key: i }));
        root.innerHTML = homes.map((t, i) => at(t.x - 58 * K, t.y, K, `<g class="slot">${card(232, 250)}${glow}<rect x="2" y="-106" width="104" height="212" rx="18" fill="#f4effb" stroke="#b9afc6" stroke-width="4" stroke-dasharray="12 9"/>${half(0, pool[i])}</g>`)).join('');
        root.querySelectorAll('.slot').forEach((e, i) => { homes[i].el = e; });
        let order; do order = shuffle(pool.map((_, i) => i)); while (order.every((v, i) => v === i)); /* never already in order */
        dragBoard(s, root, row(n, 740, gap).map(([x, yy], i) => ({ x, y: yy, s: K, lift: K * 1.06, key: order[i], html: `<g transform="translate(-58 0)">${half(1, pool[order[i]])}</g>` })), homes, {
          zero: true, drop(pc, t, el, put, i) { t.full = true; t.el.querySelector('rect[stroke-dasharray]').style.opacity = 0; put(i, t.x, t.y, t.s); },
        });
      },
    };

    /* ---------- from small to big ---------- */
    const sizes = {
      icon: () => at(-64, 34, 0.24, art('teddy')) + at(-20, 20, 0.38, art('teddy')) + at(46, 0, 0.6, art('teddy')),
      build(s, root) {
        const l = s.lvl, n = [0, 3, 4, 5, 5, 7][l], [lo, hi] = [null, [0.45, 1.25], [0.42, 1.2], [0.42, 1.15], [0.5, 1.15], [0.45, 1.12]][l];
        s.used = s.used || []; const t = pick(['teddy', 'dino', 'robot', 'cat', 'duck', 'cupcake', 'icecream', 'gift', 'ladybug', 'whale', 'pig'].filter(x => !s.used.includes(x))); s.used.push(t);
        const raw = Array.from({ length: n }, (_, i) => lo + ((hi - lo) * i) / (n - 1)), sum = raw.reduce((a, c) => a + 205 * c + 22, 0), f = Math.min(1.05, 1060 / sum), K = raw.map(c => c * f);
        /* things standing side by side on a shelf, spaced by how wide they are */
        const line = (ids, yy) => { const w = ids.map(i => 205 * K[i] + 22 * f), tot = w.reduce((a, c) => a + c, 0); let x = CX - tot / 2; return ids.map((i, j) => { const c = x + w[j] / 2; x += w[j]; return [c, yy - 100 * K[i]]; }); };
        const all = raw.map((_, i) => i), top = line(all, 470), ghost = l <= 3;
        const given = ghost ? [] : [0, n - 1]; /* harder: no shadows, only the smallest and the biggest are there */
        const left = all.filter(i => !given.includes(i)), homes = left.map(i => ({ x: top[i][0], y: top[i][1], s: K[i], r: Math.max(95, 125 * K[i]), key: i }));
        root.innerHTML = `<path d="M${CX - 540} 520 L${CX + 540} 484 L${CX + 540} 524 L${CX - 540} 524Z" fill="#F7C928"/><rect x="${CX - 560}" y="518" width="1120" height="26" rx="13" fill="#a8693a"/>` +
          given.map(i => at(top[i][0], top[i][1] + 8, K[i], art(t))).join('') +
          left.map(i => at(top[i][0], top[i][1], K[i], `<g class="slot">${glow}${ghost ? sil(art(t)) : `<rect x="-88" y="-90" width="176" height="186" rx="30" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-width="8" stroke-dasharray="18 13"/>`}</g>`)).join('');
        /* without shadows every empty space is the same height, so the space itself is no clue */
        root.querySelectorAll('.slot').forEach((e, i) => { homes[i].el = e; if (!ghost) { e.parentNode.setAttribute('transform', `translate(${homes[i].x.toFixed(1)} 405) scale(${Math.min(...K.slice(1)).toFixed(3)})`); } });
        const mixed = (() => { let m; do m = shuffle(left); while (left.length > 2 && m.every((v, i) => v === left[i])); return m; })(), spots = line(mixed, 850);
        s.allow = l >= 4 ? 1 : 0;
        dragBoard(s, root, mixed.map((i, j) => ({ x: spots[j][0], y: spots[j][1], s: K[i], lift: K[i], key: i, html: art(t) })), homes, {
          drop(pc, h2, el, put, i) { h2.full = true; h2.el.style.opacity = 0; put(i, h2.x, h2.y + (ghost ? 0 : 8), h2.s); },
        });
      },
    };

    /* ---------- copy the mosaic ---------- */
    const INKS = { R: r, B: b, Y: y, G: g, P: p, K: pk, O: o };
    const ART4 = [['.RR.', 'RRRR', 'YBBY', 'YBBY'], ['.KK.', 'KYYK', '.KK.', '..G.'], ['.RR.', 'RRRR', '.YY.', '.YY.'], ['O..O', 'OOOO', 'OBBO', '.OO.'], ['.GG.', 'GGGG', 'GGGG', '.OO.']];
    const ART5 = [['.R.R.', 'RRRRR', 'RRRRR', '.RRR.', '..R..'], ['.K.K.', '..Y..', '.K.K.', '..G..', '.GGG.'], ['..Y..', '..YY.', '..Y..', 'RRRRR', '.RRR.'], ['..R..', '.RRR.', 'RRRRR', '.BYB.', '.BYB.'], ['..G..', '.GGG.', 'GGGGG', '..O..', '..O..'], ['P...P', 'PPOPP', '..O..', 'PPOPP', 'P...P']];
    const mosaic = {
      icon: () => at(-44, 0, 0.9, [[-20, -20, r], [20, -20, b], [-20, 20, b], [20, 20, y]].map(([x, yy, c]) => `<rect x="${x - 18}" y="${yy - 18}" width="36" height="36" rx="8" fill="${c}"/>`).join('')) + at(48, 0, 0.9, [[-20, -20, r], [20, -20, b], [-20, 20, '#fff'], [20, 20, '#fff']].map(([x, yy, c]) => `<rect x="${x - 18}" y="${yy - 18}" width="36" height="36" rx="8" fill="${c}" stroke="#b9afc6" stroke-width="2"/>`).join('')),
      build(s, root) {
        const l = s.lvl; let N, M;
        if (l >= 4) { s.pics = s.pics || shuffle(l === 4 ? ART4 : ART5); M = s.pics[s.i % s.pics.length].join('').split(''); N = l === 4 ? 4 : 5; }
        else { N = l === 1 ? 2 : 3; const cs = pickN(Object.keys(INKS).slice(0, 5), l), fill = [0, 2, 4, 6][l] + (l === 1 ? rnd(2) : 0), at1 = pickN(Array.from({ length: N * N }, (_, i) => i), fill); M = Array(N * N).fill('.'); at1.forEach((c, i) => { M[c] = cs[i % l]; }); }
        const inks = shuffle([...new Set(M.filter(c => c !== '.'))]), done = M.map(c => c === '.');
        const grid = (x0, y0, w, f) => M.map((c, i) => f(i, x0 + ((i % N) - (N - 1) / 2) * (w / N), y0 + (Math.floor(i / N) - (N - 1) / 2) * (w / N), w / N)).join('');
        const WX = 1040, WY = 462, W = 520, tile = (z, c, more = '') => `<rect x="${-z / 2 + 5}" y="${-z / 2 + 5}" width="${z - 10}" height="${z - 10}" rx="${z * 0.16}" fill="${c}" ${more}/>`;
        let ink = inks.length === 1 ? 0 : -1;
        const bx = row(inks.length, 862, 170, WX);
        root.innerHTML = at(505, 440, 1, `<g transform="rotate(-2)">${card(390, 390, '#fff')}<rect x="-46" y="-212" width="92" height="34" rx="6" fill="#F7C928" opacity=".85"/></g>`) + `<g transform="rotate(-2 505 440)">${grid(505, 440, 340, (i, x, yy, z) => at(x, yy, 1, tile(z, M[i] === '.' ? '#ece8f4' : INKS[M[i]])))}</g>` +
          at(WX, WY, 1, card(W + 40, W + 40)) + grid(WX, WY, W, (i, x, yy, z) => at(x, yy, 1, `<g class="it" data-tap="x:c${i}"><rect x="${-z / 2}" y="${-z / 2}" width="${z}" height="${z}" fill="#fff" fill-opacity="0.001"/><g class="sq">${tile(z, '#f4effb', 'stroke="#cfc6dc" stroke-width="4"')}</g></g>`)) +
          inks.map((c, i) => at(bx[i][0], 862, 1, `<g class="it pop-in" data-tap="x:b${i}">${hit(80)}<circle class="on" r="76" fill="#fff" style="opacity:0"/>${h.candy(60, INKS[c], `<path d="M-26 -18 L-26 24 Q0 36 26 24 L26 -18Z" fill="#fff" opacity=".95"/><path d="M-26 -18 Q0 -2 26 -18 Q0 -32 -26 -18Z" fill="${INKS[c]}" stroke="#fff" stroke-width="5"/>`)}</g>`)).join('');
        const q = x => root.querySelector(`[data-tap="x:${x}"]`), choose = i => { ink = i; inks.forEach((_, j) => { q('b' + j).querySelector('.on').style.opacity = j === i ? 1 : 0; }); };
        if (ink === 0) choose(0);
        s.allow = 1;
        const spot = i => [WX + ((i % N) - (N - 1) / 2) * (W / N), WY + (Math.floor(i / N) - (N - 1) / 2) * (W / N)];
        s.demo = () => { if (ink < 0) return [bx[0]]; let i = M.findIndex((c, j) => !done[j] && c === inks[ink]); if (i >= 0) return [spot(i)]; i = M.findIndex((_, j) => !done[j]); return i < 0 ? null : [bx[inks.indexOf(M[i])]]; };
        s.tap = (id, el) => {
          s.touched = true; const i = +id.slice(1);
          if (id[0] === 'b') { choose(i); SFX.pop(); return restart(el, 'yay'); }
          if (ink < 0) { SFX.soft(); inks.forEach((_, j) => restart(q('b' + j), 'wiggle')); return; } /* paint first */
          if (M[i] !== '.' && done[i]) return restart(el, 'yay');
          if (M[i] !== inks[ink]) return miss(s, el);
          done[i] = true; el.querySelector('.sq').innerHTML = tile(W / N, INKS[M[i]]); restart(el, 'yay'); SFX.tick(done.filter((d, j) => d && M[j] !== '.').length % 9); const [x, yy] = spot(i); burst(x, yy, 6, false);
          if (done.every(Boolean)) solved(s, WX, WY);
        };
      },
    };

    /* ---------- spot the difference ---------- */
    const differ = {
      icon: () => [-44, 44].map((x, i) => at(x, 0, 0.5, card(150, 200, '#dff4ff') + at(0, -44, 0.42, art('sun')) + at(0, 38, 0.55, art('cat')) + (i ? at(44, -4, 0.3, art('heart')) : ''))).join(''),
      build(s, root) {
        const l = s.lvl, W = 500, H = 640, XL = 555, XR = 1085, Y = 540;
        const sky = [[-165, -230, 0.52], [0, -250, 0.52], [165, -225, 0.52]], land = [[-130, -45, 0.85], [125, -35, 0.85], [-155, 185, 0.72], [20, 130, 0.72], [150, 200, 0.72]];
        const kinds = [null, ['gone', 'swap'], ['gone', 'swap', 'color'], ['gone', 'swap', 'color'], ['gone', 'color', 'flip', 'small'], ['color', 'flip', 'small', 'gone']][l], n = l;
        const up = shuffle(['sun', 'cloud', 'moon', 'planet', 'rocket', 'butterfly', 'bee']), things = shuffle([...FARM, 'dino', 'robot', 'teddy', 'mushroom', 'icecream', 'gift', 'drum', 'car', 'train', 'snail', 'turtle', 'ladybug']);
        /* how they differ: which places, and in which way */
        const slots = [...sky.map(q => ({ q, up: true })), ...land.map(q => ({ q }))].slice(l === 1 ? 2 : 0), chosen = pickN(slots.map((_, i) => i).filter(i => l > 1 || !slots[i].up), n), ways = Array.from({ length: n }, (_, i) => kinds[i % kinds.length]);
        if (l <= 2) shuffle(kinds).slice(0, n).forEach((w, i) => { ways[i] = w; });
        const turned = shuffle(SIDED), tint = shuffle(TINTED);
        slots.forEach((t, i) => {
          const c = chosen.indexOf(i), mk = () => art((t.up ? up : things).pop());
          if (c < 0) { t.a = t.b = l >= 3 && !t.up && rnd(2) ? art(tint.pop(), pick(C)) : mk(); return; }
          const way = ways[c]; t.diff = true;
          if (way === 'color') { const [x, z] = pickN(C, 2), k2 = tint.pop(); t.a = art(k2, x); t.b = art(k2, z); }
          else if (way === 'flip') { t.a = art(turned.pop()); t.b = `<g transform="scale(-1 1)">${t.a}</g>`; }
          else if (way === 'small') { t.a = mk(); t.b = `<g transform="scale(.58)">${t.a}</g>`; }
          else { t.a = mk(); t.b = way === 'gone' ? '' : mk(); }
          if (rnd(2)) [t.a, t.b] = [t.b, t.a];
        });
        const [c1, c2] = pick([['#bfe9ff', '#9bd877'], ['#ffe3c2', '#f3cf86'], ['#e6d6ff', '#a6d98a']]);
        const panel = (X, f) => at(X, Y, 1, `${card(W + 24, H + 24)}<rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="18" fill="${c1}"/><path d="M${-W / 2} -90 Q-120 -135 0 -105 Q140 -70 ${W / 2} -120 L${W / 2} ${H / 2 - 18} Q${W / 2} ${H / 2} ${W / 2 - 18} ${H / 2} L${-W / 2 + 18} ${H / 2} Q${-W / 2} ${H / 2} ${-W / 2} ${H / 2 - 18}Z" fill="${c2}"/>
          ${slots.map((t, i) => at(t.q[0], t.q[1], t.q[2], `<g class="it s${i}" data-tap="x:${i}">${hit(115)}${t[f]}</g>`)).join('')}`);
        root.innerHTML = panel(XL, 'a') + panel(XR, 'b') + '<g class="rings" pointer-events="none"></g>' + row(n, 168, 62).map(([x, yy]) => at(x, yy, 0.27, `<g class="spot"><circle r="104" fill="#fff" opacity=".6"/><g class="full" style="opacity:0">${art('star')}</g></g>`)).join('');
        let got = 0; s.allow = l >= 4 ? 2 : 1; s.demoAt = 2200;
        const both = i => [[XL + slots[i].q[0], Y + slots[i].q[1]], [XR + slots[i].q[0], Y + slots[i].q[1]]];
        /* it shows the first one so she sees what the game is; later only when she is stuck */
        s.stuck = 0;
        s.demo = () => { const i = slots.findIndex(t => t.diff && !t.found); return i >= 0 && ((s.i === 0 && !got) || s.miss >= 2 || s.stuck++) ? both(i) : null; };
        s.tap = (id, el) => {
          const t = slots[+id]; s.touched = true; if (t.found) return;
          if (!t.diff) return miss(s, el);
          t.found = true; s.stuck = 0; SFX.ding();
          const z = 112 * t.q[2];
          both(+id).forEach(([x, yy]) => { root.querySelector('.rings').insertAdjacentHTML('beforeend', `<circle cx="${x}" cy="${yy}" r="${z}" fill="none" stroke="#fff" stroke-width="18"/><circle cx="${x}" cy="${yy}" r="${z}" fill="none" stroke="#E8453C" stroke-width="9"/>`); burst(x, yy, 9, false); });
          root.querySelectorAll('.s' + id).forEach(e => restart(e, 'yay'));
          const f = root.querySelectorAll('.spot .full')[got]; f.style.opacity = 1; anim(f, [{ transform: 'scale(.2)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 400 });
          if (++got === n) solved(s, ...both(+id)[1]);
        };
      },
    };

    /* ---------- the close-up window: who is it? ---------- */
    const closeup = {
      icon: () => `<clipPath id="cuI"><circle r="58" cx="-6" cy="-6"/></clipPath><circle r="62" cx="-6" cy="-6" fill="#dff4ff"/><g clip-path="url(#cuI)">${at(-20, 34, 1.5, art('cow'))}</g><circle r="60" cx="-6" cy="-6" fill="none" stroke="#a8693a" stroke-width="11"/><path d="M40 40 L72 72" stroke="#a8693a" stroke-width="18" stroke-linecap="round"/>`,
      build(s, root) {
        const l = s.lvl, n = [0, 2, 3, 3, 4, 4][l], Z = [0, 2.9, 3.3, 3.8, 4.3, 4.8][l];
        const mixedUp = () => shuffle([FARM, FRUIT, BUGS, GO, SEA]).slice(0, n).map(q => art(pick(q)));
        const list = l <= 2 ? mixedUp() : l < 5 || rnd(2) ? pickN(pick([FARM, FRUIT, [...SEA, 'duck', 'snail'], [...GO, 'robot', 'planet']]), n).map(x => art(x)) : pickN(FACES, n).map(head);
        const T = rnd(n), gap = Math.min(290, 1060 / n), spots = row(n, 770, gap), dx = rnd(60) - 30, dy = rnd(50) - 30, R = 222, Y = 365;
        root.innerHTML = `<defs><clipPath id="cuW"><circle r="${R}"/></clipPath></defs>` + at(CX, Y, 1, `<circle r="${R + 22}" cy="8" fill="#2a1640" opacity=".16"/><circle r="${R}" fill="#eaf6ff"/><g clip-path="url(#cuW)"><g class="zm" style="transition:transform .8s ease-in-out;transform:scale(${Z}) translate(${-dx}px, ${-dy}px)">${list[T]}</g></g><circle r="${R + 8}" fill="none" stroke="#a8693a" stroke-width="26"/><circle r="${R + 8}" fill="none" stroke="#c98a52" stroke-width="12"/>`) +
          spots.map(([x, yy], i) => at(x, yy, Math.min(1, gap / 262), `<g class="it pop-in" data-tap="x:${i}" style="animation-delay:${0.5 + i * 0.1}s">${hit(125)}${card(236, 236)}${glow}${list[i]}</g>`)).join('');
        s.demoAt = 1800; const start = rnd(n);
        s.demo = () => [[CX, Y], spots[s.miss >= 2 ? T : start]];
        s.tap = (i, el) => {
          s.touched = true;
          if (+i !== T) { miss(s, el); if (s.miss >= 2) root.querySelector(`[data-tap="x:${T}"]`).classList.add('glow'); return; }
          s.locked = true; restart(el, 'yay'); SFX.ding(); root.querySelectorAll('[data-tap]').forEach((e, j) => { if (j !== T) e.style.opacity = 0.35; });
          root.querySelector('.zm').style.transform = 'scale(1.65) translate(0px, 0px)';
          setTimeout(() => { if (live(s)) solved(s, CX, Y); }, 800);
        };
      },
    };

    return { blocks, tracks, mixup, halves, sizes, mosaic, differ, closeup };
  };
})(typeof window !== 'undefined' ? window : globalThis);
