/* Mari's World: hide and seek at Mari's House, hosted by Mommy.
   Mari covers her eyes and counts, the family hides, and she looks for them in three rooms.
   It works with the sound off: the faces at the top show who is still hiding, and hiders peek out.
   Its own level (1 to 5) changes how many hide, how many places there are and how much they peek.
   Only safe hiding places: never a fridge, a washing machine or anything with a door or lid that shuts. */
(function (G) {
  G.MW_HIDESEEK = h => {
    const { D, A, stage, settings, progress, saveProgress, wait, rnd, pick, pickN, shuffle, SFX, Speech, hit, place, candy, pill, langLines, newScene, alive, homeBtn, guideSvg, burst, restart, anim, svgEl, centerOf, setProgress, bumpJar, flyStar, act, balloonParty, Stickers, lg, FONT } = h;
    const { GUIDES, GENERIC, SHARED, LOCATIONS } = D, L = LOCATIONS.house, T = L.hide, S = A.S;
    const F = c => `fill="${c}" ${S}`;
    const P = A.polish;
    const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
    const HIDERS = T.hiders;

    /* ---------- hiding places ----------
       Drawn standing on y = 0. back: behind the hider. cover: in front of the hider.
       hider: a head, or the whole body behind tall things (then the shoes or an elbow show).
       at: where the hider is while hidden. peek: how far it moves to show itself. open: what the cover does. */
    const lift = { transform: 'translateY(-70px) rotate(-7deg)' }, hop = { transform: 'translateY(-14px)' };
    const drape = (w, ht, c, folds, hem) => { let d = `M${-w / 2} ${-ht} L${w / 2} ${-ht} L${w / 2 + 4} ${-hem}`; const n = 5, k = (w + 8) / n; for (let i = 0; i < n; i++) d += ` q${-k / 2} 16 ${-k} 0`; return P(`<path d="${d}Z" ${F(c)}/>`) + folds.map(x => `<path d="M${x} ${-ht + 18} Q${x + 8} ${-ht / 2} ${x} ${-hem - 8}" fill="none" stroke="${A.darken(c, 0.8)}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`).join(''); };
    const SPOTS = {
      curtain: {
        w: 230, tall: 390, body: 0.72, at: [0, -58], peek: [0, 54], open: { transform: 'scaleX(.3)' }, origin: '0% 50%',
        back: () => P(`<rect x="-112" y="-372" width="224" height="300" rx="14" ${F('#FBF3EA')}/>`) + `<rect x="-96" y="-356" width="192" height="268" rx="8" fill="#a9dcf5"/><path d="M-96 -150 Q-30 -190 30 -160 Q70 -180 96 -160 L96 -88 L-96 -88Z" fill="#9fd07e"/><path d="M0 -356 L0 -88 M-96 -230 L96 -230" stroke="#f3e6d6" stroke-width="10"/>`,
        cover: () => drape(214, 392, '#F08FAE', [-66, -22, 22, 66], 44),
        top: () => `<rect x="-136" y="-404" width="272" height="16" rx="8" fill="#b97a50"/><circle cx="-138" cy="-396" r="13" fill="#d99a5c"/><circle cx="138" cy="-396" r="13" fill="#d99a5c"/>`,
      },
      door: {
        w: 230, tall: 370, body: 0.7, at: [22, -4], peek: [-74, 0], open: { transform: 'scaleX(.35)' }, origin: '100% 50%',
        back: () => P(`<rect x="-116" y="-366" width="232" height="366" rx="10" ${F('#ffffff')}/>`) + `<rect x="-94" y="-344" width="188" height="344" fill="#7a5a74"/><rect x="-94" y="-60" width="188" height="60" fill="#8f6a66"/>`,
        cover: () => P(`<path d="M-46 -350 L98 -344 L98 0 L-46 8Z" ${F('#5AA9E6')}/><rect x="-26" y="-316" width="102" height="118" rx="10" ${F('#7cc0ef')}/><rect x="-26" y="-164" width="102" height="130" rx="10" ${F('#7cc0ef')}/><circle cx="-28" cy="-181" r="9" ${F('#F7C928')}/>`),
      },
      sofa: {
        w: 400, tall: 230, head: 0.84, at: [-60, -128], peek: [0, -84], open: hop,
        back: () => '',
        cover: () => P(`<rect x="-150" y="-212" width="300" height="170" rx="44" ${F('#2EB8A6')}/><rect x="-146" y="-104" width="292" height="76" rx="22" ${F('#49cdbb')}/><rect x="-198" y="-150" width="76" height="134" rx="32" ${F('#2EB8A6')}/><rect x="122" y="-150" width="76" height="134" rx="32" ${F('#2EB8A6')}/><rect x="-176" y="-18" width="24" height="18" rx="5" ${F('#8a5a2b')}/><rect x="152" y="-18" width="24" height="18" rx="5" ${F('#8a5a2b')}/>`) + `<g transform="rotate(-10 70 -130)">${P(`<rect x="34" y="-164" width="74" height="70" rx="16" ${F('#F7C928')}/>`)}</g>`,
      },
      table: {
        w: 330, tall: 270, body: 0.46, at: [-10, -50], peek: [0, 48], open: { transform: 'scaleY(.42)' }, origin: '50% 0%',
        back: () => P(`<rect x="-138" y="-170" width="22" height="170" rx="6" ${F('#a8693a')}/><rect x="116" y="-170" width="22" height="170" rx="6" ${F('#a8693a')}/>`),
        cover: () => drape(310, 184, '#E8453C', [-110, -55, 0, 55, 110], 40) + [-120, -72, -24, 24, 72, 120].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? -70 : -112}" r="11" fill="#fff" opacity=".9"/>`).join(''),
        top: () => P(`<ellipse cx="0" cy="-184" rx="160" ry="24" ${F('#f2655d')}/><path d="M-26 -236 L26 -236 L18 -190 L-18 -190Z" ${F('#5AA9E6')}/>`) + at(-10, -232, 0.9, A.flowerSmall('#F7C928')) + at(12, -228, 1.05, A.flowerSmall('#F78FB3')),
      },
      box: {
        w: 240, tall: 160, head: 0.84, at: [0, -72], peek: [0, -72], open: hop,
        back: () => P(`<path d="M-112 -132 L112 -132 L96 -100 L-96 -100Z" ${F('#a97842')}/>`),
        cover: () => P(`<rect x="-114" y="-128" width="228" height="128" rx="6" ${F('#D9A15A')}/><path d="M-114 -128 L-22 -128 L-44 -92 L-146 -96Z" ${F('#e8b877')}/><path d="M114 -128 L22 -128 L44 -92 L146 -96Z" ${F('#e8b877')}/>`) + at(0, -46, 0.34, A.star('#F7C928')),
      },
      plant: {
        w: 230, tall: 300, head: 0.8, at: [0, -196], peek: [142, 10], open: { transform: 'rotate(-16deg)' }, origin: '50% 100%',
        back: () => '',
        cover: () => P(`${[[-62, -186, 60], [62, -186, 60], [-36, -258, 58], [40, -254, 58], [0, -170, 66]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" ${F(['#4CB944', '#57c24d', '#5fcb57', '#4CB944', '#6ad061'][i])}/>`).join('')}<path d="M-66 -100 L66 -100 L48 0 L-48 0Z" ${F('#E8743C')}/><rect x="-76" y="-116" width="152" height="30" rx="10" ${F('#F58A2A')}/>`),
      },
      blanket: {
        w: 430, tall: 250, head: 0.88, at: [-40, -120], peek: [-62, -46], open: { transform: 'translateX(120px) scaleX(.6)' }, origin: '100% 100%',
        back: () => P(`<rect x="-226" y="-236" width="34" height="236" rx="14" ${F('#a8693a')}/><rect x="188" y="-160" width="30" height="160" rx="14" ${F('#a8693a')}/><rect x="-206" y="-100" width="406" height="66" rx="16" ${F('#ffffff')}/><rect x="-190" y="-146" width="130" height="62" rx="28" ${F('#fff3c4')}/>`),
        cover: () => P(`<path d="M-116 -24 Q-128 -90 -106 -150 Q-84 -206 -26 -196 Q26 -188 52 -150 Q90 -128 150 -132 Q206 -132 206 -90 L206 -24Z" ${F('#9B5DE5')}/>`) + [[-70, -130], [-14, -160], [10, -90], [-60, -66], [80, -80], [150, -100], [130, -52]].map(([x, y]) => at(x, y, 0.13, A.star('#F7C928'))).join(''),
      },
      tent: {
        w: 290, tall: 380, body: 0.46, at: [0, -52], peek: [0, 50], open: { transform: 'scaleX(.22)' }, origin: '0% 50%',
        back: () => P(`<path d="M-20 -376 L26 -330 M20 -376 L-26 -330" stroke="#a8693a" stroke-width="12" stroke-linecap="round"/><path d="M0 -350 L146 0 L-146 0Z" ${F('#F7C928')}/>`) + `<path d="M0 -256 L88 0 L-88 0Z" fill="#6b4a5e"/>`,
        cover: () => P(`<path d="M0 -262 L88 -36 Q46 -24 0 -36 Q-46 -24 -88 -36Z" ${F('#ffe27a')}/>`) + `<path d="M0 -250 L0 -38" stroke="#d9a520" stroke-width="5" stroke-linecap="round"/>${[[-34, -90, '#F25F8B'], [34, -90, '#3A7BE0'], [-20, -150, '#4CB944'], [22, -150, '#E8453C'], [-54, -56, '#9B5DE5'], [54, -56, '#F58A2A']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}"/>`).join('')}`,
      },
      basket: {
        w: 240, tall: 200, head: 0.8, at: [0, -92], peek: [0, -108], open: hop,
        back: () => '',
        cover: () => P(`<path d="M-84 -134 Q-70 -186 -22 -170 Q10 -200 44 -172 Q86 -178 86 -134Z" ${F('#7cc0ef')}/><path d="M-60 -134 Q-40 -166 0 -150 Q20 -140 26 -132Z" ${F('#F78FB3')}/><path d="M-104 -134 L104 -134 L84 0 L-84 0Z" ${F('#e2b577')}/><rect x="-114" y="-148" width="228" height="28" rx="12" ${F('#d19c58')}/>`) + `<path d="M-90 -88 L90 -88 M-86 -50 L86 -50 M-50 -118 L-42 -8 M0 -118 L0 -8 M50 -118 L42 -8" stroke="#c08a48" stroke-width="6" stroke-linecap="round" opacity=".7"/>`,
      },
      bear: {
        w: 270, tall: 300, head: 0.8, at: [0, -150], peek: [122, -30], open: { transform: 'rotate(-14deg)' }, origin: '30% 100%',
        back: () => '',
        cover: () => at(0, -140, 1.62, A.teddy()),
      },
      tree: {
        w: 250, tall: 420, head: 0.82, at: [0, -120], peek: [98, 0], open: { transform: 'rotate(-3deg)' }, origin: '50% 100%',
        back: () => '',
        cover: () => P(`<path d="M-74 0 Q-60 -60 -62 -230 L62 -230 Q60 -60 74 0Z" ${F('#a8693a')}/><circle cx="-84" cy="-270" r="78" ${F('#4fae3f')}/><circle cx="84" cy="-270" r="78" ${F('#4fae3f')}/><circle cx="0" cy="-326" r="98" ${F('#5cbd4b')}/>`) + `<path d="M-22 -190 Q-14 -110 -28 -40 M20 -180 Q30 -110 24 -60" stroke="#8a5530" stroke-width="6" fill="none" stroke-linecap="round"/>` + [[-90, -262], [70, -290], [-6, -350]].map(([x, y]) => at(x, y, 0.28, A.apple())).join(''),
      },
      bush: {
        w: 310, tall: 200, head: 0.86, at: [20, -84], peek: [0, -110], open: { transform: 'translateX(-30px) rotate(-6deg)' }, origin: '20% 100%',
        back: () => '',
        cover: () => at(0, -58, 1.45, A.bush()) + [[-70, -60], [-10, -96], [60, -70], [20, -36], [100, -40], [-104, -30]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10" fill="${i % 2 ? '#fff' : '#F78FB3'}"/><circle cx="${x}" cy="${y}" r="4" fill="#F7C928"/>`).join(''),
      },
      sheet: {
        w: 290, tall: 340, body: 0.7, at: [0, -58], peek: [0, 54], open: { transform: 'scaleX(.4)' }, origin: '0% 50%',
        back: () => P(`<rect x="-158" y="-330" width="16" height="330" rx="7" ${F('#a8693a')}/><rect x="142" y="-330" width="16" height="330" rx="7" ${F('#a8693a')}/>`) + '<path d="M-150 -312 Q0 -288 150 -312" fill="none" stroke="#8a7a6a" stroke-width="5"/>',
        cover: () => drape(228, 302, '#ffffff', [-60, 0, 60], 44) + [-84, -28, 28, 84].map((x, i) => `<rect x="${x - 15}" y="-272" width="30" height="236" fill="${['#F78FB3', '#7cc0ef', '#F7C928', '#8fd062'][i]}" opacity=".55"/>`).join('') + [-90, 0, 90].map(x => P(`<rect x="${x - 7}" y="-318" width="14" height="34" rx="5" ${F('#d99a5c')}/>`)).join(''),
      },
      umbrella: {
        w: 290, tall: 200, head: 0.84, at: [0, -72], peek: [0, -124], open: { transform: 'rotate(-24deg)' }, origin: '0% 100%',
        back: () => '',
        cover: () => P(`<path d="M-140 0 Q-140 -168 0 -172 Q-70 -110 -70 0Z" ${F('#E8453C')}/><path d="M140 0 Q140 -168 0 -172 Q70 -110 70 0Z" ${F('#3A7BE0')}/><path d="M-70 0 Q-70 -110 0 -172 Q70 -110 70 0Z" ${F('#F7C928')}/><rect x="-7" y="-196" width="14" height="28" rx="6" ${F('#8a5a2b')}/>`),
      },
      barrow: {
        w: 320, tall: 210, head: 0.82, at: [-6, -100], peek: [0, -108], open: hop,
        back: () => '',
        cover: () => P(`<path d="M-96 -132 Q-90 -190 -40 -178 Q-6 -212 34 -180 Q86 -188 92 -132Z" ${F('#F58A2A')}/><path d="M96 -62 L166 -92" stroke="#a8693a" stroke-width="14" stroke-linecap="round"/><path d="M-128 -138 L124 -138 L92 -42 L-84 -42Z" ${F('#4CB944')}/><circle cx="-74" cy="-32" r="32" ${F('#4a4952')}/><circle cx="-74" cy="-32" r="12" ${F('#c9ccd6')}/><rect x="66" y="-46" width="16" height="46" rx="6" ${F('#a8693a')}/>`) + [[-50, -156, '#E8453C'], [0, -172, '#F7C928'], [48, -154, '#c0564b']].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="${c}" transform="rotate(${x} ${x} ${y})"/>`).join(''),
      },
      shelf: {
        w: 230, tall: 330, head: 0.78, at: [0, -210], peek: [142, 0], open: { transform: 'rotate(-5deg)' }, origin: '0% 100%',
        back: () => '',
        cover: () => P(`<rect x="-108" y="-326" width="216" height="326" rx="12" ${F('#c98a52')}/>`) + [-308, -208, -108].map((y, r) => `<rect x="-92" y="${y}" width="184" height="86" rx="6" fill="#8a5a3a"/>` + [0, 1, 2, 3, 4].map(b => `<rect x="${-84 + b * 26 + (r % 2) * 38}" y="${y + 14 + ((b * 7 + r * 5) % 3) * 7}" width="22" height="${72 - ((b * 7 + r * 5) % 3) * 7}" rx="4" fill="${['#E8453C', '#F7C928', '#3A7BE0', '#4CB944', '#F78FB3', '#9B5DE5'][(b + r * 2) % 6]}"/>`).join('')).join(''),
      },
      chair: {
        w: 270, tall: 230, head: 0.84, at: [0, -116], peek: [0, -98], open: hop,
        back: () => '',
        cover: () => P(`<rect x="-92" y="-214" width="184" height="170" rx="46" ${F('#F58A2A')}/><rect x="-86" y="-100" width="172" height="74" rx="22" ${F('#ffab57')}/><rect x="-128" y="-140" width="64" height="124" rx="30" ${F('#F58A2A')}/><rect x="64" y="-140" width="64" height="124" rx="30" ${F('#F58A2A')}/><rect x="-108" y="-18" width="22" height="18" rx="5" ${F('#8a5a2b')}/><rect x="86" y="-18" width="22" height="18" rx="5" ${F('#8a5a2b')}/>`),
      },
      kennel: {
        w: 260, tall: 230, head: 0.84, at: [0, -104], peek: [0, -122], open: hop,
        back: () => '',
        cover: () => P(`<rect x="-96" y="-130" width="192" height="130" rx="8" ${F('#5AA9E6')}/><path d="M-126 -112 L0 -224 L126 -112 Q128 -98 114 -98 L-114 -98 Q-128 -98 -126 -112Z" ${F('#E8453C')}/>`) + `<path d="M-46 0 L-46 -46 Q-46 -88 0 -88 Q46 -88 46 -46 L46 0Z" fill="#4a3350"/>` + at(0, -30, 0.42, A.dog()),
      },
    };

    /* ---------- three rooms: [place, x, y, size], the ones at the back first ---------- */
    const wallpaper = (w1, w2, dot, f1, f2, rug) => `<defs>${lg('hsw', [w1, w2])}${lg('hsf', [f1, f2])}</defs><rect x="-200" y="-300" width="1800" height="960" fill="url(#hsw)"/>
      ${Array.from({ length: 60 }, (_, i) => `<circle cx="${-130 + (i % 12) * 150 + (Math.floor(i / 12) % 2) * 75}" cy="${40 + Math.floor(i / 12) * 116}" r="7" fill="${dot}" opacity=".6"/>`).join('')}
      <rect x="-200" y="600" width="1800" height="40" fill="#fff" opacity=".85"/><rect x="-200" y="638" width="1800" height="600" fill="url(#hsf)"/>
      ${[720, 820, 940].map(y => `<path d="M-200 ${y} L1600 ${y}" stroke="#7a4a2a" stroke-width="2.5" opacity=".14"/>`).join('')}
      <ellipse cx="800" cy="850" rx="520" ry="110" fill="${rug}"/><ellipse cx="800" cy="850" rx="440" ry="84" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="20 14" opacity=".8"/>`;
    const ROOMS = [
      { edge: 'linear-gradient(#fdeee2 50%, #cf9568 50%)', bg: () => wallpaper('#fdeee2', '#f8dccd', '#f3c9bb', '#dba57a', '#cf9568', '#f4b8c4') + at(715, 330, 0.85, A.drawing()),
        spots: [['curtain', 440, 668, 0.86], ['sofa', 715, 684, 0.8], ['shelf', 985, 672, 0.86], ['door', 1245, 668, 0.88], ['table', 480, 955, 0.78], ['box', 745, 960, 0.82], ['chair', 990, 960, 0.84], ['plant', 1230, 960, 0.8]] },
      { edge: 'linear-gradient(#e4ecff 50%, #b98a66 50%)', bg: () => wallpaper('#e4ecff', '#d3defa', '#ffffff', '#c99b76', '#b98a66', '#cdb8f0') + at(430, 320, 0.7, A.clock()) + at(610, 300, 0.6, A.moon()),
        spots: [['blanket', 520, 688, 0.84], ['curtain', 805, 668, 0.84], ['tent', 1040, 684, 0.8], ['door', 1275, 668, 0.86], ['basket', 470, 960, 0.84], ['bear', 725, 955, 0.8], ['chair', 990, 960, 0.84], ['box', 1245, 960, 0.82]] },
      { edge: 'linear-gradient(#78cdf5 50%, #6dbf4c 50%)', bg: () => `<defs>${lg('hsk', ['#78cdf5', '#dff5ff'])}${lg('hsg', ['#9fd66c', '#6dbf4c'])}</defs><rect x="-200" y="-300" width="1800" height="1000" fill="url(#hsk)"/>
          ${at(330, 210, 0.7, A.cloudSoft())}${at(880, 250, 0.5, A.cloudSoft())}${at(1180, 285, 0.62, A.sun())}${at(-200, 640, 1.5, A.fence(1220))}<rect x="-200" y="616" width="1800" height="640" fill="url(#hsg)"/>
          ${[[330, 800], [700, 790], [1010, 800], [1340, 830], [690, 975], [1040, 985]].map(p => at(p[0], p[1], 1, A.tuft('#4f9e38'))).join('')}`,
        spots: [['tree', 440, 690, 0.86], ['bush', 715, 690, 0.8], ['tent', 970, 690, 0.82], ['sheet', 1235, 690, 0.86], ['barrow', 480, 955, 0.8], ['umbrella', 745, 960, 0.84], ['kennel', 995, 960, 0.84], ['bush', 1250, 960, 0.76]] },
    ];

    /* ---------- levels ---------- */
    const TOP = 5;
    const raw = () => Math.min(TOP, Math.max(1, progress.level.p_hide || 3));
    const HOW = [null,
      { n: 2, spots: 6, peek: 0.7, slips: 1, help: 9000 }, { n: 3, spots: 7, peek: 0.42, slips: 2, help: 12000 },
      /* fully hidden: now and then somebody looks out, then hides again */
      { n: 4, spots: 8, peek: 0, pop: 2600, up: 900, slips: 3, help: 15000 },
      /* and when somebody is found, somebody else may run to a new place */
      { n: 5, spots: 8, peek: 0, pop: 3600, up: 700, slips: 4, help: 18000, sneak: 0.6 }, { n: 6, spots: 8, peek: 0, pop: 5000, up: 550, slips: 4, help: 20000, sneak: 1 }];
    /* these stay out of the box, off the bed and so on: a power wheelchair needs room */
    const ROOMY = ['curtain', 'sofa', 'plant', 'tree', 'bush', 'sheet', 'tent'];

    let s = null, idle = null;
    const live = x => x === s && alive(x.tok);
    const spotEl = i => stage.querySelector(`[data-tap="x:spot:${i}"]`);
    const shift = (i, k, ms = 350) => {
      const sp = s.spots[i], g = spotEl(i).querySelector('.hid'); if (!g) return;
      const [px, py] = SPOTS[sp.id].peek;
      sp.k = k; g.style.transition = `transform ${ms}ms cubic-bezier(.3,1.4,.5,1)`; g.style.transform = `translate(${px * k}px, ${py * k}px)`;
    };

    const hiderSvg = (sp, i) => { const Q = SPOTS[sp.id], who = GUIDES[sp.who].look; return `<g class="hidwig" style="animation-delay:${-i * 0.7}s"><g transform="translate(${Q.at[0]} ${Q.at[1]}) scale(${Q.body || Q.head})">${Q.body ? A.person(who) : A.head(who)}</g></g>`; };
    function spotSvg(sp, i) {
      const Q = SPOTS[sp.id], inner = `<g class="hid">${sp.who ? hiderSvg(sp, i) : ''}</g>`;
      return at(sp.x, sp.y, sp.s, `<g class="it" data-tap="x:spot:${i}"><ellipse cy="-2" rx="${Q.w * 0.54}" ry="20" fill="url(#cshadow)"/><rect x="${-Q.w / 2 - 10}" y="${-Q.tall - 10}" width="${Q.w + 20}" height="${Q.tall + 20}" fill="#fff" fill-opacity="0.001"/>
        ${Q.back()}${inner}<g class="cov">${Q.cover()}</g>${Q.top ? Q.top() : ''}</g>`);
    }

    /* who is still hiding: gray faces that light up, plus a magnifying glass that gives a clue */
    function strip() {
      const n = s.who.length, x0 = 720 - ((n - 1) * 118) / 2;
      return `<g id="faces"><rect x="${x0 - 178}" y="18" width="${(n - 1) * 118 + 264}" height="126" rx="60" fill="#fff" opacity=".93"/>
        ${place(x0 - 116, 80, 1, hit(56) + candy(42, '#3A7BE0', '<circle cx="-4" cy="-5" r="15" fill="none" stroke="#fff" stroke-width="7"/><path d="M8 7 L20 20" stroke="#fff" stroke-width="9" stroke-linecap="round"/>'), 'data-tap="x:help"')}
        ${s.who.map((w, i) => at(x0 + i * 118, 84, 0.62, `<g class="it"><g class="face" data-face="${w}" opacity=".32" filter="url(#gray)">${A.head(GUIDES[w].look)}</g><g class="tick"></g></g>`)).join('')}</g>`;
    }

    /* ---------- a game: three rooms ---------- */
    function play() {
      if (h.timeIsUp()) return h.bedtimeScreen();
      Speech.preload([...SHARED.count.slice(0, 5), T.intro, T.ready]);
      s = { tok: null, i: 0, clean: 0, lvl: h.clampLevel(raw(), TOP), order: [0, 1, 2], left: [] };
      round();
    }
    async function round() {
      clearTimeout(idle);
      const me = s, how = HOW[s.lvl], room = ROOMS[s.order[s.i]];
      /* nobody hides twice until everybody has had a turn */
      if (s.left.length < how.n) s.left = [...s.left, ...shuffle(HIDERS.filter(w => !s.left.includes(w)))];
      s.who = s.left.splice(0, how.n);
      const use = pickN(room.spots, how.spots).sort((a, b) => a[2] - b[2]);
      s.spots = use.map(([id, x, y, sz]) => ({ id, x, y, s: sz, who: null, open: false, k: 0 }));
      for (const w of [...s.who].sort((a, b) => (GUIDES[b].look.wheelchair ? 1 : 0) - (GUIDES[a].look.wheelchair ? 1 : 0))) {
        const free = s.spots.filter(p => !p.who), ok = GUIDES[w].look.wheelchair ? free.filter(p => ROOMY.includes(p.id)) : free;
        pick(ok.length ? ok : free).who = w;
      }
      s.miss = 0; s.row = 0; s.locked = true;
      s.tok = newScene(`${room.bg()}${s.spots.map(spotSvg).join('')}${guideSvg('mommy', 120, 985, 0.98, false)}${guideSvg('mari', 268, 990, 0.8, false)}
        ${strip()}${homeBtn()}<g id="prog" transform="translate(1318 92)"></g><g id="cast"></g>`, room.edge);
      setProgress(s.i, 3);
      h.setTap((k, el) => {
        if (!live(me)) return;
        if (k === 'count') { me.skip = true; Speech.stop(); return; }
        if (me.locked) return;
        if (k === 'help') { restart(el, 'yay'); SFX.pop(); return clue(true); }
        if (k.startsWith('spot:')) look(+k.slice(5), el);
      });
      await hideAndCount(me);
      if (!live(me)) return;
      me.locked = false;
      if (how.peek) s.spots.forEach((p, i) => p.who && setTimeout(() => live(me) && !p.open && shift(i, how.peek), 300 + i * 120));
      else popOut(me, how);
      nudgeLater();
      Speech.say(T.ready, 'mommy');
    }

    /* everybody waves, then Mari covers her eyes and we count together. A tap goes straight to looking. */
    async function hideAndCount(me) {
      const n = me.who.length, top = 5, cast = stage.querySelector('#cast');
      cast.innerHTML = me.who.map((w, i) => at(800 + (i - (n - 1) / 2) * 175, 900, 0.95, `<g class="it pop-in" style="animation-delay:${i * 0.12}s">${A.person(GUIDES[w].look)}</g>`)).join('');
      cast.querySelectorAll('.it').forEach(g => g.classList.add('waving'));
      SFX.giggle();
      if (me.i === 0) await Promise.all([Speech.say(T.intro, 'mommy'), wait(1800)]); else await wait(1700);
      if (!live(me)) return;
      const eyes = [-1, 1].map(d => `<g class="hand${d < 0 ? 'L' : 'R'}"><ellipse cx="${d * 26}" cy="4" rx="27" ry="22" fill="#F8DAC8" stroke="#c99f8b" stroke-width="3"/>${[-12, 0, 12].map(x => `<path d="M${d * 26 + x} -14 L${d * 26 + x} -2" stroke="#c99f8b" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`).join('');
      const g = svgEl(`<g data-tap="x:count" class="counting"><rect x="-200" y="-300" width="1800" height="1600" fill="#F78FB3"/>
        ${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 233) % 1400}" cy="${(i * 397) % 1000}" r="${26 + (i % 3) * 14}" fill="#fff" opacity=".13"/>`).join('')}
        <g transform="translate(430 540) scale(3.3)"><g class="it">${A.head(GUIDES.mari.look)}${eyes}</g></g><g id="num" transform="translate(980 520)"></g>
        <g transform="translate(700 900)">${Array.from({ length: top }, (_, i) => `<circle class="cd" cx="${(i - (top - 1) / 2) * 90}" r="28" fill="#fff" opacity=".35"/>`).join('')}</g></g>`, stage);
      cast.innerHTML = '';
      for (let k = 1; k <= top && !me.skip; k++) {
        const num = g.querySelector('#num'); if (!num) return;
        num.innerHTML = `<g class="it pop-in"><circle r="190" fill="#fff"/><text y="96" text-anchor="middle" font-size="280" font-weight="900" fill="#F25F8B" ${FONT}>${k}</text></g>`;
        g.querySelectorAll('.cd')[k - 1].setAttribute('opacity', 1); SFX.tick(k);
        await Promise.all([Speech.say(SHARED.count[k - 1], 'mari'), wait(700)]);
        if (!live(me)) return;
      }
      me.skip = false;
      /* eyes open */
      SFX.swoosh();
      anim(g.querySelector('.handL'), [{ transform: 'translate(0,0)' }, { transform: 'translate(-50px,60px)', opacity: 0 }], { duration: 350, fill: 'forwards' });
      anim(g.querySelector('.handR'), [{ transform: 'translate(0,0)' }, { transform: 'translate(50px,60px)', opacity: 0 }], { duration: 350, fill: 'forwards' });
      await wait(420);
      const a = anim(g.firstChild, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
      if (a) await wait(300);
      g.remove();
    }

    /* top levels: one hider at a time looks out for a moment */
    async function popOut(me, how) {
      const r = me.i;
      for (;;) {
        await wait(how.pop);
        if (!live(me) || me.i !== r || me.locked) return;
        const c = me.spots.map((p, i) => i).filter(i => me.spots[i].who && !me.spots[i].open && !me.spots[i].k); if (!c.length) continue;
        const i = pick(c); shift(i, 0.8, 220); SFX.giggle();
        await wait(how.up);
        if (live(me) && me.i === r && !me.spots[i].open && !me.spots[i].helped) shift(i, 0, 220);
      }
    }

    const nudgeLater = () => { clearTimeout(idle); const me = s; idle = setTimeout(() => { if (live(me) && !me.locked) { clue(false); nudgeLater(); } }, HOW[me.lvl].help); };
    /* a clue: one hider comes further out and giggles, and Mommy says where to look */
    function clue(asked) {
      const c = s.spots.map((p, i) => i).filter(i => s.spots[i].who && !s.spots[i].open); if (!c.length) return;
      const i = c.find(j => s.spots[j].helped) !== undefined ? c.find(j => s.spots[j].helped) : pick(c), p = s.spots[i];
      const again = p.helped; p.helped = true; shift(i, 1); restart(spotEl(i), 'wiggle'); SFX.giggle();
      if (again) arrow(i);
      act('pointing', 1500); Speech.say(T.look(p.id), 'mommy');
      if (asked) nudgeLater();
    }
    /* the second time, a big arrow bounces above the place */
    function arrow(i) {
      const old = stage.querySelector('#hsarrow'); if (old) old.remove();
      const p = s.spots[i], Q = SPOTS[p.id], y = Math.max(215, p.y - Q.tall * p.s - (Q.body || Math.abs(Q.peek[0]) > 90 ? 16 : 90));
      svgEl(`<g id="hsarrow" pointer-events="none" transform="translate(${p.x} ${y})"><g class="pointer"><path d="M-17 -62 L17 -62 L17 -30 L42 -30 L0 14 L-42 -30 L-17 -30Z" fill="#F7C928" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></g></g>`);
    }

    /* top levels: somebody still hiding runs to an empty place, so she has to keep watching */
    async function sneak(me) {
      const r = me.i;
      await wait(1000);
      if (!live(me) || me.i !== r || me.locked) return;
      const from = me.spots.filter(p => p.who && !p.open && !p.helped && !GUIDES[p.who].look.wheelchair), to = me.spots.filter(p => !p.who && !p.open && !p.busy);
      if (!from.length || !to.length) return;
      const a = pick(from), b = pick(to), w = a.who, i = me.spots.indexOf(a), j = me.spots.indexOf(b);
      shift(i, 0, 0); a.who = null; b.who = w; b.busy = true;
      spotEl(i).querySelector('.hid').innerHTML = '';
      const g = svgEl(`<g transform="translate(${a.x} ${a.y + 10})" pointer-events="none"><g class="runner"><g class="hopper"><g transform="scale(.66)">${A.person(GUIDES[w].look)}</g></g></g></g>`);
      SFX.giggle(); [0, 1, 2, 3, 4].forEach(n => setTimeout(() => live(me) && SFX.step(n), n * 200));
      anim(g.querySelector('.hopper'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-26px)' }, { transform: 'translateY(0)' }], { duration: 220, iterations: 6 });
      anim(g.querySelector('.runner'), [{ transform: 'translate(0, 0)' }, { transform: `translate(${b.x - a.x}px, ${b.y - a.y}px)` }], { duration: 1200, fill: 'forwards' });
      await wait(1220); g.remove();
      if (!live(me) || me.i !== r) return;
      const hid = spotEl(j).querySelector('.hid'); hid.innerHTML = hiderSvg(b, j); shift(j, 0, 0);
      b.busy = false; restart(spotEl(j), 'wiggle');
    }

    const DECOYS = [['cat', 'meow'], ['duck', 'quack'], ['ball', 'boing'], ['teddy', 'giggle'], ['sock', 'pop'], ['chick', 'tweet']];
    async function look(i, el) {
      const me = s, p = me.spots[i], Q = SPOTS[p.id];
      if (p.open || p.busy) return restart(el, 'wiggle');
      nudgeLater();
      const cov = el.querySelector('.cov'), origin = Q.origin || '50% 100%', opened = [{ transform: 'none' }, Q.open];
      if (!p.who) {
        /* nobody: something silly pops up, and the place shuts again */
        p.busy = true; me.miss++; me.row++; SFX.pop();
        anim(cov, [opened[0], Object.assign({ offset: 0.2 }, Q.open), Object.assign({ offset: 0.75 }, Q.open), opened[0]], { duration: 1500 }, origin);
        const [art, sfx] = pick(DECOYS), y = p.y - Math.min(Q.tall * 0.55, 170) * p.s;
        const d = svgEl(`<g transform="translate(${p.x} ${y})" pointer-events="none"><g class="decoy"><g transform="scale(.62)">${A[art]()}</g></g></g>`);
        anim(d.querySelector('.decoy'), [{ transform: 'translateY(60px) scale(.2)', opacity: 0 }, { transform: 'translateY(-50px) scale(1.1)', opacity: 1, offset: 0.25 }, { transform: 'translateY(-40px) scale(1)', opacity: 1, offset: 0.75 }, { transform: 'translateY(60px) scale(.2)', opacity: 0 }], { duration: 1500, fill: 'forwards' });
        setTimeout(() => { d.remove(); p.busy = false; }, 1500); setTimeout(() => SFX[sfx](), 150);
        if (me.row >= (me.lvl >= 3 ? 3 : 2)) { me.row = 0; Speech.say(T.nobody, 'mommy').then(ok => { if (ok && live(me) && !me.locked) clue(true); }); } else Speech.say(T.nobody, 'mommy');
        return;
      }
      /* found! They jump out, wave, and their face lights up at the top. */
      p.open = true; me.row = 0;
      const w = p.who, last = me.spots.every(x => !x.who || x.open);
      if (last) { me.locked = true; clearTimeout(idle); }
      const ar = stage.querySelector('#hsarrow'); if (ar) ar.remove();
      anim(cov, opened, { duration: 280, fill: 'forwards', easing: 'cubic-bezier(.3,1.5,.5,1)' }, origin);
      const hid = el.querySelector('.hid'); if (hid) hid.innerHTML = '';
      SFX.boing(); SFX.yay(); burst(p.x, p.y - 150, 18, false);
      const big = p.y > 800 ? 0.92 : 0.8;
      const j = svgEl(`<g transform="translate(${p.x} ${p.y + 12})" pointer-events="none"><g class="jump"><g transform="scale(${big})"><g class="it waving">${A.person(GUIDES[w].look)}</g></g></g></g>`);
      const jump = j.querySelector('.jump');
      anim(jump, [{ transform: 'translateY(0px) scale(.4)' }, { transform: 'translateY(-110px) scale(1.05)', offset: 0.5 }, { transform: 'translateY(0px) scale(1)' }], { duration: 520, easing: 'ease-out', fill: 'forwards' }, '50% 100%');
      act('dance', 1700, true);
      const face = stage.querySelector(`[data-face="${w}"]`);
      setTimeout(() => {
        if (!live(me) || !face.isConnected) return;
        face.removeAttribute('filter'); face.setAttribute('opacity', 1); restart(face.parentNode, 'yay'); SFX.ding();
        face.parentNode.querySelector('.tick').innerHTML = `<circle cx="52" cy="52" r="26" fill="#4CB944" stroke="#fff" stroke-width="6"/><path d="M40 53 L49 62 L65 43" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
      }, 500);
      const said = Speech.say([T.found(w), T.at(p.id)], 'mommy');
      if (!last) {
        setTimeout(() => { const a = j.isConnected && anim(jump, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.1)', opacity: 0 }], { duration: 350, fill: 'forwards' }, '50% 0%'); if (a) a.onfinish = () => j.remove(); else j.remove(); }, 2300);
        if (Math.random() < (HOW[me.lvl].sneak || 0)) sneak(me);
        return;
      }
      await Promise.all([said, wait(1900)]);
      if (live(me)) roundDone(me, j);
    }

    async function roundDone(me, j) {
      j.remove();
      if (me.miss <= HOW[me.lvl].slips) me.clean++;
      const n = me.who.length;
      stage.querySelector('#cast').innerHTML = me.who.map((w, i) => at(800 + (i - (n - 1) / 2) * 180, 945, 1, `<g class="it pop-in" style="animation-delay:${i * 0.1}s">${A.person(GUIDES[w].look)}</g>`)).join('');
      setTimeout(() => stage.querySelectorAll('#cast .it').forEach(g => { g.classList.remove('pop-in'); g.classList.add('guide', 'dance'); }), 700);
      me.i++; const done = me.i;
      SFX.yay(); burst(800, 560); act('dance', 1700, true);
      flyStar(800, 560, () => { if (live(me)) { setProgress(done, 3); bumpJar(); } });
      await Promise.all([Speech.say([T.all, pick(GENERIC.praise)], 'mommy'), wait(2600)]);
      if (!live(me)) return;
      if (me.i < 3) return round();
      const lv = raw();
      progress.level.p_hide = me.clean >= 2 ? Math.min(TOP, lv + 1) : me.clean === 0 ? Math.max(1, lv - 1) : lv;
      progress.stickers.house = (progress.stickers.house || 0) + 1; saveProgress();
      stage.querySelector('#cast').innerHTML = '';
      balloonParty(me.tok); SFX.yay();
      Speech.say([T.end, SHARED.pickSticker], 'mommy');
      await Stickers.reward('house', me.tok, 820, 480, null, { go: play, icon: icon(0.42) });
      if (live(me)) Speech.say(GENERIC.sticker, 'mommy');
    }

    /* ---------- the house: two big cards ---------- */
    const icon = k => at(0, 0, k, `<circle cx="-10" cy="-10" r="62" fill="#dff3ff" stroke="#fff" stroke-width="20"/><path d="M38 38 L84 84" stroke="#fff" stroke-width="30" stroke-linecap="round"/>${at(-10, -6, 0.66, A.head(GUIDES.maxi.look))}`);
    function menu() {
      if (h.timeIsUp()) return h.bedtimeScreen();
      const card = (x, key, art, name, i) => at(x, 520, 1, `<g class="it pop-in" data-tap="x:${key}" style="animation-delay:${0.1 + i * 0.12}s">${hit(200)}<rect x="-185" y="-193" width="370" height="400" rx="44" fill="#2a1640" opacity=".16"/><rect x="-185" y="-200" width="370" height="400" rx="44" fill="#fff"/><rect x="-161" y="-176" width="322" height="270" rx="28" fill="${i ? '#d6f1ff' : '#ffe3ec'}"/>${art}${pill(0, 146, langLines(name), { size: 32, pad: 6 }).replace(/<rect[^>]*>/g, '')}</g>`);
      const tok = newScene(`${h.BACKGROUNDS.house()}${guideSvg('mommy', 190, 965, 1.3, false)}${guideSvg('mari', 390, 985, 1, false)}
        ${card(660, 'things', at(-70, -86, 0.62, A.hat('#3A7BE0')) + at(72, -84, 0.62, A.ball('#E8453C')) + at(-66, 34, 0.6, A.cup('#F7C928')) + at(74, 30, 0.6, A.shoe('#4CB944')), T.things, 0)}
        ${card(1080, 'hide', `<g class="hidwig">${at(0, -76, 0.95, A.head(GUIDES.maxi.look))}</g>` + at(0, 92, 0.74, SPOTS.sofa.cover()), T.name, 1)}${homeBtn()}`, h.BG_EDGE.house);
      h.setTap((k, el) => {
        if (menu.busy) return; menu.busy = true; SFX.pop(); restart(el, 'yay');
        setTimeout(() => { menu.busy = false; if (!alive(tok)) return; if (k === 'hide') play(); else h.playLocation('house', 'things'); }, 180);
      });
      setTimeout(() => stage.querySelectorAll('.pop-in').forEach(e => alive(tok) && e.classList.remove('pop-in')), 1000);
      act('waving', 2400, true);
      Speech.say([...L.greet, T.pick], 'mommy');
    }

    return { menu, play, SPOTS, ROOMS, HOW, state: () => s };
  };
})(typeof window !== 'undefined' ? window : globalThis);
