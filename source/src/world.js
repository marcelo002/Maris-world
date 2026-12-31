/* Mari's World: the storybook world. Map buildings, scene pieces with moving parts,
   and the five places drawn in the same style as the House.
   Moving parts sit in their own <g class="..."> with no transform attribute, so CSS and
   the Web Animations API can move them without the "jump to the corner" bug. */
(function (G) {
  const A = G.MW_ART, S = A.S, darken = A.darken;
  const INK = '#3b2a3f';
  const F = c => `fill="${c}" ${S}`;
  const shine = (x, y, rx, ry, rot = -20, op = 0.32) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}" transform="rotate(${rot} ${x} ${y})"/>`;
  const at = (x, y, s, inner, cls = '') => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}">${cls ? `<g class="${cls}">${inner}</g>` : inner}</g>`;
  const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i, (i / n) * Math.PI * 2)).join('');
  const W = {};

  /* ---------- small pieces ---------- */
  W.cloudSoft = (tint = '#ffffff') => `<path d="M-96 28 Q-118 -6 -78 -22 Q-70 -62 -24 -54 Q0 -86 44 -62 Q88 -70 94 -26 Q124 -10 104 28Z" fill="${tint}"/>
    <path d="M-96 28 Q-60 40 0 36 Q60 40 104 28 Q100 40 80 44 L-80 44 Q-100 40 -96 28Z" fill="#000" opacity=".05"/>
    <ellipse cx="-30" cy="-36" rx="34" ry="10" fill="#fff" opacity=".6"/>`;
  W.smoke = () => ring(3, i => `<circle class="puff" r="${11 + i * 2}" fill="#fff" opacity=".85" style="animation-delay:${-i * 1}s"/>`);
  W.flowerSmall = (c = '#F78FB3') => `<path d="M0 0 L0 -26" stroke="#4f9e38" stroke-width="5" stroke-linecap="round"/>${ring(5, (i, a) => `<circle cx="${(Math.cos(a) * 8).toFixed(1)}" cy="${(-30 + Math.sin(a) * 8).toFixed(1)}" r="7" fill="${c}"/>`)}<circle cy="-30" r="5" fill="#ffe27a"/>`;
  W.pine = (c = '#5aa64a') => `<rect x="-8" y="-6" width="16" height="30" rx="4" ${F('#8a5a2b')}/><path d="M0 -110 L44 -10 Q46 0 34 0 L-34 0 Q-46 0 -44 -10Z" ${F(c)}/>`;
  W.fence = (w, c = '#ffffff') => {
    let s = `<rect x="0" y="-52" width="${w}" height="12" rx="5" ${F(c)}/><rect x="0" y="-24" width="${w}" height="12" rx="5" ${F(c)}/>`;
    for (let x = 6; x < w; x += 46) s += `<path d="M${x} 0 L${x} -62 L${x + 9} -74 L${x + 18} -62 L${x + 18} 0Z" ${F(c)}/>`;
    return s;
  };
  W.sparkleStar = (r = 10, c = '#fff') => `<path d="M0 ${-r} Q${r * 0.18} ${-r * 0.18} ${r} 0 Q${r * 0.18} ${r * 0.18} 0 ${r} Q${-r * 0.18} ${r * 0.18} ${-r} 0 Q${-r * 0.18} ${-r * 0.18} 0 ${-r}Z" fill="${c}"/>`;

  /* ---------- map buildings ---------- */
  W.mHouse = () => `
    <rect x="50" y="-146" width="30" height="60" rx="4" ${F('#c0564b')}/>
    ${at(65, -152, 1, W.smoke())}
    <rect x="-104" y="-66" width="208" height="144" rx="10" ${F('#FFE8C9')}/>
    <path d="M-130 -54 L0 -152 L130 -54 Q134 -42 120 -42 L-120 -42 Q-134 -42 -130 -54Z" ${F('#F25F8B')}/>
    <path d="M-14 -102 C-26 -118 -46 -100 -14 -80 C18 -100 -2 -118 -14 -102Z" fill="#fff" transform="translate(14 0)"/>
    <rect x="-36" y="70" width="72" height="12" rx="5" ${F('#e7c9a6')}/>
    <path d="M-24 72 L-24 20 Q-24 -6 0 -6 Q24 -6 24 20 L24 72Z" ${F('#9B5DE5')}/><circle cx="12" cy="40" r="4.5" fill="#F7C928"/>
    ${[-68, 68].map(x => `<rect x="${x - 24}" y="-28" width="48" height="44" rx="7" ${F('#bfe7ff')}/><path d="M${x} -28 L${x} 16 M${x - 24} -6 L${x + 24} -6" stroke="#fff" stroke-width="5"/>
      <rect x="${x - 28}" y="16" width="56" height="12" rx="4" ${F('#a8693a')}/>${[-14, 0, 14].map((d, i) => `<circle cx="${x + d}" cy="13" r="6" fill="${['#E8453C', '#F7C928', '#F78FB3'][i]}"/>`).join('')}`).join('')}`;

  W.barn = () => `
    <rect x="96" y="-118" width="70" height="196" rx="8" ${F('#d9dfe8')}/>
    <path d="M96 -112 Q131 -168 166 -112Z" ${F('#E8453C')}/>
    <path d="M96 -70 L166 -70 M96 -24 L166 -24 M96 22 L166 22" stroke="#aeb8c6" stroke-width="4"/>
    <path d="M-112 78 L-112 -40 L-62 -108 L62 -108 L112 -40 L112 78Z" ${F('#E8453C')}/>
    <path d="M-124 -32 L-62 -122 L62 -122 L124 -32" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="-24" y="-82" width="48" height="40" rx="6" ${F('#ffffff')}/><path d="M-24 -82 L24 -42 M24 -82 L-24 -42" stroke="#E8453C" stroke-width="6"/>
    <rect x="-52" y="-6" width="104" height="84" fill="#4a2c2a"/>
    <g class="peek"><circle cx="-12" cy="44" r="7" fill="#fff"/><circle cx="12" cy="44" r="7" fill="#fff"/><circle cx="-11" cy="45" r="3.5" fill="${INK}"/><circle cx="13" cy="45" r="3.5" fill="${INK}"/></g>
    ${at(-52, -6, 1, `<rect x="0" y="0" width="52" height="84" ${F('#ffffff')}/><path d="M6 6 L46 78 M46 6 L6 78" stroke="#E8453C" stroke-width="7" stroke-linecap="round"/>`, 'doorL')}
    ${at(0, -6, 1, `<rect x="0" y="0" width="52" height="84" ${F('#ffffff')}/><path d="M6 6 L46 78 M46 6 L6 78" stroke="#E8453C" stroke-width="7" stroke-linecap="round"/>`, 'doorR')}`;

  W.windmill = () => `
    <path d="M-30 100 L-18 -110 L18 -110 L30 100Z" ${F('#f3e3c4')}/>
    <rect x="-12" y="40" width="24" height="60" rx="10" ${F('#a8693a')}/>
    <path d="M-26 -108 Q0 -150 26 -108Z" ${F('#c0564b')}/>
    ${at(0, -120, 1, `<circle r="104" fill="#fff" fill-opacity="0.001"/>${ring(4, (i, a) => `<g transform="rotate(${i * 90})"><rect x="-9" y="-100" width="18" height="96" rx="6" ${F('#ffffff')}/><path d="M-9 -96 L-9 -20 M9 -96 L9 -20" stroke="#c9b49b" stroke-width="3"/></g>`)}<circle r="13" ${F('#8a5a2b')}/>`, 'blades')}`;

  W.mMarket = () => `
    <rect x="-112" y="-56" width="224" height="134" rx="8" ${F('#fff6dc')}/>
    <rect x="-88" y="-106" width="176" height="34" rx="10" ${F('#2EB8A6')}/>
    <text y="-78" text-anchor="middle" font-size="31" font-weight="900" letter-spacing="9" fill="#fff" font-family="Nunito, sans-serif">123</text>
    <rect x="-124" y="-70" width="248" height="22" rx="8" ${F('#E8453C')}/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${-124 + i * 41.3} -50 q20.6 28 41.3 0Z" ${F(i % 2 ? '#ffffff' : '#E8453C')}/>`).join('')}
    <rect x="-92" y="-6" width="96" height="58" rx="8" ${F('#bfe7ff')}/>
    <circle cx="-70" cy="34" r="11" fill="#E8453C"/><circle cx="-46" cy="36" r="11" fill="#F58A2A"/><circle cx="-22" cy="34" r="11" fill="#4CB944"/>
    <rect x="26" y="-4" width="56" height="82" rx="8" ${F('#4CB944')}/><circle cx="72" cy="40" r="4.5" fill="#F7C928"/>
    <rect x="-118" y="58" width="56" height="30" rx="5" ${F('#d99a4e')}/>${[-104, -90, -76].map(x => `<circle cx="${x}" cy="54" r="9" fill="#F7C928"/>`).join('')}`;

  W.mLibrary = () => `
    <path d="M-52 82 Q-40 40 -38 -20 L38 -20 Q40 40 52 82Z" ${F('#a8693a')}/>
    <path d="M-30 -10 Q-12 30 -20 70 M24 -8 Q14 30 26 72" stroke="#8a5530" stroke-width="5" fill="none"/>
    <path d="M-20 82 L-20 40 Q-20 18 0 18 Q20 18 20 40 L20 82Z" ${F('#6b3f22')}/><circle cx="10" cy="54" r="3.5" fill="#F7C928"/>
    <circle cx="-60" cy="-74" r="56" ${F('#4CB944')}/><circle cx="60" cy="-74" r="56" ${F('#4CB944')}/><circle cx="0" cy="-112" r="70" ${F('#57c24d')}/>
    <circle cx="-28" cy="-40" r="44" ${F('#4CB944')}/><circle cx="34" cy="-40" r="44" ${F('#4CB944')}/>
    <circle cx="0" cy="-60" r="26" ${F('#ffe9a8')}/><path d="M0 -86 L0 -34 M-26 -60 L26 -60" stroke="#c99a5c" stroke-width="5"/>
    ${at(56, -6, 1, `<path d="M0 -14 L0 0" stroke="#6b3f22" stroke-width="3"/><rect x="-26" y="0" width="52" height="34" rx="6" ${F('#9B5DE5')}/><path d="M-14 10 L0 6 L14 10 L14 26 L0 22 L-14 26Z" fill="#fff"/>`, 'sway')}`;

  W.swing = (h = 110) => `<path d="M-22 0 L-22 ${h} M22 0 L22 ${h}" stroke="#8a7a6a" stroke-width="4"/><rect x="-30" y="${h - 4}" width="60" height="14" rx="5" ${F('#E8453C')}/>`;
  W.mPark = () => `
    <path d="M-120 80 L-92 -70 M-64 80 L-92 -70 M60 80 L88 -70 M116 80 L88 -70" stroke="#F58A2A" stroke-width="14" stroke-linecap="round"/>
    <rect x="-100" y="-80" width="196" height="18" rx="8" ${F('#F7C928')}/>
    ${at(-40, -62, 1, W.swing(110), 'swing')}${at(36, -62, 1, W.swing(110), 'swing sw2')}
    ${at(138, 14, 1, `<path d="M0 0 L0 66" stroke="#6b5a4a" stroke-width="3"/>${[[-14, -66, '#E8453C'], [14, -74, '#3A7BE0'], [0, -96, '#F7C928']].map(b => `<path d="M0 0 Q${b[0] / 2} ${b[1] / 2} ${b[0]} ${b[1] + 30}" stroke="#6b5a4a" stroke-width="2" fill="none"/><ellipse cx="${b[0]}" cy="${b[1]}" rx="22" ry="27" ${F(b[2])}/>${shine(b[0] - 7, b[1] - 9, 6, 9)}`).join('')}`, 'bob')}`;

  W.flutterby = (c = '#9B5DE5') => `<g class="wings"><ellipse cx="-14" cy="-6" rx="14" ry="18" fill="${c}"/><ellipse cx="14" cy="-6" rx="14" ry="18" fill="${c}"/><ellipse cx="-11" cy="14" rx="9" ry="11" fill="${darken(c, 0.85)}"/><ellipse cx="11" cy="14" rx="9" ry="11" fill="${darken(c, 0.85)}"/></g><rect x="-3" y="-18" width="6" height="38" rx="3" fill="${INK}"/>`;
  W.mGarden = () => `
    ${[-1, 1].map(sx => at(sx * 130 - (sx > 0 ? 0 : 60), 80, 0.7, W.fence(86))).join('')}
    <path d="M-92 80 L-92 -30 Q-92 -128 0 -128 Q92 -128 92 -30 L92 80" fill="none" stroke="#8a5a2b" stroke-width="18" stroke-linecap="round"/>
    <path d="M-92 80 L-92 -30 Q-92 -128 0 -128 Q92 -128 92 -30 L92 80" fill="none" stroke="#4CB944" stroke-width="10" stroke-dasharray="2 16" stroke-linecap="round"/>
    ${[[-92, 30], [-92, -20], [-78, -82], [-40, -120], [0, -130], [40, -120], [78, -82], [92, -20], [92, 30]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="13" ${F(['#F78FB3', '#F7C928', '#E8453C', '#9B5DE5'][i % 4])}/><circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#fff6c0"/>`).join('')}
    <path d="M-70 80 Q0 64 70 80 L70 92 L-70 92Z" fill="#8a5a2b"/>
    ${[-54, -30, -6, 18, 42, 62].map((x, i) => at(x, 82, 1, W.flowerSmall(['#F78FB3', '#F7C928', '#E8453C', '#9B5DE5', '#3A7BE0', '#F58A2A'][i]))).join('')}
    ${at(0, -40, 1, W.flutterby('#F78FB3'), 'flutter')}`;

  /* ---------- scene pieces with moving parts ---------- */
  W.hayBale = () => `${at(40, -40, 1, `<ellipse cx="0" cy="0" rx="20" ry="17" fill="#b3a79a"/><circle cx="-14" cy="-14" r="9" fill="#b3a79a"/><circle cx="14" cy="-14" r="9" fill="#b3a79a"/><circle cx="-14" cy="-14" r="4.5" fill="#f2b8c4"/><circle cx="14" cy="-14" r="4.5" fill="#f2b8c4"/><circle cx="-7" cy="-2" r="3.5" fill="${INK}"/><circle cx="7" cy="-2" r="3.5" fill="${INK}"/><circle cx="0" cy="6" r="3.5" fill="#e07a90"/>`, 'mouse')}
    <rect x="-100" y="-62" width="200" height="104" rx="26" ${F('#f2c45c')}/>
    <path d="M-80 -40 Q0 -50 80 -40 M-84 -10 Q0 -20 84 -10 M-80 20 Q0 10 80 20" stroke="#d6a43c" stroke-width="5" fill="none"/>
    <path d="M-40 -62 L-40 42 M40 -62 L40 42" stroke="#b5762f" stroke-width="6"/>`;
  W.scarecrow = () => `
    <rect x="-7" y="-150" width="14" height="250" rx="5" ${F('#a8693a')}/>
    ${at(0, -100, 1, `<rect x="-110" y="-7" width="220" height="14" rx="5" ${F('#a8693a')}/><circle cx="-112" cy="0" r="12" fill="#f2c45c"/><circle cx="112" cy="0" r="12" fill="#f2c45c"/>`, 'arms')}
    <path d="M-44 -110 L44 -110 L52 0 L-52 0Z" ${F('#3A7BE0')}/><rect x="-14" y="-74" width="28" height="24" rx="4" ${F('#F7C928')}/>
    <circle cx="0" cy="-150" r="40" ${F('#f6e2b8')}/>
    <path d="M-60 -168 L60 -168 Q50 -178 30 -180 L22 -214 L-22 -214 L-30 -180 Q-50 -178 -60 -168Z" ${F('#a8693a')}/>
    <path d="M-16 -154 l7 7 m0 -7 l-7 7 M10 -154 l7 7 m0 -7 l-7 7" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-16 -132 Q0 -122 16 -132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  W.lamp = () => `<path d="M0 -400 L0 -40" stroke="#6b5a4a" stroke-width="4"/>
    <circle cy="10" r="64" fill="url(#lampglow)"/>
    <path d="M-46 0 Q-44 -42 0 -44 Q44 -42 46 0Z" ${F('#2EB8A6')}/><ellipse cy="2" rx="22" ry="9" fill="#fff6c0"/>`;
  W.register = () => `
    <rect x="-120" y="-10" width="240" height="140" rx="12" ${F('#c98a52')}/>
    ${at(0, -8, 1, `<rect x="-70" y="-34" width="140" height="40" rx="8" ${F('#e6e1d6')}/><circle cx="0" cy="-14" r="6" fill="#a89f8c"/>`, 'drawer')}
    <path d="M-80 -16 L-70 -110 L70 -110 L80 -16Z" ${F('#3A9AD9')}/>
    <rect x="-52" y="-100" width="104" height="36" rx="7" fill="#c4f5cf"/>
    <text x="0" y="-74" text-anchor="middle" font-size="26" font-weight="900" fill="#2f6b3a" font-family="Nunito, sans-serif">1 2 3</text>
    ${[-40, 0, 40].map(x => `<circle cx="${x}" cy="-40" r="10" fill="#fff"/>`).join('')}`;
  W.shopDoor = () => `
    <rect x="-80" y="-180" width="160" height="300" rx="14" ${F('#2EB8A6')}/>
    <rect x="-58" y="-156" width="116" height="120" rx="10" fill="#bfe7ff"/><path d="M-30 -90 Q0 -130 30 -90" stroke="#9fd07e" stroke-width="40" fill="none"/>
    <circle cx="52" cy="10" r="7" fill="#F7C928"/>
    ${at(0, -196, 1, `<path d="M0 -14 L0 0" stroke="#6b5a4a" stroke-width="4"/><path d="M-18 24 Q-18 -2 0 -2 Q18 -2 18 24Z" ${F('#F7C928')}/><circle cy="27" r="5" fill="#c99a12"/>`, 'bell')}`;
  W.shelf = (w, items) => `<rect x="0" y="0" width="${w}" height="16" rx="5" ${F('#c98a52')}/>${items}`;
  W.jar = (c, h = 60) => `<rect x="-20" y="${-h}" width="40" height="${h}" rx="10" fill="#e6f6ff" fill-opacity=".7" stroke="#a9cfe4" stroke-width="3"/><rect x="-16" y="${-h * 0.7}" width="32" height="${h * 0.66}" rx="7" fill="${c}" opacity=".85"/><rect x="-22" y="${-h - 10}" width="44" height="12" rx="4" ${F('#d99a5c')}/>`;
  W.box = (c, w = 56, h = 46) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="6" ${F(c)}/><rect x="${-w / 2 + 8}" y="${-h + 10}" width="${w - 16}" height="14" rx="4" fill="#fff" opacity=".8"/>`;

  W.roundWindow = () => `<circle r="96" ${F('#8a5530')}/><circle r="80" fill="url(#leafsky)"/>
    ${[[-40, 46, 34], [30, 52, 30], [60, -40, 26]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#6dbb4f" opacity=".9"/>`).join('')}
    <path d="M0 -80 L0 80 M-80 0 L80 0" stroke="#8a5530" stroke-width="10"/>`;
  W.bookshelf = (w, rows) => {
    const cols = ['#c8665e', '#5f8fd1', '#e3b94a', '#69b265', '#9a73c7', '#e08a52', '#e092b3', '#4fb0a4'];
    let s = `<rect x="-14" y="-16" width="${w + 28}" height="${rows * 140 + 30}" rx="14" ${F('#8a5530')}/><rect x="0" y="0" width="${w}" height="${rows * 140}" fill="#5e3a20"/>`;
    for (let r = 0; r < rows; r++) {
      let x = 6, i = 0;
      const base = r * 140 + 124;
      while (x < w - 30) {
        const bw = 24 + ((i * 7 + r * 5) % 4) * 6, bh = 80 + ((i * 5 + r * 3) % 3) * 14, tilt = (i + r) % 9 === 4;
        const c = cols[(i + r * 3) % cols.length];
        s += tilt ? `<rect x="${x + 6}" y="${base - bh + 6}" width="${bw}" height="${bh}" rx="3" fill="${c}" transform="rotate(12 ${x} ${base})"/>`
          : `<rect x="${x}" y="${base - bh}" width="${bw}" height="${bh}" rx="3" fill="${c}"/><rect x="${x + 4}" y="${base - bh + 12}" width="${bw - 8}" height="6" fill="#fff" opacity=".5"/>`;
        x += bw + 3 + (tilt ? 20 : 0); i++;
      }
      s += `<rect x="-6" y="${base}" width="${w + 12}" height="16" rx="4" ${F('#a8693a')}/>`;
    }
    return s;
  };
  W.owl = () => `
    <path d="M-44 40 Q-52 -10 -36 -40 L-28 -64 L-12 -46 L12 -46 L28 -64 L36 -40 Q52 -10 44 40Z" ${F('#a87b52')}/>
    <ellipse cx="0" cy="14" rx="28" ry="26" fill="#e9cfa6"/>
    <g class="owleyes"><circle cx="-16" cy="-20" r="15" fill="#fff"/><circle cx="16" cy="-20" r="15" fill="#fff"/><circle cx="-14" cy="-19" r="7" fill="${INK}"/><circle cx="18" cy="-19" r="7" fill="${INK}"/><circle cx="-12" cy="-22" r="2.5" fill="#fff"/><circle cx="20" cy="-22" r="2.5" fill="#fff"/></g>
    <path d="M-6 -6 L6 -6 L0 6Z" fill="#f2a03c"/>
    <path d="M-20 40 l-4 8 M-12 40 l0 9 M12 40 l0 9 M20 40 l4 8" stroke="#f2a03c" stroke-width="4" stroke-linecap="round"/>`;
  W.floorLamp = () => `<circle cy="-250" r="190" fill="url(#lampglow)" class="lglow"/>
    <rect x="-6" y="-230" width="12" height="230" ${F('#6b5a4a')}/><ellipse cx="0" cy="0" rx="46" ry="12" ${F('#6b5a4a')}/>
    <path d="M-64 -230 L-40 -300 L40 -300 L64 -230Z" ${F('#F7B34C')}/><ellipse cy="-228" rx="40" ry="9" fill="#fff6c0" class="lbulb"/>`;
  W.fireflyJar = () => `<rect x="-34" y="-90" width="68" height="90" rx="18" fill="#e6f6ff" fill-opacity=".55" stroke="#a9cfe4" stroke-width="4"/>
    <rect x="-30" y="-104" width="60" height="18" rx="6" ${F('#a8693a')}/>
    ${[[-12, -50], [10, -34], [4, -66], [-8, -22]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#fff39a" opacity=".5"/><circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fffbd0"/>`).join('')}`;
  W.kite = () => `<path d="M0 -70 L50 0 L0 80 L-50 0Z" ${F('#F25F8B')}/><path d="M0 -70 L0 80 M-50 0 L50 0" stroke="#fff" stroke-width="4"/>
    <path d="M0 80 Q-30 120 0 150 Q30 180 0 210" fill="none" stroke="#6b5a4a" stroke-width="3"/>${[120, 160, 200].map((y, i) => `<path d="M-12 ${y} L0 ${y - 8} L12 ${y} L0 ${y + 8}Z" fill="${['#F7C928', '#3A7BE0', '#4CB944'][i]}"/>`).join('')}`;
  W.pondDuck = () => `<ellipse cx="10" cy="0" rx="46" ry="26" ${F('#ffffff')}/><circle cx="-24" cy="-30" r="22" ${F('#ffffff')}/>
    <path d="M-44 -30 L-62 -24 L-44 -20Z" fill="#F58A2A"/><circle cx="-28" cy="-34" r="4" fill="${INK}"/><path d="M36 -10 Q60 -24 54 4" fill="#eef4f7" stroke="#b3aac4" stroke-width="3"/>`;
  W.birdhouse = () => `<rect x="-8" y="0" width="16" height="200" rx="5" ${F('#a8693a')}/>
    ${at(0, -30, 1, `<circle cx="0" cy="-6" r="20" fill="#7cc0ef"/><path d="M-20 -6 L-30 -2 L-20 2Z" fill="#F58A2A"/><circle cx="-6" cy="-10" r="3.5" fill="${INK}"/>`, 'bird')}
    <path d="M-60 -10 L0 -80 L60 -10Z" ${F('#E8453C')}/><rect x="-46" y="-12" width="92" height="76" rx="6" ${F('#F7C928')}/><circle cx="0" cy="22" r="18" fill="#5e3a20"/><rect x="-4" y="44" width="8" height="18" rx="3" fill="#8a5530"/>`;
  W.mushroom = () => `<path d="M-20 0 Q-24 -40 -16 -50 L16 -50 Q24 -40 20 0Z" ${F('#f6ead6')}/>
    <path d="M-60 -44 Q-60 -110 0 -112 Q60 -110 60 -44 Q0 -32 -60 -44Z" ${F('#E8453C')}/>${[[-30, -78, 10], [12, -92, 8], [34, -62, 9], [-6, -60, 6]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#fff"/>`).join('')}`;
  W.appleTree = () => `<rect x="-26" y="-20" width="52" height="170" rx="12" ${F('#8a5a2b')}/>
    <circle cx="0" cy="-110" r="110" ${F('#4CB944')}/><circle cx="-80" cy="-50" r="66" ${F('#4CB944')}/><circle cx="80" cy="-50" r="66" ${F('#4CB944')}/><circle cx="0" cy="-70" r="96" fill="#4CB944"/>
    ${[[-50, -130], [40, -150], [70, -60], [-80, -40]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="14" ${F('#E8453C')}/>`).join('')}
    ${at(10, -40, 1, `<circle r="16" ${F('#E8453C')}/><path d="M0 -16 Q4 -26 10 -28" stroke="#6b3f22" stroke-width="4" fill="none"/>`, 'fallapple')}`;

  /* ---------- Grandpa's fishing dock ---------- */
  W.fish = (c = '#F58A2A') => {
    const d = darken(c, 0.78);
    return `<path d="M64 0 Q96 -14 128 -54 Q140 -10 128 0 Q140 10 128 54 Q96 14 64 0Z" ${F(c)}/>
      <path d="M-30 -52 Q0 -96 44 -58 Z" ${F(d)}/>
      <ellipse cx="0" cy="0" rx="96" ry="64" ${F(c)}/>
      <path d="M-56 22 Q0 64 66 18 Q20 56 -40 46Z" fill="#fff" opacity=".35"/>
      <path d="M8 -58 Q-6 0 8 58 M38 -50 Q26 0 38 50" fill="none" stroke="${d}" stroke-width="9" stroke-linecap="round" opacity=".7"/>
      <path d="M-10 14 Q14 30 4 46" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="-48" cy="-12" r="19" fill="#fff"/><circle cx="-52" cy="-10" r="11" fill="${INK}"/><circle cx="-48" cy="-15" r="4" fill="#fff"/>
      <path d="M-84 16 Q-74 26 -62 18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="-66" cy="6" rx="10" ry="6" fill="#ff7f97" opacity=".45"/>
      ${shine(-10, -36, 30, 8, -10, 0.4)}`;
  };
  W.fishBucket = (n, cols = ['#F58A2A', '#3A7BE0', '#E8453C', '#4CB944', '#9B5DE5']) => {
    const rows = n <= 3 ? [n] : [3, n - 3], pos = [];
    rows.forEach((k, r) => { for (let i = 0; i < k; i++) pos.push([(i - (k - 1) / 2) * 62, -46 - r * 48]); });
    const f = pos.map((p, i) => `<g transform="translate(${p[0]} ${p[1]}) rotate(-80) scale(.42)">${W.fish(cols[i % cols.length])}</g>`).join('');
    return `<path d="M-90 -30 Q0 -150 90 -30" fill="none" stroke="#7f8a99" stroke-width="7"/>${f}
      <path d="M-92 -18 L92 -18 L74 90 Q0 104 -74 90Z" ${F('#5AA9E6')}/>
      <path d="M-84 30 L84 30" stroke="#fff" stroke-width="9" opacity=".5"/>
      <rect x="-100" y="-30" width="200" height="22" rx="10" ${F('#8fcaf2')}/>`;
  };
  W.rod = () => `<path d="M0 0 L250 -300" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/><path d="M250 -300 L262 -316" stroke="#3b2a3f" stroke-width="6" stroke-linecap="round"/>
    <circle cx="40" cy="-48" r="18" ${F('#9aa3ad')}/><circle cx="40" cy="-48" r="6" fill="#5a6270"/>
    <path d="M262 -316 Q300 -150 300 -40" fill="none" stroke="#ffffff" stroke-width="3" opacity=".9"/>
    <g transform="translate(300 -30)"><g class="bobber"><ellipse rx="40" ry="10" fill="#fff" opacity=".35"/><circle cy="-8" r="16" ${F('#E8453C')}/><path d="M-16 -8 A16 16 0 0 0 16 -8Z" fill="#fff"/><rect x="-2" y="-34" width="4" height="12" fill="#3b2a3f"/></g></g>`;
  W.lilypad = (s = 1) => `<path d="M0 0 m-70 0 a70 26 0 1 0 140 0 a70 26 0 1 0 -140 0Z M0 0 L60 -10 L58 8Z" fill="#5fb84a" stroke="#3f8f2c" stroke-width="4"/><path d="M0 0 L58 -2" stroke="#3f8f2c" stroke-width="4"/>`;
  W.frog = () => `<ellipse cx="0" cy="-24" rx="40" ry="30" ${F('#6cc04a')}/>
    ${[-20, 20].map(x => `<circle cx="${x}" cy="-52" r="16" ${F('#6cc04a')}/><circle cx="${x}" cy="-54" r="9" fill="#fff"/><circle cx="${x + 1}" cy="-53" r="5" fill="${INK}"/>`).join('')}
    <path d="M-20 -22 Q0 -8 20 -22" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="-30" cy="-2" rx="18" ry="8" ${F('#58a83a')}/><ellipse cx="30" cy="-2" rx="18" ry="8" ${F('#58a83a')}/>
    <ellipse cx="-24" cy="-26" rx="7" ry="4" fill="#ff7f97" opacity=".5"/><ellipse cx="24" cy="-26" rx="7" ry="4" fill="#ff7f97" opacity=".5"/>`;
  W.reeds = () => ring(5, i => `<g class="sway" style="animation-delay:${-i * 0.6}s"><path d="M${-40 + i * 20} 0 Q${-46 + i * 22} -90 ${-36 + i * 20} -${150 + (i % 2) * 40}" fill="none" stroke="#5aa64a" stroke-width="8" stroke-linecap="round"/><rect x="${-44 + i * 20}" y="-${190 + (i % 2) * 40}" width="16" height="46" rx="8" fill="#8a5a2b"/></g>`);
  /* ---------- Sunny Beach ---------- */
  W.starfish = (c = '#F58A2A') => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 40 : 96; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }
    return `<path d="${d}Z" ${F(c)} stroke-linejoin="round"/>` + ring(5, (i, a) => `<circle cx="${(Math.cos(a - Math.PI / 2) * 62).toFixed(1)}" cy="${(Math.sin(a - Math.PI / 2) * 62).toFixed(1)}" r="6" fill="#fff" opacity=".6"/>`) +
      `<circle cx="-14" cy="-6" r="6" fill="${INK}"/><circle cx="14" cy="-6" r="6" fill="${INK}"/><path d="M-10 10 Q0 18 10 10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  };
  W.shell = (c = '#F7A8C0') => `<path d="M0 80 L-24 64 Q-100 20 -84 -30 Q-60 -86 0 -86 Q60 -86 84 -30 Q100 20 24 64Z" ${F(c)}/>
    ${[-60, -30, 0, 30, 60].map(x => `<path d="M0 70 Q${x * 0.6} 0 ${x} -78" fill="none" stroke="${darken(c, 0.82)}" stroke-width="6" stroke-linecap="round"/>`).join('')}
    <path d="M-26 64 L26 64 L18 88 L-18 88Z" ${F(darken(c, 0.9))}/>${shine(-36, -46, 18, 7, -30)}`;
  W.crab = (c = '#E8453C') => `${[-1, 1].map(s => `<path d="M${s * 40} 20 L${s * 92} 50 M${s * 46} 34 L${s * 86} 72" stroke="${darken(c, 0.8)}" stroke-width="10" stroke-linecap="round"/>
      <path d="M${s * 60} -10 Q${s * 98} -40 ${s * 92} -76" fill="none" stroke="${darken(c, 0.8)}" stroke-width="12" stroke-linecap="round"/>
      <path d="M${s * 92} -76 Q${s * 128} -96 ${s * 112} -54 Q${s * 100} -60 ${s * 92} -76Z M${s * 92} -76 Q${s * 80} -110 ${s * 116} -98Z" ${F(c)}/>
      <path d="M${s * 18} -38 L${s * 22} -72" stroke="${darken(c, 0.8)}" stroke-width="7"/><circle cx="${s * 22}" cy="-78" r="13" fill="#fff" stroke="${darken(c, 0.7)}" stroke-width="4"/><circle cx="${s * 24}" cy="-77" r="6" fill="${INK}"/>`).join('')}
    <ellipse cx="0" cy="0" rx="74" ry="50" ${F(c)}/><path d="M-16 14 Q0 26 16 14" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${shine(-26, -22, 22, 8, -10)}`;
  W.pail = (c = '#3A9AD9', full = false) => `<path d="M-74 -70 Q0 -170 74 -70" fill="none" stroke="#7f8a99" stroke-width="7"/>
    ${full ? `<path d="M-74 -60 Q-60 -116 0 -120 Q60 -116 74 -60Z" ${F('#f2d48c')}/>${[[-30, -90], [10, -104], [36, -80]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#d9b368"/>`).join('')}` : ''}
    <path d="M-78 -60 L78 -60 L60 70 Q0 82 -60 70Z" ${F(c)}/>
    ${full ? '' : `<ellipse cx="0" cy="-60" rx="74" ry="16" fill="${darken(c, 0.55)}"/>`}
    <path d="M-70 -10 L70 -10" stroke="#fff" stroke-width="9" opacity=".45"/>
    <rect x="-84" y="-72" width="168" height="20" rx="9" ${F(darken(c, 1.08))}/>`;
  W.pailFull = () => W.pail('#F25F8B', true);
  W.pailEmpty = () => W.pail('#F25F8B', false);
  W.sandcastle = () => `<rect x="-90" y="-40" width="180" height="110" rx="10" ${F('#f0cf86')}/>
    ${[-70, 0, 70].map(x => `<rect x="${x - 28}" y="${x ? -100 : -130}" width="56" height="${x ? 70 : 100}" rx="6" ${F('#f4d894')}/>${[-20, 0, 20].map(d => `<rect x="${x + d - 8}" y="${(x ? -116 : -146)}" width="16" height="18" rx="3" ${F('#f4d894')}/>`).join('')}`).join('')}
    <path d="M0 -146 L0 -200" stroke="#8a5a2b" stroke-width="5"/><g class="flag"><path d="M2 -200 L46 -188 L2 -176Z" fill="#E8453C"/></g>
    <path d="M-18 70 L-18 30 Q0 10 18 30 L18 70Z" fill="#c99a52"/>${[[-60, 20], [50, 0], [-20, -10]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#d9b368"/>`).join('')}`;
  W.beachball = () => `<circle r="82" fill="#fff" ${S}/>
    ${['#E8453C', '#3A7BE0', '#F7C928'].map((c, i) => `<path d="M0 0 L${(Math.cos(i * 2.094 - 1.57) * 82).toFixed(1)} ${(Math.sin(i * 2.094 - 1.57) * 82).toFixed(1)} A82 82 0 0 1 ${(Math.cos(i * 2.094 - 0.52) * 82).toFixed(1)} ${(Math.sin(i * 2.094 - 0.52) * 82).toFixed(1)}Z" fill="${c}"/>`).join('')}
    <circle r="82" fill="none" ${S}/><circle r="14" fill="#fff" stroke="${INK}" stroke-width="4"/>${shine(-34, -38, 22, 10, -35, 0.5)}`;
  W.umbrellaOpen = (c = '#3A9AD9') => `<path d="M0 -100 L0 110" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>
    <path d="M-120 -60 Q-110 -150 0 -158 Q110 -150 120 -60 Q90 -80 60 -60 Q30 -80 0 -60 Q-30 -80 -60 -60 Q-90 -80 -120 -60Z" ${F(c)}/>
    <path d="M0 -158 Q-40 -110 -60 -62 M0 -158 Q40 -110 60 -62" fill="none" stroke="#fff" stroke-width="14" opacity=".8"/><circle cy="-162" r="8" ${F('#F7C928')}/>`;
  W.umbrellaClosed = (c = '#3A9AD9') => `<path d="M0 -150 L0 110" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>
    <path d="M0 -156 Q30 -60 16 30 L-16 30 Q-30 -60 0 -156Z" ${F(c)}/><path d="M0 -150 Q8 -60 4 26" stroke="#fff" stroke-width="7" opacity=".8" fill="none"/><rect x="-14" y="-40" width="28" height="9" rx="4" fill="#F7C928"/><circle cy="-160" r="8" ${F('#F7C928')}/>`;
  W.palm = () => `<path d="M0 0 Q-10 -120 30 -260" fill="none" stroke="#a8703f" stroke-width="30" stroke-linecap="round"/>
    ${[-110, -60, -15, 30, 80, 130].map(a => `<path d="M30 -260 Q${30 + Math.cos(a * Math.PI / 180) * 90} ${-260 + Math.sin(a * Math.PI / 180) * 90 - 40} ${30 + Math.cos(a * Math.PI / 180) * 170} ${-260 + Math.sin(a * Math.PI / 180) * 170 + 30}" fill="none" stroke="#4fae3f" stroke-width="26" stroke-linecap="round"/>`).join('')}
    <g class="coco">${[[14, -246], [44, -242]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="16" ${F('#7d4c2a')}/>`).join('')}</g>`;
  W.gull = () => `<path d="M-50 0 Q-25 -26 0 0 Q25 -26 50 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M-50 0 Q-25 -26 0 0 Q25 -26 50 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
  W.mBeach = () => `<ellipse cx="0" cy="40" rx="150" ry="34" fill="#f6e2a4"/>
    <rect x="-110" y="22" width="90" height="34" rx="6" fill="#F25F8B" transform="rotate(-8 -65 39)"/><path d="M-104 30 L-28 20 M-102 44 L-26 34" stroke="#fff" stroke-width="6"/>
    ${at(40, 40, 0.55, W.umbrellaOpen('#F7C928'))}${at(110, 50, 0.35, W.sandcastle())}${at(-30, 70, 0.26, W.beachball())}`;

  /* Maxi's puzzle tent: striped big top on the map */
  W.mTent = () => `
    <path d="M-120 78 L-96 -30 L96 -30 L120 78Z" ${F('#fff6dc')}/>
    ${[-1, 0, 1].map(i => `<path d="M${i * 64 - 16} -30 L${i * 64 + 16} -30 L${i * 76 + 19} 78 L${i * 76 - 19} 78Z" fill="#3A9AD9"/>`).join('')}
    <path d="M-34 78 Q-30 0 0 -26 Q30 0 34 78Z" ${F('#4a2c5a')}/>
    <path d="M-122 -24 Q-40 -60 0 -150 Q40 -60 122 -24Z" ${F('#F25F8B')}/><path d="M-46 -42 Q-14 -80 0 -150 Q14 -80 46 -42 Q0 -28 -46 -42Z" fill="#fff6dc"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${-122 + i * 40.7} -24 q20.3 28 40.7 0Z" ${F(i % 2 ? '#F7C928' : '#F25F8B')}/>`).join('')}
    <path d="M0 -150 L0 -190" stroke="#8a5a2b" stroke-width="6"/><path d="M2 -190 L46 -177 L2 -164Z" fill="#F7C928"/>`;

  /* map: a little pier with a hut, a rod and a rowboat */
  W.mDock = () => `
    <path d="M-120 20 L180 20 L180 44 L-120 44Z" ${F('#b98a5a')}/>
    ${[-100, -40, 20, 80, 140].map(x => `<rect x="${x}" y="40" width="14" height="46" ${F('#8a5a2b')}/>`).join('')}
    ${[-110, -70, -30, 10, 50, 90, 130].map(x => `<path d="M${x} 20 L${x} 44" stroke="#8a5a2b" stroke-width="3"/>`).join('')}
    <path d="M-130 -60 L-30 -120 L70 -60Z" ${F('#3A7BE0')}/><rect x="-110" y="-60" width="160" height="80" ${F('#f4e2c0')}/>
    <rect x="-50" y="-30" width="40" height="50" rx="4" ${F('#8a5a2b')}/><rect x="0" y="-44" width="34" height="28" rx="4" fill="#bde6fa" stroke="${INK}" stroke-width="4"/>
    <path d="M150 20 L210 -110" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M210 -110 Q232 -30 228 50" fill="none" stroke="#fff" stroke-width="2.5"/>
    <g transform="translate(240 70)"><g class="bob"><path d="M-60 -10 L60 -10 L44 18 L-44 18Z" ${F('#E8453C')}/><path d="M-50 -10 L50 -10" stroke="#fff" stroke-width="5"/></g></g>`;

  Object.keys(W).forEach(k => { const f = W[k]; A[k] = (...a) => A.polish(f(...a)); });

  /* ---------- the five places ----------
     h gives the game helpers: lg (gradient), fun (tap to wiggle), sp (tap for a surprise),
     place, hit, item, drift (a cloud that floats across). */
  G.MW_SCENES = h => {
    const { lg, sp, drift } = h;
    const tufts = (pts, c = '#4a9e36') => pts.map(p => at(p[0], p[1], p[2] || 1, `<path d="M-18 0 Q-14 -26 -8 0 Q-2 -34 4 0 Q10 -24 16 0Z" fill="${c}"/>`)).join('');
    const flowers = pts => pts.map((p, i) => at(p[0], p[1], p[2] || 1, W.flowerSmall(['#F78FB3', '#F7C928', '#ffffff', '#9B5DE5'][i % 4]))).join('');
    const rays = (x, y, col, op = 0.1) => ring(7, (i, a) => { const a1 = 0.15 + i * 0.22, a2 = a1 + 0.09; return `<path d="M${x} ${y} L${x + Math.cos(a1) * 1800} ${y + Math.sin(a1) * 1800} L${x + Math.cos(a2) * 1800} ${y + Math.sin(a2) * 1800}Z" fill="${col}" opacity="${op}"/>`; });
    const sunAt = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${240 * s}" fill="url(#sunglow)"/>` + sp(x, y, s, 'sun', `<g class="sunface">${A.sun()}</g>`, 110);

    return {
      /* golden morning on the farm */
      farm: () => `<defs>${lg('fsky', ['#8ecdf0', '#ffe6b8', '#ffcd8f'])}${lg('fh1', ['#d4dc96', '#bccf7c'])}${lg('fh2', ['#a9d36f', '#8fc45c'])}${lg('fg', ['#9fd46a', '#6fb54a'])}</defs>
        <rect x="-200" y="-300" width="1800" height="1100" fill="url(#fsky)"/>
        ${rays(210, 420, '#fff3c4', 0.12)}
        ${sunAt(210, 420, 0.8)}
        ${drift(380, 0.7, 70, -20, '#fff4e6')}${drift(250, 0.5, 90, -60, '#ffeede')}
        <path d="M-200 520 Q150 430 520 500 Q850 440 1200 490 Q1450 470 1600 500 L1600 800 L-200 800Z" fill="url(#fh1)"/>
        ${[[480, 492, 0.32], [560, 486, 0.4], [1030, 470, 0.36]].map(t => at(t[0], t[1], t[2], A.pine('#7fb35c'))).join('')}
        ${sp(780, 490, 0.62, 'windmill', A.windmill(), 120)}
        <path d="M-200 580 Q300 530 800 575 Q1150 545 1600 570 L1600 900 L-200 900Z" fill="url(#fh2)"/>
        ${at(380, 590, 0.9, A.fence(720))}
        ${sp(1250, 440, 0.85, 'barn', A.barn(), 150, true)}
        <path d="M-200 630 Q400 600 900 625 Q1200 610 1600 625 L1600 1300 L-200 1300Z" fill="url(#fg)"/>
        ${[700, 790, 900].map((y, i) => `<path d="M-200 ${y} Q700 ${y - 30} 1600 ${y}" stroke="#fff" stroke-width="${10 + i * 6}" fill="none" opacity=".08"/>`).join('')}
        ${sp(1320, 930, 0.62, 'hay', A.hayBale(), 90, true)}
        ${sp(420, 575, 0.45, 'scarecrow', A.scarecrow(), 150, true)}
        ${tufts([[480, 900], [640, 960, 1.2], [1000, 920], [1160, 975, 1.3], [820, 870, 0.9]], '#4a9e36')}
        ${flowers([[560, 930], [940, 960], [1220, 900], [700, 990]])}
        <rect x="-200" y="-300" width="1800" height="1600" fill="url(#warm)" pointer-events="none"/>`,

      /* bright corner shop */
      market: () => `<defs>${lg('mw', ['#fff9ea', '#fff0cf'])}${lg('mf', ['#f3dcb2', '#e2c08b'])}
          <pattern id="mstripe" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="30" height="60" fill="#fff" opacity=".45"/></pattern></defs>
        <rect x="-200" y="-300" width="1800" height="1000" fill="url(#mw)"/><rect x="-200" y="-300" width="1800" height="800" fill="url(#mstripe)"/>
        <rect x="-200" y="500" width="1800" height="150" fill="#bfe6d6"/><rect x="-200" y="494" width="1800" height="14" rx="4" fill="#dff4ea"/>
        ${Array.from({ length: 24 }, (_, i) => `<path d="M${-200 + i * 80} -14 L${-120 + i * 80} -14 L${-120 + i * 80} 16 Q${-160 + i * 80} 52 ${-200 + i * 80} 16Z" fill="${i % 2 ? '#fff' : '#E8453C'}"/>`).join('')}
        <rect x="-200" y="-300" width="1800" height="288" fill="#E8453C"/>
        ${at(150, 270, 0.9, `<rect x="-130" y="-120" width="260" height="210" rx="18" ${F('#ffffff')}/><rect x="-112" y="-102" width="224" height="174" rx="10" fill="url(#leafsky)"/><path d="M-112 40 Q-40 0 30 30 Q80 10 112 28 L112 72 L-112 72Z" fill="#9fd07e"/><path d="M0 -102 L0 72" stroke="#fff" stroke-width="10"/>`)}
        ${at(430, 250, 1, W.shelf(700, [90, 170, 250, 330, 410, 490, 570, 650].map((x, i) => at(x, 0, 1, i % 3 === 2 ? A.box(['#f3a7a0', '#a9c8ef', '#f6d77c'][i % 3]) : A.jar(['#f3a7a0', '#ffd27a', '#b9dc8f', '#d8b5ef'][i % 4], 50 + (i % 2) * 14))).join('')))}
        ${at(430, 420, 1, W.shelf(700, [70, 150, 230, 310, 390, 470, 550, 630].map((x, i) => at(x, 0, 1, i % 2 ? A.box(['#b9dc8f', '#f6d77c', '#a9c8ef', '#f3a7a0'][i % 4], 60, 54) : A.jar(['#ffd27a', '#d8b5ef', '#f3a7a0', '#b9dc8f'][i % 4]))).join('')))}
        ${sp(1310, 470, 0.8, 'door', A.shopDoor(), 120)}
        ${[330, 1190].map(x => sp(x, 168, 0.8, 'lamp', `<g class="lampsw">${A.lamp()}</g>`, 70)).join('')}
        <rect x="-200" y="640" width="1800" height="600" fill="url(#mf)"/><rect x="-200" y="636" width="1800" height="10" fill="#c99a68"/>
        ${(() => { let s = ''; const vx = 700, vy = 260; const ys = [646, 700, 770, 860, 980, 1140, 1300]; for (let r = 0; r < ys.length - 1; r++) for (let c = -14; c < 14; c++) { if ((r + c) % 2) continue; const k = (y, cc) => vx + (cc * 110 - 0) * (y - vy) / (646 - vy); s += `<path d="M${k(ys[r], c).toFixed(0)} ${ys[r]} L${k(ys[r], c + 1).toFixed(0)} ${ys[r]} L${k(ys[r + 1], c + 1).toFixed(0)} ${ys[r + 1]} L${k(ys[r + 1], c).toFixed(0)} ${ys[r + 1]}Z" fill="#d9b47c" opacity=".55"/>`; } return s; })()}
        ${sp(1270, 900, 0.7, 'register', A.register(), 110, true)}`,

      /* cozy glow inside the library tree */
      library: () => `<defs>${lg('lw', ['#c99060', '#a8703f'])}${lg('lf', ['#9a6238', '#7d4c2a'])}</defs>
        <rect x="-200" y="-300" width="1800" height="1100" fill="url(#lw)"/>
        ${[260, 420, 600].map(r => `<ellipse cx="700" cy="380" rx="${r * 1.5}" ry="${r}" fill="none" stroke="#8a5530" stroke-width="5" opacity=".25"/>`).join('')}
        <path d="M120 660 L120 180 Q120 -20 700 -30 Q1280 -20 1280 180 L1280 660Z" fill="#d6a06c" opacity=".35"/>
        ${at(470, 230, 0.95, A.roundWindow())}
        ${at(780, 120, 1, A.bookshelf(560, 3))}
        ${sp(400, 300, 0.7, 'owl', A.owl(), 70)}
        ${sp(548, 326, 0.6, 'fireflies', A.fireflyJar(), 70)}
        ${sp(880, 377, 1, 'book', `<g class="popbook"><rect x="-14" y="-96" width="30" height="96" rx="3" fill="#e3b94a" stroke="#a37a1f" stroke-width="3"/><circle cx="1" cy="-60" r="7" fill="#fff"/></g>`, 60)}
        <rect x="-200" y="650" width="1800" height="600" fill="url(#lf)"/><rect x="-200" y="642" width="1800" height="14" fill="#6b3f22"/>
        ${[720, 820, 960].map(y => `<path d="M-200 ${y} L1600 ${y}" stroke="#5e3a20" stroke-width="3" opacity=".3"/>`).join('')}
        <g transform="translate(860 800)"><ellipse rx="520" ry="110" fill="#F7C928" opacity=".75"/><ellipse rx="440" ry="84" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="18 12" opacity=".8"/><ellipse rx="300" ry="54" fill="#f9d867" opacity=".8"/></g>
        ${sp(1330, 640, 0.95, 'flamp', A.floorLamp(), 120, true)}
        <g class="motes">${[[300, 300], [620, 420], [980, 520], [1180, 300], [760, 560], [420, 560]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff6c0" opacity=".7" class="mote" style="animation-delay:${-i * 1.3}s"/>`).join('')}</g>
        <rect x="-200" y="-300" width="1800" height="1600" fill="url(#cozy)" pointer-events="none"/>`,

      /* sunny afternoon in the park */
      park: () => `<defs>${lg('psky', ['#5fbdf0', '#cdeffd'])}${lg('p1', ['#b5e38a', '#98d26b'])}${lg('p2', ['#86d35c', '#5eb042'])}${lg('pond', ['#8fd8f7', '#4aa6dd'])}</defs>
        <rect x="-200" y="-300" width="1800" height="1100" fill="url(#psky)"/>
        ${sunAt(1140, 200, 0.55)}
        ${drift(240, 0.7, 80, -10)}${drift(160, 0.5, 100, -55)}
        ${sp(760, 190, 0.85, 'kite', `<g class="kitebob">${A.kite()}</g>`, 90)}
        <path d="M-200 560 Q300 480 800 540 Q1200 480 1600 550 L1600 1200 L-200 1200Z" fill="url(#p1)"/>
        ${[[460, 560, 0.55, '#5aaa45'], [580, 545, 0.7, '#4fae3f'], [1000, 525, 0.65, '#62b84d']].map(t => at(t[0], t[1], t[2], `<g class="gr">${A.roundTree(t[3])}</g>`)).join('')}
        ${sp(1300, 560, 0.8, 'swing', A.mPark(), 140, true)}
        <path d="M-200 650 Q400 600 800 650 Q1100 620 1600 650 L1600 1300 L-200 1300Z" fill="url(#p2)"/>
        <path d="M520 1100 Q700 850 640 760 Q620 700 760 660" fill="none" stroke="#f1dfae" stroke-width="80" stroke-linecap="round" opacity=".9"/>
        <g transform="translate(1080 905)"><ellipse rx="250" ry="62" fill="url(#pond)" stroke="#3d8fc2" stroke-width="5"/><ellipse cx="-70" cy="-16" rx="80" ry="10" fill="#fff" opacity=".45"/>
          ${sp(90, 6, 0.75, 'duck', `<g class="swim">${A.pondDuck()}</g>`, 70)}</g>
        ${tufts([[480, 930], [880, 990, 1.2], [1300, 1000], [760, 880, 0.8]], '#3f8f2c')}
        ${flowers([[400, 980], [620, 1000], [1340, 960]])}`,

      /* calm golden evening at Grandpa's dock */
      lake: () => `<defs>${lg('lsky', ['#7ec8f0', '#ffe2b8', '#ffc59a'])}${lg('lwater', ['#6cc3e8', '#2f8fc4', '#1f6fa3'])}${lg('ldock', ['#c99a68', '#a8703f'])}</defs>
        <rect x="-200" y="-300" width="1800" height="900" fill="url(#lsky)"/>
        ${rays(1150, 330, '#fff3c4', 0.1)}
        ${sunAt(1150, 330, 0.6)}
        ${drift(200, 0.6, 85, -20, '#fff4e6')}${drift(120, 0.45, 110, -65, '#ffeede')}
        <path d="M-200 470 Q100 400 400 450 Q700 390 1000 445 Q1300 400 1600 450 L1600 520 L-200 520Z" fill="#8fbf7a"/>
        ${[[200, 450, 0.42], [330, 440, 0.5], [860, 430, 0.46], [990, 440, 0.38]].map(t => at(t[0], t[1], t[2], A.pine('#6aa55a'))).join('')}
        <rect x="-200" y="500" width="1800" height="800" fill="url(#lwater)"/>
        <path d="M-200 500 L1600 500" stroke="#fff" stroke-width="6" opacity=".35"/>
        <path d="M1080 520 L1220 520 L1300 1100 L1000 1100Z" fill="#fff3c4" opacity=".14"/>
        <g class="waves" pointer-events="none">${Array.from({ length: 14 }, (_, i) => { const x = (i * 173) % 1500 - 100, y = 560 + ((i * 97) % 480); return `<path d="M${x} ${y} q20 -10 40 0 q20 10 40 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".4"/>`; }).join('')}</g>
        ${sp(1320, 930, 0.9, 'lily', at(0, 0, 1, A.lilypad()) + at(-10, -4, 1, `<g class="frogj">${A.frog()}</g>`), 90)}
        ${at(1380, 640, 0.9, A.reeds())}${at(560, 560, 0.6, A.reeds())}
        <path d="M-200 840 L600 840 L640 870 L640 1300 L-200 1300Z" fill="url(#ldock)"/>
        ${[880, 940, 1010, 1090].map(y => `<path d="M-200 ${y} L640 ${y}" stroke="#7d4c2a" stroke-width="4" opacity=".5"/>`).join('')}
        <path d="M-200 840 L600 840 L640 870" fill="none" stroke="#e6bd8a" stroke-width="8"/>
        ${[40, 300, 600].map(x => `<rect x="${x - 16}" y="800" width="32" height="60" rx="8" ${F('#8a5a2b')}/>`).join('')}
        ${sp(565, 990, 0.55, 'rod', A.rod(), 120)}`,

      /* inside Maxi's puzzle tent: quiet colours, so the puzzle pieces stand out */
      tent: () => `<defs>${lg('tw', ['#6f7fd0', '#a9b6ee'])}${lg('tf', ['#e8c08e', '#cf9a63'])}</defs>
        <rect x="-200" y="-300" width="1800" height="1300" fill="url(#tw)"/>
        ${Array.from({ length: 10 }, (_, i) => `<path d="M700 -420 L${-420 + i * 230} 860 L${-305 + i * 230} 860Z" fill="#fff" opacity=".1"/>`).join('')}
        <path d="M-200 40 Q150 170 480 60 Q800 170 1100 60 Q1350 150 1600 30" fill="none" stroke="#4b569c" stroke-width="5"/>
        ${[[-60, 86], [90, 116], [260, 112], [420, 82], [580, 98], [760, 121], [930, 112], [1060, 78], [1200, 98], [1420, 96]].map((p, i) => `<path d="M${p[0] - 24} ${p[1] - 8} L${p[0] + 24} ${p[1] - 8} L${p[0]} ${p[1] + 40}Z" fill="${['#F25F8B', '#F7C928', '#4CB944', '#F58A2A'][i % 4]}" opacity=".9"/>`).join('')}
        <path d="M-200 850 L1600 850 L1600 1300 L-200 1300Z" fill="url(#tf)"/><path d="M-200 850 L1600 850" stroke="#a87443" stroke-width="8"/>`,

      /* outer space, a sticker scene */
      space: () => `<defs>${lg('spc', ['#1b1f52', '#4a3a8c'])}</defs><rect x="-200" y="-300" width="1800" height="1600" fill="url(#spc)"/>
        ${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 233) % 1560 - 80}" cy="${(i * 149) % 760}" r="${2 + i % 4}" fill="#fff" opacity="${0.4 + (i % 5) * 0.12}"/>`).join('')}
        ${[[320, 180], [900, 120], [1180, 420], [560, 420]].map((p, i) => at(p[0], p[1], 1, `<g class="twinkle" style="animation-delay:${-i * 0.6}s">${W.sparkleStar(18, '#ffe9a8')}</g>`)).join('')}
        <circle cx="1090" cy="230" r="90" fill="#F58A2A"/><ellipse cx="1090" cy="230" rx="150" ry="30" fill="none" stroke="#ffd39a" stroke-width="16" transform="rotate(-16 1090 230)"/>
        <path d="M-200 720 Q700 560 1600 720 L1600 1300 L-200 1300Z" fill="#d9d6e8"/>
        ${[[260, 760, 70], [620, 720, 46], [960, 790, 84], [1240, 730, 50]].map(c => `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${c[2]}" ry="${c[2] * 0.3}" fill="#b7b2cf"/>`).join('')}`,

      /* bright sunny beach */
      beach: () => `<defs>${lg('bsky', ['#62c4f2', '#d8f3ff'])}${lg('bsea', ['#47b5e6', '#2d93c9'])}${lg('bsand', ['#f8e6b0', '#efd08a'])}</defs>
        <rect x="-200" y="-300" width="1800" height="800" fill="url(#bsky)"/>
        ${sunAt(1150, 180, 0.55)}
        ${drift(220, 0.6, 85, -20)}${drift(140, 0.45, 110, -60)}
        ${sp(640, 260, 0.8, 'gull', `<g class="gullfly">${A.gull()}</g>`, 80)}${at(820, 220, 0.6, A.gull())}
        <rect x="-200" y="430" width="1800" height="260" fill="url(#bsea)"/>
        <g class="waves" pointer-events="none">${Array.from({ length: 12 }, (_, i) => `<path d="M${(i * 157) % 1600 - 150} ${470 + (i % 4) * 50} q20 -10 40 0 q20 10 40 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>`).join('')}</g>
        ${sp(300, 500, 0.7, 'boat', `<g class="bob">${A.polish(`<path d="M-70 0 L70 0 L50 34 L-50 34Z" fill="#E8453C" ${A.S}/><rect x="-3" y="-90" width="6" height="92" fill="#8a5a2b"/><path d="M4 -86 L60 -10 L4 -10Z" fill="#ffffff" ${A.S}/>`)}</g>`, 90)}
        <path d="M-200 650 Q300 620 700 655 Q1100 630 1600 650 L1600 690 L-200 690Z" fill="#fff" opacity=".7"/>
        <path d="M-200 660 Q300 640 700 668 Q1100 645 1600 662 L1600 1300 L-200 1300Z" fill="url(#bsand)"/>
        ${[[560, 900], [760, 980], [1000, 880], [1180, 990], [880, 1040]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#d9b368"/>`).join('')}
        ${sp(1310, 700, 0.95, 'palm', A.palm(), 150, true)}
        ${at(1250, 890, 0.55, `<g class="gr">${A.umbrellaOpen('#F25F8B')}</g>`)}
        <rect x="1080" y="930" width="190" height="60" rx="10" fill="#9B5DE5" transform="rotate(-6 1175 960)"/><path d="M1090 950 L1270 930 M1094 972 L1274 952" stroke="#fff" stroke-width="8" transform="rotate(-6 1175 960)"/>
        ${sp(565, 960, 0.42, 'castle', A.sandcastle(), 90, true)}`,

      /* fresh spring garden */
      garden: () => `<defs>${lg('gsky', ['#78cdf5', '#eefaff'])}${lg('g1', ['#9ddc72', '#6dbf4c'])}</defs>
        <rect x="-200" y="-300" width="1800" height="1100" fill="url(#gsky)"/>
        ${sunAt(200, 230, 0.6)}
        ${drift(250, 0.6, 85, -30)}${drift(170, 0.45, 110, -70)}
        ${at(-200, 600, 1, A.fence(1800))}
        <path d="M-200 590 L1600 590 L1600 1300 L-200 1300Z" fill="url(#g1)"/>
        <path d="M-200 594 L1600 594 L1600 650 Q700 670 -200 650Z" fill="#8a5a2b" opacity=".32"/>
        ${sp(700, 640, 1, 'flowers', Array.from({ length: 14 }, (_, i) => at(-640 + i * 100, (i % 2) * 6, 1.5, `<g class="fl">${A.flowerSmall(['#F78FB3', '#F7C928', '#E8453C', '#9B5DE5', '#F58A2A', '#ffffff'][i % 6])}</g>`)).join(''), 60)}
        ${sp(1270, 610, 0.9, 'appletree', A.appleTree(), 160, true)}
        ${sp(960, 330, 0.75, 'birdhouse', A.birdhouse(), 90)}
        ${[[560, 930, 0.9], [720, 960], [900, 940, 1.1], [1060, 965]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${46 * (p[2] || 1)}" ry="${16 * (p[2] || 1)}" fill="#d8d0c0" stroke="#b5aa95" stroke-width="3"/>`).join('')}
        ${sp(1320, 940, 0.6, 'can', `<g class="tip">${A.watering()}</g>`, 90, true)}
        ${sp(470, 980, 0.6, 'mushroom', `<g class="squish">${A.mushroom()}</g>`, 70, true)}
        ${tufts([[600, 990], [1200, 995, 1.2], [820, 880, 0.8]], '#3f8f2c')}`,
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
