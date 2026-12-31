/* Mari's World: stickers. New sticker art, the list of every sticker, the sticker book,
   choosing one after a game, and the pictures she can decorate with them.
   Everything here works without sound. */
(function (G) {
  const A = G.MW_ART, S = A.S, INK = '#3b2a3f';
  const F = c => `fill="${c}" ${S}`;
  const eye = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;
  const smile = (x, y, w) => `<path d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const cheek = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="#ff8fa3" opacity=".6"/>`;
  const arc = (r, c, w = 17) => `<path d="M${-r} 40 A${r} ${r} 0 0 1 ${r} 40" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const wheel = (x, y, r = 20) => `<circle cx="${x}" cy="${y}" r="${r}" ${F('#4a4458')}/><circle cx="${x}" cy="${y}" r="${r * 0.4}" fill="#e6e1ee"/>`;

  /* ---------- new sticker art (about 200 x 200, centred on 0,0) ---------- */
  const N = {
    crown: () => `<path d="M-80 60 L-92 -40 L-44 4 L0 -70 L44 4 L92 -40 L80 60Z" ${F('#F7C928')}/><rect x="-82" y="44" width="164" height="30" rx="8" ${F('#F58A2A')}/>
      ${[[-92, -44, '#E8453C'], [0, -76, '#3A7BE0'], [92, -44, '#4CB944']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="13" ${F(p[2])}/>`).join('')}<path d="M0 10 l14 16 -14 16 -14 -16Z" fill="#E8453C"/>`,
    icecream: () => `<path d="M-46 0 L46 0 L0 98Z" ${F('#e3a857')}/><path d="M-30 30 L20 0 M-16 62 L38 18 M30 30 L-20 0 M16 62 L-38 18" stroke="#b97f35" stroke-width="4"/>
      <circle cx="-28" cy="-22" r="34" ${F('#F78FB3')}/><circle cx="28" cy="-22" r="34" ${F('#8a5a3c')}/><circle cx="0" cy="-58" r="34" ${F('#fff6dc')}/><circle cx="4" cy="-94" r="11" ${F('#E8453C')}/>`,
    cupcake: () => `<path d="M-64 10 L64 10 L48 88 Q0 98 -48 88Z" ${F('#3A9AD9')}/><path d="M-30 14 L-24 88 M0 14 L0 92 M30 14 L24 88" stroke="#fff" stroke-width="6" opacity=".6"/>
      <path d="M-76 14 Q-90 -26 -52 -32 Q-50 -72 -8 -70 Q12 -92 30 -66 Q60 -62 54 -32 Q92 -24 76 14 Q0 34 -76 14Z" ${F('#F78FB3')}/><circle cx="6" cy="-84" r="13" ${F('#E8453C')}/>
      ${[[-40, -8, '#F7C928'], [-10, -36, '#3A7BE0'], [24, -10, '#4CB944'], [34, -40, '#F7C928'], [-6, 6, '#fff'], [52, 0, '#9B5DE5']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${p[2]}"/>`).join('')}`,
    moon: () => `<path d="M30 -88 A90 90 0 1 0 82 48 A72 72 0 1 1 30 -88Z" ${F('#FFE28A')}/>${eye(-46, -2, 8)}${smile(-34, 26, 13)}${cheek(-62, 18)}
      <path d="M58 -52 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2Z" fill="#fff" stroke="#e0b81e" stroke-width="4"/>`,
    unicorn: () => `<path d="M-6 -70 L10 -118 L26 -66Z" ${F('#F7C928')}/><path d="M36 -72 Q98 -58 82 0 Q104 40 62 92 L22 92 Q46 20 20 -50Z" ${F('#F78FB3')}/><path d="M60 -40 Q80 0 56 60" fill="none" stroke="#9B5DE5" stroke-width="13" stroke-linecap="round"/>
      <path d="M30 -78 L44 -104 L56 -66Z" ${F('#ffffff')}/><path d="M-12 92 Q-6 54 -34 52 Q-88 58 -86 22 Q-60 -8 -44 -44 Q-24 -84 22 -76 Q62 -64 58 -8 Q54 40 66 92Z" ${F('#ffffff')}/>${eye(-12, -18, 9)}${cheek(-24, 10)}<circle cx="-68" cy="20" r="4" fill="${INK}"/>${smile(-52, 34, 10)}
      <path d="M14 -76 Q-22 -72 -20 -40 Q4 -46 24 -66Z" ${F('#9B5DE5')}/>`,
    dino: () => `<path d="M10 -20 Q80 -10 96 66 Q70 40 48 62 L40 92 L16 92 L12 70 L-22 70 L-26 92 L-50 92 Q-62 40 -40 6Z" ${F('#5fbf5a')}/>
      ${[[-10, -70, 0], [18, -44, 20], [42, -18, 35], [68, 14, 50]].map(p => `<path d="M-13 6 L0 -20 L13 6Z" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})" fill="#F58A2A"/>`).join('')}
      <path d="M-90 -44 Q-92 -84 -46 -84 Q10 -88 14 -30 Q14 20 -30 20 Q-44 4 -46 -16 Q-88 -10 -90 -44Z" ${F('#6fd069')}/>${eye(-34, -54, 9)}${cheek(-30, -30)}<circle cx="-78" cy="-50" r="4" fill="${INK}"/><path d="M-80 -30 Q-62 -20 -46 -30" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M-46 22 Q-68 26 -64 42" fill="none" stroke="#3f8f3c" stroke-width="11" stroke-linecap="round"/><ellipse cx="-12" cy="46" rx="24" ry="22" fill="#d9f4c4"/>`,
    rainbow: () => `${arc(88, '#E8453C')}${arc(72, '#F58A2A')}${arc(56, '#F7C928')}${arc(40, '#4CB944')}${arc(24, '#3A7BE0')}
      ${[-60, 60].map(x => `<path d="M${x - 38} 62 Q${x - 48} 34 ${x - 18} 34 Q${x} 8 ${x + 20} 34 Q${x + 50} 34 ${x + 38} 62Z" ${F('#ffffff')}/>`).join('')}`,
    car: () => `<path d="M-50 -10 Q-40 -60 -8 -60 L24 -60 Q46 -58 62 -10Z" ${F('#bfe7ff')}/><path d="M6 -60 L6 -10" stroke="#E8453C" stroke-width="9"/><path d="M-96 48 L-96 14 Q-94 -10 -66 -12 L62 -12 Q96 -6 98 26 L98 48Z" ${F('#E8453C')}/><circle cx="88" cy="16" r="9" fill="#FFE28A"/><rect x="-96" y="22" width="194" height="8" fill="#fff" opacity=".5"/>${wheel(-54, 50, 25)}${wheel(54, 50, 25)}`,
    sailboat: () => `<rect x="-5" y="-94" width="10" height="130" rx="4" ${F('#a8693a')}/><path d="M10 -90 L82 22 L10 22Z" ${F('#ffffff')}/><path d="M-10 -70 L-66 22 L-10 22Z" ${F('#F7C928')}/><path d="M-90 36 L90 36 L62 84 L-62 84Z" ${F('#E8453C')}/><path d="M-78 52 L80 52" stroke="#fff" stroke-width="7" opacity=".7"/>`,
    turtle: () => `<ellipse cx="-50" cy="52" rx="17" ry="24" ${F('#8fd06a')}/><ellipse cx="42" cy="52" rx="17" ry="24" ${F('#8fd06a')}/><path d="M70 30 L98 44 L70 48Z" ${F('#8fd06a')}/><circle cx="-78" cy="0" r="30" ${F('#8fd06a')}/><path d="M-66 40 Q-62 -56 4 -56 Q72 -56 76 40Z" ${F('#3f9b52')}/>
      ${[[-28, -4, 15], [12, -24, 16], [44, 8, 14], [4, 18, 14]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#c3e88a"/>`).join('')}${eye(-86, -6, 7)}${smile(-86, 9, 8)}`,
    whale: () => `<path d="M58 10 Q82 -30 62 -62 Q84 -62 90 -40 Q100 -60 112 -52 Q116 -10 82 34Z" ${F('#4a90d9')}/><path d="M-96 14 Q-92 -46 -20 -46 Q46 -44 72 6 Q92 20 80 40 Q40 78 -30 72 Q-96 66 -96 14Z" ${F('#5aa6ec')}/><path d="M-90 34 Q-30 60 50 52 Q10 74 -36 70 Q-80 64 -90 34Z" fill="#e6f4ff"/>${eye(-54, 2, 9)}${smile(-74, 24, 10)}${cheek(-38, 22)}<path d="M-20 -52 Q-22 -80 -44 -84 M-18 -52 Q-14 -82 8 -84" fill="none" stroke="#8fd3f7" stroke-width="9" stroke-linecap="round"/>`,
    rocket: () => `<path d="M-22 60 Q0 120 22 60Z" fill="#F58A2A"/><path d="M-11 60 Q0 96 11 60Z" fill="#FFE28A"/><path d="M-34 12 Q-76 30 -70 74 L-30 54Z" ${F('#3A7BE0')}/><path d="M34 12 Q76 30 70 74 L30 54Z" ${F('#3A7BE0')}/><path d="M0 -100 Q52 -40 34 62 L-34 62 Q-52 -40 0 -100Z" ${F('#ffffff')}/><path d="M0 -100 Q24 -72 33 -42 L-33 -42 Q-24 -72 0 -100Z" ${F('#E8453C')}/><circle cy="-6" r="21" ${F('#8fd3f7')}/>`,
    train: () => `<rect x="-90" y="-60" width="74" height="100" rx="10" ${F('#3A7BE0')}/><rect x="-74" y="-44" width="42" height="36" rx="7" ${F('#fff6dc')}/><rect x="-20" y="-20" width="106" height="60" rx="20" ${F('#E8453C')}/><path d="M34 -20 L28 -62 L66 -62 L60 -20Z" ${F('#F7C928')}/><path d="M80 40 L104 56 L70 56Z" ${F('#F7C928')}/><rect x="-96" y="-74" width="86" height="18" rx="8" ${F('#4CB944')}/>${wheel(-62, 52, 24)}${wheel(-4, 58, 18)}${wheel(46, 58, 18)}<circle cx="60" cy="-84" r="13" fill="#e9e6f2"/><circle cx="82" cy="-96" r="9" fill="#e9e6f2"/>`,
    planet: () => `<circle r="62" ${F('#9B5DE5')}/><path d="M-56 -20 Q0 4 58 -18 M-60 12 Q0 36 60 14" fill="none" stroke="#c9a5f5" stroke-width="11"/><path d="M-60 -14 Q-112 26 -90 40 Q-40 56 40 14 Q112 -26 92 -42 Q82 -50 56 -36" fill="none" stroke="#F7C928" stroke-width="13" stroke-linecap="round"/>${eye(-16, -26)}${eye(18, -26)}${smile(1, -10, 10)}`,
    robot: () => `<path d="M0 -88 L0 -62" stroke="#7f8a99" stroke-width="7"/><circle cy="-92" r="11" ${F('#E8453C')}/><rect x="-54" y="-66" width="108" height="72" rx="18" ${F('#9fd0ea')}/><rect x="-38" y="-52" width="76" height="42" rx="12" fill="#3b4a66"/><circle cx="-17" cy="-32" r="9" fill="#8df0c0"/><circle cx="17" cy="-32" r="9" fill="#8df0c0"/>
      <rect x="-42" y="10" width="84" height="66" rx="14" ${F('#5AA9E6')}/><circle cx="-16" cy="40" r="9" fill="#F7C928"/><circle cx="14" cy="40" r="9" fill="#E8453C"/><rect x="-72" y="16" width="24" height="46" rx="12" ${F('#9fd0ea')}/><rect x="48" y="16" width="24" height="46" rx="12" ${F('#9fd0ea')}/><rect x="-32" y="74" width="24" height="22" rx="7" ${F('#7f8a99')}/><rect x="8" y="74" width="24" height="22" rx="7" ${F('#7f8a99')}/>`,
    medal: () => `<path d="M-52 -96 L-16 -96 L14 -14 L-14 6Z" ${F('#3A7BE0')}/><path d="M52 -96 L16 -96 L-14 -14 L14 6Z" ${F('#E8453C')}/><circle cy="36" r="54" ${F('#F7C928')}/><circle cy="36" r="40" fill="#ffe79a"/><path d="M0 4 l10 21 23 3 -17 16 4 23 -20 -11 -20 11 4 -23 -17 -16 23 -3Z" fill="#F58A2A"/>`,
    drum: () => `<path d="M-80 -20 L-70 62 Q0 92 70 62 L80 -20Z" ${F('#E8453C')}/><path d="M-76 0 L-46 72 L-14 14 L16 80 L46 10 L72 54" fill="none" stroke="#F7C928" stroke-width="7" stroke-linejoin="round"/><ellipse cy="-20" rx="80" ry="26" ${F('#fff6dc')}/><path d="M-20 -26 L-70 -86 M24 -22 L76 -84" stroke="#a8693a" stroke-width="9" stroke-linecap="round"/><circle cx="-18" cy="-24" r="10" ${F('#F7C928')}/><circle cx="22" cy="-20" r="10" ${F('#F7C928')}/>`,
    gift: () => `<rect x="-68" y="-14" width="136" height="96" rx="10" ${F('#3FB8A8')}/><rect x="-80" y="-42" width="160" height="38" rx="9" ${F('#56cfbf')}/><rect x="-14" y="-42" width="28" height="124" ${F('#F25F8B')}/><path d="M0 -44 Q-66 -40 -56 -78 Q-34 -98 0 -44Z" ${F('#F25F8B')}/><path d="M0 -44 Q66 -40 56 -78 Q34 -98 0 -44Z" ${F('#F25F8B')}/>`,
    alien: () => `<path d="M-20 -62 L-34 -92 M20 -62 L34 -92" stroke="#5aa64a" stroke-width="7" stroke-linecap="round"/><circle cx="-36" cy="-94" r="9" ${F('#F7C928')}/><circle cx="36" cy="-94" r="9" ${F('#F7C928')}/><path d="M-40 26 Q-40 86 -22 90 L22 90 Q40 86 40 26Z" ${F('#9B5DE5')}/><ellipse cy="-14" rx="62" ry="54" ${F('#9be06a')}/><circle cy="-24" r="26" fill="#fff"/><circle cy="-22" r="14" fill="${INK}"/><circle cx="5" cy="-28" r="5" fill="#fff"/>${smile(0, 14, 14)}${cheek(-40, 4)}${cheek(40, 4)}`,
    puzzle: () => `<path d="M-70 -60 L-22 -60 Q-34 -96 0 -96 Q34 -96 22 -60 L70 -60 L70 -14 Q104 -26 104 6 Q104 38 70 26 L70 80 L-70 80Z" ${F('#F58A2A')}/>${eye(-20, 0, 8)}${eye(20, 0, 8)}${smile(0, 20, 13)}`,
    /* the "play with stickers" button on the map */
    easel: () => `<path d="M-46 92 L-14 -80 M46 92 L14 -80 M0 80 L0 -80" stroke="#a8693a" stroke-width="12" stroke-linecap="round"/><rect x="-86" y="-72" width="172" height="124" rx="12" ${F('#ffffff')}/><path d="M-78 16 Q-20 -10 78 14 L78 44 L-78 44Z" fill="#8fd062"/><circle cx="50" cy="-42" r="15" fill="#F7C928"/><path d="M-26 -30 l8 17 19 2 -14 13 4 18 -17 -9 -17 9 4 -18 -14 -13 19 -2Z" fill="#F25F8B"/><rect x="-92" y="50" width="184" height="16" rx="6" ${F('#c98a52')}/>`,
  };
  Object.keys(N).forEach(k => { A[k] = () => A.polish(N[k]()); });

  G.MW_STICKERS = h => {
    const { D, stage, progress, saveProgress, SFX, Speech, hit, place, candy, pill, banner, T, oneLine, langLines, LOC_COLOR, BG_EDGE, BACKGROUNDS, MAP_SPOTS, newScene, alive, homeBtn, burst, restart, anim, svgEl, centerOf, shuffle, pick, rnd } = h;
    const { COLORS, GUIDES, SHARED } = D;
    const zoom = (s, art, dy = 0) => `<g transform="translate(0 ${dy}) scale(${s})">${art}</g>`;
    const col = c => COLORS[c].hex;
    const person = id => () => zoom(GUIDES[id].look.kid ? 0.74 : 0.62, A.person(GUIDES[id].look), 98);
    const face = id => () => zoom(1.15, A.head(GUIDES[id].look), 6);
    const L = (x, c) => () => A.letter(x, c), B = c => () => zoom(0.82, A.balloon(col(c)), -26), fish = c => () => zoom(0.82, A.fish(col(c)), 8);

    /* ten stickers for every place: [id, drawing]. The first one is what that place always gave. */
    const SETS = {
      house: [['teddy', A.teddy], ['hat', A.hat], ['shoe', A.shoe], ['sock', A.sock], ['ball', A.ball], ['cup', A.cup], ['book', A.book], ['crown', A.crown], ['clock', A.clock], ['mommy', person('mommy')]],
      farm: ['cow', 'pig', 'sheep', 'chick', 'horse', 'duck', 'dog', 'cat'].map(k => [k, A[k]]).concat([['nana', person('nana')], ['papa', person('papa')]]),
      market: ['apple', 'banana', 'orange', 'strawberry', 'pear', 'watermelon', 'icecream', 'cupcake'].map(k => [k, A[k]]).concat([['basket', () => zoom(0.8, A.basket('apple', 5), 26)], ['daddy', person('daddy')]]),
      library: [['letterM', L('M', '#9B5DE5')], ['letterA', L('A', '#E8453C')], ['letterR', L('R', '#3A7BE0')], ['letterI', L('I', '#4CB944')], ['owl', () => zoom(1.5, A.owl(), 12)], ['moon', A.moon], ['unicorn', A.unicorn], ['dino', A.dino], ['fireflies', () => zoom(1.5, A.fireflyJar(), 74)], ['gail', person('gail')]],
      park: [['balloonRed', B('red')], ['balloonYellow', B('yellow')], ['balloonBlue', B('blue')], ['balloonPurple', B('purple')], ['kite', () => zoom(0.68, A.kite(), -46)], ['rainbow', A.rainbow], ['sun', A.sun], ['cloud', A.cloud], ['car', A.car], ['maxi', person('maxi')]],
      lake: [['fishOrange', fish('orange')], ['fishBlue', fish('blue')], ['fishPink', fish('pink')], ['fishYellow', fish('yellow')], ['frog', () => zoom(1.7, A.frog(), 44)], ['sailboat', A.sailboat], ['turtle', A.turtle], ['whale', () => zoom(0.92, A.whale(), 4)], ['mimi', person('mimi')], ['grandpa', person('grandpa')]],
      beach: [['starfish', A.starfish], ['shell', A.shell], ['crab', () => zoom(0.85, A.crab(), 8)], ['pail', () => zoom(0.92, A.pail(), 24)], ['sandcastle', () => zoom(0.78, A.sandcastle(), 44)], ['beachball', A.beachball], ['umbrella', () => zoom(0.74, A.umbrellaOpen('#F25F8B'), 18)], ['palm', () => zoom(0.52, A.palm(), 84)], ['paulo', person('paulo')], ['aimee', person('aimee')]],
      garden: [['butterfly', A.butterfly], ['ladybug', A.ladybug], ['bee', A.bee], ['snail', A.snail], ['flower', () => zoom(1.1, A.flower('#F78FB3'), 6)], ['mushroom', () => zoom(1.25, A.mushroom(), 68)], ['heart', A.heart], ['star', A.star], ['tree', () => zoom(0.76, A.tree(), 8)], ['spera', person('spera')]],
      tent: ['puzzle', 'rocket', 'train', 'planet', 'robot', 'alien', 'medal', 'drum', 'gift'].map(k => [k, A[k]]).concat([['mari', person('mari')]]),
      faces: ['mari', 'maxi', 'mommy', 'daddy', 'nana', 'papa', 'gail', 'spera', 'mimi', 'grandpa'].map(k => ['face_' + k, face(k)]),
    };
    const ART = {}, ALL = [];
    Object.entries(SETS).forEach(([set, list]) => list.forEach(([id, f]) => { ART[id] = f; ALL.push(id); }));
    const PAGES = Object.keys(SETS);
    const pageColor = set => LOC_COLOR[set] || '#F25F8B';

    /* a paper sticker: the drawing on its own white cut-out edge */
    function die(id) {
      const art = ART[id]();
      const edge = art.replace(/<clipPath id="[^"]*">.*?<\/clipPath>/g, '').replace(/<g clip-path="[^"]*"><g transform="[^"]*">.*?<\/g><\/g>/g, '').replace(/ class="[^"]*"/g, '').replace(/ data-[a-z]+="[^"]*"/g, '');
      return `<g class="edge edge2" transform="translate(3 6)">${edge}</g><g class="edge">${edge}</g>${art}`;
    }
    const shadowOf = id => `<g class="sil">${ART[id]().replace(/ class="[^"]*"/g, '')}</g>`;

    /* ---------- what she owns ---------- */
    const STARTERS = ['face_mari', 'star', 'heart'];
    function reset() { progress.bag = {}; STARTERS.forEach(id => { progress.bag[id] = 1; }); }
    if (!progress.bag) {
      /* stickers won before this update turn into real ones, up to four per place */
      reset();
      Object.entries(progress.stickers).forEach(([set, n]) => (SETS[set] || []).slice(0, Math.min(4, n)).forEach(([id]) => { progress.bag[id] = 1; }));
      saveProgress();
    }
    if (!progress.scenes) progress.scenes = {};
    const has = id => !!progress.bag[id];
    const owned = () => ALL.filter(has);

    /* ---------- after a game: choose one of three ---------- */
    function reward(set, tok, cx, cy, onShow, again) { /* again: {go, icon} adds a play-again button */
      return new Promise(res => {
        const fresh = ids => shuffle(ids.filter(id => !has(id)));
        const here = SETS[set].map(x => x[0]);
        /* new ones from this place, a family face now and then, then anything still missing, then favourites */
        const opts = [...new Set([...fresh(here).slice(0, 2), ...fresh(SETS.faces.map(x => x[0])).slice(0, 1), ...fresh(here), ...fresh(ALL), ...shuffle(here)])].slice(0, 3);
        const g = svgEl(`<g transform="translate(${cx} ${cy})">${opts.map((id, i) => `<g transform="translate(${(i - 1) * 285} 0)"><g class="it pop-in" data-tap="x:win${i}" style="animation-delay:${i * 0.15}s">${hit(135)}<circle r="126" cy="8" fill="#2a1640" opacity=".15"/><circle r="126" fill="#fff6c9" stroke="#F7C928" stroke-width="12"/>${zoom(0.86, die(id))}</g></g>`).join('')}</g>`, stage);
        if (onShow) onShow();
        let done = false;
        h.setTap(k => {
          if (k === 'map') { SFX.pop(); return h.mapScreen(); }
          if (k === 'use') { SFX.sparkle(); return pickScene(); }
          if (k === 'again') { SFX.pop(); return again ? again.go() : h.Puzzles.menu(); }
          if (done || !k.startsWith('win')) return;
          done = true;
          const id = opts[+k.slice(3)];
          progress.bag[id] = (progress.bag[id] || 0) + 1;
          progress.last = id; saveProgress();
          SFX.yay(); burst(cx, cy);
          g.innerHTML = `<g transform="translate(${cx} ${cy - 40})"><g class="it pop-in" data-tap="fun">${hit(180)}<circle r="176" fill="#fff6c9" stroke="#F7C928" stroke-width="14"/>${zoom(1.3, die(id))}</g></g>
            ${place(cx - 170, cy + 255, 1, hit(85) + candy(68, '#F25F8B', `<path d="M-32 4 L0 -30 L32 4 L32 34 L-32 34Z" fill="#fff"/><rect x="-9" y="10" width="18" height="24" rx="4" fill="#F25F8B"/>`), 'data-tap="x:map"')}
            ${place(cx + 170, cy + 255, 1, hit(85) + candy(68, '#4CB944', zoom(0.5, A.easel())), 'data-tap="x:use"')}
            ${again || set === 'tent' ? place(cx, cy + 255, 1, hit(85) + candy(68, '#5C6BC0', again ? again.icon : zoom(0.42, A.puzzle())), 'data-tap="x:again"') : ''}`;
          res(id);
        });
      });
    }

    /* ---------- sticker book: ten pages of ten ---------- */
    let page = 0;
    const arrow = (x, y, dir, key, r = 46, c = '#9B5DE5') => place(x, y, 1, hit(r + 16) + candy(r, c, `<path d="M${-dir * 12} -20 L${dir * 14} 0 L${-dir * 12} 20" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`), `data-tap="x:${key}"`);
    function book(p, quiet) {
      if (typeof p === 'number') page = (p + PAGES.length) % PAGES.length;
      else { const l = progress.last, i = PAGES.findIndex(s => SETS[s].some(x => x[0] === l)); if (i >= 0) page = i; }
      const set = PAGES[page], c = pageColor(set), spot = MAP_SPOTS[set];
      newScene(`<defs>${h.lg('sb', ['#f6efff', '#e9dcff'])}</defs><rect x="-200" y="-300" width="1800" height="1600" fill="url(#sb)"/>
        <rect x="120" y="150" width="1160" height="640" rx="40" fill="#fff"/><rect x="138" y="168" width="1124" height="604" rx="30" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="16 12" opacity=".6"/>
        <g transform="translate(700 74)">${pill(0, 0, [`${owned().length} / ${ALL.length}`], { size: 40, bg: c, fg: '#fff', pad: 90 })}<g transform="translate(-134 0) scale(.42)">${spot ? A[spot.art]() : A.head(GUIDES.mari.look)}</g></g>
        ${SETS[set].map(([id], i) => { const x = 262 + (i % 5) * 219, y = 325 + Math.floor(i / 5) * 290; return `<g transform="translate(${x} ${y})"><g class="it" data-tap="x:${has(id) ? 'see:' + id : 'locked'}">${hit(115)}${has(id) ? zoom(0.95, die(id)) : `<g opacity=".2">${zoom(0.9, shadowOf(id))}</g>`}</g></g>`; }).join('')}
        ${PAGES.map((s, i) => place(195 + i * 112, 870, 1, hit(54) + `<circle r="${i === page ? 50 : 42}" fill="${pageColor(s)}" opacity="${i === page ? 1 : 0.45}"/>${zoom(s === 'faces' ? 0.5 : 0.36, s === 'faces' ? A.head(GUIDES.mari.look) : ART[SETS[s][0][0]]())}`, `data-tap="x:page:${i}"`)).join('')}
        ${arrow(64, 470, -1, 'page:' + (page - 1))}${arrow(1336, 470, 1, 'page:' + (page + 1))}
        ${place(1310, 84, 1, `<g class="pulse it">${hit(80)}${candy(60, '#4CB944', zoom(0.44, A.easel()))}</g>`, 'data-tap="x:use"')}
        ${homeBtn()}`, 'linear-gradient(#f6efff 50%, #e9dcff 50%)');
      h.setTap((k, el) => {
        if (k.startsWith('page:')) { SFX.whoosh(); return book(+k.slice(5), true); }
        if (k === 'use') { SFX.sparkle(); return pickScene(); }
        if (k === 'locked') { SFX.soft(); return restart(el, 'wiggle'); }
        restart(el, 'yay'); SFX.boing(); const q = centerOf(el); burst(q.x, q.y, 14, false);
      });
      if (!quiet) Speech.say(SHARED.stickers);
    }

    /* ---------- choose a picture to decorate ---------- */
    const SCENE_IDS = ['house', 'farm', 'beach', 'park', 'garden', 'lake', 'space', 'market', 'library', 'tent'];
    function pickScene() {
      newScene(`<defs>${h.lg('ps', ['#dff4ff', '#b9e4fb'])}</defs><rect x="-200" y="-300" width="1800" height="1600" fill="url(#ps)"/>
        ${banner(oneLine(T.scenes), '#4CB944', 720, 76, 40, 960)}
        ${SCENE_IDS.map((id, i) => { const x = 180 + (i % 5) * 260, y = 370 + Math.floor(i / 5) * 350, n = (progress.scenes[id] || []).length, m = MAP_SPOTS[id];
          return `<g transform="translate(${x} ${y})"><g class="it" data-tap="x:go:${id}">${hit(125)}<rect x="-112" y="-142" width="224" height="292" rx="30" fill="#2a1640" opacity=".12"/><rect x="-112" y="-150" width="224" height="292" rx="30" fill="#fff"/><rect x="-98" y="-136" width="196" height="196" rx="22" fill="${id === 'space' ? '#39327a' : LOC_COLOR[id]}" opacity="${id === 'space' ? 1 : 0.28}"/>
            ${zoom({ space: 0.85, house: 0.72, farm: 0.58, park: 0.6, garden: 0.56, lake: 0.48, beach: 0.62 }[id] || 0.7, id === 'space' ? A.rocket() : A[m.art](), -26)}
            ${(progress.scenes[id] || []).slice(-3).map((s, j) => ART[s.s] ? `<g transform="translate(${(j - Math.min(n, 3) / 2 + 0.5) * 62} 100) scale(.28)">${die(s.s)}</g>` : '').join('')}</g></g>`; }).join('')}
        ${homeBtn()}`, 'linear-gradient(#dff4ff 50%, #b9e4fb 50%)');
      h.setTap(k => { SFX.whoosh(); decorate(k.slice(3)); });
      Speech.say(SHARED.playStickers);
    }

    /* ---------- decorating: drag stickers in, move them, make them big, little or turn ---------- */
    const MAX_ON = 30, PER = 7, TRAY_Y = 905;
    let trayPage = 0;
    function decorate(scene) {
      if (h.timeIsUp()) return h.bedtimeScreen();
      const list = progress.scenes[scene] = (progress.scenes[scene] || []).filter(s => ART[s.s]);
      const mine = owned().sort((a, b) => (b === progress.last) - (a === progress.last));
      const pages = Math.ceil(mine.length / PER);
      trayPage = progress.last ? 0 : Math.min(trayPage, pages - 1);
      let sel = null;
      const btn = (y, key, c, icon) => place(1330, y, 1, hit(58) + candy(44, c, icon), `data-tap="x:${key}"`);
      const tok = newScene(`${BACKGROUNDS[scene]()}<g id="placed"></g>
        <rect x="60" y="${TRAY_Y - 82}" width="1280" height="170" rx="50" fill="#2a1640" opacity=".14"/><rect x="60" y="${TRAY_Y - 90}" width="1280" height="170" rx="50" fill="#fff" opacity=".95"/><g id="tray"></g>
        ${homeBtn()}
        ${btn(80, 'scenes', '#4CB944', zoom(0.32, A.easel()))}
        ${btn(210, 'big', '#F58A2A', `<path d="M0 -22 L0 22 M-22 0 L22 0" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`)}
        ${btn(320, 'small', '#F58A2A', `<path d="M-22 0 L22 0" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`)}
        ${btn(430, 'turn', '#3A7BE0', `<path d="M18 -14 A22 22 0 1 0 22 8" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M8 -20 L26 -24 L24 -4Z" fill="#fff"/>`)}
        ${btn(540, 'flip', '#3A7BE0', `<path d="M-6 -22 L-28 18 L-6 18Z" fill="#fff"/><path d="M6 -22 L28 18 L6 18Z" fill="#fff" opacity=".55"/>`)}
        <g id="bin" transform="translate(1330 680)"><g class="it">${hit(70)}<rect x="-32" y="-30" width="64" height="74" rx="12" fill="#8c95a6"/><path d="M-14 -14 L-14 28 M0 -14 L0 28 M14 -14 L14 28" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g class="lid"><rect x="-42" y="-46" width="84" height="16" rx="8" fill="#6d7688"/><rect x="-14" y="-58" width="28" height="14" rx="6" fill="#6d7688"/></g></g></g>`, BG_EDGE[scene]);
      const layer = stage.querySelector('#placed'), bin = stage.querySelector('#bin');
      const tf = s => `translate(${s.x.toFixed(0)} ${s.y.toFixed(0)}) rotate(${s.r || 0}) scale(${((s.f ? -1 : 1) * s.k).toFixed(3)} ${s.k.toFixed(3)})`;
      const els = new Map();
      const keep = () => saveProgress();
      function draw(s) {
        const g = svgEl(`<g class="it">${hit(95)}${die(s.s)}</g>`, layer);
        g.setAttribute('data-drag', 'on'); g.setAttribute('transform', tf(s)); g._s = s; els.set(s, g); return g;
      }
      const remove = s => { const i = list.indexOf(s); if (i >= 0) list.splice(i, 1); const g = els.get(s); if (g) g.remove(); els.delete(s); if (sel === s) sel = null; };
      function add(id, x, y) {
        const s = { s: id, x, y, k: 0.8, r: 0, f: 0 };
        list.push(s); while (list.length > MAX_ON) remove(list[0]);
        draw(s); sel = s; return s;
      }
      function toFront(s) { list.splice(list.indexOf(s), 1); list.push(s); layer.appendChild(els.get(s)); sel = s; }
      const wobble = s => { const g = els.get(s); if (g) restart(g.firstChild, 'yay'); };
      list.forEach(draw);
      const tray = stage.querySelector('#tray');
      function drawTray() {
        tray.innerHTML = mine.slice(trayPage * PER, trayPage * PER + PER).map((id, i) => `<g transform="translate(${235 + i * 155} ${TRAY_Y - 4}) scale(.68)" data-drag="new:${id}"><g class="it">${hit(108)}${die(id)}</g></g>`).join('') +
          (pages > 1 ? arrow(112, TRAY_Y - 5, -1, 'tray:-1', 34, '#F25F8B') + arrow(1288, TRAY_Y - 5, 1, 'tray:1', 34, '#F25F8B') : '');
      }
      drawTray();
      const clampPt = p => ({ x: Math.max(40, Math.min(1260, p.x)), y: Math.max(60, p.y) });
      h.setDrag((el, p0) => {
        const d = el.dataset.drag;
        let s = d === 'on' ? el._s : null, dx = 0, dy = 0;
        const id = s ? null : d.slice(4);
        if (s) { dx = s.x - p0.x; dy = s.y - p0.y; toFront(s); }
        return {
          move(p) {
            if (!s) { s = add(id, p.x, p.y); SFX.pop(); }
            s.x = p.x + dx; s.y = p.y + dy; els.get(s).setAttribute('transform', tf(s));
            bin.firstChild.classList.toggle('openbin', Math.hypot(p.x - 1330, p.y - 680) < 95);
          },
          end(p, moved) {
            bin.firstChild.classList.remove('openbin');
            if (!moved) {
              /* a tap: from the tray it hops into the picture, in the picture it dances */
              if (!s) { s = add(id, 330 + rnd(800), 300 + rnd(380)); burst(s.x, s.y, 14, false); }
              SFX.boing(); wobble(s); return keep();
            }
            if (Math.hypot(p.x - 1330, p.y - 680) < 95 || p.y > TRAY_Y - 95) { remove(s); SFX.whoosh(); return keep(); }
            Object.assign(s, clampPt(s)); els.get(s).setAttribute('transform', tf(s));
            SFX.tick(3); wobble(s); keep();
          },
        };
      });
      h.setTap((k, el) => {
        if (k === 'scenes') { SFX.pop(); return pickScene(); }
        if (k.startsWith('tray:')) { trayPage = (trayPage + +k.slice(5) + pages) % pages; SFX.whoosh(); return drawTray(); }
        /* the buttons change the sticker she touched last */
        restart(el, 'yay');
        const s = sel || list[list.length - 1]; if (!s) return SFX.soft();
        sel = s;
        if (k === 'big') s.k = Math.min(2.4, s.k * 1.2);
        if (k === 'small') s.k = Math.max(0.35, s.k / 1.2);
        if (k === 'turn') s.r = ((s.r || 0) + 30) % 360;
        if (k === 'flip') s.f = s.f ? 0 : 1;
        SFX.tick(k === 'small' ? 1 : 5); els.get(s).setAttribute('transform', tf(s)); wobble(s); keep();
      });
      return tok;
    }

    return { reward, book, pickScene, decorate, die, ART, SETS, ALL, reset, count: () => owned().length, total: ALL.length };
  };
})(typeof window !== 'undefined' ? window : globalThis);
