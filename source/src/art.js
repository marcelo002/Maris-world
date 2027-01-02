/* Mari's World: original cartoon art, drawn as SVG.
   Every item is centred on 0,0 and fits roughly inside a 200 x 200 box. */
(function (G) {
  const INK = '#3b2a3f';
  const S = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const eyes = (dx, y, r = 9) =>
    `<circle cx="${-dx}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${dx}" cy="${y}" r="${r}" fill="${INK}"/>` +
    `<circle cx="${-dx + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/><circle cx="${dx + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;
  const whiteEyes = (dx, y) =>
    `<circle cx="${-dx}" cy="${y}" r="13" fill="#fff"/><circle cx="${dx}" cy="${y}" r="13" fill="#fff"/>` + eyes(dx, y + 1, 7);
  const smile = (y, w, col = INK) => `<path d="M${-w} ${y} Q0 ${y + w * 0.9} ${w} ${y}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  const cheeks = (dx, y) => `<ellipse cx="${-dx}" cy="${y}" rx="11" ry="7" fill="#ff8fa3" opacity=".55"/><ellipse cx="${dx}" cy="${y}" rx="11" ry="7" fill="#ff8fa3" opacity=".55"/>`;
  const darken = (hex, f = 0.75) => {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  };

  const A = {};

  /* ---------- farm animals ---------- */
  A.cow = () => `
    <path d="M-48 -62 Q-70 -92 -52 -104" fill="none" stroke="#e9d9ae" stroke-width="13" stroke-linecap="round"/>
    <path d="M48 -62 Q70 -92 52 -104" fill="none" stroke="#e9d9ae" stroke-width="13" stroke-linecap="round"/>
    <ellipse cx="-78" cy="-38" rx="30" ry="15" transform="rotate(-25 -78 -38)" fill="#fff" ${S}/>
    <ellipse cx="78" cy="-38" rx="30" ry="15" transform="rotate(25 78 -38)" fill="#fff" ${S}/>
    <ellipse cx="0" cy="-8" rx="64" ry="72" fill="#fff" ${S}/>
    <path d="M-40 -62 Q-10 -70 -18 -40 Q-30 -20 -50 -30 Q-62 -50 -40 -62Z" fill="${INK}"/>
    <path d="M30 -10 Q55 -15 58 5 Q50 20 35 12Z" fill="${INK}"/>
    ${eyes(24, -22)}
    <ellipse cx="0" cy="38" rx="50" ry="32" fill="#f6b8c4" ${S}/>
    <ellipse cx="-18" cy="36" rx="7" ry="10" fill="#c97a8a"/><ellipse cx="18" cy="36" rx="7" ry="10" fill="#c97a8a"/>`;
  A.pig = () => `
    <path d="M-60 -50 L-72 -98 L-25 -68Z" fill="#f7a8c0" ${S}/><path d="M60 -50 L72 -98 L25 -68Z" fill="#f7a8c0" ${S}/>
    <circle cx="0" cy="0" r="76" fill="#f7a8c0" ${S}/>
    ${eyes(28, -18)}${cheeks(50, 12)}
    <ellipse cx="0" cy="24" rx="34" ry="25" fill="#f283a8" ${S}/>
    <ellipse cx="-12" cy="24" rx="6" ry="10" fill="#b8506f"/><ellipse cx="12" cy="24" rx="6" ry="10" fill="#b8506f"/>
    ${smile(58, 16)}`;
  A.sheep = () => {
    let wool = '';
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      wool += `<circle cx="${(Math.cos(a) * 66).toFixed(1)}" cy="${(Math.sin(a) * 62).toFixed(1)}" r="32" fill="#fff" ${S}/>`;
    }
    return `${wool}<circle cx="0" cy="0" r="66" fill="#fff"/>
      <ellipse cx="-50" cy="-5" rx="22" ry="11" fill="#4a3f45" transform="rotate(-20 -50 -5)"/>
      <ellipse cx="50" cy="-5" rx="22" ry="11" fill="#4a3f45" transform="rotate(20 50 -5)"/>
      <ellipse cx="0" cy="12" rx="40" ry="50" fill="#4a3f45" ${S}/>
      <circle cx="-14" cy="-38" r="14" fill="#fff"/><circle cx="10" cy="-42" r="15" fill="#fff"/>
      ${whiteEyes(15, 5)}${smile(38, 12, '#fff')}`;
  };
  A.chick = () => `
    <path d="M-25 70 L-25 92 M-35 92 L-15 92 M25 70 L25 92 M15 92 L35 92" stroke="#f58a2a" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="-70" cy="15" rx="22" ry="34" fill="#ffd93b" transform="rotate(25 -70 15)" ${S}/>
    <ellipse cx="70" cy="15" rx="22" ry="34" fill="#ffd93b" transform="rotate(-25 70 15)" ${S}/>
    <circle cx="0" cy="0" r="72" fill="#ffe14d" ${S}/>
    <path d="M-8 -70 Q-5 -95 8 -88 M2 -72 Q10 -98 22 -84" fill="none" stroke="#f2b705" stroke-width="7" stroke-linecap="round"/>
    ${eyes(24, -14)}${cheeks(44, 12)}
    <path d="M-16 8 L16 8 L0 30Z" fill="#f58a2a" ${S}/>`;
  A.horse = () => `
    <path d="M-34 -78 L-44 -112 L-14 -88Z" fill="#b07445" ${S}/><path d="M34 -78 L44 -112 L14 -88Z" fill="#b07445" ${S}/>
    <ellipse cx="0" cy="-5" rx="54" ry="84" fill="#b07445" ${S}/>
    <path d="M-30 -84 Q0 -110 30 -84 Q20 -60 0 -58 Q-20 -60 -30 -84Z" fill="#5a3a22"/>
    <path d="M-8 -60 L-2 -40 L4 -60" fill="#fff"/>
    ${eyes(24, -18)}
    <ellipse cx="0" cy="48" rx="44" ry="32" fill="#e0b088" ${S}/>
    <ellipse cx="-16" cy="44" rx="6" ry="9" fill="#7a4b2c"/><ellipse cx="16" cy="44" rx="6" ry="9" fill="#7a4b2c"/>
    ${smile(62, 14)}`;
  A.duck = () => `
    <ellipse cx="18" cy="38" rx="78" ry="46" fill="#fff" ${S}/>
    <path d="M40 20 Q75 30 60 60 Q35 55 30 30Z" fill="#eef4f7" ${S}/>
    <circle cx="-30" cy="-34" r="44" fill="#fff" ${S}/>
    <ellipse cx="-78" cy="-24" rx="30" ry="13" fill="#f58a2a" ${S}/>
    <circle cx="-38" cy="-46" r="9" fill="${INK}"/><circle cx="-35" cy="-49" r="3" fill="#fff"/>
    <ellipse cx="-18" cy="-22" rx="10" ry="6" fill="#ff8fa3" opacity=".55"/>
    <path d="M-20 -78 Q-14 -98 -2 -86" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  A.dog = () => `
    <ellipse cx="-66" cy="0" rx="24" ry="48" fill="#8a5a2b" transform="rotate(18 -66 0)" ${S}/>
    <ellipse cx="66" cy="0" rx="24" ry="48" fill="#8a5a2b" transform="rotate(-18 66 0)" ${S}/>
    <circle cx="0" cy="-6" r="68" fill="#d9a066" ${S}/>
    <ellipse cx="26" cy="-30" rx="20" ry="18" fill="#f3d9b5"/>
    ${eyes(24, -24)}
    <ellipse cx="0" cy="28" rx="38" ry="28" fill="#f3d9b5" ${S}/>
    <ellipse cx="0" cy="12" rx="14" ry="10" fill="${INK}"/>
    <path d="M-14 34 Q0 44 14 34" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-7 40 Q0 64 7 40Z" fill="#f2607a" ${S}/>`;
  A.cat = () => `
    <path d="M-62 -30 L-58 -94 L-18 -62Z" fill="#9aa0a8" ${S}/><path d="M62 -30 L58 -94 L18 -62Z" fill="#9aa0a8" ${S}/>
    <path d="M-52 -46 L-52 -78 L-30 -60Z" fill="#f7a8c0"/><path d="M52 -46 L52 -78 L30 -60Z" fill="#f7a8c0"/>
    <ellipse cx="0" cy="0" rx="74" ry="64" fill="#9aa0a8" ${S}/>
    <path d="M-20 -62 L-14 -40 M0 -64 L0 -40 M20 -62 L14 -40" stroke="#6e737a" stroke-width="6" stroke-linecap="round"/>
    ${eyes(28, -10, 10)}${cheeks(46, 16)}
    <path d="M-9 10 L9 10 L0 20Z" fill="#f283a8"/>
    <path d="M0 20 Q-10 32 -20 26 M0 20 Q10 32 20 26" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-30 16 L-80 6 M-30 24 L-80 30 M30 16 L80 6 M30 24 L80 30" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;

  /* ---------- fruit ---------- */
  A.apple = (c = '#E8453C') => `
    <path d="M0 -50 C-40 -82 -92 -44 -82 8 C-74 66 -32 88 0 72 C32 88 74 66 82 8 C92 -44 40 -82 0 -50Z" fill="${c}" ${S}/>
    <path d="M0 -50 Q4 -76 14 -88" fill="none" stroke="#6b4226" stroke-width="8" stroke-linecap="round"/>
    <path d="M10 -70 Q40 -100 62 -78 Q40 -56 10 -70Z" fill="#4CB944" ${S}/>
    <ellipse cx="-44" cy="-14" rx="12" ry="22" fill="#fff" opacity=".45" transform="rotate(20 -44 -14)"/>`;
  A.banana = () => `
    <path d="M-84 -44 Q-70 70 72 42 Q90 34 82 22 Q-12 40 -54 -54 Q-70 -62 -84 -44Z" fill="#F7D530" ${S}/>
    <path d="M-62 -38 Q-28 30 60 30" fill="none" stroke="#e0b81e" stroke-width="5" stroke-linecap="round"/>
    <path d="M-84 -44 L-80 -62 L-62 -58Z" fill="#6b4226" ${S}/>`;
  A.orange = () => `
    <circle cx="0" cy="8" r="74" fill="#F58A2A" ${S}/>
    <circle cx="-25" cy="-10" r="3" fill="#d96f12"/><circle cx="20" cy="20" r="3" fill="#d96f12"/><circle cx="30" cy="-20" r="3" fill="#d96f12"/><circle cx="-10" cy="40" r="3" fill="#d96f12"/>
    <path d="M0 -64 Q30 -96 54 -70 Q30 -50 0 -64Z" fill="#4CB944" ${S}/>
    <ellipse cx="-38" cy="-20" rx="11" ry="20" fill="#fff" opacity=".4" transform="rotate(25 -38 -20)"/>`;
  A.strawberry = () => `
    <path d="M0 88 C-40 70 -80 20 -74 -24 C-70 -54 -30 -60 0 -48 C30 -60 70 -54 74 -24 C80 20 40 70 0 88Z" fill="#E8453C" ${S}/>
    ${[[-40, -20], [-10, -10], [25, -25], [45, 5], [-35, 20], [0, 20], [25, 35], [-10, 50], [10, 65]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="4" ry="6" fill="#ffe14d"/>`).join('')}
    <path d="M-40 -50 L-20 -46 L-30 -74 L0 -52 L30 -74 L20 -46 L40 -50 L0 -36Z" fill="#4CB944" ${S}/>`;
  A.pear = () => `
    <path d="M0 -60 C-30 -60 -30 -20 -44 6 C-70 40 -50 88 0 88 C50 88 70 40 44 6 C30 -20 30 -60 0 -60Z" fill="#C9D84A" ${S}/>
    <path d="M0 -60 Q2 -82 12 -92" fill="none" stroke="#6b4226" stroke-width="8" stroke-linecap="round"/>
    <path d="M8 -78 Q36 -102 54 -82 Q34 -64 8 -78Z" fill="#4CB944" ${S}/>
    <ellipse cx="-24" cy="30" rx="10" ry="20" fill="#fff" opacity=".4"/>`;
  A.watermelon = () => `
    <path d="M-90 -30 A90 90 0 0 0 90 -30Z" fill="#4CB944" ${S}/>
    <path d="M-76 -30 A76 76 0 0 0 76 -30Z" fill="#c8f2a6"/>
    <path d="M-68 -30 A68 68 0 0 0 68 -30Z" fill="#F2545B"/>
    ${[[-40, -10], [-10, 5], [20, -8], [45, -14], [5, 25], [-25, 18], [30, 15]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="4" ry="7" fill="${INK}"/>`).join('')}
    <path d="M-90 -30 L90 -30" stroke="${INK}" stroke-width="5"/>`;

  /* ---------- house things ---------- */
  A.hairbrush = (c = '#F78FB3') => `
    <g transform="rotate(-30)">
      <rect x="-14" y="10" width="28" height="92" rx="14" fill="${c}" ${S}/>
      <ellipse cx="0" cy="-40" rx="52" ry="62" fill="${c}" ${S}/>
      <ellipse cx="0" cy="-40" rx="38" ry="48" fill="#fff" opacity=".85"/>
      ${[-24, -8, 8, 24].map(x => [-70, -54, -38, -22, -8].map(y => (Math.abs(x) > 16 && (y < -64 || y > -14)) ? '' : `<circle cx="${x}" cy="${y}" r="4" fill="${darken(c)}"/>`).join('')).join('')}
    </g>`;
  A.cup = (c = '#3A7BE0') => `
    <path d="M52 -30 Q98 -30 92 10 Q86 46 46 42" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
    <path d="M52 -30 Q98 -30 92 10 Q86 46 46 42" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
    <path d="M-62 -70 L62 -70 L48 78 Q0 92 -48 78Z" fill="${c}" ${S}/>
    <ellipse cx="0" cy="-70" rx="62" ry="14" fill="${darken(c, 0.8)}" ${S}/>
    <rect x="-40" y="-40" width="14" height="80" rx="7" fill="#fff" opacity=".4"/>`;
  A.sock = (c = '#4CB944') => `
    <path d="M-40 -90 L30 -90 L30 20 Q30 40 50 50 L70 58 Q96 70 84 92 Q74 106 40 96 L-20 72 Q-48 60 -44 30Z" fill="${c}" ${S}/>
    <rect x="-42" y="-92" width="74" height="28" rx="6" fill="#fff" ${S}/>
    <path d="M-42 -30 L30 -30 M-43 0 L30 0" stroke="#fff" stroke-width="10" opacity=".85"/>
    <path d="M60 58 Q90 64 84 92 Q70 104 46 96Z" fill="#fff" opacity=".85"/>`;
  A.ball = (c = '#E8453C') => `
    <circle cx="0" cy="0" r="80" fill="${c}" ${S}/>
    <path d="M-78 -12 Q0 30 78 -12" fill="none" stroke="#fff" stroke-width="16"/>
    <path d="M-20 -78 Q20 0 -20 78" fill="none" stroke="#fff" stroke-width="12" opacity=".8"/>
    <circle cx="0" cy="0" r="80" fill="none" ${S}/>
    <ellipse cx="-36" cy="-40" rx="14" ry="22" fill="#fff" opacity=".45" transform="rotate(35 -36 -40)"/>`;
  A.shoe = (c = '#9B5DE5') => `
    <path d="M-88 30 L-84 -40 Q-80 -56 -60 -56 L-20 -56 Q-10 -20 30 -8 L70 4 Q96 12 94 40 L94 50 L-88 50Z" fill="${c}" ${S}/>
    <path d="M-90 40 L96 40 L96 56 Q96 70 80 70 L-76 70 Q-92 70 -90 56Z" fill="#fff" ${S}/>
    <path d="M-30 -40 L-6 -30 M-24 -24 L0 -14 M-14 -8 L10 2" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-60" cy="-10" r="12" fill="#fff" opacity=".6"/>`;
  A.hat = (c = '#F7C928') => `
    <ellipse cx="0" cy="40" rx="100" ry="30" fill="${c}" ${S}/>
    <path d="M-60 40 Q-62 -60 0 -62 Q62 -60 60 40Z" fill="${c}" ${S}/>
    <path d="M-60 16 Q0 34 60 16 L60 36 Q0 54 -60 36Z" fill="#E8453C" ${S}/>
    <circle cx="30" cy="-20" r="12" fill="#fff" opacity=".5"/>`;
  A.teddy = () => `
    <circle cx="-52" cy="-60" r="24" fill="#b07445" ${S}/><circle cx="52" cy="-60" r="24" fill="#b07445" ${S}/>
    <circle cx="-52" cy="-60" r="11" fill="#e0b088"/><circle cx="52" cy="-60" r="11" fill="#e0b088"/>
    <ellipse cx="0" cy="58" rx="56" ry="42" fill="#b07445" ${S}/>
    <ellipse cx="0" cy="62" rx="30" ry="24" fill="#e0b088"/>
    <circle cx="-56" cy="40" r="20" fill="#b07445" ${S}/><circle cx="56" cy="40" r="20" fill="#b07445" ${S}/>
    <circle cx="0" cy="-26" r="58" fill="#b07445" ${S}/>
    ${eyes(22, -36)}
    <ellipse cx="0" cy="-6" rx="24" ry="18" fill="#e0b088"/>
    <ellipse cx="0" cy="-14" rx="9" ry="7" fill="${INK}"/>
    ${smile(-2, 10)}
    <path d="M-20 18 L0 30 L20 18 L20 34 L0 26 L-20 34Z" fill="#E8453C" ${S}/>`;
  A.spoon = () => `
    <g transform="rotate(30)">
      <rect x="-11" y="-6" width="22" height="104" rx="11" fill="#c9d1d9" ${S}/>
      <ellipse cx="0" cy="-48" rx="40" ry="54" fill="#dfe5ea" ${S}/>
      <ellipse cx="-12" cy="-56" rx="10" ry="24" fill="#fff" opacity=".8"/>
    </g>`;
  A.toothbrush = (c = '#2EB8A6') => `
    <g transform="rotate(-35)">
      <rect x="-14" y="-40" width="28" height="140" rx="14" fill="${c}" ${S}/>
      <rect x="-14" y="-96" width="28" height="60" rx="8" fill="${c}" ${S}/>
      <rect x="-50" y="-94" width="36" height="54" rx="6" fill="#fff" ${S}/>
      <path d="M-44 -86 L-20 -86 M-44 -74 L-20 -74 M-44 -62 L-20 -62 M-44 -50 L-20 -50" stroke="#7fc8f8" stroke-width="5"/>
    </g>`;
  A.book = (c = '#3A7BE0') => `
    <path d="M-80 -70 L80 -70 L80 80 L-80 80Z" fill="#fff" ${S}/>
    <rect x="-86" y="-82" width="160" height="152" rx="10" fill="${c}" ${S}/>
    <rect x="-70" y="-82" width="16" height="152" fill="${darken(c)}"/>
    <rect x="-40" y="-50" width="94" height="40" rx="8" fill="#fff" opacity=".9"/>
    <path d="M-10 20 L4 34 L22 4" fill="none" stroke="#fff" stroke-width="0"/>
    <path d="M10 6 l8 16 18 2 -13 12 4 18 -17 -9 -17 9 4 -18 -13 -12 18 -2z" fill="#F7C928" ${S}/>`;

  /* ---------- park ---------- */
  A.balloon = (c = '#E8453C') => `
    <path d="M0 70 Q-18 96 6 118 Q22 140 0 160" fill="none" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="0" cy="-10" rx="66" ry="78" fill="${c}" ${S}/>
    <path d="M-10 66 L10 66 L6 76 L-6 76Z" fill="${c}" ${S}/>
    <ellipse cx="-26" cy="-40" rx="12" ry="24" fill="#fff" opacity=".5" transform="rotate(25 -26 -40)"/>`;

  /* ---------- garden ---------- */
  const shapeFace = (y = 0) => `${eyes(18, y - 6, 8)}${smile(y + 14, 12)}`;
  A.circle = (c = '#3A7BE0') => `<circle r="80" fill="${c}" ${S}/>${shapeFace()}`;
  A.square = (c = '#E8453C') => `<rect x="-76" y="-76" width="152" height="152" rx="14" fill="${c}" ${S}/>${shapeFace()}`;
  A.triangle = (c = '#4CB944') => `<path d="M0 -88 L92 74 L-92 74Z" fill="${c}" ${S}/>${shapeFace(24)}`;
  A.star = (c = '#F7C928') => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 40 : 92, a = -Math.PI / 2 + (i * Math.PI) / 5;
      d += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r + 8).toFixed(1);
    }
    return `<path d="${d}Z" fill="${c}" ${S}/>${shapeFace(10)}`;
  };
  A.heart = (c = '#F78FB3') => `<path d="M0 84 C-40 56 -94 20 -90 -30 C-86 -70 -36 -82 0 -44 C36 -82 86 -70 90 -30 C94 20 40 56 0 84Z" fill="${c}" ${S}/>${shapeFace(-4)}`;
  A.butterfly = () => `
    <ellipse cx="-46" cy="-30" rx="44" ry="50" fill="#9B5DE5" ${S} transform="rotate(-20 -46 -30)"/>
    <ellipse cx="46" cy="-30" rx="44" ry="50" fill="#9B5DE5" ${S} transform="rotate(20 46 -30)"/>
    <ellipse cx="-38" cy="40" rx="32" ry="36" fill="#F78FB3" ${S}/>
    <ellipse cx="38" cy="40" rx="32" ry="36" fill="#F78FB3" ${S}/>
    <circle cx="-50" cy="-34" r="14" fill="#F7C928"/><circle cx="50" cy="-34" r="14" fill="#F7C928"/>
    <ellipse cx="0" cy="10" rx="14" ry="66" fill="${INK}"/>
    <path d="M-4 -52 Q-20 -86 -34 -88 M4 -52 Q20 -86 34 -88" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-34" cy="-88" r="6" fill="${INK}"/><circle cx="34" cy="-88" r="6" fill="${INK}"/>`;
  A.ladybug = () => `
    <circle cx="0" cy="-60" r="34" fill="${INK}"/>
    <circle cx="-13" cy="-66" r="8" fill="#fff"/><circle cx="13" cy="-66" r="8" fill="#fff"/>
    <circle cx="-13" cy="-66" r="4" fill="${INK}"/><circle cx="13" cy="-66" r="4" fill="${INK}"/>
    <circle cx="0" cy="12" r="78" fill="#E8453C" ${S}/>
    <path d="M0 -66 L0 90" stroke="${INK}" stroke-width="5"/>
    <circle cx="-38" cy="-12" r="14" fill="${INK}"/><circle cx="38" cy="-12" r="14" fill="${INK}"/>
    <circle cx="-44" cy="36" r="12" fill="${INK}"/><circle cx="44" cy="36" r="12" fill="${INK}"/>
    <circle cx="-18" cy="66" r="10" fill="${INK}"/><circle cx="18" cy="66" r="10" fill="${INK}"/>`;
  A.bee = () => `
    <ellipse cx="-22" cy="-56" rx="30" ry="40" fill="#e7f6ff" ${S} opacity=".9" transform="rotate(-25 -22 -56)"/>
    <ellipse cx="26" cy="-56" rx="30" ry="40" fill="#e7f6ff" ${S} opacity=".9" transform="rotate(25 26 -56)"/>
    <ellipse cx="0" cy="10" rx="86" ry="60" fill="#F7D530" ${S}/>
    <path d="M-30 -46 Q-40 10 -30 66 L-6 70 Q-16 10 -6 -50Z M18 -50 Q8 10 18 70 L40 64 Q30 10 40 -44Z" fill="${INK}"/>
    <path d="M86 10 L104 10" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-56" cy="-2" r="9" fill="${INK}"/><circle cx="-53" cy="-5" r="3" fill="#fff"/>
    <path d="M-70 16 Q-62 28 -52 18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  A.snail = () => `
    <path d="M-96 70 Q-100 30 -70 26 L60 26 Q96 30 96 70Z" fill="#9fd36a" ${S}/>
    <path d="M-80 30 L-90 -14 M-62 28 L-64 -18" stroke="#9fd36a" stroke-width="9" stroke-linecap="round"/>
    <circle cx="-90" cy="-18" r="9" fill="${INK}"/><circle cx="-64" cy="-22" r="9" fill="${INK}"/>
    <circle cx="20" cy="-10" r="70" fill="#F58A2A" ${S}/>
    <path d="M20 -10 m0 -10 a10 10 0 1 1 -10 14 a26 26 0 1 1 30 22 a44 44 0 1 1 -54 -40" fill="none" stroke="#b8571a" stroke-width="7" stroke-linecap="round"/>
    <path d="M-86 44 Q-76 56 -66 46" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;

  /* ---------- letters, baskets, misc ---------- */
  A.letter = (L, c = '#3A7BE0') => `
    <rect x="-80" y="-88" width="160" height="176" rx="22" fill="${c}" ${S}/>
    <rect x="-66" y="-74" width="132" height="148" rx="14" fill="#fff" opacity=".22"/>
    <text x="0" y="8" text-anchor="middle" dominant-baseline="middle" font-size="140" font-weight="900" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke" font-family="ui-rounded, 'Arial Rounded MT Bold', 'Chalkboard SE', 'Comic Sans MS', sans-serif">${L}</text>`;
  A.letterM = () => A.letter('M', '#9B5DE5');
  /* a shop price tag with one digit on it */
  A.priceTag = (n, c = '#3A7BE0') => `
    <path d="M0 -84 Q-26 -124 6 -128 Q34 -126 14 -100" fill="none" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>
    <path d="M-40 -100 L40 -100 Q48 -100 54 -93 L78 -62 Q84 -55 84 -46 L84 78 Q84 98 64 98 L-64 98 Q-84 98 -84 78 L-84 -46 Q-84 -55 -78 -62 L-54 -93 Q-48 -100 -40 -100Z" fill="${c}" ${S}/>
    <rect x="-66" y="-52" width="132" height="134" rx="18" fill="#fff"/>
    <circle cy="-77" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <text x="0" y="62" text-anchor="middle" font-size="134" font-weight="900" fill="${INK}" font-family="Nunito, ui-rounded, 'Arial Rounded MT Bold', sans-serif">${n}</text>`;
  A.basket = (fruit, n) => {
    const rows = [];
    for (let left = n; left > 0; left -= 3) rows.push(Math.min(3, left));
    const pos = [];
    rows.forEach((k, r) => { for (let i = 0; i < k; i++) pos.push([(i - (k - 1) / 2) * 66, -48 - r * 54]); });
    const f = pos.map(p => `<g transform="translate(${p[0]} ${p[1]}) scale(.33)">${A[fruit]()}</g>`).join('');
    return `${f}
      <path d="M-96 -16 L96 -16 L76 84 Q0 98 -76 84Z" fill="#d99a4e" ${S}/>
      <path d="M-86 16 L86 16 M-80 48 L80 48 M-40 -16 L-34 90 M0 -16 L0 94 M40 -16 L34 90" stroke="#b5762f" stroke-width="5"/>
      <rect x="-104" y="-26" width="208" height="22" rx="10" fill="#e8b36a" ${S}/>`;
  };
  A.sun = () => {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      rays += `<path d="M${(Math.cos(a) * 70).toFixed(1)} ${(Math.sin(a) * 70).toFixed(1)} L${(Math.cos(a) * 98).toFixed(1)} ${(Math.sin(a) * 98).toFixed(1)}" stroke="#F7C928" stroke-width="12" stroke-linecap="round"/>`;
    }
    return `${rays}<circle r="60" fill="#FFD93B" stroke="#f2b705" stroke-width="5"/>${eyes(20, -8, 7)}${cheeks(34, 14)}${smile(14, 16)}`;
  };
  A.cloud = () => `<path d="M-90 30 Q-110 -10 -70 -20 Q-60 -60 -16 -50 Q10 -80 50 -56 Q90 -60 92 -20 Q120 -4 100 30Z" fill="#fff" stroke="#d5e9f5" stroke-width="5"/>`;
  A.flower = (c = '#F78FB3') => {
    let p = '';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      p += `<circle cx="${(Math.cos(a) * 26).toFixed(1)}" cy="${(Math.sin(a) * 26 - 60).toFixed(1)}" r="20" fill="${c}" stroke="${darken(c)}" stroke-width="3"/>`;
    }
    return `<path d="M0 -40 Q-6 20 0 70" stroke="#3a9a3a" stroke-width="8" fill="none"/><ellipse cx="-18" cy="20" rx="18" ry="8" fill="#4CB944" transform="rotate(-30 -18 20)"/>${p}<circle cx="0" cy="-60" r="16" fill="#F7C928"/>`;
  };
  A.tree = () => `
    <rect x="-24" y="0" width="48" height="120" rx="10" fill="#8a5a2b" ${S}/>
    <circle cx="0" cy="-40" r="90" fill="#4CB944" ${S}/><circle cx="-60" cy="0" r="56" fill="#4CB944" ${S}/><circle cx="60" cy="0" r="56" fill="#4CB944" ${S}/>
    <circle cx="0" cy="-20" r="80" fill="#4CB944"/><circle cx="-30" cy="-60" r="14" fill="#E8453C"/><circle cx="40" cy="-30" r="14" fill="#E8453C"/><circle cx="-10" cy="10" r="14" fill="#E8453C"/>`;
  A.home = () => `
    <circle r="56" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M-32 0 L0 -30 L32 0 L32 30 L-32 30Z" fill="#F25F8B" ${S}/>
    <rect x="-9" y="8" width="18" height="22" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <path d="M-42 4 L0 -40 L42 4" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  A.stickerBook = () => `
    <rect x="-60" y="-64" width="120" height="128" rx="14" fill="#9B5DE5" ${S}/>
    <rect x="-46" y="-64" width="10" height="128" fill="#7a3fc4"/>
    <g transform="translate(8 0) scale(.45)">${A.star('#F7C928')}</g>`;
  A.gear = () => `
    <circle r="40" fill="#fff" fill-opacity=".7" stroke="#8899aa" stroke-width="4"/>
    <circle class="ring" r="46" fill="none" stroke="#F25F8B" stroke-width="8" stroke-dasharray="290" stroke-dashoffset="290" transform="rotate(-90)"/>
    <path d="M0 -26 L6 -18 L16 -20 L18 -10 L26 -6 L22 4 L26 12 L18 18 L16 26 L6 24 L0 30 L-6 24 L-16 26 L-18 18 L-26 12 L-22 4 L-26 -6 L-18 -10 L-16 -20 L-6 -18Z" fill="#8899aa"/>
    <circle r="9" fill="#fff"/>`;

  /* ---------- people ----------
     One base character, customised per family member from data.js looks.
     Shapes use ${S}, so polish() gives them two-tone shading and soft outlines. */
  const F = c => `fill="${c}" ${S}`;
  const shine = (x, y, rx, ry, rot = -20, op = 0.3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}" transform="rotate(${rot} ${x} ${y})"/>`;
  function hairBack(p, H, R) {
    const c = p.hair;
    if (p.style === 'bob') {
      /* voluminous jaw-length bob, flipped out a little at the ends */
      return `<path d="M${-R * 1.2} ${H + R * 0.1} Q${-R * 1.35} ${H - R * 1.25} 0 ${H - R * 1.25} Q${R * 1.35} ${H - R * 1.25} ${R * 1.2} ${H + R * 0.1} Q${R * 1.32} ${H + R * 0.6} ${R * 1.05} ${H + R * 0.78} Q${R * 0.8} ${H + R * 0.7} ${R * 0.72} ${H + R * 0.4} L${-R * 0.72} ${H + R * 0.4} Q${-R * 0.8} ${H + R * 0.7} ${-R * 1.05} ${H + R * 0.78} Q${-R * 1.32} ${H + R * 0.6} ${-R * 1.2} ${H + R * 0.1}Z" ${F(c)}/>`;
    }
    if (p.style === 'part') {
      /* long, loosely wavy hair past the shoulders */
      const ln = darken(c, 0.8);
      return `<path d="M${-R * 1.1} ${H - R * 0.1} Q${-R * 1.25} ${H - R * 1.15} 0 ${H - R * 1.12} Q${R * 1.25} ${H - R * 1.15} ${R * 1.1} ${H - R * 0.1} Q${R * 1.35} ${H + R * 0.5} ${R * 1.15} ${H + R * 0.9} Q${R * 1.45} ${H + R * 1.3} ${R * 1.2} ${H + R * 1.6} Q${R * 1.0} ${H + R * 1.75} ${R * 0.8} ${H + R * 1.55} Q${R * 0.7} ${H + R * 1.3} ${R * 0.55} ${H + R * 1.2} L${-R * 0.55} ${H + R * 1.2} Q${-R * 0.7} ${H + R * 1.3} ${-R * 0.8} ${H + R * 1.55} Q${-R * 1.0} ${H + R * 1.75} ${-R * 1.2} ${H + R * 1.6} Q${-R * 1.45} ${H + R * 1.3} ${-R * 1.15} ${H + R * 0.9} Q${-R * 1.35} ${H + R * 0.5} ${-R * 1.1} ${H - R * 0.1}Z" ${F(c)}/>` +
        `<path d="M${R * 1.18} ${H + R * 0.6} q${R * 0.12} ${R * 0.3} -${R * 0.05} ${R * 0.55} q-${R * 0.12} ${R * 0.25} ${R * 0.02} ${R * 0.45} M${-R * 1.18} ${H + R * 0.6} q-${R * 0.12} ${R * 0.3} ${R * 0.05} ${R * 0.55} q${R * 0.12} ${R * 0.25} -${R * 0.02} ${R * 0.45}" fill="none" stroke="${ln}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
    }
    if (p.style === 'long') return `<path d="M${-R * 1.08} ${H - R * 0.1} Q${-R * 1.25} ${H - R * 1.15} 0 ${H - R * 1.12} Q${R * 1.25} ${H - R * 1.15} ${R * 1.08} ${H - R * 0.1} Q${R * 1.18} ${H + R * 0.7} ${R * 1.18} ${H + R * 1.25} Q${R * 0.98} ${H + R * 1.45} ${R * 0.7} ${H + R * 1.3} Q${R * 0.4} ${H + R * 1.2} 0 ${H + R * 1.1} Q${-R * 0.4} ${H + R * 1.2} ${-R * 0.7} ${H + R * 1.3} Q${-R * 0.98} ${H + R * 1.45} ${-R * 1.18} ${H + R * 1.25} Q${-R * 1.18} ${H + R * 0.7} ${-R * 1.08} ${H - R * 0.1}Z" ${F(c)}/>`;
    if (p.style === 'wavy') return `<path d="M${-R - 10} ${H + 10} Q${-R - 14} ${H - R - 14} 0 ${H - R - 12} Q${R + 14} ${H - R - 14} ${R + 10} ${H + 10} Q${R + 20} ${H + 30} ${R + 4} ${H + 46} Q${-R - 4} ${H + 52} ${-R - 4} ${H + 46} Q${-R - 22} ${H + 30} ${-R - 10} ${H + 10}Z" ${F(c)}/>`;
    if (p.style === 'bun') return `<circle cx="0" cy="${H - R - 14}" r="26" ${F(c)}/>` + shine(-8, H - R - 24, 9, 5);
    if (p.style === 'pigtails') {
      let s = '';
      for (const sx of [-1, 1]) {
        s += `<path d="M${sx * R * 0.95} ${H - R * 0.45} Q${sx * R * 1.75} ${H - R * 0.75} ${sx * R * 1.72} ${H + R * 0.05} Q${sx * R * 1.7} ${H + R * 0.7} ${sx * R * 1.25} ${H + R * 0.55} Q${sx * R * 1.15} ${H + R * 0.1} ${sx * R * 0.95} ${H - R * 0.45}Z" ${F(c)}/>`;
        s += shine(sx * R * 1.45, H - R * 0.3, 9, 5, sx * -30);
        s += `<circle cx="${sx * R * 1.0}" cy="${H - R * 0.52}" r="${R * 0.17}" ${F('#EF6F9C')}/>`;
      }
      return s;
    }
    if (p.style === 'bangs') return `<path d="M${-R * 1.06} ${H + R * 0.2} Q${-R * 1.16} ${H - R * 1.12} 0 ${H - R * 1.14} Q${R * 1.16} ${H - R * 1.12} ${R * 1.06} ${H + R * 0.2} L${R * 0.9} ${H + R * 0.2} L${-R * 0.9} ${H + R * 0.2}Z" ${F(c)}/>`;
    if (p.style === 'curls') {
      /* a fluffy cloud of loose curls that falls to the shoulders */
      let s = '';
      const puffs = [];
      for (let i = 0; i <= 9; i++) { const a = Math.PI * 0.8 + (i / 9) * Math.PI * 1.4; puffs.push([Math.cos(a) * R * 1.02, H + Math.sin(a) * R * 1.0 - R * 0.08, R * 0.34]); }
      for (const sx of [-1, 1]) puffs.push([sx * R * 1.12, H + R * 0.42, R * 0.33], [sx * R * 1.0, H + R * 0.86, R * 0.3], [sx * R * 0.7, H + R * 1.08, R * 0.24]);
      for (const [x, y, r] of puffs) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" ${F(c)}/>`;
      const curl = darken(c, 0.78);
      for (const [x, y] of [[-1.15, 0.5], [1.12, 0.45], [-0.95, 0.95], [1.0, 0.9], [-0.7, -0.95], [0.75, -0.9]]) s += `<path d="M${(x * R - 7).toFixed(1)} ${(H + y * R).toFixed(1)} q7 -10 13 -2 q4 8 -5 9" fill="none" stroke="${curl}" stroke-width="3.5" stroke-linecap="round"/>`;
      return s;
    }
    if (p.style === 'curly') {
      let s = '';
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        s += `<circle cx="${(Math.cos(a) * (R + 4)).toFixed(1)}" cy="${(H + Math.sin(a) * (R + 4) + 8).toFixed(1)}" r="20" ${F(c)}/>`;
      }
      return s;
    }
    return '';
  }
  function hairFront(p, H, R) {
    const c = p.hair;
    if (p.style === 'part') {
      /* long hair with a centre part, falling softly to both sides of the face */
      const ln = darken(c, 0.8);
      return `<path d="M${-R * 1.06} ${H + R * 0.4} Q${-R * 1.14} ${H - R * 1.1} 0 ${H - R * 1.1} Q${R * 1.14} ${H - R * 1.1} ${R * 1.06} ${H + R * 0.4} Q${R * 0.94} ${H - R * 0.1} ${R * 0.76} ${H - R * 0.48} Q${R * 0.35} ${H - R * 0.78} ${R * 0.04} ${H - R * 0.86} L${-R * 0.04} ${H - R * 0.86} Q${-R * 0.38} ${H - R * 0.8} ${-R * 0.76} ${H - R * 0.48} Q${-R * 0.94} ${H - R * 0.1} ${-R * 1.06} ${H + R * 0.4}Z" ${F(c)}/>` +
        `<path d="M0 ${H - R * 1.06} L0 ${H - R * 0.88} M${-R * 0.55} ${H - R * 0.75} Q${-R * 0.9} ${H - R * 0.3} ${-R * 0.92} ${H + R * 0.2} M${R * 0.55} ${H - R * 0.75} Q${R * 0.9} ${H - R * 0.3} ${R * 0.92} ${H + R * 0.2}" fill="none" stroke="${ln}" stroke-width="3" stroke-linecap="round" opacity=".6"/>` +
        shine(-R * 0.45, H - R * 0.85, R * 0.26, R * 0.07, -25) + shine(R * 0.45, H - R * 0.85, R * 0.26, R * 0.07, 25);
    }
    if (p.style === 'bob') {
      /* full, side-swept fringe */
      const ln = darken(c, 0.8);
      return `<path d="M${-R * 1.16} ${H + R * 0.2} Q${-R * 1.3} ${H - R * 1.2} 0 ${H - R * 1.2} Q${R * 1.3} ${H - R * 1.2} ${R * 1.16} ${H + R * 0.2} Q${R * 1.02} ${H - R * 0.2} ${R * 0.85} ${H - R * 0.38} Q${R * 0.4} ${H - R * 0.36} ${-R * 0.1} ${H - R * 0.6} Q${-R * 0.5} ${H - R * 0.5} ${-R * 0.85} ${H - R * 0.25} Q${-R * 1.02} ${H - R * 0.1} ${-R * 1.16} ${H + R * 0.2}Z" ${F(c)}/>` +
        `<path d="M${-R * 0.6} ${H - R * 0.95} Q${-R * 0.1} ${H - R * 0.8} ${R * 0.3} ${H - R * 0.45} M${R * 0.1} ${H - R * 1.05} Q${R * 0.6} ${H - R * 0.85} ${R * 0.8} ${H - R * 0.5}" fill="none" stroke="${ln}" stroke-width="3" stroke-linecap="round" opacity=".6"/>` +
        shine(-R * 0.35, H - R * 0.92, R * 0.3, R * 0.08, -18);
    }
    if (p.style === 'receding') {
      /* short hair, high forehead with receding temples, fuller on the sides */
      return `<path d="M${-R * 1.02} ${H + R * 0.05} Q${-R * 1.08} ${H - R * 1.0} ${-R * 0.35} ${H - R * 1.12} Q0 ${H - R * 1.18} ${R * 0.35} ${H - R * 1.12} Q${R * 1.08} ${H - R * 1.0} ${R * 1.02} ${H + R * 0.05} Q${R * 0.95} ${H - R * 0.3} ${R * 0.84} ${H - R * 0.5} Q${R * 0.68} ${H - R * 0.98} ${R * 0.42} ${H - R * 1.02} Q${R * 0.16} ${H - R * 0.98} 0 ${H - R * 0.9} Q${-R * 0.16} ${H - R * 0.98} ${-R * 0.42} ${H - R * 1.02} Q${-R * 0.68} ${H - R * 0.98} ${-R * 0.84} ${H - R * 0.5} Q${-R * 0.95} ${H - R * 0.3} ${-R * 1.02} ${H + R * 0.05}Z" ${F(c)}/>` +
        (p.gray ? `<path d="M${-R * 0.98} ${H - R * 0.25} Q${-R * 0.96} ${H - R * 0.5} ${-R * 0.85} ${H - R * 0.6} M${R * 0.98} ${H - R * 0.25} Q${R * 0.96} ${H - R * 0.5} ${R * 0.85} ${H - R * 0.6}" fill="none" stroke="${p.gray}" stroke-width="5" stroke-linecap="round"/>` : '') +
        shine(-R * 0.3, H - R * 0.98, R * 0.26, R * 0.06, -10);
    }
    if (p.style === 'bald') {
      /* shaved head: just a soft shine on top and a faint shadow of hair at the sides */
      return `<path d="M${-R * 0.99} ${H - R * 0.05} Q${-R * 1.0} ${H - R * 0.45} ${-R * 0.86} ${H - R * 0.62} M${R * 0.99} ${H - R * 0.05} Q${R * 1.0} ${H - R * 0.45} ${R * 0.86} ${H - R * 0.62}" fill="none" stroke="${c}" stroke-width="${(R * 0.12).toFixed(1)}" stroke-linecap="round" opacity=".35"/>` +
        shine(-R * 0.25, H - R * 0.72, R * 0.32, R * 0.12, -15, 0.45);
    }
    if (p.style === 'thin' && p.wisps) {
      /* white sides plus a thin combed-back layer on top */
      return `<path d="M${-R * 1.03} ${H + R * 0.1} Q${-R * 1.1} ${H - R * 0.9} ${-R * 0.3} ${H - R * 1.04} Q${R * 0.3} ${H - R * 1.1} ${R * 0.85} ${H - R * 0.8} Q${R * 1.1} ${H - R * 0.45} ${R * 1.03} ${H + R * 0.1} Q${R * 0.9} ${H - R * 0.3} ${R * 0.78} ${H - R * 0.6} Q${R * 0.2} ${H - R * 0.85} ${-R * 0.5} ${H - R * 0.78} Q${-R * 0.85} ${H - R * 0.6} ${-R * 1.03} ${H + R * 0.1}Z" ${F(c)}/>` +
        `<path d="M${-R * 0.55} ${H - R * 0.88} Q0 ${H - R * 1.0} ${R * 0.6} ${H - R * 0.78}" fill="none" stroke="${darken(c, 0.82)}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
    }
    if (p.style === 'thin') return `<ellipse cx="${-R + 4}" cy="${H - 8}" rx="12" ry="22" fill="${c}"/><ellipse cx="${R - 4}" cy="${H - 8}" rx="12" ry="22" fill="${c}"/>`;
    if (p.style === 'curly') {
      let s = '';
      for (let i = 0; i < 5; i++) s += `<circle cx="${-R * 0.7 + i * R * 0.35}" cy="${H - R * 0.78}" r="17" fill="${c}"/>`;
      return s;
    }
    if (p.style === 'long') return `<path d="M${-R * 1.04} ${H + R * 0.05} Q${-R * 1.12} ${H - R * 1.1} ${R * 0.1} ${H - R * 1.08} Q${R * 1.15} ${H - R * 1.02} ${R * 1.04} ${H + R * 0.1} Q${R * 0.92} ${H - R * 0.42} ${R * 0.55} ${H - R * 0.55} Q${R * 0.05} ${H - R * 0.62} ${-R * 0.35} ${H - R * 0.42} Q${-R * 0.62} ${H - R * 0.3} ${-R * 0.82} ${H - R * 0.42} Q${-R * 0.95} ${H - R * 0.3} ${-R * 1.04} ${H + R * 0.05}Z" ${F(c)}/>` + shine(-R * 0.3, H - R * 0.85, R * 0.38, R * 0.08, -12);
    if (p.style === 'bangs') {
      /* full, straight boy's fringe down to the eyebrows, with a few comb lines */
      const ln = darken(c, 0.8);
      return `<path d="M${-R * 1.05} ${H + R * 0.02} Q${-R * 1.12} ${H - R * 1.12} 0 ${H - R * 1.1} Q${R * 1.12} ${H - R * 1.12} ${R * 1.05} ${H + R * 0.02} Q${R * 0.96} ${H - R * 0.22} ${R * 0.82} ${H - R * 0.3} L${R * 0.62} ${H - R * 0.24} L${R * 0.45} ${H - R * 0.32} L${R * 0.22} ${H - R * 0.25} L0 ${H - R * 0.33} L${-R * 0.24} ${H - R * 0.26} L${-R * 0.46} ${H - R * 0.34} L${-R * 0.66} ${H - R * 0.26} L${-R * 0.84} ${H - R * 0.32} Q${-R * 0.98} ${H - R * 0.22} ${-R * 1.05} ${H + R * 0.02}Z" ${F(c)}/>` +
        `<path d="M${-R * 0.5} ${H - R * 0.85} Q${-R * 0.42} ${H - R * 0.55} ${-R * 0.5} ${H - R * 0.38} M0 ${H - R * 0.95} Q${R * 0.06} ${H - R * 0.6} 0 ${H - R * 0.42} M${R * 0.5} ${H - R * 0.85} Q${R * 0.56} ${H - R * 0.55} ${R * 0.48} ${H - R * 0.38}" fill="none" stroke="${ln}" stroke-width="3" stroke-linecap="round" opacity=".7"/>` +
        shine(-R * 0.3, H - R * 0.88, R * 0.32, R * 0.07, -12);
    }
    if (p.style === 'curls') {
      const curl = darken(c, 0.78);
      return `<path d="M${-R * 1.04} ${H + R * 0.05} Q${-R * 1.12} ${H - R * 1.1} 0 ${H - R * 1.08} Q${R * 1.12} ${H - R * 1.1} ${R * 1.04} ${H + R * 0.05} Q${R * 0.98} ${H - R * 0.36} ${R * 0.74} ${H - R * 0.4} Q${R * 0.66} ${H - R * 0.6} ${R * 0.4} ${H - R * 0.5} Q${R * 0.22} ${H - R * 0.7} ${-R * 0.02} ${H - R * 0.52} Q${-R * 0.3} ${H - R * 0.7} ${-R * 0.5} ${H - R * 0.48} Q${-R * 0.78} ${H - R * 0.6} ${-R * 0.86} ${H - R * 0.34} Q${-R * 1.0} ${H - R * 0.3} ${-R * 1.04} ${H + R * 0.05}Z" ${F(c)}/>` +
        `<path d="M${-R * 0.5} ${H - R * 0.78} q10 -12 18 -2 q5 9 -6 10 M${R * 0.15} ${H - R * 0.88} q10 -12 18 -2 q5 9 -6 10 M${R * 0.62} ${H - R * 0.66} q9 -10 15 -1" fill="none" stroke="${curl}" stroke-width="3.5" stroke-linecap="round"/>` +
        shine(-R * 0.3, H - R * 0.9, R * 0.3, R * 0.07, -12);
    }
    if (p.style === 'pigtails') return `<path d="M${-R * 1.03} ${H - R * 0.05} Q${-R * 1.1} ${H - R * 1.08} 0 ${H - R * 1.06} Q${R * 1.1} ${H - R * 1.08} ${R * 1.03} ${H - R * 0.05} Q${R * 0.88} ${H - R * 0.5} ${R * 0.6} ${H - R * 0.44} Q${R * 0.45} ${H - R * 0.62} ${R * 0.2} ${H - R * 0.46} Q0 ${H - R * 0.64} ${-R * 0.22} ${H - R * 0.46} Q${-R * 0.45} ${H - R * 0.62} ${-R * 0.62} ${H - R * 0.44} Q${-R * 0.88} ${H - R * 0.5} ${-R * 1.03} ${H - R * 0.05}Z" ${F(c)}/>` + shine(-R * 0.3, H - R * 0.85, R * 0.32, R * 0.07, -10);
    return `<path d="M${-R - 2} ${H + 4} Q${-R - 4} ${H - R * 1.2} 0 ${H - R - 4} Q${R + 4} ${H - R * 1.2} ${R + 2} ${H + 4} Q${R * 0.7} ${H - R * 0.55} ${R * 0.15} ${H - R * 0.62} Q${-R * 0.5} ${H - R * 0.45} ${-R - 2} ${H + 4}Z" ${F(c)}/>` + shine(-R * 0.35, H - R * 0.8, R * 0.3, R * 0.07, -12);
  }
  function face(p, H, R) {
    const skin = p.skin, sl = darken(skin, 0.62), brow = darken(p.hair, 0.65);
    let s = `<ellipse cx="${-R * 0.98}" cy="${H + R * 0.12}" rx="${R * 0.16}" ry="${R * 0.21}" ${F(skin)}/><ellipse cx="${R * 0.98}" cy="${H + R * 0.12}" rx="${R * 0.16}" ry="${R * 0.21}" ${F(skin)}/>`;
    s += `<path d="M0 ${H - R * 0.95} Q${R * 1.02} ${H - R * 0.95} ${R} ${H + R * 0.05} Q${R * 0.98} ${H + R * 0.92} 0 ${H + R * 0.92} Q${-R * 0.98} ${H + R * 0.92} ${-R} ${H + R * 0.05} Q${-R * 1.02} ${H - R * 0.95} 0 ${H - R * 0.95}Z" ${F(skin)}/>`;
    s += `<ellipse cx="${-R * 0.58}" cy="${H + R * 0.38}" rx="${R * 0.19}" ry="${R * 0.12}" fill="#ff7f97" opacity=".38"/><ellipse cx="${R * 0.58}" cy="${H + R * 0.38}" rx="${R * 0.19}" ry="${R * 0.12}" fill="#ff7f97" opacity=".38"/>`;
    const ex = R * 0.36, ey = H + R * 0.06;
    let e = '';
    for (const sx of [-1, 1]) {
      const cx = sx * ex, px = cx + R * 0.03;
      e += `<ellipse cx="${cx}" cy="${ey}" rx="${R * 0.17}" ry="${R * 0.21}" fill="#fff"/>`;
      if (p.eyes) e += `<ellipse cx="${px}" cy="${ey + R * 0.03}" rx="${R * 0.13}" ry="${R * 0.16}" fill="${p.eyes}"/><ellipse cx="${px}" cy="${ey + R * 0.04}" rx="${R * 0.075}" ry="${R * 0.095}" fill="${INK}"/>`;
      else e += `<ellipse cx="${px}" cy="${ey + R * 0.03}" rx="${R * 0.12}" ry="${R * 0.15}" fill="${INK}"/>`;
      e += `<circle cx="${px + R * 0.045}" cy="${ey - R * 0.03}" r="${R * 0.05}" fill="#fff"/><circle cx="${px - R * 0.04}" cy="${ey + R * 0.08}" r="${R * 0.022}" fill="#fff"/>`;
      e += `<path d="M${cx - R * 0.19} ${ey - R * 0.06} Q${cx} ${ey - R * 0.29} ${cx + R * 0.19} ${ey - R * 0.06}" fill="none" stroke="${INK}" stroke-width="${(R * 0.055).toFixed(1)}" stroke-linecap="round"/>`;
    }
    s += `<g class="eyes" style="animation-delay:-${(Math.random() * 5).toFixed(2)}s">${e}</g>`;
    for (const sx of [-1, 1]) {
      const cx = sx * ex;
      s += `<path d="M${cx - R * 0.15} ${ey - R * 0.38} Q${cx} ${ey - R * 0.48} ${cx + R * 0.15} ${ey - R * 0.38}" fill="none" stroke="${brow}" stroke-width="${(R * 0.07).toFixed(1)}" stroke-linecap="round"/>`;
    }
    s += `<path d="M${-R * 0.07} ${H + R * 0.3} Q0 ${H + R * 0.37} ${R * 0.07} ${H + R * 0.3}" fill="none" stroke="${sl}" stroke-width="${(R * 0.05).toFixed(1)}" stroke-linecap="round"/>`;
    if (p.beard) {
      /* short trimmed beard along the jaw and chin, with a moustache; the mouth stays visible */
      const bc = p.beardColor || p.hair, bd = darken(bc, 0.8);
      s += `<path d="M${-R * 0.97} ${H + R * 0.12} Q${-R * 0.95} ${H + R * 0.85} 0 ${H + R * 1.02} Q${R * 0.95} ${H + R * 0.85} ${R * 0.97} ${H + R * 0.12} Q${R * 0.8} ${H + R * 0.5} ${R * 0.42} ${H + R * 0.55} Q${R * 0.3} ${H + R * 0.82} 0 ${H + R * 0.84} Q${-R * 0.3} ${H + R * 0.82} ${-R * 0.42} ${H + R * 0.55} Q${-R * 0.8} ${H + R * 0.5} ${-R * 0.97} ${H + R * 0.12}Z" fill="${bc}" stroke="${bd}" stroke-width="2.5"/>`;
      s += `<path d="M${-R * 0.36} ${H + R * 0.47} Q${-R * 0.2} ${H + R * 0.32} 0 ${H + R * 0.4} Q${R * 0.2} ${H + R * 0.32} ${R * 0.36} ${H + R * 0.47} Q0 ${H + R * 0.46} ${-R * 0.36} ${H + R * 0.47}Z" fill="${bc}" stroke="${bd}" stroke-width="2.5"/>`;
    }
    const mw = R * (p.kid ? 0.32 : 0.27), my = H + R * 0.47;
    const mouth = `M${-mw} ${my} Q0 ${my + mw * 1.35} ${mw} ${my} Q0 ${my + mw * 0.25} ${-mw} ${my}Z`;
    s += `<g class="mouth"><path d="${mouth}" fill="#8f2f45"/><ellipse cx="0" cy="${my + mw * 0.72}" rx="${mw * 0.5}" ry="${mw * 0.24}" fill="#f2808f"/><path d="M${-mw * 0.78} ${my + mw * 0.12} Q0 ${my + mw * 0.36} ${mw * 0.78} ${my + mw * 0.12}" fill="none" stroke="#fff" stroke-width="${(mw * 0.2).toFixed(1)}" stroke-linecap="round" opacity=".95"/><path d="${mouth}" fill="none" stroke="#6e2236" stroke-width="${(R * 0.045).toFixed(1)}" stroke-linejoin="round"/></g>`;
    if (p.glasses) { const gc = p.glasses === true ? '#4a3b52' : p.glasses, gw = p.glasses === true ? 4 : 3; s += `<circle cx="${-ex}" cy="${ey}" r="${R * 0.27}" fill="#fff" fill-opacity=".2" stroke="${gc}" stroke-width="${gw}"/><circle cx="${ex}" cy="${ey}" r="${R * 0.27}" fill="#fff" fill-opacity=".2" stroke="${gc}" stroke-width="${gw}"/><path d="M${-R * 0.09} ${ey - 2} L${R * 0.09} ${ey - 2}" stroke="${gc}" stroke-width="${gw}"/>`; }
    if (p.earrings) for (const sx of [-1, 1]) s += `<circle cx="${sx * R * 0.98}" cy="${H + R * 0.4}" r="${R * 0.07}" fill="${p.earrings}" stroke="#4a3b52" stroke-width="2"/>`;
    return s;
  }
  A.head = (p) => { const R = 58; return hairBack(p, 0, R) + face(p, 0, R) + hairFront(p, 0, R); };

  /* curved arm: outline, skin, sleeve over the first part, mitten hand */
  function limb(x1, y1, cx, cy, x2, y2, sleeve, skin, len = 55) {
    const d = `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, k = 'pathLength="100" fill="none" stroke-linecap="round"';
    return `<path d="${d}" fill="none" stroke="${darken(skin, 0.62)}" stroke-width="31" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${skin}" stroke-width="23" stroke-linecap="round"/>` +
      `<path d="${d}" ${k} stroke-dasharray="${len} 200" stroke="${darken(sleeve, 0.6)}" stroke-width="36"/><path d="${d}" ${k} stroke-dasharray="${len - 1} 200" stroke="${sleeve}" stroke-width="28"/>` +
      `<circle cx="${x2}" cy="${y2}" r="17" ${F(skin)}/><ellipse cx="${x2 + (x2 > x1 ? -11 : 11)}" cy="${y2 - 11}" rx="7" ry="9" ${F(skin)}/>`;
  }
  /* p.wear (dress-up, see dragplay.js) adds drawings in layers: back, feet, body, face, head, hand, and handR, which moves with the waving arm */
  A.person = (p) => {
    const W = p.wear || {};
    const kid = !!p.kid;
    const seat = !!p.wheelchair, R = kid ? 66 : 64, top = kid ? -168 : (seat ? -222 : -262), hip = kid ? -78 : (seat ? -88 : -128), wt = kid ? 40 : 46, wb = kid ? (p.dress ? 66 : 46) : (p.belly ? 64 : 58);
    const leg = kid ? 14 : 19, lx = kid ? 17 : 22, shoe = p.shoes || '#5b4a66';
    let s = `<ellipse cx="0" cy="4" rx="${wb + 44}" ry="15" fill="#3b1f35" opacity=".16"/>` + (W.back || '');
    if (seat) {
      /* black power wheelchair, seen from the front: backrest, big side wheels, seat */
      const ch = '#2E2D33', wx = wb + 30;
      s += `<rect x="${-wb - 8}" y="${top - 26}" width="${wb * 2 + 16}" height="${hip - top + 40}" rx="22" ${F(ch)}/>`;
      for (const sx of [-1, 1]) s += `<circle cx="${sx * wx}" cy="-46" r="46" ${F(ch)}/><circle cx="${sx * wx}" cy="-46" r="30" fill="#4A4952"/><circle cx="${sx * wx}" cy="-46" r="11" fill="#9C9AA6"/>`;
      s += `<rect x="${-wb - 6}" y="${hip - 4}" width="${wb * 2 + 12}" height="26" rx="10" ${F('#3A3940')}/>`;
    }
    for (const x0 of [-lx, lx]) s += `<path d="M${x0 - leg} ${hip - 6} L${x0 + leg} ${hip - 6} L${x0 + leg * 0.75} -16 Q${x0} -10 ${x0 - leg * 0.75} -16Z" ${F(p.shorts ? p.skin : p.pants)}/>`;
    if (p.shorts) s += `<path d="M${-lx - leg - 3} ${hip - 4} L${lx + leg + 3} ${hip - 4} L${lx + leg + 5} ${hip + 34} Q${lx} ${hip + 40} 2 ${hip + 30} Q${-lx} ${hip + 40} ${-lx - leg - 5} ${hip + 34}Z" ${F(p.pants)}/>`;
    const sw = kid ? 0.8 : 1;
    for (const sx of [-1, 1]) s += `<path d="M${sx * 5 * sw} -2 Q${sx * 4 * sw} ${-28 * sw} ${sx * 26 * sw} ${-28 * sw} Q${sx * 52 * sw} ${-28 * sw} ${sx * 56 * sw} ${-6 * sw} Q${sx * 57 * sw} 4 ${sx * 46 * sw} 4 L${sx * 12 * sw} 4 Q${sx * 5 * sw} 4 ${sx * 5 * sw} -2Z" ${F(shoe)}/>` + shine(sx * 30 * sw, -20 * sw, 9, 3.5, 0, 0.35);
    if (W.feet) s += W.feet;
    if (p.backpack) s += `<rect x="${-wt - 12}" y="${top + 6}" width="${wt * 2 + 24}" height="${hip - top + 6}" rx="22" ${F(p.backpack)}/>`;
    const sleeve = p.sleeve || (kid ? 36 : 55);
    s += limb(-wt + 8, top + 24, -wt - 22, top + 70, -wt - 16, hip + 4, p.cardigan || p.shirt, p.skin, sleeve);
    s += `<path d="M${-wt} ${top + 26} Q${-wt} ${top} ${-wt + 26} ${top} L${wt - 26} ${top} Q${wt} ${top} ${wt} ${top + 26} L${wb} ${hip + 4} Q${wb + 3} ${hip + 18} ${wb - 13} ${hip + 18} L${-wb + 13} ${hip + 18} Q${-wb - 3} ${hip + 18} ${-wb} ${hip + 4}Z" ${F(p.shirt)}/>`;
    s += shine(-wt * 0.5, top + 28, 14, 7, -30, 0.25);
    if (p.dress) {
      s += `<path d="M${-wb + 8} ${hip + 6} ${Array.from({ length: 6 }, () => `q${((wb * 2 - 16) / 12).toFixed(1)} 10 ${((wb * 2 - 16) / 6).toFixed(1)} 0`).join(' ')}" fill="none" stroke="#fff" stroke-width="5" opacity=".75" stroke-linecap="round"/>`;
      s += `<g transform="translate(-14 ${top + 44})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 7).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 7).toFixed(1)}" r="6" fill="#fff"/>`).join('')}<circle r="5" fill="#EF6F9C"/></g>`;
    } else if (p.pattern) {
      const torso = `M${-wt} ${top + 26} Q${-wt} ${top} ${-wt + 26} ${top} L${wt - 26} ${top} Q${wt} ${top} ${wt} ${top + 26} L${wb} ${hip + 4} Q${wb + 3} ${hip + 18} ${wb - 13} ${hip + 18} L${-wb + 13} ${hip + 18} Q${-wb - 3} ${hip + 18} ${-wb} ${hip + 4}Z`;
      const id = 'pt' + Math.random().toString(36).slice(2, 8);
      let pat = '';
      if (p.pattern === 'plaid') {
        const a = p.plaid || ['#2C3E66', '#F2E6E0'];
        for (let x = -wb; x <= wb; x += 22) pat += `<rect x="${x}" y="${top}" width="9" height="${hip - top + 20}" fill="${a[0]}" opacity=".45"/>`;
        for (let y = top + 8; y <= hip + 20; y += 22) pat += `<rect x="${-wb}" y="${y}" width="${wb * 2}" height="9" fill="${a[0]}" opacity=".45"/>`;
        for (let x = -wb + 15; x <= wb; x += 22) pat += `<rect x="${x}" y="${top}" width="2.5" height="${hip - top + 20}" fill="${a[1]}" opacity=".6"/>`;
      } else if (p.pattern === 'lace') {
        for (let y = top + 14, r = 0; y <= hip + 14; y += 12, r++) for (let x = -wb + (r % 2) * 6; x <= wb; x += 12) pat += `<circle cx="${x}" cy="${y}" r="3.2" fill="none" stroke="#fff" stroke-width="1.6" opacity=".4"/>`;
      } else if (p.pattern === 'dots') {
        for (let y = top + 10, r = 0; y <= hip + 16; y += 12, r++) for (let x = -wb + (r % 2) * 7; x <= wb; x += 14) pat += `<circle cx="${x}" cy="${y}" r="2" fill="${darken(p.shirt, 0.7)}" opacity=".6"/>`;
      }
      s += `<clipPath id="${id}"><path d="${torso}"/></clipPath><g clip-path="url(#${id})">${pat}</g>`;
    } else if (!kid && !p.buttons && !p.cardigan) {
      s += `<path d="M22 ${top + 64} c-6 -9 -18 -2 -10 7 l10 9 l10 -9 c8 -9 -4 -16 -10 -7z" fill="#fff" opacity=".85"/>`;
    }
    if (p.skirt) s += `<path d="M${-wb - 2} ${hip + 8} L${wb + 2} ${hip + 8} L${wb + 14} -34 Q0 -24 ${-wb - 14} -34Z" ${F(p.skirt)}/><path d="M${-wb * 0.45} ${hip + 24} L${-wb * 0.55} -40 M${wb * 0.45} ${hip + 24} L${wb * 0.55} -40" stroke="${darken(p.skirt, 0.82)}" stroke-width="3" opacity=".6"/>`;
    if (p.cardigan) for (const sx of [-1, 1]) s += `<path d="M${sx * 12} ${top + 4} Q${sx * 18} ${top + 50} ${sx * 22} ${hip + 18} L${sx * (wb - 13)} ${hip + 18} Q${sx * (wb + 3)} ${hip + 18} ${sx * wb} ${hip + 4} L${sx * wt} ${top + 26} Q${sx * wt} ${top} ${sx * (wt - 26)} ${top}Z" ${F(p.cardigan)}/>`;
    if (p.buttons) s += [0, 1, 2, 3].map(i => `<circle cx="0" cy="${top + 34 + i * ((hip - top - 34) / 3.3)}" r="4" fill="${p.buttons}" stroke="${darken(p.shirt, 0.6)}" stroke-width="1.5"/>`).join('');
    if (p.collar) {
      const cd = darken(p.shirt, 0.6);
      s += `<path d="M0 ${top + 22} L0 ${hip}" stroke="${cd}" stroke-width="3" opacity=".7"/>` + [0, 1, 2, 3].map(i => `<circle cx="5" cy="${top + 36 + i * ((hip - top - 40) / 3)}" r="3" fill="${cd}"/>`).join('');
    }
    if (p.belt) s += `<rect x="${-wb + 1}" y="${hip}" width="${wb * 2 - 2}" height="12" rx="3" fill="${p.belt}"/><rect x="-9" y="${hip - 1}" width="18" height="14" rx="3" fill="none" stroke="#C9B37A" stroke-width="3"/>`;
    s += `<path d="M-20 ${top + 1} Q0 ${top + 24} 20 ${top + 1}" fill="${darken(p.skin, 0.93)}" stroke="${darken(p.shirt, 0.6)}" stroke-width="4"/>`;
    if (p.necklace) s += `<path d="M-22 ${top + 4} Q0 ${top + 40} 22 ${top + 4}" fill="none" stroke="${p.necklace}" stroke-width="2.5"/><circle cx="0" cy="${top + 23}" r="4" fill="${p.necklace}"/>`;
    if (p.collar) for (const sx of [-1, 1]) s += `<path d="M${sx * 2} ${top + 20} L${sx * 26} ${top - 4} L${sx * 30} ${top + 14}Z" fill="${p.collarColor || p.shirt}" stroke="${darken(p.shirt, 0.6)}" stroke-width="3" stroke-linejoin="round"/>`;
    if (p.backpack) {
      const bd = darken(p.backpack, 0.8);
      for (const sx of [-1, 1]) s += `<path d="M${sx * wt * 0.55} ${top - 1} L${sx * wt * 0.6} ${hip + 10}" stroke="${bd}" stroke-width="13" stroke-linecap="round"/><path d="M${sx * wt * 0.55} ${top - 1} L${sx * wt * 0.6} ${hip + 10}" stroke="${p.backpack}" stroke-width="8" stroke-linecap="round"/>`;
      s += `<path d="M${-wt * 0.58} ${top + 30} L${wt * 0.58} ${top + 30}" stroke="${p.backpack}" stroke-width="7" stroke-linecap="round"/><rect x="-9" y="${top + 23}" width="18" height="14" rx="4" fill="#fff" stroke="${bd}" stroke-width="3"/>`;
    }
    if (seat) {
      const ch = '#2E2D33';
      s += `<rect x="-58" y="-14" width="116" height="14" rx="6" ${F('#3A3940')}/><circle cx="-44" cy="4" r="9" ${F(ch)}/><circle cx="44" cy="4" r="9" ${F(ch)}/>`;
      for (const sx of [-1, 1]) s += `<rect x="${sx > 0 ? wb - 8 : -wb - 40}" y="${hip - 8}" width="48" height="18" rx="9" ${F(ch)}/>`;
      s += `<rect x="${wb + 14}" y="${hip - 26}" width="26" height="20" rx="6" ${F('#3A3940')}/><path d="M${wb + 27} ${hip - 26} L${wb + 27} ${hip - 44}" stroke="#2E2D33" stroke-width="6" stroke-linecap="round"/><circle cx="${wb + 27}" cy="${hip - 48}" r="8" ${F('#56555E')}/>`;
    }
    if (W.body) s += W.body;
    s += `<g class="arm">${limb(wt - 8, top + 24, wt + 22, top + 70, wt + 16, hip + 4, p.cardigan || p.shirt, p.skin, sleeve)}${W.handR || ''}</g>`;
    s += `<rect x="-12" y="${top - 16}" width="24" height="22" fill="${darken(p.skin, 0.88)}"/>`;
    const Hc = top - R * (kid ? 0.84 : 0.88);
    s += hairBack(p, Hc, R) + face(p, Hc, R) + hairFront(p, Hc, R) + (W.face || '') + (W.head || '') + (W.hand || '');
    return `<g transform="scale(${kid ? (p.tall ? 1.04 : 0.9) : 0.88})">${s}</g>`;
  };

  /* ---------- scenery ---------- */
  A.bush = (c = '#5cb84a') => `<circle cx="-50" cy="0" r="46" fill="${c}" ${S}/><circle cx="50" cy="0" r="46" fill="${c}" ${S}/><circle cx="0" cy="-26" r="58" fill="${c}" ${S}/><path d="M-96 10 L96 10 Q96 40 60 40 L-60 40 Q-96 40 -96 10Z" fill="${c}"/><circle cx="-14" cy="-50" r="14" fill="#fff" opacity=".25"/>`;
  A.roundTree = (c = '#4fae3f', h = 1) => `<rect x="-16" y="${-10}" width="32" height="${110 * h}" rx="8" fill="#8a5a2b" ${S}/><circle cx="0" cy="-70" r="86" fill="${c}" ${S}/><circle cx="-34" cy="-96" r="22" fill="#fff" opacity=".18"/>`;
  A.tuft = (c = '#4a9e36') => `<path d="M-18 0 Q-14 -26 -8 0 Q-2 -34 4 0 Q10 -24 16 0Z" fill="${c}"/>`;
  A.plant = () => `<path d="M-40 20 L40 20 L30 90 L-30 90Z" fill="#E8743C" ${S}/><rect x="-46" y="10" width="92" height="20" rx="8" fill="#F58A2A" ${S}/>
    <path d="M0 10 Q-60 -40 -50 -100 Q-10 -60 0 10Z M0 10 Q60 -40 56 -96 Q10 -60 0 10Z M0 10 Q-6 -80 10 -130 Q24 -70 0 10Z" fill="#4CB944" ${S}/>`;
  A.clock = () => `<circle r="70" fill="#fff" ${S}/><circle r="58" fill="#FFF3C4"/>${[0, 1, 2, 3].map(i => `<rect x="-3" y="-54" width="6" height="12" rx="3" fill="#9a8a70" transform="rotate(${i * 90})"/>`).join('')}<g class="hands"><circle r="46" fill="#fff" fill-opacity="0.001"/><path d="M0 0 L0 -38 M0 0 L26 10" stroke="#4a3b52" stroke-width="7" stroke-linecap="round"/></g><circle r="6" fill="#E8453C"/>`;
  A.armchair = (c = '#3A9AD9') => `<rect x="-110" y="-120" width="220" height="150" rx="40" fill="${c}" ${S}/><rect x="-140" y="-40" width="60" height="120" rx="26" fill="${c}" ${S}/><rect x="80" y="-40" width="60" height="120" rx="26" fill="${c}" ${S}/><rect x="-86" y="-10" width="172" height="80" rx="20" fill="${c}" ${S}/><rect x="-100" y="70" width="18" height="30" rx="6" fill="#8a5a2b"/><rect x="82" y="70" width="18" height="30" rx="6" fill="#8a5a2b"/>`;
  A.bench = () => `<rect x="-120" y="-60" width="240" height="22" rx="8" fill="#C77B3A" ${S}/><rect x="-120" y="-30" width="240" height="22" rx="8" fill="#C77B3A" ${S}/><rect x="-130" y="0" width="260" height="24" rx="8" fill="#D98C48" ${S}/><rect x="-110" y="20" width="16" height="50" fill="#4a3b52"/><rect x="94" y="20" width="16" height="50" fill="#4a3b52"/>`;
  A.crate = (fruit) => `<rect x="-90" y="-20" width="180" height="90" rx="8" fill="#D9A15A" ${S}/><path d="M-90 10 L90 10 M-90 40 L90 40" stroke="#b97f3c" stroke-width="5"/>${[-60, -20, 20, 60].map(x => `<g transform="translate(${x} -30) scale(.3)">${A[fruit]()}</g>`).join('')}`;
  A.watering = () => `<path d="M-60 -40 L40 -40 L50 60 L-70 60Z" fill="#3A9AD9" ${S}/><path d="M40 -10 L110 -60 L118 -50 L50 10Z" fill="#3A9AD9" ${S}/><path d="M-60 -40 Q-110 -40 -100 10 Q-96 40 -66 30" fill="none" stroke="#2b78b5" stroke-width="12" stroke-linecap="round"/>`;

  /* ---------- house scene pieces (storybook style) ---------- */
  A.window = () => {
    let s = `<rect x="-150" y="-140" width="300" height="270" rx="22" fill="#FBF3EA" ${S}/>
      <rect x="-130" y="-120" width="260" height="230" rx="12" fill="url(#winsky)"/>
      <path d="M-130 70 Q-60 10 10 50 Q70 15 130 45 L130 110 L-130 110Z" fill="#9fd07e"/><path d="M-130 92 Q-40 55 50 80 Q100 70 130 82 L130 110 L-130 110Z" fill="#84bf63"/>
      <circle cx="78" cy="-62" r="40" fill="#ffd76a" opacity=".25"/><circle cx="78" cy="-62" r="26" fill="#ffd76a"/>
      <g fill="#fff" opacity=".9"><ellipse cx="-62" cy="-50" rx="38" ry="15"/><ellipse cx="-42" cy="-62" rx="22" ry="16"/></g>
      <path d="M0 -120 L0 110 M-130 -5 L130 -5" stroke="#f3e6d6" stroke-width="12"/>
      <rect x="-172" y="122" width="344" height="24" rx="10" fill="#F7E9D9" ${S}/>
      <rect x="-200" y="-176" width="400" height="16" rx="8" fill="#b97a50"/><circle cx="-204" cy="-168" r="13" fill="#d99a5c"/><circle cx="204" cy="-168" r="13" fill="#d99a5c"/>`;
    for (const sx of [-1, 1]) s += `<g class="${sx < 0 ? 'cl' : 'cr'}"><path d="M${sx * 196} -162 L${sx * 118} -162 Q${sx * 130} -40 ${sx * 146} 20 Q${sx * 120} 60 ${sx * 142} 150 L${sx * 204} 150 Q${sx * 196} 60 ${sx * 206} 20 Q${sx * 196} -60 ${sx * 196} -162Z" fill="#F08FAE" ${S}/>
      <path d="M${sx * 150} -150 Q${sx * 160} -40 ${sx * 172} 20 Q${sx * 160} 80 ${sx * 172} 140" fill="none" stroke="#d46b8d" stroke-width="4" opacity=".6"/>
      <path d="M${sx * 140} 20 Q${sx * 175} 34 ${sx * 210} 18" fill="none" stroke="#f9d36a" stroke-width="10" stroke-linecap="round"/></g>`;
    return s;
  };
  A.sleepyCat = () => `
    <path d="M-70 0 Q-72 -46 -20 -52 Q40 -60 64 -30 Q74 -14 70 0Z" fill="#A9B1BB" ${S}/>
    <path d="M-10 -50 Q-4 -30 -12 -4 M14 -54 Q20 -32 12 -4" stroke="#8a929d" stroke-width="5" fill="none"/>
    <path d="M64 -6 Q100 -4 96 -30" fill="none" stroke="#8a929d" stroke-width="12" stroke-linecap="round"/>
    <path d="M-64 -24 L-58 -52 L-44 -36Z" fill="#A9B1BB" ${S}/><path d="M-34 -36 L-30 -62 L-16 -40Z" fill="#A9B1BB" ${S}/>
    <path d="M-56 -22 q6 4 12 0 M-36 -24 q6 4 12 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="-62" cy="-12" rx="7" ry="4" fill="#ff8fa3" opacity=".5"/>
    <text x="34" y="-76" font-size="28" font-weight="900" fill="#8c95a6" opacity=".85" font-family="Nunito, sans-serif">z</text><text x="58" y="-102" font-size="21" font-weight="900" fill="#8c95a6" opacity=".6" font-family="Nunito, sans-serif">z</text>`;
  A.drawing = () => {
    const ray = [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return `<path d="M${(-46 + c * 26).toFixed(1)} ${(-26 + n * 26).toFixed(1)} l${(c * 10).toFixed(1)} ${(n * 10).toFixed(1)}" stroke="#f7b500" stroke-width="5"/>`; }).join('');
    return `<rect x="-86" y="-66" width="172" height="132" rx="6" fill="#ffffff" ${S}/>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="-46" cy="-26" r="18" stroke="#f7b500" stroke-width="6"/>${ray}
      <path d="M8 34 L30 4 L52 34Z M14 34 L14 50 L46 50 L46 34" stroke="#e8453c" stroke-width="5"/><path d="M-70 52 Q-20 40 70 54" stroke="#3fb443" stroke-width="6"/>
      <circle cx="-16" cy="14" r="9" stroke="#3a7be0" stroke-width="5"/><path d="M-16 23 L-16 44 M-28 32 L-4 30 M-16 44 L-24 52 M-16 44 L-8 52" stroke="#3a7be0" stroke-width="5"/></g>
      <rect x="-22" y="-76" width="44" height="18" fill="#f9e7a6" opacity=".85" transform="rotate(4)"/>`;
  };

  /* ---------- map buildings ---------- */
  A.bHouse = () => `
    <rect x="-110" y="-60" width="220" height="140" rx="8" fill="#FFE8C2" ${S}/>
    <path d="M-135 -50 L0 -150 L135 -50Z" fill="#F25F8B" ${S}/>
    <rect x="50" y="-150" width="30" height="60" fill="#c0392b" ${S}/>
    <rect x="-26" y="10" width="52" height="70" rx="26" fill="#9B5DE5" ${S}/><circle cx="14" cy="46" r="5" fill="#F7C928"/>
    <rect x="-90" y="-30" width="48" height="44" rx="6" fill="#bfe7ff" ${S}/><rect x="42" y="-30" width="48" height="44" rx="6" fill="#bfe7ff" ${S}/>
    <path d="M-66 -30 L-66 14 M-90 -8 L-42 -8 M66 -30 L66 14 M42 -8 L90 -8" stroke="${INK}" stroke-width="4"/>
    <path d="M-18 -100 C-30 -116 -48 -98 -18 -80 C12 -98 -6 -116 -18 -100Z" fill="#fff" transform="translate(18 0)"/>`;
  A.bBarn = () => `
    <path d="M-110 80 L-110 -40 L-60 -110 L60 -110 L110 -40 L110 80Z" fill="#E8453C" ${S}/>
    <path d="M-124 -30 L-60 -124 L60 -124 L124 -30" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="-46" y="0" width="92" height="80" fill="#fff" ${S}/>
    <path d="M-46 0 L46 80 M46 0 L-46 80" stroke="#E8453C" stroke-width="8"/>
    <circle cx="0" cy="-60" r="22" fill="#fff" ${S}/>`;
  A.bMarket = () => `
    <rect x="-110" y="-50" width="220" height="130" rx="6" fill="#fff6dc" ${S}/>
    <rect x="-118" y="-110" width="236" height="44" rx="10" fill="#3A9AD9" ${S}/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-118 + i * 39.3} -66 q19.6 30 39.3 0" fill="${i % 2 ? '#fff' : '#E8453C'}" ${S}/>`).join('')}
    <rect x="-90" y="-10" width="90" height="60" rx="6" fill="#bfe7ff" ${S}/>
    <circle cx="-66" cy="34" r="12" fill="#E8453C"/><circle cx="-40" cy="36" r="12" fill="#F58A2A"/><circle cx="-18" cy="34" r="12" fill="#4CB944"/>
    <rect x="22" y="0" width="56" height="80" rx="6" fill="#4CB944" ${S}/>`;
  A.bLibrary = () => `
    <rect x="-22" y="-10" width="44" height="90" fill="#8a5a2b" ${S}/>
    <circle cx="0" cy="-70" r="80" fill="#4CB944" ${S}/><circle cx="-80" cy="-30" r="50" fill="#4CB944" ${S}/><circle cx="80" cy="-30" r="50" fill="#4CB944" ${S}/>
    <circle cx="0" cy="-50" r="72" fill="#4CB944"/>
    <rect x="-70" y="-60" width="26" height="38" rx="4" fill="#E8453C" ${S}/><rect x="-40" y="-70" width="26" height="48" rx="4" fill="#F7C928" ${S}/>
    <rect x="14" y="-66" width="26" height="44" rx="4" fill="#3A7BE0" ${S}/><rect x="44" y="-58" width="26" height="36" rx="4" fill="#9B5DE5" ${S}/>
    <path d="M-40 60 L-6 40 L-6 80 L-40 90Z M40 60 L6 40 L6 80 L40 90Z" fill="#fff" ${S}/>`;
  A.bPark = () => `
    <path d="M-100 80 L-60 -60 L-40 -60 L-80 80Z" fill="#F7C928" ${S}/>
    <path d="M-60 -60 L40 80" stroke="#F58A2A" stroke-width="22" stroke-linecap="round"/>
    <path d="M-110 80 L120 80" stroke="${INK}" stroke-width="5"/>
    <g transform="translate(60 -30) scale(.45)">${A.balloon('#E8453C')}</g>
    <g transform="translate(100 -50) scale(.4)">${A.balloon('#3A7BE0')}</g>
    <g transform="translate(20 -60) scale(.38)">${A.balloon('#F7C928')}</g>`;
  A.bGarden = () => `
    <path d="M-100 80 L-100 -30 Q0 -150 100 -30 L100 80" fill="none" stroke="#4CB944" stroke-width="22" stroke-linecap="round"/>
    <path d="M-100 80 L-100 -30 Q0 -150 100 -30 L100 80" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="4 14"/>
    ${[[-100, -20, '#F78FB3'], [-70, -80, '#F7C928'], [0, -110, '#E8453C'], [70, -80, '#9B5DE5'], [100, -20, '#F78FB3']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="${p[2]}" ${S}/>`).join('')}
    <g transform="translate(-40 40) scale(.5)">${A.flower('#F78FB3')}</g><g transform="translate(40 40) scale(.5)">${A.flower('#F7C928')}</g>
    <g transform="translate(0 0) scale(.4)">${A.butterfly()}</g>`;

  /* Two-tone "paper toy" shading. Every filled shape with an ink outline becomes:
     a darker base, the lit fill nudged up-left and clipped to the shape (leaving a shadow
     crescent on the lower right, as if lit from the top left), then a soft outline in a
     darker shade of its own colour. No SVG filters, so it stays fast on the iPad. */
  const expand = h => (h.length === 4 ? '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h);
  const num = (attrs, k) => { const m = attrs.match(new RegExp('\\s' + k + '="(-?[\\d.]+)"')); return m ? +m[1] : 0; };
  function sizeOf(tag, attrs) {
    if (tag === 'circle') return num(attrs, 'r') * 2;
    if (tag === 'ellipse') return num(attrs, 'rx') + num(attrs, 'ry');
    if (tag === 'rect') return Math.min(num(attrs, 'width'), num(attrs, 'height'));
    const d = (attrs.match(/\sd="([^"]*)"/) || [, ''])[1], n = (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    if (n.length < 2) return 40;
    return (Math.max(...n) - Math.min(...n)) * 0.7;
  }
  const lineOf = hex => hex === '#ffffff' ? '#b3aac4' : darken(hex, 0.6);
  let clipN = 0;
  function polish(svg) {
    return svg.replace(/<(circle|ellipse|rect|path)\b([^>]*?)\/>/g, (m, tag, attrs) => {
      if (attrs.indexOf('stroke="' + INK + '"') < 0) return m;
      const f = attrs.match(/fill="(#[0-9a-fA-F]{3,6})"/);
      if (!f) return m;
      const hex = expand(f[1]).toLowerCase();
      const geo = attrs.replace(/\s(fill|stroke|stroke-width|stroke-linejoin|stroke-linecap)="[^"]*"/g, '');
      const d = Math.max(2.5, Math.min(9, sizeOf(tag, geo) * 0.075)).toFixed(1);
      const id = 'tt' + (++clipN).toString(36);
      const dark = hex === '#ffffff' ? '#e9e4f0' : darken(hex, 0.87);
      return `<clipPath id="${id}"><${tag}${geo}/></clipPath><${tag}${geo} fill="${dark}"/>` +
        `<g clip-path="url(#${id})"><g transform="translate(${-d} ${-(d * 1.15).toFixed(1)})"><${tag}${geo} fill="${hex}"/></g></g>` +
        `<${tag}${geo} fill="none" stroke="${lineOf(hex)}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    });
  }
  Object.keys(A).forEach(k => { const f = A[k]; A[k] = (...a) => polish(f(...a)); });
  /* 64px paper-grain tile (generated noise), tiled over every scene */
  A.GRAIN = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAASe0lEQVR42m2bx3LjQBJEG4ZwhKEHnbybmeX+A8/8/w/hmRdutOKlIkOxBwVFEGhTXSYrqxAup3N7OZ3nl9N5fzmdV/fbNb/frsn9dl3eb9f0frvGa5/cl8bP++36cDmdy8vpnN1v13A5nY/xf64Nl9M5Pru4nM6z++0an6svp3Mfx2aM5n67xmcn99v1/X67xt/jOMX9dh24P94b4vj327WKf5fTeXI5nbfMOWGdX/fbtb+cznFNce31/XadxvEvp/N/4/iMtWT+OEbHusrAZF0c4H67HpnwgQUFJi6icC6n83g5nZPL6RwHXTNYvCcKJbFnDpfT+eN+u84Zf3G/XdcIcs29ca7Xy+kcx3/h3g3zZWykYZMaN/6vOVcIMgp2ZN0FQqyYY8um40Hs77dryX3xEKKQWg2csvj4eeCUX9GCgLQq7tGpv8RB+Ky5FrXoGYG98fyRzcQxdnGjtqEti6rQwniqTdQiNjFjI9+nyvoSPlNOWRuco1WPHEhgDRLKgr30CPIzCjMw8A5pzxgwYfApm26R9hcnO7UTkUrH789MvMac9H/c2PJyOv9D7VM2OOWelvni/zM2GdfxiAlK+AkHkHLqKWuMmhM3+XQ5nf8guPj8nvGXaG/U7HeE+i3MgBqXXJzxQ5zwS3aKfRfck0maMgFOPF7fmJ1FSe+4L5rXYBupzMZXPDczEyo4hBfmShBSHLPjN9075SAK0wyNsTMT/NQ6Uf9vkw1MrpOULW051ZLJdviFkUXkTKCNZjyX4YjmfCZmPi0Oco+26URnCLvDhKKwDowVx2mkbXzuee4VjSrYUIEA55jcBnOSc12zjin7ivfkAfuZsoGBwZd81qjb3jYV791hNgWLLTlh3b+Tr/glnI7J15hChhAzBLvg/po1LLDnkudShJqg+vFaj2AeOd0XxsiIDgVrDQhdfiWuPZP6Njzc8uAc5/aKU5ziFAsE88mCN9h3ofCDxOW95UtS7FT/B3lzNrll3AEhyblJ/RO07h/RZIHGVuYvZLap7o/XzOsHhFgg4KgpaWDxRyR55OaBjUlAA9LsGKDlpKeo8Ia4P/J7gbAWmE+tEMZccSEHhDjHVlM0MGW+NfNs2UTUgjfm7XiuwrkqPEqQLWtdai0c4E/Uu9+up28NMPVfmqrOGTBFWgNakKKuIxoiu93b4AGzKHA8iUWTBMHWCHaK8xOwWuKQJ2jXF2POzW9sEfIKTej47REtKLhvyjxHBJWh5XLCce2fAeeTs/CdvDCnM2HxO0JSYl73gVMSKkvNOycgMG06MPkM6fcI90UqzqknmKDGaXluY9Fqwlo/WGvPpju064F5duCAlrm+EHLOnNHs5wHnJaeU/7LdgC29GCr8Disgwym/JxYOc1R3zsJmmozvOmmdxgCqK8AOBfNIUD8QWXbN6ZWY4MFO3Q+jIRKkFjpLBLJhvpnU9YnNrBDEP6Q0kZOKEmfxKxZfAXIUr59YsGJ8QRRZGVRdM5Y0rka7OhY8Eq7eLITOOVFBXGmokKEQ7BwBKY+Y4J8KOywd1IjQaw3W4oAW3FAyoNTzkQiRmoP5QVMsOljYERhZI6wFjrLDf8w5lQkCLzA1nVKPZuwNHL1L8FHgrCPn5A9oxIrDE/iSJvcWLhU1vgUhJ5ixoAUPHJCQkOGExaeWD2gDveUCJRPrRKd8zlhgyhg5Di5FOKWdbhD4wcEW/PWYxgoBp3LUOMZnDmU0U0jMia75lDl8Cz2Y4/L084ETjxv6G6WKxCuT5trS4wSMvWGDnt4K7e2F4/mt5jQ/8OIZwhNASrDVhOtxfU8WywfDIFMOocKsMjQoNwefWkSS9nYB6Te28FSOjesCOSXp6w5N6S31XSiBQpgV3xMmb9CExvD/0pDZwUKlvP8RO35AICMbFr8gm9chymeVv/KTYFo8ArqCEqPAJqV+e8FMwoyuNzivBRJN0YDaOIGppc5xsmdpCyaQsNmGv4Xd/+OYEFpv6j/jUEbmaUzDctm9EjYO4xUBztjDp2l3hxB65QI6nb+csrB5y0M63QG1EpOjFDSXrRtS3Jkm6EQnQOjMYvGROXaGRwRbRZD03KtcRKaofOXD0OfastfU8poM+5+zxxmH/ifgPBpRREaQTAxiZkyQsdHUBuokXaE5vP8BvyKfsVSOj722GpeNNoArOTKpt2K3nKFyhoo16Z4e/yD8MuP/J57boz0ztPv7uiQ9UShTMiMVQwhL5QdIVvFWKlmCBRoyvWDpskiP/zCOsH4jIIXKL1Fnqf0bZvHCaaUIopOj4xAyC9UzxpZfSE2jfsxTmvyNA9hYgD/rsMFcMdqYn8HssuOZnYGR8AsjSGOWaMbMTqJiI5+YmDutAu9fGRqNv79aBlrjOLf4nhX7ENcn7vIDTTgi4IxnaqXXgYkasqXc2NsvS1/lZbfkBAGvLbs/WhLUExqnloKKxhoQRuJkB2t45sQTbL0wEyvR1FT2rvDLn2BxBZx+ZB8JmrY0GJ0qKkRt/fYB4OxgrJBAzgYHJV6vNBPRM6LSN/+HvHxm419iZJX0cCpCmgmaMP1FdgYcbtzsX3xDZyn1xljmFA1tLJVvMaHU4PuUMb8huxDTzMiMR1QqMUSVKSkSySihEY9lAsrhcybMyMoaE2ppmLzGdjPjGnPCVMp4b+IfuLZirYPlKWv8hAQnul1YY4EjHphPhEwqu+0trDSoWGbUU4qHbqxAkZqnbkwrFkw+UcJh/Hxc4B98x4j57CzU5aBQAabGahUlJjQy/qeZyYpahSJRx/pf5QyVNDFPyb5fg+FiSVcJiB72pOjBSIk1ky8VvzmZ1niAV/5/4/sLmzgqevBX8V2VnZ/QJpVGuCXhdcKpijsoueZFHlHxf7Rp05Kf7yprLcw+PpDoXqcnGgwhZZzSjkH+cI9C5YgznGE6C7QqN+emPKBljHcjUh+I0Sm+Z25Utj63piUDwn/nmQXqPSKcTjkCGnFknd9C02lKyi+cuijlPQtcWlxV3fAZ+5dkF1aT8wpSjoDnCLkmo3PmWKo5qKIkNGdZqTj9PRv/wF9kaEUwRqljrBbtboyVerXiSFA4E5285cGGjaWWj4vsUMzN8PpPbLxkkYK2AaEM/J5aKEylDRaWatUYjb/rGWdjdYQUAkeOcsvJbmQK4ABRZy1+5JF1a/xatcE1YUX8W0b4WlpofFZ+wIYm5iT3TLY3JmZCiKoFiQWPUXU53YpFz9lQa9BXSFOnmVkBp2YTO4T6jEr/s+iiSvWApryhHapzbFUXSGWnnHCF/SxkJyyiQNICERUbEHgacXYl6l0ow7SQurKUeYL37y0MitLWb7mFafGTrbHWB6sUDxbeEhV5wf5btE1kyYw1PIZfTO4rEvrgWofTqSwvl5d/NKpcKWxiqetaiZJgtmV7Mhc5pMJQY+Bkp8YTfropcoKZVZ0V/5WoNeYwM4so8kkCdYtgKCnBQ6fC4VqsGiIM8IibO1j5eYKEP8TPqS6Pur9ahij8odNWqjsY6nwTE2Q+JBFHgZoPaFUFwSEn2OKrSkU5ri/RXgk8Ufl6j/dNkcwU+DqzxCc3jq1mg1trWvhnFPloarswsmJmeUDA97wZf9cBdQtDpk88P2fxrXWZKMLsLXHSQa1YZ2a0vMw6w689Kgp44bAScSi/QEhMPLERg2wJScJzqalfQBDvgtSC1zy/QwA1f0q6ejPNGfO2rC03lmiwMQerbItP3LOuCj/l0SRqxTxYUeQJuvlN1RcGCVZJ6c27biwVVmU4V6JhQlKxs7a8PLeqsVjaD1ucSvB7xtB63gzT19aEUbGe3oRYG18wIzSXRqd9M9dBqmFlLpGX8sK5paMqO2mTJytMNEZU1LAue6vUNoYDEitSqvkhqNpsrFSJCTngSsknOjG7KoyqlG7VoSVOc0pYL4w1ztQhsjB2NeWBTGpnC68hMFTeUjaYWcZVWJnqwHOZ9exszGP/NYSWWo/BYLxhoQYOVamNgM3xIRMOpcNvTIkcOnnlKRv+VKL7FoqqKn9Z4A6NSK1OuEYbSmtB+2ITG03GJMFIi43VBVK88gsbPpoNDyYAmdMWu33BjlWpCqDACu3SGqXWz5x+ZeYUn/mDcDJjwOI+OjVJ9Zy26nkHa4/p5NxwPo05SOF1TTzF1lpzlrW1ru1sAfIBwXJ9pb8iZzfcJyprT2SSsN2pFcB5J2sqEGCOwJQN9pjxa7Caf2/dFqVJT+isMtAxJU2eYIuCvG+q0FhFeaIGCYO2L+IMhC/ERCt84uB67xEy55xaw1ZiAsws/88ZQ90lLeAsM1TZBENmtU3QGXYvLA0O3ofDfVqsuH01M+zNlMTXPSKcyspTczSwkclgDjnCfTL+cfmr+DrD9zygDTUbVKFV3Wy5CbNwjdMg/a9mhsEaCqSmo2huldBkBsReSfnIApTsDMYRHlDrOUJLrR9AJtXx+9pMrbTUWBT5yy+itMMEF4R0Celg2vFl5hH32Qt/i8DorZws4vKnDmCRQUBCoUU4X5685OSfEMCM06mNKeqtCUq+6MjJlwbOdmyuNkeckN5ObXOqH5ZWkxRwejMGKrEolwnWdpbZPeBpG6uyjEi3sx6BlkV425pga2PEZ2kV5IwTaZnzgBCOzKlO0TkatLYTL8UPmGP8aeRifHWYpJjgaBXuXHmK0eNTNUcdrBFKDY35L3zwbE3HOnn1Fk7MfjOpoiVJorhULPGYPiLsPVo2sHFVnVSbUKb4z5yqxlKInJiZCko/mhOX+gtYBRUlRuvLOVq6mBusfLCen8SIzTkS31oZ6smqTKNh89RituDr1BjgzCrS/zC9zqq6uZGfe3OWpRV0Vc5X28xIX0FqbFWPc89VllYCo66qyrotgwGc1EiRA06oM6JBxQep2n8QwtYcbWrkSIsA1CK7wj+Iilc4lQmoB0Bl8Z35gLU58Rq4HLyR28LuUXUD8XZS373IBqu/peaNO4upuTVKSlgz8+4zo6lFrS/NU8/UL6iav7SGMUa4/9wc4pqcJbGeht5yEO8YG43M3UK5vXixR4TIGqlrEwVFxdYaDoTk1GiwRhgqUNSGJLfWdK2YKzAzM0+eG3avENJcfIFVp5ZmMsFaZXLukyM+mAM8Ej3Uy5Ax31wFVmWbqp9NrA9wMLgYTPoPnPaSa8+GwrxSo1a6wdjixsxJ0LszEmOKgL39Ptjp9wgkx3k+C3mCKw4mrJmFVecYMuMpB3XAKuxoIG89aX+3olgMXeME1cA4d+9rUDe3cJiKPoOX71jUh2GB1hyrmCa9EZJZmU1d5p3VKUvLU5Qm71hzZcmaqLJCvcLBEgr1344WBkdsU7W3NULboj07iJQj33UiXwZBheSmhisEseWcDtaIvdcLUsDuyoDYju+JMcniGcQIpb+KMsG4xdYcZhsscVApKjWVVyl7ru4qQIs6L4QAj5YyCwStEYZebFLXSP+reqRWm1rlNPH+CEz1wq1IEMMSpfmL1OivwqJObm3+K/DJUdmkOkQS2YvV6xuT7AGW9pnYvTTIHKwlvbFIMMMUNjbmUmSK+QWp7JMaLZV54sAG6/cRxJ3ICWJOR6PoxD5VZh5v/nqNqmERrwSTqgjRKYNk1vqSGSQdrJy9sgZo5eSOBke8/IBGKKeof6XdlfX4qvgpB9jaxirrVGvYeGYMtdp3FALnPPdThmO8hVJ/32BqGLvi2pZrR7PZmgEX1kWmjuxeBIiBHtno0rpP1ZMYzJfUaovnlB+t62sBsFHVV1j+UVUeK6ok1kk6A7h5AWjn3aXBHISIydHsWJJWi7v36OpFBzVHjMYnTOyNMnGCyiJz5uucIFXNQPhfuN5CsfDDIz2NcyNwMmN6gznj3O7Zc0gbC5NF+EVXL625sbBXWRL+n6ioYcmN/IC0ZzBH19rLDsFBib07lAJQvvwdQiNiU0vOJtaaE6wncWJvs6kwKu1TKbw2+v3n7dJgLxyuDb3tjT3RaycHtbepFRb0paZkweYHeDjZdml1vNyqPytg7dQ0R2+tPKmNX+8x2kuY0pQVQtna22NTeyNFkScx+k4teVv1GwRzDktJzyhs2buHpgML6VT2su6y2hqXgtUDtLg3nNXcTmhv3SkVdp2LX1DbjXWHN1ZPfLGu0Noqww67NyRrqTHKQotHednR3sfTpJ3lAgexPqjdOwM9WZVGGdhosbtCRUtrbde7whNrlJ6yhhwg9mDvHGZWN1RV+V0vcIhlsrdFZC6jvX/YoGUSxEF1SzmfBV5ZzGxhoEcx/FkNTGxgimqq0jL51Roj778xfNEaKfITPbg2QpqqENoaqVnoNRzzNXMToMxEXaCFwevy15vniYojcY7/AbR5AOs+8zINAAAAAElFTkSuQmCC';
  A.darken = darken;
  A.S = S;
  A.polish = polish;
  G.MW_ART = A;
})(typeof window !== 'undefined' ? window : globalThis);
