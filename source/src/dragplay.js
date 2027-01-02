/* Mari's World: two dragging games, and the menu of game cards for the places that have more than one game.
   Clean up (Mari's House, with Mommy): everything on the floor has a home. Drag it there.
   Dress up (Story Tree Library, with Nana Gail): she picks one or two of the family and dresses them like the storybook pictures, then any way she likes.
   Big closet (same place): straight to dressing them any way she likes, with any place behind them, and a photo.
   Both work with the sound off: pictures show what goes where, and a hand shows how when she pauses.
   Nothing is ever lost, and each game has its own level (1 to 5). */
(function (G) {
  G.MW_DRAGPLAY = h => {
    const { D, A, stage, progress, saveProgress, wait, rnd, pick, pickN, shuffle, SFX, Speech, hit, place, candy, pill, langLines, newScene, alive, homeBtn, guideSvg, burst, restart, anim, svgEl, setProgress, bumpJar, flyStar, act, balloonParty, Stickers, Puzzles, HideSeek, INK } = h;
    const { GUIDES, GENERIC, SHARED, LOCATIONS, COLORS } = D, S = A.S, P = A.polish, dark = A.darken;
    const F = c => `fill="${c}" ${S}`;
    const C = Object.values(COLORS).map(c => c.hex);
    const at = (x, y, s, inner, attrs = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${attrs}>${inner}</g>`;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    /* ---------- shared: levels, hints, rounds ---------- */
    const TOP = 5;
    const raw = g => Math.min(TOP, Math.max(1, progress.level['p_' + g] || 2));
    let s = null, idle = null;
    const live = x => x === s && alive(x.tok);
    const begin = (g, extra) => { s = Object.assign({ tok: null, i: 0, clean: 0, lvl: h.clampLevel(raw(g), TOP) }, extra); return s; };
    const noDemo = () => { const d = stage.querySelector('.demo'); if (d) d.remove(); };
    const nudge = (ms = 8000) => { clearTimeout(idle); const me = s; idle = setTimeout(() => { if (!live(me) || me.locked) return; const d = me.demo && me.demo(); if (d) Puzzles.showHand(d); nudge(11000); }, ms); };
    const touched = () => { noDemo(); nudge(); };
    /* all clean rounds: up a level. None: down one. */
    function saveLevel(g, rounds) { const lv = raw(g); progress.level['p_' + g] = s.clean >= rounds ? Math.min(TOP, lv + 1) : s.clean === 0 ? Math.max(1, lv - 1) : lv; }
    /* glide something from where it was let go to where it belongs */
    function glide(put, from, to, done) { let n = 0; const step = () => { n++; const e = 1 - Math.pow(1 - n / 12, 3); put(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e); if (n < 12) requestAnimationFrame(step); else if (done) done(); }; requestAnimationFrame(step); }
    const unpop = tok => setTimeout(() => { if (alive(tok)) stage.querySelectorAll('.pop-in').forEach(e => e.classList.remove('pop-in')); }, 1100);

    /* ==================== clean up the room ==================== */
    const TT = LOCATIONS.house.tidy;
    const shirt = c => P(`<path d="M-30 -62 L-84 -36 L-68 14 L-44 4 L-46 70 L46 70 L44 4 L68 14 L84 -36 L30 -62 Q0 -36 -30 -62Z" ${F(c)}/>`) + `<path d="M-44 26 L45 26 M-44 46 L46 46" stroke="#fff" stroke-width="9" opacity=".75"/>`;
    const THINGS = {
      toys: () => [A.teddy(), A.ball(pick(C)), A.car(), A.train(), A.robot(), A.rocket(), A.dino(), A.drum()],
      books: () => shuffle(C).slice(0, 4).map(c => A.book(c)),
      clothes: () => { const c = shuffle(C); return [A.sock(c[0]), shirt(c[1]), A.hat(c[2]), shirt(c[3]), A.sock(c[4])]; },
      shoes: () => shuffle(C).slice(0, 4).map(c => A.shoe(c)),
    };
    const KINDS = Object.keys(THINGS);
    const SIGN = { toys: () => A.teddy(), books: () => A.book('#3A7BE0'), clothes: () => shirt('#F25F8B'), shoes: () => A.shoe('#4CB944') };
    /* homes stand on y = 0. in: where the things go (they stay in view). front: drawn over them */
    const wood = '#d99a5c', slots = (xs, y) => xs.map(x => [x, y]);
    const HOMES = {
      toys: { w: 270, tall: 210, k: 0.55, in: [[-68, -122], [66, -122], [0, -134], [-34, -152], [40, -156]],
        back: () => P(`<rect x="-126" y="-128" width="252" height="60" rx="10" ${F('#a8693a')}/>`),
        front: () => P(`<rect x="-134" y="-108" width="268" height="108" rx="16" ${F('#5AA9E6')}/>`) + '<rect x="-116" y="-90" width="232" height="72" rx="10" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 10" opacity=".7"/>' + at(0, -54, 0.34, A.star('#F7C928')) },
      books: { w: 250, tall: 270, k: 0.52, in: [...slots([-66, 0, 66], -190), ...slots([-66, 0, 66], -64)],
        back: () => P(`<rect x="-122" y="-262" width="244" height="262" rx="12" ${F(wood)}/>`) + '<rect x="-104" y="-246" width="208" height="108" fill="#8f5a34"/><rect x="-104" y="-120" width="208" height="108" fill="#8f5a34"/>', front: () => '' },
      clothes: { w: 250, tall: 200, k: 0.55, in: [[-50, -140], [48, -140], [0, -150], [-24, -164], [30, -166]],
        back: () => P(`<ellipse cx="0" cy="-128" rx="104" ry="20" ${F('#a8763c')}/>`),
        front: () => P(`<path d="M-104 -124 L104 -124 L84 0 L-84 0Z" ${F('#e2b577')}/><rect x="-114" y="-136" width="228" height="28" rx="12" ${F('#d19c58')}/>`) + '<path d="M-90 -80 L90 -80 M-86 -44 L86 -44 M-50 -106 L-42 -8 M0 -106 L0 -8 M50 -106 L42 -8" stroke="#c08a48" stroke-width="6" stroke-linecap="round" opacity=".7"/>' },
      shoes: { w: 260, tall: 210, k: 0.52, in: [...slots([-60, 60], -146), ...slots([-60, 60], -52), [0, -146]],
        back: () => P(`<rect x="-126" y="-196" width="20" height="196" rx="8" ${F('#a8693a')}/><rect x="106" y="-196" width="20" height="196" rx="8" ${F('#a8693a')}/><rect x="-122" y="-108" width="244" height="18" rx="8" ${F(wood)}/><rect x="-122" y="-14" width="244" height="18" rx="8" ${F(wood)}/>`), front: () => '' },
    };
    const PLAIN = [
      { edge: 'linear-gradient(#e4ecff 50%, #b98a66 50%)', bg: () => HideSeek.wallpaper('#e4ecff', '#d3defa', '#ffffff', '#c99b76', '#b98a66', '#cdb8f0') + at(330, 210, 0.6, A.moon()) + at(1130, 190, 0.62, A.clock()) },
      { edge: 'linear-gradient(#fdeee2 50%, #cf9568 50%)', bg: () => HideSeek.wallpaper('#fdeee2', '#f8dccd', '#f3c9bb', '#dba57a', '#cf9568', '#f4b8c4') + at(330, 215, 0.62, A.drawing()) + at(1130, 190, 0.62, A.clock()) },
      { edge: 'linear-gradient(#e0f4dc 50%, #cfa06c 50%)', bg: () => HideSeek.wallpaper('#e6f7e1', '#cfeccb', '#ffffff', '#dcb07c', '#cfa06c', '#ffe08a') + at(330, 210, 0.55, A.rainbow()) + at(1130, 210, 0.62, A.drawing()) },
    ];
    /* kinds of homes, and things to put away */
    const MESS = [null, [1, 4], [2, 5], [3, 7], [4, 8], [4, 10]];

    function tidy() {
      if (h.timeIsUp()) return h.bedtimeScreen();
      begin('tidy', { rooms: shuffle([0, 1, 2]) });
      tidyRoom();
    }
    function tidyRoom() {
      const me = s, [nk, nt] = MESS[me.lvl], room = PLAIN[me.rooms[me.i]];
      const kinds = shuffle([nk === 1 ? 'toys' : null, ...shuffle(KINDS)].filter((k, i, a) => k && a.indexOf(k) === i).slice(0, nk));
      const gap = [0, 0, 440, 340, 268][nk], homes = kinds.map((id, i) => ({ id, x: 860 + (i - (nk - 1) / 2) * gap, y: 690, n: 0 }));
      const pool = kinds.map(k => shuffle(THINGS[k]())), things = [];
      for (let i = 0; things.length < nt; i++) { const a = pool[i % nk].pop(); if (a) things.push({ kind: kinds[i % nk], art: a }); }
      const rows = nt > 5 ? 2 : 1, per = Math.ceil(nt / rows);
      shuffle(things).forEach((t, i) => { const r = Math.floor(i / per), n = r ? nt - per : per; t.x = 850 + (i % per - (n - 1) / 2) * Math.min(230, 900 / per) + (rows > 1 ? (r ? 32 : -32) : 0) + rnd(20) - 10; t.y = rows === 1 ? 850 + rnd(60) - 30 : 795 + r * 138 + rnd(16) - 8; t.a = rnd(56) - 28; });
      me.locked = false; me.miss = 0; me.told = new Set(); me.wrongs = 0;
      const K = nt > 7 ? 0.62 : 0.72;
      me.tok = newScene(`${room.bg()}${homes.map((o, i) => { const H = HOMES[o.id]; return at(o.x, o.y, 1, `<g class="it" data-home="${i}"><circle class="glowc" cy="${-H.tall / 2}" r="190" fill="#fff59d"/><ellipse cy="-2" rx="${H.w * 0.54}" ry="18" fill="url(#cshadow)"/>${H.back()}<g class="inside"></g>${H.front()}</g><g class="sign" transform="translate(0 ${-H.tall - 78})"><circle r="60" cy="5" fill="#2a1640" opacity=".16"/><circle r="60" fill="#fff"/>${at(0, 0, 0.48, SIGN[o.id]())}</g>`); }).join('')}
        ${guideSvg('mommy', 120, 985, 0.98, false)}${guideSvg('mari', 268, 990, 0.8, false)}<g id="mess">${things.map((t, i) => at(t.x, t.y, K, `<g class="it pop-in" style="animation-delay:${i * 0.05}s">${hit(108)}<g class="lie" transform="rotate(${t.a})">${t.art}</g></g>`, `data-drag="${i}"`)).join('')}</g>
        ${homeBtn()}<g id="prog" transform="translate(1318 92)"></g>`, room.edge);
      setProgress(me.i, 3); unpop(me.tok);
      const els = [...stage.querySelectorAll('[data-drag]')], homeEl = i => stage.querySelector(`[data-home="${i}"]`);
      const put = (i, x, y, k = K) => els[i].setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})`);
      let left = nt;
      const homeOf = t => homes.findIndex(o => o.id === t.kind);
      me.demo = () => { const t = things.find(x => !x.done); if (!t) return null; const o = homes[homeOf(t)]; return [[t.x, t.y], [o.x, o.y - 90]]; };
      h.setDrag((el, p0) => {
        const i = +el.dataset.drag, t = things[i];
        if (!live(me) || me.locked || t.done || t.busy) return null;
        touched(); SFX.pop(); el.parentNode.appendChild(el);
        const dx = t.x - p0.x, dy = t.y - p0.y; let x = t.x, y = t.y; put(i, x, y, K + 0.1);
        return {
          move(q) { x = q.x + dx; y = q.y + dy; put(i, x, y, K + 0.1); },
          end(q, moved) {
            touched();
            if (!moved) { put(i, t.x, t.y); return restart(el.firstChild, 'yay'); }
            const over = homes.map((o, j) => [Math.abs(o.x - x), j]).filter(([d, j]) => d < Math.min(HOMES[homes[j].id].w / 2 + 50, gap ? gap / 2 : 400) && y < 745 && y > 690 - HOMES[homes[j].id].tall - 170).sort((a, b) => a[0] - b[0])[0];
            if (!over) { /* just moved about: it stays on the floor where she left it */
              const to = [clamp(x, 360, 1330), clamp(y, 770, 945)]; t.busy = true;
              return glide((a, b) => put(i, a, b), [x, y], to, () => { t.x = to[0]; t.y = to[1]; t.busy = false; });
            }
            const o = homes[over[1]];
            if (o.id !== t.kind) { /* it hops back, and its own home lights up */
              me.miss++; me.wrongs++; SFX.soft(); act('think', 1100); restart(homeEl(over[1]), 'wiggle');
              const right = homeEl(homeOf(t)); if (me.lvl <= 3 || me.wrongs >= 2) { right.classList.add('glow'); setTimeout(() => right.classList.remove('glow'), 2600); }
              Speech.say(TT.homes[t.kind], 'mommy'); t.busy = true;
              return glide((a, b) => put(i, a, b), [x, y], [t.x, t.y], () => { t.busy = false; });
            }
            t.done = true; left--; el.remove();
            const H = HOMES[o.id], [hx, hy] = H.in[o.n % H.in.length]; o.n++;
            homeEl(over[1]).querySelector('.inside').insertAdjacentHTML('beforeend', at(hx, hy, H.k, `<g class="it yay">${t.art}</g>`));
            restart(homeEl(over[1]), 'yay'); SFX.ding(); burst(o.x + hx, o.y + hy, 12, false);
            if (!left) return roomDone(me, o.x, o.y - 120);
            if (!me.told.has(o.id)) { me.told.add(o.id); Speech.say(TT.homes[o.id], 'mommy'); }
          },
        };
      });
      SFX.whoosh();
      if (me.i === 0) { act('waving', 1800, true); setTimeout(() => { if (live(me) && left === nt && !stage.querySelector('.demo')) { const d = me.demo(); if (d) Puzzles.showHand(d); } }, 1600); }
      Speech.say(me.i ? TT.more : TT.intro, 'mommy'); nudge(9000);
    }
    async function roomDone(me, x, y) {
      me.locked = true; clearTimeout(idle); me.i++; if (me.miss <= 1) me.clean++;
      const n = me.i; act('dance', 1700, true); SFX.yay(); burst(x, y);
      for (let i = 0; i < 6; i++) setTimeout(() => { if (live(me)) { burst(420 + rnd(860), 780 + rnd(160), 8, false); SFX.tick(i); } }, 250 + i * 170);
      flyStar(x, y, () => { if (live(me)) { setProgress(n, 3); bumpJar(); } });
      await Promise.all([Speech.say([TT.clean, pick(GENERIC.praise)], 'mommy'), wait(2300)]);
      if (!live(me)) return;
      if (me.i < 3) return tidyRoom();
      saveLevel('tidy', 2); progress.stickers.house = (progress.stickers.house || 0) + 1; saveProgress();
      h.setDrag(null); stage.querySelectorAll('[data-home]').forEach(e => { e.parentNode.style.opacity = 0; });
      balloonParty(me.tok); SFX.yay(); Speech.say([TT.end, SHARED.pickSticker], 'mommy');
      await Stickers.reward('house', me.tok, 820, 480, null, { go: tidy, icon: at(0, 0, 0.42, toyBox()) });
      if (live(me)) Speech.say(GENERIC.sticker, 'mommy');
    }
    const toyBox = () => at(0, 88, 0.85, HOMES.toys.back() + at(-62, -140, 0.72, A.teddy()) + at(66, -136, 0.62, A.ball('#E8453C')) + HOMES.toys.front());

    /* ==================== dress up ====================
       Pieces are drawn on a child standing at (0, 0): head centre (0, -223), shoulders -168, waist -78 (see A.person).
       slot: head, body, feet, eyes, neck, back or hand (either hand). layer: where A.person draws it, if not the usual place for its slot. over: hides the hand. look: changes to the child's own clothes.
       pic: [x, y, size], the middle of the piece and how big it is on the rack. */
    const TD = LOCATIONS.library.dress;
    const torso = (c, b = -62, w = 50) => `<path d="M-41 -144 Q-41 -169 -16 -169 L16 -169 Q41 -169 41 -144 L${w} ${b - 12} Q${w + 3} ${b} ${w - 11} ${b} L${11 - w} ${b} Q${-w - 3} ${b} ${-w} ${b - 12}Z" ${F(c)}/>`;
    const both = f => f(-1) + f(1);
    const boot = (c, t, more = () => '') => both(d => `<path d="M${d * 2} ${-t} L${d * 34} ${-t} L${d * 34} -27 Q${d * 52} -25 ${d * 52} -5 Q${d * 52} 6 ${d * 42} 6 L${d * 8} 6 Q${d * 2} 6 ${d * 2} -1Z" ${F(c)}/>${more(d)}`);
    const band = (y, ht, c) => d => `<rect x="${d > 0 ? 1 : -36}" y="${y}" width="35" height="${ht}" rx="5" ${F(c)}/>`;
    const hold = inner => `<g transform="translate(-56 -72)">${inner}</g>`;
    const buttons = (c, ys) => ys.map(y => `<circle cy="${y}" r="5" fill="${c}"/>`).join('');
    const starAt = (x, y, r, c) => `<path d="M0 -10 L3 -3.5 L10 -3 L4.6 1.6 L6.3 8.6 L0 4.8 L-6.3 8.6 L-4.6 1.6 L-10 -3 L-3 -3.5Z" transform="translate(${x} ${y}) scale(${r / 10})" fill="${c}"/>`;
    const PIECES = {
      /* rain */
      rainhat: { slot: 'head', pic: [0, -292, 1], svg: `<path d="M-62 -262 Q-60 -348 0 -350 Q60 -348 62 -262Z" ${F('#F7C928')}/><path d="M-96 -250 Q-70 -286 0 -284 Q70 -286 96 -250 Q50 -262 0 -262 Q-50 -262 -96 -250Z" ${F('#ffdb52')}/><path d="M-30 -330 Q-46 -312 -46 -292" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>` },
      raincoat: { slot: 'body', pic: [0, -106, 1.15], look: { shirt: '#F7C928', sleeve: 92 }, svg: `${torso('#F7C928', -42, 58)}<path d="M0 -150 L0 -46" stroke="#c79a10" stroke-width="3"/><path d="M-30 -168 Q0 -138 30 -168 L36 -152 Q0 -122 -36 -152Z" ${F('#ffdb52')}/>${buttons('#3A7BE0', [-124, -100, -76])}<path d="M-44 -78 L-20 -78 M20 -78 L44 -78" stroke="#c79a10" stroke-width="6" stroke-linecap="round"/>` },
      rainboots: { slot: 'feet', pic: [0, -28, 1.5], svg: boot('#4CB944', 56, d => band(-60, 13, '#7fd86f')(d) + `<circle cx="${d * 18}" cy="-34" r="5" fill="#fff" opacity=".85"/><circle cx="${d * 34}" cy="-12" r="5" fill="#fff" opacity=".85"/>`) },
      umbrella: { slot: 'hand', layer: 'back', pic: [-34, -250, 0.6], svg: `<path d="M-60 -66 L-32 -420" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-146 -318 Q-142 -432 -32 -434 Q78 -432 82 -318 Q63 -336 44 -318 Q25 -336 6 -318 Q-13 -336 -32 -318 Q-51 -336 -70 -318 Q-89 -336 -108 -318 Q-127 -336 -146 -318Z" ${F('#E8453C')}/><path d="M-32 -432 Q-72 -394 -70 -320 M-32 -432 Q10 -394 6 -320" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>` },
      /* snow */
      beanie: { slot: 'head', pic: [0, -306, 1], svg: `<circle cy="-354" r="20" ${F('#ffffff')}/><path d="M-66 -262 Q-68 -342 0 -344 Q68 -342 66 -262Z" ${F('#3A7BE0')}/><path d="M-54 -300 L-36 -316 L-18 -300 L0 -316 L18 -300 L36 -316 L54 -300" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="-76" y="-280" width="152" height="32" rx="14" ${F('#ffffff')}/>` },
      coat: { slot: 'body', pic: [0, -104, 1.15], look: { shirt: '#E8453C', sleeve: 90, pants: '#3a4a78', shorts: false }, svg: `${torso('#E8453C', -48, 60)}<path d="M-46 -126 Q0 -116 46 -126 M-50 -100 Q0 -90 50 -100" fill="none" stroke="#b52f28" stroke-width="4"/><path d="M0 -150 L0 -60" stroke="#fff" stroke-width="5"/><rect x="-64" y="-68" width="128" height="24" rx="12" ${F('#ffffff')}/><path d="M-34 -172 Q0 -140 34 -172 Q48 -156 32 -146 Q0 -124 -32 -146 Q-48 -156 -34 -172Z" ${F('#ffffff')}/>` },
      snowboots: { slot: 'feet', pic: [0, -28, 1.5], svg: boot('#a8693a', 50, d => band(-60, 18, '#ffffff')(d) + `<path d="M${d * 10} -30 L${d * 28} -30 M${d * 10} -20 L${d * 28} -20" stroke="#F7C928" stroke-width="4" stroke-linecap="round"/>`) },
      scarf: { slot: 'neck', pic: [6, -124, 1.25], svg: `<path d="M18 -156 L42 -160 L50 -96 L24 -94Z" ${F('#4CB944')}/><path d="M22 -128 L46 -132 M24 -110 L48 -114" stroke="#fff" stroke-width="6"/><path d="M-48 -172 Q0 -146 48 -172 Q58 -154 46 -146 Q0 -124 -46 -146 Q-58 -154 -48 -172Z" ${F('#4CB944')}/><path d="M-26 -158 L-28 -139 M0 -153 L0 -133 M26 -158 L28 -139" stroke="#fff" stroke-width="6"/>` },
      /* beach */
      sunhat: { slot: 'head', pic: [0, -292, 0.9], svg: `<ellipse cy="-262" rx="112" ry="24" ${F('#f3d387')}/><path d="M-58 -264 Q-58 -340 0 -342 Q58 -340 58 -264 Q0 -248 -58 -264Z" ${F('#f7dd9c')}/><path d="M-59 -284 Q0 -266 59 -284 L58 -264 Q0 -246 -58 -264Z" ${F('#F25F8B')}/><circle cx="44" cy="-272" r="11" ${F('#ffffff')}/><circle cx="44" cy="-272" r="4" fill="#F7C928"/>` },
      swimshirt: { slot: 'body', pic: [0, -114, 1.2], look: { shirt: '#3cc3c9', pants: '#F58A2A', shorts: true }, svg: `${torso('#3cc3c9', -60, 48)}<path d="M-44 -92 q11 -12 22 0 t22 0 t22 0 t22 0 L46 -74 L-46 -74Z" fill="#fff" opacity=".85"/>${starAt(0, -122, 20, '#F7C928')}` },
      sandals: { slot: 'feet', pic: [0, -12, 1.5], look: { shoes: 'skin' }, svg: both(d => `<path d="M${d * 3} -1 L${d * 50} -1 Q${d * 54} 9 ${d * 44} 9 L${d * 8} 9 Q${d * 1} 9 ${d * 3} -1Z" ${F('#c98a4a')}/><path d="M${d * 12} 0 Q${d * 16} -27 ${d * 30} -28 Q${d * 44} -24 ${d * 46} 0" fill="none" stroke="#b03a63" stroke-width="13" stroke-linecap="round"/><path d="M${d * 12} 0 Q${d * 16} -27 ${d * 30} -28 Q${d * 44} -24 ${d * 46} 0" fill="none" stroke="#F25F8B" stroke-width="8" stroke-linecap="round"/><circle cx="${d * 30}" cy="-26" r="7" fill="#F7C928"/>`) },
      sunglasses: { slot: 'eyes', pic: [0, -218, 1.25], svg: `<path d="M-64 -224 L-46 -222 M64 -224 L46 -222 M-8 -222 Q0 -228 8 -222" fill="none" stroke="#d0367f" stroke-width="7" stroke-linecap="round"/>` + both(d => `<rect x="${d > 0 ? 5 : -49}" y="-240" width="44" height="40" rx="17" ${F('#F25F8B')}/><rect x="${d > 0 ? 11 : -43}" y="-234" width="32" height="28" rx="12" fill="#3b3350"/><path d="M${d > 0 ? 18 : -36} -226 L${d > 0 ? 26 : -28} -230" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`) },
      /* castle */
      crown: { slot: 'head', pic: [0, -294, 1.15], svg: `<path d="M-58 -258 L-68 -330 L-34 -298 L0 -346 L34 -298 L68 -330 L58 -258 Q0 -244 -58 -258Z" ${F('#F7C928')}/><circle cx="-68" cy="-332" r="8" ${F('#E8453C')}/><circle cy="-348" r="8" ${F('#3A7BE0')}/><circle cx="68" cy="-332" r="8" ${F('#E8453C')}/><circle cx="-32" cy="-272" r="7" fill="#4CB944"/><circle cy="-270" r="9" fill="#F25F8B"/><circle cx="32" cy="-272" r="7" fill="#4CB944"/>` },
      gown: { slot: 'body', pic: [0, -92, 0.98], look: { shirt: '#9B5DE5', sleeve: 40 }, svg: `<path d="M-40 -92 L40 -92 Q74 -52 82 -18 Q0 2 -82 -18 Q-74 -52 -40 -92Z" ${F('#9B5DE5')}/><path d="M-14 -88 Q-30 -40 -34 -8 L34 -8 Q30 -40 14 -88Z" fill="#c9a5f5"/><path d="M-80 -20 Q0 0 80 -20" fill="none" stroke="#F7C928" stroke-width="7" stroke-linecap="round"/>${torso('#9B5DE5', -80, 42)}<rect x="-43" y="-96" width="86" height="15" rx="7" ${F('#F7C928')}/>${starAt(0, -128, 14, '#F7C928')}` },
      slippers: { slot: 'feet', pic: [0, -12, 1.55], look: { shoes: '#F78FB3' }, svg: both(d => `<path d="M${d * 3} -4 Q${d * 4} -24 ${d * 22} -24 Q${d * 46} -24 ${d * 52} -4 Q${d * 52} 6 ${d * 42} 6 L${d * 8} 6 Q${d * 3} 6 ${d * 3} -4Z" ${F('#F78FB3')}/>${starAt(d * 30, -15, 10, '#fff6c9')}<circle cx="${d * 14}" cy="-8" r="2.5" fill="#fff"/><circle cx="${d * 44}" cy="-4" r="2.5" fill="#fff"/>`) },
      wand: { slot: 'hand', pic: [-76, -112, 1.05], svg: hold(`<path d="M8 28 L-34 -64" stroke="#7a3fc4" stroke-width="10" stroke-linecap="round"/><path d="M0 -26 L7.8 -9.1 L26 -7.8 L12 4.2 L16.4 22.4 L0 12.5 L-16.4 22.4 L-12 4.2 L-26 -7.8 L-7.8 -9.1Z" transform="translate(-40 -80) scale(1.25)" ${F('#F7C928')}/>`) },
      /* pirate */
      piratehat: { slot: 'head', pic: [0, -298, 0.92], svg: `<path d="M-108 -262 Q-84 -290 -62 -322 Q0 -372 62 -322 Q84 -290 108 -262 Q50 -276 0 -252 Q-50 -276 -108 -262Z" ${F('#3a3547')}/><path d="M-98 -267 Q-50 -282 0 -260 Q50 -282 98 -267" fill="none" stroke="#F7C928" stroke-width="6" stroke-linecap="round"/><path d="M-20 -310 Q-20 -334 0 -334 Q20 -334 20 -310 Q20 -300 11 -298 L11 -290 L-11 -290 L-11 -298 Q-20 -300 -20 -310Z" fill="#fff"/><circle cx="-8" cy="-312" r="5" fill="#3a3547"/><circle cx="8" cy="-312" r="5" fill="#3a3547"/>` },
      piratevest: { slot: 'body', pic: [0, -112, 1.2], look: { shirt: '#ffffff', sleeve: 70, pants: '#3a4a78', shorts: false }, svg: `${torso('#ffffff', -60, 48)}<path d="M-38 -140 L38 -140 M-40 -118 L40 -118 M-42 -96 L42 -96" stroke="#E8453C" stroke-width="11"/>` + both(d => `<path d="M${d * 22} -169 Q${d * 41} -167 ${d * 41} -144 L${d * 49} -62 L${d * 26} -62 Q${d * 14} -120 ${d * 22} -169Z" ${F('#8a4b2a')}/>`) + `<rect x="-49" y="-78" width="98" height="17" rx="6" ${F('#3a3547')}/><rect x="-12" y="-82" width="24" height="25" rx="5" fill="none" stroke="#F7C928" stroke-width="6"/>` },
      pirateboots: { slot: 'feet', pic: [0, -28, 1.5], svg: boot('#5a3a2a', 54, d => band(-60, 16, '#8a5a3a')(d) + `<rect x="${d * 20 - 8}" y="-26" width="16" height="13" rx="3" fill="none" stroke="#F7C928" stroke-width="5"/>`) },
      eyepatch: { slot: 'eyes', pic: [4, -226, 1.2], svg: `<path d="M-62 -238 Q0 -262 62 -214" fill="none" stroke="#3a3547" stroke-width="6" stroke-linecap="round"/><path d="M4 -238 L46 -232 Q48 -196 26 -196 Q4 -200 4 -238Z" ${F('#3a3547')}/>` },
      /* space */
      helmet: { slot: 'head', pic: [0, -232, 0.72], svg: `<circle cy="-232" r="112" fill="#bfe7ff" opacity=".12"/><circle cy="-232" r="112" fill="none" stroke="#8b93ad" stroke-width="17"/><circle cy="-232" r="112" fill="none" stroke="#ffffff" stroke-width="10"/><path d="M-78 -274 Q-60 -314 -22 -324" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".85"/><rect x="-60" y="-140" width="120" height="22" rx="11" ${F('#ffffff')}/><circle cx="-112" cy="-232" r="15" ${F('#F58A2A')}/><circle cx="112" cy="-232" r="15" ${F('#F58A2A')}/>` },
      spacesuit: { slot: 'body', pic: [0, -108, 1.2], look: { shirt: '#f4f6fb', sleeve: 92, pants: '#f4f6fb', shorts: false }, svg: `${torso('#ffffff', -56, 52)}<path d="M-42 -146 L-48 -66 M42 -146 L48 -66" stroke="#F58A2A" stroke-width="9" stroke-linecap="round"/><rect x="-28" y="-122" width="56" height="36" rx="8" ${F('#9fb4d8')}/><circle cx="-14" cy="-104" r="6" fill="#E8453C"/><circle cx="2" cy="-104" r="6" fill="#4CB944"/><circle cx="17" cy="-104" r="6" fill="#F7C928"/>` },
      spaceboots: { slot: 'feet', pic: [0, -28, 1.5], svg: boot('#ffffff', 52, d => band(-58, 14, '#F58A2A')(d) + `<path d="M${d * 6} -2 L${d * 48} -2" stroke="#6b7a99" stroke-width="9" stroke-linecap="round"/>`) },
      jetpack: { slot: 'back', pic: [0, -96, 0.95], svg: both(d => `<path d="M${d * 52} -62 Q${d * 66} -6 ${d * 78} -62Z" fill="#F58A2A"/><path d="M${d * 58} -62 Q${d * 66} -30 ${d * 73} -62Z" fill="#FFE28A"/><path d="M${d * 40} -66 L${d * 40} -146 Q${d * 42} -176 ${d * 65} -186 Q${d * 88} -176 ${d * 90} -146 L${d * 90} -66Z" ${F('#5AA9E6')}/><path d="M${d * 40} -128 L${d * 90} -128" stroke="#fff" stroke-width="9"/>`) + `<rect x="-42" y="-130" width="84" height="34" rx="8" ${F('#9fb4d8')}/>` },
      /* firefighter */
      firehat: { slot: 'head', pic: [0, -292, 1], svg: `<path d="M-98 -250 Q-60 -274 0 -272 Q60 -274 98 -250 Q50 -238 0 -240 Q-50 -238 -98 -250Z" ${F('#c9302a')}/><path d="M-64 -258 Q-64 -340 0 -344 Q64 -340 64 -258 Q0 -244 -64 -258Z" ${F('#E8453C')}/><path d="M0 -342 L0 -314" stroke="#c9302a" stroke-width="10" stroke-linecap="round"/><path d="M-24 -312 L24 -312 L22 -276 Q0 -258 -22 -276Z" ${F('#F7C928')}/><path d="M0 -304 Q14 -288 8 -278 Q0 -270 -8 -278 Q-14 -288 0 -304Z" fill="#E8453C"/>` },
      firecoat: { slot: 'body', pic: [0, -106, 1.15], look: { shirt: '#4a4f66', sleeve: 92, pants: '#4a4f66', shorts: false }, svg: `${torso('#4a4f66', -46, 57)}<path d="M-46 -108 L46 -108 M-54 -62 L54 -62" stroke="#F7E04A" stroke-width="13"/><path d="M-46 -108 L46 -108 M-54 -62 L54 -62" stroke="#fff" stroke-width="4"/><path d="M0 -152 L0 -50" stroke="#2b2f42" stroke-width="4"/><path d="M-30 -168 Q0 -142 30 -168 L34 -154 Q0 -128 -34 -154Z" ${F('#E8453C')}/>` },
      fireboots: { slot: 'feet', pic: [0, -28, 1.5], svg: boot('#3a3547', 56, d => band(-60, 13, '#F7C928')(d) + `<path d="M${d * 38} -22 Q${d * 50} -20 ${d * 50} -2" fill="none" stroke="#F7C928" stroke-width="7" stroke-linecap="round"/>`) },
      hose: { slot: 'hand', pic: [-96, -92, 0.95], svg: hold(`<path d="M10 6 Q30 44 -4 56 Q-40 66 -30 86" fill="none" stroke="#a82822" stroke-width="17" stroke-linecap="round"/><path d="M10 6 Q30 44 -4 56 Q-40 66 -30 86" fill="none" stroke="#E8453C" stroke-width="11" stroke-linecap="round"/><path d="M18 -6 L6 14 L-36 -18 L-26 -34Z" ${F('#F7C928')}/>${[[-50, -40, 11], [-72, -58, 13], [-62, -28, 8], [-94, -52, 9], [-86, -82, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6fc3f5" stroke="#3a8fc7" stroke-width="3"/>`).join('')}`) },
      /* only when she chooses for herself */
      bunnyears: { slot: 'head', pic: [0, -332, 0.95], svg: both(d => `<path d="M${d * 14} -286 Q${d * 10} -390 ${d * 44} -396 Q${d * 76} -390 ${d * 54} -280Z" ${F('#ffffff')}/><path d="M${d * 26} -296 Q${d * 24} -368 ${d * 43} -374 Q${d * 60} -368 ${d * 46} -292Z" fill="#F9B4CC"/>`) + `<path d="M-66 -262 Q0 -314 66 -262" fill="none" stroke="#d0367f" stroke-width="17" stroke-linecap="round"/><path d="M-66 -262 Q0 -314 66 -262" fill="none" stroke="#F25F8B" stroke-width="11" stroke-linecap="round"/>` },
      partyhat: { slot: 'head', pic: [0, -330, 1], svg: `<path d="M0 -398 L52 -274 Q0 -258 -52 -274Z" ${F('#5AA9E6')}/><circle cy="-398" r="16" ${F('#F7C928')}/>${[[-6, -350, '#F25F8B'], [16, -320, '#F7C928'], [-20, -310, '#fff'], [-28, -282, '#4CB944'], [6, -290, '#F25F8B'], [34, -286, '#fff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}` },
      heroshirt: { slot: 'body', pic: [0, -114, 1.2], look: { shirt: '#3A7BE0', sleeve: 92, pants: '#3A7BE0', shorts: false }, svg: `${torso('#3A7BE0', -60, 48)}<path d="M0 -152 L32 -138 Q30 -104 0 -90 Q-30 -104 -32 -138Z" ${F('#F7C928')}/>${starAt(0, -122, 18, '#E8453C')}<rect x="-49" y="-78" width="98" height="16" rx="6" ${F('#F7C928')}/>` },
      cape: { slot: 'back', pic: [0, -88, 0.9], svg: `<path d="M-40 -168 L40 -168 Q92 -90 104 -14 Q78 -30 52 -10 Q26 -30 0 -10 Q-26 -30 -52 -10 Q-78 -30 -104 -14 Q-92 -90 -40 -168Z" ${F('#E8453C')}/><path d="M-44 -110 Q-60 -60 -62 -26 M44 -110 Q60 -60 62 -26" fill="none" stroke="#b52f28" stroke-width="4" stroke-linecap="round"/>` },
    };
    const SETS = { rain: ['raincoat', 'rainhat', 'rainboots', 'umbrella'], snow: ['coat', 'beanie', 'snowboots', 'scarf'], beach: ['swimshirt', 'sunhat', 'sandals', 'sunglasses'], royal: ['gown', 'crown', 'slippers', 'wand'], pirate: ['piratevest', 'piratehat', 'pirateboots', 'eyepatch'], space: ['spacesuit', 'helmet', 'spaceboots', 'jetpack'], fire: ['firecoat', 'firehat', 'fireboots', 'hose'] };
    /* six more costumes, the mixing pieces and the big places are in wardrobe.js */
    const W = G.MW_WARDROBE(h, { F, at, both, torso, boot, band, hold, buttons, starAt });
    Object.assign(PIECES, W.PIECES); Object.assign(SETS, W.SETS);

    /* where a piece goes on the body. Each place holds one piece, so a child can wear glasses, a scarf, a cape and something in each hand. */
    const ANCHOR = { body: [0, -115], head: [0, -270], feet: [0, -20], back: [0, -120], neck: [0, -150], eyes: [0, -220], handL: [-56, -72], handR: [56, -72] };
    const WHERE = Object.keys(ANCHOR), LAYER = { body: 'body', head: 'head', feet: 'feet', back: 'back', neck: 'face', eyes: 'face', handL: 'hand', handR: 'handR' };
    const placeOf = id => PIECES[id].slot === 'hand' ? 'handL' : PIECES[id].slot;
    const kind = id => ['head', 'body', 'feet'].includes(PIECES[id].slot) ? PIECES[id].slot : 'acc';
    /* pieces are drawn on a child. On a grown-up they are moved and stretched: [x scale, y scale, x, y] (sizes from A.person) */
    function fit(who, where) {
      const p = GUIDES[who].look; if (p.kid) return [1, 1, 0, 0];
      const top = p.wheelchair ? -222 : -262, hip = p.wheelchair ? -88 : -128, sy = (hip + 18 - top) / 108, k = 1.15;
      if (where === 'head' || where === 'eyes') return [1, 1, 0, top + 167];
      if (where === 'neck') return [k, 1.1, 0, top + 168 * 1.1];
      if (where === 'feet') return [1.25, 1.25, 0, 0];
      if (where === 'handL') return [k, k, 56 * k - 62, hip + 4 + 72 * k];
      if (where === 'handR') return [k, k, 62 - 56 * k, hip + 4 + 72 * k];
      return [p.belly ? 1.34 : 1.24, sy, 0, top + 168 * sy];
    }
    /* somebody wearing on = {place: piece}. off: the pieces can be dragged off again (child i) */
    function dressed(who, on, off) {
      const base = GUIDES[who].look, look = Object.assign({}, base, { backpack: null }), wear = {};
      if (on.body) Object.assign(look, { cardigan: null, skirt: null, pattern: null, collar: false, buttons: null, belt: null, necklace: null });
      if (on.neck) look.necklace = null;
      if (on.eyes) look.glasses = null;
      WHERE.forEach(w => {
        const id = on[w]; if (!id) return;
        const q = PIECES[id], [kx, ky, x, y] = fit(who, w), hand = w.startsWith('hand'), right = w === 'handR';
        Object.assign(look, q.look);
        const add = (layer, svg) => { wear[layer] = (wear[layer] || '') + `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${right ? -kx : kx} ${ky.toFixed(3)})"${off === undefined ? '' : ` data-drag="off:${off}:${w}"`}>${svg}</g>`; };
        /* the fingers close around whatever is held */
        const fist = hand && !q.over && (right || !q.layer) ? `<circle cx="-56" cy="-73" r="16" ${F(base.skin)}/><ellipse cx="-45" cy="-84" rx="7" ry="9" ${F(base.skin)}/>` : '';
        add(right ? 'handR' : q.layer || LAYER[w], q.svg + fist);
        if (q.front) add('body', q.front);
      });
      if (look.shoes === 'skin') look.shoes = base.skin;
      return A.person(Object.assign(look, { wear }));
    }
    /* a piece on its own, for the rack */
    function icon(id) {
      const q = PIECES[id], [x, y, k] = q.pic, c = q.look && q.look.shirt;
      const arms = c ? both(d => `<path d="M${d * 26} -168 Q${d * 58} -160 ${d * 82} -112 L${d * 58} -94 Q${d * 48} -118 ${d * 36} -128Z" ${F(c)}/>`) : '';
      return `<g transform="scale(${k}) translate(${-x} ${-y})">${P(arms + q.svg)}</g>`;
    }

    /* the storybook pictures, 300 by 300 */
    const flakes = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff"/>`).join('');
    const SCENE = {
      rain: () => `<rect x="-150" y="-150" width="300" height="300" fill="#9db9cf"/><path d="M-150 80 Q0 50 150 80 L150 150 L-150 150Z" fill="#7fb56a"/>${at(-66, -92, 0.62, A.cloudSoft('#e3e9f2'))}${at(76, -100, 0.55, A.cloudSoft('#e3e9f2'))}${[[-110, -40], [-70, -20], [-30, -46], [40, -44], [80, -20], [118, -48], [-120, 20], [-86, 44], [100, 30], [126, 4]].map(([x, y]) => `<path d="M${x} ${y} l-7 20" stroke="#4a90d9" stroke-width="7" stroke-linecap="round"/>`).join('')}<ellipse cx="70" cy="122" rx="56" ry="13" fill="#6fb2e0"/>`,
      snow: () => `<rect x="-150" y="-150" width="300" height="300" fill="#a9d0ee"/><path d="M-150 70 Q-40 40 150 74 L150 150 L-150 150Z" fill="#fff"/>${at(88, 40, 0.62, `<circle cy="60" r="54" fill="#fff" stroke="#9db4cc" stroke-width="5"/><circle cy="-22" r="38" fill="#fff" stroke="#9db4cc" stroke-width="5"/><circle cx="-13" cy="-30" r="5" fill="${INK}"/><circle cx="13" cy="-30" r="5" fill="${INK}"/><path d="M0 -22 L-34 -14 L0 -10Z" fill="#F58A2A"/><path d="M-32 -56 L32 -56 M-20 -58 L-20 -90 L20 -90 L20 -58Z" fill="#3a3547" stroke="#3a3547" stroke-width="7"/>`)}${flakes([[-120, -110], [-80, -60], [-40, -120], [10, -90], [60, -120], [110, -80], [-126, -20], [40, -50], [130, -30], [-100, 20]])}`,
      beach: () => `<rect x="-150" y="-150" width="300" height="300" fill="#8fd8f7"/><rect x="-150" y="0" width="300" height="60" fill="#3aa9e0"/><path d="M-150 52 Q0 34 150 56 L150 150 L-150 150Z" fill="#f3d79a"/><circle cx="92" cy="-94" r="34" fill="#F7C928"/><circle cx="92" cy="-94" r="50" fill="#F7C928" opacity=".3"/>${at(100, 104, 0.42, A.sandcastle())}${at(-104, 112, 0.3, A.starfish())}`,
      royal: () => `<rect x="-150" y="-150" width="300" height="300" fill="#f8cfe0"/><path d="M-150 84 Q0 50 150 84 L150 150 L-150 150Z" fill="#8fd062"/>${P(`<rect x="-112" y="-50" width="224" height="140" ${F('#d9cdf2')}/><rect x="-136" y="-92" width="56" height="182" ${F('#c9b8ec')}/><rect x="80" y="-92" width="56" height="182" ${F('#c9b8ec')}/><path d="M-144 -92 L-108 -142 L-72 -92Z" ${F('#F25F8B')}/><path d="M72 -92 L108 -142 L144 -92Z" ${F('#F25F8B')}/>`)}<circle cx="-108" cy="-54" r="12" fill="#6b4a8e"/><circle cx="108" cy="-54" r="12" fill="#6b4a8e"/><path d="M-30 90 L-30 40 Q0 0 30 40 L30 90Z" fill="#6b4a8e"/>`,
      pirate: () => `<rect x="-150" y="-150" width="300" height="300" fill="#ffd9a6"/><rect x="-150" y="66" width="300" height="84" fill="#3a93cc"/>${P(`<rect x="-6" y="-134" width="12" height="170" ${F('#8a5a2b')}/><path d="M-76 -104 Q0 -86 76 -104 Q92 -50 76 -4 Q0 14 -76 -4 Q-60 -50 -76 -104Z" ${F('#ffffff')}/><path d="M-138 26 L138 26 Q122 98 78 98 L-78 98 Q-122 98 -138 26Z" ${F('#a8693a')}/>`)}<path d="M0 -146 L44 -134 L0 -120Z" fill="#3a3547"/><path d="M-150 92 q19 -14 38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 L150 150 L-150 150Z" fill="#2f7fb8"/>`,
      space: () => `<rect x="-150" y="-150" width="300" height="300" fill="#262b66"/>${[[-120, -120], [-60, -90], [-20, -130], [40, -70], [126, -40], [-130, -20], [120, 40], [-96, 50]].map(([x, y]) => starAt(x, y, 8, '#fff6c0')).join('')}${at(84, -90, 0.5, A.planet())}${at(-88, -20, 0.5, A.rocket())}<path d="M-150 100 Q0 60 150 100 L150 150 L-150 150Z" fill="#c9c6dc"/>`,
      fire: () => `<rect x="-150" y="-150" width="300" height="300" fill="#bfe3f7"/><rect x="-150" y="92" width="300" height="58" fill="#8b8f9e"/>${P(`<path d="M-138 -96 L70 -128 L74 -106 L-134 -74Z" ${F('#e6e9f0')}/><rect x="-140" y="-30" width="190" height="112" rx="10" ${F('#E8453C')}/><path d="M50 -62 L104 -62 L138 14 L138 82 L50 82Z" ${F('#E8453C')}/><path d="M66 -46 L98 -46 L120 8 L66 8Z" ${F('#bfe7ff')}/><rect x="70" y="-84" width="28" height="20" rx="8" ${F('#3A7BE0')}/>`)}<path d="M-140 26 L50 26" stroke="#fff" stroke-width="13"/><path d="M-92 -98 L-88 -84 M-48 -105 L-44 -91 M-4 -112 L0 -98 M40 -119 L44 -103" stroke="#8b93ad" stroke-width="7"/>${[-84, 88].map(x => `<circle cx="${x}" cy="88" r="28" fill="#3a3547"/><circle cx="${x}" cy="88" r="12" fill="#c9ccd6"/>`).join('')}`,
    };

    /* which pieces she needs, and how many other pieces are on the rack */
    const LOOK = [null, { need: 2, other: 1 }, { need: 3, other: 1 }, { need: 3, other: 3 }, { need: 4, other: 4 }, { need: 4, other: 5 }];
    const WHO = ['mari', 'maxi', 'mommy', 'daddy', 'nana', 'papa', 'gail', 'spera', 'mimi', 'grandpa', 'paulo', 'aimee'];
    const SIZE = Object.fromEntries(WHO.map(w => [w, w === 'mari' ? 1.13 : w === 'maxi' ? 1 : w === 'gail' ? 0.94 : 0.9]));
    /* how big A.person draws them */
    const DRAWN = w => { const l = GUIDES[w].look; return l.kid ? (l.tall ? 1.04 : 0.9) : 0.88; };
    let looksLeft = [];

    /* the places to stand in: the costume places, then some from Mari's World */
    const PLACES = [...Object.keys(SETS), 'house', 'farm', 'park', 'lake', 'garden'];
    const placeArt = id => W.WIDE[id] ? W.WIDE[id].art() : h.BACKGROUNDS[id]();
    const placeEdge = id => W.WIDE[id] ? W.WIDE[id].edge : h.BG_EDGE[id];
    const picture = id => (SCENE[id] || W.PICTURES[id])();
    const thumb = id => SETS[id] ? picture(id) : REALPIC[id]();
    const hill = (sky, ground) => `<rect x="-150" y="-150" width="300" height="300" fill="${sky}"/><path d="M-150 44 Q0 14 150 44 L150 150 L-150 150Z" fill="${ground}"/>`;
    const REALPIC = {
      house: () => hill('#bfe7ff', '#8fd062') + at(0, 14, 0.82, A.bHouse()), farm: () => hill('#ffe6b8', '#9fd46a') + at(-10, 10, 0.85, A.bBarn()),
      park: () => hill('#8fd8f7', '#86d35c') + at(-74, 0, 0.62, A.balloon('#E8453C')) + at(0, -14, 0.62, A.balloon('#F7C928')) + at(74, 0, 0.62, A.balloon('#3A7BE0')),
      lake: () => hill('#ffd7a8', '#3a93cc') + P(`<path d="M-120 100 L-40 30 L40 30 L120 100Z" ${F('#b97a42')}/>`) + '<path d="M-98 80 L98 80 M-74 58 L74 58" stroke="#8a5a2b" stroke-width="5"/>' + at(84, 6, 0.42, A.fish ? A.fish('#F58A2A') : A.duck()),
      garden: () => hill('#a9e0fa', '#6dbf4c') + at(-72, 24, 0.66, A.flower('#F25F8B')) + at(4, 10, 0.76, A.flower('#F7C928')) + at(78, 24, 0.66, A.flower('#9B5DE5')),
    };

    /* ---------- who do you want to dress up? One or two of the family ---------- */
    const dress = () => pickWho(false), closet = () => pickWho(true);
    function pickWho(free) {
      if (h.timeIsUp()) return h.bedtimeScreen();
      const me = begin('dress', { free, who: [], on: [{}, {}], place: 'library', locked: false });
      const X = i => 690 + (i % 4) * 182, Y = i => 250 + Math.floor(i / 4) * 205, SPOT = [200, 440];
      me.tok = newScene(`${h.BACKGROUNDS.library()}${SPOT.map(x => `<ellipse cx="${x}" cy="950" rx="104" ry="26" fill="#fff" opacity=".28"/><ellipse cx="${x}" cy="950" rx="104" ry="26" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="16 12"/>`).join('')}<g id="chosen"></g>
        ${rack(580, 120, 770, 666)}<g id="faces">${WHO.map((w, i) => at(X(i), Y(i), 1, `<g class="it pop-in" data-tap="x:who:${w}" style="animation-delay:${i * 0.04}s">${hit(88)}<circle class="ring" r="84" fill="#e3f4ff" stroke="#fff" stroke-width="7"/>${at(0, 6, 0.9, A.head(GUIDES[w].look))}<g class="tick" style="display:none"><circle cx="60" cy="-58" r="24" fill="#4CB944" stroke="#fff" stroke-width="5"/><path d="M49 -58 l8 9 l14 -17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></g>`)).join('')}</g>
        <g id="go" style="opacity:.3">${place(965, 885, 1, `<g class="goin">${hit(95)}${candy(72, '#4CB944', '<path d="M-32 2 L-10 26 L34 -24" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>')}</g>`, 'data-tap="x:go"')}</g>${homeBtn()}`, h.BG_EDGE.library);
      unpop(me.tok); SFX.whoosh();
      const show = fresh => {
        stage.querySelector('#chosen').innerHTML = me.who.map((w, i) => at(SPOT[i], 950, 1.22 * SIZE[w], `<g class="it doll ${w === fresh ? 'yay' : ''}" data-tap="x:who:${w}">${dressed(w, {})}</g>`)).join('');
        WHO.forEach(w => { const g = stage.querySelector(`#faces [data-tap="x:who:${w}"]`), on = me.who.includes(w); g.querySelector('.ring').setAttribute('fill', on ? '#ffe98f' : '#e3f4ff'); g.querySelector('.ring').setAttribute('stroke', on ? '#4CB944' : '#fff'); g.querySelector('.tick').style.display = on ? '' : 'none'; });
        stage.querySelector('#go').style.opacity = me.who.length ? 1 : 0.3; stage.querySelector('.goin').classList.toggle('pulse', me.who.length > 0);
      };
      me.demo = () => me.who.length ? [[965, 885]] : [[X(0), Y(0)]];
      h.setTap((key, el) => {
        if (!live(me) || me.locked) return; touched();
        if (key === 'go') {
          if (!me.who.length) { SFX.soft(); return Puzzles.showHand(me.demo()); }
          me.locked = true; clearTimeout(idle); SFX.yay(); restart(el, 'yay');
          const n = me.who.length;
          if (!free) { if (looksLeft.length < n) looksLeft = shuffle(Object.keys(SETS)); me.looks = looksLeft.splice(0, n); } /* every costume gets a turn */
          return setTimeout(() => { if (live(me)) free ? freeRound() : dressRound(); }, 450);
        }
        const w = key.slice(4), i = me.who.indexOf(w);
        if (i >= 0) { me.who.splice(i, 1); SFX.pop(); return show(); }
        if (me.who.length > 1) me.who.shift(); /* two at a time: the first one makes room */
        me.who.push(w); SFX.ding(); show(w); Speech.say(TD.who(w, GUIDES[w].name), 'gail');
      });
      Speech.say(TD.pick, 'gail'); nudge(7000);
    }
    /* children on stage: {kid, x, y, k}. The same drag code serves the storybook rounds and the free round. */
    function kidSvg(c, i, off) { return at(c.x, c.y, c.k * SIZE[c.kid], `<g class="it doll" data-tap="x:kid:${i}">${dressed(c.kid, s.on[c.n], off ? i : undefined)}</g>`, `id="kid${i}"`); }
    function redraw(kids, i, off) { const g = stage.querySelector('#kid' + i); g.innerHTML = `<g class="it doll" data-tap="x:kid:${i}">${dressed(kids[i].kid, s.on[kids[i].n], off ? i : undefined)}</g>`; return g.firstChild; }
    const spot = (c, where) => { const [kx, ky, x, y] = fit(c.kid, where), a = ANCHOR[where], k = c.k * SIZE[c.kid] * DRAWN(c.kid); return [c.x + (a[0] * kx + x) * k, c.y + (a[1] * ky + y) * k]; };
    const kidAt = (kids, x, y) => kids.map((c, i) => [Math.abs(c.x - x), i]).filter(([d, i]) => d < 115 * kids[i].k && y > kids[i].y - 400 * kids[i].k && y < kids[i].y + 60).sort((a, b) => a[0] - b[0]).map(a => a[1])[0];
    const rackPiece = (id, x, y, k, i) => at(x, y, k, `<g class="it pop-in" style="animation-delay:${i * 0.05}s">${hit(92)}${icon(id)}</g>`, `data-drag="piece:${id}"`);
    const rack = (x, y, w, ht) => P(`<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="34" ${F('#b97a4a')}/>`) + `<rect x="${x + 18}" y="${y + 18}" width="${w - 36}" height="${ht - 36}" rx="22" fill="#fff6e6"/>`;

    function dressRound() {
      const me = s; if (me.i >= me.who.length) return freeRound();
      const lk = me.looks[me.i], cfg = LOOK[me.lvl], need = SETS[lk].slice(0, cfg.need);
      const who = me.who[me.i], kids = [{ kid: who, n: me.i, x: 610, y: 945, k: 1.85 }], host = who !== 'gail';
      /* other pieces come from other costumes, first of all the kinds she needs */
      const others = pickN(shuffle(Object.keys(PIECES).filter(p => !SETS[lk].includes(p) && need.some(n => kind(n) === kind(p)))), cfg.other);
      const items = shuffle([...need, ...others]), cols = items.length > 4 ? 3 : 2, rows = Math.ceil(items.length / cols), gx = cols === 3 ? 188 : 230, gy = rows > 2 ? 215 : 245, H = rows * gy + 50, top = 560 - H / 2;
      const pos = Object.fromEntries(items.map((id, i) => [id, [1088 + (i % cols - (cols - 1) / 2) * gx, top + 25 + gy * (Math.floor(i / cols) + 0.5)]]));
      const clear = me.lvl <= 3; /* up to level 3 the picture shows the clothes; later only the place */
      me.locked = false; me.miss = 0; me.on[me.i] = {};
      const goal = Object.fromEntries(need.map(p => [placeOf(p), p]));
      me.tok = newScene(`${h.BACKGROUNDS.library()}${host ? guideSvg('gail', 165, 985, 1, false) : ''}
        ${at(214, 352, 1, `<g class="it" data-tap="x:look"><rect x="-162" y="-155" width="324" height="324" rx="30" fill="#2a1640" opacity=".18"/><rect x="-162" y="-162" width="324" height="324" rx="30" fill="#fff"/><defs><clipPath id="pg"><rect x="-146" y="-146" width="292" height="292" rx="20"/></clipPath></defs><g clip-path="url(#pg)">${picture(lk)}<g id="goal" style="opacity:${clear ? 1 : 0};transition:opacity .6s">${at(0, 138, 0.66 * SIZE[who], dressed(who, goal))}</g></g></g>`)}
        ${rack(790, top, 596, H)}<g id="dolls">${kidSvg(kids[0], 0)}</g>
        <g id="rack">${items.map((id, i) => rackPiece(id, ...pos[id], cols === 3 ? 0.87 : 1.1, i)).join('')}</g>${homeBtn()}<g id="prog" transform="translate(1318 92)"></g>`, h.BG_EDGE.library);
      setProgress(me.i, 3); unpop(me.tok); SFX.whoosh();
      const showGoal = () => { const g = stage.querySelector('#goal'); if (g) g.style.opacity = 1; };
      me.demo = () => { const p = need.find(n => me.on[me.i][placeOf(n)] !== n); if (!p) return null; if (!clear) showGoal(); return [pos[p], spot(kids[0], placeOf(p))]; };
      h.setTap((k, el) => { if (!live(me)) return; restart(el, 'yay'); if (k === 'look') { touched(); SFX.pop(); if (!me.locked) Speech.say(TD.looks[lk], 'gail'); } else SFX.giggle(); });
      const k0 = cols === 3 ? 0.87 : 1.1;
      h.setDrag((el, p0) => {
        const id = el.dataset.drag.slice(6), where = placeOf(id);
        if (!live(me) || me.locked || el.dataset.busy) return null;
        touched(); SFX.pop(); el.parentNode.appendChild(el);
        const [x0, y0] = pos[id], dx = x0 - p0.x, dy = y0 - p0.y; let x = x0, y = y0;
        const put = (a, b, k = k0) => el.setAttribute('transform', `translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${k})`);
        const back = () => { el.style.display = ''; el.dataset.busy = 1; glide((a, b) => put(a, b), [x, y], [x0, y0], () => { delete el.dataset.busy; }); };
        put(x, y, k0 * 1.15);
        return {
          move(p) { x = p.x + dx; y = p.y + dy; put(x, y, k0 * 1.15); },
          end(p, moved) {
            touched();
            if (!moved) { put(x0, y0); return restart(el.firstChild, 'yay'); }
            if (kidAt(kids, x, y) === undefined) { SFX.soft(); return back(); }
            const [sx, sy] = spot(kids[0], where);
            if (need.includes(id)) {
              el.remove(); me.on[me.i][where] = id; restart(redraw(kids, 0), 'yay'); SFX.ding(); burst(sx, sy, 14, false);
              const last = need.every(n => me.on[me.i][placeOf(n)] === n);
              Speech.say(TD.piece(id, TD.pieces[id]), 'gail').then(() => { if (last && live(me)) lookDone(me, kids); });
              if (last) { me.locked = true; clearTimeout(idle); }
              return;
            }
            /* not from this picture: it goes on for a moment, which looks silly, and comes off again */
            const was = me.on[me.i]; me.miss++; me.locked = true; el.style.display = 'none';
            me.on[me.i] = Object.assign({}, was, { [where]: id }); restart(redraw(kids, 0), 'wiggle'); SFX.giggle(); act('think', 1100);
            Speech.say(TD.silly, 'gail'); if (me.miss >= 2) showGoal();
            setTimeout(() => { if (!live(me)) return; me.on[me.i] = was; redraw(kids, 0); me.locked = false; SFX.pop(); [x, y] = [sx, sy]; back(); }, 1300);
          },
        };
      });
      act('waving', 1800);
      if (me.i === 0) setTimeout(() => { if (live(me) && !me.locked && !Object.keys(me.on[0]).length && !stage.querySelector('.demo')) { const n = need[0]; Puzzles.showHand([pos[n], spot(kids[0], placeOf(n))]); } }, 1700);
      Speech.say(me.i ? TD.looks[lk] : [...(me.lvl > 3 ? [] : [TD.intro]), TD.looks[lk]], 'gail'); nudge(9000);
    }
    async function lookDone(me, kids) {
      me.i++; if (me.miss <= 1) me.clean++;
      const n = me.i, d = stage.querySelector('#kid0 .doll'), [x, y] = [kids[0].x, kids[0].y - 420];
      d.classList.add('guide', 'dance'); act('dance', 1700, true); SFX.yay(); burst(x, y);
      flyStar(x, y, () => { if (live(me)) { setProgress(n, 3); bumpJar(); } });
      await Promise.all([Speech.say(pick(GENERIC.praise), 'gail'), wait(2300)]);
      if (live(me)) dressRound();
    }

    /* ---------- the big closet: anything goes, in any place. Then a photo. ---------- */
    const TABS = ['head', 'body', 'feet', 'acc', 'place'], TABCOL = { head: '#F7C928', body: '#5AA9E6', feet: '#4CB944', acc: '#F78FB3', place: '#9B5DE5' };
    const TABICON = { head: () => icon('crown'), body: () => icon('heroshirt'), feet: () => icon('rainboots'), acc: () => icon('sunglasses'),
      place: () => `<rect x="-78" y="-60" width="156" height="120" rx="14" fill="#fff"/><rect x="-66" y="-48" width="132" height="96" rx="6" fill="#8fd8f7"/><circle cx="36" cy="-20" r="16" fill="#F7C928"/><path d="M-66 48 L-66 18 L-24 -22 L10 20 L30 4 L66 34 L66 48Z" fill="#4CB944"/>` };
    const ORDER = ['eyes', 'neck', 'back', 'hand'];
    const inTab = t => t === 'place' ? PLACES : Object.keys(PIECES).filter(p => kind(p) === t).sort((a, b) => ORDER.indexOf(PIECES[a].slot) - ORDER.indexOf(PIECES[b].slot));
    const hostIn = (me, x, k) => me.who.includes('gail') ? '' : guideSvg('gail', x, 985, k, false);
    function freeRound() {
      const me = s, two = me.who.length > 1, kids = me.who.map((w, i) => ({ kid: w, n: i, x: two ? [385, 685][i] : 530, y: 958, k: two ? 1.42 : 1.7 }));
      let tab = 'body', pos = {}; const page = { head: 0, body: 0, feet: 0, acc: 0, place: 0 };
      me.locked = false;
      me.tok = newScene(`<g id="place">${placeArt(me.place)}</g>${hostIn(me, 128, 0.9)}${rack(846, 160, 540, 700)}
        <g id="tabs"></g><g id="dolls">${kids.map((c, i) => kidSvg(c, i, true)).join('')}</g><g id="rack"></g><g id="more"></g>
        ${place(1030, 930, 1, `<g class="pulse">${hit(85)}${candy(60, '#F25F8B', '<rect x="-36" y="-20" width="72" height="50" rx="10" fill="#fff"/><path d="M-16 -20 L-9 -33 L9 -33 L16 -20Z" fill="#fff"/><circle cy="5" r="17" fill="#F25F8B"/><circle cy="5" r="9" fill="#fff"/>')}</g>`, 'data-tap="x:photo"')}
        ${homeBtn()}<g id="prog" transform="translate(1318 92)"></g>`, placeEdge(me.place));
      setProgress(me.i, me.i + 1); SFX.whoosh(); act('waving', 1800);
      const fill = () => {
        const all = inTab(tab), per = tab === 'place' ? 6 : 9, pages = Math.ceil(all.length / per), ids = all.slice(page[tab] * per, (page[tab] + 1) * per);
        stage.querySelector('#tabs').innerHTML = TABS.map((t, i) => at(908 + i * 104, 232, t === tab ? 1 : 0.86, `<g class="it" data-tap="x:tab:${t}">${hit(54)}<circle r="49" fill="${TABCOL[t]}" stroke="${t === tab ? INK : '#fff'}" stroke-width="6"/>${at(0, 0, 0.4, TABICON[t]())}</g>`)).join('');
        if (tab === 'place') {
          pos = {};
          stage.querySelector('#rack').innerHTML = ids.map((id, i) => at(1116 + (i % 2 ? 122 : -122), 384 + Math.floor(i / 2) * 166, 0.76, `<g class="it pop-in" data-tap="x:place:${id}" style="animation-delay:${i * 0.05}s"><rect x="-152" y="-100" width="304" height="200" rx="28" fill="${id === me.place ? '#4CB944' : '#fff'}"/><rect x="-152" y="-100" width="304" height="200" rx="28" fill="none" stroke="${id === me.place ? '#2f8a3a' : '#d9c3a6'}" stroke-width="5"/><clipPath id="th${id}"><rect x="-138" y="-86" width="276" height="172" rx="18"/></clipPath><g clip-path="url(#th${id})"><g pointer-events="none">${thumb(id)}</g></g></g>`)).join('');
        } else {
          pos = Object.fromEntries(ids.map((id, i) => [id, [1116 + (i % 3 - 1) * 170, 384 + 166 * Math.floor(i / 3)]]));
          stage.querySelector('#rack').innerHTML = ids.map((id, i) => rackPiece(id, ...pos[id], 0.82, i)).join('');
        }
        stage.querySelector('#more').innerHTML = pages < 2 ? '' : Array.from({ length: pages }, (_, i) => `<circle cx="${1116 + (i - (pages - 1) / 2) * 30}" cy="822" r="${i === page[tab] ? 9 : 6}" fill="${i === page[tab] ? TABCOL[tab] : '#d9c3a6'}"/>`).join('') + place(1230, 930, 1, `${hit(85)}${candy(60, '#F58A2A', '<path d="M-24 0 L18 0 M0 -24 L24 0 L0 24" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>')}`, 'data-tap="x:next"');
        unpop(me.tok);
      };
      fill();
      me.demo = () => { const id = Object.keys(pos).find(p => !me.on.some(o => Object.values(o).includes(p))); return id ? [pos[id], spot(kids[kids.length - 1], placeOf(id))] : tab === 'place' ? [[994, 384]] : null; };
      h.setTap((k, el) => {
        if (!live(me) || me.locked) return; touched();
        if (k.startsWith('tab:')) { tab = k.slice(4); SFX.pop(); return fill(); }
        if (k === 'next') { page[tab] = (page[tab] + 1) % Math.ceil(inTab(tab).length / (tab === 'place' ? 6 : 9)); SFX.swoosh(); return fill(); }
        if (k.startsWith('place:')) {
          const id = k.slice(6), same = me.place === id; me.place = id; SFX.sparkle();
          if (!same) {
            const g = stage.querySelector('#place'); g.innerHTML = placeArt(id); h.groundShadows(g); anim(g, [{ opacity: 0.2 }, { opacity: 1 }], { duration: 450 });
            document.documentElement.style.background = document.body.style.background = placeEdge(id);
            stage.querySelectorAll('.doll').forEach(d => restart(d, 'yay'));
          }
          fill(); return Speech.say(TD.place(id, TD.places[id]), 'gail');
        }
        if (k === 'photo') return photo(me, kids);
        restart(el, 'yay'); SFX.giggle();
      });
      h.setDrag((el, p0) => {
        if (!live(me) || me.locked) return null;
        const a = el.dataset.drag.split(':'), off = a[0] === 'off', from = off ? +a[1] : -1, id = off ? me.on[kids[from].n][a[2]] : a[1], q = PIECES[id];
        if (!q) return null;
        touched(); SFX.pop();
        /* the piece in her hand is a copy; the rack always keeps one */
        let g = null, x = p0.x, y = p0.y;
        const lift = () => { if (off) { delete me.on[kids[from].n][a[2]]; redraw(kids, from, true); } g = svgEl(`<g pointer-events="none">${icon(id)}</g>`, stage); };
        const put = () => g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1.05)`);
        return {
          move(p) { if (!g) lift(); x = p.x; y = p.y; put(); },
          end(p, moved) {
            touched(); if (g) g.remove();
            if (!moved) { const t = off ? stage.querySelector(`#kid${from} .doll`) : el.firstChild; SFX.giggle(); return t && restart(t, 'yay'); }
            const i = kidAt(kids, x, y);
            if (i === undefined) return off ? SFX.whoosh() : SFX.soft(); /* off she takes it */
            /* things to hold go in the nearer hand, or in the other one if that is free */
            const on = me.on[kids[i].n]; let where = placeOf(id);
            if (q.slot === 'hand') { const [near, far] = x < kids[i].x ? ['handL', 'handR'] : ['handR', 'handL']; where = on[near] && !on[far] ? far : near; }
            on[where] = id; restart(redraw(kids, i, true), 'yay'); SFX.ding(); burst(...spot(kids[i], where), 12, false);
            Speech.say(TD.piece(id, TD.pieces[id]), 'gail');
          },
        };
      });
      Speech.say(TD.free, 'gail'); nudge(12000);
    }
    async function photo(me, kids) {
      me.locked = true; clearTimeout(idle); noDemo(); h.setDrag(null); const done = me.i + 1;
      await Promise.all([Speech.say(TD.photo, 'gail'), wait(700)]); if (!live(me)) return;
      SFX.tick(6); SFX.pop();
      const pair = kids.map((c, i) => at(kids.length < 2 ? 0 : i ? 132 : -132, 236, 1.02 * SIZE[c.kid], dressed(c.kid, me.on[c.n]))).join('');
      const g = svgEl(`<rect x="-200" y="-300" width="1800" height="1600" fill="#2a1640" opacity=".45"/><g transform="translate(700 490)"><g class="snap"><g transform="rotate(-3)"><rect x="-330" y="-330" width="660" height="720" rx="16" fill="#fff"/><defs><clipPath id="ph"><rect x="-300" y="-300" width="600" height="580" rx="8"/></clipPath></defs><g clip-path="url(#ph)">${at(-406, -321, 0.58, placeArt(me.place))}${pair}</g>${at(0, 336, 0.3, A.heart('#F25F8B'))}</g></g></g><rect class="flash" x="-200" y="-300" width="1800" height="1600" fill="#fff" pointer-events="none"/>`, stage);
      anim(g.querySelector('.flash'), [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: 'forwards' });
      anim(g.querySelector('.snap'), [{ transform: 'scale(.7)' }, { transform: 'scale(1.04)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 600 });
      setTimeout(() => { if (live(me)) { SFX.yay(); burst(700, 250); } }, 500);
      await Promise.all([Speech.say(TD.end, 'gail'), wait(3400)]); if (!live(me)) return;
      flyStar(700, 400, () => { if (live(me)) { setProgress(done, done); bumpJar(); } });
      if (!me.free) saveLevel('dress', me.who.length);
      progress.stickers.library = (progress.stickers.library || 0) + 1; saveProgress();
      /* they stand to the side, still dressed, while she picks a sticker */
      me.tok = newScene(`${placeArt(me.place)}${hostIn(me, 130, 0.9)}${kids.map((c, i) => at(330 + i * 200, 990, 0.82 * SIZE[c.kid], `<g class="it guide dance">${dressed(c.kid, me.on[c.n])}</g>`)).join('')}${homeBtn()}<g id="prog" transform="translate(1318 92)"></g>`, placeEdge(me.place));
      setProgress(done, done); balloonParty(me.tok); SFX.yay(); Speech.say(SHARED.pickSticker, 'gail');
      await Stickers.reward('library', me.tok, 920, 440, null, { go: me.free ? closet : dress, icon: at(0, 0, 0.5, icon('crown')) });
      if (live(me)) Speech.say(GENERIC.sticker, 'gail');
    }

    /* ==================== the menu: one big card for each game ==================== */
    /* somebody looks out from behind a hiding place */
    const hideCard = (id, tint, who, spot, k) => ['hide', LOCATIONS.house.hide.name, tint, () => `<g class="hidwig">${at(0, -76, 0.95, A.head(GUIDES[who].look))}</g>` + at(0, 92, k, HideSeek.SPOTS[spot].cover()), () => HideSeek.play(id)];
    const CARDS = {
      house: [
        ['things', LOCATIONS.house.things, '#ffe3ec', () => at(-70, -86, 0.62, A.hat('#3A7BE0')) + at(72, -84, 0.62, A.ball('#E8453C')) + at(-66, 34, 0.6, A.cup('#F7C928')) + at(74, 30, 0.6, A.shoe('#4CB944'))],
        hideCard('house', '#d6f1ff', 'maxi', 'sofa', 0.74),
        ['tidy', TT.name, '#e6f7d6', () => at(0, -34, 1, toyBox()), tidy],
      ],
      library: [
        ['things', LOCATIONS.library.things, '#efe3ff', () => at(-70, -84, 0.72, A.letter('A', '#E8453C')) + at(72, -80, 0.72, A.letter('B', '#3A7BE0')) + at(0, 28, 0.78, A.letter('M', '#9B5DE5'))],
        ['dress', TD.name, '#fff0c9', () => at(-74, 88, 0.62 * SIZE.mari, dressed('mari', { head: 'crown', body: 'gown', feet: 'slippers' })) + at(76, 88, 0.62, dressed('maxi', { head: 'piratehat', body: 'piratevest', feet: 'pirateboots', eyes: 'eyepatch' })), dress],
        ['closet', TD.closet, '#e6f7d6', () => at(-80, 88, 0.6 * SIZE.mari, dressed('mari', { head: 'flowercrown', body: 'flowerdress', feet: 'petalshoes', back: 'wings', eyes: 'starglasses', handL: 'balloon' })) + at(84, 88, 0.6, dressed('mommy', { head: 'chefhat', body: 'heroshirt', feet: 'rainboots', back: 'cape' })), closet],
      ],
      farm: [
        ['things', LOCATIONS.farm.things, '#fff0c9', () => at(-72, -88, 0.62, A.cow()) + at(74, -88, 0.62, A.pig()) + at(-66, 34, 0.62, A.duck()) + at(74, 30, 0.6, A.horse())],
        hideCard('farm', '#d6f1ff', 'papa', 'hay', 0.76),
      ],
      beach: [
        ['things', LOCATIONS.beach.things, '#fff0c9', () => at(-72, -88, 0.66, A.starfish('#F58A2A')) + at(74, -88, 0.62, A.beachball()) + at(-68, 32, 0.6, A.pail('#3A7BE0')) + at(74, 30, 0.62, A.crab('#E8453C'))],
        hideCard('beach', '#d6f1ff', 'paulo', 'parasol', 0.92),
      ],
      park: [
        ['things', LOCATIONS.park.things, '#ffe3ec', () => at(-84, -66, 0.8, A.balloon('#E8453C')) + at(84, -66, 0.8, A.balloon('#3A7BE0')) + at(0, -36, 0.8, A.balloon('#F7C928'))],
        hideCard('park', '#e6f7d6', 'daddy', 'bigball', 0.66),
      ],
    };
    let busy = false;
    function menu(id) {
      if (h.timeIsUp()) return h.bedtimeScreen();
      clearTimeout(idle); busy = false;
      const L = LOCATIONS[id], who = L.guides[0], two = L.guides[1], cards = CARDS[id], n = cards.length, k = n > 2 ? 0.79 : 1;
      const tok = newScene(`${h.BACKGROUNDS[id]()}${two ? guideSvg(who, 105, 960, 1.05, false) + guideSvg(two, 270, 975, 1.05, false) + guideSvg('mari', 415, 995, 0.85, false) : guideSvg(who, n > 2 ? 160 : 190, 965, n > 2 ? 1.2 : 1.3, false) + guideSvg('mari', n > 2 ? 345 : 400, 985, n > 2 ? 0.92 : 1, false)}
        ${cards.map(([key, name, tint, art], i) => at((n > 2 ? 922 : two ? 945 : 890) + (i - (n - 1) / 2) * (n > 2 ? 312 : 420), 520, k, `<g class="it pop-in" data-tap="x:${key}" style="animation-delay:${0.1 + i * 0.12}s">${hit(200)}<rect x="-185" y="-193" width="370" height="400" rx="44" fill="#2a1640" opacity=".16"/><rect x="-185" y="-200" width="370" height="400" rx="44" fill="#fff"/><rect x="-161" y="-176" width="322" height="270" rx="28" fill="${tint}"/>${art()}${pill(0, 146, langLines(name), { size: 32, pad: 6 }).replace(/<rect[^>]*>/g, '')}</g>`)).join('')}${homeBtn()}`, h.BG_EDGE[id]);
      h.setTap((key, el) => {
        if (busy) return; busy = true; SFX.pop(); restart(el, 'yay');
        const go = cards.find(c => c[0] === key)[4];
        setTimeout(() => { busy = false; if (!alive(tok)) return; if (go) go(); else h.playLocation(id, 'things'); }, 180);
      });
      unpop(tok); act('waving', 2400, true);
      Speech.say([...L.greet, SHARED.pickGame], L.hide ? L.hide.host : who);
    }

    return { menu, tidy, dress, closet, PIECES, SETS, PLACES, WHO, placeArt, picture, icon, dressed, state: () => s };
  };
})(typeof window !== 'undefined' ? window : globalThis);
